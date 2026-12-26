import json,re,collections,math,zlib,base64
d=json.load(open('lex.json'));ent=d['ent'];cnt=d['cnt']
def simp(t):
    if t.startswith(':V'):
        p=t.split(':'); v=p[1]
        s='V'+v[1]+('t' if 't' in v[3:5] else '')+('e' if len(v)>8 and v[8] in 'ex' else '')
        # v: V g type i t n p m e a
        g=v[1]; typ=v[2] if len(v)>2 else '_'
        if g=='0': s='V'+typ+'t'
        rest=[x for x in p[2:] if x not in('ÉV',)]
        return s+':'+':'.join(rest)
    return t[1:]
extra={}
def add(w,tag,le=None): ent.setdefault(w,[]).append([tag,le or w])
for w in "Howell Mitchell Stayman Blackwood Roudi Texas Viry Viry-Châtillon Hurepoix Outurquin BridgeSorter Drury Lebensohl Landy Michaels Claude Google WhatsApp Android Samsung Windows Mac Facebook Excel Gmail Evry Évry Grigny Savigny Morsang Draveil Yerres Corbeil Palaiseau Massy Étampes Arpajon Brunoy Orsay".split():
    if w not in ent: add(w,':MP:e:i')
for w,g in [("sans-atout","m:i"),("SMS","m:i"),("sms","m:i"),("wifi","m:s"),("visio","f:s"),("visios","f:p"),("email","m:s"),("emails","m:p"),("e-mail","m:s"),("e-mails","m:p"),("PDF","m:i"),("pdf","m:i"),("IMP","m:i"),("imp","m:i"),("FFB","f:i"),("roudi","m:s"),("texas","m:i"),("webinaire","m:s"),("webinaires","m:p"),("smartphone","m:s"),("QR","m:i"),("blackwood","m:s"),("stayman","m:s"),("howell","m:s"),("mitchell","m:s"),("duplicate","m:s"),("squeeze","m:s"),("splinter","m:s"),("splinters","m:p"),("alerteur","m:s"),("bidding-box","f:i"),("bridgemate","m:s"),("bridgemates","m:p"),("surcontre","m:s"),("surcontres","m:p"),("Internet","m:s"),("iPhone","m:s"),("iPad","m:s"),("AG","f:i"),("CB","f:i"),("TVA","f:i"),("RER","m:i"),("SNCF","f:i"),("USB","m:i")]:
    if w not in ent or w in('squeeze','surcontre','wifi','imp'): add(w,':N:'+g)
# corbeille : formes qui masquent des fautes très courantes
BAD=set("tres apres deja voila etes etre meme memes ca evenement ete eté tete fete parceque quelquun jai cest quil sest noel hotel hopital interet dela enfaite language languages traffic".split())
out={}
tags={};tl=[]
def tid(t):
    if t not in tags: tags[t]=len(tl);tl.append(t)
    return tags[t]
c=collections.Counter()
for f,es in ent.items():
    for t,le in es: c[simp(t)]+=1
for t,_ in c.most_common(): tid(t)
print(len(tl), tl[:30])
drop=0
def fold(s):
    import unicodedata
    return ''.join(ch for ch in unicodedata.normalize('NFD',s) if unicodedata.category(ch)!='Mn')
folded=collections.defaultdict(int)
for f in ent: 
    if f==f.lower(): folded[fold(f)]=max(folded[fold(f)],cnt.get(f,0))
rows=[]
A="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
def b62(n):
    s=''
    while True:
        s=A[n%62]+s;n//=62
        if not n:return s
dropped=[]
for f,es in ent.items():
    k=cnt.get(f.lower(),0)
    if f in BAD: dropped.append(f);continue
    rs=[]
    for t,le in es:
        i=0
        while i<min(len(f),len(le)) and f[i]==le[i]:i+=1
        r=b62(tid(simp(t)))+('' if f==le else '.'+A[len(f)-i]+le[i:])
        if r not in rs: rs.append(r)
    fr=min(61,int(3*math.log2(k+1))) if k else 0
    rows.append((f,A[fr]+','.join(rs)))
rows.sort()
print(len(rows),dropped)
# front coding
p='';o=[]
# regrouper : la donnée grammaticale va dans une colonne séparée
c1=[];c2=[];c3=[]
for f,dat in rows:
    i=0
    while i<min(len(f),len(p),61) and f[i]==p[i]:i+=1
    c1.append(A[i]+f[i:]);c2.append(dat[0]);c3.append(dat[1:]);p=f
raw='\n'.join(tl)+'\x01'+'\n'.join(c1)+'\x01'+''.join(c2)+'\x01'+'\n'.join(c3)
b=raw.encode('utf8');z=zlib.compress(b,9);print(len(b),len(z))
open('lex.raw','wb').write(b)
# h muet
hm=collections.Counter();ha=collections.Counter()
for l in open('/home/claude/dl/g/gc_lang/fr/tests/test_wiktionary_citations.txt',encoding='utf8'):
    l=l.replace('’',"'").lower()
    for m in re.finditer(r"\b(?:l|d|qu|n|s|j)'(h[^\W\d_]+)",l): hm[m[1]]+=1
    for m in re.finditer(r"\b(?:le|la|de|que|du|au|ce|ma|sa) (h[^\W\d_]+)",l): ha[m[1]]+=1
H=[w for w in hm if hm[w]>=3 and hm[w]>5*ha[w]]
HA=[w for w in ha if ha[w]>=2 and ha[w]>3*hm[w] and w in ent]
print(len(H),len(HA),sorted(HA)[:60]);json.dump([H,HA],open('h.json','w'),ensure_ascii=False)
