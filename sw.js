// IPD app background worker: ONLY shows notifications (Staff Kiosk and IPD Tasks; iPhone/iPad home-screen app and desktop).
// It does not cache or change how the app loads, except with OFFLINE_QUEUE on (see the end): then a copy opens the app with no signal.
// SW_VERSION matches APP_VERSION in index.html and is bumped with it on every release (deploy-preview checks), so phones
// fetch the new worker; a new worker takes over at once.
const SW_VERSION = '2026-12-21c pilot';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('push', event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = { title: 'IPD App', body: event.data ? event.data.text() : '' }; }
  // IPD Tasks (TASKS_FULL) sends a tag (one notification per task, a repeat replaces the old one) and the overdue count for the app icon
  if (typeof d.badge === 'number' && self.navigator && self.navigator.setAppBadge) { try { (d.badge ? self.navigator.setAppBadge(d.badge) : self.navigator.clearAppBadge()).catch(() => {}); } catch (e) {} }
  event.waitUntil(self.registration.showNotification(d.title || 'IPD App', { body: d.body || '', icon: 'icon-400.png', data: { url: d.url || './' }, ...(d.tag ? { tag: d.tag, renotify: true } : {}) }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const url = (event.notification.data && event.notification.data.url) || '';
    const task = /[?&](task=|tasks=1|notice=)/.test(url);   // IPD Tasks: open that task; NOTICE_ACK: open that notice
    if (/\/quote\.html/.test(url)) {   // a client accepted / declined: open that quote (staff view)
      for (const c of list) { if ('focus' in c) { c.postMessage({ openUrl: url }); return c.focus(); } }
      return self.clients.openWindow(url);
    }
    for (const c of list) { if ('focus' in c) { c.postMessage(task ? { openUrl: url } : { open: 'kiosk' }); return c.focus(); } }
    return self.clients.openWindow(task ? url : './?open=kiosk');
  }));
});
// OFFLINE_QUEUE (logged-in app with its switch on): the page keeps a copy of the app in the 'ipd-oq-shell' cache. Only
// when that copy exists does this worker step in, and only to open the app: it asks the network first and shows the copy
// if there is no signal (or no answer within 6 seconds). Without the copy (switch off) the app loads exactly as before.
let oqShell = false;
caches.has('ipd-oq-shell').then(h => { oqShell = h; }).catch(() => {});
self.addEventListener('message', e => { if (e.data && 'oqShell' in e.data) oqShell = !!e.data.oqShell; });
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  if (!oqShell && self.navigator.onLine !== false) return;
  event.respondWith((async () => {
    if (!(await caches.has('ipd-oq-shell'))) return fetch(req);
    const cache = await caches.open('ipd-oq-shell');
    try { return await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 6000))]); }
    catch (e) { const hit = (await cache.match(req, { ignoreSearch: true })) || (await cache.match(new URL('./', self.registration.scope).pathname, { ignoreSearch: true })); if (hit) return hit; throw e; }
  })());
});
