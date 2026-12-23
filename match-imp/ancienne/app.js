{
const $=id=>document.getElementById(id);
const KEY='imp-feuille',OLDKEY='imp-participants',ROLEKEY='imp-role';
const SUITS=[['0','♣ Trèfle'],['1','♦ Carreau'],['2','♥ Cœur'],['3','♠ Pique'],['4','Sans-atout']];
const SYM=['♣','♦','♥','♠','SA'];
const VUL=['personne','NS','EO','tous','NS','EO','tous','personne','EO','tous','personne','NS','tous','personne','NS','EO'];
const VTXT={personne:'Personne vulnérable',NS:'Nord-Sud vulnérables',EO:'Est-Ouest vulnérables',tous:'Tous vulnérables'};
const DEALER=['Nord','Est','Sud','Ouest'];
const B=[10,40,80,120,160,210,260,310,360,420,490,590,740,890,1090,1290,1490,1740,1990,2240,2490,2990,3490,3990];
const toImp=d=>{d=Math.abs(d);const i=B.findIndex(b=>d<=b);return i<0?24:i};
const fmt=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const blankT=()=>({l:0,c:3,d:'NS',x:0,r:0});
const blankB=()=>({t1:blankT(),t2:blankT(),s1:false,s2:false});
const SEATS=['us1','them1','us2','them2'];
const defLine=()=>({us1:[0,1],them1:[0,1],us2:[2,3],them2:[2,3]});
const blankRoster=()=>({us:['','','','','',''],them:['','','','','','']});
const PERS=[6,7,8,10,12];

let S={per:8,tours:2,cur:0,mt:0,boards:[],names:{club1:'',club2:''},roster:blankRoster(),lineup:[],cfgTs:0,mid:'',recv:{},adv:false,ch:'',k:'',live:true};
let role='';const db=null;
const putBoard=()=>{};function touchCfg(){saveLocal();publishCfg()}
const newMid=()=>Math.random().toString(36).slice(2,8);
/* ---------- live link through Firebase Realtime Database (REST), end-to-end encrypted ---------- */
const FB=window.IMP_FB||'https://match-imp-viry-default-rtdb.europe-west1.firebasedatabase.app/';
const LIVE_ON=true;
const VERSION='25';
function linkLabel(){const el=$('linkTxt');if(!el)return;const r=role||'';let t=(r==='principal'?'Interface principale':r.startsWith('table')?'Table '+r.slice(-1):'')+' · version '+VERSION;const mid=r==='principal'?S.mid:(r.startsWith('table')&&T.cfg?T.cfg.mid:'');if(mid)t+=' · match n° '+String(mid).toUpperCase();el.textContent=t}
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const b64e=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const newCh=()=>'imp-'+b64e(rnd(18)).replace(/[-_]/g,'x');
const newKey=()=>b64e(rnd(16));
const okCh=s=>typeof s==='string'&&/^imp-[A-Za-z0-9]{20,40}$/.test(s);
const okKey=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{22}$/.test(s);
async function aes(k){return crypto.subtle.importKey('raw',b64d(k),'AES-GCM',false,['encrypt','decrypt'])}
async function seal(k,obj){const iv=rnd(12),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(k),new TextEncoder().encode(JSON.stringify(obj))));const all=new Uint8Array(12+ct.length);all.set(iv);all.set(ct,12);return b64e(all)}
async function unseal(k,s){const all=b64d(s),pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:all.slice(0,12)},await aes(k),all.slice(12));return JSON.parse(new TextDecoder().decode(pt))}

/* ---------- validation of data from storage or other devices ---------- */
const int=(v,lo,hi,def)=>{v=Math.round(+v);return Number.isFinite(v)&&v>=lo&&v<=hi?v:def};
function cleanT(v){
  v=v||{};const l=int(v.l,0,7,0);
  return{l,c:int(v.c,0,4,3),d:v.d==='EO'?'EO':'NS',x:int(v.x,0,2,0),r:l?int(v.r,-(6+l),7-l,0):0};
}
const str=(v,n=60)=>typeof v==='string'?v.slice(0,n):'';
function cleanCfg(d){
  const per=PERS.includes(+d.per)?+d.per:8,tours=int(d.tours,1,4,2);
  const names={club1:str(d.names?.club1,80),club2:str(d.names?.club2,80)};
  const roster={us:[0,1,2,3,4,5].map(i=>str(d.roster?.us?.[i])),them:[0,1,2,3,4,5].map(i=>str(d.roster?.them?.[i]))};
  const lineup=(Array.isArray(d.lineup)?d.lineup:[]).slice(0,4).map(L=>{const o={};for(const k of SEATS)o[k]=[0,1].map(j=>int(L?.[k]?.[j],-1,5,-1));return o});
  return{per,tours,names,roster,lineup};
}

