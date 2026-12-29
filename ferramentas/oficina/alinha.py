import re,json,unicodedata,subprocess,os,sys
from collections import Counter,defaultdict
import snowballstemmer
import sys
sys.path.insert(0,'/home/claude/oficina')
from livro import *
sys.path.insert(0,'/home/claude/oficina')
ST=snowballstemmer.stemmer('portuguese')
AC={'αγαλλιασθηναι':'ἀγαλλιασθῆναι','ανεπεσον':'ἀνέπεσον','αρραφοσ':'ἄρραφος','δαβιδ':'Δαβίδ','διηγειρετο':'διηγείρετο','εικοσιπεντε':'εἰκοσιπέντε','επαυτοφωρω':'ἐπαυτοφώρῳ','επεσον':'ἔπεσον','ερευνατε':'ἐρευνᾶτε','ερευνησον':'ἐρεύνησον','εταρασσεν':'ἐτάρασσεν','καπερναουμ':'Καπερναούμ','μωσεωσ':'Μωσέως','μωση':'Μωσῇ','μωσησ':'Μωσῆς','οψει':'ὄψει','παραληψομαι':'παραλήψομαι','πεντηκοντατριων':'πεντηκοντατριῶν','ποιωμεν':'ποιῶμεν','προσποιουμενοσ':'προσποιούμενος','σαμαρειται':'Σαμαρεῖται','σαμαρειταισ':'Σαμαρείταις','σαμαρειτησ':'Σαμαρείτης','σαμαρειτιδοσ':'Σαμαρείτιδος','σαμαρειτισ':'Σαμαρεῖτις','σαμαρειτων':'Σαμαρειτῶν','τεσσαρακοντα':'τεσσαράκοντα','τετηρηκασιν':'τετηρήκασιν','χθεσ':'χθές','ωκοδομηθη':'ᾠκοδομήθη'}
AC.update({'αραγε':'ἄραγε','ασα':'Ἀσά','αφοριει':'ἀφοριεῖ','αχειμ':'Ἀχείμ','βαρ':'Βάρ','βαττολογησητε':'βαττολογήσητε','βοοζ':'Βοόζ','γεθσημανη':'Γεθσημανῆ','δανεισασθαι':'δανείσασθαι','ειργασατο':'εἰργάσατο','εισελθετε':'εἰσέλθετε','εκατονταρχω':'ἑκατοντάρχῳ','εκδοσεται':'ἐκδόσεται','εκπληττεσθαι':'ἐκπλήττεσθαι','ελιακειμ':'Ἐλιακείμ','εννατην':'ἐννάτην','εννατησ':'ἐννάτης','εννενηκονταεννεα':'ἐννενηκονταεννέα','εξεδοτο':'ἐξέδοτο','εξηλθετε':'ἐξήλθετε','επεκαθισαν':'ἐπεκάθισαν','ερραπισαν':'ἐρράπισαν','ηλθετε':'ἤλθετε','ιδεα':'ἰδέα','κακεινοισ':'κἀκείνοις','κανανιτησ':'Κανανίτης','καταναθεματιζειν':'καταναθεματίζειν','λαμα':'λαμά','ληψονται':'λήψονται','μαμμωνα':'μαμμωνᾷ','ματθαιον':'Ματθαῖον','ματθαιοσ':'Ματθαῖος','μηγε':'μήγε','νεφθαλειμ':'Νεφθαλείμ','παρελθετω':'παρελθέτω','πραοσ':'πρᾷος','προεφητευσαμεν':'προεφητεύσαμεν','προεφητευσαν':'προεφήτευσαν','σολομωντα':'Σολομῶντα','σπειραντι':'σπείραντι','ταμιειον':'ταμιεῖον','τετραρχησ':'τετράρχης','ωβηδ':'Ὠβήδ'})
sa=lambda s: ''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c))
def norm(w): # grafia de 1911 e de hoje caem na mesma forma
    w=sa(w.lower()).replace('’','')
    for a,b in (('ph','f'),('th','t'),('rh','r'),('chr','cr'),('y','i'),('sc','c') if w.startswith('sc') else ('\0','')): w=w.replace(a,b)
    w=re.sub(r'([bcdfglmnprstz])\1',r'\1',w); w=re.sub(r'([ao])e(s?)$',r'\1i\2',w); w=re.sub(r'eo(s?)$',r'eu\1',w); w=re.sub(r'z$','s',w); w=re.sub(r'gm','m',w); w=re.sub(r'ct','t',w); w=re.sub(r'pt','t',w)
    return w
