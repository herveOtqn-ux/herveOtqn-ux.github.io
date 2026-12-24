{
/* Feuille de match IMP – version simple */
const VERSION='55';
const FB=window.IMP_FB||'https://match-imp-viry-default-rtdb.europe-west1.firebasedatabase.app/';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SYM=['♣','♦','♥','♠','SA'];
const VUL=['personne','NS','EO','tous','NS','EO','tous','personne','EO','tous','personne','NS','tous','personne','NS','EO'];
const VTXT={personne:'Personne vulnérable',NS:'Nord-Sud vulnérables',EO:'Est-Ouest vulnérables',tous:'Tous vulnérables'};
const DEALER=['Nord','Est','Sud','Ouest'];
const PERS=[6,7,8,10,12],TOURS=[1,2,3,4];
const BR=[10,40,80,120,160,210,260,310,360,420,490,590,740,890,1090,1290,1490,1740,1990,2240,2490,2990,3490,3990];
const toImp=d=>{d=Math.abs(d);const i=BR.findIndex(b=>d<=b);return i<0?24:i};
const vulOf=k=>VUL[k%16];
const sgn=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);

/* ---------- marque ---------- */
// t = {l:0..7 (0 = passe générale), c:0..4, d:'NS'|'EO', x:0..2, r:levées au-dessus/en dessous}
function score(t,vu){
  if(!t||!t.l)return 0;
  const L=t.l,s=t.c,x=t.x,r=t.r,v=vu==='tous'||vu===t.d;let sc;
  if(r>=0){
    const per=s<2?20:30;let cp=s===4?40+30*(L-1):per*L;cp*=x===2?4:x===1?2:1;
    sc=cp+(cp>=100?(v?500:300):50);
    if(L===6)sc+=v?750:500;if(L===7)sc+=v?1500:1000;
    sc+=x*50;sc+=r*(x?(v?200:100)*x:(s===4?30:per));
  }else{
    const n=-r;
    if(!x)sc=-(v?100:50)*n;
    else{let p=0;for(let i=1;i<=n;i++)p+=v?(i===1?200:300):(i===1?100:i<=3?200:300);sc=-p*x}
  }
  return t.d==='NS'?sc:-sc;
}
const int=(v,lo,hi)=>{v=Math.round(+v);return Number.isFinite(v)&&v>=lo&&v<=hi?v:null};
function fromArr(a){ // [l,c,d,x,r] -> t (ou null si invalide)
  if(!Array.isArray(a))return null;const l=int(a[0],0,7);if(l===null)return null;
  if(!l)return{l:0,c:3,d:'NS',x:0,r:0};
  const c=int(a[1],0,4),x=int(a[3],0,2),r=int(a[4],-(6+l),7-l);if(c===null||x===null||r===null)return null;
  return{l,c,d:a[2]===1?'EO':'NS',x,r};
}
const toArr=t=>[t.l,t.c,t.d==='EO'?1:0,t.x,t.r];
function ctxt(t){if(!t)return'';if(!t.l)return'Passe';return t.l+SYM[t.c]+(t.x===2?'XX':t.x===1?'X':'')+' '+t.d+' '+(t.r===0?'=':sgn(t.r))}

/* ---------- code du match et chiffrement ---------- */
const ALPH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode(){let s='';while(s.length<8){const b=crypto.getRandomValues(new Uint8Array(16));for(const x of b){if(x<248&&s.length<8)s+=ALPH[x%31]}}return s}
const normCode=s=>String(s||'').toUpperCase().split('').filter(c=>ALPH.includes(c)).join('').slice(0,8);
const showCode=c=>c.slice(0,4)+' '+c.slice(4);
const KC={};
function derive(code){
  if(!KC[code])KC[code]=(async()=>{
    const te=new TextEncoder();
    const h=new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode('match-imp|canal|'+code)));
    const ch='imp-'+[...h.slice(0,16)].map(b=>b.toString(16).padStart(2,'0')).join('');
    const base=await crypto.subtle.importKey('raw',te.encode(code),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('match-imp|cle|v30'),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:128},false,['encrypt','decrypt']);
    return{ch,key};
  })();
  return KC[code];
}
const b64e=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64d=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function seal(key,obj){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(obj))));const all=new Uint8Array(12+ct.length);all.set(iv);all.set(ct,12);return b64e(all)}
async function unseal(key,s){if(typeof s!=='string')return null;try{const a=b64d(s);const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12)},key,a.slice(12));return JSON.parse(new TextDecoder().decode(pt))}catch(e){return null}}
async function fbPut(code,path,obj){const{ch,key}=await derive(code);const r=await fetch(FB+'m/'+ch+'/'+path+'.json',{method:'PUT',body:JSON.stringify(await seal(key,obj)),cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);}
async function fbGet(code,path){const{ch,key}=await derive(code);const r=await fetch(FB+'m/'+ch+(path?'/'+path:'')+'.json',{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);return{data:await r.json(),key}}
async function fbDel(code,path){const{ch}=await derive(code);await fetch(FB+'m/'+ch+'/'+path+'.json',{method:'DELETE',cache:'no-store'}).catch(()=>{})}
const newMid=()=>{const b=crypto.getRandomValues(new Uint8Array(4));return[...b].map(x=>x.toString(36)).join('').slice(0,6)};

/* ---------- mémoire locale ---------- */
const ld=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let ROLE=ld('imp2-role')||'';      // 'cap' | 'tab' | 'voir'
let C=ld('imp2-cap');              // capitaine
let T=ld('imp2-tab');              // table
let V=ld('imp2-voir');             // capitaine adverse
let D=ld('imp2-data')||{mid:'',t:{1:{},2:{}},seen:{1:0,2:0}}; // résultats reçus
const setRole=r=>{ROLE=r;sv('imp2-role',r)};
let DEV=ld('imp2-dev');if(!DEV){DEV=newCode()+newCode();sv('imp2-dev',DEV)} // identifiant de cet appareil
const saveC=()=>sv('imp2-cap',C),saveT=()=>sv('imp2-tab',T),saveV=()=>sv('imp2-voir',V),saveD=()=>sv('imp2-data',D);

/* ---------- petits outils d'interface ---------- */
let toastTimer;function toast(m,ms=3500){const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,ms)}
function chips(el,items,cur,onPick){el.innerHTML='';for(const[v,lab,cls,dis]of items){const b=document.createElement('button');b.type='button';b.textContent=lab;if(cls)b.className=cls;if(v===cur)b.classList.add('on');if(dis)b.disabled=true;b.onclick=()=>onPick(v);el.appendChild(b)}}
function show(view){for(const v of['vHome','vSetup','vBoard','vJoin','vTable','vHist','vHelp','vContact'])$(v).hidden=v!==view;$('homeBtn').hidden=view==='vHome';$('footVer').hidden=view==='vHome';scrollTo(0,0)}
document.querySelectorAll('.ver').forEach(e=>e.textContent=VERSION);
const appUrl=()=>location.href.split('#')[0].split('?')[0];
const SEATS=['a1n','a1s','a1e','a1o','a2n','a2s','a2e','a2o'];
const pair=(a,i)=>a&&a[i]&&a[i+1]?a[i]+' et '+a[i+1]:'';
// a1 = table 1 [Nord, Sud, Est, Ouest] ; a2 = table 2 [Nord, Sud, Est, Ouest]
function lineup(cfg,m){const L=cfg.L&&cfg.L[m];return L&&L.a1?L:{a1:cfg.a1,a2:cfg.a2}}
const swapPairs=v=>[v[0],v[1],v[4],v[5],v[2],v[3],v[6],v[7]]; // les paires adverses changent de table
function segments(cfg,played){ // nombre de manches jouées par chaque joueur
  const s={1:{},2:{}};for(let m=0;m<cfg.tours;m++){if(played&&!played[m])continue;const l=lineup(cfg,m),v=[...(l.a1||[]),...(l.a2||[])];
    v.forEach((p,i)=>{if(p){const t=SEATTEAM[i];s[t][p]=(s[t][p]||0)+1}})}return s}
function tableLine(cfg,n,m=0){const a=lineup(cfg,m)['a'+n],ns=n===1?cfg.c1:cfg.c2,eo=n===1?cfg.c2:cfg.c1;if(!pair(a,0))return'';return`${pair(a,0)} (${ns}) contre ${pair(a,2)} (${eo})`}

/* ---------- saisie d'une donne (gros boutons) ---------- */
function entryUI(box,t,k,onChange){
  box.innerHTML='<label>Contrat</label><div class="chips" data-r="l"></div>'+
    '<div data-more><label>Couleur</label><div class="chips" data-r="c"></div>'+
    '<label>Joué par</label><div class="chips" data-r="d"></div>'+
    '<label>Contre</label><div class="chips" data-r="x"></div>'+
    '<label>Résultat</label><div class="chips" data-r="r"></div></div>'+
    '<div class="preview" data-r="p"></div>';
  const q=r=>box.querySelector('[data-r="'+r+'"]');
  const draw=()=>{
    chips(q('l'),[[0,'Passe'],...[1,2,3,4,5,6,7].map(n=>[n,String(n)])],t.l,v=>{t.l=v;if(v&&(t.r<-(6+v)||t.r>7-v))t.r=0;draw();onChange()});
    box.querySelector('[data-more]').hidden=!t.l;
    if(t.l){
      chips(q('c'),SYM.map((s,i)=>[i,s,i===1||i===2?'r':'']),t.c,v=>{t.c=v;draw();onChange()});
      chips(q('d'),[['NS','Nord-Sud'],['EO','Est-Ouest']],t.d,v=>{t.d=v;draw();onChange()});
      chips(q('x'),[[0,'Non contré'],[1,'Contré X'],[2,'Surcontré XX']],t.x,v=>{t.x=v;draw();onChange()});
      const rs=[];for(let r=-(6+t.l);r<=7-t.l;r++)rs.push([r,r===0?'= Juste fait':r<0?'Chute '+(-r):'+'+r]);
      rs.sort((a,b)=>(a[0]===0?-1:b[0]===0?1:0)||(a[0]>0&&b[0]<0?-1:a[0]<0&&b[0]>0?1:Math.abs(a[0])-Math.abs(b[0])));
      chips(q('r'),rs,t.r,v=>{t.r=v;draw();onChange()});
    }
    const s=score(t,vulOf(k));
    q('p').textContent=t.l===undefined?'':(t.l?ctxt(t)+'  →  ':'Passe générale  →  ')+(s===0?'0 point':(s>0?'Nord-Sud ':'Est-Ouest ')+'+'+Math.abs(s));
  };
  draw();
}
const blankT=()=>({l:undefined,c:3,d:'NS',x:0,r:0});

/* =================== CAPITAINE =================== */
let ROST=ld('imp2-rosters')||{},RNAME=ld('imp2-clubnames')||{};
const STOP=new Set(['bridge','club','de','du','des','la','le','l','d','et']);
const rkey=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w&&!STOP.has(w)).join('');
function findRoster(name){const k=rkey(name);if(!k)return null;if(ROST[k])return ROST[k];if(k.length<4)return null;
  const hit=Object.keys(ROST).find(x=>x.includes(k)||k.includes(x));return hit?ROST[hit]:null}
