// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-133f6bb784ef', FILES = ["./","data/1571284d605a.bin","data/480a7020b6de.bin","data/60ba554c10b3.bin","data/4e378f08268d.bin","data/c534b0399c51.bin","data/ee9e53d94551.bin","data/7b0d87e73159.bin","data/53072818f667.bin","data/45a62bb6608e.bin","data/f7c7efc3485e.bin","data/7572aa249241.bin","data/544c7b8ba66a.bin","data/b5858bae6b7c.bin","data/db932f0483c6.bin","data/771539194440.bin","data/3943439b1566.bin","data/8309c93d56ad.bin","data/7703dfadc7d2.bin","data/31cc4a5d037f.bin","data/8b1b099bc91e.bin","data/c6616b191d2a.bin","data/e13535162f22.bin","hebrew.woff2","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","oswald-romanian.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2","serif-romanian.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
