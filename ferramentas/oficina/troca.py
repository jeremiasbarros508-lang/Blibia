# troca o corpo de um comentário de Mateus, deixando título e referências: troca({'8:23': 'novo texto', ...})
import re
def troca(d):
    por={}
    for k,v in d.items(): por.setdefault(k.split(':')[0].zfill(2),[]).append((k,v))
    for c,l in por.items():
        q=f'/home/claude/blibia/fonte/mateus/{c}.txt'; s=open(q,encoding='utf-8').read()
        for k,v in l:
            m=re.search(rf'(?m)^{re.escape(k)} [^\n]*\n(.*?)(?=^> )',s,re.S); assert m,k
            assert '\n##' not in m.group(0),('tem subtítulo',k)
            s=s[:m.start(1)]+v.strip()+'\n'+s[m.end(1):]
        open(q,'w',encoding='utf-8').write(s)
