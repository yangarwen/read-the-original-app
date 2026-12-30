// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-bee31515f0a1', FILES = ["./","data/5ce549f548ac.bin","data/e9916564ec40.bin","data/9044775c9319.bin","data/831a17d9f961.bin","data/a269c4ae8db5.bin","data/12eca8acb3cd.bin","data/e4703679fe9a.bin","data/1704408d5d35.bin","data/c37ab9eab534.bin","data/d66f77543486.bin","data/f41547927f31.bin","data/77a168f3904b.bin","data/f797ff23596b.bin","data/a57d67c3acf9.bin","data/10b54da5a4ef.bin","data/b46c8f766a1a.bin","data/3098e2f1a2cc.bin","data/27d5ab65c304.bin","data/29879e0fbe32.bin","data/4becc4aff4a9.bin","data/6cb28abb105a.bin","data/81a837b2c51e.bin","data/13c97d5146a1.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
