// IPD app background worker: ONLY shows notifications (Staff Kiosk and IPD Tasks; iPhone/iPad home-screen app and desktop).
// It does not cache or change how the app loads.
// SW_VERSION matches APP_VERSION in index.html and is bumped with it on every release (deploy-preview checks), so phones
// fetch the new worker; a new worker takes over at once.
const SW_VERSION = '2026-12-08a pilot';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('push', event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = { title: 'IPD App', body: event.data ? event.data.text() : '' }; }
  event.waitUntil(self.registration.showNotification(d.title || 'IPD App', { body: d.body || '', icon: 'icon-400.png', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const url = (event.notification.data && event.notification.data.url) || '';
    const task = /[?&](task=|tasks=1)/.test(url);   // IPD Tasks: open that task
    if (/\/quote\.html/.test(url)) {   // a client accepted / declined: open that quote (staff view)
      for (const c of list) { if ('focus' in c) { c.postMessage({ openUrl: url }); return c.focus(); } }
      return self.clients.openWindow(url);
    }
    for (const c of list) { if ('focus' in c) { c.postMessage(task ? { openUrl: url } : { open: 'kiosk' }); return c.focus(); } }
    return self.clients.openWindow(task ? url : './?open=kiosk');
  }));
});
