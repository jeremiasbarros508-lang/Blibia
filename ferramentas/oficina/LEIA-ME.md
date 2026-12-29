# Oficina

Programas usados uma vez para preparar o grego de João, na ordem:

1. `prep_grego.py` lê o TAGNT da STEP Bible (texto, número de Strong, análise).
2. `prep_tr.py` põe as palavras na ordem do Textus Receptus de Robinson e recupera os acentos.
3. `alinha.py` liga cada palavra grega a uma palavra da Almeida (programa eflomal). `alinha2.py`, `alinha3.py` e `alinha4.py` limpam o resultado; `fix_al.txt` tem os acertos feitos à mão.
4. `gera_grego.py` grava `dados/joao-grego.js` e as referências cruzadas da edição de 1911.
5. `hebraico.py` confere cada palavra de `heb_lista.txt` no texto hebraico e grava `fonte/hebraico.txt`.
6. `passagens.py` copia para `fonte/passagens-1911.json` só os versículos citados no comentário.

Para um livro novo do Novo Testamento o caminho é o mesmo. Para o Antigo Testamento, a base passa a ser a Open Scriptures Hebrew Bible.

Os caminhos `/home/claude/...` são do lugar em que os programas rodaram: `fontes/` tem os arquivos baixados e `oficina/`, os intermediários.

Fontes: [STEPBible-Data](https://github.com/STEPBible/STEPBible-Data) (TAGNT, TBESG, TBESH), [greektext-textus-receptus](https://github.com/byztxt/greektext-textus-receptus), [morphhb](https://github.com/openscriptures/morphhb) e `por-arc1911.usfx.xml` de [open-bibles](https://github.com/seven1m/open-bibles).
