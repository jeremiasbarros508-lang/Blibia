// Núcleo: livros, datas, memória do aparelho, revisão espaçada e acesso ao texto.
(function () {
  'use strict';
  const L = window.LAMPADA = window.LAMPADA || {};
  (L.partes = L.partes || {}).nucleo = 3;
  const CHAVE = 'lampada:v1', N = L.n = {};

  // ---------- datas (sempre no horário do aparelho) ----------
  const dois = n => String(n).padStart(2, '0');
  N.iso = d => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
  N.hoje = () => N.iso(new Date());
  N.data = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
  N.soma = (s, n) => { const d = N.data(s); d.setDate(d.getDate() + n); return N.iso(d); };
  N.dist = (a, b) => Math.round((N.data(b) - N.data(a)) / 864e5);
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  N.quando = s => {
    const n = N.dist(N.hoje(), s);
    if (n === 0) return 'hoje'; if (n === 1) return 'amanhã'; if (n === -1) return 'ontem';
    if (n > 1 && n < 7) return 'em ' + n + ' dias';
    const d = N.data(s); return `${d.getDate()} ${MES[d.getMonth()]}` + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : '');
  };

  // ---------- livros que já estão no app (dados/livros.js) ----------
  const B = L.livros;
  N.livro = l => B[l].n; N.pasta = l => B[l].id;
  N.codigo = id => L.trilha.find(l => B[l].id === id) || null;
  N.total = l => B[l].vs.length;
  N.cap = (l, c) => !!B[l] && Number.isInteger(c) && c >= 1 && c <= N.total(l);
  N.ref = s => { const m = /^([1-3]?[A-Z]{2,3})\.(\d+)(?:\.(\d+))?$/.exec(s || ''); if (!m || !N.cap(m[1], +m[2]) || (m[3] && !(+m[3] >= 1 && +m[3] <= B[m[1]].vs[m[2] - 1]))) return null; return { l: m[1], c: +m[2], v: m[3] ? +m[3] : null }; };
  N.nome = s => { const r = N.ref(s); return r ? `${N.livro(r.l)} ${r.c}${r.v ? ':' + r.v : ''}` : ''; };
  N.titulo = (l, c) => { const t = B[l].t[c - 1]; return /^\p{Ll}/u.test(t) ? '… ' + t : t; };
  N.minutos = (l, c) => ({ contexto: 2, leitura: Math.max(3, Math.ceil(B[l].pal[c - 1] / 160)), perguntas: 2, pratica: 1 });

  // ---------- memória ----------
  const vazio = () => ({ v: 1, inicio: N.hoje(), feitos: {}, dias: {}, marcas: {}, notas: [], cartoes: {}, aj: { tam: 1, tema: 'auto', graf: 'hoje' }, livro: null, licao: null, ultimo: null });
  N.guarda = true;
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const DIA = /^\d{4}-\d\d-\d\d$/;
  // aceita só o que tem o formato certo, para um arquivo estragado não quebrar o app
  N.limpa = bruto => {
    const b = obj(bruto), e = vazio();
    if (DIA.test(b.inicio)) e.inicio = b.inicio;
    for (const [k, x] of Object.entries(obj(b.feitos))) if (N.ref(k) && !N.ref(k).v && x && DIA.test(x.d)) e.feitos[k] = { d: x.d, a: Math.min(3, Math.max(0, +x.a || 0)) };
    for (const k of Object.keys(obj(b.dias))) if (DIA.test(k)) e.dias[k] = 1;
    for (const k of Object.keys(obj(b.marcas))) if (N.ref(k)) e.marcas[k] = DIA.test(b.marcas[k]) ? b.marcas[k] : e.inicio;
    if (Array.isArray(b.notas)) for (const n of b.notas) if (n && typeof n.x === 'string' && n.x.trim()) e.notas.push({ id: String(n.id || N.id()).replace(/[^\w-]/g, ''), ref: N.ref(n.ref) ? n.ref : null, tipo: ['nota', 'duvida', 'pratica'].includes(n.tipo) ? n.tipo : 'nota', x: n.x, d: DIA.test(n.d) ? n.d : e.inicio, ok: n.ok ? 1 : 0 });
    for (const [k, x] of Object.entries(obj(b.cartoes))) if (N.cartaoVale(k) && x) e.cartoes[k] = { e: Math.min(5, Math.max(0, x.e | 0)), p: DIA.test(x.p) ? x.p : null };
    const a = obj(b.aj);
    e.aj = { tam: [0, 1, 2, 3].includes(a.tam) ? a.tam : 1, tema: ['auto', 'claro', 'escuro'].includes(a.tema) ? a.tema : 'auto', graf: a.graf === '1911' ? '1911' : 'hoje' };
    // antes o app só tinha João: lição e última leitura guardadas sem o nome do livro são de João
    const l = obj(b.licao), ll = l.l || 'JHN';
    if (N.cap(ll, l.c) && Array.isArray(l.r)) e.licao = { l: ll, c: l.c, passo: ['contexto', 'leitura', 'perguntas', 'pratica'].includes(l.passo) ? l.passo : 'contexto', r: l.r.slice(0, 3).map(x => x | 0) };
    if (N.cap('JHN', b.ultimo)) e.ultimo = 'JHN.' + b.ultimo; else if (N.ref(b.ultimo)) e.ultimo = b.ultimo;
    if (B[b.livro]) e.livro = b.livro;
    return e;
  };
  N.carrega = () => {
    let bruto = null;
    try { bruto = JSON.parse(localStorage.getItem(CHAVE)); } catch (x) { N.guarda = false; }
    N.e = bruto ? N.limpa(bruto) : vazio();
  };
  N.salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(N.e)); N.guarda = true; } catch (x) { N.guarda = false; } };
  N.recomeca = () => { N.e = vazio(); N.salva(); };
  N.id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ---------- texto bíblico (o livro já tem de estar carregado) ----------
  const T = l => L.texto[l];
  N.versos = (l, c, graf) => (graf || N.e.aj.graf) === '1911' ? T(l).orig[c - 1].map((t, i) => { const k = N.correcao(l, c, i + 1); return k ? t.replace(k.de, k.para) : t; }) : T(l).hoje[c - 1];
  N.licao = (l, c) => L.licoes[l][c - 1];
  N.arc = (l, c, v) => `https://www.bible.com/pt/bible/212/${l}.${c}${v ? '.' + v : ''}.ARC`;
  N.correcao = (l, c, v) => T(l).correcoes.find(x => x.v === `${c}:${v}`);

  // ---------- progresso ----------
  N.feito = (l, c) => N.e.feitos[l + '.' + c];
  N.feitos = l => Object.keys(N.e.feitos).filter(k => k.startsWith(l + '.')).map(k => +k.slice(l.length + 1)).sort((a, b) => a - b);
  N.proxima = l => { for (let c = 1; c <= N.total(l); c++) if (!N.feito(l, c)) return c; return null; };
  // o livro em estudo: o último em que a pessoa entrou numa lição; se acabou ou se ainda não escolheu, o primeiro da trilha que não está completo
  N.atual = () => { const abertos = L.trilha.filter(N.proxima); return N.e.livro && (abertos.includes(N.e.livro) || !abertos.length) ? N.e.livro : abertos[0] || L.trilha[L.trilha.length - 1]; };
  N.outros = () => L.trilha.filter(l => l !== N.atual() && N.feitos(l).length && N.proxima(l));
  N.sequencia = () => { let d = N.hoje(), n = 0; if (!N.e.dias[d]) d = N.soma(d, -1); while (N.e.dias[d]) { n++; d = N.soma(d, -1); } return n; };

  // ---------- revisão espaçada: 1, 3, 7, 16 e 35 dias depois da lição ----------
  const PASSO = [1, 2, 4, 9, 19];
  const CARTAO = /^([1-3]?[A-Z]{2,3})\.(\d+)\.([kq])(\d)$/;
  N.cartaoVale = id => { const m = CARTAO.exec(id || ''); return !!m && N.cap(m[1], +m[2]) && +m[4] < (m[3] === 'k' ? 4 : 3); };
  N.cartao = id => {
    if (!N.cartaoVale(id)) return null;
    const m = CARTAO.exec(id), k = m[3] === 'k', li = N.licao(m[1], +m[2]), x = (k ? li.k : li.q)[+m[4]];
    return { id, l: m[1], c: +m[2], tipo: m[3], v: x[0], t: x[1], p: k ? null : x[2], certa: k ? x[2] : x[3][0], ops: k ? [x[2], ...x[3]] : x[3], x: x[4] };
  };
  N.paraHoje = () => { const h = N.hoje(); return Object.keys(N.e.cartoes).filter(k => N.e.cartoes[k].p && N.e.cartoes[k].p <= h).sort((a, b) => N.e.cartoes[a].p.localeCompare(N.e.cartoes[b].p) || a.localeCompare(b, 'pt', { numeric: true })); };
  N.proximaRevisao = () => { const h = N.hoje(), l = Object.values(N.e.cartoes).map(x => x.p).filter(p => p && p > h).sort(); return l.length ? { d: l[0], n: l.filter(p => p === l[0]).length } : null; };
  N.responde = (id, certo) => {
    const k = N.e.cartoes[id] || (N.e.cartoes[id] = { e: 0, p: null }), h = N.hoje();
    if (!certo) { k.e = 0; k.p = N.soma(h, 1); } else { k.e = Math.min(5, k.e + 1); k.p = k.e < 5 ? N.soma(h, PASSO[k.e]) : null; }
    N.salva(); return k;
  };
  N.termina = (l, c, resp) => { // resp: índice escolhido em cada pergunta; 0 é sempre a certa
    const h = N.hoje(), li = N.licao(l, c), a = resp.filter(x => x === 0).length;
    N.e.feitos[l + '.' + c] = { d: N.feito(l, c) ? N.feito(l, c).d : h, a }; N.e.dias[h] = 1;
    li.k.forEach((_, i) => { const id = `${l}.${c}.k${i}`; if (!N.e.cartoes[id]) N.e.cartoes[id] = { e: 0, p: N.soma(h, 1) }; });
    resp.forEach((x, i) => { if (x !== 0) N.e.cartoes[`${l}.${c}.q${i}`] = { e: 0, p: N.soma(h, 1) }; });
    N.salva(); return a;
  };

  // ---------- utilidades ----------
  N.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  N.rico = s => N.esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // trecho cortado leva reticências do lado em que foi cortado
  N.corte = (l, c, v, t) => { const x = T(l).hoje[c - 1][v - 1]; return [x.startsWith(t) ? '' : '… ', x.endsWith(t) ? '' : ' …']; };
  N.semear = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  N.embaralha = (l, s) => { const r = N.semear(s), a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  N.plano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // onde a palavra inteira aparece (sem "lookbehind", que iPhone antigo não aceita)
  const LETRA = /[\p{L}\p{N}’-]/u;
  N.onde = (t, w) => { const a = t.toLowerCase(), b = w.toLowerCase(), r = []; for (let i = a.indexOf(b); i >= 0; i = a.indexOf(b, i + 1)) if (!(i && LETRA.test(a[i - 1])) && !(a[i + b.length] && LETRA.test(a[i + b.length]))) r.push(i); return r; };
  N.acha = (t, w) => N.onde(t, w).length > 0;
  N.palavras = (l, c, v) => { const t = T(l).hoje[c - 1][v - 1], r = `${l}.${c}.${v}`; return L.glossario.filter(g => (!g.so || g.so.includes(r)) && g.f.some(f => N.acha(t, f))); };

  // ---------- arquivos de cada livro: carregam só quando alguém abre ----------
  const pedidos = {};
  const arquivo = f => pedidos[f] || (pedidos[f] = new Promise((ok, nao) => {
    const s = document.createElement('script'); s.async = false; s.src = `dados/${f}.js`; s.onload = ok;
    s.onerror = () => { s.remove(); delete pedidos[f]; nao(new Error(f)); }; document.head.append(s);
  }));
  // base: texto, lições e desenhos do livro
  N.tem = (l, nome) => nome === 'base' ? !!(L.texto && L.texto[l] && L.licoes && L.licoes[l] && L.licoes[l].length === N.total(l) && L.cenas && L.cenas[l]) : !!(L[nome] && L[nome][l]);
  N.traz = (l, nome) => N.tem(l, nome) ? Promise.resolve() : Promise.all((nome === 'base' ? ['texto', ...Array.from({ length: B[l].partes }, (_, i) => 'licoes-' + (i + 1)), 'cenas'] : [nome]).map(x => arquivo(`${B[l].id}-${x}`))).then(() => { if (nome === 'base') L.licoes[l].sort((a, b) => a.c - b.c); if (!N.tem(l, nome)) throw new Error(nome); });
  const LIVROS = { GEN: 'Gênesis', EXO: 'Êxodo', LEV: 'Levítico', NUM: 'Números', DEU: 'Deuteronômio', JOS: 'Josué', JDG: 'Juízes', RUT: 'Rute', '1SA': '1 Samuel', '2SA': '2 Samuel', '1KI': '1 Reis', '2KI': '2 Reis', '1CH': '1 Crônicas', '2CH': '2 Crônicas', EZR: 'Esdras', NEH: 'Neemias', EST: 'Ester', JOB: 'Jó', PSA: 'Salmos', PRO: 'Provérbios', ECC: 'Eclesiastes', SNG: 'Cantares', ISA: 'Isaías', JER: 'Jeremias', LAM: 'Lamentações', EZK: 'Ezequiel', DAN: 'Daniel', HOS: 'Oseias', JOL: 'Joel', AMO: 'Amós', OBA: 'Obadias', JON: 'Jonas', MIC: 'Miqueias', NAM: 'Naum', HAB: 'Habacuque', ZEP: 'Sofonias', HAG: 'Ageu', ZEC: 'Zacarias', MAL: 'Malaquias', MAT: 'Mateus', MRK: 'Marcos', LUK: 'Lucas', JHN: 'João', ACT: 'Atos', ROM: 'Romanos', '1CO': '1 Coríntios', '2CO': '2 Coríntios', GAL: 'Gálatas', EPH: 'Efésios', PHP: 'Filipenses', COL: 'Colossenses', '1TH': '1 Tessalonicenses', '2TH': '2 Tessalonicenses', '1TI': '1 Timóteo', '2TI': '2 Timóteo', TIT: 'Tito', PHM: 'Filemom', HEB: 'Hebreus', JAS: 'Tiago', '1PE': '1 Pedro', '2PE': '2 Pedro', '1JN': '1 João', '2JN': '2 João', '3JN': '3 João', JUD: 'Judas', REV: 'Apocalipse' };
  const SIGLA = {}; Object.keys(LIVROS).forEach(k => { SIGLA[LIVROS[k]] = k; }); SIGLA.Salmo = 'PSA';
  const REF = new RegExp(`(${Object.keys(SIGLA).sort((a, b) => b.length - a.length).join('|')}) (\\d+):(\\d+)(?:-(\\d+))?|(^|[^\\d:])(\\d+):(\\d+)(?:-(\\d+))?`, 'g');
  // os livros que o app já tem abrem aqui dentro; os outros abrem na ARC da YouVersion
  const liga = (l, c, v, ate, txt) => (B[l] ? `<a href="#/biblia/${B[l].id}/${c}/${v}">${txt}</a>` : `<a href="https://www.bible.com/pt/bible/212/${l}.${c}.${v}${ate ? '-' + ate : ''}.ARC" target="_blank" rel="noopener">${txt}</a>`);
  N.passagem = r => { const [l, c, x] = r.split('.'), [v, ate] = x.split('-'); return liga(l, c, v, ate, `${LIVROS[l]} ${c}:${x}`); };
  // [[g|leitura|escrita|sentido]]; já dentro de parênteses, não abre outros. Referência sem nome de livro é do próprio livro
  N.comenta = (s, l) => N.esc(s).replace(/(\(?)\[\[([gh])\|([^|\]]+)(?:\|([^|\]]+))?(?:\|([^\]]+))?\]\]/g, (_, p, t, a, b, x) => {
    const em = b ? `<span lang="${t === 'g' ? 'grc' : 'he'}"${t === 'h' ? ' dir="rtl"' : ''}>${b}</span>${x ? `, ‘${x}’` : ''}` : '';
    return `${p}<b class="or">${a}</b>${em ? (p ? ', ' + em : ` (${em})`) : ''}`;
  })
    .replace(REF, (m, livro, c, v, ate, antes, c2, v2, ate2) => (livro ? liga(SIGLA[livro], c, v, ate, m) : antes + liga(l, c2, v2, ate2, m.slice(antes.length))));
  // onde começa e termina cada palavra do versículo; a mesma divisão usada para ligar o grego à Almeida
  N.pedacos = t => {
    const r = [], busca = /[^\s—]+/g; let m;
    while ((m = busca.exec(t))) {
      const i = m[0].search(/[\p{L}\p{N}_]/u); if (i < 0) continue;
      let a = m.index + i; const p = m[0].slice(i).replace(/[^\p{L}\p{N}_]+$/u, ''), q = /^([dnmlt]’)(.+)$/i.exec(p);
      (q ? [q[1], q[2]] : [p]).forEach(x => { x.split('-').forEach(y => { if (y) r.push([a, a + y.length]); a += y.length + 1; }); a--; });
    }
    return r;
  };
  N.grego = (l, c, v) => {
    const G = L.grego[l], t = T(l).hoje[c - 1][v - 1], P = N.pedacos(t);
    return G.v[c - 1][v - 1].split('|').map(x => {
      const [i, onde] = x.split(':'), f = G.formas[i], pos = onde ? onde.split(',').map(y => { const [a, b = a] = y.split('-'); return [P[a][0], P[b][1]]; }) : [];
      return { g: f[0], l: f[1], s: f[2], pos, pt: pos.map(([a, b]) => t.slice(a, b)).join(' … ') };
    });
  };
  N.lema = (l, s) => { const x = L.grego[l].lemas[s]; return { g: x[0], l: x[1], sentido: x[2], n: x[3] }; };
  const mapas = {}; N.ondeLema = (l, s) => {
    let mapa = mapas[l]; if (!mapa) { mapa = mapas[l] = {}; const G = L.grego[l]; G.v.forEach((cap, c) => cap.forEach((x, v) => { new Set(x.split('|').map(y => G.formas[y.split(':')[0]][2])).forEach(k => { (mapa[k] = mapa[k] || []).push([c + 1, v + 1]); }); })); }
    return mapa[s];
  };
  N.comentario = (l, c, v) => L.comentario[l][c][v];
  // trechos do versículo em destaque: junta os que se encostam e devolve o texto pronto para a tela
  N.realca = (t, pos) => { let r = '', i = 0; pos.slice().sort((a, b) => a[0] - b[0]).forEach(([a, b]) => { if (a < i) a = i; if (b <= a) return; r += N.esc(t.slice(i, a)) + '<mark>' + N.esc(t.slice(a, b)) + '</mark>'; i = b; }); return r + N.esc(t.slice(i)); };
})();
