# Primeiro passo de um livro novo: tira o texto de 1911 e lista as palavras que ainda não têm regra de grafia
# uso: python3 prep_texto.py MAT mateus
import sys,re,json
sys.path.insert(0,'/home/claude/oficina')
from biblia import B
L,nome=sys.argv[1:3]
J={k[4:].replace('.',':'):v for k,v in B.items() if k.startswith(L+'.')}
json.dump(J,open(f'/home/claude/fontes/{nome}1911.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
c=Counter(int(k.split(':')[0]) for k in J); print(len(J),'versículos',[c[i] for i in sorted(c)])
