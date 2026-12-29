# junta as lições escritas em oficina/licoes/NN.js nos quatro arquivos do app
import os,re,sys
D='/home/claude/oficina/licoes/'; R='/home/claude/blibia/dados/'
CAB='''// Lições de Mateus, capítulos {a} a {b}.
// Tudo que está entre “aspas curvas” é citação do texto bíblico e é conferido por ferramentas/conferir.mjs.
// O resto é explicação do app, não é Bíblia.
// b: [do versículo, ao versículo, título, explicação]
// q: [versículo, trecho, pergunta, [certa, errada, errada], explicação]
// k: [versículo, trecho, palavra que some, [três erradas], explicação]
window.LAMPADA = window.LAMPADA || {{}}; LAMPADA.licoes = LAMPADA.licoes || {{}}; LAMPADA.licoes.MAT = LAMPADA.licoes.MAT || [];
LAMPADA.licoes.MAT.push(
'''
tem=[]
for p,(a,b) in enumerate([(1,7),(8,14),(15,21),(22,28)],1):
    partes=[]
    for c in range(a,b+1):
        f=D+f'{c:02d}.js'
        if os.path.exists(f): partes.append(open(f,encoding='utf-8').read().strip().rstrip(',')); tem.append(c)
    open(R+f'mateus-licoes-{p}.js','w',encoding='utf-8').write(CAB.format(a=a,b=b)+',\n\n'.join(partes)+'\n);\n')
print('lições prontas:',tem)
