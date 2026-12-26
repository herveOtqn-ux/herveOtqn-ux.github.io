import zlib,base64,json,re
o=lambda f:open(f,encoding='utf8').read()
st=lambda s:'\n'.join(l for l in s.split('\n') if not l.startswith('if(typeof module'))
b=lambda f:open(f,'rb').read(); z=lambda d:base64.b64encode(zlib.compress(d,9)).decode()
L=b('lex.raw');W=b('wei.bin');H=json.load(open('h.json'))[0]
m=st(o('core.js'))+'\n'+st(o('gram.js'))+'\n'+o('union.js')+'\n'+o('inflate.js')
d=f'const N_LEX={len(L)},N_WEI={len(W)};\nconst D_H="{" ".join(H)}";\n/* Dictionnaire dérivé du lexique français de Grammalecte (Olivier R.), licence MPL 2.0 : https://mozilla.org/MPL/2.0/ */\nconst D_LEX="{z(L)}";\nconst D_WEI="{z(W)}";\n'
B='/home/claude/dl/g/grammalecte-js/'
F="graphspell/helpers graphspell/str_transform graphspell/char_player graphspell/lexgraph_fr graphspell/ibdawg graphspell/spellchecker text graphspell/tokenizer fr/conj fr/mfsp fr/phonet fr/cregex fr/gc_options fr/gc_functions fr/gc_rules fr/gc_rules_graph fr/gc_engine".split()
files={k:o(B+p) for k,p in dict(conj='fr/conj_data.json',phonet='fr/phonet_data.json',mfsp='fr/mfsp_data.json',dic='graphspell/_dictionaries/fr-allvars.json').items()}
code='\n;\n'.join(o(B+f+'.js') for f in F).replace('"use strict";','')
code='(function(DATA,process,browser,chrome,exports,require,module){'+code+'\n;helpers.loadFile=()=>DATA.dic;conj.init(DATA.conj);phonet.init(DATA.phonet);mfsp.init(DATA.mfsp);gc_engine.load("JavaScript","aHSL","/_dictionaries");window.__GL=gc_engine;})(window.__D);'
pk='\x02'.join([code,files['conj'],files['phonet'],files['mfsp'],files['dic']]).encode('utf8')
d+=f'/* Grammaire : Grammalecte 2.3.0, par Olivier R. et contributeurs — https://grammalecte.net — licence GNU GPL v3 : https://www.gnu.org/licenses/gpl-3.0.html\n   Ce fichier, qui l\'inclut, est donc distribue sous la meme licence GPL v3. */\nconst N_GL={len(pk)},D_GL="{z(pk)}";\n'
print('grammalecte',len(pk)/1e6)
h=o('ui.html').replace('/*MOTEUR*/',m).replace('/*DONNEES*/',d)
open('Plume-correcteur.html','w',encoding='utf8').write(h);print(len(h)/1e6,'Mo', re.findall(r'(?:src|href)="http[^"]*',h))
