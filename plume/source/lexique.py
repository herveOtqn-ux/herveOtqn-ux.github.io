import re,sys,collections,json,math
G='/home/claude/dl/g/'
W=re.compile(r"[^\W\d_]+(?:-[^\W\d_]+)*",re.U)
cnt=collections.Counter()
with open(G+'gc_lang/fr/tests/test_wiktionary_citations.txt',encoding='utf8') as f:
    for l in f:
        if l[0]=='#':continue
        for w in W.findall(l.replace('’',"'")): cnt[w.lower()]+=1
ent=collections.defaultdict(list); tags=collections.Counter()
for l in open(G+'lexicons/French.lex',encoding='utf8'):
    if l[0]=='#' or '\t' not in l: continue
    f,le,t=l.rstrip('\n').split('\t'); t=t.split('/')[0]
    if ':F' in t: continue
    t=re.sub(r'#\w+|[!~=][^:]*','',t)
    if 'ś' in t: continue
    t=re.sub(r':1ŝ','',t)
    f=f.replace('’',"'"); le=le.replace('’',"'")
    if len(f)>28 or '\n' in f: continue
    e=(t,le)
    if e not in ent[f]: ent[f].append(e); tags[t]+=1
print(len(ent),len(tags),tags.most_common(40))
json.dump({'ent':ent,'cnt':{k:v for k,v in cnt.items() if v>0}},open('lex.json','w'),ensure_ascii=False)
print(sum(cnt.values()),len(cnt))
low={k.lower() for k in ent}
unk=[(k,v) for k,v in cnt.most_common(60000) if k not in low]; print(unk[:150])
for w in "chelem surcontre surcontrer sans-atout howell mitchell stayman blackwood squeeze duplicate viry hurepoix châtillon essonne duplicata mail sms covoiturage wifi email texas roudi entame donneur visio smartphone internet appli applis tournoi enchérir week-end rendez-vous parce aujourd'hui quelqu'un c'est-à-dire est-ce peut-être lorsqu' qu' c' presqu'île".split(): print(w,ent.get(w) or ent.get(w.capitalize()),end=' | ')
