// Static application shell only. Never cache patient data or exported files.
// Increment BUILD whenever any published asset changes.
const BUILD = '3.2-pwa.1';
const PREFIX = 'scid-pwa:' + self.registration.scope + ':';
const CACHE = PREFIX + BUILD;
const SHELL = new URL('./index.html', self.registration.scope).href;
const ASSETS = ['./index.html','./manifest.webmanifest','./pwa.js','./icon-180.png','./icon-192.png','./icon-512.png','./qr-scid.png','./ipinet-logo.png'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))));
  // Do not force-reload active pages; updates activate when old clients close.
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin!==self.location.origin)return;
  if(req.mode==='navigate'&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL(SHELL).pathname)){
    event.respondWith(caches.open(CACHE).then(async c=>(await c.match(SHELL))||fetch(req)));return;
  }
  if(ASSETS.includes(req.url))event.respondWith(caches.open(CACHE).then(async c=>(await c.match(req.url))||fetch(req)));
});
