import re, unicodedata, pickle
IDX=pickle.load(open('/home/claude/oficina/dic.pkl','rb'))
def sk(s):
    d=unicodedata.normalize('NFD',s); return unicodedata.normalize('NFC',''.join(c for c in d if c not in '\u0300\u0301\u0302'))
REG=[(r'ph','f'),(r'th','t'),(r'rh','r'),(r'y','i'),(r'll','l'),(r'mm','m'),(r'nn','n'),(r'pp','p'),(r'tt','t'),(r'ff','f'),(r'dd','d'),(r'gg','g'),(r'bb','b'),
(r'cc','c'),(r'cç','ç'),(r'ct','t'),(r'pt','t'),(r'pç','ç'),(r'mpt','nt'),(r'mpç','nç'),(r'gm','m'),(r'gn','n'),(r'mn','n'),(r'sc','c'),(r'chr','cr'),(r'ch(?=[aou])','c'),(r'ch(?=[ei])','qu'),(r'ch(?=[lrt])','c'),(r'ch$','que'),
(r'ae$','ai'),(r'aes$','ais'),(r'oe$','oi'),(r'oes$','ois'),(r'ue$','ui'),(r'ues$','uis'),(r'eo$','eu'),(r'eos$','eus'),(r'io$','iu'),
(r'(?<=[aeiou])h(?=[aeiou])',''),(r'z$','s'),(r's$','z'),(r'^e(?=[gd])','i'),(r'^h',''),(r'^(?=[aeiou])','h'),(r'm(?=[svtfqdnl])','n'),(r'^s(?=c)',''),
(r'resus','ressus'),(r'z(?=[aeiou])','s'),(r's(?=[aeiou])','z'),(r'ss','ç'),(r'ç','ss'),(r'x','cs'),(r'crea','cria'),(r'loga','luga'),(r'simil','semel'),(r'ão$','am'),(r'am$','ão'),(r'oa','ua'),(r'oe','ue'),(r'qu(?=a)','c'),(r'qua','ca'),(r'e(?=[aou])','i'),(r'i(?=[aou])','e'),(r'k','c'),(r'k','qu'),(r'w','v')]
REG=[(re.compile(a),b) for a,b in REG]
def cand(w,maxn=5):
    lvl=[sk(w)]; seen=set(lvl)
    for n in range(maxn+1):
        hits=[]
        for x in lvl:
            for f in IDX.get(x,()):
                if f not in hits: hits.append(f)
        if hits: return n,hits
        nx=[]
        for x in lvl:
            for r,b in REG:
                y=r.sub(b,x)
                if y!=x and len(y)>1 and y not in seen: seen.add(y); nx.append(y)
        lvl=nx
        if len(seen)>60000: break
    return None,[]
def existe(w): return w in IDX.get(sk(w.lower()),()) or w.lower() in IDX.get(sk(w.lower()),())
