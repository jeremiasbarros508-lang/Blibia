# limpeza das palavrinhas: só aceita ligação que faz sentido e religa as que ficaram soltas
import json,re,sys
from collections import defaultdict,Counter
sys.path.insert(0,'/home/claude/oficina')
from livro import *
exec(open('/home/claude/oficina/alinha3.py',encoding='utf-8').read().split("out={}")[0])   # reaproveita: TR, A corrigido, le(), toks, H
from alinha import raiz
TRAV=set()
for l in open(O+f'fix_al_{NOME}.txt',encoding='utf-8'):
    if l.strip(): 
        k,resto=l.strip().split(' ',1)
        for par in resto.split('; '):
            g=par.split('=')[0]; ng=1
            if '#' in g: g,ng=g.split('#')
            idx=[i for i,w in enumerate(TR[k]) if so(w['g'])==so(g)]
            if len(idx)>=int(ng): TRAV.add((k,idx[int(ng)-1]))
def S(x): return set(x.split())
art=S('o a os as ao à aos às do da dos das no na nos nas pelo pela pelos pelas aquele aquela aqueles aquelas daquele daquela daqueles daquelas naquele naquela naqueles àquele àquela àqueles de que quem')
dele=S('lhe lhes o a os as lo la los las no na ele ela eles elas seu sua seus suas dele dela deles delas nele nela neles nelas mesmo mesma mesmos mesmas lho lha lhos si consigo isto isso se cujo cujos á próprio próprios ao à aos este esta')
eu=S('me mim eu meu minha meus minhas comigo m’ nós nos nosso nossa nossos nossas conosco')
tu=S('te ti tu teu tua teus tuas contigo t’ vós vos vosso vossa vossos vossas convosco vo to')
OK={3588:art,2532:S('e também nem ainda até mas porém assim ora que como pois então'),846:dele|S('lhes'),1473:eu,4771:tu,3756:S('não nem nunca nada nenhum nenhuma ninguém jamais'),
3754:S('que porque porquanto pois por'),3778:S('este esta isto estes estas esse essa isso deste desta disto destes destas desse disso neste nesta nisto nisso ele ela eles essas coisas daí por aquele tais'),1161:S('e mas porém ora também então pois contudo ainda'),
1722:S('em no na nos nas neste nesta nestes nele nela neles nelas nisto entre com por pelo pela num numa naquele naquela naqueles ao à a de do da dentro mim'),3767:S('pois então portanto porém logo assim por isso ora depois mas e sorte'),
1519:S('para em no na ao à a até nos nas numa num contra nele à aos entre naquele nela neles por sobre'),1537:S('de do da dos das dentre daquele daquela deste desta deles dele dela destes destas daí desde com por pelo pela d’ alguns'),
3739:S('que quem qual quais cujo cuja quanto quantos aquele aqueles aquela onde'),2443:S('para que a fim por'),3361:S('não porventura nem nada senão sem nunca'),4314:S('para a ao à aos às com ter junto entre contra dentre'),235:S('mas porém antes senão contudo'),
5101:S('que quem qual por'),1565:S('ele ela eles elas esse essa aquele aquela aqueles aquelas naquele naquela naqueles daquele daquela dele àqueles àquele àquela esses isso'),4012:S('de do da dos das acerca dele dela sobre por pelo pela pelos dito respeito quanto disto disso deles daquele'),
3956:S('todo toda todos todas tudo qualquer'),1063:S('porque pois porquanto que ora'),1437:S('se quando quem senão'),1223:S('por pelo pela causa amor mediante através isso porque'),3326:S('com depois convosco comigo contigo consigo conosco entre após dali'),
5100:S('alguém alguns alguma algum algumas algo um certo uns ninguém coisa'),1487:S('se senão'),575:S('de do da dos das desde por longe daí dele'),3844:S('de do da dos das junto com para ao parte dele dela'),1909:S('sobre em no na nos junto para contra por cima ao à a'),
2531:S('como assim segundo conforme'),302:S('quanto quem'),5613:S('como quando quase logo cerca enquanto'),2504:S('e eu me também mim'),1563:S('ali lá aí onde'),1510:None,1438:S('si se mesmo mesmos mesma vós'),
3752:S('quando enquanto depois'),3753:S('quando depois tendo estando'),2235:S('já'),2089:S('ainda mais'),3761:S('nem também não ainda'),3779:S('assim tal maneira'),2193:S('até enquanto'),5228:S('por pelo pela pelos pelas para'),2596:S('segundo contra pelo pela conforme cada'),5119:S('então'),5259:S('debaixo por pelo pela de')}
EST=S('é és sou são era eram eras foi fora fôsseis fosse fossem for forem serei será sereis serão seria ser sendo seja sejas sejam sejais sois somos estou estás está estão estais estava estavam estivestes estivesse estivesses estiver estejam esteja estando estar serdes havia há haverá haver tinha tivesse sido pertence existisse existo eis houve estive estarei estará ficam ter tido')
OK[1510]=EST
tira=Counter(); poe=Counter()
def artigo(W,i):
    c=(W[i]['m'].split('-')+['',''])[1][:1]; pre=any(W[x]['m'].startswith('PREP') for x in range(max(0,i-2),i)); part=any(re.match(r'V-\w+P-',W[x]['m']) for x in range(i+1,min(len(W),i+4)))
    r=S('o a os as aquele aquela aqueles aquelas') if c!='G' else S('do da dos das de daquele daquela daqueles daquelas o a os as')
    if c in 'AD' or pre: r|=S('ao à aos às no na nos nas àquele àqueles àquela')
    if pre: r|=S('do da dos das pelo pela pelos pelas daquele daqueles naquele naquela dum num')
    if part: r|=S('quem que')
    return r