/* ---------- scoring ---------- */
function total(){return S.per*S.tours}
function fit(){
  while(S.boards.length<total())S.boards.push(blankB());
  if(S.cur>=total())S.cur=total()-1;
  while(S.lineup.length<S.tours)S.lineup.push(S.lineup.length?clone(S.lineup[S.lineup.length-1]):defLine());
  S.lineup.length=S.tours;if(S.mt>=S.tours)S.mt=S.tours-1;
}
const vulOf=i=>VUL[i%16];
function score(t,vu){
  if(!t.l)return 0;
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
function boardRes(i){const b=S.boards[i],v=vulOf(i),s1=score(b.t1,v),s2=score(b.t2,v),d=s1-s2;return{s1,s2,d,imp:toImp(d)}}
function short(t){if(!t.l)return'Passe';const r=t.r;return `${t.l}${SYM[t.c]}${['','X','XX'][t.x]} ${t.d==='NS'?'NS':'EO'} ${r===0?'=':r>0?'+'+r:'−'+(-r)}`}
function resOptions(sel,l,keep){
  if(!l){sel.innerHTML='<option value="0">—</option>';sel.disabled=true;return}
  sel.disabled=false;let o='';
  for(let k=6+l;k>=1;k--)o+=`<option value="-${k}">Chute de ${k}</option>`;
  o+='<option value="0">Juste fait (=)</option>';
  for(let k=1;k<=7-l;k++)o+=`<option value="${k}">${k} de mieux (+${k})</option>`;
  sel.innerHTML=o;sel.value=[...sel.options].some(x=>+x.value===keep)?String(keep):'0';
}

/* ---------- names ---------- */
const teamOf=k=>k.startsWith('us')?'us':'them';
const pName=(team,i)=>(S.roster[team][i]||'').trim();
const pairOf=(m,k)=>(S.lineup[m]?.[k]||[]).map(i=>i>=0?pName(teamOf(k),i):'').filter(Boolean).join(' / ');
function clubs(){const a=(S.names.club1||'').trim(),b=(S.names.club2||'').trim();return S.adv?[b||'Votre équipe',a||'Adversaires']:[a||'Votre équipe',b||'Adversaires']}
const SEATA={us1:['Table 1','Votre paire en Nord-Sud'],them1:['Table 1','Adversaires en Est-Ouest'],us2:['Table 2','Votre paire en Est-Ouest'],them2:['Table 2','Adversaires en Nord-Sud']};
const SEATB={us1:['Table 1','Adversaires en Nord-Sud'],them1:['Table 1','Votre paire en Est-Ouest'],us2:['Table 2','Adversaires en Est-Ouest'],them2:['Table 2','Votre paire en Nord-Sud']};
const SEATTXT=new Proxy({},{get:(o,k)=>(S.adv?SEATB:SEATA)[k]});

/* ---------- local save ---------- */
function saveLocal(){
  try{localStorage.setItem(KEY,JSON.stringify(S));if($('saved'))$('saved').textContent='Enregistré.'}catch(e){}
  
}
function loadLocal(data){
  let d=data&&data.S&&Array.isArray(data.S.boards)?data.S:null;
  if(!d){try{d=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}}
  let old=null;
  if(d&&Array.isArray(d.boards)){
    const c=cleanCfg(d);
    S={...S,...c,cur:int(d.cur,0,47,0),mt:int(d.mt,0,3,0),cfgTs:+d.cfgTs||0,mid:/^[a-z0-9]{4,10}$/.test(d.mid)?d.mid:'',recv:d.recv&&typeof d.recv==='object'?{1:+d.recv[1]||0,2:+d.recv[2]||0}:{},adv:d.adv===true,ch:okCh(d.ch)?d.ch:'',k:okKey(d.k)?d.k:'',live:d.live!==false,
      boards:d.boards.slice(0,48).map(b=>{const s1=!!(b&&(b.s1??b.set)),s2=!!(b&&(b.s2??b.set));return{t1:cleanT(b?.t1),t2:cleanT(b?.t2),s1,s2}})};
    if(!d.roster)old=d.names||{};
  }else{try{old=JSON.parse(localStorage.getItem(OLDKEY)||'null')}catch(e){}}
  if(old){const g=k=>str(old[k]);S.names={club1:g('club1'),club2:g('club2')};S.roster={us:[g('p1a'),g('p1b'),g('p2a'),g('p2b'),'',''],them:[g('a1a'),g('a1b'),g('a2a'),g('a2b'),'','']}}
  if(!S.mid)S.mid=newMid();
  if(!okCh(S.ch)||!okKey(S.k)){S.ch=newCh();S.k=newKey()}
  S.live=LIVE_ON; // le direct est remis en marche à chaque ouverture
  fit();
}

/* ================= MAIN VIEW ================= */
function loadEditor(){
  const b=S.boards[S.cur];
  for(const n of[1,2]){
    const t=b['t'+n];
    $('l'+n).value=t.l;$('c'+n).value=t.c;$('d'+n).value=t.d;$('x'+n).value=t.x;
    resOptions($('r'+n),t.l,t.r);t.r=+$('r'+n).value;
    $('c'+n).disabled=$('d'+n).disabled=$('x'+n).disabled=!t.l;
  }
}
function readEditor(n){
  const b=S.boards[S.cur],t=b['t'+n],l=+$('l'+n).value;
  if(l!==t.l){t.l=l;resOptions($('r'+n),l,t.r)}
  t.c=+$('c'+n).value;t.d=$('d'+n).value;t.x=+$('x'+n).value;t.r=+$('r'+n).value;
  $('c'+n).disabled=$('d'+n).disabled=$('x'+n).disabled=!l;
  b['s'+n]=true;putBoard(S.cur,n);
}
function buildRoster(){
  for(const team of['us','them']){
    $(team==='us'?'rosterUs':'rosterThem').innerHTML=S.roster[team].map((n,i)=>`<input id="${team}${i}" autocomplete="off" placeholder="Joueur ${i+1}" aria-label="${team==='us'?'Votre':'Adversaire'} joueur ${i+1}">`).join('');
    S.roster[team].forEach((n,i)=>$(team+i).value=n);
  }
}
function seats(){tabs();seatSel()}
function tabs(){
  $('mTabs').innerHTML=S.lineup.map((_,m)=>`<button type="button" data-m="${m}" aria-pressed="${m===S.mt}">Manche ${m+1}</button>`).join('');
  $('mTabs').style.display=S.tours>1?'':'none';
  $('copyPrev').style.display=S.mt>0?'':'none';
}
function seatSel(){
  const L=S.lineup[S.mt];
  const opts=(team,sel)=>'<option value="-1">—</option>'+S.roster[team].map((n,i)=>`<option value="${i}"${i===sel?' selected':''}>${esc(n.trim()||'Joueur '+(i+1))}</option>`).join('');
  const box=t=>{const ks=t===1?['us1','them1']:['us2','them2'];return `<div class="seat"><h3>Table ${t}</h3>`+ks.map(k=>`<label class="side">${SEATTXT[k][1]}</label><div class="pair">${[0,1].map(j=>`<select data-k="${k}" data-j="${j}" aria-label="${SEATTXT[k][0]}, ${SEATTXT[k][1]}, joueur ${j+1}">${opts(teamOf(k),L[k][j])}</select>`).join('')}</div>`).join('')+'</div>'};
  $('seats').innerHTML=box(1)+box(2);
}
function fillMainCfg(){
  $('hA').textContent=S.adv?'Équipe adverse (qui a préparé le match)':'Votre équipe';$('hB').textContent=S.adv?'Votre équipe':'Équipe adverse';
  $('club1').placeholder=S.adv?'Club adverse':'Ex. : Bridge Club de Viry-Châtillon';$('club2').placeholder=S.adv?'Votre club':'Club adverse';
  $('advNote').hidden=!S.adv;
  $('per').value=S.per;$('tours').value=S.tours;
  $('club1').value=S.names.club1||'';$('club2').value=S.names.club2||'';
  buildRoster();seats();
}
function render(){linkLabel();
  fit();
  const i=S.cur,v=vulOf(i),r=boardRes(i),[c1]=clubs(),b=S.boards[i];
  $('bTitle').textContent='Donne '+(i+1)+(S.tours>1?' · manche '+(Math.floor(i/S.per)+1):'');
  $('bInfo').textContent='Donneur '+DEALER[i%4]+' · '+VTXT[v];
  $('jump').innerHTML=S.boards.map((x,k)=>`<option value="${k}">Donne ${k+1}${x.s1&&x.s2?' ✓':x.s1||x.s2?' ½':''}</option>`).join('');
  $('jump').value=i;$('prev').disabled=i===0;$('next').disabled=i===total()-1;
  const m=Math.floor(i/S.per),us1=pairOf(m,'us1'),us2=pairOf(m,'us2'),th1=pairOf(m,'them1'),th2=pairOf(m,'them2');
  const [cA,cB]=[(S.names.club1||'').trim()||(S.adv?'Adversaires':'Votre équipe'),(S.names.club2||'').trim()||(S.adv?'Votre équipe':'Adversaires')];
  $('w1').textContent=`Nord-Sud : ${us1||cA} · Est-Ouest : ${th1||cB}`+(b.s1?'':' · en attente');
  $('w2').textContent=`Nord-Sud : ${th2||cB} · Est-Ouest : ${us2||cA}`+(b.s2?'':' · en attente');
  $('s1').textContent=b.s1?fmt(r.s1):'…';$('s2').textContent=b.s2?fmt(r.s2):'…';
  $('t1txt').textContent=(b.s1?short(b.t1):'Pas encore reçu')+' · score Nord-Sud';$('t2txt').textContent=(b.s2?short(b.t2):'Pas encore reçu')+' · score Nord-Sud';
  const imp=$('imp');
  const sg=S.adv?-1:1;r.d*=sg;
  if(b.s1&&b.s2){
    imp.textContent=(r.d>0&&r.imp?'+':r.d<0&&r.imp?'−':'')+r.imp+' IMP';
    imp.className='big '+(r.d>0&&r.imp?'win':r.d<0&&r.imp?'lose':'');
    $('verdict').textContent=!r.imp?'Égalité sur cette donne':(r.d>0?c1+' gagne ':c1+' perd ')+r.imp+' IMP';
    $('calc').textContent=`Écart : ${fmt(sg*r.s1)} et ${fmt(-sg*r.s2)} = ${fmt(r.d)} points`;
  }else{
    imp.textContent='… IMP';imp.className='big';
    $('verdict').textContent=b.s1||b.s2?'En attente de la table '+(b.s1?2:1):'Aucun résultat pour cette donne';
    $('calc').textContent='';
  }
  $('saveNext').textContent=i===total()-1?'Valider la dernière donne':'Valider et donne suivante';
  sheet();
}
function teamNames(){return[(S.names.club1||'').trim()||'Équipe 1',(S.names.club2||'').trim()||'Équipe 2']}
let lastResult='';
function sheet(){
  const [n1,n2]=teamNames();let t1=0,t2=0,played=0,html='';const parts=[];
  for(let t=0;t<S.tours;t++){
    let a=0,b2=0,pt=0;
    for(let k=t*S.per;k<(t+1)*S.per;k++){
      const b=S.boards[k],cur=k===S.cur?'cur':'',btn=`<td><button type="button" data-k="${k}">${k+1}</button></td>`;
      if(!b.s1&&!b.s2){html+=`<tr class="${cur}">${btn}<td class="empty" colspan="5">à saisir</td></tr>`;continue}
      if(!(b.s1&&b.s2)){html+=`<tr class="${cur}">${btn}<td>${b.s1?esc(short(b.t1)):'<span class="empty">en attente</span>'}</td><td>${b.s2?esc(short(b.t2)):'<span class="empty">en attente</span>'}</td><td></td><td></td><td></td></tr>`;continue}
      const r=boardRes(k),u=r.d>0?r.imp:0,e=r.d<0?r.imp:0;a+=u;b2+=e;played++;pt++;
      html+=`<tr class="${cur}">${btn}<td>${esc(short(b.t1))}</td><td>${esc(short(b.t2))}</td><td class="n">${fmt(r.d)}</td><td class="n">${u||''}</td><td class="n">${e||''}</td></tr>`;
    }
    if(S.tours>1)html+=`<tr class="sub"><td colspan="4">Total de la manche ${t+1}${t===0?' (mi-temps)':''}</td><td class="n">${a}</td><td class="n">${b2}</td></tr>`;
    parts.push({a,b:b2,pt});t1+=a;t2+=b2;
  }
  html+=`<tr class="sub"><td colspan="4">Total du match</td><td class="n">${t1}</td><td class="n">${t2}</td></tr>`;
  $('rows').innerHTML=html;
  $('thE1').textContent=n1;$('thE2').textContent=n2;
  const done=played===total();
  $('fH1').innerHTML='<small>Équipe 1</small>'+esc(n1);$('fH2').innerHTML='<small>Équipe 2</small>'+esc(n2);
  const cell=(x,y)=>`<td class="n${x>y?' win':''}">${x}<span>IMP</span></td>`;
  $('fBody').innerHTML=(S.tours>1?parts.map((p,i)=>`<tr><td>Manche ${i+1}${p.pt<S.per?`<span class="sub2">${p.pt} donne${p.pt>1?'s':''} sur ${S.per}</span>`:''}</td>${cell(p.a,p.b)}${cell(p.b,p.a)}</tr>`).join(''):'')+
    `<tr class="tot"><td>${S.tours>1?'Total':'Score'}</td>${cell(t1,t2)}${cell(t2,t1)}</tr>`;

  $('fTitle').textContent=done?'Résultat final':(played?'Score en cours · '+played+' donne'+(played>1?'s':'')+' sur '+total():'Résultat du match');
  const v=!played?'Aucune donne complète':t1===t2?'Égalité':`${t1>t2?n1:n2} ${done?'gagne':'mène'} de ${Math.abs(t1-t2)} IMP`;
  $('fVerdict').textContent=v;
  lastResult=`Match ${n1} – ${n2}\n${done?'Résultat final':'Score en cours ('+played+'/'+total()+' donnes)'}\n`+(S.tours>1?parts.map((p,i)=>`Manche ${i+1} : ${n1} ${p.a} IMP – ${n2} ${p.b} IMP`).join('\n')+'\n':'')+`${S.tours>1?'Total':'Score'} : ${n1} ${t1} IMP – ${n2} ${t2} IMP\n`+v;
}

let mainBound=false;
function bindMain(){
  if(mainBound)return;mainBound=true;
  for(const n of[1,2]){
    $('l'+n).innerHTML='<option value="0">Passe</option>'+[1,2,3,4,5,6,7].map(k=>`<option value="${k}">${k}</option>`).join('');
    $('c'+n).innerHTML=SUITS.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
    for(const k of['l','c','d','x','r'])$(k+n).addEventListener('change',()=>{readEditor(n);render();saveLocal()});
  }
  for(const c of['club1','club2'])$(c).addEventListener('input',()=>{S.names[c]=$(c).value;render();touchCfg()});
  const people=document.querySelector('.people');
  people.addEventListener('input',e=>{const m=/^(us|them)(\d)$/.exec(e.target.id);if(!m)return;S.roster[m[1]][+m[2]]=e.target.value;render();touchCfg()});
  people.addEventListener('change',e=>{if(/^(us|them)\d$/.test(e.target.id))seatSel()});
  $('mTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(b){S.mt=+b.dataset.m;seats();saveLocal()}});
  $('seats').addEventListener('change',e=>{const t=e.target;if(!t.dataset.k)return;S.lineup[S.mt][t.dataset.k][+t.dataset.j]=+t.value;render();touchCfg()});
  const swap=(a,b)=>{const L=S.lineup[S.mt];[L[a],L[b]]=[L[b],L[a]];seats();render();touchCfg()};
  $('swapUs').addEventListener('click',()=>swap('us1','us2'));
  $('swapThem').addEventListener('click',()=>swap('them1','them2'));
  $('copyPrev').addEventListener('click',()=>{if(S.mt>0){S.lineup[S.mt]=clone(S.lineup[S.mt-1]);seats();render();touchCfg()}});
  const go=k=>{S.cur=Math.max(0,Math.min(total()-1,k));loadEditor();render();saveLocal()};
  $('prev').addEventListener('click',()=>go(S.cur-1));
  $('next').addEventListener('click',()=>go(S.cur+1));
  $('jump').addEventListener('change',e=>go(+e.target.value));
  $('saveNext').addEventListener('click',()=>{const b=S.boards[S.cur];for(const n of[1,2])if(!b['s'+n]){b['s'+n]=true;putBoard(S.cur,n)}if(S.cur<total()-1)go(S.cur+1);else{render();saveLocal()}});
  $('rows').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b){go(+b.dataset.k);$('bTitle').scrollIntoView({block:'start'})}});
  let pending='';
  function resize(){
    const per=+$('per').value,tours=+$('tours').value,need=per*tours;
    const lost=S.boards.slice(need).some(b=>b.s1||b.s2);
    if(lost&&pending!==need+''){pending=need+'';$('fVerdict').textContent='Réduire efface des donnes déjà saisies. Choisissez à nouveau pour confirmer.';$('per').value=S.per;$('tours').value=S.tours;setTimeout(()=>{pending='';sheet()},6000);return}
    pending='';
    if(db)S.boards.slice(need).forEach((b,j)=>{const k=need+j;for(const n of[1,2])if(b['s'+n]){b['s'+n]=false;putBoard(k,n)}});
    S.per=per;S.tours=tours;S.boards=S.boards.slice(0,need);fit();loadEditor();seats();render();touchCfg();
  }
  $('per').addEventListener('change',resize);$('tours').addEventListener('change',resize);
  twoStep($('clearNames'),'Effacer les noms','Confirmer l\'effacement',()=>{S.names={club1:'',club2:''};S.roster=blankRoster();S.lineup=[];fit();fillMainCfg();render();touchCfg();$('saved').textContent='Noms effacés.'});
  twoStep($('resetMatch'),'Nouveau match','Confirmer : tout effacer',()=>{S.boards.forEach((b,k)=>{for(const n of[1,2])if(b['s'+n]){b['s'+n]=false;putBoard(k,n)}});S.boards=[];S.cur=0;S.mid=newMid();S.recv={};S.adv=false;publishCfg(true);clearTables();fillMainCfg();fit();loadEditor();render();recvInfo();saveLocal()});
}
function twoStep(btn,label,ask,fn){
  btn.addEventListener('click',()=>{
    if(btn.dataset.ask!=='1'){btn.dataset.ask='1';btn.textContent=ask;setTimeout(()=>{btn.dataset.ask='';btn.textContent=label},4000);return}
    btn.dataset.ask='';btn.textContent=label;fn();
  });
}


