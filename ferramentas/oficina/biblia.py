# Bíblia de 1911 inteira (texto e notas de referência) e a chave que ignora a grafia antiga
import re,unicodedata,json,os,pickle
_c='/home/claude/oficina/biblia.pkl'
LIV={'GEN':'Gênesis','EXO':'Êxodo','LEV':'Levítico','NUM':'Números','DEU':'Deuteronômio','JOS':'Josué','JDG':'Juízes','RUT':'Rute','1SA':'1 Samuel','2SA':'2 Samuel','1KI':'1 Reis','2KI':'2 Reis','1CH':'1 Crônicas','2CH':'2 Crônicas','EZR':'Esdras','NEH':'Neemias','EST':'Ester','JOB':'Jó','PSA':'Salmos','PRO':'Provérbios','ECC':'Eclesiastes','SNG':'Cantares','ISA':'Isaías','JER':'Jeremias','LAM':'Lamentações','EZK':'Ezequiel','DAN':'Daniel','HOS':'Oseias','JOL':'Joel','AMO':'Amós','OBA':'Obadias','JON':'Jonas','MIC':'Miqueias','NAM':'Naum','HAB':'Habacuque','ZEP':'Sofonias','HAG':'Ageu','ZEC':'Zacarias','MAL':'Malaquias','MAT':'Mateus','MRK':'Marcos','LUK':'Lucas','JHN':'João','ACT':'Atos','ROM':'Romanos','1CO':'1 Coríntios','2CO':'2 Coríntios','GAL':'Gálatas','EPH':'Efésios','PHP':'Filipenses','COL':'Colossenses','1TH':'1 Tessalonicenses','2TH':'2 Tessalonicenses','1TI':'1 Timóteo','2TI':'2 Timóteo','TIT':'Tito','PHM':'Filemom','HEB':'Hebreus','JAS':'Tiago','1PE':'1 Pedro','2PE':'2 Pedro','1JN':'1 João','2JN':'2 João','3JN':'3 João','JUD':'Judas','REV':'Apocalipse'}
if os.path.exists(_c): B,N=pickle.load(open(_c,'rb'))
else:
    s=open('/home/claude/fontes/por-arc1911.usfx.xml',encoding='utf-8').read(); B={};N={}
    for m in re.finditer(r'<v id="[^"]*" bcv="([^"]+)" />(.*?)<ve />',s,re.S):
        x=m[2]; N[m[1]]=[re.sub(r'<[^>]+>','',n).strip() for n in re.findall(r'<f [^>]*>(.*?)</f>',x,re.S)]
        x=re.sub(r'<f [^>]*>.*?</f>','',x,flags=re.S); x=re.sub(r'<s style.*?</s>','',x,flags=re.S); B[m[1]]=re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',x)).strip()
    pickle.dump((B,N),open(_c,'wb'))
def chave(s):
    s=s.lower().replace('’','').replace("'",'').replace('-',''); s=s.replace('ç','s')
    s=''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c)); s=re.sub(r'[^a-z0-9 ]+',' ',s)
    s=s.replace('ph','f').replace('th','t').replace('chr','cr').replace('rh','r').replace('y','i').replace('k','c').replace('w','v')
    s=re.sub(r'(?<![cln])h','',s); s=s.replace('sc','s') if False else re.sub(r'sc(?=[ei])','s',s); s=re.sub(r'x?c(?=[ei])','s',s); s=s.replace('scu','scu').replace('sch','sc').replace('nct','nt').replace('gn','n').replace('cs','s').replace('ss','s').replace('betlehem','belem').replace('betleem','belem').replace('faxa','faixa').replace('gd','d'); s=re.sub(r'(?<=[aeiou])[dbt]\b','',s); s=re.sub(r'(?<=[aeiou])[cp](?=t)','',s); s=re.sub(r'mp(?=t)','n',s); s=re.sub(r'gn','n',s) if False else s
    s=s.replace('z','s').replace('mn','n').replace('m','n').replace('j','g'); s=re.sub(r'([a-z])\1+',r'\1',s); s=s.replace('e','i').replace('o','u'); s=re.sub(r'([a-z])\1+',r'\1',s)
    return re.sub(r'\s+',' ',s).strip()
if __name__=='__main__':
    print(len(B),sum(len(x) for x in N.values()),B['EXO.25.8'],'|',B['GEN.1.1'],'|',N['JHN.1.1'],N['JHN.1.14'])
    from collections import Counter
    c=Counter(a for k in N if k.startswith('JHN') for n in N[k] for a in re.findall(r'(?:[IVX]+ )?[A-ZÁÉÍÓÚa-záéíóúãõç]+\.?(?= ?\d)',n)); print(c)
    H=json.load(open('/home/claude/oficina/joao_hoje.json')); print('chave ok em',sum(chave(H[k])==chave(B['JHN.'+k.replace(':','.')]) for k in H),'de',len(H)); print([ (k,) for k in H if chave(H[k])!=chave(B['JHN.'+k.replace(':','.')])][:60])
