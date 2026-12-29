// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-8161c67ca627', FILES = ["./","data/90ddddb8c00c.bin","data/54f6f5280bee.bin","data/359bbeae24d0.bin","data/d258d7184b6d.bin","data/c30bcf2e8cea.bin","data/ceb6ea174e6a.bin","data/25e49cc17841.bin","data/a3cd229b1c9b.bin","data/1ce380b84f24.bin","data/870c127ac00d.bin","data/97f77eee19ef.bin","data/69d806ffcfa6.bin","data/a91c64863676.bin","data/bb6340ebea8d.bin","data/bb3c614a9ad0.bin","home-180.png","home-192.png","home-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