for k,W in TR.items():
    t=[x.lower() for x,_ in toks(H[k])]; col=[c for _,c in toks(H[k])]; L=A[k]
    for i,w in enumerate(W):
        ok=artigo(W,i) if w['s']==3588 else OK.get(w['s'])
        if ok is None or i not in L or (k,i) in TRAV: continue
        js=L[i]; bons=[j for j in js if t[j] in ok]
        ruins=[j for j in js if t[j] not in ok]
        if w['s'] in (846,1473,4771,3956,3778) and len(js)>1 and t[js[0]]=='que': L[i]=js=js[1:]; bons=[j for j in js if t[j] in ok]; ruins=[j for j in js if t[j] not in ok]
        if not bons: tira[w['s']]+=len(js); del L[i]
        elif any(t[j] not in S('o a os as de do da em se que lhe um uma e') for j in ruins): L[i]=bons; tira[w['s']]+=len(ruins)
    # religa o que ficou solto
    for volta in range(2):
        dono={j:i for i,js in L.items() for j in js}
        for j,p in enumerate(t):
            if j in dono: continue
            ant=max((x for x in dono if x<j),default=None); dep=min((x for x in dono if x>j),default=None)
            a=dono[ant] if ant is not None else -1; b=dono[dep] if dep is not None else len(W)
            alvo=[z for z in (a,b)]; cand=[]
            for i,w in enumerate(W):
                if i in L or w['s'] not in OK or p not in (artigo(W,i) if w['s']==3588 else OK[w['s']]): continue
                d=0 if min(a,b)<i<max(a,b) else min(abs(i-a),abs(i-b)); lim=6 if w['s'] not in (3588,) else 3
                if d<=lim: cand.append((d,abs(i/len(W)-j/len(t)),i))
            if cand: i=min(cand)[2]; L[i]=[j]; dono[j]=i; poe[W[i]['s']]+=1
    # artigo/preposição solta gruda na palavra seguinte; pronome colado (hífen) gruda no verbo
    dono={j:i for i,js in L.items() for j in js}; PQ=S('de do da dos das a o as os ao à aos às em no na nos nas um uma se por d’ que')
    for j in range(len(t)-1,-1,-1):
        if j in dono: continue
        if col[j] and j-1 in dono: dono[j]=dono[j-1]
        elif t[j] in PQ-{'que'} and j+1 in dono and not col[j+1] and (W[dono[j+1]]['s'] not in OK or t[j]=='d’'): dono[j]=dono[j+1]
    # "para que" fica inteiro com ἵνα; "tenho dito" fica inteiro com o verbo; "mim mesmo"; "enviar-vo-lo-ei"
    for j in range(len(t)):
        if t[j]=='que' and j and t[j-1]=='para' and j-1 in dono and W[dono[j-1]]['s']==2443: dono[j]=dono[j-1]
        if t[j] in S('ei á ão emos ia iam íamos eis ás') and col[j]:
            z=j
            while z and col[z]: z-=1
            if z in dono: dono[j]=dono[z]
        if j not in dono:
            if t[j] in S('tenho tens tem temos tendes têm tinha tinham tinhas tínheis tendo ter haja hajam tivesse tivessem tiver houver foi foram ser sido tenha tenham teria terá terem hão há hás hei haveis havia haviam fora fosse for forem é são era está estava estão sendo seja sejam será serão seríeis') and j+1 in dono and re.search(r'(d|t|rt|st)[oa]s?$',t[j+1]) and W[dono[j+1]]['m'].startswith('V'): dono[j]=dono[j+1]
            elif t[j] in S('mesmo mesma mesmos mesmas') and j-1 in dono: dono[j]=dono[j-1]
            elif t[j]=='coisas' and j-1 in dono: dono[j]=dono[j-1]
            elif t[j]=='vez' and j-1 in dono: dono[j]=dono[j-1]
            elif t[j] in S('outra segunda terceira primeira') and j+1 in dono and t[j+1]=='vez': dono[j]=dono[j+1]
            elif t[j] in S('modo maneira sorte causa isso') and j-1 in dono: dono[j]=dono[j-1]
            elif t[j]=='que' and j-1 in dono and t[j-1] in S('todo tudo até depois antes ainda aquele aqueles o os aquilo'): dono[j]=dono[j-1]
            elif t[j]=='que' and j+1 in dono and re.match(r'V-\w+P-',W[dono[j+1]]['m']): dono[j]=dono[j+1]
    # "Na verdade, na verdade": duas palavras para cada amém
    am=[i for i,w in enumerate(W) if w['s']==281]
    if len(am)==2:
        for j in range(len(t)-3):
            if t[j] in S('na em') and t[j+1]=='verdade' and t[j+2]==t[j] and t[j+3]=='verdade': dono[j]=dono[j+1]=am[0]; dono[j+2]=dono[j+3]=am[1]; break
        else:
            for j in range(len(t)-1):
                if t[j]=='em' and t[j+1]=='verdade': dono[j]=dono[j+1]=am[0]
    for j in range(len(t)-1): # d’Abraão, bem-aventurados
        if j not in dono and j+1 in dono and col[j+1] and (t[j]=='d’' or t[j]=='bem'): dono[j]=dono[j+1]
    # palavra repetida (nomes da genealogia, verbo igual): a primeira com a primeira, a segunda com a segunda
    grupos=defaultdict(list)
    for i,w in enumerate(W):
        if w['s'] not in OK and (k,i) not in TRAV: grupos[w['s']].append(i)
    for st,ix in grupos.items():
        if len(ix)<2: continue
        pt=Counter(raiz(t[j]) for j,i in dono.items() if i in ix and t[j] not in PQ)
        if not pt: continue
        r=pt.most_common(1)[0][0]; js=[j for j in range(len(t)) if raiz(t[j])==r]
        if len(js)!=len(ix): continue
        for j in [j for j,i in dono.items() if i in ix and raiz(t[j])!=r and t[j] not in PQ]: del dono[j]
        for j,i in zip(js,ix): dono[j]=i
        for j in range(len(t)-2,-1,-1):
            if dono.get(j) in ix and t[j] in PQ and j+1 in dono and not col[j+1]: dono[j]=dono[j+1] if dono[j+1] in ix else dono[j]
    L.clear()
    for j,i in sorted(dono.items()): L.setdefault(i,[]).append(j)
json.dump({k:{str(i):js for i,js in L.items()} for k,L in A.items()},open(O+NOME+'_ligas.json','w'))
print('tiradas',sum(tira.values()),'religadas',sum(poe.values()))
exec("out={}"+open('/home/claude/oficina/alinha3.py',encoding='utf-8').read().split("out={}")[1])
solto=[(k,x) for k in H for j,(x,_) in enumerate(toks(H[k])) if not any(j in js for js in A[k].values())]
json.dump(solto,open(O+NOME+'_solto.json','w'),ensure_ascii=False); cs=Counter(x.lower() for _,x in solto); print('soltas',len(solto),cs.most_common(40))
