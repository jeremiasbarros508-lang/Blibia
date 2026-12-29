import sys
def sub(f,pares,livro='mateus'):
    p=f'/home/claude/blibia/fonte/{livro}/{f}.txt'; s=open(p,encoding='utf-8').read()
    for a,b in pares:
        if s.count(a)!=1: print('!!',f,s.count(a),a[:70])
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