function cfgObj(){
  const {per,tours,names,roster,lineup,mid}=S,trim=a=>{a=a.map(x=>(x||'').trim());while(a.length&&!a[a.length-1])a.pop();return a};
  const o={m:mid,p:per,t:tours,n:[(names.club1||'').trim(),(names.club2||'').trim()],u:trim(roster.us),v:trim(roster.them),
    l:lineup.map(x=>SEATS.map(k=>x[k].map(i=>i<0?'x':i).join('')).join('')).join(',')};
  if(LIVE_ON){o.c=S.ch;o.k=S.k}
  return o;
}
function cfgPayload(){return'IMPC2;'+JSON.stringify(cfgObj())}
/* the main interface keeps the current match in the live channel, so prepared tables follow a new match by themselves */
let cfgTimer=null,cfgPub='';
function publishCfg(now){
  if(!LIVE_ON||S.adv||!okCh(S.ch)||!okKey(S.k))return;
  clearTimeout(cfgTimer);
  cfgTimer=setTimeout(async()=>{
    try{
      const o=cfgObj();delete o.c;delete o.k;
      const r=await fetch(FB+'m/'+S.ch+'/cfg.json',{method:'PUT',body:JSON.stringify(await seal(S.k,o)),cache:'no-store'});
      cfgPub=r.ok?'ok':(r.status===401||r.status===403?'rules':'err');
    }catch(e){cfgPub='err'}
    liveShow();
  },now?0:800);
}
function clearTables(){if(!LIVE_ON||!okCh(S.ch))return;for(const t of['t1','t2'])fetch(FB+'m/'+S.ch+'/'+t+'.json',{method:'DELETE',cache:'no-store'}).catch(()=>{})}
const isCfg=t=>/^IMPC[12];/.test(t);
function parseCfg(txt){
  const a=parse(txt,'IMPC1;');if(a)return a;
  const o=parse(txt,'IMPC2;');if(!o)return null;
  const six=x=>[0,1,2,3,4,5].map(i=>typeof x?.[i]==='string'?x[i]:'');
  const L=String(o.l||'').split(',').filter(Boolean).map(s=>{const r={};SEATS.forEach((k,i)=>{r[k]=[0,1].map(j=>{const ch=s[i*2+j];return ch===undefined||ch==='x'?-1:+ch})});return r});
  return{m:o.m,per:o.p,tours:o.t,n:{club1:o.n?.[0]||'',club2:o.n?.[1]||''},r:{us:six(o.u),them:six(o.v)},l:L,ch:o.c,k:o.k};
}
function applyTable(o,n,quiet){
  let cnt=0,cur=false;
  for(const row of Array.isArray(o.b)?o.b:[]){
    const k=int(row?.[0],0,47,-1);if(k<0||k>=S.boards.length)continue;
    const t=cleanT({l:row[1],c:row[2],d:row[3]?'EO':'NS',x:row[4],r:row[5]}),b=S.boards[k];
    if(!b['s'+n]||JSON.stringify(b['t'+n])!==JSON.stringify(t)){b['t'+n]=t;b['s'+n]=true;if(k===S.cur)cur=true}
    cnt++;
  }
  S.recv[n]=Date.now();if(cur||!quiet)loadEditor();render();recvInfo();saveLocal();
  return cnt;
}
let es=null,liveState='';
function liveShow(){const el=$('liveTxt');if(!el)return;el.textContent=!S.live?'Direct par internet désactivé.':liveState==='on'?'En direct par internet : les résultats des tables arrivent tout seuls.':liveState==='err'?'Pas de connexion internet pour l\'instant : nouvel essai automatique…':'Connexion au direct…';el.className='live '+(S.live?liveState:'off');if(cfgPub==='rules'&&!S.adv)el.textContent+=' (Mise à jour automatique des tables : règle Firebase à ajouter.)'}
function liveSub(){
  if(es){es.close();es=null}
  if(liveState!=='on'){liveState='';liveShow()}
  if(!S.live||!okCh(S.ch)||!okKey(S.k)||typeof EventSource==='undefined')return;
  es=new EventSource(FB+'m/'+S.ch+'.json');
  es.onopen=()=>{liveState='on';liveShow();publishCfg(true)};
  es.onerror=()=>{mainPoll()};
  const take=async(n,s)=>{
    if(typeof s!=='string')return;
    let o;try{o=await unseal(S.k,s)}catch(x){return}
    if(!o||o.m!==S.mid||o.t!==n)return;
    applyTable(o,n,true);
  };
  const onData=e=>{
    let m;try{m=JSON.parse(e.data)}catch(x){return}
    mainData(m);
  };
  es.addEventListener('put',onData);es.addEventListener('patch',onData);
  es.addEventListener('cancel',()=>{liveState='err';liveShow()});
}
function mainData(m){
  const take=async(n,s)=>{
    if(typeof s!=='string')return;
    let o;try{o=await unseal(S.k,s)}catch(x){return}
    if(!o||o.m!==S.mid||o.t!==n)return;
    applyTable(o,n,true);
  };
  {
    if(!m||typeof m.path!=='string')return;
    liveState='on';liveShow();
    if(m.path==='/'){if(m.data&&typeof m.data==='object'){take(1,m.data.t1);take(2,m.data.t2)}}
    else if(m.path==='/t1')take(1,m.data);
    else if(m.path==='/t2')take(2,m.data);
    if(S.adv){const c=m.path==='/'?m.data&&m.data.cfg:m.path==='/cfg'?m.data:null;if(typeof c==='string')advCfg(c)}
  }
}
let mpBusy=false;
async function mainPoll(){
  if(mpBusy||role!=='principal'||!S.live||!okCh(S.ch)||!okKey(S.k)||document.visibilityState==='hidden')return;
  if(es&&es.readyState===1)return;
  mpBusy=true;let ok=false;
  try{const r=await fetch(FB+'m/'+S.ch+'.json',{cache:'no-store'});if(r.ok){ok=true;const d=await r.json();liveState='on';liveShow();if(cfgPub!=='ok'&&cfgPub!=='rules')publishCfg(true);mainData({path:'/',data:d||{}})}}catch(x){}
  if(!ok){liveState='err';liveShow()}
  mpBusy=false;
}
setInterval(mainPoll,8000);
async function advCfg(s){
  let o;try{o=await unseal(S.k,s)}catch(x){return}
  const c=parseCfg('IMPC2;'+JSON.stringify(o));if(!c)return;
  const mid=String(c.m||'').toLowerCase();if(!/^[a-z0-9]{4,10}$/.test(mid))return;
  Object.assign(S,cleanCfg({per:c.per,tours:c.tours,names:c.n,roster:c.r,lineup:c.l}));
  if(mid!==S.mid){S.mid=mid;S.boards=[];S.cur=0;S.mt=0;S.recv={};toast('Nouveau match reçu : n° '+mid.toUpperCase())}
  fit();fillMainCfg();loadEditor();render();recvInfo();saveLocal();
}
function recvInfo(){
  const t=ts=>new Date(ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  const p=[1,2].map(n=>S.recv[n]?`Table ${n} reçue à ${t(S.recv[n])}`:`Table ${n} : rien reçu`);
  $('recvTxt').textContent=p.join(' · ')+' · Match n° '+S.mid.toUpperCase()+(S.adv?' (rejoint en tant que capitaine adverse)':'');
}

/* ================= QR CODES ================= */
function showQr(title,text,payload){
  const qr=qrcode(0,'L');qr.addData(payload,'Byte');qr.make();
  $('qrBox').innerHTML=qr.createImgTag(8,16);
  $('mQrT').textContent=title;$('mQrP').textContent=text;
  $('mQr').hidden=false;$('mQrClose').focus();
}
$('mQrClose').addEventListener('click',()=>{$('mQr').hidden=true});
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];

