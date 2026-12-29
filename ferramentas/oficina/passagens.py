# copia para o repositório só as passagens de 1911 citadas no comentário
import json,re,glob,sys
sys.path.insert(0,'/home/claude/oficina')
from biblia import B,LIV
PRONTOS={'MAT','JHN'}  # estes já estão inteiros no app
S={v:k for k,v in LIV.items()}; S['Salmo']='PSA'; nomes='|'.join(sorted(S,key=len,reverse=True)); P={}
for f in glob.glob('/home/claude/blibia/fonte/*/*.txt'):
    for m in re.finditer(rf'({nomes}) (\d+):(\d+)(?:-(\d+))?',open(f,encoding='utf-8').read()):
        l=S[m[1]]
        if l in PRONTOS: continue
        for v in range(int(m[3]),int(m[4] or m[3])+2):
            r=f'{l}.{m[2]}.{v}'
            if r in B: P[r]=B[r]
json.dump(dict(sorted(P.items())),open('/home/claude/blibia/fonte/passagens-1911.json','w'),ensure_ascii=False,indent=0); print('passagens',len(P))
