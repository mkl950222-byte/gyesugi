// 화면을 기기에 남겨 두고 바로 엽니다. 파일이 바뀌면 build.py가 BOX 번호를 바꿉니다.
// 같은 도메인의 다른 앱과 섞이지 않게 이름이 gyesugi- 로 시작하는 것만 만들고 지웁니다.
const BOX = 'gyesugi-c013451f4d', FILES = ['./', 'manifest.webmanifest', 'chapel-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(BOX).then(b => b.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gyesugi-') && n !== BOX).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? self.registration.scope : u.origin + u.pathname;
  e.respondWith(caches.open(BOX).then(async b => await b.match(key) || fetch(key).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(b.put(key, c)); } return r; })));
});
