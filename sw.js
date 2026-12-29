// Deixa o app abrir sem internet. Com internet, busca sempre a versão mais nova; se demorar ou faltar rede, usa a guardada.
const CAIXA = 'lampada-3';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/cenas.js', 'js/nucleo.js', 'js/telas.js', 'js/app.js', 'dados/livros.js', 'dados/glossario.js', 'dados/tempo.js', 'dados/mateus-texto.js', 'dados/mateus-licoes-1.js', 'dados/mateus-licoes-2.js', 'dados/mateus-licoes-3.js', 'dados/mateus-licoes-4.js', 'dados/mateus-cenas.js', 'dados/mateus-comentario.js', 'dados/mateus-grego.js', 'dados/joao-texto.js', 'dados/joao-licoes-1.js', 'dados/joao-licoes-2.js', 'dados/joao-licoes-3.js', 'dados/joao-cenas.js', 'dados/joao-comentario.js', 'dados/joao-grego.js', 'fontes/literata-latin.woff2', 'fontes/hanken-grotesk-latin.woff2', 'icones/icone.svg', 'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CAIXA).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('lampada-') && k !== CAIXA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// pergunta ao site se o arquivo mudou, em vez de confiar na cópia do navegador
const busca = q => (q.mode === 'navigate' ? fetch(q.url, { cache: 'no-cache' }) : fetch(q, { cache: 'no-cache' }));
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CAIXA), guardada = await c.match(q, { ignoreSearch: true });
    const rede = busca(q).then(r => { if (r.ok && r.type === 'basic') c.put(q, r.clone()); return r; });
    if (!guardada) return rede;
    rede.catch(() => {});
    const espera = new Promise(ok => setTimeout(() => ok(guardada), 2500));
    return Promise.race([rede.then(r => (r.ok ? r : guardada)).catch(() => guardada), espera]);
  })());
});
