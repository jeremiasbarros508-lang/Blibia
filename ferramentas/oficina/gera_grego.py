# grava dados/<livro>-grego.js (palavra por palavra) e as referências da edição de 1911
import json,re,sys
from collections import Counter
sys.path.insert(0,'/home/claude/oficina')
from livro import *
from leitura import le
from biblia import B,N,LIV
L=json.load(open(O+'lex.json')); G=json.load(open(O+NOME+'_grego.json')); D={}
for p in re.sub(r'(?m)^#.*$','',open(R+'fonte/dicionario-grego.txt',encoding='utf-8').read()).split('|'):
    n,s=p.strip().split(':',1); D[int(n)]=s
lim=lambda g: re.sub(r'[;·,.\u037e\u0387]+$','',g)
ESP={3588:'ὁ',4771:'σύ',1473:'ἐγώ',1492:'οἶδα',2046:'λέγω',2228:'ἤ',5315:'φαγεῖν',1510:'εἰμί',1086:'Γεργεσηνός'}
LG=json.load(open(O+NOME+'_ligas.json'))
def faixa(js):
    r=[]
    for j in js:
        if r and j==r[-1][1]+1: r[-1][1]=j
        else: r.append([j,j])
    return ','.join(str(a) if a==b else f'{a}-{b}' for a,b in r)
ACERTO={'κατειχετο':'κατείχετο','Γαββαθα':'Γαββαθᾶ','Γολγοθα':'Γολγοθᾶ','ραββουνι':'ῥαββουνί','μαρία':'Μαρία','μαρίαν':'Μαρίαν','ἰησοῦ':'Ἰησοῦ','βεελζεβουβ':'Βεελζεβούβ','ναζαρεθ':'Ναζαρέθ','βηθσαιδα':'Βηθσαϊδά','σαβαχθανι':'σαβαχθανί','αὐτου':'αὐτοῦ','ηλι':'Ἠλί','βεελζεβουβ':'Βεελζεβοὺβ'}
c=Counter(x[3] for v in G.values() for x in v); formas={}; lem={}; V={}
for k,v in G.items():
    ch,ve=map(int,k.split(':')); s=[]
    for n,(g,l,p,st,m) in enumerate(v):
        g=lim(g); g=ACERTO.get(g,g); f=(g,le(g).capitalize() if g[0].isupper() else le(g),st); i=formas.setdefault(f,len(formas)); js=LG[k].get(str(n)); s.append(f"{i}:{faixa(js)}" if js else str(i))
        if st not in lem:
            gg=ESP.get(st) or L[str(st)][0].split(',')[0].split(' ')[0]; tipo=L[str(st)][1]
            sent=D.get(st) or ('nome de lugar' if tipo.endswith('-L') or tipo.endswith('-LG') or st==962 else 'título do imperador de Roma' if st==2541 else 'nome de pessoa')
            r=le(gg); lem[st]=[gg,r.capitalize() if gg[0].isupper() else r,sent,c[st]]
    V.setdefault(ch,{})[ve]='|'.join(s)
out={'formas':[list(f) for f in formas],'lemas':lem,'v':[[V[ch][x] for x in sorted(V[ch])] for ch in sorted(V)]}
t='/* Grego de '+TIT+' palavra por palavra. Gerado por ferramentas/oficina; não editar à mão.\n   Texto: Textus Receptus (domínio público, arquivo de Maurice A. Robinson). Acentos, análise e números: STEP Bible, www.STEPBible.org, CC BY 4.0.\n   Adaptado: ligação com as palavras da Almeida, leitura em português e sentidos em português feitos para este app. */\n(window.LAMPADA=window.LAMPADA||{}).grego=Object.assign(window.LAMPADA.grego||{},{'+COD+':'+json.dumps(out,ensure_ascii=False,separators=(',',':'))+'});\n'
open(R+f'dados/{NOME}-grego.js','w',encoding='utf-8').write(t)
nao=[n for n in D if n not in lem]; print('formas',len(formas),'lemas',len(lem),'KB',len(t.encode())//1024)
# referências da edição de 1911
AB=dict(zip('Gen Exo Lev Num Deu Jos Jui Rut ISam IISam IReis IIReis IChr IIChr Esd Neh Est Job Psa Pro Ecc Can Isa Jer Lam Eze Dan Ose Joel Amós Oba Jon Miq Nah Hab Sof Agg Zac Mal Mat Mar Luc João Act Rom ICor IICor Gal Eph Phi Col IThe IIThe ITim IITim Tito Phm Heb Thi IPed IIPed IJoão IIJoão IIIJoão Jud Apo'.split(),LIV))
AB['Ruth']='RUT'; UM={'OBA','PHM','2JN','3JN','JUD'}  # livros de um capítulo só
refs={};ruim=[]
for k in B:
    if not k.startswith(COD+'.'): continue
    r=[]; ch0=int(k.split('.')[1])
    for n in N[k]:
        liv=COD;cap=ch0
        for m in re.finditer(r'(?:((?:I{1,3} )?(?:[A-ZÁÉÍÓÚ][a-záéíóúã]+|cap|ver))\.? ?)?(\d+)(?:\.(\d+))?(?:-(\d+))?',n):
            a,x,y,z=m.groups()
            if a:
                a=a.replace(' ','')
                if a=='cap': liv=COD
                elif a=='ver': liv=COD; cap=ch0
                elif a in AB: liv=AB[a]
                else: ruim.append((k,a,n)); continue
            if y: cap=int(x); ve=int(y)
            else:
                ve=int(x)
                if liv in UM: cap=1
            ref=f'{liv}.{cap}.{ve}'
            if ref in B and ref!=k: r.append(ref)
            elif ref not in B: ruim.append((k,ref,n))
    r+={'JHN.6.31':['PSA.78.24','PSA.78.25'],'JHN.8.44':['JUD.1.6'],'JHN.21.24':['3JN.1.12'],'MAT.6.11':['PRO.30.8'],'MAT.7.22':['NUM.24.4'],'MAT.23.37':['2CH.24.21'],'MAT.16.28':['MRK.9.1']}.get(k,[])   # números trocados na impressão de 1911
    refs[k]=list(dict.fromkeys(r))
print('refs',sum(map(len,refs.values())),'sem achar',len(ruim),ruim[:12])
json.dump(refs,open(R+f'fonte/referencias-1911-{NOME}.json','w'),separators=(',',':'),ensure_ascii=False)
cont={}
for k in B: l,c1,v1=k.split('.'); cont.setdefault(l,{}); cont[l][int(c1)]=max(cont[l].get(int(c1),0),int(v1))
json.dump({l:[cont[l][i] for i in sorted(cont[l])] for l in cont},open(R+'ferramentas/versiculos.json','w'),separators=(',',':'))
