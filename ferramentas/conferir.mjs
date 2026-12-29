// Confere, letra por letra, se tudo que o app apresenta como Bíblia está igual ao texto bíblico guardado em dados/.
// Uso: node ferramentas/conferir.mjs                    (todos os livros prontos)
//      node ferramentas/conferir.mjs --licoes mateus    (só as lições de um livro, mesmo com capítulos faltando)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as C from './comentario.mjs';
import { TRILHA, LIVROS, monta as montaLivros } from './livros.mjs';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), le = f => fs.readFileSync(path.join(raiz, f), 'utf8');
const VERS = JSON.parse(le('ferramentas/versiculos.json')), soLicoes = process.argv.includes('--licoes') ? process.argv[process.argv.indexOf('--licoes') + 1] : null;
// o app inteiro numa caixa, sem navegador
const w = { document: {}, localStorage: { getItem: () => null, setItem() {} } }; w.window = w; vm.createContext(w);
const carrega = f => vm.runInContext(le(f), w, { filename: f });
for (const l of TRILHA) for (const f of ['texto', ...Array.from({ length: LIVROS[l].partes }, (_, i) => 'licoes-' + (i + 1)), 'grego']) carrega(`dados/${LIVROS[l].id}-${f}.js`);
['dados/glossario.js', 'dados/livros.js', 'js/nucleo.js'].forEach(carrega);
const { texto, licoes, glossario, comoLer, n: N } = w.LAMPADA;

const erros = [], erro = (onde, m) => erros.push(`${onde}: ${m}`);
const letra = /[\p{L}\p{N}]/u;
function dentro(t, trecho) { // trecho inteiro, sem cortar palavra no meio
  let p = t.indexOf(trecho);
  while (p >= 0) {
    const a = t[p - 1], b = t[p + trecho.length];
    if (!(a && letra.test(a) && letra.test(trecho[0])) && !(b && letra.test(b) && letra.test(trecho.at(-1)))) return true;
    p = t.indexOf(trecho, p + 1);
  }
  return false;
}

// 1. O texto. O original de 1911 tem de estar intacto, e o texto de hoje tem de sair dele só com a tabela de grafia.
function confereTexto(l) {
  const livro = texto[l], nome = LIVROS[l].n, V = VERS[l], grafia = JSON.parse(le(`ferramentas/grafia/${LIVROS[l].id}.json`)); let n = 0;
  const linhas = livro.orig.flatMap((c, i) => c.map((t, j) => `${i + 1}:${j + 1} ${t}`));
  if (crypto.createHash('sha256').update(linhas.join('\n')).digest('hex') !== grafia.sha256_do_texto_de_1911) erro(nome, 'o original de 1911 foi alterado');
  if (livro.hoje.length !== V.length) erro(nome, `não tem ${V.length} capítulos`);
  livro.hoje.forEach((cap, i) => {
    if (cap.length !== V[i] || livro.orig[i].length !== V[i]) erro(`${nome} ${i + 1}`, `versículos: ${cap.length}, esperado ${V[i]}`);
    cap.forEach((t, j) => {
      n++; const r = `${i + 1}:${j + 1}`, corr = livro.correcoes.find(c => c.v === r); let base = livro.orig[i][j];
      if (corr) { if (base.split(corr.de).length !== 2) erro(`${nome} ${r}`, 'correção não bate com o original'); base = base.replace(corr.de, corr.para); if (!t.includes(corr.hoje)) erro(`${nome} ${r}`, 'correção não aparece no texto de hoje'); }
      const refeito = base.split(' ').map(p => { const [, a, m, b] = p.match(/^([^\p{L}\p{N}’]*)(.*?)([^\p{L}\p{N}’]*)$/su); return a + (grafia.so_neste_versiculo[r]?.[m] ?? grafia.palavras[m] ?? m) + b; }).join(' ');
      if (refeito !== t) erro(`${nome} ${r}`, `diferente do original\n      refeito: ${refeito}\n      no app:  ${t}`);
    });
  });
  console.log(`${nome}: ${n} versículos iguais ao original de 1911 (${Object.keys(grafia.palavras).length} palavras mudaram só de grafia, ${livro.correcoes.length} correções)`);
}