function clubList(){const dl=$('clubs');if(dl)dl.innerHTML=Object.keys(RNAME).map(k=>`<option value="${esc(RNAME[k])}">`).join('')}
const SEATTEAM=[1,1,2,2,2,2,1,1];
/* ---------- import des feuilles de match FFB (PDF) ---------- */
let pdfLib=null;
function loadPdf(){if(pdfLib)return pdfLib;pdfLib=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='lib/pdf.min.js';
  s.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js';ok(window.pdfjsLib)};s.onerror=()=>{pdfLib=null;ko()};document.head.appendChild(s)});return pdfLib}
async function pdfText(file){const lib=await loadPdf();const doc=await lib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;let t='';
  for(let i=1;i<=doc.numPages;i++){const c=await(await doc.getPage(i)).getTextContent();for(const it of c.items)t+=(it.str||'')+(it.hasEOL?'\n':' ')}return t}
const cleanClub=s=>s.replace(/\s+/g,' ').trim().replace(/^(bridge club|club de bridge|club)( (de|du|des|d'))? /i,'').replace(/^(de|du) /i,'');
function parseFFB(t){
  t=t.replace(/[ \t]+/g,' ');
  const iR=t.search(/Équipe reçue/);const mH=t.match(/Équipe receveuse\s*\[([^\]]+)\]/),mA=t.match(/Équipe reçue\s*\[([^\]]+)\]/);
  if(iR<0||!mH||!mA)return null;
  const pl=[],re=/([A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ'\- ]*[A-ZÀ-ÖØ-Þ] [A-Z]\.)\s*Licence\s*\d+/g;let m;
  while((m=re.exec(t)))pl.push({n:m[1].trim(),home:m.index<iR});
  const tour=(t.match(/Tour (\d+)/)||[])[1]||'',date=(t.match(/Tour \d+ • (\d\d\/\d\d\/\d{4})/)||[])[1]||'';
  return{tour,date,teams:[{c:cleanClub(mH[1]),j:pl.filter(p=>p.home).map(p=>p.n)},{c:cleanClub(mA[1]),j:pl.filter(p=>!p.home).map(p=>p.n)}]};
}
function mergeTeam(c,list){const k=rkey(c);if(!k||!list.length)return;const cur=ROST[k]||[];
  for(const p of list)if(!cur.some(x=>x.toLowerCase()===p.toLowerCase()))cur.push(p.slice(0,60));ROST[k]=cur.slice(0,30);if(!RNAME[k])RNAME[k]=c.slice(0,60)}
function loadScript(src,name){return new Promise((ok,ko)=>{if(window[name])return ok(window[name]);const s=document.createElement('script');s.src=src;s.onload=()=>ok(window[name]);s.onerror=ko;document.head.appendChild(s)})}
async function unzipEntry(buf,want){ // lit un fichier dans un .docx (zip)
  const u=new Uint8Array(buf),dv=new DataView(buf);let e=u.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)return null;
  let p=dv.getUint32(e+16,true);const n=dv.getUint16(e+10,true);
  for(let i=0;i<n;i++){const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),fl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
    const name=new TextDecoder().decode(u.slice(p+46,p+46+fl));p+=46+fl+xl+cl;if(name!==want)continue;
    const st=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true),data=u.slice(st,st+csz);
    if(meth===0)return new TextDecoder().decode(data);
    const ds=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return await new Response(ds).text()}
  return null}
async function anyText(f){ // texte brut de n'importe quel fichier pris en charge
  const n=f.name.toLowerCase();
  if(n.endsWith('.pdf'))return{text:await pdfText(f)};
  if(/\.(xlsx|xlsm|xls|ods|csv)$/.test(n)){const X=await loadScript('lib/xlsx.mini.min.js','XLSX');const wb=X.read(await f.arrayBuffer(),{type:'array'});
    const cells=[],rows=[];for(const s of wb.SheetNames)for(const row of X.utils.sheet_to_json(wb.Sheets[s],{header:1,raw:false})){const r=row.filter(c=>c!=null&&String(c).trim()).map(String);cells.push(...r);rows.push(r.join(' '))}return{text:rows.join('\n'),cells}}
  if(n.endsWith('.docx')){const x=await unzipEntry(await f.arrayBuffer(),'word/document.xml');if(!x)throw 0;
    return{text:x.replace(/<\/w:p>|<w:tab\/>|<\/w:tc>/g,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&apos;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>')}}
  return{text:await f.text()};
}
const NOTNAME=/\b(club|bridge|equipe|équipe|licence|tour|total|poule|match|forfait|imp|pénalité|penalite|segments?|joués?|signature|capitaine|résultats?|fédération|federation|française|comité|comite|division|interclubs?|qualifications?|page|date|heure|table|nord|sud|est|ouest|manche|donnes?|score|classement|points?|sur|pour|avec)\b/i;
function findNames(text,cells){
  const out=[],seen=new Set(),add=n=>{n=n.replace(/\s+/g,' ').trim();const k=n.toLowerCase();if(n.length<4||n.length>45||seen.has(k)||NOTNAME.test(n))return;seen.add(k);out.push(n)};
  const U="A-ZÀ-ÖØ-Þ",L="a-zà-öø-ÿ";
  const pats=[new RegExp(`\\b([${U}][${U}'\\-]+(?: [${U}][${U}'\\-]+)? [${U}]\\.)`,'g'),            // NOM P.
    new RegExp(`\\b([${U}][${U}'\\-]{1,}(?: [${U}][${U}'\\-]+)? [${U}][${L}']+(?:-[${U}][${L}']+)?)\\b`,'g'), // NOM Prénom
    new RegExp(`\\b([${U}][${L}']+(?:-[${U}][${L}']+)? [${U}][${U}'\\-]{1,}(?: [${U}][${U}'\\-]+)?)\\b`,'g')]; // Prénom NOM
  for(const line of text.split(/\n/))for(const re of pats){re.lastIndex=0;let m;while((m=re.exec(line)))add(m[1])}
  if(cells)for(const c of cells){const s=c.trim();if(/^[A-Za-zÀ-ÿ'\- .]+$/.test(s)&&s.split(' ').length>=2&&s.split(' ').length<=4)add(s)}
  return out.slice(0,200);
}
let SOFT=[];
function softShow(names,from,onAdd){
  for(const n of names)if(!SOFT.some(x=>x.n.toLowerCase()===n.toLowerCase()))SOFT.push({n,on:true});
  const box=$('softBox');box.hidden=!SOFT.length;if(!SOFT.length)return;
  const draw=()=>{
    $('softList').innerHTML=SOFT.map((x,i)=>`<label class="sname"><input type="checkbox" data-i="${i}"${x.on?' checked':''}> ${esc(x.n)}</label>`).join('');
    $('softList').querySelectorAll('input').forEach(c=>c.onchange=()=>{SOFT[+c.dataset.i].on=c.checked});
  };
  $('softAll').onclick=()=>{const all=SOFT.every(x=>x.on);SOFT.forEach(x=>x.on=!all);draw()};
  $('softAdd').onclick=()=>{const club=$('softClub').value.trim();if(!club){toast('Indiquez le club de ces joueurs.');$('softClub').focus();return}
    const pick=SOFT.filter(x=>x.on).map(x=>x.n);if(!pick.length){toast('Cochez au moins un joueur.');return}
    mergeTeam(club,pick);sv('imp2-rosters',ROST);sv('imp2-clubnames',RNAME);SOFT=SOFT.filter(x=>!x.on);
    toast(pick.length+' joueur'+(pick.length>1?'s':'')+' ajouté'+(pick.length>1?'s':'')+' à '+club+'.',4000);$('softClub').value='';
    if(!SOFT.length)box.hidden=true;else draw();onAdd&&onAdd()};
  $('softClose').onclick=()=>{SOFT=[];box.hidden=true};
  $('softFrom').textContent=from;draw();box.scrollIntoView({behavior:'smooth',block:'start'});
}
async function importFFB(files,done){
  const msg=$('impMsg');msg.textContent='Lecture des feuilles…';let ok=0,bad=0;const seen=new Set(),lines=[];
  const soft=[],softFiles=[];
  for(const f of files){try{const got=await anyText(f);const r=f.name.toLowerCase().endsWith('.pdf')?parseFFB(got.text):null;
    if(!r){const nm=findNames(got.text,got.cells);if(nm.length){soft.push(...nm);softFiles.push(f.name)}else bad++;continue}ok++;
    for(const tm of r.teams){mergeTeam(tm.c,tm.j);seen.add(RNAME[rkey(tm.c)]||tm.c)}
    lines.push([+r.tour||99,(r.tour?'Tour '+r.tour:'')+(r.date?' · '+r.date:'')+' : '+r.teams[0].c+' – '+r.teams[1].c])}catch(e){bad++}}
  lines.sort((a,b)=>a[0]-b[0]);
  sv('imp2-rosters',ROST);sv('imp2-clubnames',RNAME);
  msg.innerHTML=(!ok&&soft.length)?'':ok?`<b>${ok} feuille${ok>1?'s':''} importée${ok>1?'s':''}</b>, ${seen.size} équipes enregistrées.`+(bad?` ${bad} fichier${bad>1?'s':''} non reconnu${bad>1?'s':''}.`:'')+'<br>'+lines.map(l=>esc(l[1])).join('<br>'):'Aucune feuille de match FFB reconnue dans ces fichiers.';
  if(ok&&done)done();
  if(soft.length){if(!ok)msg.textContent='';softShow(soft,softFiles.join(', ')+' : '+soft.length+' nom'+(soft.length>1?'s':'')+' trouvé'+(soft.length>1?'s':'')+'.',done)}
} // équipe de chaque place : a1n a1s a1e a1o a2n a2s a2e a2o
function setupForm(edit){
  const c=edit?C:{c1:C&&C.c1||'',c2:'',per:C&&C.per||8,tours:C&&C.tours||2,a1:['','','',''],a2:['','','','']};
  $('setupNote').hidden=edit||!C;if(C&&!edit)$('setupNote').textContent='Le match précédent ('+C.c1+' – '+C.c2+') sera remplacé. Les tables devront taper le nouveau code.';
  $('setupTitle').textContent=edit?'Modifier le match':'Nouveau match';
  $('saveSetup').textContent=edit?'Enregistrer':'Créer le match';
  $('c1').value=c.c1;$('c2').value=c.c2;
  let per=c.per,tours=c.tours;
  const V=[],manual=[];
  for(let m=0;m<4;m++){const l=edit?lineup(c,m):null;const v=l?[...(l.a1||[]),...(l.a2||[])].concat(Array(8).fill('')).slice(0,8):Array(8).fill('');
    V.push(v.map(x=>x||''));manual.push(!!(edit&&c.L&&c.L[m]))}
  const R={1:[...(findRoster(c.c1)||[])],2:[...(findRoster(c.c2)||[])]};clubList();
  V.forEach(v=>v.forEach((p,i)=>{if(p&&!R[SEATTEAM[i]].includes(p))R[SEATTEAM[i]].push(p)}));
  const autoFrom=m=>{for(let k=m+1;k<4;k++)if(!manual[k])V[k]=swapPairs(V[k-1]);else break};
  const SEATN=['Nord','Sud','Est','Ouest'];
  const drawSeats=()=>{
    const c1=$('c1').value.trim()||'votre club',c2=$('c2').value.trim()||'club adverse';let h='';
    for(let m=0;m<tours;m++){
      h+=`<h2 style="margin-top:22px">${tours>1?'Manche '+(m+1):'Placement des joueurs'}</h2>`+(m?`<p class="mute">Les paires de ${esc(c2)} changent de table : c'est proposé tout seul, vous pouvez le modifier.</p>`:'');
      for(const t of[1,2]){h+=`<p class="tlab"><b>Table ${t}</b></p>`;
        for(const half of[0,1]){const base=(t-1)*4+half*2,team=SEATTEAM[base];
          h+=`<label>${half?'Est-Ouest':'Nord-Sud'} : ${esc(team===1?c1:c2)}</label><div class="duo">`;
          for(const i of[base,base+1]){const val=V[m][i],taken=new Set(V[m].filter((x,k)=>k!==i&&x&&SEATTEAM[k]===team));
            h+=`<select data-m="${m}" data-i="${i}">`+(R[team].length?`<option value="">${SEATN[i%4]} : choisir…</option>`+R[team].map(n=>`<option${taken.has(n)?' disabled':''}${n===val?' selected':''}>${esc(n)}</option>`).join(''):`<option value="">${SEATN[i%4]} : ajoutez d'abord les joueurs</option>`)+'</select>'}
          h+='</div>'}}}
    $('players').innerHTML=h;
    $('players').querySelectorAll('select').forEach(sel=>sel.onchange=()=>{const m=+sel.dataset.m;V[m][+sel.dataset.i]=sel.value;if(m)manual[m]=true;autoFrom(m);drawSeats()});
  };
  autoFrom(0);
  const drawRoster=t=>{
    const box=$('r'+t+'list');
    box.innerHTML=R[t].length?R[t].map((n,i)=>`<span class="pname">${esc(n)}<button type="button" data-i="${i}" aria-label="Retirer ${esc(n)}">✕</button></span>`).join(''):'<span class="mute">Aucun joueur pour l\'instant.</span>';
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{R[t].splice(+b.dataset.i,1);drawRoster(t);drawSeats()});
  };
  const add=t=>{const inp=$('r'+t+'in'),n=inp.value.trim().replace(/\s+/g,' ').slice(0,60);if(!n)return;
    if(!R[t].some(x=>x.toLowerCase()===n.toLowerCase()))R[t].push(n);inp.value='';inp.focus();drawRoster(t);drawSeats()};
  for(const t of[1,2]){$('r'+t+'add').onclick=()=>add(t);$('r'+t+'in').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add(t)}};$('r'+t+'in').value=''}
  const lab=()=>{const c1=$('c1').value.trim()||'votre club',c2=$('c2').value.trim()||'club adverse';
    $('r1t').textContent='Joueurs de '+c1;$('r2t').textContent='Joueurs de '+c2;drawSeats()};
  const club=t=>()=>{lab();const r=findRoster($('c'+t).value);if(!R[t].length&&r){R[t]=[...r];drawRoster(t);drawSeats()}};
  $('c1').oninput=lab;$('c2').oninput=lab;$('c1').onchange=club(1);$('c2').onchange=club(2);
  lab();drawRoster(1);drawRoster(2);drawSeats();
  $('impMsg').textContent='';$('impFile').value='';
  $('impBtn').onclick=()=>$('impFile').click();
  $('impFile').onchange=()=>{const fs=[...$('impFile').files];if(fs.length)importFFB(fs,()=>{clubList();
    for(const t of[1,2]){const r=findRoster($('c'+t).value);if(r){for(const p of r)if(!R[t].includes(p))R[t].push(p);drawRoster(t)}}drawSeats()})};
  const dp=()=>chips($('perChips'),PERS.map(n=>[n,String(n)]),per,v=>{per=v;dp()});
  const dt=()=>chips($('toursChips'),TOURS.map(n=>[n,String(n)]),tours,v=>{tours=v;dt();drawSeats()});
  dp();dt();
  $('saveSetup').onclick=()=>{
    const c1=$('c1').value.trim(),c2=$('c2').value.trim();
    if(!c1||!c2){toast('Indiquez le nom des deux clubs.');return}
    if(rkey(c1)===rkey(c2)){toast('Les deux clubs doivent avoir des noms différents.');return}
    for(let m=0;m<tours;m++)if(V[m].some(x=>!x)){toast(tours>1?'Choisissez les 4 joueurs de chaque table, pour chaque manche (manche '+(m+1)+').':'Choisissez les 4 joueurs de chaque table.');
      const s=$('players').querySelector(`select[data-m="${m}"][data-i="${V[m].findIndex(x=>!x)}"]`);if(s){s.focus();s.scrollIntoView({block:'center'})}return}
    ROST[rkey(c1)]=R[1].slice(0,30);ROST[rkey(c2)]=R[2].slice(0,30);RNAME[rkey(c1)]=c1;RNAME[rkey(c2)]=c2;sv('imp2-rosters',ROST);sv('imp2-clubnames',RNAME);
    const L=V.slice(0,tours).map(v=>({a1:v.slice(0,4),a2:v.slice(4)})),a1=L[0].a1,a2=L[0].a2;
    if(edit){Object.assign(C,{c1,c2,per,tours,a1,a2,L})}
    else{C={code:newCode(),mid:newMid(),c1,c2,per,tours,a1,a2,L,man:{1:{},2:{}},showCode:true};D={mid:C.mid,t:{1:{},2:{}},seen:{1:0,2:0}};saveD()}
    $('toast').hidden=true;saveC();setRole('cap');publishCfg();openBoard();
  };
  show('vSetup');
  if(!edit&&c.c1)club(1)();
}
let cfgOk=null;
async function publishCfg(){
  if(!C)return;
  try{await fbPut(C.code,'cfg',{m:C.mid,c1:C.c1,c2:C.c2,per:C.per,tours:C.tours,a1:C.a1,a2:C.a2,L:C.L});cfgOk=true}
  catch(e){cfgOk=false;setTimeout(publishCfg,15000)}
  renderBoard();
}
let VIEW=null; // match de l'historique affiché
let HIST=ld('imp2-hist')||[];const saveH=()=>sv('imp2-hist',HIST);
function cfgNow(){if(VIEW)return VIEW.cfg;return ROLE==='cap'?C:(V&&V.cfg)}
function archive(cfg,s1,s2,ms){
  if(ROLE!=='cap'&&ROLE!=='voir')return;const mid=ROLE==='cap'?C.mid:cfg.m,code=curCode();if(!mid||!code)return;
  const r={1:{},2:{}};let any=false;
  for(const n of[1,2])for(let k=0;k<cfg.per*cfg.tours;k++){const e=eff(n,k);if(e){r[n][k]=toArr(e.t);any=true}}
  if(!any)return;
  const id=code+'-'+mid;let h=HIST.find(x=>x.id===id);
  const c={c1:cfg.c1,c2:cfg.c2,a1:cfg.a1,a2:cfg.a2,L:cfg.L,per:cfg.per,tours:cfg.tours};
  if(h&&h.ms&&JSON.stringify(h.r)===JSON.stringify(r)&&JSON.stringify(h.cfg)===JSON.stringify(c))return;
  if(!h){h={id,date:Date.now()};HIST.unshift(h)}
  Object.assign(h,{cfg:c,r,s1,s2,ms});HIST=HIST.slice(0,60);saveH();
}
const fdate=t=>new Date(t).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
let hdel={};
function openHistList(){
  VIEW=null;if(es){es.close();es=null}
  $('title').textContent='Matchs précédents';
  const box=$('histList');
  $('season').innerHTML=seasonTable();$('season').hidden=!HIST.length;
  const cp=$('copySeason');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(seasonText);toast('Tableau copié : collez-le dans un e-mail.')}catch(e){prompt('Copiez ce texte :',seasonText)}};
  if(!HIST.length){box.innerHTML='<p class="mute">Aucun match enregistré.</p>'}
  else box.innerHTML=HIST.map((h,i)=>`<div class="card hrow"><button class="hopen" data-i="${i}"><span class="mute">${esc(fdate(h.date))}</span><br><b>${esc(h.cfg.c1)} ${h.s1} – ${h.s2} ${esc(h.cfg.c2)}</b></button><button class="hdel" data-i="${i}">Effacer</button></div>`).join('');
  box.querySelectorAll('.hopen').forEach(b=>b.onclick=()=>openHist(HIST[+b.dataset.i]));
  box.querySelectorAll('.hdel').forEach(b=>b.onclick=()=>{const h=HIST[+b.dataset.i];
    if(!hdel[h.id]||Date.now()-hdel[h.id]>5000){hdel[h.id]=Date.now();b.textContent='Sûr ?';b.classList.add('arm');return}
    HIST=HIST.filter(x=>x!==h);saveH();toast('Match effacé de l\'historique.');openHistList()});
  show('vHist');
}
function histMS(h){ // scores par manche (recalculés si besoin)
  if(h.ms)return h.ms;const c=h.cfg,ms=[];
  for(let m=0;m<c.tours;m++){let a=0,b=0;for(let i=0;i<c.per;i++){const k=m*c.per+i,x=h.r[1]&&h.r[1][k],y=h.r[2]&&h.r[2][k];
    if(x&&y){const d=score(fromArr(x),vulOf(k))-score(fromArr(y),vulOf(k)),imp=toImp(d);if(d>0)a+=imp;else if(d<0)b+=imp}}ms.push([a,b])}
  return ms}
let seasonText='';
function seasonTable(){
  if(!HIST.length)return'';const rows=[...HIST].sort((a,b)=>a.date-b.date);const maxM=Math.max(...rows.map(h=>histMS(h).length));
  let g=0,p=0,n=0,F=0,A=0;const tl=[];
  const body=rows.map(h=>{const ms=histMS(h),s1=h.s1,s2=h.s2;F+=s1;A+=s2;const res=s1>s2?'Gagné':s1<s2?'Perdu':'Nul';res==='Gagné'?g++:res==='Perdu'?p++:n++;
    const d=new Date(h.date).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'});
    tl.push(`${d} ${h.cfg.c1} – ${h.cfg.c2} : `+ms.map((m,i)=>`M${i+1} ${m[0]}-${m[1]}`).join(', ')+` · total ${s1}-${s2} · ${res}`);
    return`<tr><td>${d}</td><td class="adv">${esc(h.cfg.c2)}</td>${Array.from({length:maxM},(_,i)=>`<td>${ms[i]?ms[i][0]+'-'+ms[i][1]:''}</td>`).join('')}<td><b>${s1}-${s2}</b></td><td class="${res==='Gagné'?'win':res==='Perdu'?'lose':''}">${res}</td></tr>`}).join('');
  seasonText='Récapitulatif des matchs\n'+tl.join('\n')+`\nBilan : ${rows.length} matchs · ${g} gagnés, ${p} perdus, ${n} nuls · IMP marqués ${F}, encaissés ${A} (${F-A>=0?'+':''}${F-A})`;
  setTimeout(()=>{const b=$('printSeason');if(b)b.onclick=printSeason},0);
  return`<div class="card" style="padding:12px"><h2>Tableau récapitulatif</h2><div style="overflow-x:auto"><table class="recap"><tr><th>Date</th><th>Adversaire</th>${Array.from({length:maxM},(_,i)=>`<th>M${i+1}</th>`).join('')}<th>Total</th><th>Résultat</th></tr>${body}
    <tr class="tot"><td colspan="${2+maxM}">${rows.length} match${rows.length>1?'s':''} · ${g} G · ${p} P${n?' · '+n+' N':''}</td><td>${F}-${A}</td><td>${F-A>=0?'+':''}${F-A}</td></tr></table></div>
    <button class="big go" id="printSeason">Imprimer ou enregistrer en PDF</button><button class="big soft" id="copySeason">Copier le tableau (pour e-mail)</button></div>`;
}
function openHist(h){
  VIEW=h;$('toTab').hidden=true;$('playCard').hidden=true;$('title').textContent='Match du '+new Date(h.date).toLocaleDateString('fr-FR');
  $('capBtns').hidden=true;$('tapHint').hidden=true;$('codeCard').hidden=true;$('showCode').hidden=true;$('histBack').hidden=false;
  show('vBoard');renderBoard();
}
$('histBack').onclick=openHistList;
function openBoard(){
  VIEW=null;$('histBack').hidden=true;$('toTab').hidden=!(ROLE==='cap'&&T&&C&&T.code===C.code);$('playCard').hidden=!(ROLE==='cap'&&C&&!(T&&T.code===C.code));if(T)$('toTab').textContent='Saisir les donnes de la table '+T.n;
  const cap=ROLE==='cap',cfg=cfgNow();
  $('title').textContent=cap?'Feuille du capitaine':'Feuille du match';
  $('capBtns').hidden=!cap;$('tapHint').hidden=!cap;
  $('codeCard').hidden=!cap||!C.showCode;$('showCode').hidden=!cap||C.showCode;
  if(cap){
    $('codeTxt').textContent=showCode(C.code);
    try{const q=qrcode(0,'M');q.addData(appUrl()+'#code='+C.code);q.make();$('qrBox').innerHTML=q.createImgTag(6,8)}catch(e){$('qrBox').innerHTML=''}
  }
  show('vBoard');startListen();renderBoard();
}
function eff(n,k){if(VIEW){const a=VIEW.r[n]&&VIEW.r[n][k];return a?{t:fromArr(a),man:false}:null}const m=ROLE==='cap'&&C.man&&C.man[n]&&C.man[n][k];if(m)return{t:fromArr(m),man:true};const a=D.t[n]&&D.t[n][k];return a?{t:fromArr(a),man:false}:null}
function renderBoard(){
  if($('vBoard').hidden)return;const cfg=cfgNow();if(!cfg)return;
  const n1=cfg.c1||'Club 1',n2=cfg.c2||'Club 2';
  $('n1').textContent=n1;$('n2').textContent=n2;$('lineups').innerHTML=Array.from({length:cfg.tours},(_,m)=>(cfg.tours>1&&cfg.L?`<p class="tl" style="margin-top:10px"><b>Manche ${m+1}</b></p>`:'')+[1,2].map(n=>`<p class="tl"><b>Table ${n}</b> : ${esc(tableLine(cfg,n,m)||'joueurs non indiqués')}</p>`).join('')).slice(0,cfg.L?cfg.tours:1).join('');$('h1').textContent=n1.slice(0,10);$('h2').textContent=n2.slice(0,10);
  const st=[];
  for(const n of[1,2]){const cnt=Object.keys(D.t[n]||{}).length,ago=D.seen[n]?Math.round((Date.now()-D.seen[n])/60000):null;
    st.push(cnt?`<span class="pill ok">Table ${n} : ${cnt} donne${cnt>1?'s':''} reçue${cnt>1?'s':''}${ago!==null?' · il y a '+(ago<1?'moins d\'1 min':ago+' min'):''}</span>`:`<span class="pill">Table ${n} : rien reçu</span>`)}
  if(ROLE==='cap'&&cfgOk===false)st.push('<span class="pill warn">Pas de réseau : nouvel essai bientôt</span>');
  if(liveState==='err')st.push('<span class="pill warn">Liaison internet coupée : nouvel essai…</span>');
  $('status').innerHTML=VIEW?'':st.join('');
  let h='',T1=0,T2=0,lines=[];const MS=[],SW=[];let played=0,w1=0,w2=0,eq=0;
  for(let m=0;m<cfg.tours;m++){
    let a=0,b=0;
    for(let i=0;i<cfg.per;i++){
      const k=m*cfg.per+i,e1=eff(1,k),e2=eff(2,k),v=vulOf(k);
      const s1=e1?score(e1.t,v):null,s2=e2?score(e2.t,v):null;
      let i1='',i2='';
      if(e1&&e2){const d=s1-s2,imp=toImp(d);played++;if(d>0){a+=imp;i1=imp}else if(d<0){b+=imp;i2=imp}else{i1='0';i2='0'}
        if(imp>0){d>0?w1++:w2++;SW.push({k,imp,c:d>0?n1:n2})}else eq++}
      const cell=(e,s,n)=>`<td class="cell" data-n="${n}" data-k="${k}">${e?esc(ctxt(e.t))+'<br><b>'+(s>0?'+':'')+s+'</b>'+(e.man?' <span class="man">✎</span>':''):'<span class="mute">—</span>'}</td>`;
      h+=`<tr><td><b>${k+1}</b></td>${cell(e1,s1,1)}${cell(e2,s2,2)}<td><b>${i1}</b></td><td><b>${i2}</b></td></tr>`;
    }
    h+=`<tr class="sub"><td colspan="3">Manche ${m+1}</td><td>${a}</td><td>${b}</td></tr>`;
    lines.push(`Manche ${m+1} : ${n1} ${a} IMP, ${n2} ${b} IMP`);MS.push([a,b]);T1+=a;T2+=b;
  }
  h+=`<tr class="tot"><td colspan="3">Total</td><td>${T1}</td><td>${T2}</td></tr>`;
  $('rows').innerHTML=h;$('v1').textContent=T1;$('v2').textContent=T2;
  const vd=T1>T2?`${n1} gagne de ${T1-T2} IMP`:T2>T1?`${n2} gagne de ${T2-T1} IMP`:'Égalité';
  $('verdict').textContent=T1||T2?vd:'Le match commence';
  const pls=Array.from({length:cfg.L?cfg.tours:1},(_,m)=>[1,2].map(n=>tableLine(cfg,n,m)&&(cfg.L&&cfg.tours>1?'Manche '+(m+1)+', table ':'Table ')+n+' : '+tableLine(cfg,n,m)).filter(Boolean).join('\n')).filter(Boolean).join('\n');
  SW.sort((x,y)=>y.imp-x.imp);const top=SW.slice(0,3);
  const diff=(a,b)=>a>b?`${n1} +${a-b}`:b>a?`${n2} +${b-a}`:'égalité';
  $('synth').innerHTML=played?`<h2>Synthèse du match</h2>
    <table class="syn"><tr><th></th><th>${esc(n1)}</th><th>${esc(n2)}</th><th>Écart</th></tr>
    ${MS.map((m,i)=>`<tr><td>Manche ${i+1}</td><td>${m[0]}</td><td>${m[1]}</td><td>${esc(diff(m[0],m[1]))}</td></tr>`).join('')}
    <tr class="tot"><td>Total</td><td>${T1}</td><td>${T2}</td><td>${esc(diff(T1,T2))}</td></tr></table>
    <p><b>${esc(vd)}</b></p>
    <p>Donnes jouées : ${played} sur ${cfg.per*cfg.tours}<br>Donnes gagnées : ${esc(n1)} ${w1} · ${esc(n2)} ${w2} · égales ${eq}</p>
    ${segHTML(cfg,MS)}
    ${top.length?'<p><b>Plus gros écarts</b><br>'+top.map(s=>`Donne ${s.k+1} : ${s.imp} IMP pour ${esc(s.c)}`).join('<br>')+'</p>':''}`:'';
  $('synth').hidden=!played;
  lastText=`Match ${n1} – ${n2}\n`+(pls?pls+'\n':'')+lines.join('\n')+`\nTotal : ${n1} ${T1} IMP, ${n2} ${T2} IMP\n${vd}`+
    (played?`\nDonnes jouées : ${played} · gagnées ${n1} ${w1}, ${n2} ${w2}, égales ${eq}`+(top.length?'\nPlus gros écarts : '+top.map(s=>`donne ${s.k+1} ${s.imp} IMP (${s.c})`).join(', '):''):'');
  if(!VIEW)archive(cfg,T1,T2,MS);
  gsShow();if(!VIEW&&ROLE==='cap'&&GS&&played===cfg.per*cfg.tours)gsSend(true);
  if(ROLE==='cap'&&!VIEW)$('rows').querySelectorAll('td.cell').forEach(td=>td.onclick=()=>editCell(+td.dataset.n,+td.dataset.k));
}
let lastText='';
function segHTML(cfg,MS){const played=MS.map(m=>m[0]+m[1]>=0);const s=segments(cfg,null);
  const part=t=>Object.entries(s[t]).map(([p,n])=>`${esc(p)} ${n}`).join(' · ');
  if(!Object.keys(s[1]).length)return'';return`<p><b>Segments joués</b><br>${esc(cfg.c1)} : ${part(1)}<br>${esc(cfg.c2)} : ${part(2)}</p>`}
function printHTML(html){const p=$('printArea');p.innerHTML=html;document.body.classList.add('printing');setTimeout(()=>{window.print()},150)}
addEventListener('afterprint',()=>{document.body.classList.remove('printing');$('printArea').innerHTML=''});
function printMatch(){
  const cfg=cfgNow();if(!cfg)return;const n1=cfg.c1,n2=cfg.c2;
  const date=VIEW?new Date(VIEW.date):new Date();
  let rows='',T1=0,T2=0;
  for(let m=0;m<cfg.tours;m++){let a=0,b=0;
    rows+=`<tr class="mh"><td colspan="8">Manche ${m+1}</td></tr>`;
    for(let i=0;i<cfg.per;i++){const k=m*cfg.per+i,v=vulOf(k),e1=eff(1,k),e2=eff(2,k),s1=e1?score(e1.t,v):null,s2=e2?score(e2.t,v):null;let i1='',i2='';
      if(e1&&e2){const d=s1-s2,imp=toImp(d);if(d>0){a+=imp;i1=imp}else if(d<0){b+=imp;i2=imp}else{i1=0;i2=0}}
      rows+=`<tr><td>${k+1}</td><td>${DEALER[k%4][0]} · ${v==='personne'?'Pers.':v==='tous'?'Tous':v}</td><td>${e1?esc(ctxt(e1.t)):''}</td><td>${e1?s1:''}</td><td>${e2?esc(ctxt(e2.t)):''}</td><td>${e2?s2:''}</td><td><b>${i1}</b></td><td><b>${i2}</b></td></tr>`}
    rows+=`<tr class="sub"><td colspan="6">Total manche ${m+1}</td><td>${a}</td><td>${b}</td></tr>`;T1+=a;T2+=b}
  rows+=`<tr class="tot"><td colspan="6">TOTAL DU MATCH</td><td>${T1}</td><td>${T2}</td></tr>`;
  const vd=T1>T2?`${n1} gagne de ${T1-T2} IMP`:T2>T1?`${n2} gagne de ${T2-T1} IMP`:'Égalité';
  const seg=segments(cfg,null);
  printHTML(`<h1>Feuille de match en IMP</h1>
  <p class="pm">${esc(n1)} contre ${esc(n2)} · ${date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p>
  ${Array.from({length:cfg.L?cfg.tours:1},(_,m)=>{const l=lineup(cfg,m),a1=l.a1||[],a2=l.a2||[];return`<table class="pl"><tr><th>${cfg.L&&cfg.tours>1?'Manche '+(m+1):''}</th><th>Nord-Sud</th><th>Est-Ouest</th></tr>
  <tr><td><b>Table 1</b></td><td>${esc(a1[0]||'')} – ${esc(a1[1]||'')} <i>(${esc(n1)})</i></td><td>${esc(a1[2]||'')} – ${esc(a1[3]||'')} <i>(${esc(n2)})</i></td></tr>
  <tr><td><b>Table 2</b></td><td>${esc(a2[0]||'')} – ${esc(a2[1]||'')} <i>(${esc(n2)})</i></td><td>${esc(a2[2]||'')} – ${esc(a2[3]||'')} <i>(${esc(n1)})</i></td></tr></table>`}).join('')}
  <table class="bd"><tr><th>Donne</th><th>Donneur · Vuln.</th><th>Table 1</th><th>Score NS</th><th>Table 2</th><th>Score NS</th><th>IMP ${esc(n1)}</th><th>IMP ${esc(n2)}</th></tr>${rows}</table>
  <p class="res">Résultat : ${esc(n1)} ${T1} IMP – ${esc(n2)} ${T2} IMP · <b>${esc(vd)}</b></p>
  ${Object.keys(seg[1]).length?`<p class="pm"><b>Segments joués</b> — ${esc(n1)} : ${Object.entries(seg[1]).map(([p,n])=>esc(p)+' '+n).join(', ')}<br>${esc(n2)} : ${Object.entries(seg[2]).map(([p,n])=>esc(p)+' '+n).join(', ')}</p>`:''}
  <div class="sig"><div>Signature du capitaine<br>${esc(n1)}</div><div>Signature du capitaine<br>${esc(n2)}</div></div>`);
}
/* ---------- archivage dans Google Sheets (script Google du capitaine) ---------- */
let GS=ld('imp2-gs')||'';
function matchData(){
  const cfg=cfgNow();if(!cfg)return null;const n1=cfg.c1,n2=cfg.c2,rows=[],MS=[];let T1=0,T2=0,played=0;
  for(let m=0;m<cfg.tours;m++){let a=0,b=0;for(let i=0;i<cfg.per;i++){const k=m*cfg.per+i,v=vulOf(k),e1=eff(1,k),e2=eff(2,k);if(!e1&&!e2)continue;
    const s1=e1?score(e1.t,v):'',s2=e2?score(e2.t,v):'';let i1='',i2='';
    if(e1&&e2){played++;const d=s1-s2,imp=toImp(d);if(d>0){a+=imp;i1=imp}else if(d<0){b+=imp;i2=imp}else{i1=0;i2=0}}
    rows.push([k+1,DEALER[k%4]+' · '+(v==='personne'?'Pers.':v==='tous'?'Tous':v),e1?ctxt(e1.t):'',s1,e2?ctxt(e2.t):'',s2,i1,i2])}
    MS.push([a,b]);T1+=a;T2+=b}
  const seg=segments(cfg,null),sg=t=>Object.entries(seg[t]).map(([p,n])=>p+' '+n).join(', ');
  const date=new Date(VIEW?VIEW.date:Date.now());
  const place=[];for(let m=0;m<(cfg.L?cfg.tours:1);m++)for(const t of[1,2])if(tableLine(cfg,t,m))place.push((cfg.L&&cfg.tours>1?'Manche '+(m+1)+', table ':'Table ')+t+' : '+tableLine(cfg,t,m));
  return{id:(VIEW?VIEW.id:curCode()+'-'+(ROLE==='cap'?C.mid:'')),date:date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),
    dateCourte:date.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'2-digit'}),c1:n1,c2:n2,manches:MS,total1:T1,total2:T2,
    verdict:T1>T2?`${n1} gagne de ${T1-T2} IMP`:T2>T1?`${n2} gagne de ${T2-T1} IMP`:'Égalité',
    joueurs:place.join(' | '),placement:place,segments:Object.keys(seg[1]).length?n1+' : '+sg(1)+' — '+n2+' : '+sg(2):'',lignes:rows,played,total:cfg.per*cfg.tours};
}
function gsAsk(){
  const v=prompt("Collez ici le lien d'archivage affiché par votre script Google (il commence par https://script.google.com/ et contient « cle= ») :",GS||'');
  if(v===null)return false;const s=v.trim();
  if(!s){GS='';sv('imp2-gs','');toast('Archivage Google Sheets désactivé.');gsShow();return false}
  if(!/^https:\/\/script\.google\.com\/.+\/exec\?cle=[A-Za-z0-9]{10,}$/.test(s)){toast("Ce lien n'est pas un lien d'archivage valide.",5000);return false}
  GS=s;sv('imp2-gs',GS);toast('Lien d\'archivage enregistré sur cet appareil.');gsShow();return true}
