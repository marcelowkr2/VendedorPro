const offlinePage = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sem conexão — VendedorPro</title></head>
<body style="font-family:system-ui,sans-serif;background:#f8fafc;color:#1e293b;margin:0;padding:2rem">
<main style="max-width:28rem;margin:10vh auto;background:white;border-radius:1rem;padding:2rem">
<h1>Sem conexão</h1><p>O VendedorPro precisa de internet para acessar os dados da sua empresa.</p>
<p>Verifique sua conexão e tente novamente.</p>
<button onclick="location.reload()" style="background:#4f46e5;color:white;border:0;border-radius:.5rem;padding:.75rem 1rem">Tentar novamente</button>
</main></body></html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response(offlinePage, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  })));
});
