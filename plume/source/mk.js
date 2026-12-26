// jeu d'entraînement : phrases modernes propres
const fs=require("fs"),C=require("./core.js"); C.Lex.load(fs.readFileSync("lex.raw","utf8"));
const src=fs.readFileSync("/home/claude/dl/g/gc_lang/fr/tests/test_wiktionary_citations.txt","utf8").split("\n");
const cap=new Map(); const out=[]; let n=0,kept=0; const held=[];
const buf=Buffer.alloc(1200e6); let p=0; const stat={};
let rs=12345; const rnd=()=>{rs=Math.imul(rs,1103515245)+12345>>>0;return rs/4294967296};
const clean=[];
for(const l0 of src){
  if(l0[0]==="#"||l0.length<20) continue;
  let l=l0.replace(/\[…\],?|…/g,"…");
  if(/[ſ|=<>{}*_]/.test(l)) continue;
  const T=C.tokenize(l); const ws=T.filter(t=>t.k==="w"); if(ws.length<4) continue;
  let unk=0; ws.forEach((t,i)=>{ if(C.Lex.id(t.w.replace(/’/g,"'").toLowerCase())<0&&!t.suf){ if(t.o[0]===t.o[0].toLowerCase()) unk++; else if(C.Lex.id(t.w)<0) unk+=0.3; } });
  if(unk>ws.length*0.04+0.7) continue;
  n++; if(n%25===0){ held.push(l); continue; } clean.push(l);
  for(let i=0;i<T.length;i++){
    if(T[i].k!=="w") continue;
    let l1=T[i].l,span=1;
    if(T[i].el&&T[i+1]&&C.SMAP.has(l1+T[i+1].l)){ l1+=T[i+1].l; span=2; }
    const jobs=[]; const s=C.SMAP.get(l1); if(s) jobs.push([s[0],s[1],null]);
    if(span===1){ const v=C.veClass(l1); if(v) jobs.push([C.VE,v.c,v.lem]); }
    if(!jobs.length) continue;
    const L=k=>i-k<0?"^":(T[i-k].k==="nl"?"^":T[i-k].l), R=k=>i+span-1+k>=T.length?"$":(T[i+span-1+k].k==="nl"?"$":T[i+span-1+k].l);
    for(const [set,c,ex] of jobs){
      const key=set+":"+c, seen=(cap.get(key)||0)+1; cap.set(key,seen);
      if(seen>120000) continue;
      const f=C.ctxFeats(set,L,R,ex);
      if(p+4+f.length*4>buf.length) throw "plein";
      buf[p++]=set;buf[p++]=c;buf[p++]=set===C.VE?5:C.SETS[set].length;buf[p++]=f.length;
      for(const h of f){buf.writeUInt32LE(h,p);p+=4}
    }
  }
}
fs.writeFileSync("train.bin",buf.subarray(0,p)); fs.writeFileSync("held.txt",held.join("\n"));fs.writeFileSync("clean.txt",clean.join("\n"));
console.log(n,held.length,p/1e6,"Mo"); console.log([...cap].map(([k,v])=>{const [s,c]=k.split(":");return (s==C.VE?"VE"+c:C.SETS[s][c])+"="+v}).join(" "));
