// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-3fec86562356', FILES = ["./","data/01af5959dd48.bin","data/db14c5aea5f4.bin","data/75697ef42a1c.bin","data/c35bdbbd0e07.bin","data/5cadecb34d4e.bin","data/9b625e62b984.bin","data/117462c02d5b.bin","data/9cf4d0e920ff.bin","data/54275a6bc956.bin","data/384ea1ea7927.bin","data/28ae684ba989.bin","data/7524eb30caad.bin","data/34970ad51327.bin","data/5d4afec2e5cb.bin","data/310f4f34b54c.bin","data/d863df981309.bin","data/49e79ca95b50.bin","data/661cee0c71b3.bin","data/c1c5bcaa9b55.bin","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
