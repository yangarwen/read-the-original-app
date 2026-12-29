// 自己的網址才用：第一次打開時把所有檔案存在手機裡，之後先用存好的，沒有網路也能看
const CACHE = 'read-original-0e69693701d6', FILES = ["./","data/d6a09d476822.bin","data/b2a1264762b7.bin","data/c55db0901864.bin","data/6ab4b64e4f9c.bin","data/c55a8f21edc2.bin","data/2208e75a9361.bin","data/1333ba897a7f.bin","data/7e9ae3741996.bin","data/dca8a84eaf6e.bin","data/5e83c11135af.bin","data/1ad06138d257.bin","data/c1cd9e0113ca.bin","data/70f9d972fe77.bin","data/cd566cdd0db5.bin","data/ceef29096ba9.bin","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","oswald-cyrillic.woff2","oswald-latin-ext.woff2","oswald-latin.woff2","serif-cyrillic-ext.woff2","serif-cyrillic.woff2","serif-extra.woff2","serif-latin-ext.woff2","serif-latin.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('read-original-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
