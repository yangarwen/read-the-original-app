// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-9f8c6e5b3358', FILES = ["./","data/573e9f881ea1.bin","data/e4ae4623b038.bin","data/d96ca3c37f1a.bin","data/f8c876f4a3ee.bin","data/494982cae0d8.bin","data/1f7eaf0cf1ce.bin","data/4cd5bdeaca2f.bin","data/ae1ae341b4a6.bin","data/9dbd11ddbfe3.bin","data/0cbb7e52ddc8.bin","data/4aec3d74e539.bin","data/9981371f6945.bin","data/5731e545a491.bin","data/cdef9bd6eccb.bin","data/693b847a4685.bin","data/8a2071825736.bin","data/0d49cee22513.bin","data/61ca7b505065.bin","data/e4c8b7c44ba1.bin","data/e9250aa1ccbb.bin","data/3f16a7d3ceb5.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
