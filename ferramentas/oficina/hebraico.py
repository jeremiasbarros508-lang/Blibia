# confere cada palavra hebraica: existe no dicionário (TBESH) e está mesmo no versículo indicado (Open Scriptures Hebrew Bible)
import re,sys
A=dict(GEN='Gen',EXO='Exod',LEV='Lev',NUM='Num',DEU='Deut',JOS='Josh',JDG='Judg',NEH='Neh',JOB='Job',PSA='Ps',PRO='Prov',ECC='Eccl',ISA='Isa',JER='Jer',EZK='Ezek',DAN='Dan',HOS='Hos',JOL='Joel',AMO='Amos',MIC='Mic',HAB='Hab',ZEC='Zech',MAL='Mal'); A['1SA']='1Sam';A['2SA']='2Sam';A['1KI']='1Kgs';A['2KI']='2Kgs';A['JON']='Jonah';A['RUT']='Ruth'
T={}
for l in open('/home/claude/fontes/orig/tbesh.txt',encoding='utf-8'):
    p=l.split('\t'); m=re.match(r'H0*(\d+)([A-Za-z]?)$',p[0])
    if m and len(p)>6: T.setdefault(int(m[1]),(p[3],p[4],p[6]))
X={}
def lem(l,c,v):
    if l not in X: X[l]=open(f'/home/claude/fontes/oshb/{A[l]}.xml',encoding='utf-8').read()
    m=re.search(rf'<verse osisID="{A[l]}\.{c}\.{v}">(.*?)</verse>',X[l],re.S); return [(re.findall(r'\d+',a),re.sub(r'<[^>]+>|/','',b)) for a,b in re.findall(r'<w [^>]*lemma="([^"]+)"[^>]*>(.*?)</w>',m[1])] if m else []
out=[];ruim=[]
for l in open('/home/claude/oficina/heb_lista.txt',encoding='utf-8'):
    if not l.strip(): continue
    k,s,sent,onde,esc=([x.strip() for x in l.split('|')]+[''])[:5]; s=int(s); ref,alt=(onde.split('=')+[None])[:2]; L,c,v=ref.split('.')
    if alt: c,v=alt.split('.')
    ach=[f for a,f in lem(L,c,v) if str(s) in a]
    if not ach: ruim.append((k,onde,T.get(s)))
    out.append((k,esc or T[s][0].replace('\u05ab',''),s,sent,ref,T[s][1],ach[:1]))
json=None
if '-v' in sys.argv: print(' · '.join(f"{o[0]}={o[1]}[{o[5]}]" for o in out))
print('não achadas:',ruim)
b={r[0] for r in ruim}
open('/home/claude/blibia/fonte/hebraico.txt','w',encoding='utf-8').write('# Palavras hebraicas conferidas, para usar no comentário: leitura | escrita | número de Strong | sentido | onde está\n# Escrita e número: STEP Bible (TBESH), CC BY 4.0. Presença no versículo conferida na Open Scriptures Hebrew Bible.\n'+'\n'.join(f"{o[0]} | {o[1]} | H{o[2]} | {o[3]} | {o[4]}" for o in out if o[0] not in b)+'\n')
