# mostra capítulos na grafia de hoje: python3 ler.py 5 6 7
import json,sys
H=json.load(open('/home/claude/oficina/mateus_hoje.json'))
for c in map(int,sys.argv[1:]):
    print(f'== {c}'); print(' '.join(f'[{v}] '+H[f'{c}:{v}'] for v in range(1,200) if f'{c}:{v}' in H))
