# Separa o Textus Receptus do arquivo da STEP Bible e monta os pares grego/Almeida do Novo Testamento
import re,json,unicodedata,sys
F='/home/claude/fontes/orig/'
LIV={'Mat':'MAT','Mrk':'MRK','Luk':'LUK','Jhn':'JHN','Act':'ACT','Rom':'ROM','1Co':'1CO','2Co':'2CO','Gal':'GAL','Eph':'EPH','Php':'PHP','Col':'COL','1Th':'1TH','2Th':'2TH','1Ti':'1TI','2Ti':'2TI','Tit':'TIT','Phm':'PHM','Heb':'HEB','Jas':'JAS','1Pe':'1PE','2Pe':'2PE','1Jn':'1JN','2Jn':'2JN','3Jn':'3JN','Jud':'JUD','Rev':'REV'}
NT={}
for f in ('tagnt.txt','tagnt2.txt'):
    for l in open(F+f,encoding='utf-8'):
        m=re.match(r'^(\w{3})\.(\d+)\.(\d+)(\S*?)#(\d+)=(\S+)\t',l)
        if not m or m[1] not in LIV: continue
        c=l.rstrip('\n').split('\t'); g=c[1]; st=c[3]; dic=c[4]; es=c[8] if len(c)>8 else ''; en=c[2]
        if not re.search(r'\bTR',c[5]):
            v=None
            for alt in re.split(r'\s*¦\s*',c[6]):
                q=re.match(r'^(\S+) \([A-Za-z]+=([^)]*)\) (.*?) - (\S+=\S+) in: (.*)$',alt.strip())
                if q and re.search(r'\bTR',q[5]): v=q; break
            if not v: continue
            g,en,st=v[1],v[3],v[4]; dic=''; es=''
        g=re.sub(r'\s*\([^)]*\)\s*$','',g).strip()
        s=re.search(r'G(\d{4})',st.split('«')[-1]); mor=st.split('=')[-1]
        NT.setdefault((LIV[m[1]],int(m[2]),int(m[3])),[]).append({'g':g,'s':int(s[1]) if s else 0,'m':mor,'l':dic.split('=')[0],'es':es,'en':en})
J={f'{c}:{v}':w for (b,c,v),w in NT.items() if b=='JHN'}
json.dump(J,open('/home/claude/oficina/joao_grego_bruto.json','w'),ensure_ascii=False)
json.dump({f'{b}.{c}.{v}':w for (b,c,v),w in NT.items()},open('/home/claude/oficina/nt_grego.json','w'),ensure_ascii=False)
if __name__=='__main__':
    print('versículos NT:',len(NT),'| João:',len(J),'versículos,',sum(map(len,J.values())),'palavras,',len({w['s'] for v in J.values() for w in v}),'verbetes')
    sem=[(k,w['g']) for k,v in J.items() for w in v if not w['s']]; print('sem número:',sem[:5])
    print(' '.join(w['g'] for w in J['1:18'])); print(' '.join(w['g'] for w in J['7:8'])); print(' '.join(w['g']+'/'+w['es'] for w in J['1:14']))
