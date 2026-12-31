// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-d3918922088f', FILES = ["./","data/8b6828297566.bin","data/36db37067acf.bin","data/6f1d8feba74e.bin","data/6d777d955fd0.bin","data/f4349628a5dd.bin","data/f1ec0fb6c616.bin","data/79f9140634b2.bin","data/f9cd3cb1471c.bin","data/fe33cafb65ae.bin","data/2dead427046f.bin","data/1110ff3860aa.bin","data/86591ad76adb.bin","data/0d4b11446432.bin","data/8ddc4e41979b.bin","data/6045e3275288.bin","data/9204d8c40815.bin","data/2fee7250b35a.bin","data/f78e448b65a7.bin","data/cd82514f361d.bin","data/f1fbcbbec4a7.bin","data/21d119f4bde8.bin","data/88d2537aacc4.bin","data/e75845fef59d.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
