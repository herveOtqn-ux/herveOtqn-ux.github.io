/* ===== Plume – moteur de correction, 100 % hors connexion ===== */
"use strict";
const A62="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const N62={}; for(let i=0;i<62;i++) N62[A62[i]]=i;
const fold=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/æ/g,"ae");
const isCap=s=>s!=="" && s[0]!==s[0].toLowerCase();
const isUp=s=>s.length>1 && s===s.toUpperCase() && s!==s.toLowerCase();
const capit=s=>s? s[0].toUpperCase()+s.slice(1):s;
const VOY=/^[aeiouyàâäéèêëîïôöùûüœæ]/i;

/* ---------- Lexique ---------- */
const Lex={
  load(raw){
    const [t,c1,c2,c3]=raw.split("\x01");
    this.tags=t.split("\n"); const a=c1.split("\n"); let p="";
    for(let i=0;i<a.length;i++){ const s=a[i]; p=p.slice(0,N62[s[0]])+s.slice(1); a[i]=p; }
    this.f=a; this.fr=c2; this.r=c3.split("\n"); this.idx=new Map();
    for(let i=0;i<a.length;i++) this.idx.set(a[i],i);
    this.cache=new Map(); this.byLem=null; this.perso=new Set();
  },
  raw(i){
    let r=this.cache.get(i); if(r) return r;
    const f=this.f[i];
    r=this.r[i].split(",").map(x=>{
      const d=x.indexOf("."), tg=this.tags[n62(d<0?x:x.slice(0,d))];
      const lem=d<0?f:f.slice(0,f.length-N62[x[d+1]])+x.slice(d+2);
      return parseTag(tg,lem);
    });
    this.cache.set(i,r); return r;
  },
  id(w){ // indice d'une forme telle qu'écrite (gère majuscules)
    let i=this.idx.get(w); if(i!==undefined) return i;
    const l=w.toLowerCase(); i=this.idx.get(l); if(i!==undefined && l!==w) return i;
    if(isCap(w)){ i=this.idx.get(capit(l)); if(i!==undefined) return i;
      if(isUp(w)&&w.includes("-")){ i=this.idx.get(l.split("-").map(capit).join("-")); if(i!==undefined) return i; } }
    return -1;
  },
  get(w){ const l=w.toLowerCase(), i=this.idx.get(l), j=this.idx.get(w);
    if(i===undefined&&j===undefined){ const k=this.id(w); return k<0?[]:this.raw(k); }
    if(i!==undefined&&j!==undefined&&i!==j) return this.raw(i).concat(this.raw(j));
    return this.raw(i!==undefined?i:j); },
  freq(w){ const i=this.id(w); return i<0?0:N62[this.fr[i]]; },
  forms(lem){ // toutes les formes d'un lemme
    if(!this.byLem){
      this.byLem=new Map(); const r=this.r,f=this.f;
      for(let i=0;i<f.length;i++){ const seen=[]; for(const x of r[i].split(",")){ const d=x.indexOf(".");
        const le=d<0?f[i]:f[i].slice(0,f[i].length-N62[x[d+1]])+x.slice(d+2); if(seen.includes(le)) continue; seen.push(le);
        const m=this.byLem.get(le); if(m) m.push(i); else this.byLem.set(le,[i]); } }
    }
    return this.byLem.get(lem)||[];
  },
  find(lem,pred){ let b=null,bf=-1; for(const i of this.forms(lem)) if(this.raw(i).some(r=>r.lem===lem&&pred(r))){ const q=N62[this.fr[i]]; if(q>bf){bf=q;b=this.f[i];} } return b; }
};
function n62(s){let n=0;for(const c of s)n=n*62+N62[c];return n}
const tagCache=new Map();
function parseTag(tg,lem){
  let b=tagCache.get(tg);
  if(!b){
    const p=tg.split(":"); b={tag:tg,N:0,A:0,V:0,G:0,W:0,g:"",n:"",mode:[],pers:[],Y:0,P:0,Q:0,etre:0,trans:0,prop:0,D:0,R:0,num:0};
    for(const x of p){
      if(x[0]==="V"){b.V=1;b.grp=x[1];b.trans=x.slice(2).includes("t");b.etre=x.slice(2).includes("e");}
      else if(x==="N")b.N=1; else if(x==="A")b.A=1; else if(x==="G")b.G=1; else if(x==="W")b.W=1;
      else if(x==="Y")b.Y=1; else if(x==="P")b.P=1; else if(x==="Q")b.Q=1;
      else if(x==="M1"||x==="M2"||x==="MP"||x==="NM"){b.prop=1;}
      else if(x[0]==="D")b.D=1; else if(x[0]==="R")b.R=1; else if(x==="B")b.num=1;
      else if(x==="m"||x==="f"||x==="e")b.g=x; else if(x==="s"||x==="p"||x==="i")b.n=x;
      else if(/^(I[pqsf]|S[pq]|K|E)$/.test(x))b.mode.push(x);
      else if(/^[123][sp]$/.test(x))b.pers.push(x);
    }
    b.fin=b.V&&b.mode.length>0&&!(b.mode.length===1&&b.mode[0]==="E");
    b.imp=b.V&&b.mode.includes("E");
    b.cls=b.V?(b.Y?"Y":b.Q?"Q"+b.g+b.n:b.P?"P":b.imp?"E":"F"+b.pers.join("")):b.N?"N"+b.g+b.n:b.A?"A"+b.g+b.n:b.prop?"X":b.W?"W":b.num?"B":"G";
    if(b.V&&!b.Q){b.g="";b.n="";}
    tagCache.set(tg,b);
  }
  const o=Object.create(b); o.lem=lem; return o;
}
const clsCache=new Map();
function clsOf(l){ // classe grammaticale compacte d'un mot (pour le contexte)
  let c=clsCache.get(l); if(c!==undefined) return c;
  if(/^\d/.test(l)) c="#"; else if(!/^\p{L}/u.test(l)) c=l;
  else { const r=Lex.get(l); c=r.length?[...new Set(r.map(x=>x.cls))].sort().join("/"):"?"; }
  if(clsCache.size>60000) clsCache.clear(); clsCache.set(l,c); return c;
}
/* ---------- Découpage ---------- */
const ELID=/^(?:[cdjlmnst]|qu|jusqu|lorsqu|puisqu|quoiqu|presqu)['’]/i;
const INV=/^(.+?)(-t)?-(ils|il|elles|elle|on|je|tu|nous|vous|moi|toi|lui|leur|les|le|la|y|en|ce|là|ci)$/i;
const TOKRE=/(?:https?:\/\/|www\.)\S+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\d+(?:[.,:\/ \u00A0\u202F]?\d+)*(?:[hH]\d*|[a-zA-Zèéᵉ°%€]+)?|[\p{L}\p{M}]+(?:[-'’](?=[\p{L}\p{M}])[\p{L}\p{M}]+)*['’]?|\n+|\.{2,}|[^\s]/gu;
function tokenize(text){
  const T=[]; let m; TOKRE.lastIndex=0;
  const push=(w,s,k,x)=>{ T.push(Object.assign({o:w,w,l:w.toLowerCase().replace(/’/g,"'"),s,e:s+w.length,k},x)); };
  while((m=TOKRE.exec(text))){
    let w=m[0],s=m.index;
    if(/^(https?:|www\.)/.test(w)||/@./.test(w)){push(w,s,"x");continue}
    if(/^\d/.test(w)){push(w,s,"n");continue}
    if(w[0]==="\n"){push("\n",s,"nl");continue}
    if(!/^[\p{L}\p{M}]/u.test(w)){push(w,s,"p");continue}
    w=w.normalize("NFC").length===w.length?w:w;
    for(;;){
      const n=w.toLowerCase().replace(/’/g,"'");
      if(Lex.idx.has(n)&&n.length>3){push(w,s,"w");break}
      const el=w.match(ELID);
      if(el&&el[0].length<w.length){push(el[0],s,"w",{el:1});s+=el[0].length;w=w.slice(el[0].length);continue}
      if(/['’]$/.test(w)&&!ELID.test(w)){push(w.slice(0,-1),s,"w");push(w.slice(-1),s+w.length-1,"p");break}
      const iv=!Lex.idx.has(n)&&n.includes("-")&&w.match(INV);
      if(iv&&iv[1]){
        const st=iv[1]; push(st,s,"w",{inv:1}); s+=st.length;
        const rest=w.slice(st.length); push(rest,s,"w",{suf:1}); break;
      }
      push(w,s,"w");break;
    }
  }
  return T;
}
/* ---------- Homophones : modèle de contexte ---------- */
const SETS=[
 ["a","à","as"],["et","est","es"],["ou","où"],["on","ont"],["son","sont"],["ces","ses","c'est","s'est","sait","sais"],
 ["ce","se","ceux"],["ça","sa"],["la","là","l'a","l'as"],["leur","leurs"],["quand","quant","qu'en"],["sans","s'en","c'en","sent"],
 ["peu","peut","peux"],["mais","mes","m'est","met","mets"],["dans","d'en"],["ni","n'y"],["si","s'y"],["tout","tous","toute","toutes"],
 ["près","prêt"],["quel","quelle","quels","quelles","qu'elle","qu'elles"],["ma","m'a","m'as"],["ta","t'a"],["mon","m'ont"],["ton","t'ont"],
 ["notre","nôtre"],["votre","vôtre"],["du","dû"],["sur","sûr"],["voir","voire"],["fois","foi"],["temps","tant","t'en"],["être","êtes"]
];
const VE=SETS.length; // terminaisons -er / -é / -ez / -ait / -e
const SMAP=new Map(); SETS.forEach((s,i)=>s.forEach((x,j)=>SMAP.set(x,[i,j])));
const HBITS=21,HMASK=(1<<HBITS)-1;
function hstr(s,h){ for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
const SKIPL=new Set("ne n' pas plus jamais point toujours déjà encore bien mal tout rien trop peu beaucoup souvent me m' te t' se s' le la les l' lui leur y en vite aussi même mieux surtout vraiment enfin".split(" "));
function ctxFeats(set,L,R,extra){ // L,R : fonctions i -> mot normalisé
  const f=[],l1=L(1),l2=L(2),l3=L(3),r1=R(1),r2=R(2),r3=R(3);
  const cl1=clsOf(l1),cl2=clsOf(l2),cr1=clsOf(r1),cr2=clsOf(r2);
  let k=1; while(k<6&&(SKIPL.has(L(k))||/ment$/.test(L(k)))) k++;
  const sl=L(k);
  f.push("b","a"+l1,"c"+r1,"d"+l2,"e"+r2,"f"+l1+" "+r1,"g"+l2+" "+l1,"h"+r1+" "+r2,"i"+cl1,"j"+cr1,"k"+cl2,"l"+cr2,
    "m"+cl1+"|"+cr1,"n"+cr1+"|"+cr2,"o"+cl2+"|"+cl1,"p"+l1+"|"+cr1,"q"+cl1+"|"+r1,"r"+sl,"s"+sl+"|"+cr1,"t"+r1.slice(-3),"u"+l3,"v"+r3,"w"+sl+"|"+l1+"|"+cr1);
  if(extra){ f.push("x"+extra,"y"+extra+"|"+l1,"z"+extra+"|"+sl,"A"+extra+"|"+r1); }
  const h0=hstr(String.fromCharCode(200+set),2166136261); return f.map(s=>hstr(s,h0));
}
const cidx=(h,c)=>(Math.imul(h^(c*0x9E3779B1),0x85EBCA6B)>>>(32-HBITS))&HMASK;
let WEI=null;
function score(feats,ncls){
  const z=[]; for(let c=0;c<ncls;c++){ let s=0; for(const h of feats) s+=WEI[cidx(h,c)]; z.push(s/16); }
  const mx=Math.max(...z); let t=0; const e=z.map(x=>{const y=Math.exp(x-mx);t+=y;return y}); return e.map(x=>x/t);
}
/* Verbes du 1er groupe : quelles terminaisons sont possibles ? */
function veClass(l){
  const r=Lex.get(l).filter(x=>x.V&&x.grp==="1"&&/er$/.test(x.lem)); if(!r.length||Lex.get(l).some(x=>x.V&&x.grp!=="1"&&!x.fin)) return null;
  const x=r[0]; let c=-1;
  if(x.Y)c=0; else if(r.some(y=>y.Q))c=1; else if(/ez$/.test(l)&&r.some(y=>y.mode.includes("Ip")))c=2;
  else if(/(ais|ait|aient|ai)$/.test(l)&&r.some(y=>y.mode.includes("Iq")||y.mode.includes("Is")))c=3; else if(/(e|es|ent)$/.test(l)&&r.some(y=>y.mode.includes("Ip")))c=4;
  return c<0?null:{c,lem:x.lem};
}
if(typeof module!=="undefined") module.exports={Lex,tokenize,SETS,VE,SMAP,ctxFeats,cidx,veClass,clsOf,HBITS,setW:w=>{WEI=w},score,fold};
