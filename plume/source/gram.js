/* ---------- Expressions courantes ---------- */
const EXPR_SRC=`tous le monde>tout le monde|tout les>tous les|toute les>toutes les|tout mes>tous mes|tout ces>tous ces|tout nos>tous nos|tout vos>tous vos|tout ses>tous ses|quelque soit>quel que soit|quelques soient>quels que soient|en temps que>en tant que|au temps pour moi>autant pour moi|malgré que>bien que|comme même>quand même|au jour d'aujourd'hui>aujourd'hui|de part sa>de par sa|de part son>de par son|entre parenthèse>entre parenthèses|en faite>en fait|enfaite>en fait|en faites>en fait|si j'aurais>si j'avais|si j'aurai>si j'avais|si tu aurais>si tu avais|si il>s'il|si ils>s'ils|si on aurait>si on avait|par contre>par contre
rendez vous>rendez-vous|rdv>rendez-vous|svp>s'il vous plaît|stp>s'il te plaît|peut etre>peut-être|peut être que>peut-être que|peut-etre>peut-être|peutetre>peut-être|c'est a dire>c'est-à-dire|c'est à dire>c'est-à-dire|c'est-a-dire>c'est-à-dire|au dessus>au-dessus|au dessous>au-dessous|la bas>là-bas|là bas>là-bas|la-bas>là-bas|ci joint>ci-joint|ci dessous>ci-dessous|ci dessus>ci-dessus|ci après>ci-après|ci apres>ci-après|vis a vis>vis-à-vis|vis à vis>vis-à-vis|week end>week-end|weekend>week-end|week ends>week-ends|quelques uns>quelques-uns|quelques unes>quelques-unes|celle ci>celle-ci|celui ci>celui-ci|ceux ci>ceux-ci|celles ci>celles-ci|celui la>celui-là|celle la>celle-là|celui là>celui-là|celle là>celle-là|apres midi>après-midi|après midi>après-midi|aprés midi>après-midi|apres-midi>après-midi|aprés-midi>après-midi|quand à>quant à|quand au>quant au|quand aux>quant aux|est ce que>est-ce que|est ce qu'>est-ce qu'|y a t il>y a-t-il|y a-t'il>y a-t-il|y a t'il>y a-t-il|a t il>a-t-il|a t elle>a-t-elle|a t'il>a-t-il|a t'elle>a-t-elle|a t on>a-t-on|peut on>peut-on|pouvez vous>pouvez-vous|voulez vous>voulez-vous|avez vous>avez-vous|êtes vous>êtes-vous|etes vous>êtes-vous|savez vous>savez-vous|inscrivez vous>inscrivez-vous|moi même>moi-même|toi même>toi-même|lui même>lui-même|elle même>elle-même|nous même>nous-mêmes|nous mêmes>nous-mêmes|vous même>vous-même|vous mêmes>vous-mêmes|eux même>eux-mêmes|eux mêmes>eux-mêmes|sans atout>sans-atout|pique nique>pique-nique|pic-nic>pique-nique|pic nic>pique-nique|en dessous>en dessous|avant hier>avant-hier|deux milles>deux mille|trois milles>trois mille
bien sur>bien sûr|biensur>bien sûr|biensûr>bien sûr|parcontre>par contre|aujourdhui>aujourd'hui|aujourd hui>aujourd'hui|ajourd'hui>aujourd'hui|quelqu un>quelqu'un|quelqun>quelqu'un|quelquun>quelqu'un|parceque>parce que|parcequ'>parce qu'|parce qu>parce qu'|jusqua>jusqu'à|jusqu'a>jusqu'à|jusqu'as>jusqu'à|a bientôt>à bientôt|a bientot>à bientôt|a partir>à partir|a cause>à cause|a coté>à côté|a côté>à côté|a cote>à côté|à coté>à côté|à cote>à côté|du coté>du côté|de coté>de côté|d'un coté>d'un côté|grace a>grâce à|grâce a>grâce à|grace à>grâce à|grace au>grâce au|grace aux>grâce aux|a peu près>à peu près|a peu pres>à peu près|a demain>à demain|a tout à l'heure>à tout à l'heure|a plus tard>à plus tard|a l'heure>à l'heure|a jeudi>à jeudi|a lundi>à lundi|a mardi>à mardi|a mercredi>à mercredi|a vendredi>à vendredi|a samedi>à samedi|a dimanche>à dimanche|a nouveau>à nouveau|a propos>à propos|a travers>à travers|a peine>à peine|a la fois>à la fois|sa va>ça va|sa fait>ça fait|sa marche>ça marche|sa y est>ça y est|sa suffit>ça suffit|sa dépend>ça dépend|comme sa>comme ça|dés que>dès que|des que>dès que|dés lors>dès lors|on a pas>on n'a pas|on est pas>on n'est pas|on avait pas>on n'avait pas|on était pas>on n'était pas|n'hésiter pas>n'hésitez pas|n'hésité pas>n'hésitez pas|n'hesitez pas>n'hésitez pas|merci d'avances>merci d'avance|merci d'avence>merci d'avance|félicitation à>félicitations à|sur et certain>sûr et certain|voila>voilà|quoi que ce soit>quoi que ce soit|prés de>près de|a prés>après|en suite>ensuite|entrain de>en train de|en trein de>en train de|entrain d'>en train d'|bon appétits>bon appétit|joyeuse fêtes>joyeuses fêtes|joyeuses fête>joyeuses fêtes|joyeuses fetes>joyeuses fêtes|joyeux noel>joyeux Noël|noel>Noël|très contant>très content|trés contant>très content|est contant>est content|suis contant>suis content|sommes contant>sommes contents|sont contant>sont contents|très contante>très contente|suis contante>suis contente|est contante>est contente|soit disant>soi-disant|sois disant>soi-disant|court circuit>court-circuit|mise a jour>mise à jour|remise a>remise à|c'est a>c'est à|bonne année à tous>bonne année à tous|pallier à>pallier|merci a>merci à|suite a>suite à|bravo a>bravo à|bienvenue a>bienvenue à|félicitations a>félicitations à|merci encore a>merci encore à|bonne année a>bonne année à|bonjour a>bonjour à|bonsoir a>bonsoir à|vive>vive|a t-il>a-t-il|a t-elle>a-t-elle|a t-on>a-t-on|d'entré>d'entrée|une entré>une entrée|dite moi>dites-moi|dites moi>dites-moi|dit moi>dis-moi|dis moi>dis-moi|dites nous>dites-nous|dite nous>dites-nous|donne moi>donne-moi|donnez moi>donnez-moi|faites moi>faites-moi|laissez moi>laissez-moi|excusez moi>excusez-moi|prévenez moi>prévenez-moi|prévenez nous>prévenez-nous|répondez moi>répondez-moi|rappelez moi>rappelez-moi|aidez moi>aidez-moi|rejoignez nous>rejoignez-nous|contactez nous>contactez-nous|merci de vous inscrires>merci de vous inscrire|avez raisons>avez raison|as raisons>as raison|a raisons>a raison|avez besoins>avez besoin|avons besoins>avons besoin|ai besoins>ai besoin|a besoins>a besoin|avez envies>avez envie|ai envies>ai envie|par coeur>par cœur|de bon coeur>de bon cœur|il y as>il y a|il ni a>il n'y a|il ny a>il n'y a|ça y ait>ça y est|ça ma>ça m'a|sa ma>ça m'a|sa me>ça me|sa ne>ça ne|sa fera>ça fera|sa serait>ça serait|sa sera>ça sera|sa peut>ça peut|sa doit>ça doit|sa n'est>ça n'est|il y à>il y a|d'avantages>davantage|d'avantage de>davantage de|plus part>plupart|la plus part>la plupart|malgrés>malgré|parmis>parmi|en vu de>en vue de|a fin de>afin de|a chaque>à chaque|a la suite>à la suite|a la place>à la place|a la maison>à la maison|a la réunion>à la réunion|a gauche>à gauche|a droite>à droite|a moins>à moins|a paris>à Paris|merci de votre compréhention>merci de votre compréhension|bonnes fête>bonnes fêtes|bonne fêtes>bonnes fêtes|meilleur voeux>meilleurs vœux|meilleurs voeux>meilleurs vœux|meilleures voeux>meilleurs vœux|voeux>vœux|voeu>vœu|soeur>sœur|soeurs>sœurs|coeur>cœur|coeurs>cœurs|oeuvre>œuvre|oeuvres>œuvres|oeil>œil|oeuf>œuf|oeufs>œufs|noeud>nœud|noeuds>nœuds|pourriez vous>pourriez-vous|pouviez vous>pouviez-vous|auriez vous>auriez-vous|voudriez vous>voudriez-vous|seriez vous>seriez-vous|devez vous>devez-vous|allez vous>allez-vous|serez vous>serez-vous|souhaitez vous>souhaitez-vous|pourrais tu>pourrais-tu|en vacance>en vacances|de vacance>de vacances|en pièce jointes>en pièce jointe|vous serez reconnaissant>vous serais reconnaissant|vous serez reconnaissante>vous serais reconnaissante|il y a t'il>y a-t-il|il y a t il>y a-t-il|peut tu>peux-tu|peux tu>peux-tu|veux tu>veux-tu|veut tu>veux-tu|as tu>as-tu|vas tu>vas-tu|va tu>vas-tu|sais tu>sais-tu|dois tu>dois-tu|est tu>es-tu|es tu>es-tu|êtes les bienvenue>êtes les bienvenus|sont les bienvenue>sont les bienvenus|est la bienvenu>est la bienvenue|c'est bien passé>s'est bien passé|c'est très bien passé>s'est très bien passé|c'est mal passé>s'est mal passé|n'est a plus>n'est plus|une d'entres elles>une d'entre elles|d'entres>d'entre|quelque fois>quelquefois|a l'attention>à l'attention|a l'issue>à l'issue|a l'occasion>à l'occasion|a compter>à compter|a condition>à condition|a disposition>à disposition|a votre disposition>à votre disposition|a tous>à tous|a toutes>à toutes|a table>à table|a ce sujet>à ce sujet|a cet effet>à cet effet|a noter>à noter|a midi>à midi|a jour>à jour|a pied>à pied|a domicile>à domicile|qu'est ce que>qu'est-ce que|qu'est ce qu'>qu'est-ce qu'|qu'est ce qui>qu'est-ce qui|assemblé générale>assemblée générale|assemblée général>assemblée générale|assemblé général>assemblée générale|bonne anniversaire>bon anniversaire|a l'avance>à l'avance|a midi>à midi|tenez moi>tenez-moi|appelez moi>appelez-moi|dites moi>dites-moi|envoyez moi>envoyez-moi|contactez moi>contactez-moi|sur place>sur place|de se fait>de ce fait|au faite>au fait|tout a fait>tout à fait|tout a coup>tout à coup|tout de suite>tout de suite|d'ores et déja>d'ores et déjà|a savoir>à savoir|c'est a dire que>c'est-à-dire que|entre temps>entre-temps|jusque là>jusque-là|ce jour là>ce jour-là|ce soir là>ce soir-là|peut être bien>peut-être bien`;
const EXPR=new Map(), NOTE={"en temps que":"« en tant que » veut dire « en qualité de ».","malgré que":"« malgré que » est déconseillé.","comme même":"L'expression correcte est « quand même ».","quand à":"Devant « à », on écrit « quant ».","quand au":"Devant « au », on écrit « quant ».","quand aux":"Devant « aux », on écrit « quant ».","pallier à":"On pallie un problème, sans « à »."};
const joinToks=T=>{let r="";T.forEach((t,i)=>{ if(i&&t.s>T[i-1].e) r+=" "; r+=t.w; });return r;};
function initExpr(){
  EXPR.clear();
  for(const it of EXPR_SRC.split(/[|\n]/)){ const [a,b]=it.split(">"); if(!b||a===b) continue;
    const k=tokenize(a).map(t=>t.l); const v={k,b,a}; const m=EXPR.get(k[0]); if(m)m.push(v); else EXPR.set(k[0],[v]); }
  for(const v of EXPR.values()) v.sort((x,y)=>y.k.length-x.k.length);
}
function keepCase(src,rep){ if(isUp(src)&&src.length>2) return rep.toUpperCase(); return isCap(src)?capit(rep):rep; }

/* ---------- Orthographe : recherche du mot voulu ---------- */
function phon(s){
  s=fold(s).replace(/[^a-z]/g,"");
  s=s.replace(/^h/,"").replace(/ph/g,"f").replace(/[ct]h/g,m=>m==="ch"?"X":"t").replace(/sch|sh/g,"X").replace(/h/g,"")
   .replace(/gn/g,"N").replace(/eau|au/g,"o").replace(/ou/g,"U").replace(/oi/g,"W").replace(/qu|q|ck|cc(?![eiy])|c(?![eiyX])/g,"k").replace(/sc(?=[eiy])|c(?=[eiy])/g,"s")
   .replace(/ge(?=[ao])|g(?=[eiy])/g,"j").replace(/gu(?=[eiy])/g,"g").replace(/(ai|ei|ey|ay)(?![nm])/g,"e").replace(/(ain|ein|aim|yn|ym|im|in|un)(?![aeiouyUWnm])/g,"I")
   .replace(/(an|am|en|em)(?![aeiouyUWnm])/g,"A").replace(/(on|om)(?![aeiouyUWnm])/g,"O").replace(/ti(?=[oOA])/g,"si").replace(/oeu|eu/g,"e").replace(/oe/g,"e").replace(/y/g,"i").replace(/z/g,"s").replace(/(er|et|ez|ent|es|e)$/,"e")
   .replace(/(.)\1+/g,"$1");
  return s.length>2?s.replace(/^(..+?)[xtsdp]+$/,"$1").replace(/e$/,""):s;
}
const NEAR={}; for(const g of ["ck","cq","kq","cs","sz","mn","iy","ae","ao","eu","ei","gj","dt","bp","vf","ou","jg","ea","ry","xs"]){NEAR[g]=1;NEAR[g[1]+g[0]]=1;}
const KB=["azertyuiop","qsdfghjklm","wxcvbn"]; for(const r of KB) for(let i=0;i<r.length-1;i++){const a=r[i]+r[i+1];NEAR[a]=NEAR[a]||.8;NEAR[r[i+1]+r[i]]=NEAR[r[i+1]+r[i]]||.8;}
function dist(a,b,fa,fb,mx){ // a tapé, b candidat
  const n=a.length,m=b.length; let p2=null,p=[0]; for(let j=1;j<=m;j++)p[j]=p[j-1]+(b[j-1]===b[j-2]?.4:1);
  for(let i=1;i<=n;i++){ const c=[p[0]+1]; let mn=c[0];
    for(let j=1;j<=m;j++){ let s; const x=a[i-1],y=b[j-1];
      if(x===y)s=0; else if(fa[i-1]===fb[j-1])s=.22; else s=(NEAR[fa[i-1]+fb[j-1]]===1?.65:NEAR[fa[i-1]+fb[j-1]]||1);
      let v=p[j-1]+s; const d=p[j]+(x===a[i-2]?.35:(x==="h"||x==="e"&&i===n)?.6:.95), ins=c[j-1]+(y===b[j-2]||y===a[i-1]&&y===b[j]?.4:(y==="h"||((y==="e"||y==="s"||y==="t")&&j===m))?.65:.95);
      if(d<v)v=d; if(ins<v)v=ins;
      if(i>1&&j>1&&fa[i-1]===fb[j-2]&&fa[i-2]===fb[j-1]&&p2[j-2]+.7<v)v=p2[j-2]+.7;
      c[j]=v; if(v<mn)mn=v; }
    if(mn>mx) return 99; p2=p;p=c; }
  return p[m];
}
let RANGES=null,MASK=null; const sugCache=new Map();
const maskOf=s=>{let m=0;for(let i=0;i<s.length;i++){let c=s.charCodeAt(i);if(c>127||c<97){if(c===45||c===39)continue;const f=FC[s[i]]||(FC[s[i]]=(fold(s[i]).toLowerCase()||"a"));for(const x of f)m|=1<<(x.charCodeAt(0)-97);}else m|=1<<(c-97);}return m}; const FC={};
const pop=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return Math.imul(x+(x>>>4)&0x0f0f0f0f,0x01010101)>>>24};
function ranges(){ RANGES={}; MASK=new Int32Array(Lex.f.length); for(let i=0;i<MASK.length;i++)MASK[i]=maskOf(Lex.f[i]); let last="",st=0; const f=Lex.f; const put=(k,a,b)=>{(RANGES[k]=RANGES[k]||[]).push([a,b])};
  for(let i=0;i<=f.length;i++){ const c=i<f.length?f[i][0]:""; if(c!==last){ if(last){const k=fold(last).toLowerCase()[0];put(k,st,i);} last=c;st=i; } } }