let gsLast='';
async function gsSend(auto){
  if(!GS){if(auto||!gsAsk())return}
  const d=matchData();if(!d||!d.lignes.length){if(!auto)toast('Aucune donne à archiver pour l\'instant.');return}
  const sig=JSON.stringify(d.lignes)+d.c1+d.c2;if(auto&&sig===gsLast)return;
  const u=new URL(GS),cle=u.searchParams.get('cle');u.search='';
  try{await fetch(u.toString(),{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...d,cle})});gsLast=sig;
    toast(auto?'Match terminé : archivé dans Google Sheets.':'Envoyé dans Google Sheets. Il apparaît dans votre classeur d\'ici quelques secondes.',5000)}
  catch(e){if(!auto)toast('Envoi impossible : vérifiez internet.',5000)}
}
function gsShow(){const b=$('gsBtn');if(!b)return;b.hidden=!(ROLE==='cap'||VIEW);b.textContent=GS?'Envoyer dans Google Sheets':'Archivage Google Sheets (régler)';$('gsChange').hidden=!GS||!(ROLE==='cap'||VIEW)}
function printSeason(){seasonTable();const t=$('season').querySelector('table');if(!t)return;
  printHTML(`<h1>Récapitulatif des matchs</h1><p class="pm">Imprimé le ${new Date().toLocaleDateString('fr-FR')}</p><table class="bd">${t.innerHTML}</table>`)}
