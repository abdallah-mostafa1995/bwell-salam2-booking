/* إشعارات مكتب الأونلاين وهو مقفول (Firebase Cloud Messaging).
   الملف ده لازم يترفع جنب desk.html على نفس الموقع. إعدادات Firebase بتيجي من المكتب نفسه في رابط التسجيل. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
              'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
var CFG = {};
try { CFG = JSON.parse(decodeURIComponent(escape(atob(new URL(self.location.href).searchParams.get('c') || '')))); } catch (e) {}
if (CFG && CFG.apiKey) {
  firebase.initializeApp(CFG);
  firebase.messaging().onBackgroundMessage(function (p) {
    var d = (p && p.data) || {};
    return self.registration.showNotification(d.title || '🌐 طلب حجز جديد', {
      body: d.body || 'افتحي المكتب وأكّدي',
      icon: 'icon-192.png', badge: 'icon-192.png', tag: 'desk', renotify: true,
      silent: false, requireInteraction: true, vibrate: [400, 150, 400, 150, 600],   /* اهتزاز طويل ويفضل ظاهر لحد ما الموظفة تفتحه */
      data: { link: d.link || 'desk.html' }
    });
  });
}
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var link = (e.notification.data && e.notification.data.link) || 'desk.html';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) {
    for (var i = 0; i < L.length; i++) { if (L[i].url.indexOf('desk.html') >= 0 && 'focus' in L[i]) return L[i].focus(); }
    return clients.openWindow(link);
  }));
});
