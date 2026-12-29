# qual livro está sendo preparado: LIVRO=mateus python3 …
import os
T={'mateus':('MAT','MT.UTR',39,'Mateus','Evangelho de Mateus'),'marcos':('MRK','MR.UTR',40,'Marcos','Evangelho de Marcos'),'lucas':('LUK','LU.UTR',41,'Lucas','Evangelho de Lucas'),'joao':('JHN','JOH.UTR',42,'João','Evangelho de João'),'atos':('ACT','AC.UTR',43,'Atos','Atos dos Apóstolos'),'romanos':('ROM','RO.UTR',44,'Romanos','Carta aos Romanos')}
NOME=os.environ.get('LIVRO','mateus'); COD,UTR,IDX,TIT,INTEIRO=T[NOME]
O='/home/claude/oficina/'; R='/home/claude/blibia/'; F='/home/claude/fontes/'
