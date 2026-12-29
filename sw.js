// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-5ed1c1cca7b8', FILES = ["./","data/c649ca95e288.bin","data/22a3ef162f9a.bin","data/3a2f7bae16b0.bin","data/b32106cd4980.bin","data/21e9f8adeaa2.bin","data/775bd98c4ed2.bin","data/cab35c7bdabc.bin","data/d16a36604bb9.bin","data/8411494a5b7e.bin","data/57c73550c50b.bin","data/1054adea4c39.bin","data/0f0533a08804.bin","data/2ba31491e2bc.bin","data/52769fe8b8a6.bin","data/4b370088ea0a.bin","data/be04fb134460.bin","data/a2c1d218fc3d.bin","home-180.png","home-192.png","home-512.png","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2","serif-macron.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
