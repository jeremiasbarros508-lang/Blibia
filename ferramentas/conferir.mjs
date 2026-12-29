// Confere, letra por letra, se tudo que o app apresenta como Bíblia está igual ao texto bíblico guardado em dados/.
// Uso: node ferramentas/conferir.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as C from './comentario.mjs';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const caixa = { window: {} }; caixa.window.window = caixa.window;
const ctx = vm.createContext(new Proxy({ window: caixa.window }, {
  has: (o, k) => k in o || k === 'LAMPADA',
  get: (o, k) => (k === 'LAMPADA' ? o.window.LAMPADA : o[k]),
}));
const carrega = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
['dados/joao-texto.js', 'dados/joao-licoes-1.js', 'dados/joao-licoes-2.js', 'dados/joao-licoes-3.js'].forEach(carrega);
if (fs.existsSync(path.join(raiz, 'dados/glossario.js'))) carrega('dados/glossario.js');
const { texto, licoes, glossario } = caixa.window.LAMPADA;

const livro = texto.JHN, L = licoes.JHN, erros = [];
const erro = (onde, m) => erros.push(`${onde}: ${m}`);
const conta = { versiculos: 0, trechos: 0, aspas: 0, inteiros: 0, cartoes: 0, perguntas: 0, glossario: 0 };
const VERS = [51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25];

// 1. O texto. O original de 1911 tem de estar intacto, e o texto de hoje tem de sair dele só com a tabela de grafia.
const grafia = JSON.parse(fs.readFileSync(path.join(raiz, 'ferramentas/grafia.json'), 'utf8'));
const linhas = livro.orig.flatMap((c, i) => c.map((t, j) => `${i + 1}:${j + 1} ${t}`));
if (crypto.createHash('sha256').update(linhas.join('\n')).digest('hex') !== grafia.sha256_do_texto_de_1911) erro('texto', 'o original de 1911 foi alterado');
if (livro.hoje.length !== 21) erro('texto', 'não tem 21 capítulos');
livro.hoje.forEach((cap, i) => {
  if (cap.length !== VERS[i] || livro.orig[i].length !== VERS[i]) erro(`João ${i + 1}`, `versículos: ${cap.length}, esperado ${VERS[i]}`);
  cap.forEach((t, j) => {
    conta.versiculos++;
    const r = `${i + 1}:${j + 1}`, corr = livro.correcoes.find(c => c.v === r);
    let base = livro.orig[i][j];
    if (corr) { if (base.split(corr.de).length !== 2) erro(`João ${r}`, 'correção não bate com o original'); base = base.replace(corr.de, corr.para); if (!t.includes(corr.hoje)) erro(`João ${r}`, 'correção não aparece no texto de hoje'); }
    const refeito = base.split(' ').map(p => { const [, a, m, b] = p.match(/^([^\p{L}\p{N}’]*)(.*?)([^\p{L}\p{N}’]*)$/su); return a + (grafia.so_neste_versiculo[r]?.[m] ?? grafia.palavras[m] ?? m) + b; }).join(' ');
    if (refeito !== t) erro(`João ${r}`, `diferente do original\n      refeito: ${refeito}\n      no app:  ${t}`);
  });
});

// 2. Citações
const vers = (c, v) => livro.hoje[c - 1]?.[v - 1];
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
function citacao(onde, c, v, trecho) {
  conta.trechos++;
  const t = vers(c, v);
  if (!t) return erro(onde, `não existe João ${c}:${v}`);
  if (t === trecho) conta.inteiros++;
  if (!dentro(t, trecho)) erro(onde, `“${trecho}” não está em João ${c}:${v}\n      texto: ${t}`);
}
function aspas(onde, c, s) { // tudo que está entre aspas curvas tem de existir no capítulo (ou na referência citada logo depois)
  if ((s.match(/“/g) || []).length !== (s.match(/”/g) || []).length) erro(onde, 'aspas sem par');
  for (const m of s.matchAll(/“([^”]+)”( \((\d+):(\d+)\))?/g)) {
    conta.aspas++;
    const alvo = m[3] ? [vers(+m[3], +m[4])] : livro.hoje[c - 1];
    if (!alvo.some(t => t && dentro(t, m[1]))) erro(onde, `“${m[1]}” não está em João ${m[3] ? m[3] + ':' + m[4] : c}`);
  }
}
if (L.length !== 21) erro('lições', `são ${L.length}, esperado 21`);
L.forEach((l, i) => {
  const n = i + 1, on = `lição ${n}`;
  if (l.c !== n) erro(on, 'fora de ordem');
  citacao(`${on}, título`, n, l.t[0], l.t[1]);
  aspas(`${on}, contexto`, n, l.ctx.h); l.ctx.p.forEach(p => aspas(`${on}, contexto`, n, p));
  l.ctx.f.forEach(f => aspas(`${on}, contexto`, n, f.join(' '))); if (l.ctx.fora) aspas(`${on}, contexto`, n, l.ctx.fora);
  let prox = 1;
  l.b.forEach(([a, b, t, x]) => { if (a !== prox) erro(on, `trecho ${a}-${b} devia começar em ${prox}`); prox = b + 1; aspas(`${on}, trecho ${a}`, n, t); aspas(`${on}, trecho ${a}`, n, x); });
  if (prox !== VERS[i] + 1) erro(on, `explicação termina no ${prox - 1}, capítulo tem ${VERS[i]}`);
  if (l.q.length !== 3) erro(on, 'devia ter 3 perguntas');
  l.q.forEach(([v, t, p, ops, x], k) => {
    conta.perguntas++; const o = `${on}, pergunta ${k + 1}`;
    citacao(o, n, v, t); [p, ...ops, x].forEach(s => aspas(o, n, s));
    if (ops.length !== 3 || new Set(ops).size !== 3) erro(o, 'opções repetidas ou em número errado');
  });
  aspas(`${on}, prática`, n, l.pr);
  if (l.k.length !== 4) erro(on, 'devia ter 4 cartões');
  l.k.forEach(([v, t, w, ops, x], k) => {
    conta.cartoes++; const o = `${on}, cartão ${k + 1}`;
    citacao(o, n, v, t); aspas(o, n, x);
    if (!dentro(t, w)) erro(o, `a palavra “${w}” não está no trecho`);
    if (ops.length !== 3 || new Set([w, ...ops].map(s => s.toLowerCase())).size !== 4) erro(o, 'opções repetidas');
    const cap = s => s[0] === s[0].toUpperCase();
    ops.forEach(e => { if (cap(e) !== cap(w)) erro(o, `opção “${e}” entrega a resposta pela maiúscula`); if (dentro(t, e)) erro(o, `opção “${e}” já aparece no trecho`); });
  });
});

