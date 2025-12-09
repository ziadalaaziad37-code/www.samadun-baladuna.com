const CACHE_NAME = 'samadoun-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/purchases.html',
  '/offers.html',
  '/favorites.html',
  '/about.html',
  '/styles/main.css',
  '/scripts/main.js',
  '/images/logo.png',
  // أضف هنا جميع الملفات التي تريد تخزينها مؤقتًا
];

// تثبيت Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// تفعيل Service Worker
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// استرجاع الملفات من الذاكرة المؤقتة
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // استرجاع من الذاكرة المؤقتة إذا كان الملف موجودًا
        if (response) {
          return response;
        }
        // إذا لم يكن موجودًا، جلب من الشبكة
        return fetch(event.request)
          .then(response => {
            // تحقق من أن الرد صالح
            if(!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // استنساخ الرد
            const responseToCache = response.clone();

            // تخزين الملف الجديد في الذاكرة المؤقتة
            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          })
          .catch(() => {
            // يمكنك هنا إظهار صفحة مخصصة عند عدم الاتصال بالإنترنت
            return caches.match('/offline.html');
          });
      })
  );
});