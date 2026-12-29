// Monta dados/<livro>-comentario.js a partir de fonte/<livro>/01.txt, 02.txt … e confere tudo o que pode ser conferido:
// palavra grega citada existe no versículo, palavra hebraica está na lista conferida, frase entre “ ” está na Bíblia, referência existe.
// Uso: node ferramentas/comentario.mjs                       (confere e grava todos os livros prontos)
//      node ferramentas/comentario.mjs --livro mateus        (só um livro)
//      node ferramentas/comentario.mjs --livro mateus --cap 3   (só um capítulo, não grava)
//      node ferramentas/comentario.mjs --so-ver              (só confere)
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
import { TRILHA, LIVROS as PRONTOS } from './livros.mjs';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), le = f => fs.readFileSync(path.join(R, f), 'utf8');
const w = {}; w.window = w; vm.createContext(w); for (const l of TRILHA) for (const f of ['texto', 'grego']) vm.runInContext(le(`dados/${PRONTOS[l].id}-${f}.js`), w);
export const TEXTO = w.LAMPADA.texto, GREGO = w.LAMPADA.grego;
const V = JSON.parse(le('ferramentas/versiculos.json')), P = JSON.parse(le('fonte/passagens-1911.json'));
let K, T, G, N11, proprio; // o livro que está sendo montado
const abre = l => { K = l; T = TEXTO[l]; G = GREGO[l]; N11 = JSON.parse(le(`fonte/referencias-1911-${PRONTOS[l].id}.json`)); proprio = T.hoje.map(c => c.map(v => chave(v))); };
export const LIVROS = { GEN: 'Gênesis', EXO: 'Êxodo', LEV: 'Levítico', NUM: 'Números', DEU: 'Deuteronômio', JOS: 'Josué', JDG: 'Juízes', RUT: 'Rute', '1SA': '1 Samuel', '2SA': '2 Samuel', '1KI': '1 Reis', '2KI': '2 Reis', '1CH': '1 Crônicas', '2CH': '2 Crônicas', EZR: 'Esdras', NEH: 'Neemias', EST: 'Ester', JOB: 'Jó', PSA: 'Salmos', PRO: 'Provérbios', ECC: 'Eclesiastes', SNG: 'Cantares', ISA: 'Isaías', JER: 'Jeremias', LAM: 'Lamentações', EZK: 'Ezequiel', DAN: 'Daniel', HOS: 'Oseias', JOL: 'Joel', AMO: 'Amós', OBA: 'Obadias', JON: 'Jonas', MIC: 'Miqueias', NAM: 'Naum', HAB: 'Habacuque', ZEP: 'Sofonias', HAG: 'Ageu', ZEC: 'Zacarias', MAL: 'Malaquias', MAT: 'Mateus', MRK: 'Marcos', LUK: 'Lucas', JHN: 'João', ACT: 'Atos', ROM: 'Romanos', '1CO': '1 Coríntios', '2CO': '2 Coríntios', GAL: 'Gálatas', EPH: 'Efésios', PHP: 'Filipenses', COL: 'Colossenses', '1TH': '1 Tessalonicenses', '2TH': '2 Tessalonicenses', '1TI': '1 Timóteo', '2TI': '2 Timóteo', TIT: 'Tito', PHM: 'Filemom', HEB: 'Hebreus', JAS: 'Tiago', '1PE': '1 Pedro', '2PE': '2 Pedro', '1JN': '1 João', '2JN': '2 João', '3JN': '3 João', JUD: 'Judas', REV: 'Apocalipse' };
const SIG = Object.fromEntries(Object.entries(LIVROS).map(([a, b]) => [b, a])); SIG.Salmo = 'PSA';
const NOMES = Object.keys(SIG).sort((a, b) => b.length - a.length).join('|');
export const REF = new RegExp(`(${NOMES}) (\\d+)(?::(\\d+)(?:-(\\d+))?)?`, 'g');
const nu = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// chave que ignora a grafia antiga: “sanctuario” e “santuário” dão a mesma coisa
export function chave(s) {
  s = nu(s.toLowerCase().replace(/[’'-]/g, '').replace(/ç/g, 's')).replace(/[^a-z0-9 ]+/g, ' ');
  s = s.replace(/ph/g, 'f').replace(/th/g, 't').replace(/chr/g, 'cr').replace(/rh/g, 'r').replace(/y/g, 'i').replace(/k/g, 'c').replace(/w/g, 'v').replace(/(^|[^cln])h/g, '$1').replace(/sc(?=[ei])/g, 's').replace(/x?c(?=[ei])/g, 's');
  s = s.replace(/sch/g, 'sc').replace(/nct/g, 'nt').replace(/bt/g, 't').replace(/gn/g, 'n').replace(/cs|ss/g, 's').replace(/betle[eh]*m/g, 'belem').replace(/faxa/g, 'faixa').replace(/gd/g, 'd').replace(/([aeiou])[dbt]\b/g, '$1').replace(/([aeiou])[cp](?=t)/g, '$1').replace(/mp(?=t)/g, 'n');
  s = s.replace(/z/g, 's').replace(/mn/g, 'n').replace(/m/g, 'n').replace(/j/g, 'g').replace(/([a-z])\1+/g, '$1').replace(/e/g, 'i').replace(/o/g, 'u').replace(/([a-z])\1+/g, '$1');
  return s.replace(/\s+/g, ' ').trim();
}
export const erros = []; const erro = (r, m) => erros.push(r + ' ' + m);
const HEB = {}; for (const l of le('fonte/hebraico.txt').split('\n')) { if (!l.trim() || l[0] === '#') continue; const [k, escrita, strong, sentido, onde] = l.split('|').map(x => x.trim()); HEB[k] = { k, escrita, strong, sentido, onde }; }
const palavras = (c, v) => G.v[c - 1][v - 1].split('|').map(p => { const f = G.formas[p.split(':')[0]]; return { g: f[0], l: f[1], s: f[2] }; });
const existe = (l, c, v) => V[l] && V[l][c - 1] >= (v || 1);
const textoDe = (l, c, v) => { const t = TEXTO[l]; return t ? t.hoje[c - 1][v - 1] + ' ' + t.orig[c - 1][v - 1] : P[`${l}.${c}.${v}`]; };
const usadas = new Set();
function refsDe(s) { const r = []; for (const m of s.matchAll(REF)) { const l = SIG[m[1]], c = +m[2], a = +m[3], b = +(m[4] || m[3]); if (!a) { if (!existe(l, c)) r.ruim = m[0]; continue; } if (!existe(l, c, b)) { r.ruim = m[0]; continue; } for (let v = a; v <= b; v++) r.push([l, c, v]); } return r; }
function trecho(s, c, v, onde, visto, chaves, extra) {
  const refs = refsDe(s); if (refs.ruim) erro(onde, 'referência não existe: ' + refs.ruim);
  // “c:v” solto dentro do texto é do próprio livro
  for (const m of s.replace(REF, '').matchAll(/(?<![\d:])(\d+):(\d+)(?:-(\d+))?/g)) if (!existe(K, +m[1], +(m[3] || m[2]))) erro(onde, 'referência não existe: ' + m[0]); else for (let x = +m[2]; x <= +(m[3] || m[2]); x++) refs.push([K, +m[1], x]);
  for (const [l, a, b] of refs) if (!TEXTO[l]) usadas.add(`${l}.${a}.${b}`);
  for (const m of s.matchAll(/“([^”]+)”/g)) {
    const k = chave(m[1].replace(/\{[^}]*\}/g, '')); if (!k) continue; const alvo = [[K, c, v], ...refs, ...extra];
    // dos livros que o app já tem, o trecho tem de ser igual letra por letra; só a primeira letra pode mudar entre maiúscula e minúscula
    const fr = m[1].replace(/\{[^}]*\}/g, ''), igual = t => [fr, fr[0].toLowerCase() + fr.slice(1), fr[0].toUpperCase() + fr.slice(1)].some(z => t.includes(z)), dentro = alvo.filter(([l, a, b]) => { const t = textoDe(l, a, b); return t && chave(t).includes(k); });
    if (dentro.length) { if (dentro.every(([l]) => TEXTO[l]) && !dentro.some(([l, a, b]) => igual(TEXTO[l].hoje[a - 1][b - 1]))) erro(onde, `frase com diferença: “${fr}” (no app: ${dentro.map(([l, a, b]) => TEXTO[l].hoje[a - 1][b - 1])[0]})`); continue; }
    // frase que passa de um versículo para o outro
    if (alvo.some(([l, a, b]) => { const t = textoDe(l, a, b), u = existe(l, a, b + 1) && textoDe(l, a, b + 1); return t && u && chave(t + ' ' + u).includes(k); })) continue;
    const falta = alvo.filter(([l, a, b]) => !textoDe(l, a, b)); if (falta.length) { erro(onde, 'falta em passagens-1911.json: ' + falta.map(x => x.join('.')).join(' ')); continue; }
    const j = []; proprio.forEach((x, i) => x.forEach((y, n) => y.includes(k) && j.push(`${i + 1}:${n + 1}`)));
    erro(onde, `frase não confere: “${m[1]}”` + (j.length ? ' (está em ' + j.slice(0, 4).join(', ') + ')' : ''));
  }
  if ((s.match(/“/g) || []).length !== (s.match(/”/g) || []).length) erro(onde, 'aspas abertas sem fechar');
  if (/["']/.test(s.replace(/\{[^}]*\}/g, ''))) erro(onde, 'aspas retas');
  return s.replace(/\{([^}]+)\}/g, (inteiro, x, pos) => {
    let [a, sent] = x.split('|'), cc = c, vv = v;
    if (a.startsWith('n:')) { const e = Object.entries(G.lemas).filter(([k, l]) => nu(l[1]) === nu(a.slice(2).split('#')[0]) && (!a.includes('#') || a.endsWith('#' + k))); if (e.length !== 1) { erro(onde, 'conta de palavra: ' + a); return ''; } return String(e[0][1][3]); }
    if (a.startsWith('h:')) { const h = HEB[a.slice(2)]; if (!h) { erro(onde, 'hebraico fora da lista: ' + a); return ''; } h.usada = 1; const r = visto.has(a) ? `[[h|${h.k}]]` : `[[h|${h.k}|${h.escrita}]]`; visto.add(a); return r; }
    if (a[0] === '=') { const q = nu(a.slice(1)), n = q.split('#')[1], alvo = q.split('#')[0]; const e = Object.entries(G.lemas).filter(([s, l]) => nu(l[1]) === alvo && (!n || s === n)); const f = e[0]?.[1] || EXTRA[alvo]; if (!f || (e.length > 1 && !n)) { erro(onde, (e.length > 1 ? 'mais de uma palavra: ' + e.map(y => y[0]) : 'fora do dicionário: ') + a); return ''; } const id = 'g' + f[1]; const r = visto.has(id) ? `[[g|${f[1]}]]` : `[[g|${f[1]}|${f[0]}]]`; visto.add(id); return r; }
    const m = a.match(/^(.+)@(\d+):(\d+)$/); if (m) { a = m[1]; cc = +m[2]; vv = +m[3]; }
    const W = palavras(cc, vv), q = nu(a); let i = W.findIndex(p => nu(p.l) === q); if (i < 0) i = W.findIndex(p => nu(G.lemas[p.s][1]) === q);
    if (i < 0) { erro(onde, `grego fora do versículo: ${a} (tem: ${W.map(p => p.l).join(' ')})`); return ''; }
    if (cc === c && vv === v && sent) W.forEach((p, n) => { if (p.g === W[i].g) chaves[n] = sent.trim(); });
    const id = 'g' + W[i].l; if (visto.has(id)) return `[[g|${W[i].l}]]`; visto.add(id);
    // se a tradução não está perto da palavra, ela vai junto, dentro dos parênteses
    const redor = (s.slice(Math.max(0, pos - 70), pos) + ' ' + s.slice(pos + inteiro.length, pos + inteiro.length + 70)).replace(/^[^{]*\}|\{[^}]*\}|\{[^}]*$/g, ' '), perto = raizes(redor);
    const igual = sent && sent.split(/[;,]/).some(z => (' ' + redor.toLowerCase().replace(/[^\p{L}]+/gu, ' ') + ' ').includes(' ' + z.trim().toLowerCase() + ' '));
    const falta = sent && !igual && !/[‘(]/.test(sent) && ![...raizes(sent)].some(z => perto.has(z));
    return `[[g|${W[i].l}|${W[i].g}${falta ? '|' + sent.split(/[;,]/).slice(0, 2).join(',').trim() : ''}]]`;
  });
}
const VAZIAS = new Set('o a os as de do da dos das em no na nos nas que e se lhe lhes me te vos nao com por para um uma ser seja ou ele ela isto este esta'.split(' '));
function raizes(t) { return new Set((nu(t).match(/[a-z]+/g) || []).filter(z => !VAZIAS.has(z)).map(z => (z.length > 4 ? z.slice(0, 4) : z))); }
const EXTRA = {}; for (const l of le('fonte/grego-extra.txt').split('\n')) if (l.trim() && l[0] !== '#') { const [leitura, g] = l.split('|').map(x => x.trim()); EXTRA[nu(leitura)] = [g, leitura]; }
export function monta(l0, caps) {
  abre(l0); if (!caps) caps = T.hoje.map((_, x) => x + 1); usadas.clear(); Object.values(HEB).forEach(h => { delete h.usada; }); const nome = PRONTOS[l0].n, id = PRONTOS[l0].id;
  const saida = {}; let n = 0, pal = 0; const curtos = [], longos = [];
  for (const c of caps) {
    const arq = `fonte/${id}/${String(c).padStart(2, '0')}.txt`; if (!fs.existsSync(path.join(R, arq))) { erro(nome + ' ' + c, 'falta o arquivo'); continue; }
    const blocos = []; let b = null;
    for (const l of le(arq).split('\n')) { const x = l.trim(); if (!x || x[0] === '#' && x[1] !== '#') continue; const m = x.match(/^(\d+):(\d+) (.+)$/); if (m && +m[1] === c) { b = { v: +m[2], t: m[3], l: [] }; blocos.push(b); } else if (b) b.l.push(x); else erro(arq, 'linha antes do primeiro versículo: ' + x.slice(0, 40)); }
    const tem = blocos.map(x => x.v), total = T.hoje[c - 1].length; for (let v = 1; v <= total; v++) if (!tem.includes(v)) erro(`${c}:${v}`, 'sem comentário'); if (new Set(tem).size !== tem.length) erro(nome + ' ' + c, 'versículo repetido: ' + tem.filter((x, i) => tem.indexOf(x) !== i));
    saida[c] = {};
    for (const { v, t, l } of blocos) {
      const onde = `${c}:${v}`; if (v > total) { erro(onde, 'versículo não existe'); continue; }
      const visto = new Set(), chaves = {}, secs = [], r = [], linhaRef = l.filter(x => x[0] === '>').join('; ').replace(/>/g, ''); const extra = refsDe(linhaRef); if (extra.ruim) erro(onde, 'referência não existe: ' + extra.ruim); let s = { p: [] }; secs.push(s);
      for (const x of l) { if (x[0] === '>') continue; if (x.startsWith('## ')) { if (!s.p.length) secs.pop(); s = { h: x.slice(3), p: [] }; secs.push(s); } else s.p.push(trecho(x, c, v, onde, visto, chaves, extra)); }
      for (const parte of linhaRef.split(';').map(x => x.trim()).filter(Boolean)) { const m = [...parte.matchAll(REF)][0]; if (!m || m[0] !== parte || !m[3]) { erro(onde, 'referência mal escrita: ' + parte); continue; } r.push(`${SIG[m[1]]}.${m[2]}.${m[3]}${m[4] ? '-' + m[4] : ''}`); if (!TEXTO[SIG[m[1]]]) usadas.add(`${SIG[m[1]]}.${m[2]}.${m[3]}`); }
      if (t.length > 46) erro(onde, 'título comprido: ' + t.length); if (/[.:]$/.test(t)) erro(onde, 'título com ponto');
      const q = l.filter(x => x[0] !== '>').join(' ').split(/\s+/).length; pal += q; n++; if (q < 16) curtos.push(onde + '=' + q); if (q > 150) longos.push(onde + '=' + q);
      const o = { t, s: secs.map(x => x.h ? { h: x.h, p: x.p } : { p: x.p }) }; if (r.length) o.r = r; const antigas = (N11[`${K}.${c}.${v}`] || []).filter(x => !r.includes(x)); if (antigas.length) o.a = antigas; if (Object.keys(chaves).length) o.k = chaves; saida[c][v] = o;
    }
  }
  return { saida, n, pal, curtos, longos, usadas, HEB };
}
export const texto = (l, s) => `/* Comentário de ${PRONTOS[l].n}. Escrito para este app; NÃO é texto bíblico. Gerado por ferramentas/comentario.mjs a partir de fonte/${PRONTOS[l].id}/; edite lá. */\n(window.LAMPADA=window.LAMPADA||{}).comentario=Object.assign(window.LAMPADA.comentario||{},{${l}:` + JSON.stringify(s) + '});\n';
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; }, so = arg('--livro'), caps = arg('--cap') && arg('--cap').split(',').flatMap(x => { const [a, b = a] = x.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
  for (const l of TRILHA) {
    if (so && PRONTOS[l].id !== so) continue; erros.length = 0;
    const r = monta(l, caps); console.log(`${PRONTOS[l].n}: ${r.n} versículos comentados, ${r.pal} palavras, média ${Math.round(r.pal / r.n)}`); if (r.curtos.length) console.log('curtos:', r.curtos.join(' ')); if (r.longos.length) console.log('longos:', r.longos.join(' '));
    if (erros.length) { console.log(erros.length + ' problemas:\n' + erros.join('\n')); process.exitCode = 1; }
    else if (!caps && !process.argv.includes('--so-ver')) { const f = `dados/${PRONTOS[l].id}-comentario.js`, t = texto(l, r.saida); fs.writeFileSync(path.join(R, f), t); console.log('gravado', f, Math.round(Buffer.byteLength(t) / 1024) + ' KB'); }
  }
}