const FIRST={c:"ckqs",k:"ckq",q:"qck",s:"scz",z:"zs",f:"fp",p:"pf",i:"iyh",y:"yi",g:"gj",j:"jg",o:"oh",a:"ahe",e:"eha",h:"haeiou",u:"uh"};
function suggest(l){
  let r=sugCache.get(l); if(r) return r; if(!RANGES) ranges();
  const one=s=>[...s].map(c=>fold(c)[0]||c); const a=[...l],fa=one(l),pa=phon(l),n=a.length,mx=n<=3?1.1:n<=5?1.7:n<=8?2.2:2.7; const C=[],ma=maskOf(l),mb=Math.floor(mx/.6)+1;
  for(const ch of (FIRST[fa[0]]||fa[0])) for(const [x,y] of RANGES[ch]||[]) for(let i=x;i<y;i++){
    const w=Lex.f[i]; if(Math.abs(w.length-n)>2||w.length<2||pop(MASK[i]^ma)>mb) continue; const q=N62[Lex.fr[i]]; if(q<3&&Math.abs(w.length-n)>1) continue;
    if(q===0&&w.length!==n&&pop(MASK[i]^ma)>1) continue; const lo=w.toLowerCase(); let d=dist(a,[...lo],fa,one(lo),mx); if(d>mx) continue;
    if(ch!==fa[0])d+=.3; if(q===0&&d>.9)continue; const cap=w!==lo; if(cap){ if(d>.7||q<9) continue; d+=.15; }
    C.push({w,c:d+(phon(lo)===pa?-.45:0)-q*.034+(q===0?.35:0),d,q}); }
  // apostrophe oubliée : jai, cest, quil, lhomme
  const ap=l.match(/^(jusqu|lorsqu|puisqu|qu|[cdjlmnst])(.+)$/); if(ap&&(VOY.test(ap[2])||Lex.hm.has(ap[2]))){ const i=Lex.idx.get(ap[2]); if(i!==undefined){ const q=N62[Lex.fr[i]]; if(q>9&&!(ap[1]==="c"&&!/^(est|était|en)$/.test(ap[2]))&&!(/^[jmtsn]$/.test(ap[1])&&!Lex.raw(i).some(r=>r.V||/^(y|en)$/.test(ap[2])))) C.push({w:ap[1]+"'"+ap[2],c:.35-q*.03,d:.4}); } }
  // deux mots collés
  if(n>5) for(let k=2;k<n-1;k++){ const u=l.slice(0,k),v=l.slice(k),i=Lex.idx.get(u),j=Lex.idx.get(v); if(i!==undefined&&j!==undefined){ const q=Math.min(N62[Lex.fr[i]],N62[Lex.fr[j]]); if(q>=24) C.push({w:u+" "+v,c:1.1-q*.03,d:1.1}); } }
  C.sort((x,y)=>x.c-y.c); r=C.slice(0,12); if(sugCache.size>3000)sugCache.clear(); sugCache.set(l,r); return r;
}
const okWord=w=>{ const n=w.replace(/’/g,"'"), l=n.toLowerCase(); if(Lex.perso.has(l)) return true;
  const i=Lex.id(n); if(i>=0) return true; if(isUp(n)&&n.length<=5) return true;
  if(isUp(n)){ const s=suggest(l)[0]; return !!(s&&fold(s.w.toLowerCase())===fold(l)); }
  if(l.includes("-")){ const p=n.split("-"); return p.every(x=>x.length<2||okWord(x)||/^(ex|mi|semi|demi|non|anti|auto|vice|pré|post|co|re|ré|multi|mini|super|extra|franco|e|t|là|ci)$/i.test(x)); }
  if(/^(re|ré|anti|auto|super|mini|micro|multi|pré|co|télé|inter|sous|sur|hyper|ultra|bi|tri)/.test(l)){ const m=l.match(/^(anti|auto|super|mini|micro|multi|pré|télé|inter|hyper|ultra)(.{5,})$/); if(m&&Lex.idx.has(m[2])) return true; }
  if(/^[ivxlcdm]+$/i.test(n)&&isUp(n)) return true;
  return l.length===1; };

/* ---------- Grammaire ---------- */
const D=(g,n,x)=>Object.assign({g,n},x);
const DET={le:D("m","s"),la:D("f","s"),"l'":D("","s"),les:D("","p"),un:D("m","s"),une:D("f","s"),des:D("","p"),du:D("m","s"),au:D("m","s"),aux:D("","p"),ce:D("m","s"),cet:D("m","s"),cette:D("f","s"),ces:D("","p"),
 mon:D("m","s",{po:1}),ton:D("m","s",{po:1}),son:D("m","s",{po:1}),ma:D("f","s"),ta:D("f","s"),sa:D("f","s"),mes:D("","p"),tes:D("","p"),ses:D("","p"),notre:D("","s"),votre:D("","s"),leur:D("","s"),nos:D("","p"),vos:D("","p"),leurs:D("","p"),
 chaque:D("","s"),plusieurs:D("","p"),quelques:D("","p"),aucun:D("m","s"),aucune:D("f","s"),quel:D("m","s"),quelle:D("f","s"),quels:D("m","p"),quelles:D("f","p"),certains:D("m","p"),certaines:D("f","p"),différents:D("m","p"),différentes:D("f","p")};
"deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize vingt trente quarante cinquante soixante cent".split(" ").forEach(w=>DET[w]=D("","p",{nb:1}));
const TOF={le:"la",un:"une",ce:"cette",cet:"cette",mon:"ma",ton:"ta",son:"sa",aucun:"aucune",quel:"quelle",quels:"quelles",certains:"certaines",différents:"différentes",du:"de la",au:"à la"};
const TOM={la:"le",une:"un",cette:"ce",ma:"mon",ta:"ton",sa:"son",aucune:"aucun",quelle:"quel",quelles:"quels",certaines:"certains",différentes:"différents"};
const PREN=new Set("petit grand bon beau nouveau jeune vieux gros mauvais premier dernier autre même prochain ancien vrai meilleur pire long joli haut deuxième second seconde troisième quatrième cinquième énième excellent superbe magnifique nombreux propre simple cher futur sacré fameux".split(" "));
const ADV=new Set("très plus moins si trop assez bien peu vraiment tellement toujours aussi encore déjà pas jamais tout presque particulièrement extrêmement également souvent enfin donc maintenant désormais parfois surtout malheureusement heureusement actuellement parfaitement totalement complètement entièrement complétement".split(" "));
const PRON={je:["1s"],"j'":["1s"],tu:["2s"],il:["3s","m"],elle:["3s","f"],on:["3s"],ils:["3p","m"],elles:["3p","f"]};
const CLIT=new Set("ne n' me m' te t' se s' nous vous le la l' les lui leur y en".split(" "));
const PREP=new Set("à de d' pour avec sans chez dans par sur sous vers entre contre comme que qu' et ou ni sauf selon après avant devant derrière malgré voici voilà c' est sont chez".split(" "));
const COLL=new Set("plupart majorité minorité moitié tiers quart partie nombre dizaine douzaine quinzaine vingtaine trentaine cinquantaine centaine millier million milliard foule multitude groupe ensemble totalité série tas poignée reste peu infinité quantité troupe bande sorte espèce type couple paire dixième cinquième".split(" "));
const isBe=r=>r.V&&r.lem==="être", isHave=r=>r.V&&r.lem==="avoir";
const nEq=(r,n)=>!r.n||r.n==="i"||r.n===n, gEq=(r,g)=>!g||!r.g||r.g==="e"||r.g===g;

