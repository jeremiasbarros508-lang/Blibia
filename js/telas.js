// Telas: cada função devolve o HTML de uma tela. Quem troca de tela e reage a toque é o app.js.
(function () {
  'use strict';
  const L = window.LAMPADA, N = L.n, e = N.esc, r = N.rico, ic = L.icone;
  const PASSOS = ['contexto', 'leitura', 'perguntas', 'pratica'];
  const NOMES = { contexto: 'Contexto', leitura: 'Leitura', perguntas: 'Perguntas', pratica: 'Na prática' };
  const T = L.telas = { PASSOS };
  const s = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const seta = ic('ir', 20);

  // trecho em destaque: aspas, e reticências quando o versículo foi cortado
  const trecho = (c, v, t) => { const [a, b] = N.corte(c, v, t); return `“${a}${e(t)}${b}”`; };
  const lacuna = (k, miolo) => { const [a, b] = N.corte(k.c, k.v, k.t); let r = '', u = 0; for (const i of N.onde(k.t, k.certa)) if (k.t.substr(i, k.certa.length) === k.certa) { r += e(k.t.slice(u, i)) + miolo; u = i + k.certa.length; } return `“${a}${r}${e(k.t.slice(u))}${b}”`; };
  const porte = t => t.length < 42 ? 'g' : t.length < 95 ? 'm' : 'p';

  // ---------- navegação ----------
  const ITENS = [['hoje', 'Hoje'], ['trilha', 'Trilha'], ['biblia', 'Bíblia'], ['caderno', 'Caderno'], ['revisao', 'Revisão', 1], ['palavras', 'Palavras antigas', 1], ['linha-do-tempo', 'Linha do tempo', 1], ['ajustes', 'Ajustes', 1]];
  const IC = { 'linha-do-tempo': 'tempo' };
  T.nav = ativo => `<a class="nav-logo" href="#/hoje">${L.logo(34)}<span>Lâmpada</span></a><ul>${ITENS.map(([k, n, so]) => `<li${so ? ' class="so-pc"' : ''}><a href="#/${k}"${ativo === k ? ' aria-current="page"' : ''}>${ic(IC[k] || k, 24, ativo === k && ['hoje', 'trilha'].includes(k))}<span>${n}</span>${k === 'revisao' && N.paraHoje().length ? `<b class="conta" aria-label="${s(N.paraHoje().length, 'cartão', 'cartões')} para hoje">${N.paraHoje().length}</b>` : ''}</a></li>`).join('')}</ul>`;
  const topo = (t, extra = '', volta = '', sub = '') => `<header class="topo${volta ? ' com-volta' : ''}">${volta ? `<a class="bi so-cel" href="${volta}" aria-label="Voltar">${ic('voltar')}</a>` : ''}<div><h1 tabindex="-1">${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${extra}</header>`;

  // ---------- hoje ----------
  T.hoje = () => {
    const f = N.feitos(), prox = N.proxima(), h = N.hoje(), fezHoje = f.some(c => N.feito(c).d === h), and = N.e.licao, total = N.total();
    const seq = N.sequencia(), due = N.paraHoje().length, pr = N.proximaRevisao();
    const c = prox || total, m = N.minutos(c), soma = Object.values(m).reduce((a, b) => a + b, 0);
    const come = and && and.c === c && and.passo !== 'contexto', ate = come ? PASSOS.indexOf(and.passo) : 0;
    const faltam = total - f.length;
    let cab, botao;
    if (!prox) {
      cab = `<p class="olho">João, ${total} de ${total}</p><h1 tabindex="-1">Painel de João completo</h1><p>Você passou pelo livro inteiro. A revisão continua trazendo os versículos de volta.</p>`;
      botao = `<a class="bt am" href="#/trilha"><span>Rever um capítulo</span>${seta}</a>`;
    } else if (fezHoje && !come) {
      cab = `<p class="olho">Lição de hoje feita</p><h1 tabindex="-1">Amanhã, João ${c}</h1><p>${e(N.titulo(c))}. Já são ${s(f.length, 'azulejo', 'azulejos')} de ${total}.</p>`;
      botao = `<a class="bt vz" href="#/licao/${c}/contexto"><span>Quero fazer João ${c} agora</span><span>${soma} min</span></a>`;
    } else {
      cab = `<p class="olho">João ${c}</p><h1 tabindex="-1">${e(N.titulo(c))}</h1><p>${f.length ? `Cada capítulo é um azulejo. ${f.length === 1 ? 'Já é 1' : `Já são ${f.length}`} de ${total}.` : `Cada capítulo é um azulejo. São ${total} para fechar o painel.`}</p>`;
      botao = `<a class="bt am" href="#/licao/${c}/${come ? and.passo : 'contexto'}"><span>${come ? 'Continuar a lição' : 'Começar a lição'}</span><span>${come ? NOMES[and.passo] : soma + ' min'}</span></a>`;
    }
    const passos = [['contexto', '<b>Contexto</b> do capítulo'], ['leitura', `<b>Leitura</b> de João ${c}`], ['perguntas', '<b>3 perguntas</b> sobre o que você leu'], ['pratica', '<b>Na prática</b>, para levar pro dia']];
    return `<div class="hoje"><header class="marca so-cel">${L.logo()}<span>Lâmpada</span>${seq > 1 ? `<b>${seq} dias seguidos</b>` : ''}<a class="bi" href="#/ajustes" aria-label="Ajustes">${ic('ajustes')}</a></header>
<section class="capa">${L.painel(f, prox && !(fezHoje && !come) ? c : null, `Painel de azulejos do livro de João: um barco no mar sob o sol. ${f.length} de ${total} azulejos colocados.`)}<div class="capa-t">${cab}${botao}${seq > 1 ? `<p class="so-pc seq">${seq} dias seguidos</p>` : ''}</div></section>
<div class="hoje-l">${prox ? `<section><h2>${fezHoje && !come ? 'Na próxima lição' : 'Na lição de hoje'}</h2><ol class="linhas">${passos.map(([k, t], i) => `<li><a href="#/licao/${c}/${k === 'pratica' ? 'perguntas' : k}"><span>${t}</span><span class="dim">${i < ate ? 'feito' : m[k] + ' min'}</span></a></li>`).join('')}</ol></section>` : ''}
${and && and.c !== c && and.passo !== 'contexto' ? `<a class="cartao" href="#/licao/${and.c}/${and.passo}"><span><b>Continuar João ${and.c}</b>Você parou em ${NOMES[and.passo].toLowerCase()}</span>${seta}</a>` : ''}
${due ? `<a class="cartao" href="#/revisao">${ic('revisao', 30)}<span><b>Revisar ${s(due, 'cartão', 'cartões')}</b>Para não esquecer o que já viu</span>${seta}</a>` : pr ? `<p class="dim">Próxima revisão ${N.quando(pr.d)}, com ${s(pr.n, 'cartão', 'cartões')}.</p>` : ''}
${N.guarda ? '' : '<p class="alerta">Este navegador não está guardando seu progresso. Saia da aba anônima ou libere os dados deste site.</p>'}</div></div>`;
  };

  // ---------- lição ----------
  const topoLicao = (c, passo) => {
    const i = PASSOS.indexOf(passo), ant = PASSOS[i - 1];
    return `<header class="lt"><a class="bi" href="${i && passo !== 'pratica' ? `#/licao/${c}/${ant}` : '#/hoje'}" aria-label="${i && passo !== 'pratica' ? 'Voltar para ' + NOMES[ant].toLowerCase() : 'Voltar para hoje'}">${ic('voltar')}</a><span class="lt-n">João ${c}</span><div class="lp" aria-hidden="true">${PASSOS.map((_, k) => `<span${k <= i ? ' class="on"' : ''}></span>`).join('')}</div><span class="lt-p">${i + 1} de 4</span></header>`;
  };
  T.contexto = c => {
    const x = N.licao(c).ctx, m = N.minutos(c);
    return `${topoLicao(c, 'contexto')}<div class="ctx"><div class="ctx-c">${L.cena(c)}</div><div class="ctx-t"><h1 tabindex="-1">${e(x.h)}</h1>${x.p.map(p => `<p>${r(p)}</p>`).join('')}<dl class="fatos">${x.f.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${r(b)}</dd></div>`).join('')}</dl>${x.fora ? `<div class="fora"><h2>De fora da Bíblia</h2><p>${r(x.fora)}</p></div>` : ''}<p class="nota">Explicação do app. Só o que está entre aspas é texto bíblico.</p><a class="bt" href="#/licao/${c}/leitura"><span>Ler João ${c}</span><span>${m.leitura} min</span></a></div></div>`;
  };
  const letra = () => `<div class="letra"><button type="button" data-a="menor" aria-label="Diminuir a letra"${N.e.aj.tam === 0 ? ' disabled' : ''}>A</button><button type="button" data-a="maior" aria-label="Aumentar a letra"${N.e.aj.tam === 3 ? ' disabled' : ''}>A</button></div>`;
  const leitor = (c, cab, fim) => {
    const vs = N.versos(c);
    const partes = N.licao(c).b.map(([a, b, t]) => `<h2 class="parte">${e(t)} <span>${a} a ${b}</span></h2>${vs.slice(a - 1, b).map((x, k) => { const v = a + k, id = `JHN.${c}.${v}`; return `<p class="v${N.e.marcas[id] ? ' mk' : ''}" data-v="${v}" id="v${v}"><button type="button" class="vn" data-a="verso" data-v="${v}" aria-label="Versículo ${v}, ver explicação">${v}</button><span>${e(x)}</span>${N.e.notas.some(n => n.ref === id) ? '<i class="tem" title="Tem anotação"></i>' : ''}</p>`; }).join('')}`).join('');
    return `<div class="leitor" data-c="${c}"><div class="folha">${cab}<p class="nota">Toque num versículo para ver a explicação, o comentário e o grego. Os títulos em azul são do app, não do texto.</p><article class="texto" data-tam="${N.e.aj.tam}">${partes}</article>${fim}</div><aside class="pv" id="pv" aria-label="Sobre o versículo"><div class="pv-vazio so-pc"><h2>Sobre o versículo</h2><p>Toque num versículo. Aqui aparecem a explicação do trecho, o comentário e o texto original, palavra por palavra.</p></div></aside></div>`;
  };
  T.leitura = c => `${topoLicao(c, 'leitura')}${leitor(c, `<div class="folha-t"><h1 tabindex="-1">João ${c}</h1>${letra()}</div>`, `<a class="bt" href="#/licao/${c}/perguntas"><span>Terminei de ler</span>${seta}</a>`)}`;
  const ABAS = [['explicacao', 'Explicação'], ['comentario', 'Comentário'], ['original', 'Original']];
  const explica = (c, v) => {
    const id = `JHN.${c}.${v}`, b = N.licao(c).b.find(x => v >= x[0] && v <= x[1]), g = N.palavras(c, v), k = N.correcao(c, v), notas = N.e.notas.filter(n => n.ref === id), t = N.e.aj.graf === '1911' ? N.versos(c, 'hoje')[v - 1] : N.versos(c, '1911')[v - 1];
    return `<h3>Explicação dos versículos ${b[0]} a ${b[1]}</h3><p>${r(b[3])}</p>
${g.length ? `<h3>${g.length > 1 ? 'Palavras antigas' : 'Palavra antiga'}</h3><dl class="gl">${g.map(x => `<div><dt>${e(x.p)}</dt><dd>${r(x.d)}</dd></div>`).join('')}</dl>` : ''}
${notas.length ? `<h3>Suas anotações</h3>${notas.map(n => `<p class="minha">${e(n.x)}</p>`).join('')}` : ''}
<details><summary>${N.e.aj.graf === '1911' ? 'Com a grafia de hoje' : 'Como se escrevia em 1911'}</summary><p class="orig">${e(t)}</p>${k ? `<p>Correção: a cópia digital de 1911 traz “${e(k.de)}” (${e(k.por)}). Aqui está “${e(k.hoje)}”.</p>` : ''}</details>
<a class="ext" href="${N.arc(c, v)}" target="_blank" rel="noopener">Comparar com a ARC atual, na YouVersion ${ic('fora', 16)}</a>`;
  };
  const comenta = (c, v) => {
    const x = N.comentario(c, v), m = N.comenta;
    return `<div class="cm"><h3 class="cm-t">${e(x.t)}</h3>${x.s.map(s => `${s.h ? `<h4>${e(s.h)}</h4>` : ''}${s.p.map(p => `<p>${m(p)}</p>`).join('')}`).join('')}
${x.r ? `<h4>Veja também</h4><p class="cm-r">${x.r.map(N.passagem).join('')}</p>` : ''}
${x.a ? `<details><summary>Referências da edição de 1911</summary><p class="cm-a">${x.a.map(N.passagem).join(' ')}</p></details>` : ''}
<p class="nota">Comentário do app, não é texto bíblico. Base: o grego, o hebraico, dicionários e as referências da edição de 1911.</p></div>`;
  };
  const curto = s => { const l = N.lema(s); return s === 3588 ? 'artigo' : l.sentido.replace(/^\(|\)$/g, '').split(/[;,(]/)[0].trim(); };
  T.palavraGrega = w => {
    const l = N.lema(w.s), on = N.ondeLema(w.s), nome = /^(nome|título) /.test(l.sentido), ate = 14;
    return `<div class="gr-d"><p><b>${nome ? 'O que é' : 'Sentido'}:</b> ${e(l.sentido)}.</p><p><b>No dicionário:</b> ${e(l.l)} (<span lang="grc">${e(l.g)}</span>)</p><p><b>Em João:</b> ${l.n === 1 ? 'só aqui' : l.n + ' vezes'}.${l.n > 1 && on.length <= 130 ? ` ${on.slice(0, ate).map(([a, b]) => `<a href="#/biblia/${a}/${b}">${a}:${b}</a>`).join(', ')}${on.length > ate ? ` e mais ${on.length - ate} versículos` : ''}.` : ''}</p></div>`;
  };
  const original = (c, v) => {
    const k = N.comentario(c, v).k || {};
    return `<div class="gr-h" aria-hidden="true"><span>Grego</span><span>Como se lê</span><span>Na Almeida</span></div>
<ol class="gr">${N.grego(c, v).map((w, i) => `<li${k[i] ? ' class="ch"' : ''}><button type="button" data-a="palavra" data-i="${i}" aria-expanded="false"><span lang="grc">${e(w.g)}</span><span>${e(w.l)}</span><span>${w.pt ? e(w.pt) : `<i>(${e(curto(w.s))})</i>`}</span></button>${k[i] && k[i].toLowerCase() !== w.pt.toLowerCase() ? `<p class="gr-s">${e(k[i])}</p>` : ''}</li>`).join('')}</ol>
<p class="nota">Toque numa palavra para ver o sentido e onde mais ela aparece. Em azul, as que o comentário explica. Entre parênteses, palavra que a Almeida juntou com a vizinha ou não precisou traduzir.</p>
<details><summary>Como pronunciar</summary><p>O acento marca a sílaba forte. <b>kh</b> é um r raspado, como o ch do alemão. <b>th</b> é o do inglês <i lang="en">think</i>. <b>h</b> é soprado, como em <i lang="en">house</i>. <b>y</b> é o u do francês: boca de u, som de i. É a leitura ensinada nas escolas de teologia. No tempo de João a fala já estava mudando, e o grego de hoje soa diferente.</p></details>
<p class="nota">Texto grego: Textus Receptus, a base da Almeida. Dados do grego: STEP Bible, <a href="https://www.STEPBible.org" target="_blank" rel="noopener">www.STEPBible.org</a>, licença CC BY 4.0, adaptados. A ligação com as palavras da Almeida foi feita por programa e revisada; se achar um deslize, vale o texto.</p>`;
  };
  // o: { aba, falhou }
  T.verso = (c, v, o = { aba: 'explicacao' }) => {
    const id = `JHN.${c}.${v}`, aba = o.aba, precisa = aba === 'comentario' ? ['comentario'] : aba === 'original' ? ['comentario', 'grego'] : [], falta = precisa.some(x => !N.tem(x)), t = N.versos(c)[v - 1];
    const corpo = falta ? (o.falhou ? '<p>Não deu para abrir agora. Veja se a internet está ligada e toque de novo na aba.</p>' : '<p class="nota" role="status">Abrindo…</p>') : aba === 'comentario' ? comenta(c, v) : aba === 'original' ? original(c, v) : explica(c, v);
    return `<div class="pv-t"><button type="button" class="bi so-cheio" data-a="sai-cheio" aria-label="Voltar para a leitura">${ic('sair')}</button><h2 tabindex="-1">João ${c}:${v}</h2><button type="button" class="bi so-cheio" data-a="vizinho" data-d="-1" aria-label="Versículo anterior"${v > 1 ? '' : ' disabled'}>${ic('voltar')}</button><button type="button" class="bi so-cheio" data-a="vizinho" data-d="1" aria-label="Próximo versículo"${v < N.versos(c).length ? '' : ' disabled'}>${ic('ir')}</button><button type="button" class="bi so-folha" data-a="fecha-verso" aria-label="Fechar">${ic('fechar')}</button></div>
<p class="pv-x so-cheio">${e(t)}</p>
<div class="pv-a" role="tablist" aria-label="O que ver">${ABAS.map(([k, n]) => `<button type="button" role="tab" id="aba-${k}" data-a="aba" data-k="${k}" aria-selected="${k === aba}" aria-controls="pv-c">${n}</button>`).join('')}</div>
<div class="pv-c" id="pv-c" role="tabpanel" aria-labelledby="aba-${aba}">${corpo}</div>
<div class="pv-b"><button type="button" data-a="marcar" aria-pressed="${!!N.e.marcas[id]}">${N.e.marcas[id] ? 'Desmarcar' : 'Marcar'}</button><button type="button" data-a="anotar">Anotar</button><button type="button" data-a="duvida">Dúvida</button><button type="button" data-a="copiar">Copiar</button></div>`;
  };

  // perguntas da lição e cartões da revisão usam o mesmo desenho de resposta
  const opcoes = (ops, certa, esc, dois) => `<div class="ops${dois ? ' dois' : ''}">${ops.map(o => { const st = esc == null ? '' : o === certa ? ' certa' : o === esc ? ' errada' : ' fora'; return `<button type="button" class="op${st}" data-a="escolher" data-o="${e(o)}"${esc == null ? '' : ' aria-disabled="true"'}><span>${e(o)}</span>${st === ' certa' ? ic('certo') + '<i class="sr">resposta certa</i>' : st === ' errada' ? ic('errado') + '<i class="sr">sua resposta</i>' : ''}</button>`; }).join('')}</div>`;
  T.perguntas = (c, u) => {
    const [v, t, p, ops, x] = N.licao(c).q[u.i], ok = u.esc === ops[0];
    return `${topoLicao(c, 'perguntas')}<div class="q"><div class="q-c"><p>Pergunta ${u.i + 1} de 3</p><blockquote class="${porte(t)}">${trecho(c, v, t)}</blockquote><p>João ${c}:${v}</p></div>${L.faixa()}<div class="q-r"><h1 tabindex="-1">${r(p)}</h1>${opcoes(N.embaralha(ops, `${c}.${u.i}.${N.hoje()}`), ops[0], u.esc)}<div aria-live="polite">${u.esc == null ? '' : `<div class="volta"><b>${ok ? 'Isso mesmo' : 'Não foi dessa vez'}</b>${r(x)}${ok ? '' : ' Esta pergunta volta amanhã na revisão.'}</div>`}</div><button type="button" class="bt" data-a="avancar"${u.esc == null ? ' disabled' : ''}><span>${u.i < 2 ? 'Próxima pergunta' : 'Terminar'}</span>${seta}</button></div></div>`;
  };
  T.pratica = (c, novo) => {
    const li = N.licao(c), f = N.feitos(), falta = N.total() - f.length, a = N.feito(c).a, prox = N.proxima(), ja = N.e.notas.find(n => n.tipo === 'pratica' && n.ref === 'JHN.' + c);
    return `${topoLicao(c, 'pratica')}<div class="fim"><div class="capa">${L.painel(f, null, `Painel de João com ${f.length} de ${N.total()} azulejos.`, novo ? c : 0)}<div class="capa-t"><h1 tabindex="-1">${falta ? `Azulejo ${c} no lugar` : 'Painel de João completo'}</h1><p>Você acertou ${a} de 3. ${falta ? (falta === 1 ? 'Falta 1 capítulo' : `Faltam ${falta} capítulos`) + ' para fechar o painel de João.' : 'Você passou pelos 21 capítulos.'}</p></div></div>
<div class="fim-t"><h2>Na prática</h2><p>${r(li.pr)}</p><label for="pr">Sua resposta, se quiser guardar</label><textarea id="pr" rows="3">${ja ? e(ja.x) : ''}</textarea><button type="button" class="bt" data-a="guarda-pratica" data-c="${c}"><span>Terminar por hoje</span>${seta}</button>${prox && prox !== c ? `<button type="button" class="bt lk" data-a="guarda-pratica" data-c="${c}" data-ir="#/licao/${prox}/contexto"><span>Seguir para João ${prox}</span></button>` : ''}<p class="dim">Os versículos deste capítulo voltam na revisão em 1, 3, 7, 16 e 35 dias.</p></div></div>`;
  };

  // ---------- revisão ----------
  T.revisao = u => {
    if (!u.fila.length) {
      const p = N.proximaRevisao();
      return `${topo('Revisão', '', '#/hoje')}<div class="miolo"><p class="vazio"><b>${p ? 'Nada para revisar hoje' : 'Ainda não há cartões'}</b>${p ? `A próxima revisão é ${N.quando(p.d)}, com ${s(p.n, 'cartão', 'cartões')}.` : 'Eles aparecem no dia seguinte à sua primeira lição, para os versículos ficarem na memória.'}</p><a class="bt" href="#/hoje"><span>Ir para a lição</span>${seta}</a></div>`;
    }
    if (u.i >= u.fila.length) {
      const p = N.proximaRevisao(), resto = N.paraHoje().length;
      return `${topo('Revisão feita', '', '#/hoje')}<div class="miolo"><p class="placar"><b>${u.certos}</b> de ${u.fila.length}</p><p class="vazio">${u.certos === u.fila.length ? 'Você lembrou de todos.' : 'Os que você errou voltam amanhã. Os outros demoram cada vez mais para voltar.'}${p ? ` Próxima revisão ${N.quando(p.d)}.` : ''}</p>${resto ? `<button type="button" class="bt" data-a="mais-revisao"><span>Revisar mais ${resto}</span>${seta}</button><a class="bt lk" href="#/hoje"><span>Voltar para hoje</span></a>` : `<a class="bt" href="#/hoje"><span>Voltar para hoje</span>${seta}</a>`}</div>`;
    }
    const k = N.cartao(u.fila[u.i]), resp = u.esc != null, ok = u.esc === k.certa;
    const corpo = k.tipo === 'k' ? lacuna(k, resp ? `<mark>${e(k.certa)}</mark>` : '<span class="lacuna"><i class="sr">palavra que falta</i></span>') : trecho(k.c, k.v, k.t);
    return `<header class="lt"><a class="bi" href="#/hoje" aria-label="Sair da revisão">${ic('fechar')}</a><span class="lt-n">Revisão</span><div class="lp um" aria-hidden="true"><span style="--p:${(u.i + (resp ? 1 : 0)) / u.fila.length}"></span></div><span class="lt-p">${u.i + 1} de ${u.fila.length}</span></header><div class="q"><div class="q-c"><p>João ${k.c}:${k.v}</p><blockquote class="${porte(k.t)}">${corpo}</blockquote></div>${L.faixa()}<div class="q-r"><h1 tabindex="-1">${k.tipo === 'k' ? 'Qual palavra falta?' : r(k.p)}</h1>${opcoes(N.embaralha(k.ops, k.id + N.hoje()), k.certa, u.esc, k.tipo === 'k')}<div aria-live="polite">${resp ? `<div class="volta"><b>${ok ? (u.volta ? `Certo. Volta ${N.quando(u.volta)}` : 'Certo. Esse você já sabe de cor') : `Era “${e(k.certa)}”. Volta amanhã`}</b>${r(k.x)} <a href="#/biblia/${k.c}/${k.v}">Ler no capítulo</a></div>` : ''}</div><button type="button" class="bt" data-a="avancar"${resp ? '' : ' disabled'}><span>${u.i < u.fila.length - 1 ? 'Próximo cartão' : 'Terminar'}</span>${seta}</button></div></div>`;
  };

  // ---------- trilha ----------
  T.trilha = () => {
    const f = N.feitos(), prox = N.proxima(), total = N.total();
    return `${topo('Trilha', '', '', `João, ${f.length} de ${total} capítulos`)}<div class="miolo largo"><div class="grade"><div>${L.painel(f, prox, `Painel de João: ${f.length} de ${total} azulejos colocados.`)}<ol>${Array.from({ length: total }, (_, i) => i + 1).map(c => `<li><a href="#/licao/${c}/contexto"${c === prox ? ' class="ag"' : N.feito(c) ? ' class="ok"' : ''} aria-label="João ${c}: ${e(N.titulo(c))}${N.feito(c) ? ', feito' : c === prox ? ', próxima lição' : ''}"><span>${c}</span></a></li>`).join('')}</ol></div></div>
<ol class="linhas lic">${Array.from({ length: total }, (_, i) => i + 1).map(c => `<li${c === prox ? ' class="ag"' : ''}><a href="#/licao/${c}/contexto"><span class="num">${c}</span><span>${e(N.titulo(c))}</span><span class="dim">${N.feito(c) ? ic('certo', 20) + '<i class="sr">feito</i>' : c === prox ? 'próxima' : ''}</span></a></li>`).join('')}</ol>
<section class="depois"><h2>Depois de João</h2><p class="dim">As lições destes livros ainda não estão prontas. A ordem é esta.</p><ul>${L.proximos.map(l => `<li>${L.quadro(l.f, l.c)}<div><b>${e(l.n)}</b><span class="dim">${l.c} capítulos</span><p>${e(l.x)}</p></div></li>`).join('')}</ul></section>
<a class="cartao so-cel" href="#/linha-do-tempo">${ic('tempo', 28)}<span><b>Linha do tempo</b>Onde cada livro entra na história</span>${seta}</a></div>`;
  };

  // ---------- bíblia ----------
  T.biblia = c => {
    const n = N.total(), ir = (k, t, i) => k >= 1 && k <= n ? `<a class="bi" href="#/biblia/${k}" aria-label="${t}, João ${k}">${ic(i)}</a>` : `<span class="bi off">${ic(i)}</span>`;
    const cab = `<div class="folha-t bib"><h1 tabindex="-1" class="sr">João ${c}</h1>${ir(c - 1, 'Capítulo anterior', 'voltar')}<label class="cap"><span class="sr">Capítulo</span><select data-m="capitulo">${Array.from({ length: n }, (_, i) => `<option value="${i + 1}"${i + 1 === c ? ' selected' : ''}>João ${i + 1}</option>`).join('')}</select></label>${ir(c + 1, 'Próximo capítulo', 'ir')}${letra()}</div>`;
    const fim = `<div class="fim-cap">${c < n ? `<a class="bt" href="#/biblia/${c + 1}"><span>Continuar em João ${c + 1}</span>${seta}</a>` : ''}<a class="bt lk" href="#/licao/${c}/contexto"><span>${N.feito(c) ? 'Refazer' : 'Fazer'} a lição de João ${c}</span></a><a class="bt lk so-cel" href="#/palavras"><span>Palavras antigas</span></a><p class="nota">Almeida Revista e Corrigida, Lisboa, 1911${N.e.aj.graf === '1911' ? '' : ', com a grafia de hoje'}. <a href="#/sobre">Sobre o texto</a></p></div>`;
    return leitor(c, cab, fim);
  };

  // ---------- caderno ----------
  const TIPO = { nota: 'Nota', duvida: 'Dúvida', pratica: 'Na prática', marca: 'Marcado' };
  T.itens = u => {
    const b = N.plano(u.b.trim());
    let l = [...N.e.notas.map((n, i) => ({ ...n, i })), ...Object.keys(N.e.marcas).map((k, i) => ({ id: 'm:' + k, ref: k, tipo: 'marca', x: '', d: N.e.marcas[k], i: i - 1e4 }))];
    if (u.f === 'notas') l = l.filter(n => n.tipo === 'nota' || n.tipo === 'pratica'); if (u.f === 'marcas') l = l.filter(n => n.tipo === 'marca'); if (u.f === 'duvidas') l = l.filter(n => n.tipo === 'duvida');
    const txt = n => { const q = N.ref(n.ref); return q && q.v ? N.versos(q.c, 'hoje')[q.v - 1] : ''; };
    if (b) l = l.filter(n => N.plano(`${n.x} ${N.nome(n.ref)} ${txt(n)}`).includes(b));
    l.sort((a, c) => c.d.localeCompare(a.d) || c.i - a.i);
    if (!l.length) { const nada = !N.e.notas.length && !Object.keys(N.e.marcas).length; return `<p class="vazio"><b>${nada ? 'Seu caderno está vazio' : 'Nada encontrado'}</b>${nada ? 'Toque num versículo durante a leitura para marcar, anotar ou guardar uma dúvida. Tudo aparece aqui.' : 'Tente outra palavra ou outro filtro.'}</p>`; }
    return `<ul class="itens">${l.map(n => { const q = N.ref(n.ref); return `<li class="t-${n.tipo}"><div class="it-c"><span>${n.ref ? `<a href="#/biblia/${q.c}${q.v ? '/' + q.v : ''}">${N.nome(n.ref)}</a>` : '<b>Nota solta</b>'}</span><span class="dim">${TIPO[n.tipo]}${n.ok ? ', resolvida' : ''}, ${N.quando(n.d)}</span></div>${txt(n) ? `<blockquote>${e(txt(n))}</blockquote>` : ''}${n.x ? `<p>${e(n.x)}</p>` : ''}<div class="it-b">${n.tipo === 'marca' ? '' : `<button type="button" data-a="editar" data-id="${n.id}">Editar</button>`}${n.tipo === 'duvida' ? `<button type="button" data-a="resolver" data-id="${n.id}">${n.ok ? 'Reabrir' : 'Já resolvi'}</button>` : ''}<button type="button" data-a="apagar" data-id="${n.id}">${n.tipo === 'marca' ? 'Desmarcar' : 'Apagar'}</button></div></li>`; }).join('')}</ul>`;
  };
  T.caderno = u => `${topo('Caderno', `<button type="button" class="bt mini" data-a="nova-nota">${ic('mais', 20)}<span>Nova nota</span></button>`)}<div class="miolo"><div class="busca">${ic('busca', 20)}<input type="search" data-m="busca" value="${e(u.b)}" placeholder="Buscar no caderno" aria-label="Buscar no caderno"></div><div class="filtros" role="group" aria-label="Filtrar">${[['tudo', 'Tudo'], ['notas', 'Notas'], ['marcas', 'Marcados'], ['duvidas', 'Dúvidas']].map(([k, n]) => `<button type="button" data-a="filtro" data-f="${k}" aria-pressed="${u.f === k}">${n}</button>`).join('')}</div><div id="itens" aria-live="polite">${T.itens(u)}</div>${N.e.notas.length || Object.keys(N.e.marcas).length ? '<button type="button" class="bt lk" data-a="copiar-tudo"><span>Copiar tudo como texto</span></button>' : ''}</div>`;

  // ---------- palavras, tempo, ajustes, sobre ----------
  T.listaPalavras = b => {
    const q = N.plano(b.trim()), l = L.glossario.filter(g => !q || N.plano([g.p, ...g.f].join(' ')).includes(q));
    const onde = g => { if (g.so) return g.so[0]; for (let c = 1; c <= N.total(); c++) { const vs = N.versos(c, 'hoje'); for (let v = 0; v < vs.length; v++) if (g.f.some(f => N.acha(vs[v], f))) return `${c}:${v + 1}`; } };
    return l.length ? `<dl class="gl grande">${l.map(g => { const o = onde(g); return `<div><dt>${e(g.p)}</dt><dd>${r(g.d)} <a href="#/biblia/${o.replace(':', '/')}">João ${o}</a></dd></div>`; }).join('')}</dl>` : '<p class="vazio"><b>Nada encontrado</b>Tente só o começo da palavra.</p>';
  };
  T.palavras = u => `${topo('Palavras antigas', '', '#/biblia', `${L.glossario.length} palavras que aparecem em João`)}<div class="miolo"><section class="dicas"><h2>Para ler a Almeida sem travar</h2><dl class="gl">${L.comoLer.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${r(b)}</dd></div>`).join('')}</dl></section><div class="busca">${ic('busca', 20)}<input type="search" data-m="palavra" value="${e(u.b)}" placeholder="Buscar palavra" aria-label="Buscar palavra"></div><div id="palavras" aria-live="polite">${T.listaPalavras(u.b)}</div></div>`;
  T.tempo = () => `${topo('Linha do tempo', '', '#/trilha')}<div class="miolo"><ol class="tempo">${L.tempo.map(t => { const ag = t.joao && N.proxima(); return `<li${ag ? ' class="ag"' : t.trilha ? ' class="tr"' : ''}>${L.figura(t.d, ag ? 'agora' : t.trilha ? 'trilha' : '')}<div><b>${e(t.t)}</b><span>${e(t.r)}${ag ? ', você está aqui' : ''}</span></div><span class="ano">${e(t.q)}</span></li>`; }).join('')}</ol><p class="nota">Em azul forte, os livros da sua trilha. As datas são aproximadas, e a do Êxodo é discutida pelos estudiosos.</p></div>`;
  const radios = (nome, val, ops) => `<div class="radios">${ops.map(([k, t, d]) => `<label><input type="radio" name="${nome}" value="${k}"${String(val) === String(k) ? ' checked' : ''}><span>${t}${d ? `<small>${d}</small>` : ''}</span></label>`).join('')}</div>`;
  T.ajustes = instalar => `${topo('Ajustes', '', '#/hoje')}<div class="miolo aj"><fieldset><legend>Tamanho da letra na leitura</legend>${radios('tam', N.e.aj.tam, [[0, 'Pequena'], [1, 'Média'], [2, 'Grande'], [3, 'Muito grande']])}<p class="amostra texto" data-tam="${N.e.aj.tam}">${e(N.versos(8, N.e.aj.graf)[11])}</p></fieldset>
<fieldset><legend>Grafia do texto bíblico</legend>${radios('graf', N.e.aj.graf, [['hoje', 'De hoje', 'ele, também, santifica'], ['1911', 'De 1911', 'elle, tambem, sanctifica']])}<p class="dim">As palavras são as mesmas nas duas. <a href="#/sobre">Sobre o texto</a></p></fieldset>
<fieldset><legend>Cores</legend>${radios('tema', N.e.aj.tema, [['auto', 'Igual ao aparelho'], ['claro', 'Claro'], ['escuro', 'Escuro']])}</fieldset>
<section><h2>Usar como aplicativo</h2><p>${instalar ? 'Dá para instalar e abrir sem internet.' : 'No celular, abra o menu do navegador e escolha “Adicionar à tela inicial”. Depois da primeira vez, abre sem internet.'}</p>${instalar ? '<button type="button" class="bt mini" data-a="instalar"><span>Instalar</span></button>' : ''}</section>
<section><h2>Cópia de segurança</h2><p>Progresso e caderno ficam só neste aparelho, neste navegador. Baixe uma cópia de vez em quando, e use o arquivo para passar tudo para outro aparelho.</p><div class="dupla"><button type="button" class="bt mini" data-a="baixar"><span>Baixar cópia</span></button><label class="bt mini vz2"><span>Restaurar cópia</span><input type="file" class="sr" accept="application/json,.json" data-m="restaurar"></label></div></section>
<section><h2>Recomeçar do zero</h2><p>Apaga lições feitas, cartões e caderno deste aparelho.</p><button type="button" class="bt mini pe" data-a="recomecar"><span>Apagar tudo</span></button></section></div>`;
  T.sobre = () => { const cs = L.texto.JHN.correcoes; return `${topo('Sobre o texto', '', '#/ajustes')}<div class="miolo prosa"><h2>Que Bíblia é esta</h2><p>É a Almeida Revista e Corrigida, edição de Lisboa, 1911, que está em domínio público. As palavras são as daquela edição. Só a grafia foi atualizada: <em>elle</em> virou ele, <em>sanctifica</em> virou santifica. Em Ajustes dá para ler com a grafia original.</p><p>A ARC vendida hoje é da Sociedade Bíblica do Brasil e não pode ser copiada para um site sem licença. Por isso você vai notar pequenas diferenças para a Bíblia impressa. Ao tocar num versículo, há um botão que abre o mesmo trecho na ARC atual.</p>
<h2>Correções no arquivo de origem</h2><p>A cópia digital de 1911 tinha erros de digitação em João. Estes ${cs.length} foram corrigidos:</p><ul class="corr">${cs.map(k => `<li><a href="#/biblia/${k.v.replace(':', '/')}">João ${k.v}</a> <span>“${e(k.de)}” virou “${e(k.hoje)}”</span></li>`).join('')}</ul>
<h2>O comentário e o grego</h2><p>João foi escrito em grego. Na aba Original aparece cada palavra do versículo, com a leitura e a palavra que corresponde na Almeida. O texto grego é o Textus Receptus, a base da tradução de Almeida. O comentário parte do grego e mostra o hebraico do Antigo Testamento que está por trás.</p><p>Um programa conferiu que cada palavra grega citada está mesmo no versículo, que cada palavra hebraica está no versículo indicado e que cada frase entre aspas “ ” está na Bíblia. A interpretação nenhum programa confere: ela foi escrita para o app, com ajuda de inteligência artificial, e pode errar.</p>
<h2>O que não é Bíblia</h2><p>Contexto, títulos dos trechos, explicações, comentário, perguntas e definições de palavras foram escritos para este app. Servem de apoio e podem ter falhas: confira na sua Bíblia e com alguém da sua igreja. Onde as igrejas costumam pensar diferente, como em João 3:5 e 6:53, o app avisa e não toma partido.</p>
<h2>De onde vem</h2><p>Texto: <a href="https://github.com/mazza/biblia-arc1911" target="_blank" rel="noopener">biblia-arc1911</a>, baseado no <a href="https://www.gutenberg.org/ebooks/62383" target="_blank" rel="noopener">livro 62383 do Projeto Gutenberg</a>. Letras: Literata e Hanken Grotesk, com licença aberta.</p><p>Grego: Textus Receptus, <a href="https://github.com/byztxt/greektext-textus-receptus" target="_blank" rel="noopener">arquivo de Maurice A. Robinson</a>, em domínio público. Acentos, análise das palavras e dicionários: <a href="https://www.STEPBible.org" target="_blank" rel="noopener">STEP Bible, www.STEPBible.org</a>, licença <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. O app mudou a apresentação: ligou cada palavra à Almeida e escreveu a leitura e os sentidos em português.</p><p>Hebraico: conferido na <a href="https://hb.openscriptures.org" target="_blank" rel="noopener">Open Scriptures Hebrew Bible</a>, licença CC BY 4.0. Referências cruzadas: notas da própria edição de 1911.</p></div>`; };

  // ---------- janela de escrever ----------
  T.escrever = u => `<form method="dialog"><h2>${u.id ? 'Editar' : u.tipo === 'duvida' ? 'Guardar dúvida' : u.ref ? 'Anotar' : 'Nova nota'}${u.ref ? ` em ${N.nome(u.ref)}` : ''}</h2>${N.ref(u.ref) && N.ref(u.ref).v ? `<blockquote>${e(N.versos(N.ref(u.ref).c, 'hoje')[N.ref(u.ref).v - 1])}</blockquote>` : ''}<label for="nx">${u.tipo === 'duvida' ? 'O que você não entendeu?' : 'O que você quer guardar?'}</label><textarea id="nx" rows="5">${e(u.x || '')}</textarea><div class="dupla"><button type="button" class="bt mini vz2" data-a="cancela"><span>Cancelar</span></button><button type="button" class="bt mini" data-a="guarda-nota"><span>Guardar</span></button></div></form>`;
  T.confirma = (t, x, b, a) => `<form method="dialog"><h2>${t}</h2><p>${x}</p><div class="dupla"><button type="button" class="bt mini vz2" data-a="cancela"><span>Cancelar</span></button><button type="button" class="bt mini pe" data-a="${a}"><span>${b}</span></button></div></form>`;
})();
