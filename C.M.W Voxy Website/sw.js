/* Service worker (made by tools/build.js). Caches the site so it opens offline and loads fast. */
const V = "voxy-mybt9ycp";
const CORE = ["./","about.html","apps.html","assets.html","contact.html","games.html","index.html","links.html","posts.html","presskit.html","privacy.html","resources.html","terms.html","videos.html","projects/apps/voxy-one.html","projects/assets/30-pixel-backgrounds.html","projects/assets/campsite-environment.html","projects/assets/paper-minecraft-assets.html","projects/assets/pixel-3d-workshop-toolkit.html","projects/games/1-battery.html","projects/games/mom-of-night.html","projects/games/paper-minecraft.html","projects/games/spacy-fire.html","projects/games/topdown-traffic.html","projects/games/vocal-drive.html","projects/resources/character-controller.html","projects/resources/website-templates.html","devlog/21-11-2026-mom-of-night-on-hold.html","assets/css/extras.css","assets/css/motion.css","assets/css/ordi.css","assets/css/style.css","assets/js/app.js","assets/js/extras.js","assets/js/motion.js","assets/js/ordi-projects.js","assets/js/ordi.js","assets/img/brand/apple-touch-icon.png","assets/img/brand/favicon.png","assets/img/brand/icon-192.png","assets/img/brand/icon-512.png","assets/img/brand/icon-maskable-512.png","assets/img/brand/logo-512.png","assets/img/brand/logo.png","manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())) });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("voxy-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
function swr(r) { return caches.open(V).then(c => c.match(r).then(m => { const f = fetch(r).then(res => { if (res && res.status === 200) c.put(r, res.clone()); return res }).catch(() => m); return m || f })) }
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return; const u = new URL(r.url);
  if (u.origin !== location.origin) { if (/fonts.(googleapis|gstatic).com/.test(u.host)) e.respondWith(swr(r)); return }
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res }).catch(() => caches.match(r).then(m => m || caches.match("index.html")))); return }
  e.respondWith(swr(r))
});
