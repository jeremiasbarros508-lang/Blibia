# Lâmpada

Plataforma de estudo da Bíblia pela Almeida Revista e Corrigida. Um capítulo por dia, em quatro passos: contexto, leitura, perguntas e prática. Os versículos voltam na revisão em 1, 3, 7, 16 e 35 dias.

Livros prontos, na ordem da trilha:

| Livro | Versículos | Lições | Perguntas | Cartões |
| --- | --- | --- | --- | --- |
| Mateus | 1.071 | 28 | 84 | 112 |
| João | 879 | 21 | 63 | 84 |

Cada versículo tem comentário e o texto grego palavra por palavra. O glossário explica 316 palavras antigas. Os próximos são Marcos e Lucas.

## Como abrir

Baixe o projeto e abra o `index.html` no navegador. Não precisa instalar nada.

Para usar no celular, publique com o GitHub Pages:

1. No repositório, abra **Settings** e depois **Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Em **Branch**, escolha **main** e **/ (root)**, e salve.
4. Em alguns minutos o endereço aparece nessa mesma página.

Abra o endereço no celular e use a opção de adicionar à tela inicial. Depois da primeira vez, abre sem internet.

## O texto bíblico

É a Almeida Revista e Corrigida, edição de Lisboa, 1911, em domínio público. As palavras são as daquela edição, com a grafia de hoje. Em Ajustes dá para ler com a grafia de 1911.

A ARC vendida hoje pertence à Sociedade Bíblica do Brasil, e a Corrigida Fiel, à Sociedade Bíblica Trinitariana. Nenhuma das duas pode ser copiada para um repositório público sem licença. Cada versículo tem um botão que abre o mesmo trecho na ARC atual.

Na cópia digital de 1911 foram encontrados erros de digitação: 5 em Mateus e 14 em João. Estão corrigidos e listados no app, em Ajustes, Sobre o texto.

### Conferência

```
node ferramentas/conferir.mjs
```

O programa refaz cada versículo a partir do original de 1911, usando só a tabela do livro em `ferramentas/grafia/`, e compara com o texto do app. Depois procura no texto, letra por letra, cada citação das lições, das perguntas e dos cartões. Qualquer diferença aparece na tela. Rode sempre que mudar algo em `dados/`.

Contexto, títulos dos trechos, explicações, comentário, perguntas e definições não são Bíblia. Foram escritos para o app.

## Comentário e texto original

Ao tocar num versículo aparecem três abas: **Explicação**, **Comentário** e **Original**. No Original cada palavra grega vem com a leitura e a palavra que corresponde na Almeida; tocando nela, aparecem o sentido e os outros lugares do livro em que ela está.

O texto do comentário fica em `fonte/mateus/` e `fonte/joao/`, um arquivo por capítulo, em texto simples. Para mudar alguma coisa, edite ali e rode:

```
node ferramentas/comentario.mjs --livro mateus
```

O programa grava `dados/mateus-comentario.js` e recusa o que não confere: palavra grega que não está no versículo, palavra hebraica fora da lista conferida, frase entre “ ” que não está na Bíblia, referência que não existe. O jeito de escrever está em `fonte/LEIA-ME.md`.

O comentário foi escrito com ajuda de inteligência artificial. As palavras originais e as citações foram conferidas por programa; a interpretação, não. Onde as igrejas pensam diferente, ele mostra os lados.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `dados/` | de cada livro: texto, lições, desenhos, comentário e grego. De todos: lista de livros, glossário e linha do tempo |
| `fonte/` | comentário em texto simples, dicionário grego em português, palavras hebraicas e passagens de 1911 citadas |
| `js/nucleo.js` | progresso, datas e revisão |
| `js/telas.js` | o que aparece em cada tela |
| `js/app.js` | troca de telas e toques |
| `js/cenas.js` | peças dos desenhos, ícones e o painel de cada livro |
| `css/app.css` | aparência |
| `ferramentas/` | conferidor, montador do comentário, lista de livros (`livros.mjs`) e tabelas de grafia |
| `ferramentas/oficina/` | programas que prepararam o texto, o grego e as referências, para usar nos próximos livros |

Progresso e caderno ficam só no aparelho de quem usa. Nada é enviado para lugar nenhum.

O app abre só com o necessário e busca cada livro quando ele é aberto. Depois da primeira visita tudo fica guardado para usar sem internet.

## Fontes

- Texto: [biblia-arc1911](https://github.com/mazza/biblia-arc1911), baseado no [livro 62383 do Projeto Gutenberg](https://www.gutenberg.org/ebooks/62383), na versão de [open-bibles](https://github.com/seven1m/open-bibles).
- Grego: [Textus Receptus](https://github.com/byztxt/greektext-textus-receptus), arquivo de Maurice A. Robinson, em domínio público.
- Acentos, análise das palavras gregas, números de Strong e dicionários: [STEP Bible](https://www.STEPBible.org), www.STEPBible.org, licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Mudanças feitas aqui: palavras na ordem do Textus Receptus, ligação com a Almeida, leitura e sentidos em português.
- Hebraico conferido na [Open Scriptures Hebrew Bible](https://hb.openscriptures.org), licença CC BY 4.0.
- Referências cruzadas: notas da própria edição de 1911.
- Letras: Literata e Hanken Grotesk, sob a licença SIL Open Font License (em `fontes/`).
