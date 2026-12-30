/* AXIOM Universe — offline support.
   The list of files and the version number are in js/files.js. A new number makes the browser fetch the whole new
   version and drop the old one. */
importScripts("js/files.js");
const CACHE="axiom-universe-v"+AXFILES.v,V=f=>/\.(js|css)$/.test(f)?f+"?v="+AXFILES.v:f;
/* library books live in their own cache, so a new app version does not throw away books already downloaded */
const BOOKS="axiom-books-v1";
/* the page itself must be there for the app to start; everything else is added one by one,
   so a single missing file never blocks an update */
const SHELL=["./","index.html"].concat(["js/files.js","js/x3-boot.js"].concat(AXFILES.css).map(V));
const REST=["legal/privacy.html","legal/terms.html","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"].concat(AXFILES.js.map(V),AXFILES.fonts,AXFILES.pics,AXFILES.three.map(V),AXFILES.lazy.map(V));
const fresh=f=>new Request(f,{cache:"reload"});

self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(SHELL.map(fresh));
  /* the rest arrives slowly, so it never competes with the page that is open */
  for(let i=0;i<REST.length;i+=6){await Promise.all(REST.slice(i,i+6).map(async f=>{if(!(await c.match(f)))await c.add(fresh(f)).catch(()=>{})}));await new Promise(r=>setTimeout(r,60))}}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x!==BOOKS).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url),own=u.origin===location.origin;
  if(own&&u.pathname.startsWith("/__/"))return; /* Google login pages: never from memory */
  /* the server functions and other sites are never cached (Google Fonts are, for offline use) */
  if(own?u.pathname.startsWith("/api/"):!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  /* books: cache first — once a book is opened it can be read offline */
  if(own&&u.pathname.startsWith("/books/")){e.respondWith(caches.open(BOOKS).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone()).catch(()=>{});return res}))));return}
  const keep=res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp)).catch(()=>{})}return res};
  /* scripts and styles of this version, fonts and the 3D world: straight from the cache, no second request.
     The owner's settings (js/axiom-config.js, js/axiom-plans.js) are always asked for fresh. */
  if(own&&/\.(js|css|woff2|axm|webp)$/.test(u.pathname)&&!/axiom-(config|plans)\.js$/.test(u.pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(m=>m||fetch(r).then(keep)));return}
  /* pages and settings: the newest from the network, the saved one when offline */
  e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))))});
