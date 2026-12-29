# ligações de palavra de conteúdo que o programa acha fracas, já depois das correções
import json,sys,re
sys.path.insert(0,'/home/claude/oficina')
from livro import *
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    exec(open(O+'alinha2.py',encoding='utf-8').read().split("base=json.load")[0])
G=json.load(open(O+NOME+'_grego.json')); L=json.load(open(O+NOME+'_ligas.json')); lim=float(sys.argv[1]) if len(sys.argv)>1 else .05
exec(re.search(r'FG=\{.*?\}',open(O+'falta.py').read(),re.S)[0]); exec(re.search(r'FP=set\(.*?split\(\)\)',open(O+'falta.py').read(),re.S)[0])
trav={(l.split(' ',1)[0],g.split('=')[0].split('#')[0]) for l in open(O+f'fix_al_{NOME}.txt') if l.strip() for g in l.strip().split(' ',1)[1].split('; ')}
r=[]
for k in H:
    t=toks(H[k])
    for i,js in L[k].items():
        w=TR[k][int(i)]
        if w['s'] in FG or (k,w['g']) in trav: continue
        c=[t[j][0] for j in js if t[j][0].lower() not in FP]
        if not c: 
            if js: r.append((k,w['g'],(w.get('es') or '')[:12],' '.join(t[j][0] for j in js)+'*'))
            continue
        if max(forca(w,p) for p in c)<lim: r.append((k,w['g'],(w.get('es') or '')[:12],' '.join(t[j][0] for j in js)))
print(len(r)); u=None
for k,g,e,p in r:
    print((('\n'+k) if k!=u else ' ·')+f' {g}({e})={p}',end=''); u=k
