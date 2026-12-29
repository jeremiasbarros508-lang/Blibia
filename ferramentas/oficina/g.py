# mostra o grego de um versículo com a leitura: python3 g.py 8:25 10:3
import json,sys
G=json.load(open('/home/claude/oficina/mateus_grego.json'))
for r in sys.argv[1:]: print(r,' '.join(f"{x[0]}/{x[1]}" for x in G[r]))
