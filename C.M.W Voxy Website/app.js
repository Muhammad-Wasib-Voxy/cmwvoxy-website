/* ===== EDIT CONTENT HERE ===== */
var NAME = "C.M.W Voxy";
var LOGO = "images/logo.png";
var ITCH = "https://cmw-voxy.itch.io";
var TAG = "Muhammad Wasib. Nothing more than a Computer Scientist, or you can say Software Engineer.";
var HUES = [213, 165, 222, 175, 205, 155];
var FEATURED = { assets: 2, apps: 1 }; // how many assets and apps to show on the Home page (the first ones in each list)



/*Cover image: add the picture path as a 6th item, e.g. ["Title", "Description", "Play", "link", ["Tag"], "images/my-game.png"] */
var GAMES = [
  ["Vocal Drive", "A voice based car controller game.", "Play", "https://cmw-voxy.itch.io/vocal-drive", ["Racing", "Driving"]],
  ["Mom of Night", "Survive the horror night in presence of Mom of Night", "Play", "https://cmw-voxy.itch.io/mom-of-night", ["Horror", "3D", "Godot"]],
  ["1% Battery", "Subway Station based theif catching game.", "Play", "https://cmw-voxy.itch.io/1battery", ["Arcade", "2D"]],
  ["Spacy Fire", "Simple Space shooter game.", "Play", "https://cmwvoxy.itch.io/spacy-fire", ["Shooter", "2D"]],
  ["TopDown Traffic", "A top to down traffic racing game.", "Play", "https://cmw-voxy.itch.io/topdown-traffic", ["Racing", "Turbowarp"]],
  ["Paper Minecraft", "A Minecraft recreation in 2D graphics.", "Play", "https://cmw-voxy.itch.io/paper-minecraft", ["Turbowarp", "Survival"]]
];



var ASSETS = [
  ["Pixel 3D Workshop toolkit", "23 workshop 3d tools for games and animations.", "3D", "https://cmw-voxy.itch.io/3d-toolkit", ["3D", "Tools", "Models"]],
  ["Campsite Envionment", "Premade Capsite Environment world for using in games and animations.", "3D", "https://cmw-voxy.itch.io/campsite-world", ["3D", "Environment", "Models"]],
  ["30 Pixel Backgrounds", "A set of 30 pixellate baclgrounds for 2d games or graphics.", "2D", "https://cmw-voxy.itch.io/30-pixel-backgrounds", ["2D", "UI", "Pixel"]],
  ["Paper Minecraft Assets", "Assets for creating 2D minecraft style game.", "2D", "https://cmw-voxy.itch.io/paper-minecraft-assets", ["2D", "Environment", "Sprites"]]
];





var POSTS = [
  ["21-11-2026", " Mom Of Night On-Hold:", "Mom Of Night is on-hold for now, it's under development and will be released soon."]
];




var VIDS = [
  [" Videos Will be Uploaded Soon!", "-", "-", "#"],

];




var APPS = [
  ["Voxy One", "Pick and export colour palettes for pixel art.", "App", ITCH, ["Tool", "Web"]]
];


var RESOURCES = [
  ["Website Templates", "Complete website codes", "3D", ITCH, ["Codes", "Pack", "Free"]],
  ["Character Controller", "Simple character for godot with idle, run and jump.", "3D", ITCH, ["Character", "Sprites", "Gameready"]]
];



var ABOUT = ["Got sticked with computer at age of 12, and still driving the same bus with multicolored wheels", "Nowdays woking on Studies and What I do."];
var SKILLS = [["Game design", 90], ["Python / GDscript", 85], ["Godot", 80], ["Blockbench (3D)", 80], ["Graphics & Art (2D)", 85], ["Sound and music", 30]];
var JOURNEY = [["2026", "Launched my Business", "Proper Business Startup."], ["2025", "Designing Graphics", "Began publishing assets and models."], ["2024", "First game", "Built and published my first game."]];
var YT = "https://youtube.com/@cmwvoxy", MAIL = "wasibnwasiq@gmail.com";



var LINKS = [
  ["Discord", "Join the community, get help & see work in progress.", "https://discord.gg/HTCVGdR8yx"],
  ["WhatsApp channel", "Get updates on Releases & Newses.", "https://whatsapp.com/channel/0029Vb6fw9uA2pLFUjhz8W1g"],
  ["Github", "Get Dev resources here.", "https://github.com/Muhammad-Wasib-Voxy"],
  ["GameDev Market", "Buy my assets packs & game-ready models.", "https://www.gamedevmarket.net/member/cmw-voxy/"],
  ["itch.io", "Play my games & download my assets.", ITCH],
  ["YouTube", "Videos & Strams.", YT],
  ["Twitch", "Live Sessions & Live Streams.", "https://m.twitch.tv/cmvoxy"]
];



