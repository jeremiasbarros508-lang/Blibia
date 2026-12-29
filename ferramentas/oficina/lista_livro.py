# palavras de um livro que ainda não passaram por revisão de grafia
import json,re,sys
from collections import Counter
from norm import *
import grafia_joao as g
nome=sys.argv[1]
J=json.load(open(f'/home/claude/fontes/{nome}1911.json')); JO=json.load(open('/home/claude/fontes/joao1911.json'))
W=r"[A-Za-zÀ-ÿ]+(?:[’'-][A-Za-zÀ-ÿ]+)*"
ja={w.lower() for v in JO.values() for w in re.findall(W,v)}
C=Counter(); ex={}
for k,v in J.items():
    for w in re.findall(W,v):
        l=w.lower()
        if l in ja or l in g.MAPA or l in g.APOS or l in g.COMPOSTOS: continue
        C[l]+=1; ex.setdefault(l,k)
mud=[];amb=[];ig=[];comp=[];ap=[]
for w,n in C.items():
    if '-' in w: comp.append(w); continue
    if "’" in w: ap.append(w); continue
    if existe(w):
        o=[f for f in IDX[sk(w)] if f!=w]; (amb if o else ig).append((w,n,o,ex[w]))
    else: c,h=cand(w); mud.append((w,n,c,h,ex[w]))
print('novas',len(C),'iguais',len(ig),'ambiguas',len(amb),'mudam',len(mud),'hifen',len(comp),'apostrofo',len(ap))
print('\n## MUDAM'); print(' ; '.join(f"{w}>{'/'.join(h[:4]) or '???'}" + ('' if len(h)==1 and (c or 0)<2 else f"@{e}") for w,n,c,h,e in sorted(mud)))
print('\n## AMBIGUAS'); print(' ; '.join(f"{w}>{'/'.join(o)}@{e}" for w,n,o,e in sorted(amb)))
print('\n## APOSTROFO'); print(' '.join(sorted(ap)))
print('\n## HIFEN'); print(' '.join(sorted(comp)))
json.dump([w for w,*_ in ig],open('/tmp/iguais.json','w'))
