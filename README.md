# Lâmpada

Plataforma de estudo da Bíblia pela Almeida Revista e Corrigida. Um capítulo por dia, em quatro passos: contexto, leitura, perguntas e prática. Os versículos voltam na revisão em 1, 3, 7, 16 e 35 dias.

Esta versão traz o Evangelho de João completo: 879 versículos, 21 lições, 63 perguntas, 84 cartões e 140 palavras antigas explicadas.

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

Na cópia digital de 1911 foram encontrados 14 erros de digitação em João. Estão corrigidos e listados no app, em Ajustes, Sobre o texto.

### Conferência

```
node ferramentas/conferir.mjs
```

O programa refaz os 879 versículos a partir do original de 1911, usando só a tabela `ferramentas/grafia.json`, e compara com o texto do app. Depois procura no texto, letra por letra, cada citação das lições, das perguntas e dos cartões. Qualquer diferença aparece na tela. Rode sempre que mudar algo em `dados/`.

Contexto, títulos dos trechos, explicações, perguntas e definições não são Bíblia. Foram escritos para o app.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `dados/` | texto de João, lições, glossário e linha do tempo |
| `js/nucleo.js` | progresso, datas e revisão |
| `js/telas.js` | o que aparece em cada tela |
| `js/app.js` | troca de telas e toques |
| `js/cenas.js` | desenhos em azulejo |
| `css/app.css` | aparência |
| `ferramentas/` | conferidor e tabela de grafia |

Progresso e caderno ficam só no aparelho de quem usa. Nada é enviado para lugar nenhum.

## Fontes

- Texto: [biblia-arc1911](https://github.com/mazza/biblia-arc1911), baseado no [livro 62383 do Projeto Gutenberg](https://www.gutenberg.org/ebooks/62383), na versão de [open-bibles](https://github.com/seven1m/open-bibles).
- Letras: Literata e Hanken Grotesk, sob a licença SIL Open Font License (em `fontes/`).