// 3. Glossário: cada palavra tem de aparecer em João
if (glossario) {
  const tudo = livro.hoje.flat().join('\n');
  for (const g of glossario) {
    conta.glossario++;
    for (const f of g.f) if (!new RegExp(`(?<![\\p{L}\\p{N}])${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'iu').test(tudo)) erro('glossário', `“${f}” (${g.p}) não aparece em João`);
    if (g.so) for (const r of g.so) { const [c, v] = r.split(':').map(Number); if (!vers(c, v)) erro('glossário', `${r} não existe`); }
  }
}

// 4. Dicas de leitura: as formas entre aspas também têm de existir em João
for (const [p, x] of caixa.window.LAMPADA.comoLer || []) for (const m of `${p} ${x}`.matchAll(/“([^”]+)”/g)) {
  conta.aspas++;
  if (!livro.hoje.flat().some(t => dentro(t.toLowerCase(), m[1].toLowerCase()))) erro('dicas de leitura', `“${m[1]}” não aparece em João`);
}

// 5. Comentário e grego: as mesmas checagens de comentario.mjs, e o arquivo do app igual ao que a fonte produz
const com = C.monta(VERS.map((_, i) => i + 1));
C.erros.forEach(m => erro('comentário', m));
if (com.n !== 879) erro('comentário', `${com.n} versículos comentados, esperado 879`);
if (fs.readFileSync(path.join(raiz, 'dados/joao-comentario.js'), 'utf8') !== C.texto(com.saida)) erro('comentário', 'dados/joao-comentario.js está velho: rode node ferramentas/comentario.mjs');
const nuc = { document: {}, localStorage: { getItem: () => null, setItem() {} } }; nuc.window = nuc; vm.createContext(nuc);
['dados/joao-texto.js', 'dados/joao-licoes-1.js', 'dados/joao-licoes-2.js', 'dados/joao-licoes-3.js', 'dados/glossario.js', 'dados/joao-grego.js', 'js/nucleo.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), nuc, { filename: f }));
let gregas = 0, ligadas = 0;
livro.hoje.forEach((cap, i) => cap.forEach((t, j) => {
  const usado = []; nuc.LAMPADA.n.grego(i + 1, j + 1).forEach(p => {
    gregas++; if (p.pos.length) ligadas++; const on = `grego de João ${i + 1}:${j + 1}`;
    if (!nuc.LAMPADA.n.lema(p.s).sentido) erro(on, `${p.g} sem sentido no dicionário`);
    p.pos.forEach(([a, b]) => { if (!(a >= 0 && b > a && b <= t.length)) erro(on, `${p.g} aponta para fora do versículo`); if (usado.some(([x, y]) => a < y && b > x)) erro(on, `${p.g} usa uma palavra que já é de outra`); usado.push([a, b]); });
  });
}));

// 6. Todo arquivo que a página e o modo sem internet pedem tem de existir
const pedidos = [...fs.readFileSync(path.join(raiz, 'index.html'), 'utf8').matchAll(/(?:src|href)="([^"#:]+)"/g), ...fs.readFileSync(path.join(raiz, 'sw.js'), 'utf8').match(/ARQUIVOS = \[(.*?)\]/s)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
for (const f of new Set(pedidos)) if (!fs.existsSync(path.join(raiz, f))) erro('arquivos', `falta ${f}`);

console.log(`Versículos conferidos com o original de 1911: ${conta.versiculos} (${Object.keys(grafia.palavras).length} palavras mudaram só de grafia, ${livro.correcoes.length} correções)`);
console.log(`Perguntas: ${conta.perguntas}, cartões: ${conta.cartoes}, palavras do glossário: ${conta.glossario}`);
console.log(`Trechos com referência: ${conta.trechos} (${conta.inteiros} são o versículo inteiro)`);
console.log(`Citações entre aspas nas explicações: ${conta.aspas}`);
console.log(`Comentário: ${com.n} versículos, ${com.pal} palavras. Grego: ${gregas} palavras, ${ligadas} ligadas a uma palavra da Almeida`);
if (erros.length) { console.log(`\n${erros.length} PROBLEMA(S):`); erros.forEach(e => console.log('  - ' + e)); process.exit(1); }
console.log('\nTudo igual ao texto. Nenhuma diferença.');