/* ================================== */



var PAGES = [["home", "Home"], ["apps", "Apps"], ["games", "Games"], ["assets", "Assets"], ["resources", "Resources"], ["videos", "Videos"], ["posts", "Posts & Logs"], ["about", "About"], ["links", "Squad Up"]];
var $ = function (s) { return document.querySelector(s) };
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] }) }
function tg(t) { return t && t.length ? '<ul class="tags">' + t.map(function (x) { return '<li>' + esc(x) + '</li>' }).join("") + '</ul>' : '' }
function thumb(g, i) { return '<div class="thumb" style="--h:' + HUES[i % HUES.length] + '">' + (g[5] ? '<img src="' + esc(g[5]) + '" alt="' + esc(g[0]) + ' cover" loading="lazy">' : esc(g[2] && g[2].length < 4 ? g[2] : g[0].charAt(0))) + '</div>' }
function tiles(list) { return '<div class="grid">' + list.map(function (g, i) { return '<a class="item" data-t="' + esc((g[4] || []).join("|")) + '" href="' + esc(g[3]) + '" target="_blank" rel="noopener">' + thumb(g, i) + '<h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) + '</p>' + tg(g[4]) + '</a>' }).join("") + '</div>' }
function filters(list) { var u = []; list.forEach(function (g) { (g[4] || []).forEach(function (x) { if (u.indexOf(x) < 0) u.push(x) }) }); return '<div class="fchips" role="group" aria-label="Filter"><button class="fchip on" data-f="">All</button>' + u.map(function (x) { return '<button class="fchip" data-f="' + esc(x) + '">' + esc(x) + '</button>' }).join("") + '</div>' }
function rows(list) { return '<ul class="rows">' + list.map(function (r) { return '<li><a href="' + esc(r[3]) + '" target="_blank" rel="noopener"><h3>' + esc(r[0]) + '</h3><span>' + esc(r[2]) + '</span><p>' + esc(r[1]) + '</p></a></li>' }).join("") + '</ul>' }
function head(t, s) { return '<h1>' + t + '</h1><p class="sub">' + s + '</p>' }
var VIEW = {
  home: function () {
    var f = GAMES[0], p = POSTS[0];
    var more = function (title, list, page, n, label) { return '<h2>' + title + '</h2>' + tiles(list.slice(0, n)) + '<div style="margin-top:1.4rem"><a class="btn alt" href="' + pg(page) + '">' + label + '</a></div>' };
    return '<div class="hero"><img class="emblem" src="' + LOGO + '" alt="' + esc(NAME) + ' logo"><h1>' + esc(NAME) + '</h1><p class="lead">' + esc(TAG) + '</p><a class="btn" href="' + esc(ITCH) + '" target="_blank" rel="noopener">Play my games on itch.io</a><a class="btn alt" href="' + pg("games") + '">Browse games</a></div>'
      + '<div class="stats">' + [[GAMES.length, "Games"], [ASSETS.length, "Assets"], [RESOURCES.length, "Resources"], [APPS.length, "Apps"], [VIDS.length, "Videos"]].map(function (x) { return '<div class="stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>' }).join("") + '</div>'
      + '<h2>Welcome</h2><p class="sub">' + esc(ABOUT[0]) + '</p><a class="btn alt" href="' + pg("about") + '">More about me</a>'
      + '<h2>Explore the site</h2><div class="pillars">' + [["Games", "Playable projects and jam entries", "games"], ["Assets", "3D models and 2D graphics", "assets"], ["Resources", "Codes and dev resources", "resources"], ["Apps", "Tools I built for makers", "apps"], ["Videos", "AI comparisons and fun with AIs", "videos"], ["Posts & logs", "Devlogs and notes", "posts"], ["Squad Up", "Join the community", "links"]].map(function (x) { return '<a class="pillar" href="' + pg(x[2]) + '"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></a>' }).join("") + '</div>'
      + '<h2>Featured game</h2><a class="feature" href="' + esc(f[3]) + '" target="_blank" rel="noopener">' + thumb(f, 0) + '<div><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p>' + tg(f[4]) + '<span class="btn">Play on itch.io</span></div></a><div style="margin-top:1.4rem"><a class="btn alt" href="' + pg("games") + '">See all games</a></div>'
      + more("Featured assets", ASSETS, "assets", FEATURED.assets, "See all assets")
      + more("Featured apps", APPS, "apps", FEATURED.apps, "See all apps")
      + '<h2>Latest devlog</h2><article class="post"><time>' + esc(p[0]) + '</time><h3>' + esc(p[1]) + '</h3><p>' + esc(p[2]) + '</p></article>'
      + '<div class="cta"><div><h3>Want to be a part of my squad?</h3><p>Find me on these platforms.</p></div><a class="btn alt" href="' + pg("links") + '">Join the Squad</a></div></div>'
  },
  about: function () { return '<div class="about">' + head("About", "Apps and Game Artist & Also a graphics desighner. Sometimes Teacher as well.") + ABOUT.map(function (x) { return '<p>' + esc(x) + '</p>' }).join("") + '<h2>Skills</h2><div class="bars">' + SKILLS.map(function (k) { return '<div class="bar"><div class="bl"><span>' + esc(k[0]) + '</span><span>' + k[1] + '%</span></div><div class="bt" role="img" aria-label="' + esc(k[0]) + ' ' + k[1] + ' percent"><i style="width:' + k[1] + '%"></i></div></div>' }).join("") + '</div><h2>Journey</h2><ol class="timeline">' + JOURNEY.map(function (j) { return '<li><time>' + esc(j[0]) + '</time><h3>' + esc(j[1]) + '</h3><p>' + esc(j[2]) + '</p></li>' }).join("") + '</ol><h2>Get in touch</h2><a class="btn" href="mailto:' + esc(MAIL) + '">Email me</a><a class="btn alt" href="' + esc(ITCH) + '" target="_blank" rel="noopener">Find me on itch.io</a></div>' },
  games: function () { return head("Games", "Everything I’ve released as a playable.") + filters(GAMES) + tiles(GAMES) },
  assets: function () { return head("Assets", "3D models & 2D graphics you can download and use.") + filters(ASSETS) + tiles(ASSETS) },
  posts: function () { return head("Posts & logs", "Devlogs, postmortems & notes.") + POSTS.map(function (p) { return '<article class="post"><time>' + esc(p[0]) + '</time><h3>' + esc(p[1]) + '</h3><p>' + esc(p[2]) + '</p></article>' }).join("") },
  videos: function () { return head("Videos & Streams", "AI Walkthroughs & Comparison on my channel.") + rows(VIDS) },
  apps: function () { return head("Apps", "Tools & apps I’ve built.") + tiles(APPS) },
  resources: function () { return head("Resources", "Codes, Prompts & Dev Resources you can download and use.") + filters(RESOURCES) + tiles(RESOURCES) },
  links: function () { return head("Squad Up", "Join the community & find me on every platform.") + '<div class="linkgrid">' + LINKS.map(function (l, i) { return '<a class="linkcard" href="' + esc(l[2]) + '" target="_blank" rel="noopener"><span class="lk" style="--h:' + HUES[i % HUES.length] + '">' + esc(l[0].charAt(0)) + '</span><span><b>' + esc(l[0]) + '</b><small>' + esc(l[1]) + '</small></span></a>' }).join("") + '</div>' },
};
function pg(k) { return k === "home" ? "index.html" : k + ".html" }
function route() {
  var k = document.body.getAttribute("data-page") || "home"; if (!VIEW[k]) k = "home";
  $("#nav").innerHTML = PAGES.map(function (p) { return '<a href="' + pg(p[0]) + '"' + (p[0] === k ? ' aria-current="page"' : '') + '>' + p[1] + '</a>' }).join("");
  $("#app").innerHTML = VIEW[k]();
  var t = PAGES.filter(function (p) { return p[0] === k })[0][1];
  document.title = (k === "home" ? NAME : t + " – " + NAME);
  document.querySelectorAll(".nm").forEach(function (l) { l.textContent = NAME });
  $(".copy").textContent = "© 2026 " + NAME;
}
document.querySelectorAll(".mark").forEach(function (i) { i.src = LOGO });
$("#itchf").href = ITCH; $("#itchf").target = "_blank"; $("#itchf").rel = "noopener";
document.addEventListener("pointermove", function (e) { var t = e.target.closest && e.target.closest(".item"); if (t) { var r = t.getBoundingClientRect(); t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px") } });
$("#ytf").href = YT; $("#mailf").href = "mailto:" + MAIL;
document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".fchip"); if (!b) return; var f = b.getAttribute("data-f"); b.parentNode.querySelectorAll(".fchip").forEach(function (c) { c.classList.toggle("on", c === b) }); document.querySelectorAll(".item").forEach(function (it) { it.hidden = !!f && it.getAttribute("data-t").split("|").indexOf(f) < 0 }) });
function setH() { document.documentElement.style.setProperty("--hh", $("header").offsetHeight + "px") }
var PREF = { theme: "auto", fs: "100", motion: "on", fx: "on" };
try { var sv = JSON.parse(localStorage.getItem("prefs") || "{}"); for (var k in sv) if (k in PREF) PREF[k] = sv[k] } catch (e) { }
function applyPrefs() {
  var r = document.documentElement; if (PREF.theme === "auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", PREF.theme); r.style.setProperty("--fs", PREF.fs + "%"); r.setAttribute("data-motion", PREF.motion); r.setAttribute("data-fx", PREF.fx);
  document.querySelectorAll("[data-pref]").forEach(function (b) { var k = b.getAttribute("data-pref"); if (b.getAttribute("role") === "switch") b.setAttribute("aria-checked", String(PREF[k] === b.getAttribute("data-on"))); else b.setAttribute("aria-pressed", String(PREF[k] === b.getAttribute("data-val"))) });
  try { localStorage.setItem("prefs", JSON.stringify(PREF)) } catch (e) { } setH()
}
var mb = $("#mb"), pn = $("#panel");
function menu(open, back) { pn.hidden = !open; mb.setAttribute("aria-expanded", String(open)); if (open) { var a = pn.querySelector("a"); if (a) a.focus() } else if (back) mb.focus() }
mb.addEventListener("click", function () { menu(pn.hidden) });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !pn.hidden) menu(false, true) });
document.addEventListener("click", function (e) {
  var t = e.target; if (!t.closest) return; var b = t.closest("[data-pref]"); if (b) { var k = b.getAttribute("data-pref"); if (b.getAttribute("role") === "switch") { var on = b.getAttribute("data-on"); PREF[k] = PREF[k] === on ? (on === "on" ? "off" : "on") : on } else PREF[k] = b.getAttribute("data-val"); applyPrefs() }
  if (!pn.hidden && (t.closest("#nav a") || !t.closest("header"))) menu(false)
});
var q = $("#q"), res = $("#res");
function pageHref(k) { return typeof pg === "function" ? pg(k) : "#" + k }
function idx() {
  var r = [];
  GAMES.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "Game", u: g[3], x: 1 }) });
  ASSETS.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "Asset", u: g[3], x: 1 }) });
  RESOURCES.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "Resources", u: g[3], x: 1 }) });
  APPS.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "App", u: g[3], x: 1 }) });
  VIDS.forEach(function (g) { r.push({ t: g[0], d: g[1], g: g[2], k: "Video", u: g[3], x: 1 }) });
  POSTS.forEach(function (p) { r.push({ t: p[1], d: p[2], g: p[0], k: "Post", u: pageHref("posts"), x: 0 }) });
  LINKS.forEach(function (g) { r.push({ t: g[0], d: g[1], g: "", k: "Link", u: g[2], x: 1 }) });
  return r
}
function find() {
  var v = q.value.trim().toLowerCase(); if (!v) { res.hidden = true; res.innerHTML = ""; return }
  var w = v.split(/\s+/), out = [];
  idx().forEach(function (i) { var h = (i.t + " " + i.d + " " + i.g + " " + i.k).toLowerCase(); if (w.every(function (x) { return h.indexOf(x) > -1 })) out.push({ i: i, s: i.t.toLowerCase().indexOf(v) > -1 ? 0 : 1 }) });
  out.sort(function (a, b) { return a.s - b.s });
  res.innerHTML = out.length ? out.slice(0, 8).map(function (o) { var i = o.i; return '<a href="' + esc(i.u) + '"' + (i.x ? ' target="_blank" rel="noopener"' : '') + '><span class="rk">' + i.k + '</span><b>' + esc(i.t) + '</b><small>' + esc(i.d) + '</small></a>' }).join("") : '<p class="none">No projects match “' + esc(q.value.trim()) + '”.</p>';
  res.hidden = false
}
q.addEventListener("input", function () { menu(false); find() });
q.addEventListener("focus", function () { if (q.value.trim()) find() });
q.addEventListener("keydown", function (e) { var a = res.querySelectorAll("a"); if (e.key === "Escape") { res.hidden = true; q.blur() } else if (e.key === "ArrowDown" && a.length) { e.preventDefault(); a[0].focus() } else if (e.key === "Enter" && a.length) { e.preventDefault(); a[0].click() } });
res.addEventListener("keydown", function (e) { var a = [].slice.call(res.querySelectorAll("a")), i = a.indexOf(document.activeElement); if (e.key === "ArrowDown" && i < a.length - 1) { e.preventDefault(); a[i + 1].focus() } else if (e.key === "ArrowUp") { e.preventDefault(); (i > 0 ? a[i - 1] : q).focus() } else if (e.key === "Escape") { res.hidden = true; q.focus() } });
res.addEventListener("click", function (e) { if (e.target.closest("a")) res.hidden = true });
mb.addEventListener("click", function () { res.hidden = true });
document.addEventListener("click", function (e) { if (e.target.closest && !e.target.closest(".search")) res.hidden = true });
applyPrefs(); window.addEventListener("resize", setH); if (document.fonts && document.fonts.ready) document.fonts.ready.then(setH);
route();
