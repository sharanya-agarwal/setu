/*
 * Setu service worker: lessons a child saved for offline use, and nothing else.
 *
 * Rules:
 *  - Network first, always. When the network answers, that answer is used, so an old
 *    copy can never lock anyone out of a newer app.
 *  - Only files that are already in the saved-lessons cache are refreshed from the
 *    network. Nothing new is cached unless "Save for offline" asked for it.
 *  - With no network: the saved copy, if there is one; for a page that was not saved,
 *    a short offline page listing the lessons that were.
 *  - POST requests (answers, sync, SMS) are never touched: they go to the network, and
 *    the page keeps its own queue (src/lib/offline.ts).
 */

const PACK_CACHE = "setu-pack-v1";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("setu-pack-") && k !== PACK_CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

/** Which page each saved file belongs to, so removing one lesson keeps shared files. */
const INDEX_URL = "/__setu-pack-index";

async function readIndex(cache) {
  const hit = await cache.match(INDEX_URL);
  if (!hit) return {};
  try {
    return await hit.json();
  } catch {
    return {};
  }
}

async function writeIndex(cache, index) {
  await cache.put(INDEX_URL, new Response(JSON.stringify(index), { headers: { "Content-Type": "application/json" } }));
}

async function savePack(page, urls) {
  const cache = await caches.open(PACK_CACHE);
  let saved = 0;
  let failed = 0;
  const kept = [];
  const list = [...new Set(urls)];
  // A few at a time: quicker on a slow line, without flooding it.
  const one = async (u) => {
    try {
      const url = new URL(u, self.location.origin);
      if (url.origin !== self.location.origin) return;
      const res = await fetch(url.href, { credentials: "same-origin", cache: "no-store" });
      if (!res.ok || res.type === "opaque") {
        failed++;
        return;
      }
      await cache.put(url.pathname + url.search, res);
      kept.push(url.pathname + url.search);
      saved++;
    } catch {
      failed++;
    }
  };
  for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(one));
  const index = await readIndex(cache);
  index[page] = kept;
  await writeIndex(cache, index);
  return { ok: saved > 0, saved, failed };
}

async function removePack(page) {
  const cache = await caches.open(PACK_CACHE);
  const index = await readIndex(cache);
  const mine = index[page] || [];
  delete index[page];
  const stillUsed = new Set(Object.values(index).flat());
  for (const u of mine) if (!stillUsed.has(u)) await cache.delete(u);
  await writeIndex(cache, index);
  return { ok: true };
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  const port = event.ports && event.ports[0];
  const reply = (v) => port && port.postMessage(v);
  if (data.type === "save-pack" && typeof data.page === "string" && Array.isArray(data.urls)) {
    event.waitUntil(savePack(data.page, data.urls).then(reply, () => reply({ ok: false })));
  } else if (data.type === "remove-pack" && typeof data.page === "string") {
    event.waitUntil(removePack(data.page).then(reply, () => reply({ ok: false })));
  }
});

function offlinePage() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Offline - Setu</title><style>body{font:16px/1.5 system-ui,sans-serif;margin:0;padding:24px;color:#1d2433;background:#fbfaf7}
h1{font-size:1.25rem;margin:0 0 4px}p{margin:0 0 16px;color:#4a5263}a{display:block;padding:12px 14px;margin:8px 0;border:1px solid #d9d5cc;border-radius:10px;color:#1d2433;text-decoration:none;background:#fff}</style></head>
<body><h1>You are offline / आप ऑफ़लाइन हैं</h1><p>This page was not saved on this phone. Lessons saved for offline use: / यह पेज इस फ़ोन पर सेव नहीं है। सेव किए गए पाठ:</p>
<div id="list"></div><script>
try{var p=JSON.parse(localStorage.getItem("setu_offline_packs")||"[]");var l=document.getElementById("list");
if(!p.length){l.textContent="None yet. When online, open a lesson and tap Save for offline. / अभी कोई नहीं।";}
p.forEach(function(x){var a=document.createElement("a");a.href=x.url;a.textContent=x.title;l.appendChild(a);});}catch(e){}
</script></body></html>`;
  return new Response(html, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

function handled(url, req) {
  if (req.method !== "GET") return false;
  if (url.origin !== self.location.origin) return false;
  if (req.headers.has("range")) return false;
  if (req.mode === "navigate") return true;
  if (req.headers.get("RSC")) return false;
  const p = url.pathname;
  return (
    p.startsWith("/_next/static/") ||
    p === "/api/auth/me" ||
    p === "/api/state" ||
    p.startsWith("/api/word-bridge") ||
    p === "/manifest.webmanifest"
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (!handled(url, req)) return;
  const isNav = req.mode === "navigate";
  const key = isNav ? url.pathname : url.pathname + url.search;

  event.respondWith(
    (async () => {
      const cache = await caches.open(PACK_CACHE);
      try {
        const res = await fetch(req);
        // Keep a saved copy fresh, but never start saving something new here.
        if (res.ok && res.type === "basic" && (await cache.match(key))) {
          await cache.put(key, res.clone()).catch(() => undefined);
        }
        return res;
      } catch (err) {
        // Code files are named by content in a production build; in development they carry
        // a "?v=" stamp that changes per page load, so they are matched without it.
        const hit = (await cache.match(key)) || (url.pathname.startsWith("/_next/static/") ? await cache.match(url.pathname, { ignoreSearch: true }) : undefined);
        if (hit) return hit;
        if (isNav) return offlinePage();
        throw err;
      }
    })()
  );
});
