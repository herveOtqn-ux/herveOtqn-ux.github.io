/* ---------- Plume + Grammalecte ---------- */
let GL=null;
const GL_SUR=new Set(["gn","conj","ppas","infi","imp","vmode","tu","eleu","inte","loc","maj"]);
const GL_NON=["typo","apos","eepi","esp","virg","nbsp","num","nf","chim","bs","pleo","minis","html","md","redon1","redon2","neg","mc","date","tab","liga","ocr","unit","mapos","poncfin","latex","idrule"];
const glCache=new Map();
function glParse(t){ // paragraphe par paragraphe, avec mémoire
  const out=[]; let p=0; for(const l of t.split("\n")){ if(l.trim().length>3){ let r=glCache.get(l); if(!r){ try{ r=[...GL.parse(l,"FR",false,null,false)].map(e=>({s:e.nStart,e:e.nEnd,ty:e.sType,m:e.sMessage,a:[...(e.aSuggestions||[])],id:e.sRuleId})); }catch(x){ r=[]; } if(glCache.size>400)glCache.clear(); glCache.set(l,r); } for(const e of r) out.push(Object.assign({},e,{s:e.s+p,e:e.e+p})); } p+=l.length+1; } return out; }
function analyseTout(t,opt){
  const A=analyse(t,opt); if(!GL) return A;
  // texte déjà corrigé par Plume, avec correspondance des positions
  let c="",p=0; const seg=[]; for(const i of A.filter(i=>i.sure&&i.rep!==null)){ if(i.start>p) seg.push([c.length,p,i.start-p]); c+=t.slice(p,i.start); c+=i.rep; p=i.end; } seg.push([c.length,p,t.length-p]); c+=t.slice(p);
  const back=(s,e)=>{ for(const [a,b,n] of seg) if(s>=a&&e<=a+n) return [b+s-a,b+e-a]; return null; };
  const add=[]; for(const g of glParse(c)){ if(GL_NON.includes(g.ty)||g.ty==="notype"||/eepi|typo|doublon/.test(g.id)) continue; const q=back(g.s,g.e); if(!q) continue; let [s,e]=q; const o=t.slice(s,e); if(/[·⋅]/.test(t.slice(Math.max(0,s-1),e+1))) continue;
    const alts=g.a.filter(x=>x&&x!==o&&!/^#|^[-–—]+$/.test(x)).map(x=>x.replace(/’/g,t.includes("’")&&!t.includes("'")?"’":"'")); 
    const ov=A.find(i=>s<i.end&&e>i.start); if(ov){ if(!ov.sure&&ov.rep!==null&&alts[0]===ov.rep) ov.sure=true; continue; }
    if(add.some(i=>s<i.end&&e>i.start)) continue; if(A.some(i=>!i.sure&&i.rep!==null&&(Math.abs(i.start-e)<2||Math.abs(s-i.end)<2))) continue; if(/^(manqué|plu|parlé|répondu|téléphoné)$/i.test(o)) continue; if(/^fait$/i.test(o)&&/^ mal/.test(t.slice(e))) continue; if(!alts.length) continue; if(perso_(o)) continue;
    const det=/^(le|la|un|une|du|de la|ce|cette|mon|ma|son|sa)$/i.test(o);
    add.push({start:s,end:e,orig:o,rep:alts[0],kind:"gram",msg:g.m.replace(/[“”]/g,'"').replace(/"([^"]*)"/g,"« $1 »").replace(/’/g,"'"),sure:GL_SUR.has(g.ty)&&!(g.ty==="gn"&&!/_1m_/.test(g.id))&&alts.length===1&&!det&&!/^\p{Lu}/u.test(o.replace(/^(.)/,s===0?"a":"$1")),alts:alts.length>1?alts.slice(0,3):undefined,rule:opt&&opt.rule?"GL "+g.id:undefined}); }
  return A.concat(add).sort((a,b)=>a.start-b.start);
}
const perso_=o=>Lex.perso.has(o.toLowerCase());