let stream=null,scanCb=null,raf=0;
function stopScan(){cancelAnimationFrame(raf);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;$('mScan').hidden=true}
$('mScanClose').addEventListener('click',stopScan);
async function scan(title,hint,cb){
  scanCb=cb;$('mScanT').textContent=title;$('mScanP').textContent=hint;$('scanMsg').textContent='';
  $('mScan').hidden=false;
  if(!navigator.mediaDevices?.getUserMedia){$('scanMsg').textContent='La caméra n\'est pas disponible sur cet appareil ou dans ce navigateur.';return}
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280},height:{ideal:720}},audio:false})}
  catch(e){$('scanMsg').textContent='Accès à la caméra refusé. Autorisez la caméra pour cette page dans les réglages du navigateur.';return}
  const v=$('vid'),cv=$('cv'),ctx=cv.getContext('2d',{willReadFrequently:true});
  v.srcObject=stream;await v.play().catch(()=>{});
  let bd=null;
  if('BarcodeDetector' in window){try{bd=new BarcodeDetector({formats:['qr_code']})}catch(e){bd=null}}
  const started=Date.now();let hinted=false;
  const loop=async()=>{
    if(!stream)return;
    if(v.readyState>=2&&v.videoWidth){
      let txt=null;
      if(bd){try{const c=await bd.detect(v);if(c&&c.length)txt=c[0].rawValue}catch(e){bd=null}}
      if(!bd&&!txt){
        const w=Math.min(1280,v.videoWidth),h=Math.round(v.videoHeight*w/v.videoWidth);
        cv.width=w;cv.height=h;ctx.drawImage(v,0,0,w,h);
        const code=jsQR(ctx.getImageData(0,0,w,h).data,w,h,{inversionAttempts:'attemptBoth'});
        if(code&&code.binaryData?.length)txt=new TextDecoder('utf-8').decode(new Uint8Array(code.binaryData));
      }
      if(!stream)return;
      if(txt){
        const r=scanCb(extract(txt));
        if(r===true){stopScan();return}
        if(typeof r==='string')$('scanMsg').textContent=r;
      }else if(!hinted&&Date.now()-started>8000){
        hinted=true;$('scanMsg').textContent='Ça ne lit pas ? Fermez cette fenêtre et visez le QR code avec l\'appareil photo du téléphone : ça marche aussi.';
      }
    }
    raf=requestAnimationFrame(loop);
  };
  loop();
}
const enc=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return decodeURIComponent(escape(atob(s)))};
const appUrl=()=>location.origin+location.pathname.replace(/index\.html$/,'');
function extract(txt){
  txt=String(txt);const l=txt.match(/#recevoir=([A-Za-z0-9_-]+)/);
  if(l){try{return dec(l[1])}catch(e){return''}}
  const m=txt.match(/IMP(C[12]|T1);.*$/m);return m?m[0].trim():txt.trim();
}
const G={join:null,recv:null,cfg:null};
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>{t.hidden=true},7000)}
async function shareText(title,payload,msgId,hint){
  const text=title+'\n'+(hint||'Touchez ce lien pour l\'enregistrer :')+'\n'+appUrl()+'#recevoir='+enc(payload);
  if(navigator.share){try{await navigator.share({title,text});$(msgId).textContent='Message prêt à envoyer.';return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text);$(msgId).textContent='Copié : collez-le dans un SMS, un e-mail ou WhatsApp.'}
  catch(e){$(msgId).textContent='Partage impossible sur cet appareil.'}
}
let pasteCb=null;
function paste(title,hint,cb){pasteCb=cb;$('mPasteT').textContent=title;$('mPasteP').textContent=hint;$('pasteTxt').value='';$('pasteMsg').textContent='';$('mPaste').hidden=false;$('pasteTxt').focus()}
$('pasteCancel').addEventListener('click',()=>{$('mPaste').hidden=true});
$('pasteOk').addEventListener('click',()=>{const r=pasteCb(extract($('pasteTxt').value));if(r===true)$('mPaste').hidden=true;else $('pasteMsg').textContent=typeof r==='string'?r:'Texte non reconnu.'});
function parse(txt,prefix){
  if(!txt.startsWith(prefix))return null;
  try{const o=JSON.parse(txt.slice(prefix.length));return o&&typeof o==='object'?o:null}catch(e){return null}
}

