// Monta dados/livros.js: a lista dos livros prontos, na ordem da trilha, com o que as telas precisam antes de abrir o livro
// (quantos versículos tem cada capítulo, títulos das lições, tamanho da leitura, correções e onde aparece cada palavra antiga).
// Uso: node ferramentas/livros.mjs            Rode depois de mudar texto, lições ou glossário.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), le = f => fs.readFileSync(path.join(R, f), 'utf8');
export const TRILHA = ['MAT', 'JHN'];
export const LIVROS = { MAT: { id: 'mateus', n: 'Mateus', partes: 4 }, JHN: { id: 'joao', n: 'João', partes: 3 } };
export function carrega(livros = TRILHA) {
  const w = {}; w.window = w; vm.createContext(w);
  for (const l of livros) for (const f of ['texto', ...Array.from({ length: LIVROS[l].partes }, (_, i) => 'licoes-' + (i + 1))]) vm.runInContext(le(`dados/${LIVROS[l].id}-${f}.js`), w, { filename: f });
  vm.runInContext(le('dados/glossario.js'), w); return w.LAMPADA;
}
export function monta(L = carrega()) {
  const letra = /[\p{L}\p{N}’-]/u, acha = (t, w) => { const a = t.toLowerCase(), b = w.toLowerCase(); for (let i = a.indexOf(b); i >= 0; i = a.indexOf(b, i + 1)) if (!(i && letra.test(a[i - 1])) && !(a[i + b.length] && letra.test(a[i + b.length]))) return true; return false; };
  const livros = {}, onde = {};
  for (const l of TRILHA) {
    const T = L.texto[l], li = L.licoes[l].slice().sort((a, b) => a.c - b.c);
    livros[l] = { ...LIVROS[l], vs: T.hoje.map(c => c.length), pal: T.hoje.map(c => c.join(' ').split(/\s+/).length), t: li.map(x => x.t[1]), cor: T.correcoes.map(({ v, de, hoje }) => ({ v, de, hoje })) };
  }
  // o primeiro lugar de cada livro em que a palavra aparece com aquele sentido
  for (const g of L.glossario) onde[g.p] = TRILHA.map(l => {
    if (g.so) return g.so.find(r => r.startsWith(l + '.'));
    for (const [c, cap] of L.texto[l].hoje.entries()) for (const [v, t] of cap.entries()) if (g.f.some(f => acha(t, f))) return `${l}.${c + 1}.${v + 1}`;
  }).filter(Boolean);
  const J = L.texto.JHN;
  return '// Livros prontos, na ordem da trilha. Gerado por ferramentas/livros.mjs; não editar à mão.\nwindow.LAMPADA = window.LAMPADA || {};\n'
    + `LAMPADA.trilha = ${JSON.stringify(TRILHA)};\nLAMPADA.livros = {\n${TRILHA.map(l => `${l}: ${JSON.stringify(livros[l])}`).join(',\n')}\n};\n`
    + `LAMPADA.onde = ${JSON.stringify(onde)};\n// João 8:12, a amostra da tela de Ajustes\nLAMPADA.amostra = ${JSON.stringify({ hoje: J.hoje[7][11], 1911: J.orig[7][11] })};\n`;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { const t = monta(); fs.writeFileSync(path.join(R, 'dados/livros.js'), t); console.log('gravado dados/livros.js', Math.round(Buffer.byteLength(t) / 1024) + ' KB'); }
