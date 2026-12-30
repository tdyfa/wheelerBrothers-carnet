const ancienSite = 'https://tdyfa.github.io/wheelerBrothers-carnet/';
async function retirer(inscription) {
  if (!inscription || inscription.scope !== ancienSite) return;
  await inscription.unregister();
  if ('caches' in self) {
    const noms = await caches.keys();
    await Promise.all(noms.filter(n => n.startsWith('wb-carnet-v')).map(n => caches.delete(n)));
  }
}
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(retirer(self.registration).catch(() => {})));
