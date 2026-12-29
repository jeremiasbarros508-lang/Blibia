# grava dados/<livro>-texto.js e ferramentas/grafia/<livro>.json (a tabela com que o conferidor refaz o texto)
import json,re,sys,hashlib,unicodedata,importlib,os
sys.path.insert(0,'/home/claude/oficina')
from livro import *
g=importlib.import_module('grafia_'+NOME)
J=json.load(open(F+f'{NOME}1911.json')); N={k:g.atualiza(k,v) for k,v in J.items()}
json.dump(N,open(O+f'{NOME}_hoje.json','w'),ensure_ascii=False,indent=0)
P=re.compile(r'^((?:(?!’)[\W_])*)(.*?)((?:(?!’)[\W_])*)$',re.S)
so=lambda s: ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if c.isalpha())
conf={}
for k in J:
    t=J[k]
    if k in g.CORRECOES: a,b,_,_=g.CORRECOES[k]; assert t.count(a)==1; t=t.replace(a,b)
    a=t.split(' '); b=N[k].split(' '); j=0
    for i,x in enumerate(a):
        y=b[j]; resta=(len(b)-j)-(len(a)-i)
        if resta>0 and j+1<len(b) and (so(y+b[j+1])==so(x) or so(x).startswith(so(y)) and so(x)!=so(y)): y+=' '+b[j+1]; j+=1
        j+=1
        mx,my=P.match(x),P.match(y); assert (mx[1],mx[3])==(my[1],my[3]),(k,x,y)
        conf.setdefault(mx[2],{}).setdefault(my[2],[]).append(k)
    assert j==len(b),(k,j,len(b))
geral={}; exc={}
for a,d in conf.items():
    o=sorted(d,key=lambda z:-len(d[z]))
    if a!=o[0]: geral[a]=o[0]
    for z in o[1:]:
        for k in d[z]: exc.setdefault(k,{})[a]=z
print('formas trocadas:',len(geral),'| só neste versículo:',exc)
sha=hashlib.sha256('\n'.join(f'{k} {v}' for k,v in J.items()).encode()).hexdigest()
out={'sobre':f'Cada palavra de {TIT} que muda de grafia, da edição de 1911 para hoje. O conferidor refaz o texto com esta tabela e compara com o do app.','sha256_do_texto_de_1911':sha,'palavras':dict(sorted(geral.items(),key=lambda x:x[0].lower())),'so_neste_versiculo':exc}
os.makedirs(R+'ferramentas/grafia',exist_ok=True)
novo=json.dumps(out,ensure_ascii=False,indent=1)+'\n'; open(R+f'ferramentas/grafia/{NOME}.json','w',encoding='utf-8').write(novo)
caps=[];org=[]; nc=max(int(k.split(':')[0]) for k in J)
for c in range(1,nc+1):
    n=max(int(k.split(':')[1]) for k in J if k.startswith(f'{c}:')); caps.append([N[f'{c}:{v}'] for v in range(1,n+1)]); org.append([J[f'{c}:{v}'] for v in range(1,n+1)])
cor=[{'v':k,'de':a,'para':b,'hoje':h,'por':m} for k,(a,b,h,m) in sorted(g.CORRECOES.items(),key=lambda x:tuple(map(int,x[0].split(':'))))]
bloco=lambda nome,l: f'"{nome}":[\n'+',\n'.join('['+',\n'.join(json.dumps(x,ensure_ascii=False) for x in c)+']' for c in l)+']'
txt=f'// {INTEIRO}, Almeida Revista e Corrigida (Lisboa, 1911), domínio público.\n// "orig" é o texto como está no arquivo de origem. "hoje" são as mesmas palavras com a grafia atual e as correções da lista.\n// Não edite à mão: ferramentas/conferir.mjs acusa qualquer diferença.\nwindow.LAMPADA=window.LAMPADA||{{}};LAMPADA.texto=LAMPADA.texto||{{}};\nLAMPADA.texto.{COD}={{"nome":"{TIT}","edicao":"Almeida Revista e Corrigida, Lisboa, 1911",\n"correcoes":'+json.dumps(cor,ensure_ascii=False)+',\n'+bloco('hoje',caps)+',\n'+bloco('orig',org)+'};\n'
open(R+f'dados/{NOME}-texto.js','w',encoding='utf-8').write(txt); print(R+f'dados/{NOME}-texto.js',len(txt.encode())//1024,'KB',nc,'capítulos')
