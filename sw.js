// Hält die App-Dateien auf dem Gerät, damit sie ohne Internet startet. Patientendaten kommen hier nie vorbei.
const SPEICHER = 'medi-check-af4a336e7e65';
const DATEIEN = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maske-512.png', 'apple-touch-icon.png'];
addEventListener('install', e => e.waitUntil(caches.open(SPEICHER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('medi-check-') && n !== SPEICHER).map(n => caches.delete(n))))));
addEventListener('message', e => { if (e.data === 'aktivieren') skipWaiting(); });
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(SPEICHER).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request)).then(t => t || fetch(e.request)));
});
