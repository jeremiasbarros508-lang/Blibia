# aplica as correções à mão, gera a pronúncia e grava o grego final de João
import json,re,sys,unicodedata
from collections import defaultdict,Counter
sys.path.insert(0,'/home/claude/oficina')
from alinha import toks,H
TR=json.load(open('/home/claude/oficina/joao_tr.json')); A={k:{int(i):js for i,js in v.items()} for k,v in json.load(open('/home/claude/oficina/joao_alinha1.json')).items()}
so=lambda s: ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if 'α'<=c<='ω').replace('ς','σ')
ruim=[]
for l in open('/home/claude/oficina/fix_al.txt',encoding='utf-8'):
    if not l.strip(): continue
    k,resto=l.strip().split(' ',1); t=[x.lower() for x,_ in toks(H[k])]; W=TR[k]; L=A[k]
    for par in resto.split('; '):
        g,p=par.split('=',1); ng=1
        if '#' in g: g,ng=g.split('#'); ng=int(ng)
        idx=[i for i,w in enumerate(W) if so(w['g'])==so(g)] if g!='-' else []
        if g!='-' and len(idx)<ng: ruim.append((k,g,'grego')); continue
        if p=='-': L.pop(idx[ng-1],None); continue
        n=1
        if '~' in p: p,n=p.split('~'); n=int(n)
        q=[x.lower() for x in p.split()]; pos=[j for j in range(len(t)-len(q)+1) if t[j:j+len(q)]==q]
        if len(pos)<n: ruim.append((k,p,'almeida')); continue
        js=list(range(pos[n-1],pos[n-1]+len(q)))
        for i in list(L):
            L[i]=[j for j in L[i] if j not in js]
            if not L[i]: del L[i]
        if g!='-': L[idx[ng-1]]=js
print('correções sem par:',ruim)
# ---- como se lê ----
VOG='αεηιουω'; M=dict(zip('αβγδεζηθικλμνξοπρστυφχψω','a b g d e z e th i k l m n x o p r s t y f kh ps o'.split()))
AG={'a':'á','e':'é','i':'í','o':'ó','u':'ú','y':'ý'}
def le(g):
    g=g.replace('’','')
    d=[]  # (letra, aspero, acento, trema)
    for c in unicodedata.normalize('NFD',g.lower()):
        if 'α'<=c<='ω' or c=='ς': d.append([c.replace('ς','σ'),False,False,False])
        elif c=='\u0314': d[-1][1]=True
        elif c in '\u0301\u0300\u0342': d[-1][2]=True
        elif c=='\u0308': d[-1][3]=True
    ja=False   # só o primeiro acento: o segundo é efeito da palavra seguinte
    for x in d:
        if x[2]: x[2]=not ja; ja=True
    r='';i=0;sil=0;h=any(x[1] for x in d[:2]) and d[0][0]!='ρ'
    while i<len(d):
        a,_,ac,_=d[i]; b=d[i+1] if i+1<len(d) else None
        if a in VOG and b and b[0] in 'ιυ' and a!=b[0] and not b[3] and not ac and (a+b[0]) in ('αι','ει','οι','υι','αυ','ευ','ου','ηυ'):
            x={'αι':'ai','ει':'ei','οι':'oi','υι':'ui','αυ':'au','ευ':'eu','ου':'u','ηυ':'eu'}[a+b[0]]; sil+=1
            if b[2]: x=(AG[x[0]]+x[1:])
            r+=x;i+=2;continue
        x=M[a]
        if a=='γ' and b and b[0] in 'γκξχ': x='n'
        if a in VOG: sil+=1; x=AG[x] if ac else x
        r+=x;i+=1
    if sil==1: r=''.join(c for c in unicodedata.normalize('NFD',r) if not unicodedata.combining(c))
    if h: r='h'+r
    return r
out={}
for k,W in TR.items():
    t=toks(H[k]); linha=[]
    for i,w in enumerate(W):
        js=A[k].get(i,[]); s=''; ant=None
        for j in js:
            if ant is None: s=t[j][0]
            elif j==ant+1: s+=('-' if t[j][1] and not s.endswith('’') else '' if s.endswith('’') else ' ')+t[j][0]
            else: s+='… '+t[j][0]
            ant=j
        linha.append([w['g'],le(w['g']) if not w['g'][0].isupper() else le(w['g']).capitalize(),s,w['s'],w['m']])
    out[k]=linha
json.dump(out,open('/home/claude/oficina/joao_grego.json','w'),ensure_ascii=False)
tot=sum(map(len,out.values())); sem=sum(1 for v in out.values() for x in v if not x[2]); print('palavras',tot,'sem par',sem,'dessas artigo:',sum(1 for v in out.values() for x in v if not x[2] and x[3]==3588))
for k in ('1:14','3:16','5:3','9:18','16:7','19:34'): print(k,' | '.join(f"{a} {b} {c or '—'}" for a,b,c,_,_ in out[k]))
c=Counter((x[3],x[0]) for v in out.values() for x in v if not x[2] and x[3]!=3588); print('sem par, por palavra:',[(b,n) for (a,b),n in c.most_common(45)])
