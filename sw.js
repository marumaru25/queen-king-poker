/* 入口（/queen-king-poker/ と index.html）だけを、いつもサーバーから取り直す。ほかの通信には何もしない */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if(e.request.mode !== 'navigate') return;
  const base = new URL('./', self.location).pathname, p = new URL(e.request.url).pathname;
  if(p !== base && p !== base + 'index.html') return;
  e.respondWith(fetch(e.request.url, {cache: 'reload', credentials: 'same-origin'}).catch(() => fetch(e.request)));
});