/* share the app itself */
function shareApp(){
  const url=location.origin+location.pathname.replace(/index\.html$/,'');
  showQr('Installer l\'appli','Ce QR code sert seulement à installer l\'appli sur un autre téléphone. Attention : il ne prépare pas les tables. Pour cela : Interface principale, puis « Avant le match : préparer les tables ».',url);
  $('mQrP').insertAdjacentHTML('beforeend','<br><span style="font-size:13px">'+esc(url)+'</span>');
}
$('shareHome').addEventListener('click',shareApp);
$('shareMain').addEventListener('click',shareApp);

/* main: show preparation, receive tables */
function bindLiaison(){
  if(!LIVE_ON){const lb=document.querySelector('.livebox');if(lb)lb.hidden=true;if($('liveTxt'))$('liveTxt').hidden=true}
  if(LIVE_ON&&$('liveOn')){$('liveOn').checked=S.live;$('liveOn').addEventListener('change',e=>{S.live=e.target.checked;saveLocal();liveSub()})}
  $('copyRes').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(lastResult);$('copyMsg').textContent='Copié : collez-le dans un SMS ou un e-mail.'}
    catch(e){$('copyMsg').textContent='Copie impossible sur ce téléphone.'}
  });
  $('showCfg').addEventListener('click',()=>{
    const mid=S.mid;
    showQr('Préparer les tables','Chaque table scanne ce QR code, avec l\'appareil photo du téléphone ou avec l\'appli. Le téléphone demande ensuite : Table 1, Table 2 ou capitaine adverse. Match n° '+mid.toUpperCase(),appUrl()+'#recevoir='+enc(cfgPayload()));
  });
  const joinCb=G.join=txt=>{
    const o=parseCfg(txt);
    if(!o)return txt.startsWith('IMPT1;')?'C\'est le QR code d\'une table. Il faut celui de préparation.':'Ce QR code ne vient pas de la feuille de match.';
    const mid=String(o.m||'').toLowerCase();if(!/^[a-z0-9]{4,10}$/.test(mid))return'QR code de préparation illisible.';
    if(mid===S.mid&&!S.adv)return'C\'est votre propre match.';
    Object.assign(S,cleanCfg({per:o.per,tours:o.tours,names:o.n,roster:o.r,lineup:o.l}));
    S.mid=mid;S.adv=true;S.live=LIVE_ON&&okCh(o.ch)&&okKey(o.k);S.ch=S.live?o.ch:newCh();S.k=S.live?o.k:newKey();if($('liveOn'))$('liveOn').checked=S.live;liveSub();S.boards=[];S.cur=0;S.mt=0;S.recv={};fit();fillMainCfg();loadEditor();render();recvInfo();saveLocal();
    $('recvTxt').textContent='Match rejoint. Scannez maintenant les QR codes des tables. '+$('recvTxt').textContent;
    return true;
  };
  $('joinMatch').addEventListener('click',()=>scan('Rejoindre le match','Visez le QR code « Préparer les tables » du capitaine de l\'autre équipe.',joinCb));
  const recvCb=G.recv=n=>txt=>{
    const o=parse(txt,'IMPT1;');
    if(!o){return isCfg(txt)?'C\'est le QR code de préparation, pas celui d\'une table.':'Ce QR code ne vient pas de la feuille de match.'}
    if(+o.t!==n)return'C\'est le QR code de la table '+o.t+', pas de la table '+n+'.';
    if(o.m!==S.mid)return'Ce QR code vient d\'un autre match (n° '+String(o.m).toUpperCase().slice(0,10)+').';
    const cnt=applyTable(o,n,false);
    $('recvTxt').textContent='Table '+n+' : '+cnt+' donne'+(cnt>1?'s':'')+' reçue'+(cnt>1?'s':'')+'. '+$('recvTxt').textContent;
    return true;
  };
  for(const n of[1,2])$('scanT'+n).addEventListener('click',()=>scan('Recevoir la table '+n,'Visez le QR code affiché par la table '+n+'.',recvCb(n)));
  $('pasteMain').addEventListener('click',()=>paste('Coller un message reçu','Collez ici le message envoyé par une table (ou la préparation de l\'autre capitaine pour rejoindre son match).',txt=>{
    if(isCfg(txt))return joinCb(txt);
    const o=parse(txt,'IMPT1;');if(!o)return'Ce texte ne vient pas de la feuille de match. Collez le message en entier.';
    const n=+o.t;if(n!==1&&n!==2)return'Message de table illisible.';
    return recvCb(n)(txt);
  }));
  $('shareCfg').addEventListener('click',()=>{shareText('Feuille de match IMP · Préparation du match n° '+S.mid.toUpperCase(),cfgPayload(),'shareMsg','Touchez ce lien pour préparer votre téléphone :')});
}

