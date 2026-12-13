self.addEventListener('install', function(e) {
  self.skipWaiting();
});
self.addEventListener('fetch', function(e) {
  e.respondWith(fetch(e.request).catch(function() {
    return new Response('تأكد من اتصالك بالإنترنت لتحديث بيانات الأكاديمية.');
  }));
});