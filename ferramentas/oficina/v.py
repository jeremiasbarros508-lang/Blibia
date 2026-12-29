# mostra versículos de 1911: python3 v.py 2SA.5.2 PSA.130.8
import sys; sys.path.insert(0,'/home/claude/oficina')
from biblia import B
for r in sys.argv[1:]:
    if '-' in r:
        a,b=r.rsplit('.',1); x,y=map(int,b.split('-')); rs=[f'{a}.{i}' for i in range(x,y+1)]
    else: rs=[r]
    for k in rs: print(k,B.get(k,'??'))
