# João no Textus Receptus (Scrivener), na ordem certa, com acentos vindos dos dados da STEP Bible
import re,json,unicodedata,difflib
from collections import Counter,defaultdict
B=dict(zip('abgdezhqiklmnxoprsvtufcyw','αβγδεζηθικλμνξοπρσςτυφχψω'))
plano=lambda s: ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if 'α'<=c<='ω').replace('ς','σ')
def trocar(t): # | A | B | -> B (Scrivener)
    return re.sub(r'\|([^|]*)\|([^|]*)\|',lambda m:' '+m[2]+' ',t)
raw=open('/home/claude/fontes/tr/parsed/JOH.UTR',encoding='latin-1').read(); raw=re.sub(r'\s+',' ',raw)
partes=re.split(r'(?:(?<=\s)|^)(\d+:\d+)\s',' '+raw); TR={}
for r,t in zip(partes[1::2],partes[2::2]):
    t=trocar(t); W=[]
    for m in re.finditer(r'([a-z]+) (?:(\d+) )?((?:\d+ )*)\{([^}]*)\}',t): W.append([m[1],int(m[2] or 0),m[4]])
    TR.setdefault(r,[]).extend(W)
NT=json.load(open('/home/claude/oficina/nt_grego.json')); J=json.load(open('/home/claude/oficina/joao_grego_bruto.json'))
formas=defaultdict(Counter)
limpa=lambda g: re.sub(r'[.,;\u00b7\u0387:¶()\[\]⸀⸂⸃…]','',g).replace('᾽','’').strip()
for v in NT.values():
    for w in v: formas[plano(w['g'])][limpa(w['g'])]+=1
out={}; falta=[]
for r,W in TR.items():
    S=J.get(r,[]); a=[''.join(B[c] for c in w[0]).replace('ς','σ') for w in W]; b=[plano(w['g']) for w in S]
    usado=set(); L=[]
    sm=difflib.SequenceMatcher(None,a,b,autojunk=False); par={}
    for i,j,k in sm.get_matching_blocks():
        for d in range(k): par[i+d]=j+d; usado.add(j+d)
    for i,w in enumerate(W):
        if i not in par:
            c=[j for j in range(len(b)) if j not in usado and b[j]==a[i]]
            if c: par[i]=min(c,key=lambda j:abs(j-i)); usado.add(par[i])
        if i in par: x=S[par[i]]; g=limpa(x['g']); L.append({'g':g,'s':w[1],'m':w[2],'es':x['es'],'n':x['m']})
        else:
            f=formas.get(a[i]); g=f.most_common(1)[0][0] if f else None
            if not g: falta.append((r,w[0],a[i],w[1]))
            L.append({'g':g or a[i],'s':w[1],'m':w[2],'es':'','n':''})
    for x in L:
        nome=re.search(r'-(P|L|LG|PG)$',x['n'] or '') or x['m'].endswith('PRI')
        if not nome: x['g']=x['g'][0].lower()+x['g'][1:]
    out[r]=L
json.dump(out,open('/home/claude/oficina/joao_tr.json','w'),ensure_ascii=False)
json.dump(sorted({(a,s) for _,_,a,s in falta}),open('/home/claude/oficina/sem_acento.json','w'),ensure_ascii=False)
print('versículos',len(out),'palavras',sum(map(len,out.values())),'| sem acento:',len(falta),falta[:30])
print('sem par na STEP:',sum(1 for v in out.values() for x in v if not x['n']))
for r in ('1:1','1:18','7:8','6:69'): print(r,' '.join(x['g'] for x in out[r]))
