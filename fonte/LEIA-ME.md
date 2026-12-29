# Como o comentário é escrito

Um arquivo por capítulo em `fonte/mateus/` e `fonte/joao/`. Cada versículo começa com o número e um título curto:

```
1:14 O Verbo armou a tenda entre nós
“Se fez carne” é forte: {sarx|carne, ser humano frágil} é o ser humano de verdade.
## Em hebraico
Nela, esse verbo traduz {h:shakán}, morar. É o verbo de Êxodo 25:8: “habitarei no meio deles”.
> Êxodo 25:8; Êxodo 40:34; 1 Timóteo 3:16
```

- Cada linha é um parágrafo. `## ` abre uma parte com título. `> ` lista as referências de “Veja também”.
- `{sarx}`: palavra grega que está no versículo, escrita como se lê, com ou sem acento. Vale a forma do versículo ou a do dicionário. O que vem depois da barra é o sentido que aparece na aba Original, e a palavra fica em destaque.
- `{sarx@3:6}`: palavra que está em outro versículo do mesmo livro.
- `{=skené}`: forma do dicionário. Palavra que não aparece no livro vai antes para `grego-extra.txt`.
- `{h:shakán}`: palavra hebraica de `hebraico.txt`.
- `{n:zoé}`: quantas vezes a palavra aparece no livro, contada pelo programa.
- Entre aspas “ ” só vai texto bíblico: do próprio versículo, de um versículo citado no mesmo parágrafo ou das referências. Para dar o sentido de uma palavra, usar ‘ ’.
- Número solto é do próprio livro: 3:16 num arquivo de João quer dizer João 3:16. Outro livro sempre com o nome, a cada vez: Isaías 53:7, Daniel 7:9 e Daniel 10:6.

Se citar uma passagem nova de outro livro, o texto dela precisa estar em `passagens-1911.json` (`ferramentas/oficina/passagens.py` copia da Bíblia de 1911).

## Combinados

- Frases curtas, sem sermão. Quando não há certeza, dizer: “é provável”, “alguns pensam”.
- Onde as igrejas leem diferente, mostrar os lados e não escolher.
- Avisar quando os manuscritos antigos trazem outra coisa.
- Lembrar que “os judeus”, em João, muitas vezes são as autoridades de Jerusalém. Nos trechos duros de Mateus, dizer que a fala é aos chefes, e não a um povo.
- Usar só a Almeida como texto. Não citar outras traduções nem falar de outros grupos religiosos como referência.
