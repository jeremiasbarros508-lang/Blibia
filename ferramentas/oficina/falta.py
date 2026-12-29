# o que ainda está sem par, versículo por versículo (só palavras de conteúdo)
import json,sys
sys.path.insert(0,'/home/claude/oficina')
from livro import *
from alinha import toks
H=json.load(open(O+NOME+'_hoje.json')); G=json.load(open(O+NOME+'_grego.json')); L=json.load(open(O+NOME+'_ligas.json')); TR=json.load(open(O+NOME+'_tr.json'))
FG={3588,846,2532,1161,1722,1519,1537,575,1473,4771,3361,302,1437,3754,1909,4314,2596,1223,5259,4012,3326,3844,1510,2443,1487,3739,3778,1565,3756,3767,1063,5100,3303,5037,1438,2193,5119,3752,3753,235,5613,2531,686,1065}
FP=set('que ele para eu com eles de está o d’ é isto se e a quando qualquer há mais não seus por do em estavam tendo já vós tem será tu um estando outro são num seja seu sua suas os as da das dos no na nos nas ao aos à às lhe lhes me te vos mas porque pois então também ela elas nós uma até foi era eram estava ser estar ter este esta aquele aquela isso aquilo como nem ou meu teu vosso mim ti si algum alguma lo la los las mesmo mesma logo assim havia estão estais sou és estiver estivesse tinha tinham pelo pela pelos pelas quem qual quais todo toda todos todas coisa coisas disse porém ainda ali'.split())
tot=0
for k in H:
    t=[x for x,_ in toks(H[k])]; us={j for js in L[k].values() for j in js}
    g=[f"{w[0]}({(TR[k][i].get('es') or '')[:14]})" for i,w in enumerate(G[k]) if not w[2] and w[3] not in FG]
    p=[x for j,x in enumerate(t) if j not in us and x.lower() not in FP]
    if g or p: tot+=1; print(k,' '.join(g),'<>',' '.join(p))
print(tot)
