import re,os,shutil,gzip,sys,subprocess
R='/home/claude/herveotqn-ux.github.io/plume/'; os.makedirs(R+'source',exist_ok=True)
h=open('Plume-correcteur.html',encoding='utf8').read()
def q(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:60]); h=h.replace(a,b)
q("img-src data:\">","img-src 'self' data:; manifest-src 'self'; worker-src 'self'\">\n<meta name=\"description\" content=\"Plume, correcteur d'orthographe et de grammaire en français, qui marche sans Internet.\">\n<meta name=\"theme-color\" content=\"#17324d\">\n<link rel=\"manifest\" href=\"manifest.webmanifest\">\n<link rel=\"apple-touch-icon\" href=\"icone-180.png\">")
q('<title>Plume</title>','<title>Plume, correcteur de français</title>')
q('</h1>\n  <div class="onglets"','</h1>\n  <button id="bInst" hidden>Installer</button>\n  <div class="onglets"')
q('(logiciel libre, licence GPL v3)</p>','(logiciel libre, licence GPL v3). <a href="https://github.com/herveOtqn-ux/herveotqn-ux.github.io/tree/main/plume" target="_blank" rel="noopener">Code source</a></p>')
q('.credit{','.credit a{color:inherit}\n#bInst{border-color:#fff}\n.credit{')
q('const EXPR_PERSO=[];\n</script>','''const EXPR_PERSO=[];
/* installation et usage hors connexion */
let inst=null; addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); inst=e; $("bInst").hidden=false; });
$("bInst").onclick=async()=>{ if(!inst) return; inst.prompt(); const r=await inst.userChoice; inst=null; $("bInst").hidden=true; if(r.outcome==="accepted") dit("Plume est installé."); };
if("serviceWorker" in navigator&&location.protocol==="https:"||location.hostname==="localhost") navigator.serviceWorker.register("sw.js").catch(()=>{});
</script>''')
open(R+'index.html','w',encoding='utf8').write(h)
open(R+'manifest.webmanifest','w',encoding='utf8').write('''{
 "id": "/plume/",
 "name": "Plume, correcteur de français",
 "short_name": "Plume",
 "description": "Corrige l'orthographe et la grammaire, et met en page. Sans Internet.",
 "lang": "fr",
 "start_url": "./",
 "scope": "./",
 "display": "standalone",
 "background_color": "#e4eaf0",
 "theme_color": "#17324d",
 "icons": [
  {"src": "icone-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
  {"src": "icone-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
  {"src": "icone-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
 ]
}
''')
open(R+'sw.js','w',encoding='utf8').write('''// Plume : garde l'appli sur l'appareil pour marcher sans Internet.
const CACHE='plume-1';
const FILES=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plume-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Ouvre tout de suite la copie gardée, puis va chercher la nouvelle version pour la fois suivante.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  const cle=e.request.mode==='navigate'?new URL('./',self.registration.scope).href:e.request.url;
  const neuf=fetch(cle,{cache:'no-cache'}).then(async r=>{ if(r.ok) await (await caches.open(CACHE)).put(cle,r.clone()); return r; });
  e.waitUntil(neuf.catch(()=>{}));
  e.respondWith(caches.open(CACHE).then(c=>c.match(cle)).then(r=>r||neuf));
});
''')
shutil.copy('/home/claude/dl/g/LICENSE.txt',R+'LICENSE.txt')
for f in 'core.js gram.js union.js inflate.js ui.html mk.js tr.c'.split(): shutil.copy(f,R+'source/'+f)
for a,b in (('build.py','construire.py'),('web.py','version-web.py'),('lex.py','lexique.py'),('exp.py','lexique-compact.py')): shutil.copy(a,R+'source/'+b)
for f in ('lex.raw','wei.bin'): open(R+'source/'+f+'.gz','wb').write(gzip.compress(open(f,'rb').read(),9,mtime=0))
shutil.copy('h.json',R+'source/h.json')
open(R+'README.md','w',encoding='utf8').write(f'''# Plume

Correcteur d'orthographe et de grammaire en français. Il met aussi le texte en page (courrier ou annonce).

**Ouvrir l'appli : https://herveotqn-ux.github.io/plume/**

- Gratuit, sans compte et sans publicité.
- Marche sans Internet après la première ouverture.
- Le texte reste sur l'appareil : la page n'a pas le droit de l'envoyer ailleurs.

## Installer

- **Chrome ou Edge (Mac, Windows)** : ouvrir l'appli, puis cliquer sur « Installer ».
- **Safari (Mac)** : menu Fichier, puis « Ajouter au Dock ».
- **Android (Chrome)** : cliquer sur « Installer », ou menu ⋮ puis « Ajouter à l'écran d'accueil ».

## Code source

`index.html` contient toute l'appli. Le dossier `source` contient de quoi le reconstruire :

- `core.js`, `gram.js`, `union.js`, `inflate.js` : le moteur ; `ui.html` : l'écran.
- `lex.raw.gz`, `wei.bin.gz`, `h.json` : le dictionnaire et le modèle de contexte (à décompresser avant).
- `lexique.py`, `lexique-compact.py`, `mk.js`, `tr.c` : la fabrication de ces données.
- `construire.py`, puis `version-web.py` : l'assemblage. Adapter les chemins de dossiers.

Les règles de grammaire viennent de Grammalecte 2.3.0, sans modification, construit avec `python3 make.py fr -d -js`
depuis https://github.com/Pofilo/grammalecte (révision `{sys.argv[1]}`).

## Licence

Plume est distribué sous licence [GNU GPL v3](LICENSE.txt), car il inclut [Grammalecte](https://grammalecte.net), d'Olivier R. et ses contributeurs.
Le dictionnaire est dérivé du lexique français de Grammalecte (MPL 2.0). Le modèle de contexte a été calculé à partir de citations du Wiktionnaire.
''')
