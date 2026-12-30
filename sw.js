// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-10971fc2fcd2', FILES = ["./","data/91f07dda5de6.bin","data/7e3428009931.bin","data/b480a63982ad.bin","data/9b1cbb64acb6.bin","data/a9c95b088ff8.bin","data/d1250c562328.bin","data/90a005e721b5.bin","data/a5c39b6d9f7f.bin","data/05078194a91d.bin","data/8e28529d33fd.bin","data/ac60d0dafb0d.bin","data/dd53395358e6.bin","data/be56a63b7157.bin","data/1ed9e03ae4d5.bin","data/3de5d73c0a6b.bin","data/49e4ccdfa326.bin","data/4a886097cdfa.bin","data/2e7b8eadf32a.bin","data/79df4b34d9d8.bin","data/fe3dfbb6ef0a.bin","data/e0d5967b2d21.bin","data/96720e1cb890.bin","data/7a28b0ad9a6d.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