function editCell(n,k){
  const cfg=C,e=eff(n,k);const t=e?{...e.t}:blankT();
  $('mTitle').textContent=`Donne ${k+1} · Table ${n} · ${VTXT[vulOf(k)]}`;
  entryUI($('mEntry'),t,k,()=>{});
  $('mClear').hidden=!(C.man[n]&&C.man[n][k]);
  $('mEdit').hidden=false;
  $('mSave').onclick=()=>{if(t.l===undefined){toast('Choisissez le contrat.');return}C.man[n]=C.man[n]||{};C.man[n][k]=toArr(t);saveC();$('mEdit').hidden=true;renderBoard();toast('Donne '+(k+1)+' corrigée sur votre feuille.')};
  $('mClear').onclick=()=>{delete C.man[n][k];saveC();$('mEdit').hidden=true;renderBoard()};
}
$('mClose').onclick=()=>$('mEdit').hidden=true;

/* écoute des tables : connexion directe, sinon vérification régulière */
let es=null,liveState='',pollBusy=false;
function curCode(){return ROLE==='cap'?C&&C.code:ROLE==='voir'?V&&V.code:null}
async function onData(all){
  const code=curCode();if(!code||!all)return;const{key}=await derive(code);
  if(ROLE==='voir'&&all.cfg){const c=await unseal(key,all.cfg);if(c&&typeof c.m==='string'){if(!V.cfg||V.cfg.m!==c.m){D={mid:c.m,t:{1:{},2:{}},seen:{1:0,2:0}};if(V.cfg)toast('Nouveau match commencé par le capitaine.')}V.cfg=cleanCfg(c);saveV()}}
  const mid=ROLE==='cap'?C.mid:V.cfg&&V.cfg.m;if(!mid)return;
  if(D.mid!==mid)D={mid,t:{1:{},2:{}},seen:{1:0,2:0}};
  for(const n of[1,2]){
    if(!('t'+n in all))continue;
    const o=await unseal(key,all['t'+n]);
    if(!o||o.m!==mid||typeof o.b!=='object'||!o.b)continue;
    const b={};for(const[k,a]of Object.entries(o.b)){const ki=int(k,0,47);if(ki!==null&&fromArr(a))b[ki]=a}
    if(JSON.stringify(b)!==JSON.stringify(D.t[n])){D.t[n]=b;D.seen[n]=Date.now()}
  }
  saveD();renderBoard();
}
function cleanCfg(c){const s=(v,n)=>typeof v==='string'?v.slice(0,n):'';return{m:s(c.m,10),c1:s(c.c1,60),c2:s(c.c2,60),a1:[0,1,2,3].map(i=>s((c.a1||[])[i],60)),a2:[0,1,2,3].map(i=>s((c.a2||[])[i],60)),L:Array.isArray(c.L)?c.L.slice(0,4).map(l=>({a1:[0,1,2,3].map(i=>s(((l||{}).a1||[])[i],60)),a2:[0,1,2,3].map(i=>s(((l||{}).a2||[])[i],60))})):undefined,per:PERS.includes(c.per)?c.per:8,tours:TOURS.includes(c.tours)?c.tours:2}}
async function startListen(){
  if(es){es.close();es=null}
  const code=curCode();if(!code)return;
  if(ROLE==='cap'&&typeof EventSource!=='undefined'){
    const{ch}=await derive(code);if(curCode()!==code)return;
    es=new EventSource(FB+'m/'+ch+'.json');
    const h=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(!m||typeof m.path!=='string')return;liveState='on';
      if(m.path==='/')onData(m.data||{});else{const p=m.path.slice(1);if(p==='t1'||p==='t2')onData({[p]:m.data})}};
    es.addEventListener('put',h);es.addEventListener('patch',h);
    es.onerror=()=>poll();
  }
  poll();
}
async function poll(){
  const code=curCode();if(!code||pollBusy||document.visibilityState==='hidden')return;
  if(ROLE==='cap'&&es&&es.readyState===1)return;
  pollBusy=true;
  try{const{data}=await fbGet(code,'');liveState='on';await onData(data||{})}catch(e){liveState='err';renderBoard()}
  pollBusy=false;
}
setInterval(()=>{if(ROLE==='cap'||ROLE==='voir'){if(ROLE==='cap'&&(!es||es.readyState===2)&&!$('vBoard').hidden)startListen();else poll()}},8000);

