/* ===== EDIT CONTENT HERE ===== */
var NAME = "C.M.W Voxy";
var LOGO = "assets/img/brand/logo-512.png";
var LOGO_FULL = "assets/img/brand/logo.png";
var ITCH = "https://cmw-voxy.itch.io";
var TAG = "Muhammad Wasib. Computer scientist. Software engineer. Independent by choice.";
var HUES = [213, 165, 222, 175, 205, 155];
var FEATURED = { assets: 2, apps: 1 }; // how many assets and apps to show on the Home page (the first ones in each list)



/*Cover image: add the picture path as a 6th item, e.g. ["Title", "Description", "Play", "link", ["Tag"], "assets/img/covers/my-game.png"] */
var GAMES = [
  ["Vocal Drive", "A voice based car controller game.", "Play", "https://cmw-voxy.itch.io/vocal-drive", ["Racing", "Driving"]],
  ["Mom of Night", "Survive the horror night in presence of Mom of Night", "Play", "https://cmw-voxy.itch.io/mom-of-night", ["Horror", "3D", "Godot"]],
  ["1% Battery", "Subway Station based thief catching game.", "Play", "https://cmw-voxy.itch.io/1battery", ["Arcade", "2D"]],
  ["Spacy Fire", "Simple Space shooter game.", "Play", "https://cmw-voxy.itch.io/spacy-fire", ["Shooter", "2D"]],
  ["TopDown Traffic", "A top to down traffic racing game.", "Play", "https://cmw-voxy.itch.io/topdown-traffic", ["Racing", "Turbowarp"]],
  ["Paper Minecraft", "A Minecraft recreation in 2D graphics.", "Play", "https://cmw-voxy.itch.io/paper-minecraft", ["Turbowarp", "Survival"]]
];



var ASSETS = [
  ["Pixel 3D Workshop toolkit", "23 workshop 3d tools for games and animations.", "3D", ITCH, ["3D", "Tools", "Models"]],
  ["Campsite Environment", "Premade Campsite Environment world for using in games and animations.", "3D", ITCH, ["3D", "Environment", "Models"]],
  ["30 Pixel Backgrounds", "A set of 30 pixelated backgrounds for 2d games or graphics.", "2D", ITCH, ["2D", "UI", "Pixel"]],
  ["Paper Minecraft Assets", "Assets for creating 2D minecraft style game.", "2D", ITCH, ["2D", "Environment", "Sprites"]]
];





