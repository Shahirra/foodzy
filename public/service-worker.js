const CACHE_NAME = "foodzy-cache-v1"; // ← غيّري الرقم كل مرة تعملي build جديد
const OFFLINE_URL = "/offline.html";

// ✅ الملفات الأساسية اللي تتخزن أول ما الأبلكيشن يشتغل
const ASSETS_TO_CACHE = [
  "/",
  "/index.html",
  "/manifest.json",
  OFFLINE_URL,
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/assets/index.css", // مثال للستايل الرئيسي
];

// 🏗️ أثناء التثبيت (install)
self.addEventListener("install", (event) => {
  console.log("[Service Worker] Installing...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[Service Worker] Caching assets...");
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting(); // يفعّل النسخة الجديدة فورًا
});

// 🧹 أثناء التفعيل (activate)
self.addEventListener("activate", (event) => {
  console.log("[Service Worker] Activated");
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// 🌐 عند أي طلب (fetch)
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return; // نتجاهل POST وغيرها

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // ✅ رجّع من الكاش لو موجود
        return cachedResponse;
      }

      // 🌍 لو مش موجود، نحاول نجيب من الشبكة
      return fetch(event.request)
        .then((networkResponse) => {
          // نخزّن نسخة من أي ملف جديد يتم تحميله
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        })

    })
  );
});
