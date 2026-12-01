// Stary adres gry (/gwiezdna-arena/): ten service worker usuwa stary cache, wyrejestrowuje się
// i przeładowuje otwarte karty, żeby trafiły na stronę przekierowania.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('gwiezdna-arena-')).map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(cs => cs.forEach(c => c.navigate(c.url)))
  );
});
