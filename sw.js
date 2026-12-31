// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-f1f49c33c9ea', FILES = ["./","data/8c2d5dd2a6b4.bin","data/ea490c5c957e.bin","data/501837177ecb.bin","data/34f03ba1f230.bin","data/2ba0a7b87728.bin","data/a4a464a07b4f.bin","data/fa3f6583b006.bin","data/6233e960a688.bin","data/65f8331d1e5f.bin","data/da82b47ef986.bin","data/b55f3d225711.bin","data/c73283afd98a.bin","data/7f8a4c394157.bin","data/0fd0a68d18f0.bin","data/c1e936b7e2b4.bin","data/dc6bc48117fb.bin","data/810b58f65dc1.bin","data/5c403453d031.bin","data/358dc8ef3e6f.bin","data/2e9bcaf8b1f9.bin","data/49f3af109c99.bin","data/c2f1b56446e5.bin","data/b722edc62fc8.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
