// Uloží aplikaci do telefonu, aby běžela i bez signálu. Když signál je, bere se vždy čerstvá verze.
const SKLAD = 'rada-3';
const VSE = ['./','index.html','styl.css','data.js','kviz.js','kviz.html','obrazky/kviz-qr.svg','mapa.js','app.js','start.json','verze.json','obrazky/ruka.png','obrazky/vrata.png','obrazky/stehy.png','pisma/josefin-latin.woff2','pisma/josefin-latin-ext.woff2',
  ...['ruzena','josef','vilem','marie','vaclav','anna','zdenka','albina','emanuel','karel'].map(x => `pdf/${x}.pdf`)];
self.addEventListener('install', e => e.waitUntil(caches.open(SKLAD).then(c => c.addAll(VSE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== SKLAD).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const klic = u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(SKLAD), mam = await c.match(klic);
    const sit = fetch(klic.endsWith('.json') ? e.request.url : klic, {cache: 'no-cache'}).then(r => { if (r.ok) c.put(klic, r.clone()); return r; });
    if (!mam) return sit;
    sit.catch(() => {});
    return Promise.race([sit, new Promise(ok => setTimeout(() => ok(mam.clone()), 2500))]).catch(() => mam);
  })());
});
