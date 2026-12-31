/* Rebuilds every page of the site from the lists in app.js.
   Run it after adding or renaming a project or a post:   node tools/build.js
   It writes: all .html pages, projects/*, devlog/*, 404.html, sitemap.xml and robots.txt. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const SITE = "https://cmwvoxy.is-a.dev";   // <- change this when your domain changes, then run the build again
const TODAY = new Date().toISOString().slice(0, 10);
const ROOT = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
const cfg = src.split("/* ================================== */")[0];
const C = vm.runInNewContext(cfg + ";({NAME,TAG,GAMES,ASSETS,APPS,RESOURCES,POSTS,VIDS,VIDEO_IDS,DETAILS,MAIL,ITCH})", {});
const slug = t => String(t).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const postTitle = p => p[1].trim().replace(/:$/, "");
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const HAS_VIDEOS = C.VIDEO_IDS.length > 0 || C.VIDS.some(v => v[3] && v[3] !== "#");
const KINDS = { games: C.GAMES, assets: C.ASSETS, apps: C.APPS, resources: C.RESOURCES };
const sitemap = [];

function page(o) {
  // o: file, depth, title, desc, body attrs, url path, image, ld, noindex, abs (for 404)
  const rel = o.abs ? "/" : "../".repeat(o.depth || 0);
  const url = SITE + "/" + o.file.replace(/index\.html$/, "");
  const img = o.image ? (/^https?:/.test(o.image) ? o.image : SITE + "/" + o.image) : SITE + "/assets/img/brand/social-preview.png";
  const t = esc(o.title), d = esc(o.desc);
  const ld = o.ld ? `\n  <script type="application/ld+json">${JSON.stringify(o.ld).replace(/</g, "\\u003c")}</script>` : "";
  const html = `<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${t}</title>
  <meta name="description" content="${d}">${o.abs ? "" : `\n  <link rel="canonical" href="${url}">`}${o.noindex ? '\n  <meta name="robots" content="noindex">' : ""}
  <meta name="theme-color" content="#0070ff">
  <meta property="og:type" content="${o.ogType || "website"}">
  <meta property="og:site_name" content="${esc(C.NAME)}">
  <meta property="og:title" content="${t}">
  <meta property="og:description" content="${d}">${o.abs ? "" : `\n  <meta property="og:url" content="${url}">`}
  <meta property="og:image" content="${esc(img)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${t}">
  <meta name="twitter:description" content="${d}">
  <meta name="twitter:image" content="${esc(img)}">
  <link rel="icon" href="${rel}favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="${rel}assets/img/brand/favicon.png">
  <link rel="apple-touch-icon" href="${rel}assets/img/brand/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Noto+Naskh+Arabic:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${rel}assets/css/style.css">
  <link rel="stylesheet" href="${rel}assets/css/ordi.css">
  <link rel="stylesheet" href="${rel}assets/css/motion.css">
  <link rel="stylesheet" href="${rel}assets/css/extras.css">
  <link rel="manifest" href="${rel}manifest.webmanifest">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="apple-mobile-web-app-title" content="Voxy">
  <script>try { var p = JSON.parse(localStorage.getItem("prefs") || "{}"), r = document.documentElement; if (p.theme === "light" || p.theme === "dark" || p.theme === "sigma") r.setAttribute("data-theme", p.theme); if (p.fs) r.style.setProperty("--fs", p.fs + "%"); if (p.motion) r.setAttribute("data-motion", p.motion); if (p.lang === "ur") { r.lang = "ur"; r.dir = "rtl" } if (p.motion !== "off" && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) { r.classList.add("js-motion"); if (sessionStorage.getItem("cw") === "1") { r.classList.add("cw-in"); sessionStorage.removeItem("cw"); setTimeout(function () { r.classList.remove("cw-in", "cw-out") }, 4000) } } } catch (e) { }</script>${ld}
</head>

<body ${o.attrs} data-root="${rel}">
  <a class="skip" href="#app">Skip to content</a>
  <header>
    <a class="logo" href="${rel}index.html"><img class="mark" alt=""><span class="nm">${esc(C.NAME)}</span></a>
    <div class="search" role="search"><input id="q" type="search" placeholder="Search projects by name or keyword"
        aria-label="Search projects" autocomplete="off">
      <div id="res" class="res" hidden></div>
    </div>
    <button id="mb" class="mbtn" type="button" aria-expanded="false" aria-controls="panel"><span class="bars3"
        aria-hidden="true"></span>Menu</button>
    <div id="panel" class="panel" hidden>
      <nav id="nav" aria-label="Pages"></nav>
      <p class="ptitle">Control panel</p>
      <div class="seg" role="group" aria-label="Language"><button type="button" data-pref="lang" data-val="en">English</button><button
          type="button" data-pref="lang" data-val="ur" lang="ur">اردو</button></div>
      <div class="seg" role="group" aria-label="Theme"><button type="button" data-pref="theme" data-val="light">Light</button><button
          type="button" data-pref="theme" data-val="dark">Dark</button><button type="button" data-pref="theme"
          data-val="sigma">Sigma</button></div>
      <div class="seg" role="group" aria-label="Text size"><button type="button" data-pref="fs"
          data-val="90">A−</button><button type="button" data-pref="fs" data-val="100">A</button><button type="button"
          data-pref="fs" data-val="115">A+</button></div>
      <div class="crow"><span id="l1">Reduce motion</span><button type="button" class="sw" role="switch"
          aria-labelledby="l1" data-pref="motion" data-on="off"></button></div>
      <div class="crow"><span id="l3">Show Ordi</span><button type="button" class="sw" role="switch"
          aria-labelledby="l3" data-pref="ordi" data-on="on"></button></div>
      <div class="crow"><span id="l4">Custom cursor</span><button type="button" class="sw" role="switch"
          aria-labelledby="l4" data-pref="cursor" data-on="on"></button></div>
      <div class="prow"><button type="button" class="mbtn" id="achbtn">Achievements <span id="achc"></span></button><button
          type="button" class="mbtn" id="installbtn" hidden>Install app</button></div>
    </div>
  </header>
  <main id="app" tabindex="-1"><h1>${t.replace(/ – .*$/, "")}</h1><p>${d}</p><noscript><p>This site needs JavaScript to show its content.</p></noscript></main>
  <footer>
    <div class="fgrid">
      <div><b class="logo"><span class="nm">${esc(C.NAME)}</span></b>
        <p class="fquote" id="fq">Independent by choice. Unstoppable by habit.</p>
      </div>
      <div>
        <h4>Explore</h4><a href="${rel}games.html">Games</a><a href="${rel}assets.html">Assets</a><a
          href="${rel}resources.html">Resources</a><a href="${rel}videos.html">Videos</a><a href="${rel}apps.html">Apps</a>
      </div>
      <div>
        <h4>Connect</h4><a id="itchf" href="#">itch.io</a><a id="ytf" href="#">YouTube</a><a id="mailf"
          href="#">Email</a><a href="${rel}links.html">Squad Up</a><a href="${rel}contact.html">Work with me</a>
      </div>
    </div>
    <p class="flinks"><a href="${rel}presskit.html">Press kit</a><a href="${rel}privacy.html">Privacy</a><a href="${rel}terms.html">Terms</a></p>
    <p class="copy">© 2026 ${esc(C.NAME)}</p>
  </footer>
  <script src="${rel}assets/js/app.js"></script>
  <script src="${rel}assets/js/ordi-projects.js"></script>
  <script src="${rel}assets/js/motion.js"></script>
  <script src="${rel}assets/js/extras.js"></script>
  <script src="${rel}assets/js/ordi.js"></script>
</body>

</html>
`;
  const out = path.join(ROOT, o.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  if (!o.noindex && !o.abs) sitemap.push({ loc: url, pri: o.pri || "0.6" });
}

const T = s => s + " – " + C.NAME;
const orgLD = { "@type": "Organization", name: C.NAME, url: SITE + "/", logo: SITE + "/assets/img/brand/logo-512.png", founder: { "@type": "Person", name: "Muhammad Wasib" }, email: C.MAIL, sameAs: [C.ITCH] };

// main pages
page({
  file: "index.html", title: C.NAME + " – Games, assets and apps by Muhammad Wasib", desc: "Game developer portfolio of " + C.NAME + ": playable games, 3D and 2D assets, apps and dev resources.", attrs: 'data-page="home"', pri: "1.0",
  ld: { "@context": "https://schema.org", "@graph": [orgLD, { "@type": "WebSite", name: C.NAME, url: SITE + "/" }] }
});
[
  ["games", "Games", "Playable games by " + C.NAME + ": racing, horror, arcade and more. Play in your browser or download.", "0.9"],
  ["assets", "Assets", "3D models and 2D graphics by " + C.NAME + " for games and animations.", "0.8"],
  ["resources", "Resources", "Codes, templates and dev resources by " + C.NAME + " for game developers.", "0.7"],
  ["apps", "Apps", "Tools and apps built by " + C.NAME + ".", "0.7"],
  ["posts", "Posts & Logs", "Devlogs, postmortems and notes from " + C.NAME + ".", "0.7"],
  ["about", "About", "About Muhammad Wasib, the game developer, asset creator and graphic designer behind " + C.NAME + ".", "0.6"],
  ["contact", "Work with me", "Hire " + C.NAME + " for game development, graphics, asset commissions and small web apps.", "0.7"],
  ["links", "Squad Up", "Join the " + C.NAME + " community: Discord, WhatsApp, GitHub, itch.io, YouTube and more.", "0.5"],
  ["presskit", "Press kit", "Press kit for " + C.NAME + ": short bio, quick facts, logo and brand colours.", "0.4"],
  ["privacy", "Privacy policy", "How " + C.NAME + " handles your data.", "0.2"],
  ["terms", "Terms of use", "Terms for using the " + C.NAME + " website and projects.", "0.2"]
].forEach(([k, t, d, pri]) => page({ file: k + ".html", title: T(t), desc: d, attrs: `data-page="${k}"`, pri }));
page({ file: "videos.html", title: T("Videos"), desc: "Videos and streams from " + C.NAME + ".", attrs: 'data-page="videos"', noindex: !HAS_VIDEOS, pri: "0.6" });
page({ file: "404.html", title: T("Page not found"), desc: "That page does not exist or has moved.", attrs: 'data-page="notfound"', noindex: true, abs: true });

// project pages
for (const [kind, list] of Object.entries(KINDS)) {
  list.forEach(g => {
    const sl = slug(g[0]), d = C.DETAILS[sl] || {}, desc = d.tagline || g[1];
    const ld = kind === "games" ? { "@context": "https://schema.org", "@type": "VideoGame", name: g[0], description: [desc].concat(d.about ? d.about.slice(0, 1) : []).join(" "), url: SITE + "/projects/games/" + sl + ".html", genre: g[4], author: { "@type": "Organization", name: C.NAME, url: SITE + "/" }, image: g[5] ? (/^https?:/.test(g[5]) ? g[5] : SITE + "/" + g[5]) : SITE + "/assets/img/brand/social-preview.png", sameAs: g[3] }
      : { "@context": "https://schema.org", "@type": "CreativeWork", name: g[0], description: desc, url: SITE + "/projects/" + kind + "/" + sl + ".html", author: { "@type": "Organization", name: C.NAME } };
    page({ file: `projects/${kind}/${sl}.html`, depth: 2, title: T(g[0]), desc, attrs: `data-page="project" data-kind="${kind}" data-slug="${sl}"`, image: g[5], ld, pri: kind === "games" ? "0.8" : "0.6" });
    fs.mkdirSync(path.join(ROOT, "assets/img/shots", sl), { recursive: true });
  });
}
// devlog pages
C.POSTS.forEach(p => {
  const sl = slug(p[0] + " " + p[1]);
  page({
    file: `devlog/${sl}.html`, depth: 1, title: T(postTitle(p)), desc: p[2], attrs: `data-page="post" data-slug="${sl}"`, ogType: "article", pri: "0.5",
    ld: { "@context": "https://schema.org", "@type": "BlogPosting", headline: postTitle(p), description: p[2], datePublished: p[0].split("-").reverse().join("-"), author: { "@type": "Person", name: "Muhammad Wasib" }, publisher: { "@type": "Organization", name: C.NAME } }
  });
});

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` + sitemap.map(s => `  <url><loc>${s.loc}</loc><lastmod>${TODAY}</lastmod><priority>${s.pri}</priority></url>`).join("\n") + `\n</urlset>\n`);
const manifest = {
  name: C.NAME, short_name: "Voxy", description: "Games, assets and apps by Muhammad Wasib", start_url: "./index.html", scope: "./", display: "standalone", background_color: "#e6f2ff", theme_color: "#0070ff",
  icons: [{ src: "assets/img/brand/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "assets/img/brand/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "assets/img/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }],
  shortcuts: [{ name: "Games", url: "./games.html" }, { name: "Work with me", url: "./contact.html" }]
};
fs.writeFileSync(path.join(ROOT, "manifest.webmanifest"), JSON.stringify(manifest, null, 2));
const walk = d => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + "/" + e.name) : [d + "/" + e.name]);
const core = ["./"].concat(fs.readdirSync(ROOT).filter(f => /\.html$/.test(f) && f !== "404.html"), walk("projects"), walk("devlog"), walk("assets/css"), walk("assets/js"), walk("assets/img/brand").filter(f => !/social-preview/.test(f)), ["manifest.webmanifest"]);
const SW = `/* Service worker (made by tools/build.js). Caches the site so it opens offline and loads fast. */
const V = "voxy-__STAMP__";
const CORE = __CORE__;
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())) });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("voxy-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
function swr(r) { return caches.open(V).then(c => c.match(r).then(m => { const f = fetch(r).then(res => { if (res && res.status === 200) c.put(r, res.clone()); return res }).catch(() => m); return m || f })) }
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return; const u = new URL(r.url);
  if (u.origin !== location.origin) { if (/fonts\.(googleapis|gstatic)\.com/.test(u.host)) e.respondWith(swr(r)); return }
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res }).catch(() => caches.match(r).then(m => m || caches.match("index.html")))); return }
  e.respondWith(swr(r))
});
`;
fs.writeFileSync(path.join(ROOT, "sw.js"), SW.replace("__STAMP__", Date.now().toString(36)).replace("__CORE__", JSON.stringify(core)));
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const OW = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/ordi-projects.js"), "utf8"), { window: OW });
const known = new Set((OW.ORDI_PROJECTS || []).map(p => p.id));
const missing = [].concat(...Object.values(KINDS)).map(g => slug(g[0])).filter(s => !known.has(s));
if (missing.length) console.log("Ordi does not know these projects yet (add them to ordi-projects.js):", missing.join(", "));
console.log("Built", sitemap.length, "indexed pages +", "404. Site URL:", SITE);
