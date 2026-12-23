/* 一起打螺丝 · 离线缓存
   只缓存同源的游戏本体文件；排行榜等跨域请求一律走网络，不进缓存。 */
const CACHE = 'dls-v4';
const ASSETS = [
  './', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'og-image.png',
  './assets/manifest.json',
  './assets/bg-workshop.webp',
  './assets/mascot-worker.png',
  './assets/conveyor-belt.webp',
  './assets/part-board.png',
  './assets/part-fan.png',
  './assets/part-car.png',
  './assets/part-case.png',
  './assets/part-lamp.png',
  './assets/part-robot.png',
  './assets/part-watch.png',
  './assets/part-radio.png',
  './assets/part-drone.png',
  './assets/screw-cross.png',
  './assets/screw-slot.png',
  './assets/screw-hex.png',
  './assets/screw-rusty.png',
  './assets/screwdriver.png',
  './assets/drill.png',
  './assets/icon-fish.png',
  './assets/icon-tea.png',
  './assets/icon-shop.png',
  './assets/icon-home.png',
  './assets/icon-trophy.png',
  './assets/icon-medal.png',
  './assets/icon-pause.png',
  './assets/icon-sound.png',
  './assets/boss-manager.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin) return; // 排行榜等跨域请求不缓存
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit =>
      hit || fetch(e.request).then(res => {
        const cp = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, cp));
        return res;
      }).catch(() => caches.match('index.html'))
    )
  );
});
