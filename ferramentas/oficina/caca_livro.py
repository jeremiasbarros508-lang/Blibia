# procura erros de digitação da cópia de 1911 comparando com três edições modernas (só para conferência; nada delas entra no app)
import json,re,unicodedata,difflib,sys
from collections import Counter
nome,idx=sys.argv[1],int(sys.argv[2]); modo=sys.argv[3] if len(sys.argv)>3 else 'tudo'
N=json.load(open(f'/home/claude/oficina/{nome}_hoje.json'))
def ref(p):
    d=json.load(open('/home/claude/fontes/'+p,encoding='utf-8-sig')); b=(d.get('books') if isinstance(d,dict) else d)[idx]; R={}
    for c,x in enumerate(b['chapters'],1):
        vs=x.get('verses',x) if isinstance(x,dict) else x
        for v,y in enumerate(vs,1): R[f'{c}:{v}']=(y.get('text') if isinstance(y,dict) else y).strip()
    return R
refs={p[:6]:ref(p) for p in ('pt_acf.json','pt_aa.json','blivretr.json')}
print({p:(len(R),len([k for k in N if k in R])) for p,R in refs.items()})
sem=lambda s: ''.join(ch for ch in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(ch))
tk=lambda s: re.findall(r"[a-z]+",sem(s))
def dist(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1): q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
glob=Counter(w for R in refs.values() for t in R.values() for w in tk(t))
if modo in('tudo','letras'):
    out=[]
    for k,t in N.items():
        x=Counter(tk(t)); r=Counter()
        for R in refs.values(): r|=Counter(tk(R.get(k,'')))
        so=[w for w in x if x[w]>r.get(w,0)]; falta=[w for w in r if r[w]>x.get(w,0)]
        for w in so:
            c=[(dist(w,f),f) for f in falta if abs(len(w)-len(f))<=2 and len(f)>2]
            c=[f for d,f in sorted(c) if d<=(1 if len(w)<=5 else 2)]
            c=[f for f in c if not(len(w)>5 and w[:5]==f[:5])]
            if c: out.append((k,w,c[:3]))
    print('\nPARECIDAS',len(out)); print(' ; '.join(f'{k} {w}~{"/".join(c)}' for k,w,c in out))
    rar=Counter(w for t in N.values() for w in tk(t)); print('\nRARAS:',' '.join(w for w in sorted(rar) if glob[w]==0))
if modo in('tudo','trocas'):
    # diferenças com a ACF que só acontecem uma vez
    A=refs['pt_acf']; D=[];C=Counter(); tk1=lambda s: re.findall(r"[a-z]+(?:[-’'][a-z]+)*",sem(s).replace("'", '’'))
    for k,t in N.items():
        x,y=tk1(t),tk1(A.get(k,''))
        for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,x,y,autojunk=False).get_opcodes():
            if op!='equal': p=(' '.join(x[i1:i2]),' '.join(y[j1:j2])); D.append((k,)+p); C[p]+=1
    bobos=set('pois e porem mas que o a os as para por lhe lhes se de em ao aos um uma eu ele eles este esta isto entao ora porque vos nos tambem assim como do da dos das no na nos nas ja ali logo outra vez ainda por disse dizendo respondendo eis com ele ela'.split())|{''}
    r=[d for d in D if C[d[1:]]==1 and not set((d[1]+' '+d[2]).split())<=bobos]
    print('\nTROCAS',len(D),len(r)); print(' ; '.join(f'{k} {a or "∅"}|{b or "∅"}' for k,a,b in r))
if modo in('tudo','acentos'):
    tk2=lambda s: re.findall(r"[a-zà-ÿ]+(?:[-’'][a-zà-ÿ]+)*",s.lower().replace("'", '’')); E=Counter();ex={}
    for k,t in N.items():
        x,y=tk2(t),tk2(refs['pt_acf'].get(k,'')); xs,ys=[sem(w) for w in x],[sem(w) for w in y]
        for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,xs,ys,autojunk=False).get_opcodes():
            if op=='equal':
                for p,q in zip(x[i1:i2],y[j1:j2]):
                    if p!=q: E[(p,q)]+=1; ex.setdefault((p,q),[]).append(k)
    print('\nACENTOS'); print(' ; '.join(f'{p}|{q}({n}) @{",".join(ex[(p,q)][:5])}' for (p,q),n in E.most_common()))
