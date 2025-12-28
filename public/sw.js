const CACHE_NAME = 'new-year-salads-v5';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/main.js',
  '/styles.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(STATIC_ASSETS).catch(error => {
          console.warn('Ошибка кэширования:', error);
        });
      })
      .then(() => self.skipWaiting())
  );
});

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
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  
  if (url.hostname === 'fonts.googleapis.com' || 
      url.hostname === 'fonts.gstatic.com' || 
      url.hostname === 'cdnjs.cloudflare.com') {
    event.respondWith(handleExternalRequest(event));
    return;
  }
  
  if (event.request.url.includes('ws://') || 
      event.request.url.includes('/ws') ||
      event.request.url.includes('hot-update')) {
    return;
  }
  
  if (event.request.url.startsWith('chrome-extension://')) {
    return;
  }
  
  if (event.request.method !== 'GET') {
    return;
  }
  
  event.respondWith(handleLocalRequest(event));
});

async function handleLocalRequest(event) {
  try {
    const cachedResponse = await caches.match(event.request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    const networkResponse = await fetch(event.request);
    
    if (networkResponse && networkResponse.status === 200) {
      const responseToCache = networkResponse.clone();
      const cache = await caches.open(CACHE_NAME);
      await cache.put(event.request, responseToCache);
    }
    
    return networkResponse;
    
  } catch (error) {
    if (event.request.url.endsWith('.css')) {
      return createFallbackCSS();
    }
    
    if (event.request.mode === 'navigate') {
      const offlinePage = await caches.match('/index.html');
      if (offlinePage) {
        return offlinePage;
      }
    }
    
    return new Response('', {
      status: 503,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
}

async function handleExternalRequest(event) {
  const cacheKey = event.request.url;
  
  try {
    const cachedResponse = await caches.match(cacheKey);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    const networkResponse = await fetch(event.request);
    
    if (networkResponse && networkResponse.status === 200) {
      const responseToCache = networkResponse.clone();
      const cache = await caches.open(CACHE_NAME);
      await cache.put(cacheKey, responseToCache);
    }
    
    return networkResponse;
    
  } catch (error) {
    if (event.request.url.includes('fonts.googleapis.com/css')) {
      return createFallbackCSS();
    }
    
    if (event.request.url.includes('font-awesome')) {
      return new Response('', {
        status: 200,
        headers: { 'Content-Type': 'text/css' }
      });
    }
    
    return new Response('', {
      status: 503,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
}

function createFallbackCSS() {
  const fallbackCSS = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: #f0f2f5;
      color: #333;
    }
    
    .hidden {
      display: none !important;
    }
    
    #loading-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }
    
    .loading-content {
      text-align: center;
      color: white;
    }
    
    .loading-spinner {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      justify-content: center;
    }
    
    .spinner-circle {
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 50%;
      animation: pulse 1.5s infinite;
    }
    
    .spinner-circle:nth-child(2) {
      animation-delay: 0.2s;
    }
    
    .spinner-circle:nth-child(3) {
      animation-delay: 0.4s;
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.2); }
    }
    
    .loading-text {
      font-size: 24px;
      margin-bottom: 10px;
    }
    
    .loading-subtext {
      font-size: 16px;
      opacity: 0.8;
    }
    
    #error-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1001;
    }
    
    .error-content {
      background: white;
      padding: 30px;
      border-radius: 10px;
      text-align: center;
      max-width: 500px;
      width: 90%;
    }
    
    .error-icon {
      font-size: 48px;
      color: #ff4757;
      margin-bottom: 20px;
    }
    
    .error-text {
      font-size: 24px;
      margin-bottom: 10px;
      color: #333;
    }
    
    .error-subtext {
      color: #666;
      margin-bottom: 25px;
      line-height: 1.5;
    }
    
    .error-actions {
      display: flex;
      gap: 10px;
      justify-content: center;
    }
    
    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 6px;
      font-size: 16px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    
    .btn-primary {
      background: #4361ee;
      color: white;
    }
    
    .btn-secondary {
      background: #e9ecef;
      color: #333;
    }
    
    .skeleton-articles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    
    .skeleton-article {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .skeleton-image {
      height: 200px;
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    
    .skeleton-content {
      padding: 20px;
    }
    
    .skeleton-title {
      height: 20px;
      background: #f0f0f0;
      border-radius: 4px;
      margin-bottom: 10px;
      width: 80%;
    }
    
    .skeleton-title-short {
      height: 16px;
      background: #f0f0f0;
      border-radius: 4px;
      margin-bottom: 15px;
      width: 60%;
    }
    
    .skeleton-text {
      height: 12px;
      background: #f0f0f0;
      border-radius: 4px;
      margin-bottom: 8px;
    }
    
    .skeleton-meta {
      display: flex;
      justify-content: space-between;
      margin-top: 15px;
    }
    
    .skeleton-tag {
      height: 20px;
      width: 80px;
      background: #f0f0f0;
      border-radius: 10px;
    }
    
    .skeleton-date {
      height: 16px;
      width: 100px;
      background: #f0f0f0;
      border-radius: 4px;
    }
    
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
  `;
  
  return new Response(fallbackCSS, {
    status: 200,
    headers: { 'Content-Type': 'text/css' }
  });
}