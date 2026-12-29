// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-a8e2787dcb12', FILES = ["./","data/db11b5650665.bin","data/6d92ae5f2bec.bin","data/f5b7e6a7b677.bin","data/1fabeb901df4.bin","data/8369584430d9.bin","data/49ad7cdd8e6c.bin","data/0ea905e394b7.bin","data/8a0e4f01d6c3.bin","data/00d16af87ecb.bin","data/44e5ee09659c.bin","data/1bdc289975bb.bin","data/84d0106eeb86.bin","data/ad969ffea408.bin","data/08d364a29162.bin","data/3a83fd6d9455.bin","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
