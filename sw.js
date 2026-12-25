// Shows notifications while the app is closed, and opens the right screen when one is tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let n = {}; try { n = e.data.json(); } catch { /* show the default text */ }
  e.waitUntil(self.registration.showNotification('مشفاهم', {
    body: n.title || 'عندك إشعار جديد', icon: 'icon-192.png', lang: 'ar', dir: 'rtl',
    tag: `${n.view}-${n.ref}`, renotify: true, data: { hash: `#${n.view || 'home'}${n.ref ? '/' + n.ref : ''}` }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const hash = e.notification.data.hash;
  e.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(c => c.url.startsWith(self.registration.scope));
    if (open) { await open.focus(); open.postMessage({ hash }); } else await self.clients.openWindow('./' + hash);
  })());
});