/* ================= TABLE VIEW ================= */
const TKEY=n=>'imp-table-'+n;
let T={n:1,cur:0,cfg:null,sent:{},draft:{}};
function loadTable(n){
  T={n,cur:0,cfg:null,sent:{},draft:{}};
  try{const d=JSON.parse(localStorage.getItem(TKEY(n))||'null');if(d){if(d.cfg)T.cfg={...cleanCfg(d.cfg),mid:String(d.cfg.mid||'').slice(0,10),ch:LIVE_ON&&okCh(d.cfg.ch)?d.cfg.ch:'',k:LIVE_ON&&okKey(d.cfg.k)?d.cfg.k:''};T.pending=!!d.pending;for(const k in d.sent||{}){const i=int(k,0,47,-1);if(i>=0)T.sent[i]=cleanT(d.sent[k])}T.cur=int(d.cur,0,47,0)}}catch(e){}
}
function saveTable(){try{localStorage.setItem(TKEY(T.n),JSON.stringify({cfg:T.cfg,sent:T.sent,cur:T.cur,pending:!!T.pending}))}catch(e){}}
const tRows=()=>Object.keys(T.sent).map(Number).sort((a,b)=>a-b).map(k=>{const t=T.sent[k];return[k,t.l,t.c,t.d==='EO'?1:0,t.x,t.r]});
let pushTimer=null,pushing=false,tes=null;
async function tableCfg(s,n,ch,k){
  if(typeof s!=='string'||T.n!==n||!T.cfg||T.cfg.ch!==ch)return;
  let o;try{o=await unseal(k,s)}catch(x){return}
  const c=parseCfg('IMPC2;'+JSON.stringify(o));if(!c)return;
  const mid=String(c.m||'').slice(0,10);
  const cfg={...cleanCfg({per:c.per,tours:c.tours,names:c.n,roster:c.r,lineup:c.l}),mid,ch,k};
  if(T.n!==n||!T.cfg||T.cfg.ch!==ch)return;
  const fresh=T.cfg.mid!==mid;
  if(!fresh&&JSON.stringify(cfg)===JSON.stringify(T.cfg))return;
  if(fresh){T.sent={};T.draft={};T.cur=0;T.pending=false;toast('Nouveau match reçu : n° '+mid.toUpperCase()+'. La table repart à zéro.')}
  T.cfg=cfg;saveTable();tvLoad();tvRender();tvLive(fresh?'ready':(Object.keys(T.sent).length?'on':'ready'));linkLabel();
}
function tableSub(){pollCfg()}
async function pollCfg(){
  if(!role||!role.startsWith('table')||!T.cfg||!T.cfg.ch)return;
  const n=T.n,ch=T.cfg.ch,k=T.cfg.k;
  try{const r=await fetch(FB+'m/'+ch+'/cfg.json',{cache:'no-store'});if(r.ok)tableCfg(await r.json(),n,ch,k)}catch(e){}
}
function liveKick(){
  if(document.visibilityState==='hidden')return;
  if(role&&role.startsWith('table')&&T.cfg&&T.cfg.ch)pollCfg()
  else if(role==='principal'&&S.live&&(!es||es.readyState===2))liveSub();
}
document.addEventListener('visibilitychange',liveKick);addEventListener('focus',liveKick);addEventListener('pageshow',liveKick);
setInterval(liveKick,15000);
function tvLive(st){const el=$('tvLive');if(!el)return;const on=T.cfg&&T.cfg.ch;el.hidden=!on;el.className='live '+(st==='ready'?'on':st);el.textContent=st==='ready'?'Direct activé : chaque donne enregistrée part au capitaine.':st==='on'?'Envoyé en direct au capitaine ✓':st==='err'?'Pas de réseau : envoi automatique dès que possible.':'Envoi en direct…'}
function livePush(){if(!T.cfg||!T.cfg.ch)return;T.pending=true;saveTable();tvLive('wait');clearTimeout(pushTimer);pushTimer=setTimeout(doPush,300)}
async function doPush(){
  if(pushing||!T.pending||!T.cfg||!T.cfg.ch)return;pushing=true;
  const n=T.n,cfg=T.cfg;
  try{
    const body=await seal(cfg.k,{m:cfg.mid,t:n,b:tRows()});
    const r=await fetch(FB+'m/'+cfg.ch+'/t'+n+'.json',{method:'PUT',body:JSON.stringify(body),cache:'no-store'});
    if(!r.ok)throw new Error(r.status);
    if(T.n===n&&T.cfg===cfg){T.pending=false;saveTable();tvLive('on')}
  }catch(e){tvLive('err');clearTimeout(pushTimer);pushTimer=setTimeout(doPush,15000)}
  finally{pushing=false}
}
addEventListener('online',()=>{if(T.pending)doPush();if(role==='principal')liveSub()});
const C=()=>T.cfg||{per:8,tours:2,names:{club1:'',club2:''},roster:blankRoster(),lineup:[defLine(),defLine()],mid:''};
function tvTotal(){const c=C();return c.per*c.tours}
function cPair(m,k){const c=C(),L=c.lineup[m]||c.lineup[c.lineup.length-1]||defLine();return(L[k]||[]).map(i=>i>=0?(c.roster[teamOf(k)][i]||'').trim():'').filter(Boolean).join(' / ')}
function cClubs(){const c=C();return[(c.names.club1||'').trim()||'Votre équipe',(c.names.club2||'').trim()||'Adversaires']}
function tvLoad(){
  const k=T.cur,t=T.draft[k]||T.sent[k]||blankT();
  $('ql').value=t.l;$('qc').value=t.c;$('qd').value=t.d;$('qx').value=t.x;
  resOptions($('qr'),t.l,t.r);
  $('qc').disabled=$('qd').disabled=$('qx').disabled=!t.l;
}
function tvRead(){
  const l=+$('ql').value,prev=T.draft[T.cur]||T.sent[T.cur]||blankT();
  if(l!==prev.l)resOptions($('qr'),l,prev.r);
  $('qc').disabled=$('qd').disabled=$('qx').disabled=!l;
  T.draft[T.cur]=cleanT({l,c:$('qc').value,d:$('qd').value,x:$('qx').value,r:$('qr').value});
}
function tvRender(){linkLabel();
  const n=T.n,k=T.cur,tot=tvTotal(),c=C(),m=Math.floor(k/c.per),[c1,c2]=cClubs();
  $('tvSetup').hidden=!!T.cfg;
  $('tvTitle').textContent='Table '+n;
  const us=cPair(m,'us'+n),th=cPair(m,'them'+n),usSide=n===1?'Nord-Sud':'Est-Ouest',thSide=n===1?'Est-Ouest':'Nord-Sud';
  $('tvPlayers').innerHTML=`<b>${esc(c1)}</b>${us?' : '+esc(us):''} en ${usSide}<br><b>${esc(c2)}</b>${th?' : '+esc(th):''} en ${thSide}`;
  $('tvBoard').textContent='Donne '+(k+1)+(c.tours>1?' · manche '+(m+1):'');
  $('tvInfo').textContent='Donneur '+DEALER[k%4]+' · '+VTXT[vulOf(k)];
  $('tvJump').innerHTML=Array.from({length:tot},(_,j)=>`<option value="${j}">Donne ${j+1}${T.sent[j]?' ✓':''}</option>`).join('');
  $('tvJump').value=k;$('tvPrev').disabled=k===0;$('tvNext').disabled=k===tot-1;
  const t=T.draft[k]||T.sent[k]||blankT(),sc=score(t,vulOf(k));
  $('tvTxt').textContent=short(t)+' · score Nord-Sud';$('tvScore').textContent=fmt(sc);
  const changed=T.draft[k]&&JSON.stringify(T.draft[k])!==JSON.stringify(T.sent[k]);
  $('tvSend').textContent=T.sent[k]&&!changed?'Résultat enregistré ✓':(T.sent[k]?'Enregistrer la correction':'Enregistrer la donne '+(k+1));
  $('tvSend').disabled=!!(T.sent[k]&&!changed);
  $('tvChips').innerHTML=Array.from({length:tot},(_,j)=>`<button type="button" data-k="${j}" class="${T.sent[j]?'ok':''} ${j===k?'cur':''}" aria-label="Donne ${j+1}${T.sent[j]?', enregistrée':''}">${j+1}</button>`).join('');
}
let tvBound=false;
function bindTable(){
  if(tvBound)return;tvBound=true;
  $('ql').innerHTML='<option value="0">Passe</option>'+[1,2,3,4,5,6,7].map(k=>`<option value="${k}">${k}</option>`).join('');
  $('qc').innerHTML=SUITS.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
  for(const id of['ql','qc','qd','qx','qr'])$(id).addEventListener('change',()=>{tvRead();$('tvSent').textContent='';tvRender()});
  const go=k=>{T.cur=Math.max(0,Math.min(tvTotal()-1,k));$('tvSent').textContent='';tvLoad();tvRender();saveTable()};
  $('tvPrev').addEventListener('click',()=>go(T.cur-1));
  $('tvNext').addEventListener('click',()=>go(T.cur+1));
  $('tvJump').addEventListener('change',e=>go(+e.target.value));
  $('tvChips').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)go(+b.dataset.k)});
  $('tvSend').addEventListener('click',()=>{
    const k=T.cur;T.sent[k]=T.draft[k]||T.sent[k]||blankT();delete T.draft[k];livePush();
    $('tvSent').textContent='Donne '+(k+1)+' enregistrée.';
    let nx=-1;for(let j=k+1;j<tvTotal();j++)if(!T.sent[j]){nx=j;break}
    if(nx>=0){T.cur=nx;tvLoad()}
    tvRender();saveTable();
  });
  $('tvShowQr').addEventListener('click',()=>{
    const b=Object.keys(T.sent).map(Number).sort((a,b)=>a-b).map(k=>{const t=T.sent[k];return[k,t.l,t.c,t.d==='EO'?1:0,t.x,t.r]});
    const cnt=b.length;
    showQr('Table '+T.n+' · '+cnt+' donne'+(cnt>1?'s':''),'L\'interface principale touche « Recevoir la table '+T.n+' » et scanne ce QR code.',appUrl()+'#recevoir='+enc('IMPT1;'+JSON.stringify({m:C().mid,t:T.n,b})));
  });
  const cfgCb=G.cfg=txt=>{
    const o=parseCfg(txt);
    if(!o)return txt.startsWith('IMPT1;')?'C\'est le QR code d\'une table. Il faut celui de l\'interface principale.':'Ce QR code ne vient pas de la feuille de match.';
    const mid=String(o.m||'').slice(0,10),cfg={...cleanCfg({per:o.per,tours:o.tours,names:o.n,roster:o.r,lineup:o.l}),mid,ch:LIVE_ON&&okCh(o.ch)?o.ch:'',k:LIVE_ON&&okKey(o.k)?o.k:''};
    if(!T.cfg||T.cfg.mid!==mid){T.sent={};T.draft={};T.cur=0}
    T.cfg=cfg;saveTable();tvLoad();tvRender();tvLive(cfg.ch?'ready':'');if(cfg.ch&&Object.keys(T.sent).length)livePush();tableSub();
    $('tvSent').textContent='Table prête : match n° '+mid.toUpperCase()+'.';
    return true;
  };
  const scanCfg=()=>scan('Préparer la table '+T.n,'Visez le QR code « Préparer les tables » de l\'interface principale.',cfgCb);
  $('tvPasteCfg').addEventListener('click',()=>paste('Coller la préparation','Collez ici le message « Préparation du match » envoyé par le capitaine.',cfgCb));
  $('tvShare').addEventListener('click',()=>{
    const b=Object.keys(T.sent).map(Number).sort((a,b)=>a-b).map(k=>{const t=T.sent[k];return[k,t.l,t.c,t.d==='EO'?1:0,t.x,t.r]});
    shareText('Feuille de match IMP · Table '+T.n+' · '+b.length+' donne'+(b.length>1?'s':''),'IMPT1;'+JSON.stringify({m:C().mid,t:T.n,b}),'tvShareMsg','Capitaine : touchez ce lien pour enregistrer les résultats :');
  });
  $('tvScanCfg').addEventListener('click',scanCfg);
  $('tvRescan').addEventListener('click',scanCfg);
}

