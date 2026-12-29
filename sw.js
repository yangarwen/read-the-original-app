// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-0eed0590f7c0', FILES = ["./","data/22fc8ace4705.bin","data/2e015861ad28.bin","data/6c366ef811c6.bin","data/5771501dac50.bin","data/41e4aeaa85de.bin","data/db0f0cca32cb.bin","data/0e44675c6310.bin","data/2264a2eac9c5.bin","data/5985c6dea9ef.bin","data/606c559fbc9a.bin","data/73063052b5e9.bin","data/d734508893c6.bin","data/28132839c99a.bin","data/f3746f5ccb88.bin","data/d0ad0a500081.bin","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
