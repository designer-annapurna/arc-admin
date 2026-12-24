// Arc Admin's own service worker (scope /, on admin.theabhinavarc.com).
// Pages: network first, the saved copy after 3.5 s without an answer. Files, pictures and the Firebase SDK: the saved copy at once, refreshed behind it.
// Data (googleapis.com) is never cached here.
// Files of other sites (Firebase SDK, fonts, exercise pictures) stay in their own store, so a new version also opens without internet.
const V = '215', CACHE = 'arcadmin-v' + V, LIB = 'arcadm-lib';
const SHELL = ['/', ...['admin.css', 'admin.js', 'coachpages.js', 'ui.js', 'data.js', 'coach.js', 'plan.js', 'diet.js', 'race.js', 'ai.js', 'dirpage.js', 'lang.js', 'en.js'].map(f => `/${f}?v=${V}`), '/admin.webmanifest', '/admin-light.webmanifest', '/admin-icon-192.png', '/img/desk-dark.webp', '/img/desk-light.webp', '/img/door-dark.webp', '/img/door-light.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('arcadmin-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const keep = (req, r) => { if (r && r.ok && r.status === 200) { const c = r.clone(), u = new URL(req.url); caches.open(u.origin !== location.origin ? LIB : CACHE).then(x => x.put(req, c)).catch(() => { }); } return r; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.searchParams.has('x') || !(u.origin === location.origin || u.hostname === 'app.theabhinavarc.com' || /^(www|fonts)\.gstatic\.com$|^fonts\.googleapis\.com$/.test(u.hostname))) return;
  if (e.request.mode === 'navigate') {
    const saved = () => caches.match(e.request).then(m => m || caches.match('/'));
    if (navigator.onLine === false) return e.respondWith(saved().then(m => m || fetch(e.request)));
    const net = fetch(new Request(e.request, { cache: 'no-cache' })).then(r => keep(e.request, r)), slow = new Promise(res => setTimeout(res, 3500)).then(saved).then(m => m || net);
    e.respondWith(Promise.race([net.catch(saved), slow]).then(r => r || Response.error())); e.waitUntil(net.catch(() => { })); return;
  }
  e.respondWith(caches.match(e.request).then(m => { const net = fetch(e.request).then(r => keep(e.request, r)); if (!m) return net; e.waitUntil(net.catch(() => { })); return m; }));
});
