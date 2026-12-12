/* service worker بسيط: بيخلّي المتصفح يعرض زر «تثبيت»، وبيفتح أسرع. */
var C='clinic-booking-v1';
self.addEventListener('install',function(e){ self.skipWaiting(); });
self.addEventListener('activate',function(e){ e.waitUntil(self.clients.claim());
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);})); })); });
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'){ return; }
  e.respondWith(
    fetch(e.request).then(function(r){
      try{ var cp=r.clone(); caches.open(C).then(function(c){ c.put(e.request,cp); }); }catch(_){}
      return r;
    }).catch(function(){ return caches.match(e.request); })
  );
});
