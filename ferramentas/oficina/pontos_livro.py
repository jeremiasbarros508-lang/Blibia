# pontuação e palavrinhas que destoam das edições modernas
import json,re,difflib,unicodedata,sys
from collections import Counter
nome,idx=sys.argv[1],int(sys.argv[2])
J=json.load(open(f'/home/claude/oficina/{nome}_hoje.json'))
n=lambda s: ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if c.isalnum())
def ref(p):
    d=json.load(open('/home/claude/fontes/'+p,encoding='utf-8-sig')); b=(d.get('books') if isinstance(d,dict) else d)[idx]; R={}
    for c,x in enumerate(b['chapters'],1):
        vs=x.get('verses',x) if isinstance(x,dict) else x
        for v,y in enumerate(vs,1): R[f'{c}:{v}']=(y.get('text') if isinstance(y,dict) else y).strip()
    return R
R=[ref(p) for p in ('pt_acf.json','pt_aa.json','blivretr.json')]
tok=lambda t: [(n(w),''.join(c for c in re.sub(r'^[^\w]*[\w’\-]+','',w) if c in ',.;:?!)'),w) for w in t.split() if n(w)]
def casa(a,b):
    m={}
    for i,j,k in difflib.SequenceMatcher(None,[x[0] for x in a],[x[0] for x in b],autojunk=False).get_matching_blocks():
        for d in range(k): m[i+d]=j+d
    return m
cl=lambda s: ('?' if '?' in s else ':' if ':' in s else '.' if '.' in s or '!' in s else ';' if ';' in s else ',' if ',' in s else '')
forte=set('.;:?!'); r={}
for k,t in J.items():
    a=tok(t); al=[(b,casa(a,b)) for b in (tok(x[k]) for x in R if k in x)]
    for i in range(len(a)):
        v=[cl(b[m[i]][1]) for b,m in al if i in m and (i+1==len(a) or i+1 in m and m[i+1]==m[i]+1)]
        x=cl(a[i][1]); s=set(v); ctx=f"{k} …{' '.join(w for *_,w in a[max(0,i-3):i+4])}  {v}"
        if len(v)<2: continue
        if not x and i+1<len(a) and all(z and z in forte for z in v): r.setdefault('nada aqui, forte lá',[]).append(ctx)
        if not x and i+1==len(a): r.setdefault('sem ponto no fim',[]).append(ctx)
        if x and x in forte and s=={''}: r.setdefault('forte só aqui',[]).append(ctx)
        if not x or x in v: continue
        tipo={(';',':'):'; em vez de :',('.',':'):'. em vez de :',('.','?'):'. em vez de ?',(',',':'):', em vez de :',(',','?'):', em vez de ?',(':','?'):': em vez de ?',('.',','):'. em vez de ,',(';','?'):'; em vez de ?'}
        for (p,q),nm in tipo.items():
            if x==p and s=={q}: r.setdefault(nm,[]).append(ctx)
        if x=='?' and '?' not in s: r.setdefault('? só aqui',[]).append(ctx)
for t,l in r.items(): print(t,len(l)); [print('   ',x) for x in l]
print('REPETIDAS:',[(k,m[0]) for k,t in J.items() for m in re.finditer(r'\b(\w+) \1\b',t,re.I)])
print('MINÚSCULA depois de ponto:',[(k,m[0]) for k,t in J.items() for m in re.finditer(r'\w+[.] [a-zà-ÿ]\w*',t)])
print('começo minúsculo:',[k for k,t in J.items() if t[0].islower()])
# palavrinhas
sem=lambda s: ''.join(ch for ch in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(ch)); tk=lambda s: re.findall(r"[a-z]+(?:[-’'][a-z]+)*",sem(s).replace("'", '’'))
peq=set('e o a os as para por lhe lhes se de em ao aos um uma eu ele eles este esta isto vos nos como do da dos das no na nos nas ja ali que mas elas ela me te mim ti seu sua seus suas nao dele deles dela com teu tua meu minha'.split()); C=Counter();D=[]
for k,t in J.items():
    xs=[tk(t)]+[tk(x[k]) for x in R if k in x]
    for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,xs[0],xs[1],autojunk=False).get_opcodes():
        a,b=xs[0][i1:i2],xs[1][j1:j2]
        if op=='replace' and len(a)==len(b)==1 and set(a+b)<=peq: C[(a[0],b[0])]+=1; D.append((k,a[0],b[0]))
print('PALAVRINHAS:',' ; '.join(f'{k} {a}|{b}' for k,a,b in D if C[(a,b)]<=3))