def toks(t): # devolve [(texto, colado_ao_anterior)]
    r=[]
    for p in t.replace('—',' ').split():
        p=re.sub(r'^[^\w]+|[^\w]+$','',p)
        if not p: continue
        q=re.match(r"^([dnmltDNMLT]’|[dD]’)(\w.*)$",p); ini=[q[1],q[2]] if q else [p]
        s=[x for a in ini for x in a.split('-') if x]
        for i,x in enumerate(s): r.append((x,i>0))
    return r
raiz=lambda w: (lambda n: ST.stemWord(n) if len(n)>4 else n)(norm(w))
# grego: número + caso para artigo e pronomes
def gk(w):
    s=w['s']
    if s in (3588,846,1473,4771,3165,3427,3450,1691,1698,1700,4671,4675,4571,5210,5213,5216,5209,2249,2254,2257,2248,3778,1565,3739): return f"{s}{w['m'][:1]}{re.sub(r'.*-','',w['m'])[-3:]}"
    return str(s)
X=open('/home/claude/fontes/por-arc1911.usfx.xml',encoding='utf-8').read(); X=re.sub(r'<f .*?</f>','',X,flags=re.S)
P={}
for b in re.finditer(r'<book id="(\w+)".*?</book>',X,re.S):
    for m in re.finditer(r'<v id="(\d+)" bcv="([^"]+)" ?/>(.*?)<ve ?/>',b[0],re.S): P[m[2]]=re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',m[3])).strip()
NT=json.load(open('/home/claude/oficina/nt_grego.json')); TR=json.load(open(O+NOME+'_tr.json')); H=json.load(open(O+NOME+'_hoje.json'))
for v in TR.values():
    for x in v:
        if x['g'] in AC: x['g']=AC[x['g']]
json.dump(TR,open(O+NOME+'_tr.json','w'),ensure_ascii=False)
if __name__=='__main__':
    pares=[('J',k,TR[k],toks(H[k])) for k in H]+[('N',k,NT[k],toks(P[k])) for k in NT if k in P and not k.startswith(COD)]
    print('pares',len(pares)); os.makedirs('/tmp/al',exist_ok=True)
    with open('/tmp/al/g','w') as g, open('/tmp/al/p','w') as p:
        for _,_,a,b in pares: g.write(' '.join(gk(w) for w in a)+'\n'); p.write(' '.join(raiz(x) for x,_ in b)+'\n')
    from eflomal import Aligner
    Aligner(model=3,n_samplers=5).align(open('/tmp/al/g'),open('/tmp/al/p'),links_filename_fwd='/tmp/al/fwd',links_filename_rev='/tmp/al/rev',quiet=True)
    n=len(H); L=lambda f:[{tuple(map(int,z.split('-'))) for z in l.split()} for l in open(f)][:n]
    F,R=L('/tmp/al/fwd'),L('/tmp/al/rev'); out={}
    for (_,k,a,b),f,r in zip(pares,F,R):
        inter=f&r; uni=f|r; A=set(inter); viz=[(-1,0),(0,-1),(1,0),(0,1),(-1,-1),(-1,1),(1,-1),(1,1)]
        mud=True
        while mud:
            mud=False
            for (i,j) in sorted(A):
                for di,dj in viz:
                    q=(i+di,j+dj)
                    if q in uni and q not in A and (all(x!=q[0] for x,_ in A) or all(y!=q[1] for _,y in A)): A.add(q); mud=True
        for q in sorted(uni):
            if q not in A and all(x!=q[0] for x,_ in A) and all(y!=q[1] for _,y in A): A.add(q)
        out[k]=sorted(A)
    json.dump(out,open(O+NOME+'_alinha0.json','w'))
    tot=sum(len(TR[k]) for k in H); lig=sum(len({i for i,_ in out[k]}) for k in H); print('palavras gregas',tot,'ligadas',lig)
    for k in ('1:18','4:7'):
        t=toks(H[k]); d=defaultdict(list); [d[i].append(t[j][0]) for i,j in out[k]]
        print(k,' | '.join(f"{w['g']}={' '.join(d[i]) or '-'}" for i,w in enumerate(TR[k])))
