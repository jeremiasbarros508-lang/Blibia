// Desenhos em azulejo: peças das cenas, painel de cada livro, ícones e azulejos pequenos.
(function () {
  'use strict';
  const L = window.LAMPADA = window.LAMPADA || {};
  (L.partes = L.partes || {}).cenas = 3;
  const E = '#112A70', A = '#1B3FA0', M = '#3E67C8', N = '#6F90DD', C = '#A9BDEE', G = '#C9D6F6', B = '#DCE6FB', V = '#F4F7FE', Y = '#F7C03A';

  // peças que se repetem
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const l = (d, s, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const o = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const em = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
  const fundo = f => `<rect width="500" height="300" fill="${f}"/>`;
  const gente = (x, y, f, s = 1) => em(x, y, s, `<circle cy="-29" r="6" fill="${f}"/><path d="M-10 0q0-22 10-22t10 22z" fill="${f}"/>`);
  const pessoa = (x, y, f, s = 1) => em(x, y, s, `<circle cy="-62" r="10" fill="${f}"/><path d="M-19 0q2-49 19-49t19 49z" fill="${f}"/>`);
  const estrela = (x, y, r = 8, f = C) => p(`M${x} ${y - r}l${r * .28} ${r * .72} ${r * .72} ${r * .28} ${-r * .72} ${r * .28} ${-r * .28} ${r * .72} ${-r * .28} ${-r * .72} ${-r * .72} ${-r * .28} ${r * .72} ${-r * .28}z`, f);
  const estrelas = a => a.map(e => estrela(...e)).join('');
  const sol = (x, y, r, raio = V, borda = A) => o(x, y, r * 1.72, 'none', `stroke="${raio}" stroke-width="${r * .5}" stroke-dasharray="${r * .15} ${(2 * Math.PI * r * 1.72 / 24 - r * .15).toFixed(3)}"`) + o(x, y, r, Y, `stroke="${borda}" stroke-width="${r * .11}"`);
  const chama = (x, y, s = 1) => em(x, y, s, p('M0 0c-10-6-9-17 0-29 9 12 10 23 0 29z', Y) + p('M0-2c-4-3-4-8 0-13 4 5 4 10 0 13z', '#FFFFFF'));
  const agua = (y, h, f = M, t = B) => {
    let r = `<rect y="${y}" width="500" height="${h}" fill="${f}"/>`;
    for (let i = 0, yy = y + 13; yy < y + h; i++, yy += 20) { let d = `M${i % 2 ? -35 : -10} ${yy}`; for (let k = 0; k < 9; k++) d += 'q17-15 35 0t35 0'; r += l(d, t, 2.5); }
    return r;
  };
  const palma = (x, y, s, f, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})">${l('M0 0Q4-34 0-70', f, 4)}${p('M0-70q-20 4-28 22 16 0 28-12zM0-70q20 4 28 22-16 0-28-12zM1-52q-22 2-31 20 18 2 31-10zM1-52q22 2 31 20-18 2-31-10zM2-34q-20 1-28 17 16 2 28-8zM2-34q20 1 28 17-16 2-28-8z', f)}</g>`;
  const ovelha = (x, y, s = 1, f = V, c = E) => em(x, y, s, p('M-9 14h4v13h-4zM7 14h4v13H7z', c) + p('M-20 4c-6-8 0-16 7-14 2-8 14-9 17-3 7-4 15 1 13 8 7 2 6 12-1 13-2 7-12 8-16 3-5 5-14 3-15-3-3 0-5-2-5-4z', f) + p('M16-8q13-4 14 5 0 8-9 8-7 0-7-7z', c));
  const casa = (x, y, w, h, f, porta = E) => p(`M${x} ${y}v${-h}h${w}v${h}z`, f) + p(`M${x - 4} ${y - h}h${w + 8}v-7h${-w - 8}z`, f) + p(`M${x + w / 2 - 7} ${y}v-20q7-9 14 0v20z`, porta);
  const nuvem = (x, y, s, f) => em(x, y, s, p('M-52 16c-20 0-22-26-2-28 0-24 34-30 42-10 14-14 38-4 36 14 22-2 24 24 4 24z', f));
  const peixe = (x, y, s, f, b, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="M-34 0q26-24 56 0l20-14v28l-20-14q-30 24-56 0z" fill="${f}" stroke="${b}" stroke-width="4" stroke-linejoin="round"/><circle cx="-20" cy="-2" r="2.6" fill="${b}"/></g>`;
  const pao = (x, y, s = 1) => em(x, y, s, `<path d="M-26 8q-4-24 26-24t26 24q0 7-7 7h-38q-7 0-7-7z" fill="${Y}" stroke="${E}" stroke-width="4" stroke-linejoin="round"/>` + l('M-10-6l5 9M2-8l5 10', E, 3));
  const barco = (x, y, s, corpo = E) => em(x, y, s, l('M0-112V8', E, 6) + p('M-5-108Q-60-52-64-6H-5z', '#FFFFFF', `stroke="${A}" stroke-width="4" stroke-linejoin="round"`) + p('M6-92Q50-44 56-6H6z', N, `stroke="${A}" stroke-width="4" stroke-linejoin="round"`) + p('M-86 0H80q-12 40-50 40h-66q-38 0-50-40z', corpo) + p('M-81 10H76l-4 9H-76z', V));
  const talha = (x, y, s, f = V, b = A) => em(x, y, s, p('M-16-84h32v10q26 12 26 40 0 30-24 34h-36q-24-4-24-34 0-28 26-40z', f, `stroke="${b}" stroke-width="4" stroke-linejoin="round"`) + l('M-39-40h78M-38-26h76', b, 3) + l('M-34-33q6-7 11 0t11 0 11 0 11 0 11 0 11 0', M, 3));
  const cruz = (x, y, s, f) => em(x, y, s, p('M-7 0v-150H7V0zM-46-122v-14h92v14z', f));

  const trigo = (x, y, s, f, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})">${l('M0 0V-46', f, 3.4) + [-46, -58, -70, -82].map(k => p(`M0 ${k}q-11-2-12-14 11 1 12 14zM0 ${k}q11-2 12-14-11 1-12 14z`, f)).join('') + p('M0-90q-6-9 0-18 6 9 0 18z', f)}</g>`;
  const camelo = (x, y, s, f, c = '') => em(x, y, s, p('M-50-34C-54-56-34-62-26-62-20-88 8-90 14-62 24-62 30-58 34-50 40-64 38-84 44-94 48-104 62-104 66-96L80-90 78-82 62-80C58-60 54-42 40-32L42 0H33L27-28H-24L-30 0H-39L-38-26-46-22-50 0H-58L-56-24Z', f) + p('M20-30l4 30h-9l-5-30z', f) + l('M-52-44q-10 8-8 20', f, 4) + c);

  const candelabro = (x, y) => em(x, y, 1, o(0, -168, 112, A) + o(0, -168, 78, '#2F57B8') + o(0, -168, 48, '#5E82D6') + l('M0 0V-150M-51-150q0 34 51 34t51-34M-17-150q0 18 17 18t17-18', V, 7) + p('M-24 6l8-16h32l8 16z', V) + [-51, -17, 17, 51].map(k => em(k, -161, 1, p('M0 0c-10-6-9-17 0-29 9 12 10 23 0 29z', Y) + p('M0-2c-4-3-4-8 0-13 4 5 4 10 0 13z', '#FFFFFF') + p('M-13 1h26q-2 12-13 12t-13-12z', Y))).join(''));

  // as cenas de cada capítulo ficam em dados/<livro>-cenas.js e usam estas mesmas peças
  L.pecas = { E, A, M, N, C, G, B, V, Y, p, l, o, em, fundo, gente, pessoa, estrela, estrelas, sol, chama, agua, palma, ovelha, casa, nuvem, peixe, pao, barco, talha, cruz, candelabro, trigo, camelo };
  let serie = 0;
  L.cena = (livro, n) => {
    const [t, f] = L.cenas[livro][n];
    return `<svg class="cena" viewBox="0 0 500 300" role="img" aria-label="${t}">${f()}<path d="M100 0V300M200 0V300M300 0V300M400 0V300M0 100H500M0 200H500" stroke="#0C1F57" stroke-width="3" opacity=".5"/></svg>`;
  };

  // painel de cada livro: 7 azulejos por fileira, um por capítulo
  const marDoPainel = `<path d="M0 188V138q44-26 96 8t92 42z" fill="${C}"/><path d="M520 188q58-78 104-56t76-20v76z" fill="${C}"/><path d="M588 188q56-44 112-32v32z" fill="${N}"/>`
    + `<circle cx="206" cy="64" r="62" fill="none" stroke="${N}" stroke-width="22" stroke-dasharray="6 18.35"/><circle cx="206" cy="64" r="84" fill="none" stroke="${C}" stroke-width="12" stroke-dasharray="4 28.99" stroke-dashoffset="-12"/><circle cx="206" cy="64" r="42" fill="${Y}" stroke="${A}" stroke-width="5"/>`
    + `<path d="M330 44q9-11 18 0q9-11 18 0M294 24q7-9 14 0q7-9 14 0" fill="none" stroke="${A}" stroke-width="4" stroke-linecap="round"/><path d="M452 14V182" stroke="${E}" stroke-width="7"/><path d="M446 18Q372 94 366 166H446Z" fill="#FFFFFF" stroke="${A}" stroke-width="5" stroke-linejoin="round"/><path d="M446 18Q418 96 416 166H446Z" fill="${G}"/><path d="M460 40Q520 104 528 166H460Z" fill="${N}" stroke="${A}" stroke-width="5" stroke-linejoin="round"/><path d="M452 14h34l-9 9 9 9h-34z" fill="${Y}"/>`;
  const palmeira = (x, y, s) => em(x, y, s, l('M0 0q-8-46 4-96', C, 9) + [-96, -58, -20, 20, 58, 96].map(g => palma(4, -94, .74, N, g)).join(''));
  const noiteDoPainel = () => `<rect width="700" height="400" fill="${E}"/>` + o(350, 84, 210, A) + o(350, 84, 146, '#2F57B8') + o(350, 84, 88, '#5E82D6') + p('M328 96h44l86 150H242z', C, 'opacity=".5"') + estrela(350, 80, 74, Y) + l('M262 80h-14M438 80h14M290 20l-9-9M410 20l9-9M290 140l-9 9M410 140l9 9', Y, 6)
    + estrelas([[48, 44, 13], [126, 88, 9], [182, 30, 9], [172, 140, 8], [218, 196, 7], [524, 34, 10], [574, 84, 13], [664, 40, 10], [560, 172, 8], [622, 124, 7], [482, 128, 8]])
    + p('M0 276q120-70 230-34 60-34 120-34t120 36q120-46 230 14v142H0z', A) + [[250, 246, 42, 40, N], [286, 236, 46, 58, G], [330, 226, 42, 42, V], [368, 228, 48, 68, C], [412, 242, 40, 38, N]].map(([x, y, w, h, f]) => casa(x, y, w, h, f, E) + p(`M${x + w / 2 - 5} ${y - h + 9}h10v10h-10z`, Y)).join('')
    + p('M0 304q170-54 340-18t360-22v136H0z', M) + palmeira(36, 300, 1.05) + palmeira(664, 292, 1.12) + [[96, 316, .94, V, Y], [186, 318, 1.04, G, A], [280, 312, .94, V, Y]].map(([x, y, s, f, m], i) => camelo(x, y, s, f, p('M-32-60q16-24 44-2l-4 22h-36z', m) + em(-6, -76, .72, o(0, -46, 12, i === 1 ? Y : C) + p('M-19 6q1-42 19-42t19 42z', i === 1 ? Y : C)))).join('')
    + pessoa(534, 318, Y, 1.16) + l('M564 320v-74q0-13 11-13t10 11', V, 5) + ovelha(496, 306, 1.12) + ovelha(448, 316, 1.24) + ovelha(632, 312, 1.1) + ovelha(584, 326, 1.2)
    + p('M0 344q180-26 360-6t340-10v72H0z', N) + Array.from({ length: 25 }, (_, i) => trigo(14 + i * 28, 408, i % 2 ? .82 : 1, [Y, V, Y, E][i % 4], i % 3 ? 5 : -5)).join('');
  const arte = {
    MAT: { t: 'a estrela sobre Belém, os magos, o pastor e o campo de trigo', defs: () => '', f: () => noiteDoPainel() },
    JHN: { t: 'um barco no mar sob o sol', defs: k => `<pattern id="mar${k}" width="50" height="28" patternUnits="userSpaceOnUse"><rect width="50" height="28" fill="${M}"/><path d="M0 16q12.5-15 25 0t25 0" fill="none" stroke="${B}" stroke-width="3"/></pattern>`, f: k => `${marDoPainel}<rect y="188" width="700" height="112" fill="url(#mar${k})"/><path d="M346 178H552q-14 48-60 48H404q-44 0-58-48z" fill="${E}"/><path d="M352 190H547l-5 11H357z" fill="${V}"/><g fill="${V}" stroke="${E}" stroke-width="4" stroke-linejoin="round"><path d="M96 252q26-22 56 0l20-14v28l-20-14q-30 22-56 0z"/><path d="M232 274q22-18 46 0l16-11v22l-16-11q-24 18-46 0z"/><path d="M580 256q26-22 56 0l20-14v28l-20-14q-30 22-56 0z"/></g>` }
  };
  L.painel = (livro, feitos, atual, novo) => {
    const k = ++serie, n = L.livros[livro].vs.length, H = Math.ceil(n / 7) * 100, a = arte[livro];
    const pos = c => [((c - 1) % 7) * 100, Math.floor((c - 1) / 7) * 100];
    const peca = c => { const [x, y] = pos(c); return `<svg x="${x}" y="${y}" width="100" height="100" viewBox="${x} ${y} 100 100"${c === novo ? ' class="cai"' : ''}><rect width="700" height="${H}" fill="${V}"/><use href="#cena${k}"/></svg>`; };
    let r = `<svg class="painel" viewBox="0 0 700 ${H}" role="img" aria-label="Painel de azulejos de ${L.livros[livro].n}: ${a.t}. ${feitos.length} de ${n} azulejos colocados."><defs>${a.defs(k)}<g id="cena${k}">${a.f(k)}</g></defs><rect width="700" height="${H}" fill="#2B52B6"/><use href="#cena${k}" opacity=".24"/>${feitos.map(peca).join('')}`;
    if (atual) { const [x, y] = pos(atual); r += `<rect x="${x}" y="${y}" width="100" height="100" fill="${Y}"/><text x="${x + 50}" y="${y + 69}" text-anchor="middle" font-family="Literata, Georgia, serif" font-size="56" font-weight="700" fill="${E}">${atual}</text>`; }
    r += `<path d="M100 0V${H}M200 0V${H}M300 0V${H}M400 0V${H}M500 0V${H}M600 0V${H}${Array.from({ length: H / 100 - 1 }, (_, i) => `M0 ${(i + 1) * 100}H700`).join('')}" stroke="${A}" stroke-width="5"/>`;
    if (novo) { const [x, y] = pos(novo); r += `<rect x="${x + 3}" y="${y + 3}" width="94" height="94" fill="none" stroke="${Y}" stroke-width="7"/>`; }
    return r + '</svg>';
  };

  // faixa de azulejos (enfeite entre a pergunta e as respostas)
  L.faixa = () => { const k = ++serie; return `<svg class="faixa" height="30" width="100%" aria-hidden="true"><defs><pattern id="fx${k}" width="30" height="30" patternUnits="userSpaceOnUse"><rect x=".8" y=".8" width="28.4" height="28.4" rx="1" fill="${V}"/><circle cx="15" cy="15" r="5" fill="${Y}" stroke="${A}" stroke-width="1.5"/><circle cx="15" cy="15" r="9.3" fill="none" stroke="${A}" stroke-width="3.3" stroke-dasharray="2.1 5.2"/><path d="M.8 7.5A6.7 6.7 0 0 0 7.5.8H.8zM29.2 7.5A6.7 6.7 0 0 1 22.5.8h6.7zM.8 22.5a6.7 6.7 0 0 1 6.7 6.7H.8zM29.2 22.5a6.7 6.7 0 0 0-6.7 6.7h6.7z" fill="${M}"/></pattern></defs><rect width="100%" height="30" fill="url(#fx${k})"/></svg>`; };

  // livros que vêm depois
  const motivo = { folha: 'M4 16Q3 5 16 4 17 15 4 16zM4 16L12 8', onda: 'M3 8q3.5-4.5 7 0t7 0M3 14q3.5-4.5 7 0t7 0', chama: 'M10 3c6 5 6 11 0 14-6-3-6-9 0-14zM10 10c2 2 2 4 0 6-2-2-2-4 0-6z', coluna: 'M4 4h12M4 16h12M6.5 4v12M10 4v12M13.5 4v12' };
  L.quadro = (f, c) => { const k = ++serie, w = c > 28 ? 10 : c > 16 ? 7 : 4, h = c / w; return `<svg class="quadro" width="${w * 14}" height="${h * 14}" viewBox="0 0 ${w * 20} ${h * 20}" aria-hidden="true"><defs><pattern id="qd${k}" width="20" height="20" patternUnits="userSpaceOnUse"><rect x=".75" y=".75" width="18.5" height="18.5" rx="1" style="fill:var(--claro)"/><path d="${motivo[f]}" fill="none" style="stroke:var(--medio)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></pattern></defs><rect width="100%" height="100%" fill="url(#qd${k})"/></svg>`; };

  // figuras da linha do tempo
  const fig = {
    criacao: '<circle cx="20" cy="20" r="7" fill="F"/><circle cx="20" cy="20" r="13" fill="none" stroke="F" stroke-width="5" stroke-dasharray="2.4 5.77"/>',
    estrelas: '<path d="M14 7l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM27 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM29 7l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM12 27l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="F"/>',
    ondas: '<path d="M5 13q5-6 10 0t10 0 10 0M5 21q5-6 10 0t10 0 10 0M5 29q5-6 10 0t10 0 10 0" fill="none" stroke="F" stroke-width="3" stroke-linecap="round"/>',
    coroa: '<path d="M8 29V13l7 6 5-10 5 10 7-6v16z" fill="F"/>',
    muro: '<path d="M6 32V12h4v4h4v-4h4l-3 8 4 4-3 8zM34 32V12h-4v4h-4l-3 5 3 5-4 6z" fill="F"/>',
    estrela: '<path d="M20 4l3 12 10 3-10 3-3 15-3-15-10-3 10-3z" fill="F"/>',
    lampada: '<path d="M6 23c0-3 4-4 9-4h10c4 0 7-1 9-4 1 8-4 15-12 16v3H13v-3c-4-1-7-4-7-8z" fill="F"/><path d="M32 5c4 4 4 7 0 8-4-1-4-4 0-8z" fill="#FFFFFF"/>',
    cruz: '<path d="M17 5h6v9h9v6h-9v15h-6V20H8v-6h9z" fill="F"/>',
    chama: '<path d="M20 5c12 10 12 24 0 30C8 29 8 15 20 5z" fill="F"/><path d="M20 18c5 5 5 11 0 14-5-3-5-9 0-14z" fill="T"/>',
    carta: '<path d="M9 7h18a5 5 0 0 1 5 5v21H14a5 5 0 0 1-5-5z" fill="F"/><path d="M14 14h12M14 20h12M14 26h8" stroke="T" stroke-width="2.4" stroke-linecap="round"/>'
  };
  L.figura = (n, tipo) => { const [t, f] = tipo === 'agora' ? [Y, E] : tipo === 'trilha' ? [A, '#FFFFFF'] : ['var(--claro)', 'var(--medio)']; return `<svg width="58" height="58" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="2" fill="${t}"/>${fig[n].replaceAll('"F"', `"${f}"`).replaceAll('"T"', `"${t}"`)}</svg>`; };

  // ícones
  const ic = {
    hoje: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>', trilha: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', biblia: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>', caderno: '<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>',
    revisao: '<path d="M8 7V3h13v13h-4"/><path d="M3 7h13v13H3z"/><path d="M6.500 11.500h6M6.500 15.500h4"/>', ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>', voltar: '<path d="M15 5l-7 7 7 7"/>', ir: '<path d="M9 5l7 7-7 7"/>', sair: '<path d="M20 12H5M11 5.500L4.500 12 11 18.500"/>', certo: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', errado: '<path d="M7 7l10 10M17 7L7 17"/>', fechar: '<path d="M6 6l12 12M18 6L6 18"/>', busca: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>', mais: '<path d="M12 5v14M5 12h14"/>', fora: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', tempo: '<path d="M12 3v18M12 6h8M12 12H4M12 18h8"/>', palavras: '<path d="M4 19L9.500 5 15 19M6 14.500h7M17 9h4M17 14h4M19 19h2"/>'
  };
  L.icone = (n, t = 24, cheio) => cheio && n === 'trilha' ? `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg>` : `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="${cheio ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
  L.logo = (t = 36) => `<svg width="${t}" height="${t}" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="3" fill="${V}"/><path d="M5 20c0-3 4-4 9-4h9c4 0 6-1 8-3 1 6-3 13-11 14v3h-9v-3c-4-1-6-4-6-7z" fill="${A}"/><path d="M29 5c3 3 3 6 0 7-3-1-3-4 0-7z" fill="${Y}"/></svg>`;
})();
