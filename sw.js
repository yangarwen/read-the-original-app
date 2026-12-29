// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-62ded7559235', FILES = ["./","data/c642332677ae.bin","data/6d656195caff.bin","data/51bce5f35084.bin","data/1a87c54405ad.bin","data/90dc40cb5a06.bin","data/4f8a86b0757e.bin","data/cc20a3ac2b6e.bin","data/6ff097649961.bin","data/e07bb00f4394.bin","data/c7132251a4e0.bin","data/a9b85de4ce33.bin","data/c63f990d1271.bin","data/ca6f6a8d5090.bin","data/ae85b5a0984d.bin","data/18c4cc5acdb4.bin","data/ca3cfa70d415.bin","data/52afc6bb1166.bin","data/cff9f4672c88.bin","data/7bca462ca5c2.bin","data/a9e2249a1b76.bin","data/65415a1e0fcc.bin","data/3762d5f2de0e.bin","data/2367e86ba090.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
