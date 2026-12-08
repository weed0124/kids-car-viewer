const CACHE = 'car-viewer-v18';
const SHELL = [
  '.',
  'index.html',
  'style.css',
  'app.js',
  'models.json',
  'manifest.webmanifest',
  'vendor/model-viewer.min.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'hdr/studio_small_09.hdr',
];

// 녹음한 목소리 파일은 있는 것만 미리 받아 둔다 (없는 파일 때문에 설치가 실패하면 안 되므로 하나씩 try)
const SOUND_IDS = ['wrangler4d', 'wrangler23', 'wrangler', 'gclass25', 'gclass', 'gclass15', 'hummerev', 'defender', 'defender110', 'bronco', 'bronco4d', 'hummerh3', 'supersafari', 'patrol87', 'gladiator', 'defenderpickup', 'g4x4', 'zetros', 'lc250', 'ramtrx', 'raptor', 'silverado', 'coloradozr2', 'coloradoz71'];
const SOUND_EXTS = ['webm', 'm4a', 'mp3'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      // cache: 'reload' = 브라우저 HTTP 캐시(GitHub Pages는 10분)를 건너뛰고 서버에서 새로 받음.
      // 안 그러면 업데이트 직후 예전 models.json 등이 새 캐시에 그대로 들어가 새 차가 안 보임.
      const fresh = (u) => new Request(u, { cache: 'reload' });
      await c.addAll(SHELL.map(fresh));
      for (const id of SOUND_IDS) for (const ext of SOUND_EXTS) {
        await c.add(fresh(`sounds/${id}-intro.${ext}`)).catch(() => {});
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 앱 셸은 캐시 우선, 모델(glb)은 한 번 받으면 캐시에 저장해 오프라인에서도 보이게
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      });
    })
  );
});
