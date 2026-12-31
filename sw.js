/* sw.js — 離線也能讀（Service Worker）
   ------------------------------------------------------------------
   V 是版本號，由 開發工具/release.js 自動加 1，不用手改；所有頁面裡的 ?v= 會一起換，
   所以頁面和程式一定是同一版：有網路拿最新的，沒網路用上次存的。
   這個網站和「我的基地」「語言學習」在同一個網域，快取空間是共用的：
     · 清舊檔只清自己的（名字開頭是 lawstudy-）；
     · 萬一這裡的快取被別的網站清掉，頁面每次打開會送 heal（pwa.js），缺的檔會補回來。 */
const V = 18;
const PREFIX = 'lawstudy-', CACHE = PREFIX + 'v' + V;
const PAGES = ['./', 'index.html', '講義.html', '練習.html', '考古題.html', '關於.html'];
const PLAIN = ['lock_config.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const FILES = ['ui.css', 'law.css', 'lock.js', 'prefs.js', 'pwa.js', 'store.js', 'log.js', 'review.js', 'tts.js', 'backup.js', 'sheet.js', 'blocks.js', 'cast.js', 'figs.js', 'terms.js', 'law_text.js', 'jy_intro.js', 'kg.js', 'drill.js', 'room.js', 'kg_data.js', 'kg-111-1301.js', 'kg-111-2301.js', 'kg-111-30120.js', 'kg-111-3301.js', 'kg-112-1301.js', 'kg-112-2301.js', 'kg-112-30120.js', 'kg-112-3301.js', 'kg-113-2301.js', 'kg-113-30120.js', 'kg-113-3301.js', 'kg-114-1301.js', 'kg-114-2301.js', 'kg-114-30120.js', 'kg-114-3301.js', 'kg-115-1301.js', 'kg-115-2301.js', 'kg-115-30120.js', 'kg-115-3301.js'];
const ASSETS = PAGES.concat(PLAIN, FILES.map(f => f + '?v=' + V));

function fill(c, onlyMissing) {
  return Promise.allSettled(ASSETS.map(u => (onlyMissing ? c.match(u) : Promise.resolve(null))
    .then(hit => hit || c.add(new Request(u, { cache: 'no-cache' })))));
}
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => fill(c, false))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'heal') e.waitUntil(caches.open(CACHE).then(c => fill(c, true))); });

function save(req, res) {
  if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
}
function old(req, opt) { return caches.open(CACHE).then(c => c.match(req, opt)); }
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* 頁面、密碼設定：先問網路，沒網路才用存起來的 */
  if (req.mode === 'navigate') { e.respondWith(fetch(req).then(r => save(req, r)).catch(() => old(req, { ignoreSearch: true }).then(hit => hit || old('index.html')))); return; }
  if (url.pathname.endsWith('/lock_config.js')) { e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(r => save(req, r)).catch(() => old(req))); return; }
  /* 其他（樣式、程式、圖示）：檔名後面有版本號，存過的就直接用 */
  e.respondWith(old(req).then(hit => hit || fetch(req).then(r => save(req, r)).catch(() => old(req, { ignoreSearch: true }))));
});