function analyse(text,opt){
  opt=opt||{}; const T=tokenize(text);
  const R=t=>t&&t.k==="w"?(t._r&&t._w===t.w?t._r:(t._w=t.w,t._r=Lex.get(t.l==="l'"?"le":t.w.replace(/’/g,"'")))):[];
  const L=(i)=>i<0||!T[i]||T[i].k==="nl"?"^":T[i].l;
  const RR=(i)=>i>=T.length||T[i].k==="nl"?"$":T[i].l;
  const set=(i,w,kind,msg,x)=>{ const t=T[i]; t.w=(x&&x.raw)?w:keepCase(t.w,w); t.l=t.w.toLowerCase().replace(/’/g,"'"); t.kind=kind; t.msg=t.msg||[]; t.msg.push(msg); if(x&&x.uns)t.uns=1; if(x&&x.alts)t.alts=x.alts; if(opt.rule)t.rule=x&&x.r||msg.slice(0,40); };
  const splice=(i,n,rep,kind,msg,x)=>{ // remplace n jetons par le texte rep
    const s=T[i].s,e=T[i+n-1].e, src=T.slice(i,i+n), N=tokenize(keepCase(src[0].w,rep)); let pe=0;
    const suf=src[n-1].l==="'"; N.forEach((t,j)=>{ t.pre=j&&t.s>pe?" ":""; pe=t.e; t.glue=j>0; t.s=j?e:s; t.e=e; t.o=j?"":text.slice(s,e); t.kind=kind; t.msg=[msg]; t.chg=1; if(x&&x.uns)t.uns=1; if(x&&x.alts&&!j)t.alts=x.alts; if(opt.rule)t.rule=x&&x.r||msg.slice(0,40); });
    T.splice(i,n,...N); return N.length; };
  const isW0=t=>t&&t.k==="w"&&!t.unk, has0=t=>R(t).some(r=>r.fin);

  /* 0. expressions + mots répétés */
  for(let i=0;i<T.length;i++){ if(T[i].k!=="w") continue;
    const c=EXPR.get(T[i].l); if(c) for(const v of c){ if(v.k.every((k,j)=>T[i+j]&&T[i+j].l===k&&(!j||T[i+j].s-T[i+j-1].e<2))){
      const p=L(i-1),nx=RR(i+v.k.length), a=v.a;
      if((a==="rendez vous"&&/^(ne|me|n'|le|la|les)$/.test(p))||(a==="rendez vous"&&(p==="^"||p==="."))) continue;
      if(/^a (la fois|l'heure|cause|peine|nouveau|travers|propos|partir|cote|coté)/.test(a)&&/^(il|elle|on|qui|y|n'|l'|ça)$/.test(p)) continue;
      if(/^[a-zê]+iez vous$|^(devez|allez|serez|souhaitez|pouvez|voulez|avez|savez|êtes|etes) vous$/.test(a)&&/^(vous|que|qu'|si|ne|n')$/.test(p)) continue; if(/^est ce qu/.test(a)&&p==="c'") continue; if(/^(peut|peux|veut|veux|as|vas|va|sais|dois|est|es) tu$/.test(a)&&/^(je|tu|il|elle|on|qui)$/.test(p)) continue;
      if(/^a (chaque|gauche|droite|moins|paris|la)/.test(a)&&/^(il|elle|on|qui|y|n'|l'|ça)$/.test(p)) continue; if(a==="en faites"&&p==="vous") continue;
      if(/^a (tous|toutes|table|jour|pied|domicile|condition|votre|noter|ce|cet|compter|l')/.test(a)&&/^(il|elle|on|qui|y|n'|l'|ça|nous|vous|les)$/.test(p)) continue;
      if((a==="la bas"||a==="ci joint")&&PREP.has(nx)&&0) continue;
      if(a==="peut être que"&&/^(il|elle|on|ça|cela|qui)$/.test(p)) continue;
      if(a==="tout les"&&/^(\^|,|\.)$/.test(p)===false&&/^(je|tu|il|elle|on|nous|vous|ils|elles)$/.test(p)) continue;
      if(a==="sa va"||a==="est contant"||1){ const n=splice(i,v.k.length,v.b,"orth",NOTE[a]||"On écrit « "+v.b+" »."); i+=n-1; break; }
    } }
  }
  for(let i=1;i<T.length;i++) if(T[i].k==="w"&&T[i-1].k==="w"&&T[i].l===T[i-1].l&&!T[i].el&&T[i].s>T[i-1].e&&!/^(nous|vous|ah|oh|ha|hé|non|oui|si|très|bien|tout|toc|bla|chut|hop|allez|allons|bon|la|en|faire|un|plus|petit)$/.test(T[i].l)&&T[i].w[0]===T[i].w[0].toLowerCase()&&(T[i-1].w===T[i].w||/^(\^|\.)$/.test(L(i-2)))){
    if(text.slice(T[i-1].e,T[i].s).includes("\n"))continue; splice(i-1,2,T[i-1].w,"gram","Ce mot est écrit deux fois."); i--; }

  /* 1. mots inconnus */
  for(let i=0;i<T.length;i++){ const t=T[i]; if(t.k!=="w"||t.suf||t.chg) continue; const n=t.w.replace(/’/g,"'");
    const l=n.toLowerCase(); if(/\p{Ll}\p{Lu}/u.test(n)||/[·⋅•&_\/@]/.test(text[t.s-1]||"")||/[·⋅_\/@]/.test(text[t.e]||"")||text[t.s-1]==="."&&text[t.s-2]&&/\S/.test(text[t.s-2])) continue;
    if(t.el&&!/^(\p{L}|qu|jusqu|lorsqu|puisqu|quoiqu|presqu)'$/u.test(l)===false) continue;
    if(okWord(n)){ const id=Lex.id(n); // noms propres écrits sans majuscule
      continue; }
    if(/^(?:[A-Z]\.?)$/.test(n)) continue;
    const st=/^(\^|[.!?…:«"“\-–—]|\.\.+)$/.test(L(i-1)), capd=isCap(n);
    let S=opt.nosug?[]:suggest(l).slice();
    if(Lex.idx.has(capit(l))&&!capd){ const c=capit(l); if(Lex.get(c).some(r=>r.prop||r.N)&&(!S[0]||S[0].w===c||S[0].d>.45)&&(Lex.freq(c)>13)){ set(i,c,"orth","Ce nom propre prend une majuscule.",{raw:1}); continue; } }
    if(capd&&!st){ const s=S[0]; if(!(s&&fold(s.w.toLowerCase())===fold(l)&&Lex.freq(s.w)>20)) continue; }
    // le contexte départage
    const p=L(i-1), pd=DET[p], pp=(()=>{let z=i-1; while(z>i-4&&CLIT.has(L(z))&&!(/^(nous|vous)$/.test(L(z))&&!CLIT.has(L(z-1))&&!/^(nous|vous)$/.test(L(z-1))&&!PRON[L(z-1)]))z--; const s=L(z); return PRON[s]||(s==='nous'?['1p']:s==='vous'?['2p']:null)})();
    S=S.map(s=>{ let c=s.c; const r=/[' ]/.test(s.w)?null:Lex.get(s.w); if(r){ if(pd&&!(pd.nb&&0)){ const na=r.filter(x=>x.N||x.A); if(!na.length)c+=.35; else if(!na.some(x=>nEq(x,pd.n)&&(pd.po||gEq(x,pd.g))))c+=.12; else c-=.08; }
        else if(pp){ const f=r.filter(x=>x.fin); if(!f.length)c+=.3; else if(f.some(x=>x.pers.includes(pp[0])))c-=.3; }
        else if(/^(pour|de|d'|à|sans)$/.test(p)&&r.some(x=>x.Y))c-=.06; 
        else if(/^(ai|as|a|ont|avons|avez|avais|avait)$/.test(p)&&r.some(x=>x.Q&&x.g!=="f"&&x.n!=="p"))c-=.2; 
        else if(/^(très|est|suis|sont|êtes|sommes)$/.test(p)&&r.some(x=>x.A||x.Q))c-=.12; }
      return {w:s.w,c,d:s.d,q:s.q}; }).sort((x,y)=>x.c-y.c);
    if(!S.length){ if(!capd&&l.length>2){ t.unk=1; } continue; }
    const uns=S[0].d>1.35||l.length<4&&S[0].d>.3||(S[0].q!==undefined&&S[0].q<11)||(S[0].d>.75&&S[0].q<20)||(S[1]&&S[1].c-S[0].c<.1&&S[0].d>.5)||(capd&&S[0].d>.3);
    if(capd&&S[0].d>1) continue; const q0=S[0].q===undefined||pp&&Lex.get(S[0].w).some(x=>x.fin&&x.pers.includes(pp[0]))?30:S[0].q; if(S[0].d>.95&&q0<16||S[0].d>1.5&&q0<24||S[0].d>1.9){ if(!capd)t.unk=1; continue; }
    const alts=[...new Set(S.slice(0,uns?4:3).filter(s=>s.c<S[0].c+.6).map(s=>keepCase(t.w,s.w)))];
    const el=S[0].w; const acc=fold(el)===fold(l);
    const m=acc?"Attention à l'accent : « "+el+" ».":/'/.test(el)?"Il manque l'apostrophe : « "+el+" ».":/ /.test(el)?"Ce sont deux mots : « "+el+" ».":"Orthographe : « "+el+" ».";
    i+=splice(i,1,el,"orth",m,{uns,alts})-1;
  }
  const R0=w=>{const x=Lex.get(w).find(r=>r.fin);return x?x.lem:w}, pluriel=w=>/(eau|eu)$/.test(w)?w+"x":w+"s";
  const freeComma=i=>{ // « Malheureusement, la réunion… »
    let z=i-1; while(z>=0&&T[z].k!=="nl"&&!/^[.!?;:]$/.test(T[z].l)) z--; const s=T[z+1]; let c=0; for(let q=z+1;q<i;q++){ if(T[q].l===",")c++; if(R(T[q]).some(r=>r.fin)&&!R(T[q]).some(r=>!r.V)) return false; }
    if(c===1&&i-z<9&&s.k==="w"&&DET[s.l]&&/^(année|semaine|fois|jour|mois|soir|matin|saison|après-midi|samedi|dimanche|lundi|mardi|mercredi|jeudi|vendredi)$/.test(T[i-2].l)) return true;
    return c===1&&i-z<9&&s.k==="w"&&!DET[s.l]&&!R(s).some(r=>r.prop)&&(R(s).some(r=>r.G||r.W)||R(s).length===0||/^(suite|hier|demain)$/.test(s.l)); };
  const otherVerb0=i=>{ for(let z=i-1;z>=0&&!/^[.!?;:\n]$/.test(T[z].l);z--) if(R(T[z]).some(r=>r.fin)&&!R(T[z]).some(r=>!r.V)) return true; for(let z=i+1;z<T.length&&!/^[.!?;:\n]$/.test(T[z].l);z++) if(R(T[z]).some(r=>r.fin)&&!R(T[z]).some(r=>!r.V)) return true; return false; };
  /* 1b. cas certains avant l'analyse du contexte */
  for(let i=0;i<T.length;i++){ const t=T[i]; if(t.k!=="w"||t.suf) continue; const p=L(i-1),p2=L(i-2),r1=RR(i+1); const f=(w,m,x)=>set(i,w,"gram",m||homoMsg(t.l,w),Object.assign({r:"certain "+t.l+">"+w},x));
    const near=T[i-1]&&t.s-T[i-1].e<2;
    if(near&&!t.inv){
      if(t.l==="on"&&/^(ils|elles|qui|m'|t'|l'|n')$/.test(p)&&(/^elles?$|^ils$/.test(p)||/^(ils|elles|qui|les|nous|vous)$/.test(p2)&&p!=="qui")) f("ont");
      else if(t.l==="et"&&/^(il|elle|on|c'|qui|n'|s')$/.test(p)&&!(/^(elle)$/.test(p)&&PREP.has(p2))&&!(p==="qui"&&r1==="quand")&&p2!=="on") f("est");
      else if(/^(et|est|ai)$/.test(t.l)&&p==="tu") f(t.l==="ai"?"as":"es");
      else if(/^(est|es|et)$/.test(t.l)&&p==="j'"){ f("ai","Avec « je », on écrit « j'ai »."); }
      else if(/^(est|es|et)$/.test(t.l)&&p==="n'"&&p2==="je") f("ai","Avec « je », on écrit « je n'ai ».");
      else if(t.l==="été"&&p==="vous"&&!/^(avez|aviez|auriez|aurez)$/.test(p2)) f("êtes");
      else if(t.l==="a"&&T[i+1]&&(T[i+1].k==="n"&&(/h/i.test(T[i+1].l)||/^heures?$/.test(RR(i+2)))||/^(midi|minuit)$/.test(r1))&&!/^(il|elle|on|qui|y)$/.test(p)) f("à");
      else if(t.l==="la"&&/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|hier|aujourd'hui|ce|pour|mais)$/.test(r1)&&!CLIT.has(p)) f("là");
      else if(/^(ont|sont|font|vont|peuvent|veulent|doivent|viennent|savent|disent|prennent)$/.test(t.l)&&/^(il|elle)$/.test(p)&&!(p==="elle"&&(PREP.has(p2)&&!/^(que|qu'|et)$/.test(p2)))) set(i-1,p+"s","gram","Avec « "+t.w+" », c'est le pluriel : « "+p+"s ».",{r:"il ont"});
      else if(t.l==="environs"&&T[i+1]&&(T[i+1].k==="n"||DET[r1]&&DET[r1].nb||/^(une|un)$/.test(r1))&&!/^(les|aux|des)$/.test(p)) f("environ","« environ » (= à peu près) ne prend pas de s.");
      else if(/^(travail|emploi|envoi|conseil|appel|essai|accueil|réveil|souci)$/.test(t.l)&&R(T[i-1]).some(r=>r.N)&&!R(T[i-1]).some(r=>r.G||r.fin&&0)&&DET[p2]&&/^[\^.!?]$/.test(L(i-3))&&!otherVerb0(i)&&!R(T[i-1]).some(r=>r.A)){ const w={travail:"travaille",emploi:"emploie",envoi:"envoie",conseil:"conseille",appel:"appelle",essai:"essaie",accueil:"accueille",réveil:"réveille",souci:"soucie"}[t.l]; const pl=DET[p2].n==="p"; f(pl?(Lex.find(R0(w),x=>x.mode.includes("Ip")&&x.pers.includes("3p"))||w):w,"Ici, il faut le verbe : « "+w+" ».",{uns:1}); }
      else if(/^(message|question|joueur|personne|table|paire|donne|carte|erreur|faute|ami|amie|participant|membre|livre|photo|enfant|club|inscription|réponse|problème|chose|jour|année|idée|adhérent|tournoi|fois|partie|joueuse|élève|appel|mail|mot|heure|document|cadeau|voiture|fleur|souvenir)$/.test(t.l)&&/^(de|d')$/.test(p)&&/^(beaucoup|trop|peu|assez|tant|autant|plein|combien|tellement|moins)$/.test(p2)&&t.l!=="fois"&&!(t.l==="chose"&&p2==="peu")){ const w=pluriel(t.l); f(w,"Il y en a plusieurs : « "+w+" »."); }
      else if(/^(et|est)$/.test(t.l)&&/^(vous|t'|te|les|l'|lui|leur|nous)$/.test(p)&&p2==="je"&&R(T[i+1]).some(r=>r.Q||r.W)) f("ai","Avec « je », on écrit « ai ».");
      else if(t.l==="quelque"&&R(T[i+1]).some(r=>r.N&&r.n==="p")&&!R(T[i+1]).some(r=>(r.N||r.A)&&r.n!=="p")) f("quelques","Au pluriel, on écrit « quelques ».");
      else if(/^(mon|ton)$/.test(t.l)&&R(T[i-1]).some(r=>r.N)&&(DET[p2]&&DET[p2].n==="p"||R(T[i-1]).every(r=>r.n==="p"||r.V))&&R(T[i+1]).some(r=>r.Q)&&!R(T[i+1]).some(r=>r.N&&!r.Q)) f(t.l[0]+"'ont");
      else if(t.l==="ce"&&/^(va|vas|vais|vont|allons|allez|peut|peuvent|doit|doivent|veut)$/.test(p)&&R(T[i+1]).some(r=>r.Y)&&!R(T[i+1]).some(r=>r.N)) f("se");
      else if(p==="tu"&&/rai$/.test(t.l)) f(t.l+"s","Avec « tu », le verbe finit par un s : « "+t.l+"s ».");
      else if(/ant$/.test(t.l)&&/^(très|trop|si|plus|est|suis|es|sont|être|était|êtes)$/.test(p)&&R(t).length&&R(t).every(r=>r.P)){ const s=suggest(t.l).filter(s=>s.w!==t.l&&s.d<1.1&&phon(s.w)===phon(t.l)&&Lex.get(s.w).some(r=>r.A))[0]; if(s) f(s.w,"Ici, c'est l'adjectif : « "+s.w+" »."); }
      else if(t.l==="somme"&&p==="nous") f("sommes","Avec « nous », on écrit « sommes ».");
      else if(t.l==="êtres"&&R(T[i-1]).some(r=>/^(devoir|pouvoir|vouloir|aller|falloir)$/.test(r.lem)||/^(d'|pour|peut-être)$/.test(p))) f("être");
      else if(t.l==="son"&&/^(il|elle)$/.test(p)&&R(T[i+1]).some(r=>r.A||r.Q||r.W||r.G)&&!R(T[i+1]).some(r=>r.N&&!r.A&&!r.Q)){ set(i-1,p+"s","gram","« "+p+"s sont » : au pluriel.",{uns:1,r:"il son"}); f("sont",0,{uns:1}); }
      else if(t.l==="son"&&R(T[i-1]).some(r=>r.N)&&(R(T[i-1]).some(r=>r.N&&r.n==="p")||DET[p2]&&DET[p2].n==="p")&&R(T[i+1]).some(r=>r.A||r.Q)&&(!R(T[i+2]).some(r=>r.N)||R(T[i+2]).some(r=>r.G))&&(!R(T[i+1]).some(r=>r.N&&!r.A)||R(T[i+1]).some(r=>r.Q))&&!otherVerb0(i)) f("sont");
      else if(t.l==="son"&&/^(ils|elles|qui|se)$/.test(p)) f("sont");
      else if(t.l==="à"&&/^(il|on|qui|y|elle|n'|l')$/.test(p)&&!(p==="elle"&&(PREP.has(p2)||has0(T[i-2])))&&!(p==="on"&&0)) f("a");
      else if((t.l==="à"||t.l==="a")&&p==="tu") f("as");
      else if(/^(étais|était|etais|etait|étaient)$/.test(t.l)&&/^(ai|as|a|avons|avez|ont|avais|avait|avoir|aurait|aura|pas|déjà|toujours)$/.test(p)&&(!/^(pas|déjà|toujours)$/.test(p)||/^(ai|as|a|avons|avez|ont)$/.test(p2))&&!(p==="a"&&/^l'$/.test(p2))) f("été","Après « avoir », on écrit « été ».");
      else if(t.l==="c'"&&/^(il|elle|on|ils|elles|qui)$/.test(p)&&/^(est|était|étaient)$/.test(r1)) { t.w="s'";t.l="s'";t.kind="gram";(t.msg=t.msg||[]).push("Avec « "+T[i-1].w+" », on écrit « s'est » (se tromper, se passer…)."); if(opt.rule)t.rule="c'>s'"; }
      else if(t.l==="ce"&&/^(il|ils|elle|elles|on)$/.test(p)&&R(T[i+1]).some(r=>r.V)) f("se");
    }
    if((t.l==="à"||t.l==="a")&&T[i+1]&&near&&!t.inv&&!isCap(t.w)){ const vv=veClass(r1), o=R(T[i+1]);
      if(vv&&t.l==="à"&&vv.c===1&&!o.some(r=>r.N&&!r.Q&&!r.A)&&R(T[i-1]).some(r=>r.fin||r.Y||r.imp)&&!R(T[i-1]).some(r=>r.N)){ set(i+1,vv.lem,"gram","Après « à », il faut l'infinitif : « "+vv.lem+" » (comme « vendre »).",{r:"à+pp"}); continue; }
      if(vv&&vv.c===0&&!o.some(r=>r.N)&&R(T[i-1]).some(r=>r.N)&&!otherVerb0(i+1)&&(()=>{let z=i-1;while(z>=0&&T[z].k==="w")z--;const s=T[z+1];return i-z<=5&&DET[s.l]&&DET[s.l].n==="s"&&(z<0||/^[.!\n]$/.test(T[z].l))})()){ const w=Lex.find(vv.lem,r=>r.Q&&r.g==="m"&&r.n==="s"); if(w){ if(t.l==="à")set(i,"a","gram",HM.a,{uns:1,r:"à inf>a pp"}); set(i+1,w,"gram","Il faut le participe passé : « "+w+" » (comme « vendu »).",{uns:1,r:"à inf>a pp"}); continue; } } }
    const nx=T[i+1], v=veClass(t.l); if(v&&near&&!isCap(t.w)){ const pv=R(T[i-1]); const own=R(t);
      if(v.c===0&&(!own.some(r=>r.N||r.A)||t.l==="aller"||pv.some(r=>isHave(r)&&r.fin)&&/^(je|j'|tu|il|elle|on|nous|vous|ils|elles|qui)$/.test(p2))&&(pv.some(r=>isHave(r)&&r.fin)&&!(p==="a"&&!/^(il|elle|on|qui|n'|l'|y|m'|t')$/.test(p2))||pv.some(r=>isBe(r)&&r.fin)&&/^(je|tu|il|elle|on|nous|vous|ils|elles|s'|se|me|m'|t'|suis|n')$/.test(p2))){ const w=Lex.find(v.lem,r=>r.Q&&r.g==="m"&&r.n==="s"); if(w){ f(w,"Après « "+T[i-1].w+" », il faut le participe passé : « "+w+" » (comme « vendu »)."); continue; } }
      if(v.c===0&&p==="être"&&(!own.some(r=>r.N||r.A)||t.l==="ranger")&&R(T[i-2]).some(r=>r.fin)){ const w=Lex.find(v.lem,r=>r.Q&&r.g==="m"&&r.n==="s"); if(w){ f(w,"Après « être », il faut le participe passé : « "+w+" » (comme « vendu »)."); continue; } }
      if(v.c===2&&T[i-2]&&T[i-2].suf&&/^-?(vous|tu)$/.test(T[i-2].l.replace(/^-/,""))&&CLIT.has(p)||v.c===2&&T[i-1].l==="-vous"){ f(v.lem,"Ici, c'est l'infinitif : « "+v.lem+" » (comme « vendre »)."); continue; }
      if(v.c===1&&!own.some(r=>r.N&&!r.Q&&!r.A)&&(pv.some(r=>r.V&&r.fin&&/^(devoir|pouvoir|vouloir|falloir|savoir)$/.test(r.lem))||/^(vais|vas|va|vont|allons|allez|pour|sans)$/.test(p)||/^(vous|nous|me|te|se|le|la|les|lui|leur|l'|m'|t'|s')$/.test(p)&&/é$/.test(t.l)&&/^(pour|sans|peux|peut|pouvez|pouvons|veux|veut|voulez|voudrais|voudrait|dois|doit|devez|devons|faut|vais|va|vas|allons|allez|vont)$/.test(p2)||/^(vous|nous|me|te|se|lui|leur|m'|t'|s')$/.test(p)&&/^(de|d'|à)$/.test(p2))&&!/^(peut|dois)$/.test(r1)&&!(p==="sans"&&own.some(r=>r.N))){ f(v.lem,"Après « "+T[i-1].w+" », il faut l'infinitif : « "+v.lem+" » (comme « vendre »)."); continue; }
    }
    const d=DET[t.l]; if(d&&isW0(nx)&&nx.s-t.e<2&&!isCap(nx.w)&&!/^(l'|les|leur|la)$/.test(t.l)&&!PRON[p]&&!CLIT.has(p)){ const hr=R(nx); if(hr.length&&hr.every(r=>r.fin||r.imp)&&!/^(sont|est|a|ont|fut|peut|doit|sera|serait|sait|suis|dit|faut)$/.test(nx.l)){ const q=Lex.freq(nx.l); if(q<18||t.l!=="le"){
      const s=suggest(nx.l).filter(s=>s.w!==nx.l&&s.d<1.1&&!/[' ]/.test(s.w)&&phon(s.w)===phon(nx.l)&&Lex.freq(s.w)>q+(t.l==="le"?8:0)&&Lex.get(s.w).some(r=>r.N&&nEq(r,d.n)&&gEq(r,d.g)))[0]; if(s) set(i+1,s.w,"gram","Après « "+t.w+" », il faut un nom : « "+s.w+" ».",{r:"det+verbe"}); } } }
    if(t.l==="de"&&/^(nombre|dizaine|dizaines|douzaine|vingtaine|trentaine|cinquantaine|centaine|centaines|milliers|quinzaine|tas|plein|combien)$/.test(p)&&isW0(nx)&&!isCap(nx.w)){ const hr=R(nx); if(hr.some(r=>r.N&&r.n==="s")&&!hr.some(r=>r.n==="p"||r.n==="i"||r.G)&&(p==="nombre"||!hr.some(r=>!r.N))&&!/^(tas|plein|combien)$/.test(p)&&(p!=="nombre"||p2==="le"||p2==="un")){ const w=(h0=>Lex.find(h0.lem,x=>x.N&&x.n==="p"&&gEq(x,h0.g)))(hr.find(r=>r.N)); if(w) set(i+1,w,"gram","Il y en a plusieurs : « "+w+" ».",{r:"nombre de"}); } }
  }
  /* 2. homophones et terminaisons selon le contexte (deux passes) */
  const VB=new Set(["est","a","sont","ont","peut","c'est","s'est","l'a","m'a","m'ont","t'a","peux","as","es","êtes","sait","sent","met"]);
  const otherVerb=(i,sp)=>{ for(const dir of [-1,1]) for(let z=dir<0?i-1:i+sp;z>=0&&z<T.length;z+=dir){ const x=T[z]; if(x.k==="nl"||/^[.!?;:]$/.test(x.l)) break; if(x.k==="w"&&(VB.has(x.l)||R(x).length&&R(x).some(r=>r.fin)&&!R(x).some(r=>!r.V||r.Q&&r.grp!=="1"))) return true; } return false; };
  const homo=()=>{ for(let i=0;i<T.length;i++){ if(T[i].k!=="w"||T[i].inv&&T[i].l!=="a"&&0) continue;
    let l1=T[i].l,span=1; if(T[i].el&&T[i+1]&&SMAP.has(l1+T[i+1].l)){l1+=T[i+1].l;span=2}
    if(T[i].inv||T[i].suf||(T[i+span]&&T[i+span].suf)) continue;
    const Lf=k=>L(i-k)==="^"&&k>1&&i-k>=0?"^":L(i-k), Rf=k=>RR(i+span-1+k);
    const s=SMAP.get(l1);
    if(s&&!(T[i].w==="A"&&!/^[\^.!?]$|^«$/.test(L(i-1)))&&!(T[i+1]&&T[i+1].w==="A"&&span===2)){ const [st,c]=s,K=SETS[st]; const p=score(ctxFeats(st,Lf,Rf,null),K.length); let b=0; p.forEach((x,j)=>{if(x>p[b])b=j});
      if(b!==c&&p[b]>.95&&p[c]<.03&&homoOK(l1,K[b],Lf,Rf,T[i],p[b])&&!(VB.has(l1)&&!VB.has(K[b])&&!otherVerb(i,span))){ if(VB.has(l1)&&!VB.has(K[b])&&p[b]<(l1==="est"?.997:.985)) continue; const uns=p[b]<.985||l1==="est"; splice(i,span,K[b],"gram",homoMsg(l1,K[b]),{uns,r:"H "+l1+">"+K[b]}); continue; } }
    if(span===1){ const v=veClass(T[i].l); if(v){ const p=score(ctxFeats(VE,Lf,Rf,v.lem),5); let b=0; p.forEach((x,j)=>{if(x>p[b])b=j});
      if(b!==v.c&&p[b]>.975&&p[v.c]<.02) veFix(i,v,b,p[b],Lf,Rf); } }
  } };
  const veFix=(i,v,b,p,Lf,Rf)=>{ const c=v.c,p1=Lf(1),t=T[i]; const rd=R(t);
    if(b===3||c===3&&b===4) return; if(c===4&&b!==1&&!(b===0&&/^(pour|sans|de|d'|à)$/.test(p1))) return; if(T[i-1]&&T[i-1].w==="A") return; if(c===4&&rd.some(r=>r.N)&&!/^(ai|avons|avez|ont|avais|avait)$/.test(p1)) return; if(rd.some(r=>r.N||(r.A&&!r.Q))&&p<.997&&!/^(ai|as|a|avons|avez|ont|avais|avait)$/.test(p1)) return;
    if(b===4&&!PRON[p1]) return; if(b===4) return;
    if(c===4&&b===1&&!/^(ai|as|a|avons|avez|ont|avais|avait|aura|aurait|suis|es|est|sommes|êtes|sont|été|avoir|être|pas|bien|déjà|tout|beaucoup)$/.test(p1)) return;
    if(b===2&&!/^(vous|ne|n'|\^|\.|!|pas|,|si|me|m'|nous|le|la|les|l'|y|en)$/.test(p1)) return;
    if(c===2&&b!==0&&b!==1) return; if(c===1&&b===0&&/^(ai|as|a|ont|est|sont|et|ou|,|\^|été)$/.test(p1)) return;
    if(c===0&&b===1&&/^(et|ou|,|\^|\.|«|:|;|\()$/.test(p1)) return; if(c===3&&b!==1&&b!==0) return; if(c===3&&/(aient|ais|ait)$/.test(t.l)&&p<.995) return;
    if(b===2&&c===0&&/^(\^|\.|!)$/.test(p1)&&Rf(1)!=="vous"&&p<.99) return;
    const w=b===0?v.lem:b===2?Lex.find(v.lem,r=>r.mode.includes("Ip")&&r.pers.includes("2p")):Lex.find(v.lem,r=>r.Q&&r.g==="m"&&r.n==="s"); if(!w||w===t.l) return;
    set(i,w,"gram",b===0?"Ici, c'est l'infinitif : « "+w+" » (comme « vendre »).":b===1?"Ici, c'est le participe passé : « "+w+" » (comme « vendu »).":"Avec « vous », le verbe finit par -ez : « "+w+" ».",{uns:p<.99,r:"VE"+c+">"+b}); };
  homo(); homo();
  for(let i=0;i<T.length;i++) if(T[i].l==="et"){ let a=i-1; while(a>=0&&T[a].k!=="nl"&&!/^([.!?;:]|que|qu'|car|mais|si)$/.test(T[a].l))a--; let b=i+1; while(b<T.length&&T[b].k!=="nl"&&!/^[.!?;:]$/.test(T[b].l))b++; const cl=T.slice(a+1,b); if(!DET[(cl[0]||{}).l]||i-a<3||b-i<2||b-i>7) continue; const J=/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|aujourd'hui|complet)$/.test(RR(i+1)); if(cl.some((t,z)=>t.k==="p"||t!==T[i]&&t.l==="et"||R(t).some(r=>r.fin&&r.V)&&!R(t).some(r=>r.N||r.Q))) continue; let q=i+1; while(q<b&&ADV.has(T[q].l))q++; const ar=R(T[q]); if((J&&cl.length-(i-a)<7||q<b&&ar.length&&ar.some(r=>r.A||r.Q)&&!ar.some(r=>r.N||r.G||r.W))&&R(T[i-1]).some(r=>r.N||r.prop)&&!R(T[i-1]).some(r=>r.A&&!r.N)) set(i,"est","gram",HM.est,{uns:1,r:"et>est sans verbe"}); }

  for(let pass=0;pass<2;pass++){ for(const t of T) t.np=null;
  /* 3. élisions */
  for(let i=0;i<T.length-1;i++){ const t=T[i],n=T[i+1]; if(t.k!=="w"||n.k!=="w"||t.suf||n.s-t.e>1||t.s===t.e&&0) continue; const v=VOY.test(n.l)&&!/^(onz|oui|ouist|uhlan|ulul|un$|une$|y[aeo]|ouah|ouf|a$|à$|e$|i$|o$|u$|y$|huit)/.test(n.l)||Lex.hm.has(n.l); const v1=v||/^(un|une|y|à|a)$/.test(n.l);
    if(/^Y/.test(n.w)||isUp(n.w)||n.w.length<2&&!/^[yàa]$/i.test(n.w)) { if(!(/^[yaà]$/.test(n.w))) continue; }
    const jo=(w)=>{ const s=t.s; const gap=n.s-t.e; const nn=n.w; i+=splice(i,2,w+nn,"gram","Devant une voyelle, on écrit « "+w+nn+" ».",{r:"elision"})-1; };
    if(/^(je|me|te|se|ne|de|que|jusque|lorsque|puisque)$/.test(t.l)&&v1&&!(n.l==="un"&&t.l==="de"&&RR(i+2)==="à")){ if(/^(de|que)$/.test(t.l)&&/^[aà]$/.test(n.l)&&!(t.l==="que"&&n.l==="à")) continue; if(isCap(n.w)&&!isCap(t.w)&&t.l==="de"&&0)continue; if(t.l==="je"&&!R(n).some(r=>r.fin)&&!/^(y|en|ai)$/.test(n.l))continue; jo(t.l.slice(0,-1)+"'"); }
    else if(/^(le|la)$/.test(t.l)&&v&&!T[i].inv&&!(T[i-1]&&T[i-1].inv)){ if(R(n).some(r=>r.N||r.A||r.fin||r.prop)&&n.l!=="en"&&!/^(un|une|y|à|a|et|ou|où)$/.test(n.l)&&(t.l!=="la"||R(n).some(r=>r.N||r.A||r.prop))) jo("l'"); }
    else if(t.l==="ce"&&v&&R(n).some(r=>(r.N||r.A)&&r.g!=="f"&&r.n!=="p")&&!R(n).some(r=>r.V&&!r.Q||r.G)) set(i,"cet","gram","Devant une voyelle, « ce » devient « cet ».",{r:"cet"});
    else if(/^(ma|ta|sa)$/.test(t.l)&&v&&R(n).some(r=>(r.N||r.A)&&r.g!=="m")){ const w=t.l[0]+"on"; set(i,w,"gram","Devant une voyelle, on dit « "+w+" ».",{r:"mon+voy"}); }
  }
  /* 4. accords */
  const has=(t,f)=>R(t).some(f);
  const agr=(t,g,n,cur)=>{ const rs=R(t).filter(r=>r.A||r.Q||r.N&&cur); for(const r of rs){ const w=Lex.find(r.lem,x=>(r.Q&&!r.A?x.Q:r.N&&!r.A?x.N:(x.A||x.Q))&&(!g||!x.g||x.g===g||x.g==="e")&&(x.n===n||x.n==="i")); if(w&&w!==t.l) return w; } return null; };
  const incl=i=>T[i+1]&&/^[·⋅]$/.test(T[i+1].l);
  const isW=t=>t&&t.k==="w"&&!t.unk&&!/[·⋅]/.test((text[t.e]||"")+(text[t.s-1]||""));
  const NP={}; // position de fin -> groupe
  for(let i=0;i<T.length;i++){ const t=T[i]; if(t.k!=="w"||t.suf) continue; let d=DET[t.l]; if(!d||!isW(T[i+1])||T[i+1].suf) continue;
    let p=L(i-1); const x1=T[i+1]; if(p===","&&freeComma(i)) p="^";
    if(isCap(x1.w)&&!isUp(t.w)&&!Lex.idx.has(x1.l)) continue; if(isCap(x1.w)&&i>0&&!isCap(t.w)) continue;
    if(/^(le|la|l'|les|leur)$/.test(t.l)){ // article ou pronom ?
      const vb=has(x1,r=>r.fin||r.Y||r.Q&&!r.A||r.imp)||/^(y|en|lui|leur)$/.test(x1.l);
      if(PRON[p]||CLIT.has(p)&&p!=="en"||p==="qui"||T[i-1]&&(T[i-1].inv||T[i-1].suf)&&vb) { if(vb||p!=="en"&&!has(x1,r=>r.N)) continue; }
      if(has(x1,r=>r.Y)&&(T[i-1]&&has(T[i-1],r=>r.V)||/^(être|avoir)$/.test(x1.l))) continue; if(/^(le|la)$/.test(t.l)&&has(x1,r=>r.fin)&&T[i-1]&&has(T[i-1],r=>r.N&&!r.V)) continue;
      if(vb&&!/^(\^|\.|!|\?|et|avec|dans|sur|sous|chez|entre|contre|vers|tous|toutes|toute|tout|est|sont|;|:|par|selon|,|car|mais|donc|quand|lorsque|si|puisque|où)$/.test(p)&&!/^(de|pour|à|sans|que)$/.test(p)) { if(!has(x1,r=>r.N)) continue; if(has(x1,r=>r.fin)&&!has(T[i-1],r=>r.V&&r.fin)) continue; }
      if(vb&&/^(de|pour|à|sans|que|,|et)$/.test(p)&&has(x1,r=>r.fin||r.Y)) { if(!(p==="à"||p==="de")||!has(x1,r=>r.N)) continue; }
    }
    if(/^quel/.test(t.l)&&has(x1,r=>r.V&&/^(être|avoir|pouvoir|devoir|aller)$/.test(r.lem))) continue; if(t.l==="un"&&/^(l'|les)$/.test(p)||/^(une)$/.test(t.l)&&p==="l'"||t.l==="ce"&&/^(que|qui|qu'|sont|dont|à|n'|ne|sera|serait|fut|me|soir|faisant|disant)$/.test(x1.l)&&x1.l!=="soir") continue;
    if(d.nb&&(p==="les"||DET[p]||/^\d/.test(p)||/^(quarante|cinquante|soixante|vingt|trente|cent|mille|à|vers)$/.test(p)&&0)&&DET[p]&&DET[p].n==="s") continue;
    if(t.l==="tout"||t.l==="des"&&/^(quelque|chose)$/.test(p)) continue;
    let j=i+1, pre=[]; while(isW(T[j])&&(R(T[j]).some(r=>r.num)||DET[T[j].l]&&DET[T[j].l].nb)&&j<i+3&&isW(T[j+1])){ if(d.n==="s"){j=-1;break} j++; if(!isW(T[j]))break; }
    if(j<0||!isW(T[j])) continue; 
    let guard=0; while(guard++<3&&isW(T[j])&&isW(T[j+1])&&!T[j].el&&R(T[j]).some(r=>r.A&&PREN.has(r.lem))&&has(T[j+1],r=>r.N||r.A&&!r.Q)&&!has(T[j+1],r=>r.G||r.W)&&!has(T[j+1],r=>r.fin&&!r.trans&&0)){ if(has(T[j+1],r=>r.fin)&&has(T[j],r=>r.N)&&!/^(petit|grand|bon|beau|nouveau|gros|premier|dernier|prochain)/.test(T[j].l)) break; if(has(T[j],r=>r.N)&&has(T[j+1],r=>r.fin)&&/^(\^|\.)$/.test(p)) break; pre.push(j); j++; }
    const h=T[j]; if(!isW(h)||h.el||h.unk) continue; const hr=R(h), nr=hr.filter(r=>r.N); 
    if(!nr.length){ // verbe après un déterminant : « le tournoie »
      if(hr.length&&hr.every(r=>r.fin||r.imp)&&!pre.length&&/^(un|une|des|ce|cet|cette|mon|ma|mes|son|sa|ses|nos|vos|notre|votre|du|au|aux|le)$/.test(t.l)&&!(t.l==="le"&&!/^(que|\^|\.|pour|dans|sur|est|et)$/.test(p))&&!/^(sont|est|a|ont|fut|peut|doit)$/.test(h.l)){
        const s=suggest(h.l).filter(s=>s.w!==h.l&&s.d<1.1&&phon(s.w)===phon(h.l)&&!/[' ]/.test(s.w)&&Lex.get(s.w).some(r=>r.N&&nEq(r,d.n)&&gEq(r,d.g)))[0]; if(s) set(j,s.w,"gram","Après « "+t.w+" », il faut un nom : « "+s.w+" ».",{uns:s.d>.8,r:"det+verbe"}); }
      if(hr.some(r=>r.A||r.Q)&&!pre.length&&d.n==="p"&&!hr.some(r=>r.G||r.W||r.V&&!r.Q)&&!hr.some(r=>(r.A||r.Q)&&nEq(r,"p"))&&!d.nb&&T[j+1]&&has(T[j+1],r=>r.N)){ const w=agr(h,"","p"); if(w) set(j,w,"gram","Après « "+t.w+" », c'est le pluriel : « "+w+" ».",{uns:1,r:"det pl+adj"}); }
      continue; }
    if(hr.some(r=>r.G||r.W&&!/^(soir|matin)$/.test(h.l))&&!/^(soir|matin|point|personne|bien|frais)$/.test(h.l)) continue;
    // nombre
    const vbal=hr.some(r=>r.fin);
    if(d.n==="p"){ let bad=!nr.some(r=>nEq(r,"p"))&&!hr.some(r=>r.A&&nEq(r,"p"));
      if(bad&&!(d.nb&&/^(heure|h|min|cent|mille|pour|point)$/.test(h.l)&&0)&&!(d.nb&&/^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|minute)$/.test(h.l)&&h.l!=="minute")&&!isCap(h.w)&&!(t.l==="aux"&&0)&&!nr.every(r=>r.prop)){
        const w=Lex.find(nr[0].lem,x=>x.N&&x.n==="p"&&gEq(x,nr[0].g))||null; if(w&&w!==h.l) set(j,w,"gram","Après « "+t.w+" », c'est le pluriel : « "+w+" ».",{uns:d.nb&&vbal||vbal&&/^(les|leur)$/.test(t.l)&&!/^(\^|\.|et|avec|dans|sur|sous|chez)$/.test(p),r:"det pl+nom"}); else bad=false; }
      if(!d.nb||1) for(const q of pre){ if(!has(T[q],r=>(r.A)&&nEq(r,"p"))){ const g=nr[0].g; const w=agr(T[q],g==="e"?"":g,"p"); if(w) set(q,w,"gram","Accord au pluriel : « "+w+" ».",{r:"adj antéposé pl"}); } }
    } else if(d.n==="s"&&!nr.some(r=>nEq(r,"s"))&&!hr.some(r=>r.A&&nEq(r,"s"))&&!pre.length&&!vbal&&!isCap(h.w)){
      const g=nr[0].g, w=Lex.find(nr[0].lem,x=>x.N&&(x.n==="s")&&gEq(x,g)); 
      if(w&&!d.po||w){ const pl={le:"les",la:"les","l'":"les",ce:"ces",cet:"ces",cette:"ces",mon:"mes",ma:"mes",son:"ses",sa:"ses",ton:"tes",ta:"tes",notre:"nos",votre:"vos",leur:"leurs",un:"des",une:"des",du:"des",au:"aux"}[t.l]; const nv=T[j+1]; const plv=nv&&has(nv,r=>r.fin&&r.pers.includes("3p"));
        if(plv&&pl) set(i,pl,"gram","Le nom est au pluriel : « "+pl+" "+h.w+" ».",{uns:1,r:"det sg→pl"}); else if(t.l!=="l'") set(j,w,"gram","Après « "+t.w+" », c'est le singulier : « "+w+" ».",{uns:/^(le|la)$/.test(t.l),r:"det sg+nom pl"}); }
    }
    // genre
    const hn=R(h).filter(r=>r.N); let g=hn.length&&hn.every(r=>r.g===hn[0].g)?hn[0].g:""; if(g==="e")g="";
    const d2=DET[T[i].l];
    if(g&&d2&&d2.g&&d2.g!==g&&!(R(h).some(r=>r.Y)&&/^(le|la)$/.test(T[i].l))&&!(!pre.length&&R(h).some(r=>r.A&&gEq(r,d2.g)))&&!isCap(h.w)&&!(pre.length&&0)){
      const nxw=T[i+1].l, vw=VOY.test(nxw)||Lex.hm.has(nxw); const tl=T[i].l;
      let w=g==="f"?TOF[tl]:TOM[tl]; if(d2.po&&vw) w=null; if(tl==="cette"&&vw)w="cet"; if(w&&vw&&/^(du|au)$/.test(tl)) w=tl==="du"?"de l'":"à l'"; if(w&&vw&&/^(le|la)$/.test(tl)) w=null;
      const adjOk=pre.length&&pre.every(q=>has(T[q],r=>r.A&&gEq(r,d2.g))&&!has(T[q],r=>r.A&&gEq(r,g)));
      if(w){ const m="« "+h.w+" » est "+(g==="f"?"féminin":"masculin")+" : « "+w+" »."; const u=vbal||adjOk||hn.length>1; if(/ |'/.test(w)) { i+=splice(i,1,w,"gram",m,{uns:u,r:"genre det"})-1; continue; } else set(i,w,"gram",m,{uns:u,r:"genre det"}); }
    }
    if(!g&&d2&&d2.g&&d2===d&&pre.length&&!d2.po&&!VOY.test(T[i+1].l)&&pre.every(q=>!has(T[q],r=>r.A&&gEq(r,d2.g)))&&!d.nb){ const w=d2.g==="m"?TOF[t.l]:TOM[t.l]; if(w&&!/ /.test(w)) set(i,w,"gram","Accord avec « "+T[i+1].w+" » : « "+w+" ».",{r:"det/adj"}); }
    if(g&&!/^(gens|amour|orgue|délice)/.test(h.l)) for(const q of pre){ if(!has(T[q],r=>r.A&&gEq(r,g))){ const w=agr(T[q],g,d.n); if(w) set(q,w,"gram","Accord avec « "+h.w+" » : « "+w+" ».",{r:"adj antéposé genre"}); } }
    // adjectif juste après le nom
    let end=j; let aj=j+1; if(T[aj]&&/^(très|trop|assez|si|plus|moins|vraiment)$/.test(T[aj].l)&&isW(T[aj+1])&&!(/^(plus|moins|si|trop|assez)$/.test(T[aj].l)&&!R(T[aj+1]).every(r=>r.A)))aj++; const a=T[aj];
    if(isW(a)&&!a.suf&&(aj>j+1||a.s-h.e<2)&&!isCap(a.w)&&!a.el){ const ar=R(a);
      if(ar.length&&(aj>j+1&&T[j+1].l==="très"&&ar.every(r=>r.A||r.Q||r.N)||ar.every(r=>(r.A||r.Q)&&!r.N&&!r.G&&!r.W)||ar.some(r=>r.Q||r.A)&&ar.every(r=>r.A||r.Q||r.N||r.V&&hn.length&&d.n==="p")&&has(T[aj+1],r=>r.fin&&!r.imp||r.fin&&/^(devoir|pouvoir|être|avoir)$/.test(r.lem)))){ end=aj; const gg=g||(d.g&&!d.po?d.g:""); 
        if(!ar.some(r=>(r.A||r.Q||r.N)&&nEq(r,d.n)&&gEq(r,gg))&&h.l!=="air"&&h.l!=="fois"&&!((/^(du|des|au|aux)$/.test(t.l)||/^(de|d'|et)$/.test(p))&&has(T[i-(/^(de|d'|et)$/.test(p)?2:1)],r=>r.N))&&t.l!=="chaque"&&!(T[aj+1]&&T[aj+1].l===","&&d.n==="p")&&!/^(ci-|demi|haut|bas|fort|court|debout|soi|dit|dits|nu|passé|passés|compris|possible)/.test(a.l)&&!(T[aj+1]&&/^(et|ou)$/.test(T[aj+1].l)&&d.n==="p")){
          const w=agr(a,gg,d.n); if(w) set(aj,w,"gram","Accord avec « "+h.w+" » : « "+w+" ».",{uns:hn.length>1&&!g,r:"adj postposé"}); } } }
    NP[end]={i,h:j,end,g:g||(DET[T[i].l]&&DET[T[i].l].g&&!d.po?DET[T[i].l].g:""),n:d.n,nb:d.nb};
    T[i].np=NP[end];
  }
  /* 5. sujet – verbe – attribut */
  const conj=(t,pers)=>{ const f=R(t).filter(r=>r.fin); if(!f.length) return null; for(const r of f){ const m=r.mode[0]==="E"?"Ip":r.mode[0]; const w=Lex.find(r.lem,x=>x.fin&&x.mode.includes(m)&&x.pers.includes(pers)); if(w) return w; } return null; };
  const STRONG=new Set("est a sont ont suis as ai va vont peut sera seront était étaient avait avaient fait font doit doivent soit serait seraient aura auront sommes avons".split(" "));
  const verbAt=(k)=>{ let q=k; while(isW(T[q])&&CLIT.has(T[q].l)&&q<k+4)q++; return q; };
  const attr=(k,g,n,sub)=>{ // après être : accord de l'attribut
    let q=k+1; if(T[k+1]&&T[k+1].suf) return; while(isW(T[q])&&ADV.has(T[q].l)&&q<k+4)q++; const t=T[q]; if(!isW(t)||t.el||isCap(t.w)) return; let ar=R(t); if(t.l==="été"){ return attr(q,g,n,sub); }
    if(!ar.length||!ar.some(r=>r.A||r.Q)||ar.some(r=>r.G||r.W||r.Y)||/^(debout|bien|mal|mieux|pire|loin|près|dû|plein|haut|bas|fort|possible|vrai|dommage|question|nombre|midi|minuit|tard|tôt)$/.test(t.l)) return;
    if(ar.some(r=>r.N&&!r.A)&&!ar.some(r=>r.Q)&&!ar.some(r=>r.A&&r.g)) return;
    if(T[q+1]&&has(T[q+1],r=>r.N)&&ar.some(r=>r.A&&PREN.has(r.lem))) return;
    if(ar.some(r=>(r.A||r.Q||r.N)&&nEq(r,n||r.n)&&gEq(r,g))) return;
    const w=agr(t,g,n||(ar.find(r=>r.A||r.Q)||{}).n||"s"); if(w) set(q,w,"gram","Accord avec "+sub+" : « "+w+" ».",{r:"attribut"}); };
  for(let i=0;i<T.length;i++){ const t=T[i]; if(t.k!=="w") continue; const p=L(i-1);
    const pr=!t.suf&&PRON[t.l];
    if(pr&&!(PREP.has(p)&&/^(elle|elles)$/.test(t.l)&&!/^(que|qu'|et|comme|ou)$/.test(p))&&!(T[i-1]&&T[i-1].k==="w"&&has(T[i-1],r=>r.fin)&&/^(il|ils|elle|elles|on|je|tu)$/.test(t.l)&&!/^(si|que)$/.test(p)&&/^(dit|dis|a|est|sont|ont|peut|faut|était|fut)$/.test(p))){
      if(/^(et|ou|ni|,|que|qu'|comme)$/.test(p)&&/^elles?$/.test(t.l)&&!has(T[verbAt(i+1)],r=>r.fin)) continue;
      const k=verbAt(i+1),v=T[k]; if(!isW(v)||v.suf||v.unk||v.el) continue; if(v.inv&&0) continue; const vr=R(v), f=vr.filter(r=>r.fin); const se=T.slice(i+1,k).some(x=>/^(se|s'|me|m'|te|t')$/.test(x.l));
      if(f.length&&!f.some(r=>r.pers.includes(pr[0]))&&!isCap(v.w)){ const others=vr.some(r=>!r.V||r.Y||r.P); const m=!others||STRONG.has(v.l)||(v.s-T[k-1].e<2&&!vr.some(r=>r.G||r.W)&&!/^(et|même|seul)/.test(v.l));
        if(m){ const w=conj(v,pr[0]); if(w&&w!==v.l) set(k,w,"gram","Avec « "+t.w+" », on écrit « "+w+" ».",{uns:others&&!STRONG.has(v.l)&&!(v.l.endsWith("e")||v.l.endsWith("es")),r:"pronom-verbe"}); } }
      else if(!f.length&&vr.length&&vr.every(r=>r.N)&&!isCap(v.w)&&/^(je|j'|tu|il|ils|on)$/.test(t.l)&&v.s-T[k-1].e<2){ const s=suggest(v.l).filter(s=>s.w!==v.l&&!/[' ]/.test(s.w)&&phon(s.w)===phon(v.l)&&Lex.get(s.w).some(r=>r.fin&&r.pers.includes(pr[0])&&!r.mode.includes("Is")))[0]||null; const w=s&&s.w; if(w) set(k,w,"gram","Avec « "+t.w+" », il faut le verbe : « "+w+" ».",{r:"pronom+nom"}); }
      else if(!f.length&&vr.length&&vr.every(r=>r.Q||r.A||r.N)&&vr.some(r=>r.Q&&r.grp!=="1")&&/(i|u|is)$/.test(v.l)&&!se&&v.s-T[k-1].e<2&&/^(je|j'|il|tu|elle|on)$/.test(t.l)){ // « il fini » → finit
        const r=vr.find(r=>r.Q); const w=Lex.find(r.lem,x=>x.mode.includes("Ip")&&x.pers.includes(pr[0])); if(w&&phon(w)===phon(v.l)&&k===i+1) set(k,w,"gram","Avec « "+t.w+" », on écrit « "+w+" ».",{uns:1,r:"pronom+pp"}); }
      if(se&&pr[1]&&has(T[k],r=>isBe(r)&&r.fin)&&/^(se|s')$/.test(L(k-1))){ let q=k+1; while(isW(T[q])&&ADV.has(T[q].l)&&q<k+4)q++; const y=T[q],n2=T[q+1]; if(isW(y)&&!(n2&&(DET[n2.l]||n2.k==="n"||/^(des|que|de|d'|compte)$/.test(n2.l)))&&R(y).some(r=>r.Q&&r.trans)&&!R(y).some(r=>/^(dire|parler|plaire|rendre|permettre|demander|téléphoner|succéder|écrire|promettre|ressembler|sourire|nuire|mentir|suffire|faire|laisser|imaginer|poser|offrir|donner)$/.test(r.lem))) attr(k,pr[1],pr[0][1],"« "+t.w+" »"); }
      if(has(T[k],r=>isBe(r)&&r.fin)&&!se&&pr[0][0]==="3") { if(t.l==="on") {} else attr(k,pr[1],pr[0][1],"« "+t.w+" »"); }
      else if(has(T[k],r=>isHave(r)&&r.fin)&&T[k+1]&&T[k+1].l==="été"&&!se&&pr[1]) attr(k+1,pr[1],pr[0][1],"« "+t.w+" »");
      else if(has(T[k],r=>r.fin&&/^(devoir|pouvoir|aller)$/.test(r.lem))&&T[k+1]&&T[k+1].l==="être"&&pr[1]) attr(k+1,pr[1],pr[0][1],"« "+t.w+" »");
    }
    if(t.l==="nous"&&!t.suf&&/^(\^|\.|,|!|que|si|quand|et|mais|car|où|;|\?|:)$/.test(p)){ const k=verbAt(i+1),v=T[k]; if(isW(v)&&!v.suf&&has(v,r=>isBe(r)&&r.pers.includes("1p"))&&k===i+1) attr(k,"","p","« nous »");
      else if(isW(v)&&k===i+1&&!isCap(v.w)&&R(v).length&&R(v).every(r=>r.fin||r.imp)&&!R(v).some(r=>r.pers.includes("1p"))&&R(v).some(r=>r.pers.includes("3p"))&&!R(v).some(r=>r.pers.includes("3s"))){ const w=conj(v,"1p"); if(w) set(k,w,"gram","Avec « nous », on écrit « "+w+" ».",{uns:1,r:"nous-verbe"}); } }
    if(t.l==="vous"&&!t.suf&&/^(\^|\.|!|que|qu'|si|quand|et|mais|où|;|\?|:|\()$/.test(p)){ const v=T[i+1]; if(isW(v)&&!v.suf&&!isCap(v.w)&&R(v).length&&R(v).every(r=>r.fin||r.imp)&&!R(v).some(r=>r.pers.includes("2p"))){ const only3=R(v).some(r=>r.pers.includes("3s")||r.pers.includes("3p")); if(!only3||/^(\^|\.|si)$/.test(p)){ const w=conj(v,"2p"); if(w) set(i+1,w,"gram","Avec « vous », on écrit « "+w+" ».",{uns:only3,r:"vous-verbe"}); } } }
    if(/^(que|qu')$/.test(t.l)&&(/^(faut|faudrait|faudra|afin|pour|avant|veux|veut|voudrais|souhaite|souhaitons|sorte)$/.test(p)||p==="bien"&&/^(\^|,|\.)$/.test(L(i-2)))){ const s=T[i+1],pp=s&&(PRON[s.l]||(s.l==="nous"?["1p"]:s.l==="vous"?["2p"]:null)); if(pp){ const k=verbAt(i+2),v=T[k]; if(isW(v)&&!v.suf){ const f=R(v).filter(r=>r.fin); if(f.length&&f.every(r=>r.mode.every(m=>m==="Ip"||m==="Is"||m==="E"))){ const w=Lex.find(f[0].lem,x=>x.mode.includes("Sp")&&x.pers.includes(pp[0])); if(w&&w!==v.l) set(k,w,"gram","Après « "+T[i-1].w+" que », on met le subjonctif : « "+w+" ».",{r:"subjonctif"}); } } } }
    if(t.l==="monde"&&p==="le"&&L(i-2)==="tout"){ const k=verbAt(i+1),v=T[k]; if(isW(v)&&has(v,r=>r.fin&&r.pers.includes("3p"))&&!has(v,r=>r.pers.includes("3s"))&&!has(v,r=>!r.V)){ const w=conj(v,"3s"); if(w) set(k,w,"gram","« Tout le monde » est au singulier : « "+w+" ».",{r:"tout le monde"}); } }
    const g=t.np; let p0=p; if(/^(tout|tous|toute|toutes)$/.test(p)) p0=L(i-2); if(p0===","&&freeComma(i)) p0="^";
    if(g&&g.i===i&&/^(\^|\.|!|\?|;|:|que|qu'|quand|si|lorsque|car|puisque|mais|où|,|«|-|–|donc|dont)$/.test(p0)&&!/^(au|aux|du)$/.test(t.l)&&!(/^(dont|où|que|qu')$/.test(p0)&&0)){
      if(/^[\^.!?]$/.test(p0)&&g.n==="s"&&T[g.end+1]&&T[g.end+1].l==="et"){ const g2=T[g.end+2]&&(T[g.end+2].np||(R(T[g.end+2]).some(r=>r.prop)&&isCap(T[g.end+2].w)?{end:g.end+2}:null)); if(g2){ const k=verbAt(g2.end+1),v=T[k]; if(isW(v)&&!v.suf&&!v.inv){ const vr=R(v),f=vr.filter(r=>r.fin); if(f.length&&f.some(r=>r.pers.includes("3s"))&&!f.some(r=>r.pers.includes("3p"))&&(STRONG.has(v.l)||vr.every(r=>r.V&&!r.Y&&!r.Q))){ const w=conj(v,"3p"); if(w) set(k,w,"gram","Il y a deux sujets : « "+w+" ».",{uns:1,r:"deux sujets"}); } } } }
      let e=g.end, n=g.n, cx=0; const hd=T[g.h].l;
      const dc=T[e+1]; if(isW(dc)&&/^(de|du|des|d')$/.test(dc.l)){ if(dc.np){ e=dc.np.end; cx=1; } else if(isW(T[e+2])&&has(T[e+2],r=>r.N||r.prop)){ e=e+2; cx=1; if(isW(T[e+1])&&R(T[e+1]).length&&R(T[e+1]).every(r=>r.A&&!r.N)) e++; } else continue; }
      const k=verbAt(e+1),v=T[k]; if(!isW(v)||v.suf||v.inv||isCap(v.w)) continue; const vr=R(v),f=vr.filter(r=>r.fin); if(!f.length) continue; const amb=vr.some(r=>!r.V||r.Y||r.Q)&&!STRONG.has(v.l)&&!(T[k-1]&&/^(s'|se|ne|n')$/.test(T[k-1].l)); if(amb&&(L(k-1)==="en"||!(g.n==="p"&&!cx&&/^[\^.!?]$/.test(p0)&&g.end===g.h&&!g.nb&&vr.every(r=>r.V&&!r.Y&&!r.Q||(r.N||r.A)&&r.n==="s")&&f.some(r=>r.pers.includes("3s"))&&!vr.some(r=>r.A)))) continue;
      const pl=n==="p"; if(cx&&COLL.has(Lex.get(hd).filter(r=>r.N).map(r=>r.lem)[0])||cx&&COLL.has(hd)) continue; if(!pl&&/^(,|et|:|dont|que|qu'|où)$/.test(p0)) continue; if(pl&&/^(,|et|où|que|qu'|dont)$/.test(p0)&&(cx||g.nb)) continue;
      if(/^(jour|jours|nuit|soir|matin|semaine|semaines|mois|an|ans|année|années|fois|heure|heures|minutes|moment|kilomètres|mètres|euros|francs|temps|lendemain|veille)$/.test(hd)) continue;
      const want=pl?"3p":"3s"; let sub="« "+T[g.h].w+" »";
      if(!f.some(r=>r.pers.includes(want))){ const w=conj(v,want); if(w&&w!==v.l){ set(k,w,"gram","Le sujet est "+sub+(pl?" (pluriel)":" (singulier)")+" : « "+w+" ».",{uns:amb||cx&&!pl||/^(,|que|qu')$/.test(p0),r:"sujet-verbe "+(cx?"cx ":"")+want}); } }
      if(has(T[k],r=>r.fin&&/^(devoir|pouvoir|aller|sembler|falloir)$/.test(r.lem))&&T[k+1]){ let q=k+1; if(ADV.has(T[q].l))q++; if(T[q]&&T[q].l==="être"&&T[q].k==="w") attr(q,g.g,n,sub); }
      if(has(T[k],r=>isBe(r)&&r.fin)&&!T.slice(e+1,k).some(x=>/^(se|s'|me|te|m'|t')$/.test(x.l))&&!/^(,|où|que|qu'|dont)$/.test(p0)) attr(k,g.g,n,sub);
      else if(has(T[k],r=>isHave(r)&&r.fin)){ let q=k+1; while(isW(T[q])&&ADV.has(T[q].l)&&q<k+3)q++; if(T[q]&&T[q].l==="été") attr(q,g.g,n,sub); }
    }
    if(t.k==="w"&&isCap(t.w)&&R(t).some(r=>r.prop)&&/^[\^.!?]$/.test(p)&&RR(i+1)==="et"&&T[i+2]&&isCap(T[i+2].w)&&(R(T[i+2]).some(r=>r.prop)||!R(T[i+2]).length)){ const k=verbAt(i+3),v=T[k]; if(isW(v)&&!v.suf&&has(v,r=>r.fin)){ if(!has(v,r=>r.pers.includes("3p"))&&(STRONG.has(v.l)||R(v).every(r=>r.V&&!r.Q))){ const w=conj(v,"3p"); if(w) set(k,w,"gram","Il y a deux sujets : « "+w+" ».",{r:"deux noms"}); } if(has(T[k],r=>isBe(r)&&r.pers.includes("3p"))&&k===i+3) attr(k,"","p","« "+t.w+" et "+T[i+2].w+" »"); } }
    if(/^(de|d')$/.test(t.l)&&isW(T[i+1])&&isW(T[i+2])&&R(T[i+1]).some(r=>r.A&&PREN.has(r.lem))&&R(T[i+2]).some(r=>r.N&&r.n==="p")&&!R(T[i+2]).some(r=>r.n==="s"||r.n==="i")&&!R(T[i+1]).some(r=>r.n==="p"||r.n==="i"||r.G||r.W)){ const q=R(T[i+2]).find(r=>r.N); const w=agr(T[i+1],q.g==="e"?"":q.g,"p"); if(w) set(i+1,w,"gram","Accord avec « "+T[i+2].w+" » : « "+w+" ».",{r:"de adj pl"}); }
    if(t.l==="c'"&&T[i+1]&&T[i+1].l==="est"&&isW(T[i+2])&&!T[i+2].el){ const a=T[i+2],ar=R(a); if(ar.length&&ar.every(r=>r.A||r.Q)&&ar.every(r=>r.n==="p")&&!(T[i+3]&&has(T[i+3],r=>r.N))){ const w=agr(a,"m","s"); if(w) set(i+2,w,"gram","Après « c'est », on écrit « "+w+" ».",{r:"c'est+adj"}); } }
    if(t.l==="qui"&&T[i-1]&&NP[i-1]&&NP[i-1].n==="p"&&!NP[i-1].nb&&!/^(un|une|de|des|d'|parmi|aucun|chacun)$/.test(L(NP[i-1].i-1))&&T[NP[i-1].i].l!=="des"&&T[NP[i-1].i].l!=="aux"){ const k=verbAt(i+1),v=T[k]; if(isW(v)&&!v.suf&&L(NP[i-1].i-2)!=="un"){ const vr=R(v),f=vr.filter(r=>r.fin); if(f.length&&(vr.every(r=>r.V&&!r.Y&&!r.Q)||STRONG.has(v.l))&&!f.some(r=>r.pers.includes("3p"))&&f.some(r=>r.pers.includes("3s"))&&!/^(de|du|d'|des)$/.test(L(NP[i-1].i-1))){ const w=conj(v,"3p"); if(w) set(k,w,"gram","Le sujet est « "+T[NP[i-1].h].w+" » (pluriel) : « "+w+" ».",{uns:1,r:"qui-verbe"}); } } }
    if(/^(sont|étaient|seront|seraient|furent|soient)$/.test(t.l)&&!t.inv&&!/^(ce|s'|se)$/.test(p)){ let q=i+1; while(isW(T[q])&&ADV.has(T[q].l)&&q<i+4)q++; const v=T[q]; if(isW(v)&&!v.el&&!v.suf&&!isCap(v.w)&&!(T[q+1]&&T[q+1].suf)){ const vr=R(v); if(vr.length&&vr.every(r=>(r.A||r.Q||r.N&&(!T[q+1]||T[q+1].k!=="w"))&&r.n==="s"||r.V&&!r.Q&&(r.mode.includes("Is")||r.trans&&vr.some(z=>z.A&&!z.Q)))&&vr.some(r=>r.A||r.Q)&&!(T[q+1]&&has(T[q+1],r=>r.N&&!r.G))){ let gn=vr.find(r=>r.A||r.Q).g; for(let z=i-1;z>=0&&z>i-9;z--) if(NP[z]&&T[NP[z].i].np===NP[z]&&NP[z].n==="p"){ gn=NP[z].g||gn; break; } const w=agr(v,gn==="e"?"":gn,"p"); if(w) set(q,w,"gram","Après « "+t.w+" », c'est le pluriel : « "+w+" ».",{r:"sont+adj"}); } } }
    if(t.l==="moi"&&p==="et"&&L(i-2)!=="^"){ const v=T[i+1]; if(isW(v)&&!v.suf&&has(v,r=>r.fin&&r.pers.includes("3p"))&&(STRONG.has(v.l)||R(v).every(r=>r.V&&!r.Q))){ const w=conj(v,"1p"); if(w){ set(i+1,w,"gram","« … et moi » = nous : « "+w+" ».",{r:"et moi"}); } } if(isW(T[i+1])&&has(T[i+1],r=>isBe(r)&&r.pers.includes("1p"))) attr(i+1,"","p","« … et moi »"); }
    if(/^(que|qu')$/.test(t.l)&&T[i-1]&&NP[i-1]&&(NP[i-1].n==="p"||NP[i-1].g==="f")&&T[NP[i-1].h].l!=="fois"&&T[i+1]&&(PRON[T[i+1].l]||/^(nous|vous)$/.test(T[i+1].l))){ const a=T[i+2],q=i+3+(ADV.has(RR(i+3))?1:0),v=T[q],n2=T[q+1]; if(isW(a)&&has(a,isHave)&&isW(v)&&R(v).some(r=>r.Q&&r.trans)&&R(v).every(r=>r.Q||r.A||r.N)&&!/^(fait|dû|pu|voulu|laissé|cru|su)$/.test(v.l)&&!(n2&&(/^(de|d'|à|que|qu')$/.test(n2.l)||has(n2,r=>r.Y||r.D)))){ const o=NP[i-1]; if(!R(v).some(r=>r.Q&&nEq(r,o.n)&&gEq(r,o.g))){ const w=agr(v,o.g,o.n); if(w) set(q,w,"gram","Le participe s'accorde avec « "+T[o.h].w+" », placé avant : « "+w+" ».",{uns:1,r:"COD avant"}); } } }
    /* participe après avoir / être */
    const hv=has(t,isHave)&&!t.unk&&!(t.l==="a"&&/^(l'|d'|un)$/.test(p)&&0), be=has(t,r=>isBe(r)&&r.fin)&&t.l!=="est"||t.l==="est"&&p!=="l'";
    if((hv||be)&&!t.inv&&!(T[i+1]&&T[i+1].suf)){ let q=i+1; while(isW(T[q])&&(ADV.has(T[q].l)||/^(pas|jamais|rien|tous|toutes|beaucoup|mal|mieux)$/.test(T[q].l)||/ment$/.test(T[q].l))&&q<i+4)q++; const v=T[q]; if(!isW(v)||v.el||isCap(v.w)||v.suf) continue; const vr=R(v);
      if(vr.length&&vr.every(r=>r.fin||r.imp||r.Y)&&!(vr.some(r=>r.Y))&&!/^(peut|est|a|ont|sont|dit|fut|soit|faut|veut)$/.test(v.l)){ const f=vr.find(r=>r.fin); if(f){ const w=Lex.find(f.lem,x=>x.Q&&(x.g!=="f")&&x.n!=="p"); if(w&&(phon(w)===phon(v.l)||f.grp==="1"&&/e$/.test(v.l)&&hv||fold(w)===fold(v.l))&&(hv||f.etre||0)&&!(be&&q>i+1&&0)) set(q,w,"gram","Après « "+t.w+" », il faut le participe passé : « "+w+" ».",{r:"aux+pp"}); } }
      else if(hv&&vr.length&&(vr.some(r=>r.Q&&r.trans)||vr.every(r=>r.Q))&&!vr.some(r=>r.G||r.V&&!r.Q&&!(r.mode.length===1&&r.mode[0]==="Is"))&&(vr.every(r=>r.Q||r.A)||PRON[p]||/^(nous|vous)$/.test(p))&&vr.filter(r=>r.Q||r.A).every(r=>r.n==="p"||r.g==="f")&&!/^(eu|été)$/.test(v.l)){ let ok=1; for(let z=/^(n'|ne)$/.test(p)&&/^(nous|vous)$/.test(L(i-2))&&!/^(les|que|qu')$/.test(L(i-3))?i-3:/^(nous|vous)$/.test(p)&&!/^(les|que|qu'|nous|vous)$/.test(L(i-2))?i-2:i-1;z>=0&&z>i-14;z--){ const x=T[z]; if(x.k==="p"&&/[.;:!?]/.test(x.l)||x.k==="nl") break; if(/^(que|qu'|les|l'|la|nous|vous|me|m'|te|t'|se|s'|en|quel|quels|quelle|quelles|combien|lesquels|lesquelles|laquelle)$/.test(x.l)&&!(x.np)){ok=0;break} } if(p==="l'"||p==="les")ok=0;
        const nx=T[q+1]; if(ok&&!(nx&&has(nx,r=>r.N&&!r.V)&&0)){ const w=agr(v,"m","s"); if(w) set(q,w,"gram","Avec « avoir », pas d'accord ici : « "+w+" ».",{r:"avoir+pp accordé"}); } }
    }
  }
  }
  /* 6. majuscules, jours et mois */
  for(let i=0;i<T.length;i++){ const t=T[i]; if(t.k!=="w"||t.suf) continue; const p=L(i-1), a=T[i-1];
    if(/^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche|Janvier|Février|Mars|Avril|Mai|Juin|Juillet|Août|Septembre|Octobre|Novembre|Décembre)$/.test(t.w)&&a&&(a.k==="n"&&/^\d|^1er/.test(a.l)||/^(le|ce|du|au|de|prochain|et|chaque|les|avant|après|jusqu'à|à|en|dès|pour)$/.test(a.l)&&!isCap(a.w)||/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)$/.test(a.l))) { if(!(t.w==="Mars"&&!/^\d/.test(p))) set(i,t.l,"typo","Les jours et les mois s'écrivent sans majuscule.",{raw:1,r:"jour/mois"}); }
    else if(!isCap(t.w)&&(p==="^"&&(i===0||T[i-1].w==="\n")||/^[.!?]$/.test(p)&&a.k==="p"&&text.slice(a.e,t.s).length>0)){
      if(i>1&&/^[.]$/.test(p)&&T[i-2].k==="w"&&/^(etc|m|mm|mme|p|cf|ex|env|av|bd|st|dr|n|no|tél|max|min|vol|art)$/.test(T[i-2].l)) continue; if(p==="^"&&i>0){ let z=i-1; while(z>=0&&T[z].k==="nl")z--; if(z>=0&&/^[,;]$/.test(T[z].l)&&0) continue; if(z>=0&&T[z].k==="w"&&T[i-1].e-T[i-1].s<2) continue; if(z>=0&&T[z].l===","&&!(T[z].e))continue; }
      if(/^[!?]$/.test(p)){ let z=i-2,nw=0; while(z>=0&&T[z].k!=="nl"&&!/^[.!?]$/.test(T[z].l)){if(T[z].k==="w")nw++;z--;} if(nw<4) continue; }
      if(p==="^"&&i===0&&text.trim().split(/\s+/).length<3) continue; if(/^(iPhone|iPad|eBay)/.test(t.w)) continue;
      const w=t.l==="a"&&/^(bientôt|demain|la|partir|samedi|jeudi)$/.test(RR(i+1))?"À":capit(t.w); set(i,w,"typo","Une phrase commence par une majuscule.",{raw:1,r:"majuscule"}); }
  }
  /* --- sortie --- */
  const out=[]; const mk=(s,e,rep,kind,msg,x)=>out.push(Object.assign({start:s,end:e,orig:text.slice(s,e),rep,kind,msg,sure:!(x&&x.uns)},x&&x.alts?{alts:x.alts}:{},x&&x.rule?{rule:x.rule}:{}));
  for(let i=0;i<T.length;i++){ const t=T[i]; if(t.k!=="w") continue; let rep=t.w,z=i,uns=t.uns,msg=(t.msg||[]).slice(),kind=t.kind,rule=t.rule; while(T[z+1]&&T[z+1].glue){ z++; rep+=T[z].pre+T[z].w; (T[z].msg||[]).forEach(m=>{if(!msg.includes(m))msg.push(m)}); if(T[z].kind==="gram"&&T[z].msg.length>1)kind="gram"; if(T[z].uns)uns=1; }
    const o=text.slice(t.s,t.e); if(t.unk&&rep===o){ out.push({start:t.s,end:t.e,orig:o,rep:null,kind:"orth",msg:"Mot inconnu. À vérifier, ou à ajouter à mon dictionnaire.",sure:false}); }
    else if(rep.replace(/'/g,"’")!==o.replace(/'/g,"’")){ if(o.includes("’")||text.includes("’")&&!text.includes("'")) rep=rep.replace(/'/g,"’"); mk(t.s,t.e,rep,kind||"orth",msg[msg.length-1]||"",{uns,alts:t.alts&&t.alts.length>1&&msg.length<2?t.alts.map(a=>text.includes("’")&&!text.includes("'")?a.replace(/'/g,"’"):a):null,rule}); }
    i=z; }
  typo(text,(s,e,r,m)=>{ if(text.slice(s,e)!==r&&!out.some(o=>s<o.end&&e>o.start)) mk(s,e,r,"typo",m,{rule:opt.rule?"typo: "+m.slice(0,30):null}); },T);
  out.sort((a,b)=>a.start-b.start||a.end-b.end); const res=[]; let last=0; for(const o of out){ if(o.start>=last){res.push(o);last=Math.max(o.end,o.start+(o.end===o.start?0:0));} }
  return res;
}
function homoOK(a,b,L,R,t,p){
  const l1=L(1),r1=R(1);
  if(isCap(t.w)&&!/^(\^|[.!?…«:"“(–—-])$/.test(l1)) return false; // « Est » joueur de bridge
  if(isUp(t.w)&&t.w.length>1) return false;
  if(b==="se"&&l1==="pour"&&r1==="faire"||a==="ceux"||b==="à"&&(l1==="qui"||/^(accès|besoin|lieu|envie|droit|certains|certaines|raison|tort|peur|des|un|une|plusieurs)$/.test(r1)&&!/^(raison|un|une|des|certains|certaines|plusieurs)$/.test(l1)&&/^(accès|besoin|lieu|envie|raison|tort|peur|certaines|certains)$/.test(r1))) return false;
  if(b==="à"&&/^(le|les)$/.test(r1)||a==="là"&&l1==="de") return false;
  if(a==="a"&&b==="as"||a==="as"&&b==="a") return l1==="tu"||PRON[l1]&&1||false;
  if(a==="est"&&b==="es"||a==="es"&&b==="est"||a==="et"&&b==="es") return l1==="tu"||a==="es"&&!!PRON[l1];
  if((a==="ces"&&b==="ses")||(a==="ses"&&b==="ces")||(a==="on"&&b==="ont"&&0)) return false; // question de sens
  if(/^(toute|tout|tous|toutes)$/.test(a)) return p>.985&&/^(l'|la|le|les|cette|ces|mes|ses|nos|vos|ce|mon|ma|leurs|cas)$/.test(r1);
  if(a==="m'est"||b==="m'est"||b==="met"||b==="mets") return p>.99;
  if(a==="voir"||a==="voire") return p>.99;
  if(b==="sent"||a==="sent"||a==="c'en") return p>.995;
  if(b==="son"&&a==="sont") return Lex.get(r1).some(r=>(r.N||r.A)&&nEq(r,"s"))&&!Lex.get(r1).every(r=>r.Q||r.A);
  if(b==="mes"&&a==="mais"||a==="là"||a==="ses"||a==="ceux"||b==="qu'en"||a==="dû") return p>.99;
  if(a==="nôtre"||a==="vôtre") return !/^(le|la|les)$/.test(l1);
  if(a==="être"&&b==="êtes") return /^(vous|n'|ne)$/.test(l1);
  if(a==="ou"||a==="où") return p>.975; if(a==="et"||a==="est") return p>.965;
  if(a==="l'as"||b==="l'as"||b==="t'a"&&0) return /^(tu)$/.test(l1);
  if(a==="quel"||a==="quelle"||a==="quels"||a==="quelles") return p>.98;
  return true;
}
const HM={"à":"« à » : on ne peut pas dire « avait ».","a":"« a » : verbe avoir (on peut dire « avait »).","as":"Avec « tu », on écrit « as ».","et":"« et » relie deux choses (= et puis).","est":"« est » : verbe être (on peut dire « était »).","es":"Avec « tu », on écrit « es ».","ou":"« ou » : on peut dire « ou bien ».","où":"« où » : le lieu ou le moment.","on":"« on » : on peut dire « il ».","ont":"« ont » : verbe avoir (on peut dire « avaient »).","son":"« son » : le sien.","sont":"« sont » : verbe être (on peut dire « étaient »).","ça":"« ça » : on peut dire « cela ».","sa":"« sa » : la sienne.","la":"« la » : on ne parle pas d'un lieu.","là":"« là » : le lieu ou le moment.","leur":"« leur » ne prend pas de s ici.","leurs":"« leurs » : au pluriel.","peut":"« peut » : verbe pouvoir.","peu":"« peu » : pas beaucoup.","peux":"Avec « je » ou « tu » : « peux ».","mais":"« mais » : on peut dire « cependant ».","mes":"« mes » : les miens.","sûr":"« sûr » : certain.","sur":"« sur » : par-dessus, à propos de.","dû":"« dû » : participe de devoir.","du":"« du » : de le.","quant":"« quant à » : en ce qui concerne.","quand":"« quand » : lorsque.","ce":"« ce » : on montre quelque chose.","se":"« se » accompagne un verbe.","êtes":"Avec « vous », on écrit « êtes ».","être":"Ici, c'est l'infinitif « être »."};
const homoMsg=(a,b)=>HM[b]||"D'après la phrase, il faut « "+b+" ».";

/* ---------- Style : simples conseils ---------- */
const STYLE_SRC=`voire même>voire|puis ensuite>puis|comme par exemple>par exemple|car en effet>car|afin de pouvoir>afin de|prévoir à l'avance>prévoir|prévenir à l'avance>prévenir|réserver à l'avance>réserver|monter en haut>monter|descendre en bas>descendre|au final>finalement|un petit peu>un peu|ça serait>ce serait|ça sera>ce sera|c'est pas>ce n'est pas|c'était pas>ce n'était pas|j'ai pas>je n'ai pas|y a pas>il n'y a pas|il y a pas>il n'y a pas|y a plus>il n'y a plus|il y a que>il n'y a que|il y avait que>il n'y avait que|faut pas>il ne faut pas|est-ce que vous pouvez>pouvez-vous|est-ce que tu peux>peux-tu|est-ce que vous pourriez>pourriez-vous|au niveau de>pour|dans le but de>pour|en vue de>pour|dans la mesure où>puisque|à l'heure actuelle>actuellement|au jour d'aujourd'hui>aujourd'hui|je vous informe que>je vous informe que|s'avérer vrai>se vérifier|tri sélectif>tri|optimiser au maximum>optimiser|collaborer ensemble>collaborer|se réunir ensemble>se réunir|répéter à nouveau>répéter|refaire à nouveau>refaire|reporter à plus tard>reporter|petite maisonnette>maisonnette|solidaires les uns des autres>solidaires|faire en sorte que>veiller à ce que|suite à>à la suite de`;
const STYLE=STYLE_SRC.split("|").map(x=>x.split(">")).filter(x=>x[0]!==x[1]).map(([a,b])=>({a,b,re:new RegExp("(^|[^\\p{L}'’-])("+a.replace(/'/g,"['’]").replace(/ /g,"[ \u00A0]")+")(?![\\p{L}-])","giu")}));
function style(text,cor){
  const out=[]; const add=(s,e,rep,msg)=>{ if(!cor.some(o=>s<o.end&&e>o.start)&&!out.some(o=>s<o.end&&e>o.start)) out.push({start:s,end:e,orig:text.slice(s,e),rep:rep===null?null:(text.includes("’")&&!text.includes("'")?rep.replace(/'/g,"’"):rep),kind:"styl",msg,sure:false}); };
  for(const x of STYLE){ x.re.lastIndex=0; let m; while((m=x.re.exec(text))){ const s=m.index+m[1].length; if(/^(il )?y a (pas|plus|que)|^faut pas|^y a/.test(x.a)&&/(n'|n’|ne |il |qu'il |t-)$/i.test(text.slice(Math.max(0,s-3),s))) continue; if(x.a==="suite à"&&/la $|de $/.test(text.slice(Math.max(0,s-3),s))) continue; add(s,s+m[2].length,keepCase(m[2],x.b),"Conseil de style : « "+x.b+" » est plus léger ou plus soigné."); } }
  let m; const neg=/(^|[^\p{L}'’-])((je|tu|il|elle|on|nous|vous|ils|elles) (\p{L}+) pas)(?![\p{L}-])/giu; while((m=neg.exec(text))){ if(/^(ne|n)$/i.test(m[4])||!Lex.get(m[4]).some(r=>r.fin)) continue; const s=m.index+m[1].length; const v=VOY.test(m[4]); add(s,s+m[2].length,m[3]+(v?" n'":" ne ")+m[4]+" pas","À l'écrit, on n'oublie pas « ne »."); }
  const ph=/[^.!?…\n]+/g; while((m=ph.exec(text))){ const n=(m[0].match(/[\p{L}\d]+/gu)||[]).length; if(n>45){ const w=m[0].match(/^\s*\S+/)[0]; const s=m.index+(w.length-w.trim().length); add(s,s+w.trim().length,null,"Phrase très longue ("+n+" mots). Mieux vaut la couper en deux."); } }
  return out;
}
/* ---------- Mise en page ---------- */
const SALUT=/^((?:re)?bonjour|bonsoir|salut|coucou|chers?|chères?|madame|monsieur|mesdames|messieurs|mes chers|mes chères)\b/i;
const FIN=/^(bien |très |sincèrement|sincères |avec mes |meilleures |mes |bien à |à bientôt|à très bientôt|bonne (journée|soirée|semaine|fin)|bon week-end|amitiés|bises|bisous|cordialement|amicalement|cordiales|respectueusement|bridgement|salutations|veuillez agréer|je vous prie d['’]agréer|à (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain))/i;
const FINM=/(cordialement|amicalement|sincèrement|salutations|à vous|à toi|bientôt|journée|soirée|semaine|week-end|amitiés|bises|bisous|agréer|respectueusement|bridgement|demain|di)/i;
function blocs(text){
  const lines=text.replace(/\r/g,"").split("\n").map(l=>l.trim()); const B=[]; let cur=[];
  const flush=()=>{ if(cur.length){B.push({t:"p",x:cur.join(" ")});cur=[];} };
  lines.forEach(l=>{ if(!l){flush();return} const li=l.match(/^(?:[-•*–—]|\d+[.)])\s+(.*)/); if(li){flush();const k=B[B.length-1];const num=/^\d/.test(l);if(k&&k.t==="l"&&k.num===num)k.x.push(li[1]);else B.push({t:"l",num,x:[li[1]]});return} cur.push(l); if(l.length<60||/[.!?:…]$/.test(l)) flush(); }); flush();
  // formule d'appel collée au texte : « Bonjour à tous, je vous… »
  let out=[]; B.forEach((b,i)=>{ if(b.t==="p"){ const m=i<2&&SALUT.test(b.x)&&b.x.match(/^([^,.!?]{3,45}(?:, (?:monsieur|chers? \p{L}+|chères? \p{L}+))?[,!])\s+(\S.*)$/iu); if(m&&!out.some(z=>z.t==="s")){ out.push({t:"s",x:m[1].replace(/\s*!$/,",")},{t:"p",x:capit(m[2])}); return; } if(!out.some(z=>z.t==="s")&&i<2&&SALUT.test(b.x)&&b.x.length<60&&!/\.$/.test(b.x)){ out.push({t:"s",x:/[,!]$/.test(b.x)?b.x:b.x+","}); return; } } out.push(b); });
  // formule de fin et signature
  let last=out.length-1; if(last>0&&out[last].t==="p"){ const m=out[last].x.match(/^(.*[.!?…])\s+([^.!?]{4,60}),\s*(\p{Lu}[\p{L}' -]{1,30}?)[.]?$/u); if(m&&FIN.test(m[2])&&FINM.test(m[2])){ out[last].x=m[1]; out.push({t:"f",x:m[2]+","},{t:"n",x:m[3]}); } else { const m2=out[last].x.match(/^(.*[.!?…])\s+([^.!?]{4,60})[,.!]?$/u); if(m2&&FIN.test(m2[2])&&FINM.test(m2[2])&&m2[2].split(" ").length<7){ out[last].x=m2[1]; out.push({t:"f",x:m2[2]+"."}); } } }
  for(let i=Math.max(1,out.length-4);i<out.length;i++) if(out[i].t==="p"&&out[i].x.length<70&&FIN.test(out[i].x)&&FINM.test(out[i].x)&&!/^(mes|bien|très) .*(vous|je) /i.test(out[i].x)){ const m=out[i].x.match(/^([^,]+),\s*(\p{Lu}[\p{L} '-]{1,30})$/u); out[i].t="f"; if(m){ out[i].x=m[1]+","; out.splice(i+1,0,{t:"n",x:m[2]}); } for(let j=i+1;j<out.length;j++) if(out[j].t==="p"&&out[j].x.length<60) out[j].t="n"; break; }
  if(out.length>1&&out[out.length-1].t==="p"&&/^\p{Lu}[\p{L}'-]+( \p{Lu}[\p{L}'-]+)?$/u.test(out[out.length-1].x)) out[out.length-1].t="n";
  // titre
  if(out.length>1&&out[0].t==="p"&&out[0].x.length<70&&!/[.,;:]$/.test(out[0].x)) out[0].t="h";
  // longs paragraphes
  const res=[]; for(const b of out){ if(b.t==="p"&&b.x.length>420){ const s=b.x.match(/[^.!?…]+(?:[.!?…]+(?=\s|$)|[.!?…](?=\S)[^.!?…]*)*[.!?…]*\s*/g)||[b.x]; let c="",n=0; for(const q of s){ c+=q;n++; if(n>=2&&c.length>200){res.push({t:"p",x:c.trim()});c="";n=0} } if(c.trim()) { if(c.length<80&&res.length&&res[res.length-1].t==="p")res[res.length-1].x+=" "+c.trim(); else res.push({t:"p",x:c.trim()}); } } else res.push(b); }
  return res;
}

/* ---------- Typographie ---------- */
function typo(text,add){
  const NB="\u00A0"; const scan=(re,fn)=>{let m;re.lastIndex=0;while((m=re.exec(text)))fn(m)}; const skip=[]; scan(/(?:https?:\/\/|www\.)\S+|\S+@\S+/g,m=>skip.push([m.index,m.index+m[0].length]));
  const ok=i=>!skip.some(s=>i>=s[0]&&i<s[1]);
  scan(/(\S)([ \u00A0]{2,})(?=[\p{L}\d«("])/gu,m=>add(m.index+m[1].length,m.index+m[0].length," ","Il y a des espaces en trop."));
  scan(/[ \u00A0]+(,|\.(?![.\d]))/g,m=>add(m.index,m.index+m[0].length,m[1],"Pas d'espace avant « "+m[1]+" »."));
  scan(/,(?=\p{L})/gu,m=>{if(ok(m.index))add(m.index,m.index+1,", ","Il faut une espace après la virgule.")});
  scan(/([\p{Ll}\d])\.(?=\p{Lu}\p{Ll})/gu,m=>{if(ok(m.index+1))add(m.index+1,m.index+2,". ","Il faut une espace après le point.")});
  scan(/([\p{L}\d)»%€])([!?;]+)/gu,m=>{if(ok(m.index+1)&&!(m[2][0]===";"&&/[;:]-?[)(DP]/.test(text.slice(m.index+1,m.index+4))))add(m.index+1,m.index+1+m[2].length,NB+m[2],"En français, on met une espace avant « "+m[2]+" ».")});
  scan(/(\p{L}|\))(:)(?=\s|$)/gu,m=>{if(ok(m.index+1))add(m.index+1,m.index+2,NB+":","En français, on met une espace avant les deux-points.")});
  scan(/([!?;])(?=\p{L})/gu,m=>{if(ok(m.index))add(m.index,m.index+1,m[1]+" ","Il faut une espace après « "+m[1]+" ».")});
  scan(/\((\s+)/g,m=>add(m.index,m.index+m[0].length,"(","Pas d'espace après la parenthèse ouvrante."));
  scan(/([\p{L}\d.])[ ]+\)/gu,m=>add(m.index+m[1].length,m.index+m[0].length,")","Pas d'espace avant la parenthèse fermante."));
}
if(typeof module!=="undefined"&&module.exports&&typeof window==="undefined") Object.assign(module.exports,{analyse,initExpr,suggest,phon});