var POSTS = [
  ["21-11-2026", " Mom Of Night On-Hold:", "Mom Of Night is on-hold for now, it's under development and will be released soon.", ["Mom Of Night is on hold for now. It is still under development and has not been released yet.", "The game is based on a Pakistani childhood horror story about \"Raat ki Maan\". Follow the WhatsApp channel to hear first when it comes out."]]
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



var ABOUT = ["I got hooked on computers at 12 and never looked for the exit.", "I don't wait for a team, a budget or permission. I study, I build, I ship, and tomorrow I do it again.", "Right now I'm balancing my studies with my projects. No excuses, just progress."];
var HERO_LINES = ["I build alone. I ship anyway.", "Independent by choice.", "Discipline over motivation.", "Silence the noise. Ship the game."];   // typed under the name on the home page
var QUOTES = ["Nobody hands you a studio. You make one.", "Discipline beats motivation. Every single day.", "Silence the noise. Ship the game.", "Work smarter, not harder. Then work harder anyway.", "Independent by choice. Unstoppable by habit.", "I don't wait for permission. I build."];   // rotate in the footer and on the home page
var CODE = [["Build alone first", "Waiting for a team is just waiting. I start with what I have."], ["Discipline over mood", "Motivation visits. Discipline lives here. I show up either way."], ["Ship it", "A finished small game beats a perfect idea that never leaves my head."], ["Stay quiet, stay sharp", "Less noise, more output. Let the projects do the talking."]];
var NOW = ["Now building", "This website, Ordi 4.0 and the next release. Studying in between."];
var JOURNEY = [["2026", "Launched my Business", "Proper Business Startup."], ["2025", "Designing Graphics", "Began publishing assets and models."], ["2024", "First game", "Built and published my first game."]];
var YT = "https://youtube.com/@CMWVoxy", MAIL = "wasibnwasiq@gmail.com";



var LINKS = [
  ["Discord", "Join the community, get help and see work in progress.", "https://discord.gg/HTCVGdR8yx"],
  ["WhatsApp channel", "Get updates on releases and news.", "https://whatsapp.com/channel/0029Vaht8evDjiOhVDbv6N1n"],
  ["Github", "Get Dev resources here.", "https://github.com/Muhammad-Wasib-Voxy"],
  ["GameDev Market", "Buy my assets packs & game-ready models.", "https://www.gamedevmarket.net/member/cmw-voxy/"],
  ["itch.io", "Play my games & download my assets.", ITCH],
  ["YouTube", "Videos & streams.", YT],
  ["Twitch", "Live sessions & live streams.", "https://m.twitch.tv/cmvoxy"]
];


/* Project page details. Key = the project name in lowercase with dashes (e.g. "Vocal Drive" -> "vocal-drive").
   Fields (all optional): tagline, about (list of paragraphs), facts ([label, value] pairs), cta (button text),
   sections ([{title, items}] where each item is a text or a [bold, text] pair).
   Projects without an entry here use their short description from the lists above. */
var DETAILS = {
  "vocal-drive": {
    tagline: "Have you good throats? Test them by controlling a car using your voice!",
    about: ["Vocal Drive is a 2D racing game where your voice is the controller. Make sounds into your microphone and the car accelerates and climbs; go quiet and it slides backward.", "It runs in your browser on PC, laptop and mobile. Whether you love it, don't, or find a bug, please leave feedback on the itch.io page. And sorry if your throat gets sore!"],
    facts: [["Status", "Released"], ["Platform", "HTML5 (play in browser)"], ["Genre", "Racing"], ["Published", "Apr 27, 2026"], ["Price", "Free"], ["Content", "No generative AI was used"]],
    cta: "Play on itch.io",
    sections: [{ title: "Controls", items: [["Voice, PC or laptop", "Opens in voice control (press V to switch back to it). Make sounds to accelerate, and use W/S or the up/down arrows to move the car."], ["Voice, mobile", "Make sounds to accelerate and drag a finger to move up and down."], ["Keys only", "Press K, then use W, A, S, D or the arrow keys."], ["Mouse", "Press M to steer with the mouse."]] }]
  },
  "mom-of-night": {
    tagline: "You stayed up late. Now the house isn't empty.",
    about: ["Mom Of Night is based on a Pakistani childhood horror story: parents tell kids that if they don't sleep early, a ghost creature called \"Raat ki Maan\" will take them with her.", "What if that creature really did come to your house? This game is made to let you feel that moment.", "The game is on hold for now and has not been released yet. It's under development and will come soon."],
    facts: [["Status", "On hold"], ["Platform", "Downloadable (not released yet)"], ["Genre", "Survival"], ["Style", "3D survival horror, stealth, singleplayer"]],
    cta: "Follow on itch.io"
  },
  "1-battery": {
    tagline: "Catch The Thief!",
    about: ["Your phone is at 1%, your charger is gone and the thief is running. Tap through the crowd to find the real charger before your phone dies.", "It was made during network problems in the area, which is why the whole game uses emojis only. Comment your highest score on the itch.io page!"],
    facts: [["Status", "Released"], ["Platform", "HTML5 (play in browser)"], ["Genre", "Arcade, casual"], ["Price", "Free"], ["AI disclosure", "AI assisted (graphics)"]],
    cta: "Play on itch.io",
    sections: [
      { title: "How to play", items: ["Tap the people to find the real charger.", "Watch out for fake chargers: they steal your time.", "When the thief appears, tap only the yellow one.", "Grab power banks for +5 seconds.", "In Last Chance mode, tap 5 times fast to survive."] },
      { title: "Features", items: ["6+ levels, from easy to hell mode", ["Double thief mode", "yellow is real, red is a trap"], ["Blackout mode", "lights off, only the thief glows"], ["Swap mode", "people change places"], ["Daily challenge", "a new one every day, +500 bonus"], ["Streak system", "get on fire for 200 points"], "6 locations: New York, Tokyo, Dubai, London, Paris and Seoul"] }
    ]
  },
  "spacy-fire": {
    tagline: "A Fun Space shooter game",
    about: ["Spacy Fire is a space shooter that is comfortable on the hands. How to play is explained in the \"Read Before Playing\" text file inside the download.", "Thanks for downloading, and follow for more!"],
    facts: [["Status", "Released"], ["Platforms", "Windows, macOS, Linux"], ["Genre", "Shooter"], ["Price", "Name your own price"], ["Download", "Spacy Fire.zip (2 MB)"], ["Content", "No generative AI was used"]],
    cta: "Download on itch.io"
  },
  "topdown-traffic": {
    tagline: "Gear Up, and start a drive!",
    about: ["TopDown Traffic is the first game I ever made, at the start of 2025, and the beginning of my dev journey, so I wanted to share it with you.", "It's a traffic racing game. You don't need to buy upgrades: your car upgrades automatically while you drive, based on your score. The traffic assets were downloaded from itch.io.", "At the start it may look like it comes from Team Ajeebo. That was the previous name of this page, and the game is still by me."],
    facts: [["Status", "Released"], ["Platforms", "Android (APK) and every OS (HTML)"], ["Genre", "Racing"], ["Price", "Name your own price"], ["Downloads", "Android APK (40 MB), HTML for every OS (12 MB)"]],
    cta: "Download on itch.io"
  },
  "paper-minecraft": {
    tagline: "A Classic Minecraft",
    about: ["A Minecraft, but 2D. Thanks for downloading, and follow for more!", "The itch.io page notes that you can play this game in a browser only."],
    facts: [["Status", "Released"], ["Platforms", "Windows, macOS, Linux"], ["Genre", "Survival"], ["Price", "Name your own price"], ["Download", "Paper Minecraft.zip (4.5 MB)"], ["Content", "No generative AI was used"]],
    cta: "Download on itch.io"
  }
};

/* ---- Site settings ---- */
var FORMSPREE = "";   // contact form: paste your Formspree link, e.g. "https://formspree.io/f/xxxxxxxx". Empty = the form opens the visitor's email app instead.
var ANALYTICS = "";   // Cloudflare Web Analytics token (free, no cookies). Empty = analytics off.
var SUPPORT = [["Ko-fi", ""], ["Patreon", ""]];   // paste a link to show a support button on project pages (empty links are hidden)
var VIDEO_IDS = [];   // YouTube videos: ["VIDEO_ID", "Title"], e.g. [["dQw4w9WgXcQ", "My first devlog"]]. While empty, the Videos page is hidden.
var LICENSE_NOTE = "Licence and usage terms are listed on the itch.io page. Check them before using these files in a commercial project.";
var SERVICES = [
  ["Game development", "2D and 3D games with Godot, from first prototype to release."],
  ["Graphics & pixel art", "Logos, banners, sprites and UI graphics for your game or channel."],
  ["Asset commissions", "Custom 3D models and 2D asset packs made for your project."],
  ["Apps & websites", "Small web apps, tools and portfolio sites, like the ones on this page."]
];
var BRAND = [["Voxy Blue", "#0070ff"], ["Sky", "#78b0ff"], ["Ink", "#0a2878"], ["Soft", "#e8f3ff"]];

/* ---- Extra project settings. play = a direct game link to run inside the page, itchId = shows the itch.io download box,
   badge = small label on the card, notify = "get news on WhatsApp" button, support = donate link, shots = screenshots ---- */
DETAILS["vocal-drive"].play = "https://html-classic.itch.zone/html/17300850/index.html";
DETAILS["vocal-drive"].itchId = 4512098;
DETAILS["mom-of-night"].itchId = 4603608; DETAILS["mom-of-night"].badge = "On hold"; DETAILS["mom-of-night"].notify = true;
DETAILS["1-battery"].itchId = 5277973; DETAILS["1-battery"].support = "https://cmw-voxy.itch.io/1battery/donate";
DETAILS["spacy-fire"].itchId = 3758611;
DETAILS["topdown-traffic"].itchId = 3957336;
DETAILS["paper-minecraft"].itchId = 3732766;
// DETAILS["vocal-drive"].shots = ["assets/img/shots/vocal-drive/1.jpg", "assets/img/shots/vocal-drive/2.jpg"];

/* ================================== */



var PAGES = [["home", "Home"], ["apps", "Apps"], ["games", "Games"], ["assets", "Assets"], ["resources", "Resources"], ["videos", "Videos"], ["posts", "Posts & Logs"], ["about", "About"], ["contact", "Work with me"], ["links", "Squad Up"]];
var PAGE_TITLES = { presskit: "Press kit", privacy: "Privacy policy", terms: "Terms of use", notfound: "Page not found" };
var HAS_VIDEOS = VIDEO_IDS.length > 0 || VIDS.some(function (v) { return v[3] && v[3] !== "#" });

var ROOT = document.body.getAttribute("data-root") || "";
var KIND_LIST = { games: GAMES, assets: ASSETS, apps: APPS, resources: RESOURCES };
var KIND_NAME = { games: "Games", assets: "Assets", apps: "Apps", resources: "Resources" };
function slug(t) { return String(t).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") }
function postSlug(p) { return slug(p[0] + " " + p[1]) }
function postUrl(p) { return ROOT + "devlog/" + postSlug(p) + ".html" }
function purl(kind, g) { return ROOT + "projects/" + kind + "/" + slug(g[0]) + ".html" }
var $ = function (s) { return document.querySelector(s) };
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] }) }
function tg(t) { return t && t.length ? '<ul class="tags">' + t.map(function (x) { return '<li>' + esc(x) + '</li>' }).join("") + '</ul>' : '' }
function thumb(g, i) { return '<div class="thumb" style="--h:' + HUES[i % HUES.length] + '">' + badge(g) + (g[5] ? '<img src="' + esc(/^(https?:)?\/\//.test(g[5]) ? g[5] : ROOT + g[5]) + '" alt="' + esc(g[0]) + ' cover" loading="lazy">' : esc(g[2] && g[2].length < 4 ? g[2] : g[0].charAt(0))) + '</div>' }
function tiles(list, kind, view) { return '<div class="grid"' + (view ? ' data-view="' + view + '"' : '') + '>' + list.map(function (g, i) { return '<a class="item" data-i="' + i + '" data-n="' + esc(g[0].toLowerCase()) + '" data-t="' + esc((g[4] || []).join("|")) + '" href="' + esc(purl(kind, g)) + '">' + thumb(g, i) + '<h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) + '</p>' + tg(g[4]) + '</a>' }).join("") + '</div>' }
function filters(list) { var u = []; list.forEach(function (g) { (g[4] || []).forEach(function (x) { if (u.indexOf(x) < 0) u.push(x) }) }); return '<div class="fchips" role="group" aria-label="Filter"><button class="fchip on" data-f="">All</button>' + u.map(function (x) { return '<button class="fchip" data-f="' + esc(x) + '">' + esc(x) + '</button>' }).join("") + '</div>' }
function rows(list) { return '<ul class="rows">' + list.map(function (r) { return '<li><a href="' + esc(r[3]) + '" target="_blank" rel="noopener"><h3>' + esc(r[0]) + '</h3><span>' + esc(r[2]) + '</span><p>' + esc(r[1]) + '</p></a></li>' }).join("") + '</ul>' }
function head(t, s) { return '<h1>' + t + '</h1><p class="sub">' + s + '</p>' }

function projectOf() {
  var kind = document.body.getAttribute("data-kind"), sl = document.body.getAttribute("data-slug"), list = KIND_LIST[kind] || [], at = -1;
  list.forEach(function (g, i) { if (slug(g[0]) === sl) at = i });
  return { kind: kind, list: list, at: at, g: list[at], d: DETAILS[sl] || {} };
}
function projectTitle() { var p = projectOf(); return p.g ? p.g[0] : "Project not found" }
function projectView() {
  var p = projectOf(), kind = p.kind, g = p.g, d = p.d, label = KIND_NAME[kind] || "Projects";
  if (!g) return head("Project not found", "That project is not in the list.") + '<a class="btn" href="' + pg("home") + '">Back home</a>';
  // Existing project link g[3]: use a relative path (e.g. downloads/Game.zip) for direct downloads.
  var directDownload = !!g[3] && !/^(https?:)?\/\//i.test(g[3]) && !/^#/.test(g[3]);
  var projectHref = directDownload ? (ROOT + g[3].replace(/^\//, "")) : g[3];
  var cta = d.cta || (directDownload ? "Download" : (kind === "games" ? "Play on itch.io" : "View on itch.io"));
  if (directDownload && /itch\.io/i.test(cta)) cta = "Download";
  var facts = d.facts || [["Type", label.replace(/s$/, "")], ["Category", g[2]], ["Tags", (g[4] || []).join(", ")], ["Available on", directDownload ? "Direct download" : "itch.io"]];
  var li = function (x) { return '<li>' + (Array.isArray(x) ? '<b>' + esc(x[0]) + '</b> ' + esc(x[1]) : esc(x)) + '</li>' };
  var others = p.list.filter(function (_, i) { return i !== p.at }).slice(0, 3);
  return '<p class="crumbs"><a href="' + pg("home") + '">Home</a><span aria-hidden="true">/</span><a href="' + pg(kind) + '">' + esc(label) + '</a><span aria-hidden="true">/</span><b>' + esc(g[0]) + '</b></p>'
    + '<div class="pd"><div class="pcover">' + thumb(g, p.at) + '</div><div class="pinfo"><h1>' + esc(g[0]) + '</h1><p class="lead">' + esc(d.tagline || g[1]) + '</p>' + tg(g[4]) + '<div class="pbtns"><a class="btn" href="' + esc(projectHref) + '"' + (directDownload ? ' download' : ' target="_blank" rel="noopener"') + '>' + esc(cta) + '</a>' + extraBtns(p) + '<a class="btn alt" href="' + pg(kind) + '">All ' + esc(label.toLowerCase()) + '</a></div>' + shareBar() + '</div></div>'
    + '<h2>About</h2><div class="about">' + (d.about || [g[1]]).map(function (x) { return '<p>' + esc(x) + '</p>' }).join("") + '</div>'
    + '<h2>Details</h2><dl class="facts">' + facts.map(function (f) { return '<div class="fact"><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>' }).join("") + '</dl>'
    + projectExtras(p) + (d.sections || []).map(function (sec) { return '<h2>' + esc(sec.title) + '</h2><ul class="plist">' + sec.items.map(li).join("") + '</ul>' }).join("")
    + (others.length ? '<h2>More ' + esc(label.toLowerCase()) + '</h2>' + tiles(others, kind) : '')
}
var VIEW = {
  project: projectView,
  home: function () {
    var f = GAMES[0], p = POSTS[0];
    var more = function (title, list, page, n, label) { return '<h2>' + title + '</h2>' + tiles(list.slice(0, n), page) + '<div style="margin-top:1.4rem"><a class="btn alt" href="' + pg(page) + '">' + label + '</a></div>' };
    var tick = ["Games", "Assets", "Apps", "Resources", "Devlogs", "Independent by choice", "Discipline over motivation", "Ship it"];
    var track = '<span>' + tick.map(esc).join('</span><span>') + '</span>';
    return '<div class="hero"><i class="vx v1"></i><i class="vx v2"></i><i class="vx v3"></i><i class="vx v4"></i><i class="vx v5"></i><img class="emblem" src="' + ROOT + LOGO + '" alt="' + esc(NAME) + ' logo"><h1>' + esc(NAME) + '</h1>'
      + '<p class="typed"><span data-typed="' + esc(JSON.stringify(HERO_LINES)) + '">' + esc(HERO_LINES[0]) + '</span><i class="caret"></i></p><p class="lead">' + esc(TAG) + '</p>'
      + '<a class="btn" href="' + esc(ITCH) + '" target="_blank" rel="noopener">Play my games on itch.io</a><a class="btn alt" href="' + pg("games") + '">Browse games</a></div>'
      + '<div class="marquee" aria-hidden="true"><div class="mq">' + track + track + '</div></div>'
      + '<div class="stats">' + [[GAMES.length, "Games"], [ASSETS.length, "Assets"], [RESOURCES.length, "Resources"], [APPS.length, "Apps"]].concat(HAS_VIDEOS ? [[VIDEO_IDS.length || VIDS.length, "Videos"]] : []).map(function (x) { return '<div class="stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>' }).join("") + '</div>'
      + '<h2>Welcome</h2><p class="sub">' + esc(ABOUT[0] + " " + ABOUT[1]) + '</p><a class="btn alt" href="' + pg("about") + '">More about me</a>'
      + '<h2>The Code</h2><div class="code">' + CODE.map(function (c, i) { return '<div class="rule" style="--i:' + i + '"><b>0' + (i + 1) + '</b><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + '</p></div>' }).join("") + '</div>'
      + '<div class="now"><span class="pulse" aria-hidden="true"></span><div><b>' + esc(NOW[0]) + '</b><p>' + esc(NOW[1]) + '</p></div></div>'
      + '<h2>Explore the site</h2><div class="pillars">' + [["Games", "Playable projects and jam entries", "games"], ["Assets", "3D models and 2D graphics", "assets"], ["Resources", "Codes and dev resources", "resources"], ["Apps", "Tools I built for makers", "apps"], ["Posts & logs", "Devlogs and notes", "posts"], ["Work with me", "Hire me for games, art and apps", "contact"], ["Squad Up", "Join the community", "links"]].concat(HAS_VIDEOS ? [["Videos", "AI comparisons and fun with AIs", "videos"]] : []).map(function (x) { return '<a class="pillar" href="' + pg(x[2]) + '"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></a>' }).join("") + '</div>'
      + '<h2>Featured game</h2><a class="feature" href="' + esc(purl("games", f)) + '">' + thumb(f, 0) + '<div><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p>' + tg(f[4]) + '<span class="btn">View game</span></div></a><div style="margin-top:1.4rem"><a class="btn alt" href="' + pg("games") + '">See all games</a></div>'
      + more("Featured assets", ASSETS, "assets", FEATURED.assets, "See all assets")
      + more("Featured apps", APPS, "apps", FEATURED.apps, "See all apps")
      + (VIDEO_IDS.length ? '<h2>Latest videos</h2>' + vidCards(VIDEO_IDS.slice(0, 3)) : '') + '<h2>Latest devlog</h2>' + postCard(p)
      + '<blockquote class="quote" data-quotes="' + esc(JSON.stringify(QUOTES)) + '"><p>' + esc(QUOTES[0]) + '</p><cite>' + esc(NAME) + '</cite></blockquote>'
      + '<div class="cta"><div><h3>Want to be a part of my squad?</h3><p>Find me on these platforms.</p></div><a class="btn alt" href="' + pg("links") + '">Join the Squad</a></div></div>'
  },
  about: function () { return '<div class="about">' + head("About", "Computer scientist. Game and app developer. Graphic designer. Independent by choice.") + ABOUT.map(function (x) { return '<p>' + esc(x) + '</p>' }).join("") + '<h2>Journey</h2><ol class="timeline">' + JOURNEY.map(function (j) { return '<li><time>' + esc(j[0]) + '</time><h3>' + esc(j[1]) + '</h3><p>' + esc(j[2]) + '</p></li>' }).join("") + '</ol><h2>Get in touch</h2><a class="btn" href="mailto:' + esc(MAIL) + '">Email me</a><a class="btn alt" href="' + esc(ITCH) + '" target="_blank" rel="noopener">Find me on itch.io</a></div>' },
  games: function () { return head("Games", "Everything I’ve released as a playable.") + filters(GAMES) + tiles(GAMES, "games", getView()) },
  assets: function () { return head("Assets", "3D models & 2D graphics you can download and use.") + filters(ASSETS) + tiles(ASSETS, "assets", getView()) },
  posts: function () { return head("Posts & logs", "Devlogs, postmortems & notes.") + POSTS.map(postCard).join("") },
  videos: function () { return head("Videos & Streams", "AI Walkthroughs & Comparison on my channel.") + videosBody() },
  apps: function () { return head("Apps", "Tools & apps I’ve built.") + tiles(APPS, "apps") },
  resources: function () { return head("Resources", "Codes, Prompts & Dev Resources you can download and use.") + filters(RESOURCES) + tiles(RESOURCES, "resources", getView()) },
  links: function () { return head("Squad Up", "Join the community & find me on every platform.") + '<div class="linkgrid">' + LINKS.map(function (l, i) { return '<a class="linkcard" href="' + esc(l[2]) + '" target="_blank" rel="noopener"><span class="lk" style="--h:' + HUES[i % HUES.length] + '">' + esc(l[0].charAt(0)) + '</span><span><b>' + esc(l[0]) + '</b><small>' + esc(l[1]) + '</small></span></a>' }).join("") + '</div>' },
};
/* ===== extra features: badges, embeds, videos, posts, contact, press kit, legal, language ===== */
function badge(g) { var d = DETAILS[slug(g[0])]; return d && d.badge ? '<span class="badge">' + esc(d.badge) + '</span>' : '' }
var _filters = filters;
filters = function (l) { return '<div class="fbar">' + _filters(l) + '<label class="sortbox"><span>Sort</span><select id="sortsel"><option value="">Featured</option><option value="az">A to Z</option><option value="za">Z to A</option></select></label>' + viewSwitch() + '</div>' };
function waLink() { var w = LINKS.filter(function (l) { return /whatsapp/i.test(l[0]) })[0]; return w ? w[2] : ITCH }
function postTitle2(p) { return p[1].trim().replace(/:$/, "") }
function shareBar() {
  return '<div class="share" role="group" aria-label="Share this page"><span class="share-l">Share</span><button type="button" data-share="copy">Copy link</button><button type="button" data-share="native" hidden>Share&hellip;</button><a href="#" data-share="whatsapp">WhatsApp</a><a href="#" data-share="x">X</a><a href="#" data-share="mail">Email</a></div>'
}
function postCard(p) { return '<article class="post"><time>' + esc(p[0]) + '</time><h3><a href="' + esc(postUrl(p)) + '">' + esc(postTitle2(p)) + '</a></h3><p>' + esc(p[2]) + '</p></article>' }
function postOf() { var sl = document.body.getAttribute("data-slug"), r = null; POSTS.forEach(function (p) { if (postSlug(p) === sl) r = p }); return r }
function postTitle() { var p = postOf(); return p ? postTitle2(p) : "Post not found" }
VIEW.post = function () {
  var p = postOf(); if (!p) return head("Post not found", "That post is not in the list.") + '<a class="btn" href="' + pg("posts") + '">All posts</a>';
  return '<p class="crumbs"><a href="' + pg("home") + '">Home</a><span aria-hidden="true">/</span><a href="' + pg("posts") + '">Posts & Logs</a><span aria-hidden="true">/</span><b>' + esc(postTitle2(p)) + '</b></p>'
    + '<article class="about"><p class="ptime"><time>' + esc(p[0]) + '</time></p><h1>' + esc(postTitle2(p)) + '</h1>' + (Array.isArray(p[3]) ? p[3] : [p[2]]).map(function (x) { return '<p>' + esc(x) + '</p>' }).join("") + '</article>'
    + '<div class="pbtns"><a class="btn" href="' + esc(waLink()) + '" target="_blank" rel="noopener">Get release news on WhatsApp</a><a class="btn alt" href="' + pg("posts") + '">All posts</a></div>' + shareBar()
};
function vidCards(list) { return '<div class="vgrid">' + list.map(function (v) { var id = Array.isArray(v) ? v[0] : v, t = Array.isArray(v) && v[1] ? v[1] : "Play video"; return '<figure class="vid"><button class="vbtn" type="button" data-v="' + esc(id) + '" aria-label="' + esc(t) + '" style="background-image:url(https://i.ytimg.com/vi/' + esc(id) + '/hqdefault.jpg)"><span></span></button><figcaption>' + esc(t) + '</figcaption></figure>' }).join("") + '</div>' }
function videosBody() { return VIDEO_IDS.length ? vidCards(VIDEO_IDS) : rows(VIDS) }
function extraBtns(p) {
  var d = p.d, h = "";
  if (d.notify) h += '<a class="btn alt" href="' + esc(waLink()) + '" target="_blank" rel="noopener">Get release news on WhatsApp</a>';
  if (d.support) h += '<a class="btn alt" href="' + esc(d.support) + '" target="_blank" rel="noopener">Support this game</a>';
  return h
}
function projectExtras(p) {
  var d = p.d, h = "";
  if (d.play) h += '<h2>Play here</h2><div class="playbox"><button type="button" class="btn playbtn" data-src="' + esc(d.play) + '">Start game</button></div><p class="sub">If the game does not load, ' + (p.g[3] && !/^(https?:)?\/\//i.test(p.g[3]) ? '<a href="' + esc(ROOT + p.g[3].replace(/^\//, "")) + '" download>download it here</a>.' : 'play it on <a href="' + esc(p.g[3]) + '" target="_blank" rel="noopener">itch.io</a>.') + '</p>';
  if (d.shots && d.shots.length) h += '<h2>Screenshots</h2><div class="gallery">' + d.shots.map(function (u, n) { var src = /^(https?:)?\/\//.test(u) ? u : ROOT + u; return '<a href="' + esc(src) + '" target="_blank" rel="noopener"><img src="' + esc(src) + '" alt="' + esc(p.g[0]) + ' screenshot ' + (n + 1) + '" loading="lazy" width="1600" height="1000"></a>' }).join("") + '</div>';
  if (d.itchId) h += '<h2>Get it on itch.io</h2><iframe class="itchw" src="https://itch.io/embed/' + d.itchId + '?linkback=true&border_width=3&bg_color=ffffff&fg_color=0a2878&link_color=0070ff&border_color=000000" title="' + esc(p.g[0]) + ' on itch.io" loading="lazy" width="552" height="167"></iframe>';
  if (p.kind === "assets" || p.kind === "resources") h += '<h2>Licence</h2><p class="sub">' + esc(d.license || LICENSE_NOTE) + '</p>';
  var sup = SUPPORT.filter(function (x) { return x[1] });
  if (sup.length) h += '<h2>Support my work</h2><div class="pbtns">' + sup.map(function (x) { return '<a class="btn alt" href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a>' }).join("") + '</div>';
  return h
}
VIEW.contact = function () {
  var opts = SERVICES.map(function (x) { return '<option>' + esc(x[0]) + '</option>' }).join("") + '<option>Other</option>';
  return head("Work with me", "Have a game, a graphic or an app in mind? Tell me about it.")
    + '<h2>What I can do</h2><div class="pillars">' + SERVICES.map(function (x) { return '<div class="pillar"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>' }).join("") + '</div>'
    + '<h2>Send a message</h2><form id="cf" class="form" novalidate><div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></div>'
    + '<label>Your name<input name="name" required autocomplete="name"></label><label>Your email<input name="email" type="email" required autocomplete="email"></label>'
    + '<label>What do you need?<select name="topic">' + opts + '</select></label><label>Message<textarea name="message" rows="6" required></textarea></label>'
    + '<div><button class="btn" type="submit">Send message</button></div><p id="cfs" role="status" class="sub"></p></form>'
    + '<p class="sub">Prefer email? Write to <a href="mailto:' + esc(MAIL) + '">' + esc(MAIL) + '</a>.</p>'
};
VIEW.presskit = function () {
  var pr = pg("presskit");
  return head("Press kit", "Everything you need to write or make a video about C.M.W Voxy.")
    + '<h2>Short bio</h2><div class="about"><p>' + esc(NAME) + ' is the independent studio of Muhammad Wasib, a game developer, assets creator and graphics designer from Pakistan. It makes browser and downloadable games, 3D and 2D asset packs, and small tools for creators, built on discipline and self-reliance.</p></div>'
    + '<h2>Quick facts</h2><dl class="facts">' + [["Name", NAME], ["Founder", "Muhammad Wasib"], ["Based in", "Pakistan"], ["Started", JOURNEY[0][0]], ["Store", ITCH.replace("https://", "")], ["Contact", MAIL]].map(function (f) { return '<div class="fact"><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>' }).join("") + '</dl>'
    + '<h2>Logo</h2><div class="logobox"><img src="' + esc(ROOT + LOGO) + '" alt="' + esc(NAME) + ' logo" width="256" loading="lazy"></div><div class="pbtns"><a class="btn" href="' + esc(ROOT + LOGO_FULL) + '" download>Download logo (PNG)</a></div>'
    + '<h2>Brand colours</h2><div class="swatches">' + BRAND.map(function (c) { return '<div class="swatch"><i style="background:' + esc(c[1]) + '"></i><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div>' }).join("") + '</div>'
    + '<h2>Games</h2>' + tiles(GAMES, "games")
    + '<h2>Screenshots</h2><p class="sub">Each project page has its own screenshots and cover. Feel free to use them in articles and videos, with a link back to this site.</p>'
};
function legal(t, s, items) { return head(t, s) + '<div class="about">' + items.map(function (x) { return '<h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p>' }).join("") + '</div>' }
VIEW.privacy = function () {
  return legal("Privacy policy", "Last updated December 2026.", [
    ["Who runs this site", NAME + " (Muhammad Wasib). Contact: " + MAIL + "."],
    ["What is saved on your device", "Your choices for theme, text size, language and motion are saved in your browser so they stay the next time you visit. They are never sent to a server."],
    ["Analytics", "If analytics is switched on, the site uses Cloudflare Web Analytics to count visits. It does not use cookies or track you across other sites."],
    ["Contact form", "If you use the contact form, your name, email and message are sent to " + NAME + " (through a form service or your email app) only to answer you."],
    ["Other websites", "Links and embeds from itch.io, YouTube, Google Fonts and social platforms are run by those companies. They may receive your IP address and set their own cookies under their own privacy policies."],
    ["Your choices", "To have a message you sent deleted, email " + MAIL + "."]
  ])
};
VIEW.terms = function () {
  return legal("Terms of use", "Last updated December 2026.", [
    ["Using the site", "You may browse this site and play or download projects for personal use. Do not misuse the site or try to break it."],
    ["Ownership", "Games, assets, apps, text and images are made by " + NAME + " unless stated otherwise. Each project page and its itch.io page says how it may be used. Please ask before re-uploading or reselling anything."],
    ["Links to other sites", "This site links to other websites. " + NAME + " is not responsible for their content."],
    ["No warranty", "Projects are provided as they are. We try to keep everything working, but cannot promise it will always be available or free of bugs."],
    ["Changes", "These terms may change from time to time. Questions? Email " + MAIL + "."]
  ])
};
VIEW.notfound = function () {
  return head("Page not found", "That page does not exist or has moved.") + '<a class="btn" href="' + pg("home") + '">Back home</a><a class="btn alt" href="' + pg("games") + '">Browse games</a>'
    + '<div class="g404"><canvas width="520" height="260" role="img" aria-label="A small dodge game. Use the arrow keys or drag to move."></canvas><p class="g404-score">Best: 0.0s</p><p>Press Space or tap to play. Move with the arrow keys, A and D, or drag. Dodge the cubes!</p></div>'
    + '<h2>While you are here</h2><p class="sub">Dodge the falling cubes. Beat your best. Arrow keys or drag to move, tap to start.</p><div class="game404"><canvas id="dodge" width="640" height="360" tabindex="0" role="img" aria-label="Dodge the cubes: a small mini game"></canvas></div>'
};

/* ---- Urdu (اردو) interface text. Project names and descriptions stay in English. ---- */
var UR = {
  "Home": "ہوم", "Apps": "ایپس", "Games": "گیمز", "Assets": "ایسٹس", "Resources": "ریسورسز", "Videos": "ویڈیوز", "Posts & Logs": "پوسٹس اور لاگز", "Posts & logs": "پوسٹس اور لاگز", "About": "تعارف", "Squad Up": "ہمارے ساتھ شامل ہوں", "Work with me": "میرے ساتھ کام کریں",
  "Menu": "مینو", "Control panel": "کنٹرول پینل", "Light": "لائٹ", "Dark": "ڈارک", "Reduce motion": "حرکت کم کریں", "Language": "زبان", "Show Ordi": "اورڈی دکھائیں", "Sigma": "سگما", "Custom cursor": "حسب ضرورت کرسر", "Achievements": "کامیابیاں", "Install app": "ایپ انسٹال کریں", "Share": "شیئر کریں", "Copy link": "لنک کاپی کریں", "Sigma": "سگما", "Custom cursor": "کسٹم کرسر", "Achievements": "کامیابیاں", "Install app": "ایپ انسٹال کریں", "While you are here": "جب تک آپ یہاں ہیں", "The Code": "میرے اصول", "Now building": "ابھی بنا رہا ہوں", "Build alone first": "پہلے اکیلے بناؤ", "Discipline over mood": "موڈ نہیں، نظم و ضبط", "Ship it": "اسے مکمل کرو", "Stay quiet, stay sharp": "خاموش رہو، تیز رہو",
  "Search projects by name or keyword": "نام یا کلیدی لفظ سے پراجیکٹس تلاش کریں", "No projects match": "کوئی پراجیکٹ نہیں ملا",
  "Welcome": "خوش آمدید", "Explore the site": "سائٹ دیکھیں", "Featured game": "نمایاں گیم", "Featured assets": "نمایاں ایسٹس", "Featured apps": "نمایاں ایپس", "Latest videos": "تازہ ویڈیوز", "Latest devlog": "تازہ ترین ڈیولاگ",
  "Want to be a part of my squad?": "کیا آپ میری ٹیم کا حصہ بننا چاہتے ہیں؟", "Find me on these platforms.": "مجھے ان پلیٹ فارمز پر تلاش کریں۔", "Join the Squad": "ٹیم میں شامل ہوں", "More about me": "میرے بارے میں مزید",
  "Play my games on itch.io": "میری گیمز itch.io پر کھیلیں", "Browse games": "گیمز دیکھیں", "See all games": "تمام گیمز دیکھیں", "See all assets": "تمام ایسٹس دیکھیں", "See all apps": "تمام ایپس دیکھیں", "View game": "گیم دیکھیں",
  "Playable projects and jam entries": "کھیلنے کے قابل پراجیکٹس اور جیم انٹریز", "3D models and 2D graphics": "تھری ڈی ماڈلز اور ٹو ڈی گرافکس", "Codes and dev resources": "کوڈز اور ڈیولپمنٹ ریسورسز", "Tools I built for makers": "تخلیق کاروں کے لیے میرے بنائے ہوئے ٹولز", "AI comparisons and fun with AIs": "اے آئی کے موازنے اور مزے", "Devlogs and notes": "ڈیولاگز اور نوٹس", "Join the community": "کمیونٹی میں شامل ہوں", "Hire me for games, art and apps": "گیمز، آرٹ اور ایپس کے لیے مجھے رکھیں",
  "Everything I\u2019ve released as a playable.": "میری جاری کردہ تمام کھیلنے کے قابل گیمز۔", "3D models & 2D graphics you can download and use.": "تھری ڈی ماڈلز اور ٹو ڈی گرافکس جو آپ ڈاؤن لوڈ کر کے استعمال کر سکتے ہیں۔", "Tools & apps I\u2019ve built.": "میری بنائی ہوئی ایپس اور ٹولز۔", "Codes, Prompts & Dev Resources you can download and use.": "کوڈز، پرامپٹس اور ڈیولپمنٹ ریسورسز جو آپ ڈاؤن لوڈ کر کے استعمال کر سکتے ہیں۔", "Devlogs, postmortems & notes.": "ڈیولاگز، پوسٹ مارٹمز اور نوٹس۔", "Videos & Streams": "ویڈیوز اور اسٹریمز", "Join the community & find me on every platform.": "کمیونٹی میں شامل ہوں اور مجھے ہر پلیٹ فارم پر تلاش کریں۔",
  "Skills": "مہارتیں", "Journey": "سفر", "Get in touch": "رابطہ کریں", "Email me": "مجھے ای میل کریں", "Find me on itch.io": "مجھے itch.io پر تلاش کریں",
  "All": "سب", "Sort": "ترتیب", "Featured": "نمایاں", "A to Z": "A سے Z", "Z to A": "Z سے A", "On hold": "روکی ہوئی",
  "Work Smarter, Not Harder.": "سمجھداری سے کام کریں، زیادہ محنت سے نہیں۔", "Explore": "دریافت کریں", "Connect": "رابطہ", "Email": "ای میل", "Press kit": "پریس کٹ", "Privacy": "پرائیویسی", "Terms": "شرائط",
  "Details": "تفصیلات", "More games": "مزید گیمز", "More assets": "مزید ایسٹس", "More apps": "مزید ایپس", "More resources": "مزید ریسورسز", "How to play": "کھیلنے کا طریقہ", "Features": "خصوصیات", "Controls": "کنٹرولز", "Play here": "یہیں کھیلیں", "Start game": "گیم شروع کریں", "Screenshots": "اسکرین شاٹس", "Get it on itch.io": "itch.io سے حاصل کریں", "Licence": "لائسنس", "Support my work": "میرے کام کی حمایت کریں", "Support this game": "اس گیم کی حمایت کریں",
  "Play on itch.io": "itch.io پر کھیلیں", "Download on itch.io": "itch.io سے ڈاؤن لوڈ کریں", "View on itch.io": "itch.io پر دیکھیں", "Follow on itch.io": "itch.io پر فالو کریں", "Get release news on WhatsApp": "واٹس ایپ پر ریلیز کی خبریں حاصل کریں",
  "All games": "تمام گیمز", "All assets": "تمام ایسٹس", "All apps": "تمام ایپس", "All resources": "تمام ریسورسز", "All posts": "تمام پوسٹس",
  "Status": "حیثیت", "Platform": "پلیٹ فارم", "Platforms": "پلیٹ فارمز", "Genre": "صنف", "Price": "قیمت", "Published": "اشاعت", "Released": "جاری شدہ", "Free": "مفت", "Name your own price": "اپنی مرضی کی قیمت", "Type": "قسم", "Category": "زمرہ", "Tags": "ٹیگز",
  "What I can do": "میں کیا کر سکتا ہوں", "Send a message": "پیغام بھیجیں", "Send message": "پیغام بھیجیں", "Your name": "آپ کا نام", "Your email": "آپ کا ای میل", "What do you need?": "آپ کو کیا چاہیے؟", "Message": "پیغام", "Other": "دیگر",
  "Have a game, a graphic or an app in mind? Tell me about it.": "کوئی گیم، گرافک یا ایپ ذہن میں ہے؟ مجھے بتائیں۔",
  "Game development": "گیم ڈیولپمنٹ", "2D and 3D games with Godot, from first prototype to release.": "گوڈوٹ کے ساتھ ٹو ڈی اور تھری ڈی گیمز، پہلے پروٹوٹائپ سے ریلیز تک۔", "Graphics & pixel art": "گرافکس اور پکسل آرٹ", "Logos, banners, sprites and UI graphics for your game or channel.": "آپ کی گیم یا چینل کے لیے لوگوز، بینرز، اسپرائٹس اور یو آئی گرافکس۔", "Asset commissions": "کسٹم ایسٹس", "Custom 3D models and 2D asset packs made for your project.": "آپ کے پراجیکٹ کے لیے خاص تھری ڈی ماڈلز اور ٹو ڈی ایسٹ پیکس۔", "Apps & websites": "ایپس اور ویب سائٹس", "Small web apps, tools and portfolio sites, like the ones on this page.": "چھوٹی ویب ایپس، ٹولز اور پورٹ فولیو سائٹس، جیسی اس صفحے پر ہیں۔",
  "Everything you need to write or make a video about C.M.W Voxy.": "C.M.W Voxy کے بارے میں لکھنے یا ویڈیو بنانے کے لیے سب کچھ۔", "Short bio": "مختصر تعارف", "Quick facts": "اہم معلومات", "Logo": "لوگو", "Download logo (PNG)": "لوگو ڈاؤن لوڈ کریں (PNG)", "Brand colours": "برانڈ کے رنگ", "Privacy policy": "پرائیویسی پالیسی", "Terms of use": "استعمال کی شرائط", "Page not found": "صفحہ نہیں ملا", "Back home": "ہوم پر واپس"
};
var __ph = "";
function tr(root) {
  var ur = PREF.lang === "ur", w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, L = [];
  while ((n = w.nextNode())) L.push(n);
  L.forEach(function (n) {
    if (n.__en === undefined) { var k = n.nodeValue.trim(); if (!UR[k]) return; n.__en = n.nodeValue }
    var e = n.__en.trim(); n.nodeValue = ur ? n.__en.replace(e, UR[e]) : n.__en
  });
  if (root === document.body && q) { if (!__ph) __ph = q.placeholder; q.placeholder = ur ? UR[__ph] || __ph : __ph }
}

/* ---- event handlers ---- */
document.addEventListener("click", function (e) {
  var t = e.target.closest ? e.target.closest(".playbtn,.vbtn") : null; if (!t) return;
  var f = document.createElement("iframe");
  if (t.classList.contains("playbtn")) { f.src = t.getAttribute("data-src"); f.title = "Game"; f.allow = "microphone; fullscreen; autoplay; gamepad"; f.allowFullscreen = true; t.parentNode.replaceChild(f, t) }
  else { f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(t.getAttribute("data-v")) + "?autoplay=1"; f.title = "YouTube video"; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; t.parentNode.replaceChild(f, t) }
});
document.addEventListener("change", function (e) {
  var s = e.target.closest ? e.target.closest("#sortsel") : null; if (!s) return;
  var g = $(".grid"), a = [].slice.call(g.children), m = s.value;
  a.sort(function (x, y) { return m === "az" ? (x.dataset.n < y.dataset.n ? -1 : 1) : m === "za" ? (x.dataset.n < y.dataset.n ? 1 : -1) : x.dataset.i - y.dataset.i });
  a.forEach(function (n) { g.appendChild(n) })
});
document.addEventListener("submit", function (e) {
  var f = e.target; if (!f.matches || !f.matches("#cf")) return; e.preventDefault();
  var st = $("#cfs"), say = function (m) { st.textContent = m; tr(st) }, fd = new FormData(f);
  if (fd.get("website")) return;
  if (!f.name.value.trim() || !/^\S+@\S+\.\S+$/.test(f.email.value) || !f.message.value.trim()) { say("Please fill in your name, a valid email and a message."); return }
  if (FORMSPREE) {
    say("Sending...");
    fetch(FORMSPREE, { method: "POST", body: fd, headers: { Accept: "application/json" } }).then(function (r) { if (r.ok) { f.reset(); say("Thanks! Your message was sent.") } else say("Could not send. Please email me instead.") }).catch(function () { say("Could not send. Please email me instead.") })
  } else {
    var body = "Name: " + f.name.value + "\nEmail: " + f.email.value + "\nTopic: " + f.topic.value + "\n\n" + f.message.value;
    location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Website message: " + f.topic.value) + "&body=" + encodeURIComponent(body);
    say("Your email app should open with the message ready to send.")
  }
});
if (ANALYTICS) { var an = document.createElement("script"); an.defer = true; an.src = "https://static.cloudflareinsights.com/beacon.min.js"; an.setAttribute("data-cf-beacon", JSON.stringify({ token: ANALYTICS })); document.head.appendChild(an) }

function pg(k) { return ROOT + (k === "home" ? "index.html" : k + ".html") }
function route() {
  var k = document.body.getAttribute("data-page") || "home"; if (!VIEW[k]) k = "home";
  var sec = k === "project" ? document.body.getAttribute("data-kind") : (k === "post" ? "posts" : k);
  $("#nav").innerHTML = PAGES.filter(function (p) { return p[0] !== "videos" || HAS_VIDEOS }).map(function (p) { return '<a href="' + pg(p[0]) + '"' + (p[0] === sec ? ' aria-current="page"' : '') + '>' + p[1] + '</a>' }).join("");
  $("#app").innerHTML = VIEW[k]();
  var t = k === "project" ? projectTitle() : k === "post" ? postTitle() : (PAGE_TITLES[k] || (PAGES.filter(function (p) { return p[0] === k })[0] || [0, "Page"])[1]);
  document.title = (k === "home" ? NAME + " \u2013 Games, assets and apps by Muhammad Wasib" : t + " \u2013 " + NAME);
  document.querySelectorAll(".nm").forEach(function (l) { l.textContent = NAME });
  $(".copy").textContent = "\u00a9 2026 " + NAME;
  if (!HAS_VIDEOS) document.querySelectorAll('footer a[href$="videos.html"],footer a[href="#videos"]').forEach(function (a) { a.style.display = "none" });
  tr(document.body); window.__ready = true;
}
document.querySelectorAll(".mark").forEach(function (i) { i.src = ROOT + LOGO });
$("#itchf").href = ITCH; $("#itchf").target = "_blank"; $("#itchf").rel = "noopener";
document.addEventListener("pointermove", function (e) { var t = e.target.closest && e.target.closest(".item"); if (t) { var r = t.getBoundingClientRect(); t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px") } });
$("#ytf").href = YT; $("#mailf").href = "mailto:" + MAIL;
document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".fchip"); if (!b) return; var f = b.getAttribute("data-f"); b.parentNode.querySelectorAll(".fchip").forEach(function (c) { c.classList.toggle("on", c === b) }); document.querySelectorAll(".item").forEach(function (it) { it.hidden = !!f && it.getAttribute("data-t").split("|").indexOf(f) < 0 }) });

/* ---- project layout switcher (Grid / List / Big / Poster) ---- */
var VIEW_MODES = [["grid", "Grid", '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
["list", "List", '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>'],
["big", "Big cards", '<rect x="3" y="3" width="18" height="8" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/>'],
["poster", "Posters", '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M5 15h14"/>']];
function getView() { try { var v = localStorage.getItem("view"); for (var i = 0; i < VIEW_MODES.length; i++) if (VIEW_MODES[i][0] === v) return v } catch (e) { } return "grid" }
function viewSwitch() {
  var cur = getView();
  return '<div class="vsw" role="group" aria-label="Layout">' + VIEW_MODES.map(function (m) {
    return '<button type="button" data-view="' + m[0] + '" aria-label="' + m[1] + ' layout" title="' + m[1] + '" aria-pressed="' + (m[0] === cur) + '"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' + m[2] + '</svg></button>'
  }).join("") + '</div>'
}
document.addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest(".vsw button") : null; if (!b) return;
  var g = document.querySelector(".grid[data-view]"); if (!g) return; var m = b.getAttribute("data-view");
  var items = [].slice.call(g.children).filter(function (n) { return !n.hidden }), first = items.map(function (n) { return n.getBoundingClientRect() });
  try { localStorage.setItem("view", m) } catch (er) { }
  [].forEach.call(b.parentNode.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false") });
  g.setAttribute("data-view", m);
  var calm = PREF.motion === "off" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (!calm && items[0] && items[0].animate) items.forEach(function (n, i) {
    var a = first[i], c = n.getBoundingClientRect(), dx = a.left - c.left, dy = a.top - c.top;
    if (dx || dy) n.animate([{ transform: "translate(" + dx + "px," + dy + "px)", opacity: .35 }, { transform: "translate(0,0)", opacity: 1 }], { duration: 480, delay: Math.min(i, 10) * 30, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" })
  })
});
function setH() { document.documentElement.style.setProperty("--hh", $("header").offsetHeight + "px") }
var PREF = { lang: "en", theme: "light", fs: "100", motion: "on", fx: "on", ordi: "on", cursor: "on" };
try { var sv = JSON.parse(localStorage.getItem("prefs") || "{}"); for (var k in sv) if (k in PREF) PREF[k] = sv[k] } catch (e) { }
function applyPrefs() {
  var r = document.documentElement; if (PREF.theme === "auto") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", PREF.theme); r.style.setProperty("--fs", PREF.fs + "%"); r.setAttribute("data-motion", PREF.motion); r.setAttribute("data-fx", PREF.fx); r.setAttribute("lang", PREF.lang); r.setAttribute("dir", PREF.lang === "ur" ? "rtl" : "ltr");
  document.querySelectorAll("[data-pref]").forEach(function (b) { var k = b.getAttribute("data-pref"); if (b.getAttribute("role") === "switch") b.setAttribute("aria-checked", String(PREF[k] === b.getAttribute("data-on"))); else b.setAttribute("aria-pressed", String(PREF[k] === b.getAttribute("data-val"))) });
  try { localStorage.setItem("prefs", JSON.stringify(PREF)) } catch (e) { } setH(); if (window.ORDI && ORDI.sync) ORDI.sync(); if (window.EXTRAS && EXTRAS.sync) EXTRAS.sync()
}
var mb = $("#mb"), pn = $("#panel");
function menu(open, back) { pn.hidden = !open; mb.setAttribute("aria-expanded", String(open)); if (open) { var a = pn.querySelector("a"); if (a) a.focus() } else if (back) mb.focus() }
mb.addEventListener("click", function () { menu(pn.hidden) });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !pn.hidden) menu(false, true) });
document.addEventListener("click", function (e) {
  var t = e.target; if (!t.closest) return; var b = t.closest("[data-pref]"); if (b) { var k = b.getAttribute("data-pref"); if (b.getAttribute("role") === "switch") { var on = b.getAttribute("data-on"); PREF[k] = PREF[k] === on ? (on === "on" ? "off" : "on") : on } else PREF[k] = b.getAttribute("data-val"); applyPrefs(); if (k === "lang") route() }
  if (!pn.hidden && (t.closest("#nav a") || !t.closest("header"))) menu(false)
});
var q = $("#q"), res = $("#res");
function pageHref(k) { return typeof pg === "function" ? pg(k) : "#" + k }
function idx() {
  var r = [];
  GAMES.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "Game", u: purl("games", g), x: 0 }) });
  ASSETS.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "Asset", u: purl("assets", g), x: 0 }) });
  RESOURCES.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "Resources", u: purl("resources", g), x: 0 }) });
  APPS.forEach(function (g) { r.push({ t: g[0], d: g[1], g: (g[4] || []).join(" "), k: "App", u: purl("apps", g), x: 0 }) });
  VIDS.filter(function (v) { return v[3] && v[3] !== "#" }).forEach(function (g) { r.push({ t: g[0], d: g[1], g: g[2], k: "Video", u: g[3], x: 1 }) });
  POSTS.forEach(function (p) { r.push({ t: p[1], d: p[2], g: p[0], k: "Post", u: postUrl(p), x: 0 }) });
  LINKS.forEach(function (g) { r.push({ t: g[0], d: g[1], g: "", k: "Link", u: g[2], x: 1 }) });
  return r
}
function find() {
  var v = q.value.trim().toLowerCase(); if (!v) { res.hidden = true; res.innerHTML = ""; return }
  var w = v.split(/\s+/), out = [];
  idx().forEach(function (i) { var h = (i.t + " " + i.d + " " + i.g + " " + i.k).toLowerCase(); if (w.every(function (x) { return h.indexOf(x) > -1 })) out.push({ i: i, s: i.t.toLowerCase().indexOf(v) > -1 ? 0 : 1 }) });
  out.sort(function (a, b) { return a.s - b.s });
  res.innerHTML = out.length ? out.slice(0, 8).map(function (o) { var i = o.i; return '<a href="' + esc(i.u) + '"' + (i.x ? ' target="_blank" rel="noopener"' : '') + '><span class="rk">' + i.k + '</span><b>' + esc(i.t) + '</b><small>' + esc(i.d) + '</small></a>' }).join("") : '<p class="none">No projects match “' + esc(q.value.trim()) + '”.</p>';
  res.hidden = false; tr(res)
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