/* ================= ROUTING ================= */
let liaisonBound=false;
function go2(r){history.replaceState(null,'',location.pathname+'#'+r);route()}
function incoming(code){
  let txt='';try{txt=dec(code)}catch(e){}
  history.replaceState(null,'',location.pathname);
  if(txt.startsWith('IMPT1;')){
    const o=parse(txt,'IMPT1;');go2('principal');
    const r=o?G.recv(+o.t===2?2:1)(txt):'Lien illisible.';
    toast(r===true?'Résultats de la table '+o.t+' enregistrés.':r);return;
  }
  if(isCfg(txt)){
    route();$('mRole').hidden=false;
    $('mRole').onclick=e=>{
      const b=e.target.closest('button[data-r]');if(!b)return;$('mRole').hidden=true;
      const r=b.dataset.r;if(r==='non')return;
      if(r==='adv'){go2('principal');const x=G.join(txt);toast(x===true?'Match rejoint.':x)}
      else{go2(r);const x=G.cfg(txt);toast(x===true?'Table prête.':x)}
    };return;
  }
  route();toast('Ce lien n\'est pas reconnu.');
}
function route(){
  const h=location.hash.slice(1);
  if(h.startsWith('recevoir=')){incoming(h.slice(9));return}
  let r=['principal','table-1','table-2','accueil'].includes(h)?h:'';
  if(!r){try{r=localStorage.getItem(ROLEKEY)||''}catch(e){}if(!['principal','table-1','table-2'].includes(r))r='accueil'}
  role=r;
  if(r!=='accueil'){try{localStorage.setItem(ROLEKEY,r)}catch(e){}}
  stopScan();$('mQr').hidden=true;$('mPaste').hidden=true;$('mRole').hidden=true;
  $('vHome').hidden=r!=='accueil';$('vMain').hidden=r!=='principal';$('vTable').hidden=!r.startsWith('table');
  $('linkBar').hidden=r==='accueil';
  linkLabel();
  document.title=r.startsWith('table')?'Table '+r.slice(-1)+' · IMP':'Feuille de match IMP';
  if(r==='principal'){bindMain();if(!liaisonBound){liaisonBound=true;bindLiaison()}fillMainCfg();loadEditor();render();recvInfo();if(!es)liveSub();else liveShow()}else if(es){es.close();es=null}
  if(r.startsWith('table')){const n=+r.slice(-1);if(T.n!==n||!tvBound)loadTable(n);bindTable();tvLoad();tvRender();tableSub();tvLive(T.pending?'err':(Object.keys(T.sent).length?'on':'ready'));if(T.pending)doPush()}
  window.scrollTo(0,0);
}
function start(){
  loadLocal(null);
  addEventListener('hashchange',route);
  route();saveLocal();
}
start();
}