// 2. As lições: tudo que está entre aspas curvas tem de existir no capítulo (ou na referência citada logo depois)
function confereLicoes(l, parcial) {
  const livro = texto[l], nome = LIVROS[l].n, V = VERS[l], conta = { trechos: 0, inteiros: 0, aspas: 0, cartoes: 0, perguntas: 0 }, vers = (c, v) => livro.hoje[c - 1]?.[v - 1];
  const citacao = (onde, c, v, trecho) => { conta.trechos++; const t = vers(c, v); if (!t) return erro(onde, `não existe ${nome} ${c}:${v}`); if (t === trecho) conta.inteiros++; if (!dentro(t, trecho)) erro(onde, `“${trecho}” não está em ${nome} ${c}:${v}\n      texto: ${t}`); };
  const aspas = (onde, c, s) => {
    if ((s.match(/“/g) || []).length !== (s.match(/”/g) || []).length) erro(onde, 'aspas sem par');
    if (/["]|(?<!\p{L})'|'(?!\p{L})/u.test(s)) erro(onde, 'aspas retas');
    for (const m of s.matchAll(/“([^”]+)”( \((\d+):(\d+)\))?/g)) {
      conta.aspas++; const alvo = m[3] ? [vers(+m[3], +m[4])] : livro.hoje[c - 1];
      if (!alvo.some(t => t && dentro(t, m[1]))) { const onde2 = []; livro.hoje.forEach((x, i) => x.forEach((t, j) => dentro(t, m[1]) && onde2.push(`${i + 1}:${j + 1}`))); erro(onde, `“${m[1]}” não está em ${nome} ${m[3] ? m[3] + ':' + m[4] : c}${onde2.length ? ' (está em ' + onde2.slice(0, 4).join(', ') + ')' : ''}`); }
    }
    for (const m of s.matchAll(/(?<![\d:.])(\d+):(\d+)(?:-(\d+))?/g)) if (!/(?:Gênesis|Êxodo|Levítico|Números|Deuteronômio|Josué|Juízes|Rute|Samuel|Reis|Crônicas|Esdras|Neemias|Ester|Jó|Salmos?|Provérbios|Eclesiastes|Cantares|Isaías|Jeremias|Lamentações|Ezequiel|Daniel|Oseias|Joel|Amós|Obadias|Jonas|Miqueias|Naum|Habacuque|Sofonias|Ageu|Zacarias|Malaquias|Mateus|Marcos|Lucas|João|Atos|Romanos|Coríntios|Gálatas|Efésios|Filipenses|Colossenses|Tessalonicenses|Timóteo|Tito|Filemom|Hebreus|Tiago|Pedro|Judas|Apocalipse|Antiguidades|Anais|[;,e] ?) $/.test(s.slice(Math.max(0, m.index - 20), m.index)) && !vers(+m[1], +(m[3] || m[2]))) erro(onde, `não existe ${nome} ${m[0]}`);
  };
  const L = (licoes[l] || []).slice().sort((a, b) => a.c - b.c);
  if (!parcial && L.length !== V.length) erro(`lições de ${nome}`, `são ${L.length}, esperado ${V.length}`);
  L.forEach((x, i) => {
    const n = x.c, on = `${nome}, lição ${n}`;
    if (!parcial && n !== i + 1) erro(on, 'fora de ordem');
    citacao(`${on}, título`, n, x.t[0], x.t[1]);
    aspas(`${on}, contexto`, n, x.ctx.h); x.ctx.p.forEach(p => aspas(`${on}, contexto`, n, p));
    x.ctx.f.forEach(f => aspas(`${on}, contexto`, n, f.join(' '))); if (x.ctx.fora) aspas(`${on}, contexto`, n, x.ctx.fora);
    let prox = 1;
    x.b.forEach(([a, b, t, y]) => { if (a !== prox || b < a) erro(on, `trecho ${a}-${b} devia começar em ${prox}`); prox = b + 1; aspas(`${on}, trecho ${a}`, n, t); aspas(`${on}, trecho ${a}`, n, y); });
    if (prox !== V[n - 1] + 1) erro(on, `explicação termina no ${prox - 1}, capítulo tem ${V[n - 1]}`);
    if (x.q.length !== 3) erro(on, 'devia ter 3 perguntas');
    x.q.forEach(([v, t, p, ops, y], k) => {
      conta.perguntas++; const o = `${on}, pergunta ${k + 1}`;
      citacao(o, n, v, t); [p, ...ops, y].forEach(s => aspas(o, n, s));
      if (ops.length !== 3 || new Set(ops).size !== 3) erro(o, 'opções repetidas ou em número errado');
    });
    aspas(`${on}, prática`, n, x.pr);
    if (x.k.length !== 4) erro(on, 'devia ter 4 cartões');
    x.k.forEach(([v, t, p, ops, y], k) => {
      conta.cartoes++; const o = `${on}, cartão ${k + 1}`;
      citacao(o, n, v, t); aspas(o, n, y);
      if (!dentro(t, p)) erro(o, `a palavra “${p}” não está no trecho`);
      if (ops.length !== 3 || new Set([p, ...ops].map(s => s.toLowerCase())).size !== 4) erro(o, 'opções repetidas');
      const alta = s => s[0] === s[0].toUpperCase();
      ops.forEach(e => { if (alta(e) !== alta(p)) erro(o, `opção “${e}” entrega a resposta pela maiúscula`); if (dentro(t, e)) erro(o, `opção “${e}” já aparece no trecho`); });
    });
  });
  console.log(`${nome}, lições: ${L.length} capítulos, ${conta.perguntas} perguntas, ${conta.cartoes} cartões, ${conta.trechos} trechos com referência (${conta.inteiros} são o versículo inteiro), ${conta.aspas} citações nas explicações`);
}

// 3. Comentário e grego: as mesmas checagens de comentario.mjs, e o arquivo do app igual ao que a fonte produz
function confereComentario(l) {
  const nome = LIVROS[l].n, id = LIVROS[l].id, total = VERS[l].reduce((a, b) => a + b, 0); C.erros.length = 0;
  const com = C.monta(l); C.erros.forEach(m => erro(`comentário de ${nome}`, m));
  if (com.n !== total) erro(`comentário de ${nome}`, `${com.n} versículos comentados, esperado ${total}`);
  if (le(`dados/${id}-comentario.js`) !== C.texto(l, com.saida)) erro(`comentário de ${nome}`, `dados/${id}-comentario.js está velho: rode node ferramentas/comentario.mjs`);
  let gregas = 0, ligadas = 0;
  texto[l].hoje.forEach((cap, i) => cap.forEach((t, j) => {
    const usado = []; N.grego(l, i + 1, j + 1).forEach(p => {
      gregas++; if (p.pos.length) ligadas++; const on = `grego de ${nome} ${i + 1}:${j + 1}`;
      if (!N.lema(l, p.s).sentido) erro(on, `${p.g} sem sentido no dicionário`);
      p.pos.forEach(([a, b]) => { if (!(a >= 0 && b > a && b <= t.length)) erro(on, `${p.g} aponta para fora do versículo`); if (usado.some(([x, y]) => a < y && b > x)) erro(on, `${p.g} usa uma palavra que já é de outra`); usado.push([a, b]); });
    });
  }));
  console.log(`${nome}, comentário: ${com.n} versículos, ${com.pal} palavras. Grego: ${gregas} palavras, ${ligadas} ligadas a uma palavra da Almeida`);
}

if (soLicoes) confereLicoes(TRILHA.find(l => LIVROS[l].id === soLicoes), true);
else {
  for (const l of TRILHA) { confereTexto(l); confereLicoes(l); confereComentario(l); }

  // 4. Glossário: cada forma tem de aparecer em algum livro pronto, e no versículo indicado quando a palavra vale só ali
  const tudo = TRILHA.map(l => texto[l].hoje.flat().join('\n')).join('\n'), nomes = glossario.map(g => g.p);
  if (new Set(nomes).size !== nomes.length) erro('glossário', 'palavra repetida: ' + nomes.filter((x, i) => nomes.indexOf(x) !== i));
  for (const g of glossario) {
    for (const f of g.f) if (!new RegExp(`(?<![\\p{L}\\p{N}])${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'iu').test(tudo)) erro('glossário', `“${f}” (${g.p}) não aparece`);
    if (g.so) for (const r of g.so) { const q = N.ref(r); if (!q || !q.v) erro('glossário', `${r} não existe`); else if (!g.f.some(f => N.acha(texto[q.l].hoje[q.c - 1][q.v - 1], f))) erro('glossário', `${g.p} não está em ${r}`); }
  }
  console.log(`Glossário: ${glossario.length} palavras`);
  // 5. Dicas de leitura: as formas entre aspas também têm de existir
  for (const [p, x] of comoLer || []) for (const m of `${p} ${x}`.matchAll(/“([^”]+)”/g)) if (!TRILHA.some(l => texto[l].hoje.flat().some(t => dentro(t.toLowerCase(), m[1].toLowerCase())))) erro('dicas de leitura', `“${m[1]}” não aparece`);
  // 6. A lista de livros tem de estar em dia
  if (le('dados/livros.js') !== montaLivros()) erro('livros', 'dados/livros.js está velho: rode node ferramentas/livros.mjs');
  // 7. Todo arquivo que a página, o modo sem internet e cada livro pedem tem de existir
  const guardados = new Set([...le('sw.js').match(/ARQUIVOS = \[(.*?)\]/s)[1].matchAll(/'([^']+)'/g)].map(m => m[1])), daPagina = [...le('index.html').matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]);
  const dosLivros = TRILHA.flatMap(l => ['texto', ...Array.from({ length: LIVROS[l].partes }, (_, i) => 'licoes-' + (i + 1)), 'cenas', 'comentario', 'grego'].map(x => `dados/${LIVROS[l].id}-${x}.js`));
  for (const f of new Set([...guardados, ...daPagina, ...dosLivros])) if (!fs.existsSync(path.join(raiz, f))) erro('arquivos', `falta ${f}`);
  // 8. O número da versão tem de ser o mesmo em todo lugar: é ele que avisa quando o navegador misturou arquivo novo com antigo
  const versao = le('sw.js').match(/CAIXA = 'lampada-(\d+)'/)[1];
  for (const [f, x] of [['index.html', /V = (\d+)/], ['css/app.css', /--versao: (\d+)/], ...['cenas', 'nucleo', 'telas', 'app'].map(n => [`js/${n}.js`, new RegExp(`\\.${n} = (\\d+);`)])]) { const m = le(f).match(x); if (!m || m[1] !== versao) erro('versão', `${f} diz ${m ? m[1] : 'nada'} e sw.js diz ${versao}`); }
  for (const f of dosLivros) if (!guardados.has(f)) erro('arquivos', `${f} não está na lista do modo sem internet (sw.js)`);
}
if (erros.length) { console.log(`\n${erros.length} PROBLEMA(S):`); erros.forEach(e => console.log('  - ' + e)); process.exit(1); }
console.log('\nTudo igual ao texto. Nenhuma diferença.');
