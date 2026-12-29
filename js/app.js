// Troca de telas e reação aos toques.
(function () {
  'use strict';
  const L = window.LAMPADA, N = L.n, T = L.telas, $ = (s, p = document) => p.querySelector(s);
  (L.partes = L.partes || {}).app = 3;
  const alvo = $('#conteudo'), nav = $('#nav'), aviso = $('#aviso'), jan = $('#janela');
  const u = { per: null, rev: null, cad: { f: 'tudo', b: '' }, pal: { b: '' }, novo: 0, nota: null, verso: null, instalar: null, aba: 'explicacao', cheio: false, falhou: false };
  let rota = [], some, visitas = Date.now(), aqui = null; const pos = {};
  N.carrega();

  // ---------- aparência ----------
  const escuro = matchMedia('(prefers-color-scheme: dark)');
  const tema = () => { const t = N.e.aj.tema === 'auto' ? (escuro.matches ? 'escuro' : 'claro') : N.e.aj.tema; document.documentElement.dataset.tema = t; $('meta[name=theme-color]').content = t === 'escuro' ? '#0D1530' : '#1B3FA0'; };
  escuro.addEventListener('change', tema); tema();

  // ---------- rotas ----------
  const le = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const vai = h => { if (location.hash === h) desenha(); else location.hash = h; };
  const troca = h => { history.replaceState(history.state, '', h); rota = le(); desenha(); };
  const SEM_BARRA = ['licao', 'revisao'];
  const caminho = (tela, l, ...x) => `#/${[tela, N.pasta(l), ...x].join('/')}`;
  // endereço antigo, de quando só havia João: #/biblia/3/16 vira #/biblia/joao/3/16
  const antigo = r => (['licao', 'biblia'].includes(r[0]) && /^\d+$/.test(r[1] || '') ? '#/' + [r[0], 'joao', ...r.slice(1)].join('/') : null);
  // que livros esta tela precisa ter carregados
  function precisa([a = 'hoje', b]) {
    const l = N.codigo(b), dos = refs => [...new Set(refs.map(k => (k || '').split('.')[0]).filter(k => L.livros[k]))];
    if (a === 'licao') return l ? [l] : [];
    if (a === 'biblia') return [l || (N.ref(N.e.ultimo) || { l: N.atual() }).l];
    if (a === 'revisao') return dos(N.paraHoje().slice(0, 20));
    if (a === 'caderno') return dos([...N.e.notas.map(n => n.ref), ...Object.keys(N.e.marcas)]);
    return [];
  }
  function monta() {
    const [a = 'hoje', b, x, d] = rota, l = N.codigo(b), c = +x;
    if (a === 'licao' && l && N.cap(l, c)) {
      const p = T.PASSOS.includes(d) ? d : 'contexto', nome = `${N.livro(l)} ${c}`, esta = N.e.licao && N.e.licao.l === l && N.e.licao.c === c;
      if (p === 'pratica') { if (!N.feito(l, c)) return troca(caminho('licao', l, c, 'perguntas')), null; return [nome, T.pratica(l, c, u.novo === `${l}.${c}`), 'hoje']; }
      // só olhar o contexto de outro capítulo não apaga a lição que ficou pela metade, nem troca o livro em estudo
      if (!N.e.licao || (!esta && p !== 'contexto')) N.e.licao = { l, c, passo: p, r: [] };
      if (N.e.licao.l === l && N.e.licao.c === c && T.PASSOS.indexOf(p) > T.PASSOS.indexOf(N.e.licao.passo)) N.e.licao.passo = p;
      if (p !== 'contexto') N.e.livro = l;
      N.salva();
      if (p === 'contexto') return ['Contexto de ' + nome, T.contexto(l, c), 'hoje'];
      if (p === 'leitura') return [nome, T.leitura(l, c), 'hoje'];
      if (!u.per || u.per.l !== l || u.per.c !== c) { const i = N.e.licao.r.length; if (i > 2) N.e.licao.r = []; u.per = { l, c, i: i > 2 ? 0 : i, esc: null }; }
      return ['Perguntas de ' + nome, T.perguntas(l, c, u.per), 'hoje'];
    }
    if (a === 'revisao') { if (!u.rev) u.rev = nova(); return ['Revisão', T.revisao(u.rev), 'revisao']; }
    if (a === 'trilha') return ['Trilha', T.trilha(l || N.atual()), 'trilha'];
    if (a === 'biblia') {
      const ult = N.ref(N.e.ultimo), k = l && N.cap(l, c) ? { l, c } : l ? { l, c: ult && ult.l === l ? ult.c : 1 } : ult || { l: N.atual(), c: N.proxima(N.atual()) || 1 }, id = `${k.l}.${k.c}`;
      if (N.e.ultimo !== id) { N.e.ultimo = id; N.salva(); } return [`${N.livro(k.l)} ${k.c}`, T.biblia(k.l, k.c), 'biblia'];
    }
    if (a === 'caderno') return ['Caderno', T.caderno(u.cad), 'caderno'];
    if (a === 'palavras') return ['Palavras antigas', T.palavras(u.pal), 'palavras'];
    if (a === 'linha-do-tempo') return ['Linha do tempo', T.tempo(), 'linha-do-tempo'];
    if (a === 'ajustes') return ['Ajustes', T.ajustes(u.instalar), 'ajustes'];
    if (a === 'sobre') return ['Sobre o texto', T.sobre(), 'ajustes'];
    return ['Hoje', T.hoje(), 'hoje'];
  }
  function desenha(fica) {
    const m = monta(); if (!m) return;
    const y = scrollY;
    document.title = `${m[0]} · Lâmpada`; alvo.innerHTML = m[1]; nav.innerHTML = T.nav(m[2]);
    document.body.classList.toggle('sem-barra', SEM_BARRA.includes(rota[0])); document.body.classList.remove('com-verso', 'cheio'); nav.inert = false;
    u.verso = null; u.cheio = false; if (celular.matches) u.aba = 'explicacao';
    if (fica) scrollTo(0, y);
  }
  // o livro vem de um arquivo à parte: se ainda não veio, busca e só depois troca de tela
  let espera = 0;
  function entra(primeira) {
    const r = le(), velho = antigo(r); if (velho) { history.replaceState(history.state, '', velho); return entra(primeira); }
    const falta = precisa(r).filter(l => !N.tem(l, 'base')), vez = ++espera;
    if (!falta.length) return mostra(primeira);
    const devagar = setTimeout(() => { if (vez === espera) { alvo.innerHTML = T.abrindo(); nav.innerHTML = T.nav(''); } }, primeira ? 0 : 250);
    Promise.all(falta.map(l => N.traz(l, 'base'))).then(() => { clearTimeout(devagar); if (vez === espera) mostra(primeira); }, () => {
      clearTimeout(devagar); if (vez !== espera) return;
      rota = r; alvo.innerHTML = T.abrindo(true); nav.innerHTML = T.nav(''); document.body.classList.remove('sem-barra', 'com-verso', 'cheio');
    });
  }
  function mostra(primeira) {
    aqui = null; const antes = rota.join('/'); rota = le(); const agora = rota.join('/');
    if (rota[0] !== 'revisao' || (u.rev && u.rev.i >= u.rev.fila.length)) u.rev = null;
    if (rota[0] !== 'licao' || rota[3] !== 'perguntas') u.per = null;
    if (rota[0] !== 'licao') u.novo = 0;
    if (rota[0] !== 'caderno') u.cad.b = ''; if (rota[0] !== 'palavras') u.pal.b = '';
    if (jan.open) jan.close();
    desenha();
    const st = history.state, voltou = st && st.n; // já passou por aqui: volta para onde estava
    if (!voltou) history.replaceState({ n: ++visitas }, '');
    aqui = history.state.n;
    const v = rota[0] === 'biblia' && +rota[3];
    if (voltou && pos[aqui] != null) scrollTo(0, pos[aqui]);
    else if (v && $('#v' + v)) {
      const aba = ['comentario', 'original'].includes(rota[4]) && rota[4]; if (aba && !celular.matches) u.aba = aba;
      abre(v, true); // e de novo quando as letras carregam, porque o texto muda de altura
      if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (u.verso === v && !u.cheio) abre(v, true); });
      if (aba && celular.matches && !voltou) aoCheio(aba);
    }
    else { scrollTo(0, 0); if (!primeira && antes !== agora) { const h = $('h1', alvo); if (h) h.focus({ preventScroll: true }); } }
    if (voltou && st.cheio && $('#v' + st.cheio.v)) abreCheio(st.cheio);
  }
  addEventListener('scroll', () => { if (aqui) pos[aqui] = scrollY; }, { passive: true });
  addEventListener('hashchange', () => entra());
  // o botão de voltar do aparelho fecha o comentário em tela cheia
  addEventListener('popstate', () => { if (le().join('/') !== rota.join('/')) return; const x = history.state && history.state.cheio; if (x) abreCheio(x); else if (u.cheio) saiCheio(); });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  // ---------- avisos ----------
  function avisa(t, bt, f) {
    clearTimeout(some); aviso.textContent = ''; const s = document.createElement('span'); s.textContent = t; aviso.append(s);
    if (bt) { const b = document.createElement('button'); b.type = 'button'; b.textContent = bt; b.onclick = () => { aviso.classList.remove('on'); f(); }; aviso.append(b); }
    aviso.classList.add('on'); some = setTimeout(() => aviso.classList.remove('on'), bt ? 7000 : 2600);
  }
  async function copia(t, m) {
    try { await navigator.clipboard.writeText(t); avisa(m); } catch (x) {
      const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select();
      const ok = document.execCommand('copy'); a.remove(); avisa(ok ? m : 'O navegador não deixou copiar');
    }
  }

  // ---------- versículo ----------
  const cap = () => +$('.leitor').dataset.c, lv = () => $('.leitor').dataset.l, id = () => `${lv()}.${cap()}.${u.verso}`;
  const celular = matchMedia('(max-width:899px)');
  function abre(v, rola) {
    const pv = $('#pv'), p = $('#v' + v); if (!pv || !p) return;
    limpaRealce(); document.querySelectorAll('.v.on').forEach(x => x.classList.remove('on')); p.classList.add('on');
    if (!u.cheio && celular.matches) u.aba = 'explicacao';
    u.verso = v; pinta(); document.body.classList.add('com-verso');
    if (!u.cheio) encaixa(p, pv, rola);
  }
  // desenha o painel; se a aba precisa de um arquivo que ainda não veio, busca e desenha de novo
  function pinta() {
    const pv = $('#pv'), v = u.verso, l = lv(), c = cap(), aba = u.aba, falta = { comentario: ['comentario'], original: ['comentario', 'grego'] }[aba]; if (!pv || !v) return;
    pv.innerHTML = T.verso(l, c, v, { aba, falhou: u.falhou }); $('.pv-c', pv).scrollTop = 0; u.falhou = false;
    if (!falta) return limpaRealce();
    if (falta.every(x => N.tem(l, x))) { const k = N.comentario(l, c, v).k; return realca(k && N.tem(l, 'grego') ? N.grego(l, c, v).filter((_, i) => k[i]).flatMap(w => w.pos) : []); }
    const mesmo = () => u.verso === v && u.aba === aba && $('.leitor') && lv() === l && cap() === c;
    Promise.all(falta.concat('grego').map(x => N.traz(l, x))).then(() => { if (mesmo()) pinta(); }, () => { if (mesmo()) { u.falhou = true; pv.innerHTML = T.verso(l, c, v, { aba, falhou: true }); u.falhou = false; } });
  }
  // destaca no versículo as palavras de que se está falando (na grafia de hoje, que é a ligada ao grego)
  let realcado = null;
  function limpaRealce() { if (realcado && realcado.p.isConnected) realcado.p.children[1].textContent = realcado.t; realcado = null; const x = $('.pv-x'); if (x) x.textContent = x.textContent; }
  function realca(pos) {
    limpaRealce(); if (N.e.aj.graf === '1911' || !u.verso) return;
    const t = N.versos(lv(), cap())[u.verso - 1], h = N.realca(t, pos), p = $('#v' + u.verso), x = $('.pv-x');
    if (x) x.innerHTML = h; if (p && pos.length) { p.children[1].innerHTML = h; realcado = { p, t }; }
  }
  // ---------- comentário em tela cheia, no celular ----------
  const registra = () => history.replaceState({ ...history.state, cheio: { v: u.verso, aba: u.aba } }, '');
  function aoCheio(aba) { history.pushState({ ...history.state }, ''); u.aba = aba; abreCheio({ v: u.verso, aba }); registra(); }
  function abreCheio(x) {
    u.cheio = celular.matches; u.aba = x.aba; document.body.classList.toggle('cheio', u.cheio); nav.inert = u.cheio; const f = $('.folha'); if (f) f.inert = u.cheio;
    $('#pv').style.maxHeight = ''; abre(x.v); const h = $('.pv-t h2'); if (h) h.focus({ preventScroll: true });
  }
  function saiCheio() {
    const v = u.verso, p = $('#v' + v); u.cheio = false; u.aba = 'explicacao'; document.body.classList.remove('cheio'); nav.inert = false; const f = $('.folha'); if (f) f.inert = false;
    fecha(); if (!p) return;
    const r = p.getBoundingClientRect(), base = innerHeight - 90; if (r.top < 70 || r.bottom > base) scrollTo(0, scrollY + r.top - Math.max(70, (base - r.height) / 2));
  }
  // no celular o painel sobe por baixo: o versículo tem de caber no espaço que sobra acima dele
  function encaixa(p, pv, rola) {
    const cima = 64, a = p.getBoundingClientRect(), fixo = getComputedStyle(pv).position === 'fixed';
    pv.style.maxHeight = '';
    if (fixo) { const cabe = pv.offsetTop + pv.offsetHeight - cima - a.height - 12; if (pv.offsetHeight > cabe) pv.style.maxHeight = Math.max(240, cabe) + 'px'; } // versículo comprido: o painel encolhe
    const base = fixo ? pv.offsetTop - 12 : innerHeight;
    if (rola) scrollTo(0, scrollY + a.top - cima - Math.max(0, (base - cima - a.height) / 2)); // veio de um link: deixa no meio desse espaço
    else if (fixo && a.bottom > base) scrollBy({ top: Math.min(a.bottom - base, a.top - cima), behavior: 'smooth' });
  }
  function fecha() { const v = u.verso; limpaRealce(); u.verso = null; document.body.classList.remove('com-verso'); document.querySelectorAll('.v.on').forEach(x => x.classList.remove('on')); const pv = $('#pv'); if (pv) pv.innerHTML = '<div class="pv-vazio so-pc"><h2>Sobre o versículo</h2><p>Toque num versículo para ver a explicação.</p></div>'; const b = v && $(`#v${v} .vn`); if (b) b.focus({ preventScroll: true }); }
  const refaz = () => { const v = u.verso; if (!v) return; const p = $('#v' + v); p.classList.toggle('mk', !!N.e.marcas[id()]); const tem = N.e.notas.some(n => n.ref === id()), t = $('.tem', p); if (tem && !t) p.insertAdjacentHTML('beforeend', '<i class="tem" title="Tem anotação"></i>'); if (!tem && t) t.remove(); pinta(); if (!u.cheio) encaixa(p, $('#pv')); };

  // ---------- revisão ----------
  const nova = () => ({ fila: N.paraHoje().slice(0, 20), i: 0, certos: 0, esc: null, volta: null });

  // ---------- caderno ----------
  function escreve(o) { u.nota = o; jan.innerHTML = T.escrever(o); jan.showModal(); const t = $('#nx'); t.focus(); t.setSelectionRange(t.value.length, t.value.length); }
  const depoisDeNota = () => { if ($('.leitor')) refaz(); else if (rota[0] === 'caderno') desenha(true); };
  const versiculo = q => N.versos(q.l, q.c, 'hoje')[q.v - 1];
  const textoCaderno = () => ['Caderno de estudo da Bíblia', '', ...N.e.notas.map(n => { const q = N.ref(n.ref), t = { nota: 'Nota', duvida: 'Dúvida', pratica: 'Na prática' }[n.tipo]; return `${n.ref ? N.nome(n.ref) + ' | ' : ''}${t} | ${N.data(n.d).toLocaleDateString('pt-BR')}\n${q && q.v ? `“${versiculo(q)}”\n` : ''}${n.x}\n`; }), ...(Object.keys(N.e.marcas).length ? ['Versículos marcados', ''] : []), ...Object.keys(N.e.marcas).map(k => { const q = N.ref(k); return `${N.nome(k)}: “${versiculo(q)}”`; })].join('\n');

  function guardaPratica() {
    const x = $('#pr').value.trim(), ref = `${N.codigo(rota[1])}.${rota[2]}`, n = N.e.notas.find(k => k.tipo === 'pratica' && k.ref === ref);
    if (n && x) n.x = x; else if (n) N.e.notas.splice(N.e.notas.indexOf(n), 1); else if (x) N.e.notas.push({ id: N.id(), ref, tipo: 'pratica', x, d: N.hoje(), ok: 0 });
    N.salva();
  }

  // ---------- toques ----------
  const letra = d => { N.e.aj.tam = Math.min(3, Math.max(0, N.e.aj.tam + d)); N.salva(); document.querySelectorAll('.texto').forEach(t => { t.dataset.tam = N.e.aj.tam; }); const [a, b] = [$('[data-a=menor]'), $('[data-a=maior]')]; a.disabled = N.e.aj.tam === 0; b.disabled = N.e.aj.tam === 3; };
  const acoes = {
    menor: () => letra(-1), maior: () => letra(1),
    verso: b => (u.verso === +b.dataset.v ? fecha() : abre(+b.dataset.v)), 'fecha-verso': fecha,
    aba: b => {
      const k = b.dataset.k, foco = () => { const x = $('#aba-' + k); if (x) x.focus({ preventScroll: true }); };
      if (!u.cheio && celular.matches && k !== 'explicacao') return aoCheio(k);
      u.aba = k; pinta(); if (u.cheio) registra(); foco();
    },
    vizinho: b => { const v = u.verso + +b.dataset.d; if (!$('#v' + v)) return; abre(v); registra(); const x = $(`[data-a=vizinho][data-d="${b.dataset.d}"]`); (x && !x.disabled ? x : $('.pv-t h2')).focus({ preventScroll: true }); },
    'sai-cheio': () => history.back(),
    palavra: b => {
      const li = b.parentNode, aberta = b.getAttribute('aria-expanded') === 'true', W = N.grego(lv(), cap(), u.verso), w = W[+b.dataset.i];
      document.querySelectorAll('.gr-d').forEach(x => x.remove()); document.querySelectorAll('.gr [aria-expanded=true]').forEach(x => x.setAttribute('aria-expanded', 'false'));
      if (aberta) { const k = N.comentario(lv(), cap(), u.verso).k || {}; return realca(W.filter((_, i) => k[i]).flatMap(x => x.pos)); }
      b.setAttribute('aria-expanded', 'true'); li.insertAdjacentHTML('beforeend', T.palavraGrega(lv(), w)); realca(w.pos);
      const r = li.getBoundingClientRect(), q = $('.pv-c').getBoundingClientRect(); if (r.bottom > q.bottom) $('.pv-c').scrollBy({ top: Math.min(r.bottom - q.bottom + 8, r.top - q.top), behavior: 'smooth' });
    },
    marcar: () => { const k = id(); if (N.e.marcas[k]) delete N.e.marcas[k]; else N.e.marcas[k] = N.hoje(); N.salva(); refaz(); $('[data-a=marcar]').focus(); },
    anotar: () => escreve({ ref: id(), tipo: 'nota' }), duvida: () => escreve({ ref: id(), tipo: 'duvida' }), 'nova-nota': () => escreve({ ref: null, tipo: 'nota' }),
    copiar: () => copia(`“${N.versos(lv(), cap())[u.verso - 1]}”\n${N.nome(id())} (Almeida Revista e Corrigida, 1911)`, `${N.nome(id())} copiado`),
    cancela: () => jan.close(),
    'guarda-nota': () => {
      const x = $('#nx').value.trim(), o = u.nota; if (!x) { $('#nx').focus(); return; }
      if (o.id) { const n = N.e.notas.find(k => k.id === o.id); if (n) n.x = x; } else N.e.notas.push({ id: N.id(), ref: o.ref, tipo: o.tipo, x, d: N.hoje(), ok: 0 });
      N.salva(); jan.close(); depoisDeNota(); avisa('Guardado no caderno');
    },
    editar: b => { const n = N.e.notas.find(k => k.id === b.dataset.id); if (n) escreve({ ...n }); },
    resolver: b => { const n = N.e.notas.find(k => k.id === b.dataset.id); if (n) { n.ok = n.ok ? 0 : 1; N.salva(); desenha(true); } },
    apagar: b => {
      const k = b.dataset.id;
      if (k.startsWith('m:')) { const m = k.slice(2), d = N.e.marcas[m]; delete N.e.marcas[m]; N.salva(); desenha(true); avisa('Marcação tirada', 'Desfazer', () => { N.e.marcas[m] = d; N.salva(); depoisDeNota(); }); return; }
      const i = N.e.notas.findIndex(n => n.id === k), n = N.e.notas[i]; if (i < 0) return;
      N.e.notas.splice(i, 1); N.salva(); desenha(true); avisa('Apagado', 'Desfazer', () => { N.e.notas.splice(i, 0, n); N.salva(); depoisDeNota(); });
    },
    filtro: b => { u.cad.f = b.dataset.f; desenha(true); const f = $(`[data-f=${u.cad.f}]`); if (f) f.focus(); },
    'copiar-tudo': () => copia(textoCaderno(), 'Caderno copiado'),
    escolher: b => {
      const o = b.dataset.o;
      if (rota[0] === 'revisao') { const v = u.rev; if (v.esc != null) return; const k = N.cartao(v.fila[v.i]), ok = o === k.certa; v.esc = o; if (ok) v.certos++; v.volta = N.responde(k.id, ok).p; }
      else { const p = u.per; if (p.esc != null) return; p.esc = o; N.e.licao.r[p.i] = N.licao(p.l, p.c).q[p.i][3].indexOf(o); N.salva(); }
      desenha(true); const bt = $('[data-a=avancar]'); bt.focus({ preventScroll: true });
      const c = bt.getBoundingClientRect(); if (c.bottom > innerHeight) bt.scrollIntoView({ block: 'end', behavior: 'smooth' });
    },
    avancar: () => {
      if (rota[0] === 'revisao') { const v = u.rev; v.i++; v.esc = null; if (v.i >= v.fila.length) { N.e.dias[N.hoje()] = 1; N.salva(); } desenha(); }
      else {
        const p = u.per; if (p.i < 2) { p.i++; p.esc = null; desenha(); }
        else { const { l, c } = p, r = N.e.licao.r.slice(0, 3); N.e.licao = null; u.per = null; N.termina(l, c, r); u.novo = `${l}.${c}`; if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); history.replaceState(history.state, '', caminho('licao', l, c, 'pratica')); rota = le(); desenha(); }
      }
      scrollTo(0, 0); const h = $('h1', alvo); if (h) h.focus({ preventScroll: true });
    },
    'mais-revisao': () => { u.rev = null; pos[aqui] = 0; entra(); }, // o resto da fila pode ser de outro livro
    'guarda-pratica': b => {
      guardaPratica(); if ($('#pr').value.trim()) avisa('Guardado no caderno'); vai(b.dataset.ir || '#/hoje');
    },
    'tenta-de-novo': () => entra(),
    baixar: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(N.e, null, 1)], { type: 'application/json' })); a.download = `lampada-copia-${N.hoje()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); avisa('Cópia baixada'); },
    recomecar: () => { jan.innerHTML = T.confirma('Apagar tudo?', 'Lições feitas, cartões, marcações e anotações somem deste aparelho. Não dá para desfazer.', 'Apagar tudo', 'recomecar-sim'); jan.showModal(); },
    'recomecar-sim': () => { jan.close(); N.recomeca(); tema(); vai('#/hoje'); avisa('Tudo apagado'); },
    instalar: async () => { const p = u.instalar; if (!p) return; p.prompt(); await p.userChoice; u.instalar = null; if (rota[0] === 'ajustes') desenha(true); }
  };
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]');
    if (b) { if (b.getAttribute('aria-disabled') === 'true') return; const f = acoes[b.dataset.a]; if (f) f(b); return; }
    if (ev.target === jan) { if (!escreveu()) jan.close(); return; }
    const p = ev.target.closest('.v');
    if (p && !ev.target.closest('a') && !String(getSelection())) { const v = +p.dataset.v; if (u.verso === v) fecha(); else abre(v); }
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && u.verso && !jan.open) { if (u.cheio) history.back(); else fecha(); }
    if (['ArrowLeft', 'ArrowRight'].includes(ev.key) && ev.target.getAttribute && ev.target.getAttribute('role') === 'tab') { const a = [...document.querySelectorAll('.pv-a [role=tab]')], i = a.indexOf(ev.target) + (ev.key === 'ArrowLeft' ? -1 : 1), x = a[(i + a.length) % a.length]; acoes.aba(x); } if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && jan.open && $('#nx')) acoes['guarda-nota'](); });
  // toque fora ou Esc não joga fora o que já foi escrito
  const escreveu = () => { const t = $('#nx'); return t && t.value !== t.defaultValue; };
  jan.addEventListener('cancel', ev => { if (escreveu()) ev.preventDefault(); });
  jan.addEventListener('close', () => { jan.innerHTML = ''; u.nota = null; });
  document.addEventListener('input', ev => {
    const m = ev.target.dataset.m;
    if (m === 'busca') { u.cad.b = ev.target.value; $('#itens').innerHTML = T.itens(u.cad); }
    if (m === 'palavra') { u.pal.b = ev.target.value; $('#palavras').innerHTML = T.listaPalavras(u.pal.b); }
  });
  document.addEventListener('change', async ev => {
    const x = ev.target;
    if (x.id === 'pr') guardaPratica();
    if (x.dataset.m === 'capitulo') vai(x.value);
    if (x.type === 'radio') { N.e.aj[x.name] = x.name === 'tam' ? +x.value : x.value; N.salva(); tema(); desenha(true); const n = $(`input[name=${x.name}]:checked`); if (n) n.focus({ preventScroll: true }); }
    if (x.dataset.m === 'restaurar' && x.files[0]) {
      let b; try { b = JSON.parse(await x.files[0].text()); } catch (er) { b = null; }
      x.value = '';
      if (!b || b.v !== 1 || !b.feitos) { avisa('Este arquivo não é uma cópia do Lâmpada'); return; }
      const antes = N.e; N.e = N.limpa(b); N.salva(); tema(); desenha(true); avisa('Cópia restaurada', 'Desfazer', () => { N.e = antes; N.salva(); tema(); desenha(true); });
    }
  });
  addEventListener('storage', ev => { if (ev.key === 'lampada:v1' && ev.newValue) { N.carrega(); tema(); if (!jan.open && !['licao', 'revisao'].includes(rota[0])) { if (precisa(rota).every(l => N.tem(l, 'base'))) desenha(true); else entra(); } } });
  addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); u.instalar = ev; if (rota[0] === 'ajustes') desenha(true); });
  // deixou aberto de um dia para o outro: atualiza ao voltar
  let dia = N.hoje(); document.addEventListener('visibilitychange', () => { if (!document.hidden && dia !== N.hoje()) { dia = N.hoje(); if (rota[0] === undefined || rota[0] === 'hoje') desenha(true); } });

  entra(true);
  // deixa o livro em estudo pronto, para a lição abrir na hora
  setTimeout(() => { const l = N.atual(); if (!N.tem(l, 'base')) N.traz(l, 'base').catch(() => {}); }, 900);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