$('shareCode').onclick=async()=>{const url=appUrl()+'#code='+C.code,txt=`Match ${C.c1} – ${C.c2} : touchez ce lien pour ouvrir la feuille de match (code ${showCode(C.code)}).`;
  if(navigator.share){try{await navigator.share({title:'Feuille de match IMP',text:txt,url});return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(txt+' '+url);toast('Lien copié : collez-le dans un SMS ou WhatsApp.',5000)}catch(e){prompt('Copiez ce message :',txt+' '+url)}};
$('hideCode').onclick=()=>{C.showCode=false;saveC();openBoard()};
$('showCode').onclick=()=>{C.showCode=true;saveC();openBoard()};
$('printRes').onclick=printMatch;$('gsBtn').onclick=()=>gsSend(false);$('gsChange').onclick=()=>gsAsk();
$('copyRes').onclick=async()=>{try{await navigator.clipboard.writeText(lastText);toast('Résultat copié : collez-le dans un SMS ou un e-mail.')}catch(e){prompt('Copiez ce texte :',lastText)}};
$('editMatch').onclick=()=>setupForm(true);$('editNames').onclick=()=>{setupForm(true);setTimeout(()=>$('players').scrollIntoView({behavior:'smooth'}),50)};
let newArm=0;
$('newMatch').onclick=()=>{
  if(Date.now()-newArm>4000){newArm=Date.now();$('newMatch').textContent='Touchez encore pour tout effacer';setTimeout(()=>$('newMatch').textContent='Nouveau match',4000);return}
  newArm=0;$('newMatch').textContent='Nouveau match';
  C.mid=newMid();C.man={1:{},2:{}};saveC();D={mid:C.mid,t:{1:{},2:{}},seen:{1:0,2:0}};saveD();
  fbDel(C.code,'t1');fbDel(C.code,'t2');publishCfg();renderBoard();
  toast('Nouveau match : les tables repartent à zéro toutes seules. Même code.',5000);
};

/* =================== TABLE =================== */
let pickTimer=null;
async function tryJoin(raw){
  clearTimeout(pickTimer);
  const code=normCode(raw);$('codeIn').value=code.length>4?showCode(code):code;
  if(code.length!==8){$('joinMsg').textContent='Le code a 8 lettres et chiffres.';return}
  $('joinMsg').textContent='Recherche du match…';$('pickCard').hidden=true;
  let res;try{res=await fbGet(code,'')}catch(e){$('joinMsg').textContent='Pas de connexion internet. Réessayez.';return}
  const all=res.data||{},c=all.cfg?await unseal(res.key,all.cfg):null;
  if(!c){$('joinMsg').textContent='Code inconnu. Vérifiez le code affiché chez le capitaine.';return}
  const cfg=cleanCfg(c);$('joinMsg').textContent='Match trouvé : '+cfg.c1+' contre '+cfg.c2;
  const st={};for(const n of[1,2]){const o=all['t'+n]?await unseal(res.key,all['t'+n]):null;st[n]=o&&o.m===cfg.m?o:null}
  const taken=n=>st[n]&&st[n].d&&st[n].d!==DEV;
  const pick=n=>{
    clearTimeout(pickTimer);
    if(!(T&&T.code===code&&T.n===n&&T.mid===cfg.m))T={code,n,mid:cfg.m,b:{},cur:0,pend:false};
    if(st[n]&&st[n].b&&typeof st[n].b==='object')for(const[k,a]of Object.entries(st[n].b)){const ki=int(k,0,47);if(ki!==null&&fromArr(a)&&!T.b[ki])T.b[ki]=a}
    while(T.b[T.cur]&&T.cur<cfg.per*cfg.tours-1)T.cur++;
    Object.assign(T,{c1:cfg.c1,c2:cfg.c2,a1:cfg.a1,a2:cfg.a2,L:cfg.L,per:cfg.per,tours:cfg.tours});T.pend=true;saveT();setRole('tab');openTable();
  };
  const label=n=>`Table ${n}<br><span style="font-weight:500;font-size:16px">${esc(tableLine(cfg,n)||(n===1?cfg.c1:cfg.c2)+' en Nord-Sud')}</span>`;
  const arm={};
  const drawAll=()=>{
    $('autoMsg').hidden=true;$('autoGo').hidden=true;$('autoOther').hidden=true;
    for(const n of[1,2]){const b=$('pick'+n);b.hidden=false;b.className='big '+(taken(n)?'taken':'go');
      b.innerHTML=label(n)+(taken(n)?'<br><span style="font-size:15px">Déjà prise par un autre téléphone</span>':'');
      b.onclick=()=>{if(!taken(n))return pick(n);
        if(!arm[n]||Date.now()-arm[n]>5000){arm[n]=Date.now();b.querySelector('span:last-child').textContent='Touchez encore pour la reprendre ici (si l\'autre téléphone ne marche plus)';return}
        pick(n)}}
    $('pickV').hidden=false;
  };
  $('pickCard').hidden=false;
  const free=[1,2].filter(n=>!taken(n));
  if(free.length===1){
    const n=free[0],o=n===1?2:1;
    for(const k of[1,2])$('pick'+k).hidden=true;$('pickV').hidden=true;
    $('autoMsg').hidden=false;$('autoMsg').innerHTML=`La <b>table ${o}</b> est déjà prise.<br>Ce téléphone devient la <b>table ${n}</b>.`;
    $('autoGo').hidden=false;$('autoGo').innerHTML=label(n);$('autoGo').onclick=()=>pick(n);
    $('autoOther').hidden=false;$('autoOther').onclick=()=>{clearTimeout(pickTimer);drawAll()};
    pickTimer=setTimeout(()=>pick(n),4000);
  }else{drawAll();if(!free.length)$('autoMsg').hidden=false,$('autoMsg').innerHTML='Les deux tables sont déjà prises.'}
  $('pickCard').scrollIntoView({behavior:'smooth'});
  $('pickV').onclick=()=>{clearTimeout(pickTimer);V={code,cfg};saveV();D={mid:cfg.m,t:{1:{},2:{}},seen:{1:0,2:0}};saveD();setRole('voir');openBoard()};
}
$('joinBtn').onclick=()=>tryJoin($('codeIn').value);
$('codeIn').addEventListener('input',()=>{const c=normCode($('codeIn').value);if(c.length===8)tryJoin(c)});
$('codeIn').addEventListener('keydown',e=>{if(e.key==='Enter')tryJoin($('codeIn').value)});

let draft=null;
function openTable(){
  $('title').textContent='Table '+T.n;$('toCap').hidden=!(C&&C.code===T.code);
  show('vTable');loadDraft();renderTable();checkCfg();if(T.pend)push();
}
const totalT=()=>T.per*T.tours;
function loadDraft(){const a=T.b[T.cur];draft=a?fromArr(a):blankT();entryUI($('entry'),draft,T.cur,renderValid);renderValid()}
function renderValid(){$('valid').disabled=draft.l===undefined;$('valid').style.opacity=draft.l===undefined?.45:1;$('valid').textContent=T.b[T.cur]?'Enregistrer la correction':'Valider la donne'}
function renderTable(){
  const k=T.cur;$('bNum').textContent='Donne '+(k+1)+' / '+totalT();
  $('bInfo').textContent='Donneur '+DEALER[k%4]+' · '+VTXT[vulOf(k)];
  const ns=T.n===1?T.c1:T.c2,eo=T.n===1?T.c2:T.c1,a=lineup(T,Math.floor(k/T.per))['a'+T.n];
  $('tWho').innerHTML=pair(a,0)?`<b>Nord-Sud</b> : ${esc(pair(a,0))} (${esc(ns)})<br><b>Est-Ouest</b> : ${esc(pair(a,2))} (${esc(eo)})`:`Nord-Sud : ${esc(ns)} · Est-Ouest : ${esc(eo)}`;
  $('prev').disabled=k===0;$('next').disabled=k>=totalT()-1;
  let h='';for(let i=0;i<totalT();i++)h+=`<button class="${T.b[i]?'done':''}${i===k?' cur':''}" data-k="${i}">${i+1}</button>`;
  $('dots').innerHTML=h;$('dots').querySelectorAll('button').forEach(b=>b.onclick=()=>{T.cur=+b.dataset.k;saveT();loadDraft();renderTable()});
  const s=$('sent');
  if(!Object.keys(T.b).length){s.textContent='';s.className='sent'}
  else if(T.pend){s.textContent='Envoi au capitaine… (attente du réseau)';s.className='sent warn'}
  else{s.textContent='✓ Bien reçu par le capitaine';s.className='sent ok'}
}
$('prev').onclick=()=>{if(T.cur>0){T.cur--;saveT();loadDraft();renderTable()}};
$('next').onclick=()=>{if(T.cur<totalT()-1){T.cur++;saveT();loadDraft();renderTable()}};
$('valid').onclick=()=>{
  if(draft.l===undefined)return;
  const was=!!T.b[T.cur];T.b[T.cur]=toArr(draft);T.pend=true;
  toast(was?'Donne '+(T.cur+1)+' corrigée.':'Donne '+(T.cur+1)+' enregistrée.');
  if(!was){let n=T.cur+1;while(n<totalT()&&T.b[n])n++;if(n<totalT())T.cur=n}
  saveT();loadDraft();renderTable();push();
};
let pushing=false,pushTimer=null;
async function push(){
  if(!T||!T.pend||pushing)return;pushing=true;const snap=JSON.stringify(T.b);
  try{await fbPut(T.code,'t'+T.n,{m:T.mid,b:T.b,d:DEV});if(JSON.stringify(T.b)===snap){T.pend=false;saveT()}}
  catch(e){clearTimeout(pushTimer);pushTimer=setTimeout(()=>{pushTimer=null;push()},10000)}
  pushing=false;if(ROLE==='tab'&&!$('vTable').hidden)renderTable();if(T.pend&&!pushTimer)setTimeout(push,1000);
}
let checking=false;
async function checkCfg(){
  if(ROLE!=='tab'||!T||checking||document.visibilityState==='hidden')return;checking=true;
  try{const{data,key}=await fbGet(T.code,'cfg');const c=data?await unseal(key,data):null;
    if(c){const cfg=cleanCfg(c);
      const fresh=cfg.m!==T.mid;
      if(fresh){T.mid=cfg.m;T.b={};T.cur=0;T.pend=true;setTimeout(push,500);toast('Nouveau match : la table repart à zéro.',5000)}
      Object.assign(T,{c1:cfg.c1,c2:cfg.c2,a1:cfg.a1,a2:cfg.a2,L:cfg.L,per:cfg.per,tours:cfg.tours});let moved=false;if(T.cur>=totalT()){T.cur=0;moved=true}saveT();
      if(!$('vTable').hidden){if(fresh||moved)loadDraft();renderTable()}}
  }catch(e){}
  checking=false;
}
setInterval(()=>{if(ROLE==='tab'){checkCfg();if(T&&T.pend)push()}},15000);
const wake=()=>{if(document.visibilityState==='hidden')return;if(ROLE==='tab'){checkCfg();push()}else if(ROLE==='cap'||ROLE==='voir'){if(ROLE==='cap'&&(!es||es.readyState===2))startListen();else poll()}};
document.addEventListener('visibilitychange',wake);addEventListener('focus',wake);addEventListener('online',wake);

/* =================== NAVIGATION =================== */
function home(){
  VIEW=null;if(es){es.close();es=null}
  $('goHist').hidden=!HIST.length;
  $('title').textContent='Feuille de match IMP';
  if(T&&C&&T.code!==C.code&&ROLE==='cap'){T=null;localStorage.removeItem('imp2-tab')} // ancienne table d'un autre match
  const showV=!C&&!T&&V;
  $('goResume').hidden=!(C||showV);
  if(C)$('goResume').textContent='Reprendre ma feuille de capitaine ('+C.c1+' – '+C.c2+')';else if(showV)$('goResume').textContent='Reprendre la feuille du match';
  $('goResumeTab').hidden=!T;if(T)$('goResumeTab').textContent='Reprendre la table '+T.n+' ('+T.c1+' – '+T.c2+')';
  $('goDelete').hidden=!(C||T||V);$('goDelete').textContent='Effacer ce match';delArm=0;
  show('vHome');
}
$('homeBtn').onclick=()=>{clearTimeout(pickTimer);home()};
let helpFrom=null,helpTitle='';
const remember=()=>{if($('vHelp').hidden&&$('vContact').hidden){helpFrom=['vHome','vSetup','vBoard','vJoin','vTable','vHist'].find(v=>!$(v).hidden);helpTitle=$('title').textContent;helpY=scrollY}};
const openHelp=()=>{remember();$('title').textContent='Mode opératoire';show('vHelp')};
const openContact=()=>{remember();$('title').textContent='Aide';show('vContact')};
let helpY=0;
$('helpBtn').onclick=openContact;$('goHelp').onclick=openHelp;
const goBack=()=>{if(helpFrom&&helpFrom!=='vHome'){show(helpFrom);$('title').textContent=helpTitle;scrollTo(0,helpY)}else home()};
$('helpBack').onclick=goBack;$('contactBack').onclick=goBack;$('goHist').onclick=openHistList;
let delArm=0;
$('goDelete').onclick=async()=>{
  if(Date.now()-delArm>5000){delArm=Date.now();$('goDelete').textContent='Touchez encore pour effacer définitivement';return}
  delArm=0;
  if(C){const code=C.code;fbDel(code,'t1');fbDel(code,'t2');fbDel(code,'cfg');C=null;localStorage.removeItem('imp2-cap')}
  T=null;localStorage.removeItem('imp2-tab');V=null;localStorage.removeItem('imp2-voir');
  D={mid:'',t:{1:{},2:{}},seen:{1:0,2:0}};localStorage.removeItem('imp2-data');setRole('');
  toast('Match effacé.');home();
};
$('goCap').onclick=()=>setupForm(false);
$('goJoin').onclick=()=>{$('pickCard').hidden=true;$('joinMsg').textContent='';$('codeIn').value='';show('vJoin');setTimeout(()=>$('codeIn').focus(),100)};
$('goResume').onclick=()=>{if(C){setRole('cap');openBoard()}else if(V){setRole('voir');openBoard()}};
const playAt=n=>{T={code:C.code,n,mid:C.mid,b:{},cur:0,pend:true,c1:C.c1,c2:C.c2,a1:C.a1,a2:C.a2,L:C.L,per:C.per,tours:C.tours};saveT();setRole('tab');openTable();toast('Ce téléphone sert aussi de table '+n+'. Votre feuille de capitaine reste accessible.',5000)};
$('play1').onclick=()=>playAt(1);$('play2').onclick=()=>playAt(2);
$('toCap').onclick=()=>{setRole('cap');openBoard()};$('toTab').onclick=()=>{setRole('tab');openTable()};
$('goResumeTab').onclick=()=>{if(T){setRole('tab');openTable()}};

const hl=location.hash.match(/listes=([A-Za-z0-9_-]+)/);
if(hl){try{const o=JSON.parse(new TextDecoder().decode(b64d(hl[1])));let n=0;
  if(Array.isArray(o))for(const e of o){if(!e||typeof e.c!=='string'||!Array.isArray(e.j))continue;const k=rkey(e.c);if(!k)continue;
    const cur=ROST[k]||[];for(const p of e.j)if(typeof p==='string'&&p.trim()&&!cur.some(x=>x.toLowerCase()===p.trim().toLowerCase()))cur.push(p.trim().slice(0,60));
    ROST[k]=cur.slice(0,30);RNAME[k]=RNAME[k]||e.c.slice(0,60);n++}
  sv('imp2-rosters',ROST);sv('imp2-clubnames',RNAME);history.replaceState(null,'',appUrl());setTimeout(()=>toast(n+' équipes enregistrées sur cet appareil.',5000),300)}catch(e){}}
const hm=location.hash.match(/code=([A-Za-z0-9]+)/);
if(hm){history.replaceState(null,'',appUrl());$('pickCard').hidden=true;show('vJoin');$('codeIn').value=hm[1];tryJoin(hm[1])}
else if(ROLE==='cap'&&C)openBoard();
else if(ROLE==='tab'&&T)openTable();
else if(ROLE==='voir'&&V)openBoard();
else home();
}
