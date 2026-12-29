// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-7d233721c69f', FILES = ["./","data/b4ce674a18e0.bin","data/0b3fe108662f.bin","data/5d53f11e377c.bin","data/506c335ef4f2.bin","data/b11d18c47fe0.bin","data/a4375a40363c.bin","data/8caf445844ca.bin","data/1a7957ff2072.bin","data/5da92d0426fb.bin","data/97c60806a504.bin","data/5fcb60683096.bin","data/6a9bcb875142.bin","data/847df9f5c0c9.bin","data/f89921798889.bin","data/385de93be968.bin","data/8e3b164cc3ec.bin","data/9128247f7305.bin","data/008d4ced40dc.bin","data/d0a70c301b05.bin","data/43c583378d4f.bin","data/100c7132524d.bin","data/7940fdc24e7f.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
