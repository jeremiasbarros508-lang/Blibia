import json,re,difflib,sys
from collections import Counter,defaultdict
sys.path.insert(0,'/home/claude/oficina')
from alinha import *
T={k:toks(H[k]) for k in H}
ks=list(H)+[k for k in NT if k in P and not k.startswith('JHN')]
Gt=[[gk(w) for w in (TR[k] if k in TR else NT[k])] for k in ks]; Pt=[[raiz(x) for x,_ in (T[k] if k in T else toks(P[k]))] for k in ks]
F=[{tuple(map(int,z.split('-'))) for z in l.split()} for l in open('/tmp/al/fwd')]; R=[{tuple(map(int,z.split('-'))) for z in l.split()} for l in open('/tmp/al/rev')]
lex=defaultdict(Counter); cp=Counter()
for a,b,f,r in zip(Gt,Pt,F,R):
    for i,j in f&r: lex[re.match(r'\d+',a[i])[0]][b[j]]+=1; cp[b[j]]+=1
tot={g:sum(c.values()) for g,c in lex.items()}
sim=lambda a,b: difflib.SequenceMatcher(None,a,b,autojunk=False).ratio()
PEQ=set('de do da dos das a o as os ao à aos às em no na nos nas um uma uns umas se lhe lhes me te vos nos que por para com e é foi'.split())
def forca(w,p): # 0 a 1: quanto esta palavra em português combina com esta palavra grega
    s=str(w['s']); q=raiz(p); f=lex[s][q]/max(1,tot.get(s,0)) if s in lex else 0; c=lex[s][q] if s in lex else 0
    es=max([sim(norm(x),norm(p)) for x in re.findall(r'\w+',w.get('es') or '')] or [0])
    return max(min(1,f*3)*(c>=3), .9 if es>.74 and len(p)>2 else 0, min(.6,c/12))
base=json.load(open('/home/claude/oficina/joao_alinha0.json')); fim={}; duv=[]
for k in H:
    W=TR[k]; t=T[k]; A=[tuple(x) for x in base[k]]; n,m=len(W),len(t); por=defaultdict(list)
    for i,j in A: por[j].append(i)
    lig=defaultdict(list); usados=Counter()
    for j in sorted(por,key=lambda j:len(por[j])): # cada palavra da Almeida fica com uma só palavra grega
        c=por[j]; i=max(c,key=lambda i:(forca(W[i],t[j][0])+.35*(1-abs(i/n-j/m))-.5*(usados[i]>0 and len(c)>1))); lig[i].append(j); usados[i]+=1
    # palavras pequenas soltas grudam na vizinha
    livres=[j for j in range(m) if j not in por]
    dono={j:i for i,js in lig.items() for j in js}
    for j in reversed(livres):
        p=t[j][0].lower()
        if j+1<m and j+1 in dono and p in PEQ and t[j+1][0].lower() not in PEQ and not t[j+1][1]: dono[j]=dono[j+1]
        elif t[j][1] and j-1 in dono: dono[j]=dono[j-1]
    lig=defaultdict(list); [lig[i].append(j) for j,i in sorted(dono.items())]
    fim[k]={str(i):sorted(js) for i,js in lig.items()}
    for i,js in lig.items():
        nucleo=[j for j in js if t[j][0].lower() not in PEQ] or js
        for j in nucleo:
            if forca(W[i],t[j][0])<.12 and t[j][0].lower() not in PEQ: duv.append((k,W[i]['g'],W[i].get('es',''),t[j][0]))
json.dump(fim,open('/home/claude/oficina/joao_alinha1.json','w'))
semlig=Counter(); 
for k in H:
    for i,w in enumerate(TR[k]):
        if str(i) not in fim[k]: semlig[w['s']]+=1
sobra=[(k,t[0]) for k in H for j,t in enumerate(T[k]) if not any(j in js for js in fim[k].values())]
print('duvidosos',len(duv),'| gregas sem par',sum(semlig.values()),'| palavras da Almeida sem par',len(sobra))
print('sem par mais comuns:',semlig.most_common(25))
json.dump(duv,open('/home/claude/oficina/duv.json','w'),ensure_ascii=False)
c=Counter((g,p) for _,g,_,p in duv); print(len(c)); print(' · '.join(f"{k} {g}({e})={p}" for k,g,e,p in duv[:60]))
