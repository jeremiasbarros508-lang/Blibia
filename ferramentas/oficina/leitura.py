import unicodedata
VOG='αεηιουω'; M=dict(zip('αβγδεζηθικλμνξοπρστυφχψω','a b g d e z e th i k l m n x o p r s t y f kh ps o'.split()))
AG={'a':'á','e':'é','i':'í','o':'ó','u':'ú','y':'ý'}
def le(g):
    g=g.replace('’','')
    d=[]  # (letra, aspero, acento, trema)
    for c in unicodedata.normalize('NFD',g.lower()):
        if 'α'<=c<='ω' or c=='ς': d.append([c.replace('ς','σ'),False,False,False])
        elif c=='\u0314': d[-1][1]=True
        elif c in '\u0301\u0300\u0342': d[-1][2]=True
        elif c=='\u0308': d[-1][3]=True
    ja=False   # só o primeiro acento: o segundo é efeito da palavra seguinte
    for x in d:
        if x[2]: x[2]=not ja; ja=True
    r='';i=0;sil=0;h=any(x[1] for x in d[:2]) and d[0][0]!='ρ'
    while i<len(d):
        a,_,ac,_=d[i]; b=d[i+1] if i+1<len(d) else None
        if a in VOG and b and b[0] in 'ιυ' and a!=b[0] and not b[3] and not ac and (a+b[0]) in ('αι','ει','οι','υι','αυ','ευ','ου','ηυ'):
            x={'αι':'ai','ει':'ei','οι':'oi','υι':'ui','αυ':'au','ευ':'eu','ου':'u','ηυ':'eu'}[a+b[0]]; sil+=1
            if b[2]: x=(AG[x[0]]+x[1:])
            r+=x;i+=2;continue
        x=M[a]
        if a=='γ' and b and b[0] in 'γκξχ': x='n'
        if a in VOG: sil+=1; x=AG[x] if ac else x
        r+=x;i+=1
    if sil==1: r=''.join(c for c in unicodedata.normalize('NFD',r) if not unicodedata.combining(c))
    if h: r='h'+r
    return r
