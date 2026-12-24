// Keeps a small copy of the pages you open, so VKB Board works without internet
const CDN='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const NAME='vkb2';
self.addEventListener('install',e=>e.waitUntil(
  caches.open(NAME)
    .then(c=>c.addAll([new URL('./',location).href,CDN+'pdf.min.js',CDN+'pdf.worker.min.js']))
    .then(()=>self.skipWaiting())
));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const url=e.request.url.split('?')[0];
  if(e.request.method!=='GET'||!(url.startsWith(location.origin)||url.startsWith(CDN)))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(NAME).then(c=>c.put(url,copy))}
    return r;
  }).catch(()=>caches.match(url)));
});
