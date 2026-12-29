# Oficina

Programas usados para preparar cada livro. O livro vem de `livro.py`: `LIVRO=marcos python3 …` (sem nada, vale Mateus).

## Texto

1. `prep_texto.py` separa o livro da Bíblia de 1911. `lista_livro.py` mostra as palavras cuja grafia mudou.
2. `grafia_mateus.py` (um por livro, aproveitando o anterior) troca só a grafia. `caca_livro.py` e `pontos_livro.py` procuram erro de digitação da cópia, comparando com edições modernas que ficam fora do repositório.
3. `gera_tabela.py` grava `ferramentas/grafia/<livro>.json` e `dados/<livro>-texto.js`.

## Grego

1. `prep_grego.py` lê o TAGNT da STEP Bible (texto, número de Strong, análise).
2. `prep_tr.py` põe as palavras na ordem do Textus Receptus de Robinson e recupera os acentos.
3. `alinha.py` liga cada palavra grega a uma palavra da Almeida (programa eflomal). `alinha2.py`, `alinha3.py` e `alinha4.py` limpam o resultado; `fix_al_<livro>.txt` tem os acertos feitos à mão. `falta.py` e `duvida.py` mostram o que ainda precisa de olho.
4. `gera_grego.py` grava `dados/<livro>-grego.js` e as referências cruzadas da edição de 1911.
5. `hebraico.py` confere cada palavra de `heb_lista.txt` no texto hebraico e grava `fonte/hebraico.txt`.

O grego de João já publicado é o que vale: não rode `alinha4.py` nem `gera_grego.py` com `LIVRO=joao`.

## Comentário e lições

1. `ler.py 8 9` mostra capítulos, `v.py ISA.7.14` mostra qualquer versículo de 1911, `g.py 8:25` mostra o grego com a leitura.
2. `confere.sh 8-10` copia as passagens citadas (`passagens.py`) e confere o comentário. `sub.py` e `troca.py` ajudam a corrigir.
3. `junta.py` monta as lições em `dados/`. Depois, `node ferramentas/livros.mjs` e `node ferramentas/conferir.mjs`.

Para o Antigo Testamento, a base do original passa a ser a Open Scriptures Hebrew Bible.

Os caminhos `/home/claude/...` são do lugar em que os programas rodaram: `fontes/` tem os arquivos baixados e `oficina/`, os intermediários.

Fontes: [STEPBible-Data](https://github.com/STEPBible/STEPBible-Data) (TAGNT, TBESG, TBESH), [greektext-textus-receptus](https://github.com/byztxt/greektext-textus-receptus), [morphhb](https://github.com/openscriptures/morphhb) e `por-arc1911.usfx.xml` de [open-bibles](https://github.com/seven1m/open-bibles).
