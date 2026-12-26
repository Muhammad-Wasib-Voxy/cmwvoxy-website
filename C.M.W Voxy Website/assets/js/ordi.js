/* Ordi 4.0 - the C.M.W Voxy website companion.
   Silent, rule-based (no AI service, nothing is sent anywhere). Project data comes from ordi-projects.js. */
(function () {
  "use strict";
  var P = window.ORDI_PROJECTS || [];
  var TALK = { first: 2200, min: 7000, max: 12000 };   // ms: first line after load, then a new line every min..max (raise these to make Ordi quieter)
  var W = 58, H = Math.round(W * 72 / 64), M = 10;
  var body = document.body, root = body.getAttribute("data-root") || "";
  var page = body.getAttribute("data-page") || "home", slugNow = body.getAttribute("data-slug") || "";
  function reduce() { return (window.PREF && PREF.motion === "off") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) }
  function rnd(a, b) { return a + Math.random() * (b - a) }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }
  function pick(a) { return a[Math.floor(Math.random() * a.length)] }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v) } catch (e) { return null } }
  var SPA = body.hasAttribute("data-spa");   // single-file preview uses #hash links
  function url(u) {
    if (/^(https?:|mailto:)/.test(u)) return u; if (!SPA) return root + u; var m;
    if ((m = u.match(/^projects\/([a-z]+)\/([^\/]+)\.html$/))) return "#" + m[1] + "--" + m[2];
    if ((m = u.match(/^devlog\/([^\/]+)\.html$/))) return "#post--" + m[1];
    return "#" + u.replace(/\.html$/, "").replace(/^index$/, "home")
  }
  function H2F(h) {
    var m; if ((m = h.match(/^#post--(.+)$/))) return "devlog/" + m[1] + ".html";
    if ((m = h.match(/^#([a-z]+)--(.+)$/))) return "projects/" + m[1] + "/" + m[2] + ".html";
    if ((m = h.match(/^#(.+)$/))) return (m[1] === "home" ? "index" : m[1]) + ".html"; return h
  }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null }
  function headerBottom() { var h = document.querySelector("header"); return h ? h.getBoundingClientRect().bottom : 0 }

  /* ---------- the robot: electric blue body, light blue face, no mouth, no hands ---------- */
  var SVG = '<svg class="ordi-svg" viewBox="0 0 64 72" aria-hidden="true" focusable="false">'
    + '<ellipse cx="32" cy="68" rx="14" ry="3" fill="rgba(10,40,120,.22)"/>'
    + '<path d="M22 52 L26 62 H38 L42 52 Z" fill="#78b0ff" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>'
    + '<line x1="32" y1="14" x2="32" y2="7" stroke="#000" stroke-width="3" stroke-linecap="round"/>'
    + '<circle cx="32" cy="5" r="3.6" fill="#78b0ff" stroke="#000" stroke-width="2.5"/>'
    + '<rect x="8" y="14" width="48" height="40" rx="15" fill="#0070ff" stroke="#000" stroke-width="3"/>'
    + '<circle cx="5" cy="34" r="3.2" fill="#78b0ff" stroke="#000" stroke-width="2.5"/><circle cx="59" cy="34" r="3.2" fill="#78b0ff" stroke="#000" stroke-width="2.5"/>'
    + '<rect x="14" y="21" width="36" height="26" rx="11" fill="#78b0ff" stroke="#000" stroke-width="2.5"/>'
    + '<g class="l-open"><g class="gl"><ellipse class="eye" cx="24" cy="34" rx="3.6" ry="5" fill="#0a2878"/><circle cx="25.2" cy="32" r="1.2" fill="#fff"/></g></g>'
    + '<g class="r-open"><g class="gl"><ellipse class="eye" cx="40" cy="34" rx="3.6" ry="5" fill="#0a2878"/><circle cx="41.2" cy="32" r="1.2" fill="#fff"/></g></g>'
    + '<path class="e-arc l-arc" d="M20.5 36 Q24 29.5 27.5 36" fill="none" stroke="#0a2878" stroke-width="3" stroke-linecap="round"/>'
    + '<path class="e-arc r-arc" d="M36.5 36 Q40 29.5 43.5 36" fill="none" stroke="#0a2878" stroke-width="3" stroke-linecap="round"/>'
    + '<g class="e-wow l-wow"><ellipse cx="24" cy="34" rx="4.4" ry="6.4" fill="#0a2878"/><circle cx="25.4" cy="31.5" r="1.5" fill="#fff"/></g>'
    + '<g class="e-wow r-wow"><ellipse cx="40" cy="34" rx="4.4" ry="6.4" fill="#0a2878"/><circle cx="41.4" cy="31.5" r="1.5" fill="#fff"/></g>'
    + '</svg>';

  var el = document.createElement("div");
  el.id = "ordi"; el.className = "ordi"; el.tabIndex = 0; el.setAttribute("role", "button"); el.setAttribute("aria-haspopup", "dialog");
  el.setAttribute("aria-label", "Ordi, the website guide. Double-click or press Enter to chat. Drag to move me.");
  el.setAttribute("data-mood", "idle");
  el.innerHTML = '<div class="ordi-bubble" role="status" aria-live="polite" hidden></div><div class="ordi-tilt">' + SVG + '</div>';
  document.body.appendChild(el);
  var bubble = el.querySelector(".ordi-bubble"), tiltEl = el.querySelector(".ordi-tilt");

  var chat = document.createElement("section");
  chat.id = "ordi-chat"; chat.className = "ordi-chat"; chat.hidden = true; chat.setAttribute("role", "dialog"); chat.setAttribute("aria-label", "Chat with Ordi");
  chat.innerHTML = '<div class="oc-head"><div><b>Ordi <small>4.0</small></b><span>C.M.W Voxy website guide</span></div><button type="button" class="oc-x" aria-label="Close chat">&times;</button></div>'
    + '<div class="oc-log" tabindex="0" aria-live="polite"></div><div class="oc-quick"></div>'
    + '<form class="oc-form"><input type="text" maxlength="60" placeholder="Ask about a project or page" aria-label="Ask Ordi" autocomplete="off"><button type="submit" class="oc-send">Send</button></form>'
    + '<p class="oc-note">Ordi is a rule-based helper. What you type here is not saved or sent anywhere.</p>';
  document.body.appendChild(chat);
  var log = chat.querySelector(".oc-log"), quick = chat.querySelector(".oc-quick"), form = chat.querySelector(".oc-form"), input = form.querySelector("input");

  /* ---------- state, mood, movement ---------- */
  var x = 0, y = 0, active = true, chatOpen = false, dragging = false, down = false, fieldOn = false, holdUntil = 0, wt, moodT, tiltT, bT;
  function mood(m, ms) { el.setAttribute("data-mood", m); clearTimeout(moodT); if (ms) moodT = setTimeout(function () { el.setAttribute("data-mood", "idle") }, ms) }
  function bounds() { var hh = headerBottom(); return { x0: M, x1: Math.max(M, innerWidth - W - M), y0: hh + M, y1: Math.max(hh + M, innerHeight - H - M) } }
  function place(nx, ny, ms) {
    var b = bounds(); nx = clamp(nx, b.x0, b.x1); ny = clamp(ny, b.y0, b.y1);
    ms = reduce() ? 0 : (ms || 0);
    el.style.transitionDuration = ms + "ms";
    el.style.transform = "translate3d(" + nx + "px," + ny + "px,0)";
    if (ms) { tiltEl.style.transform = "rotate(" + clamp((nx - x) / 28, -9, 9) + "deg)"; clearTimeout(tiltT); tiltT = setTimeout(function () { tiltEl.style.transform = "" }, ms * .85) }
    x = nx; y = ny
  }
  function hold(ms) { holdUntil = Date.now() + ms }
  function canWander() { return active && !chatOpen && !dragging && !document.hidden && !reduce() && !fieldOn && bubble.hidden && Date.now() > holdUntil }
  function schedule(ms) { clearTimeout(wt); wt = setTimeout(wander, ms) }
  function wander() {
    if (!canWander()) { schedule(2500); return }
    var b = bounds(), nx, ny, n = 0;
    do { nx = rnd(b.x0, b.x1); ny = rnd(b.y0, b.y1); n++ } while (Math.hypot(nx - x, ny - y) < 150 && n < 8);
    var ms = clamp(Math.hypot(nx - x, ny - y) * 7, 1800, 4800);
    if (Math.random() < .4) mood("happy", ms);
    place(nx, ny, ms);
    schedule(ms + rnd(2500, 6500) + (Math.random() < .3 ? rnd(4000, 8000) : 0))
  }
  function nearTo(t) {
    var r = t.getBoundingClientRect(), nx, ny;
    if (r.left - W - 12 >= M) { nx = r.left - W - 12; ny = r.top + r.height / 2 - H / 2 }
    else if (r.right + 12 + W <= innerWidth - M) { nx = r.right + 12; ny = r.top + r.height / 2 - H / 2 }
    else { nx = r.left + r.width / 2 - W / 2; ny = r.bottom + 12 > innerHeight - H - M ? r.top - H - 12 : r.bottom + 12 }
    place(nx, ny, 1400)
  }

  /* ---------- speech bubble (hover hints, project intros) ---------- */
  var lastSay = 0, lastText = "", keyAt = {};
  function hideBubble() { clearTimeout(bT); bubble.hidden = true }
  function showBubble(t, ms) {
    clearTimeout(bT); bubble.textContent = t; bubble.style.transform = ""; bubble.hidden = false;
    var below = y < headerBottom() + 80, right = x + W / 2 > innerWidth / 2;
    bubble.className = "ordi-bubble " + (below ? "below " : "above ") + (right ? "right" : "left");
    var bw = bubble.offsetWidth, bl = right ? x + W - bw : x, dx = 0;
    if (bl < 8) dx = 8 - bl; else if (bl + bw > innerWidth - 8) dx = innerWidth - 8 - (bl + bw);
    if (dx) bubble.style.transform = "translateX(" + dx + "px)";
    bT = setTimeout(hideBubble, ms || clamp(t.length * 60, 3200, 7500))
  }
  function say(t, o) {
    o = o || {}; var n = Date.now();
    if (!active || chatOpen || dragging) return false;
    if (!o.force) {
      if (n - lastSay < 4500 || t === lastText) return false;
      if (o.key && keyAt[o.key] && n - keyAt[o.key] < 30000) return false
    }
    lastSay = n; lastText = t; if (o.key) keyAt[o.key] = n;
    mood("happy", 1800); showBubble(t, o.ms); return true
  }

  /* ---------- hover reactions: messages match the element being pointed at ---------- */
  var NAV = [
    [/about\.html/, ["Wanna know who's behind C.M.W Voxy? Meet Wasib!", "Curious about the human behind the robot? That's Wasib!"]],
    [/games\.html/, ["Looking for something fun? Explore our games!", "Game time? Pick one and play!"]],
    [/assets\.html/, ["Need some game-development assets? Check these out!", "Models and graphics, ready for your project."]],
    [/tutorial/i, ["Want to learn something new? Explore our tutorials!", "Time to learn something new!"]],
    [/apps\.html/, ["Looking for useful tools? Discover our applications!", "Small apps, big usefulness."]],
    [/videos\.html/, ["Want to watch some gaming content? Visit our videos!", "Popcorn ready? Our videos are here."]],
    [/contact\.html/, ["Have something to discuss? Get in touch!", "Got a project idea? Wasib wants to hear it."]],
    [/presskit\.html/, ["Interested in featuring C.M.W Voxy? Check out the press kit!", "Writing about us? Everything you need is in here."]],
    [/resources\.html/, ["Looking for codes and dev resources? Grab them here!", "Free-to-grab goodies for developers."]],
    [/posts\.html|devlog\//, ["Want the behind-the-scenes? Read the devlogs!", "Fresh news from behind the scenes."]],
    [/links\.html/, ["Want to join the squad? Find us everywhere here!", "Discord, WhatsApp and more. Come say hi!"]],
    [/privacy\.html/, ["How the site handles your data. Short version: very little."]],
    [/terms\.html/, ["The simple rules for using the site and its projects."]],
    [/(^|\/)index\.html$|^\.?\/?$/, ["Back to the start!", "Home sweet home."]]
  ];
  var SECT = {
    "Featured game": "Our pick of the bunch. Give it a spin!", "Latest devlog": "Fresh news from behind the scenes.", "Skills": "Here's what Wasib is good at.",
    "Journey": "How C.M.W Voxy got started.", "What I can do": "Need something built? Here's the menu.", "Play here": "Press start. No download needed!",
    "Get it on itch.io": "Grab it from the official page.", "Brand colours": "Colour codes for your article or video.", "Screenshots": "A peek before you play.",
    "Controls": "Check the controls first, you'll thank me.", "How to play": "A quick read makes you a faster player.", "Licence": "Check the licence before using files in a commercial project.",
    "Explore the site": "So many places to look around!", "The Code": "Wasib's rules. Sigma, but make it polite.", "Welcome": "A quick hello from the studio.",
    "Featured assets": "Models and graphics, ready to download.", "Featured apps": "Small tools, big help.", "Details": "The facts about this project.", "About": "The story, in Wasib's words.",
    "Short bio": "The short version, perfect for articles.", "Quick facts": "Numbers and names for quick copy-paste.", "Logo": "The official badge. Download it below.", "Features": "What's inside this project."
  };
  var LOGO_HEAD = ["That's Wasib's logo: C, M, W and VOXY packed into one electric-blue badge. Click it to go home.", "This is the C.M.W Voxy logo. Blue, bold and outlined, just like the whole site.", "The logo! Every letter fits together like a puzzle."];
  var LOGO_HERO = ["Big logo energy! This badge is the whole studio in one picture. Try clicking it.", "The logo, but bigger. Click it. I dare you."];
  var SOCIAL = [[/itch\.io/, "That's itch.io, where Wasib's games live."], [/youtube\.com|youtu\.be/, "YouTube: videos and streams from C.M.W Voxy."], [/discord/, "Discord: join the squad and chat with the community."],
    [/wa\.me|whatsapp/, "The WhatsApp channel, for updates and release news."], [/github/, "GitHub: code and open projects."], [/twitch/, "Twitch: live streams."], [/twitter\.com|x\.com/, "X, formerly Twitter: quick updates."],
    [/instagram/, "Instagram: pictures and snippets."], [/tiktok/, "TikTok: short clips."], [/facebook/, "Facebook: the community page."], [/reddit/, "Reddit: community talk."], [/gamedevmarket/, "GameDev Market, a marketplace for game assets."]];
  function txt(n, max) { var t = (n.textContent || "").replace(/\s+/g, " ").trim(); max = max || 38; return t.length > max ? t.slice(0, max - 1) + "\u2026" : t }
  function hostOf(h) { try { return new URL(h, location.href).hostname.replace(/^www\./, "") } catch (e) { return "" } }
  function idOf(a) { var h = a.getAttribute("href") || "", i = h.indexOf("--"); return i > 0 ? h.slice(i + 2) : h.split("/").pop().replace(/\.html.*$/, "") }
  function lower(n) { return txt(n).toLowerCase() }
  function classify(t) {
    var c, h, x, k;
    if (!t || !t.closest || t.closest("#ordi,#ordi-chat")) return null;
    if ((c = t.closest(".logo,.mark,.emblem,.logobox,img[alt*='logo' i]"))) {
      if (c.closest(".hero") || c.classList.contains("emblem")) return { key: "logo-hero", msg: pick(LOGO_HERO) };
      if (c.closest("footer")) return { key: "logo-foot", msg: "The same logo, down at the bottom. C.M.W VOXY, signing off." };
      if (c.closest(".logobox")) return { key: "logo-kit", msg: "The official logo. The button below downloads it as a PNG." };
      return { key: "logo", msg: pick(LOGO_HEAD) }
    }
    if ((c = t.closest(".item"))) { var id = idOf(c), p = byId(id); return { key: "p:" + id, msg: p ? p.intro : "Click to see what this one is about!" } }
    if (t.closest(".feature")) return { key: "feature", msg: "The featured game. Click to open its page." };
    if ((c = t.closest(".stat"))) { x = c.querySelector("b"); k = c.querySelector("span"); return { key: "stat:" + txt(k), msg: "That's the " + lower(k) + " counter: " + txt(x) + " so far." } }
    if ((c = t.closest(".rule"))) { x = c.querySelector("h3"); return { key: "rule:" + txt(x), msg: "Rule " + txt(c.querySelector("b")) + ": " + txt(x) + ". Words to build by." } }
    if (t.closest(".now")) return { key: "now", msg: "That's what Wasib is working on right now." };
    if (t.closest(".quote,.fquote")) return { key: "quote", msg: "One of Wasib's rules. It changes every few seconds." };
    if (t.closest(".typed")) return { key: "typed", msg: "Wasib's mantra, typed live." };
    if (t.closest(".marquee")) return { key: "marquee", msg: "Wasib's skills, scrolling by. Hover to pause them." };
    if ((c = t.closest(".bar"))) { var sp = c.querySelectorAll(".bl span"); return { key: "bar:" + txt(sp[0]), msg: "Wasib rates himself at " + txt(sp[1]) + " in " + txt(sp[0]) + "." } }
    if ((c = t.closest(".timeline li"))) return { key: "tl:" + txt(c.querySelector("time")), msg: "In " + txt(c.querySelector("time")) + ": " + txt(c.querySelector("h3")) + "." };
    if ((c = t.closest(".fact"))) { x = c.querySelector("dt"); return { key: "fact:" + txt(x), msg: "The project's " + lower(x) + ": " + txt(c.querySelector("dd"), 50) + "." } }
    if ((c = t.closest(".swatch"))) return { key: "sw:" + txt(c, 20), msg: "A brand colour: " + txt(c, 30) + ". Copy it for your article or video." };
    if ((c = t.closest(".badge"))) return { key: "badge", msg: "A status badge: " + txt(c) + "." };
    if ((c = t.closest(".tags li,.chips li"))) return { key: "tag:" + lower(c), msg: "A tag: " + txt(c) + ". Tags group similar projects." };
    if (t.closest(".pcover,.thumb")) return { key: "cover", msg: "The cover of this project." };
    if (t.closest(".gallery")) return { key: "shot", msg: "A screenshot. Click to see it bigger." };
    if (t.closest(".playbtn")) return { key: "play", msg: "Press start. The game loads right here!" };
    if (t.closest(".playbox")) return { key: "playbox", msg: "The game plays right inside this box." };
    if (t.closest(".vbtn")) return { key: "vid", msg: "Press play. No need to leave the site." };
    if (t.closest(".itchw")) return { key: "itchw", msg: "The itch.io box: get the project right here." };
    if (t.closest(".crumbs")) return { key: "crumbs", msg: "A breadcrumb trail. Tap a step to go back." };
    if ((c = t.closest(".res a"))) { x = c.querySelector("b"); return { key: "res", msg: "That result opens " + txt(x || c) + "." } }
    if (t.closest("#mb")) return { key: "menu", msg: "The Menu holds every page, language, theme, text size and me." };
    if (t.closest("#q")) return { key: "search", msg: "The search box. Click it and type a project or tag." };
    if (t.closest('[data-pref="lang"]')) return { key: "lang", msg: "Want the site in Urdu? Tap the button!" };
    if ((c = t.closest('[data-pref="theme"]'))) { k = c.getAttribute("data-val"); return { key: "theme:" + k, msg: k === "sigma" ? "Sigma Mode: neon on black. Very on-brand." : k === "dark" ? "Dark mode. Easy on the eyes." : "Light mode. Bright and clean." } }
    if (t.closest('[data-pref="cursor"]')) return { key: "cursor", msg: "The custom cursor: a blue dot with a trailing ring. Switch it off if you prefer yours." };
    if (t.closest("#achbtn")) return { key: "ach", msg: "Your achievements. Poke around the site to unlock them all." };
    if (t.closest("#installbtn")) return { key: "inst", msg: "Install the site as an app. It even works offline." };
    if (t.closest(".ach-modal")) return { key: "achm", msg: "Your achievement list. Locked ones are waiting for you." };
    if (t.closest(".toast")) return { key: "toast", msg: "A little notification." };
    if ((c = t.closest(".share"))) { x = t.closest("[data-share]"); k = x ? x.getAttribute("data-share") : ""; return { key: "share:" + k, msg: { copy: "Copies this page's link to your clipboard.", native: "Opens your phone's share menu.", whatsapp: "Send this page to a friend on WhatsApp.", x: "Post this page on X.", mail: "Email this page to someone." }[k] || "Share this page with a friend." } }
    if (t.closest("#dodge,.game404")) return { key: "dodge", msg: "A tiny game. Dodge the cubes with arrow keys or drag. Tap to start." };
    if (t.closest(".totop")) return { key: "totop", msg: "Back to the top, in one click." };
    if (t.closest('[data-pref="fs"]')) return { key: "fs", msg: "Text size. Make it comfy for your eyes." };
    if (t.closest('[data-pref="motion"]')) return { key: "motion", msg: "Reduce motion calms the animations, and me." };
    if (t.closest('[data-pref="ordi"]')) return { key: "ordisw", msg: "That's my off switch. Please don't. I'll be lonely." };
    if (t.closest(".vsw")) return { key: "vsw", msg: "Change how projects are shown: grid, list, big cards or posters." };
    if (t.closest(".fchip")) return { key: "chip", msg: "Tags narrow the list. Give one a click!" };
    if (t.closest("#sortsel")) return { key: "sort", msg: "Reorder the list however you like." };
    if (t.closest('#cf button[type="submit"]')) return { key: "send", msg: "Ready? One click sends it!" };
    if (t.closest(".form")) return { key: "form", msg: "The contact form. Tell Wasib what you need." };
    if (t.closest(".post") && !t.closest("a[href]")) return { key: "post", msg: "A devlog post. Click the title to read it." };
    if (t.closest(".g404")) return { key: "g404", msg: "A tiny game for lost visitors. Dodge the cubes with the arrow keys, or drag." };
    if (t.closest(".cta")) return { key: "cta", msg: "Want to join the squad? The button leads to the community." };
    if (t.closest(".copy")) return { key: "copy", msg: "The copyright line. Built on discipline." };
    if ((c = t.closest("a[href]"))) {
      var href = c.getAttribute("href") || "", f = H2F(href);
      if (c.hasAttribute("download")) return { key: "dl", msg: "Logo download! Handy for articles and videos." };
      if (/^mailto:/.test(href)) return { key: "mail", msg: "Email Wasib directly. He reads his inbox." };
      for (var i = 0; i < NAV.length; i++) if (NAV[i][0].test(f)) return { key: "n:" + i, msg: pick(NAV[i][1]) };
      for (var j = 0; j < SOCIAL.length; j++) if (SOCIAL[j][0].test(href)) return { key: "s:" + j, msg: SOCIAL[j][1] + (c.target === "_blank" ? " It opens in a new tab." : "") };
      if (c.target === "_blank" && /download|play on|view on|follow on|get it/i.test(c.textContent)) return { key: "ext", msg: "That opens itch.io in a new tab." };
      if (/^https?:/.test(href)) return { key: "x:" + hostOf(href), msg: "An outside link to " + hostOf(href) + ". It opens in a new tab." };
      return { key: "a:" + txt(c, 20), msg: "A link: " + txt(c) + "." }
    }
    if ((c = t.closest("h1,h2,h3,h4"))) {
      x = c.getAttribute("data-orig") || txt(c, 40); if (SECT[x]) return { key: "h:" + x, msg: SECT[x] };
      return { key: "h:" + x, msg: c.tagName === "H1" ? "The page title: " + x + "." : "This section is called " + x + "." }
    }
    if ((c = t.closest("button"))) return { key: "b:" + txt(c, 20), msg: "A button: " + txt(c) + "." };
    if ((c = t.closest("input,select,textarea"))) return { key: "f:" + (c.id || c.name), msg: "A field for " + (c.getAttribute("aria-label") || c.name || "typing") + "." };
    if ((c = t.closest("img")) && c.alt) return { key: "img:" + c.alt, msg: "A picture: " + txt({ textContent: c.alt }) + "." };
    return null
  }
  var hoverEl = null, hoverT;
  document.addEventListener("mouseover", function (e) {
    var t = e.target; if (!t.closest || t.closest("#ordi,#ordi-chat") || t === hoverEl) return;
    hoverEl = t; clearTimeout(hoverT);
    hoverT = setTimeout(function () { var c = classify(t); if (c) say(c.msg, { key: c.key }) }, 380)
  });
  document.addEventListener("mouseout", function () { clearTimeout(hoverT); hoverEl = null });

  /* ---------- guidance for fields: Ordi moves nearby, but never reads or repeats what is typed ---------- */
  function fieldMsg(t) {
    if (t.id === "q") return pick(["Type a name or a tag, like racing or 3D.", "Search by project name or keyword. Try 'racing'."]);
    if (t.closest && t.closest("#cf")) {
      var n = t.name;
      if (n === "name") return "Tell Wasib who you are so he knows who to answer!";
      if (n === "email") return "Use an email you check. That's where the reply goes.";
      if (n === "topic") return "Pick what fits best: games, graphics, assets or apps.";
      if (n === "message") return "Describe your idea: size, style and any deadline helps.";
    }
    if (t.id === "sortsel") return "Reorder the list however you like.";
    return null
  }
  document.addEventListener("focusin", function (e) {
    var t = e.target; if (!t.closest || t.closest("#ordi,#ordi-chat")) return;
    var m = fieldMsg(t); if (!m) return;
    fieldOn = true; clearTimeout(wt);
    if (active && !chatOpen && !reduce()) nearTo(t);
    say(m, { force: true })
  });
  document.addEventListener("focusout", function (e) {
    var t = e.target; if (!t.closest || t.closest("#ordi,#ordi-chat")) return;
    if (fieldOn) { fieldOn = false; schedule(5000) }
  });

  /* ---------- things Ordi says on his own, and when tapped (never the same line twice in a row) ---------- */
  var bag = {}, lastTouch = 0, idleT, tapT;
  function nextFrom(name, arr) {
    var b = bag[name];
    if (!b || !b.length) { b = arr.slice().sort(function () { return Math.random() - .5 }); if (b[b.length - 1] === lastText) b.reverse(); bag[name] = b }
    return b.pop()
  }
  var TAP = ["Hey, that tickles!", "Boop!", "Yes? I'm listening. Silently.", "I'd wave, but I have no hands.", "Careful, I'm fragile. And very blue.", "Beep boop. That's all I can say. Literally.",
    "Need help? Double-click me.", "Stop poking, start exploring!", "I was busy exploring. Okay, not really.", "Ooh, a visitor who pokes. I like you."];
  var IDLE_PAGE = {
    home: ["Scroll down to the latest devlog.", "The featured game is a good place to start."],
    games: ["Use the tag buttons to filter, or Sort to reorder.", "So many games, so little time."],
    assets: ["Each asset page links to its licence info."], resources: ["Each resource page links to its licence info."],
    apps: ["Voxy One makes colour palettes for pixel art."], posts: ["Click a post to read the full devlog."],
    contact: ["A clear message gets a faster answer.", "Games, graphics, assets or apps: pick what fits."], presskit: ["The logo and brand colours are right here."],
    links: ["The community lives on Discord and the WhatsApp channel."], about: ["Wasib's skills and journey are right below."]
  };
  function idleLines() {
    var pp = page === "project" ? byId(slugNow) : null;
    return (IDLE_PAGE[page] || []).concat(pp ? ["Scroll down for the details on " + pp.name + ".", pp.intro] : [], [
      "Psst! The search bar finds projects by name or tag.", "You can drag me anywhere. I won't complain.", "Lost? Double-click me and I'll point the way.",
      "The Menu button has dark mode, text size and Urdu.", "Fun fact: Vocal Drive is steered by your voice. Warm up!", "Follow C.M.W Voxy on itch.io to catch new releases.",
      "I have no mouth, but plenty of opinions.", "Beep boop. Everything okay down there?", "Tap me once for a reaction, twice for a chat.",
      "Independent by choice. That's the whole brand.", "Pro tip: hover over things. I have opinions about everything.", "I recognise every link on this site. Try me!", "The logo up there? Hover it. I dare you.",
      "Discipline over motivation. Wasib's rule, not mine.", "Scroll slowly. The good stuff reveals itself.", "Wasib builds. I just float around looking cute.", "Try Sigma Mode in the Menu. Neon on black.", "Collect all the achievements in the Menu. There are 14.", "You can install this site as an app. Look in the Menu.", "Hover a heading and watch it decode itself."])
  }
  function idleSchedule(ms) { clearTimeout(idleT); idleT = setTimeout(idleTalk, ms || rnd(TALK.min, TALK.max)) }
  function idleTalk() {
    idleSchedule();
    if (!active || chatOpen || dragging || fieldOn || document.hidden || !bubble.hidden || Date.now() - lastTouch < 6000) return;
    say(nextFrom("idle", idleLines()), { ms: 5200 })
  }
  function tapReact() {
    if (!lastTap || chatOpen || !active) return; lastTap = 0; hold(5000); document.dispatchEvent(new CustomEvent("ordi:tap"));
    el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop"); setTimeout(function () { el.classList.remove("hop") }, 700);
    var r = Math.random();
    if (r < .22) { mood("wink", 1500); return }
    var c = +ss("ordiTap") || 0; ss("ordiTap", c + 1);
    say(c === 0 ? "Double-click (or double-tap) me to chat!" : nextFrom("tap", TAP), { force: true, ms: 3800 });
    mood(r < .45 ? "wow" : "happy", 1600)
  }

  /* ---------- dragging, tapping ---------- */
  var sx, sy, ox, oy, lastTap = 0;
  el.addEventListener("pointerdown", function (e) {
    if (e.button > 0) return; lastTouch = Date.now(); down = true; dragging = false; sx = e.clientX; sy = e.clientY; ox = x; oy = y;
    try { el.setPointerCapture(e.pointerId) } catch (er) { }
  });
  el.addEventListener("pointermove", function (e) {
    if (!down) return; var dx = e.clientX - sx, dy = e.clientY - sy;
    if (!dragging && Math.hypot(dx, dy) > 6) { dragging = true; el.classList.add("drag"); hideBubble(); mood("wow"); clearTimeout(wt) }
    if (dragging) place(ox + dx, oy + dy, 0)
  });
  function endPointer() {
    if (!down) return; down = false;
    if (dragging) { dragging = false; el.classList.remove("drag"); mood("happy", 1400); hold(6000); schedule(6500); return }
    var n = Date.now(); lastTouch = n; clearTimeout(tapT);
    if (n - lastTap < 380) { lastTap = 0; openChat() }
    else { lastTap = n; tapT = setTimeout(tapReact, 390) }
  }
  el.addEventListener("pointerup", endPointer);
  el.addEventListener("pointercancel", function () { down = false; dragging = false; el.classList.remove("drag") });
  el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openChat() } });
  document.addEventListener("pointermove", function (e) {
    if (!active || reduce() || dragging || el.__p) return;
    el.__p = requestAnimationFrame(function () {
      el.__p = 0; var dx = e.clientX - (x + W / 2), dy = e.clientY - (y + H / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260) * 2.2;
      el.style.setProperty("--ex", (dx / d * k).toFixed(2) + "px"); el.style.setProperty("--ey", (dy / d * k).toFixed(2) + "px")
    })
  }, { passive: true });
  (function blink() { if (active && !reduce()) { el.classList.add("blink"); setTimeout(function () { el.classList.remove("blink") }, 140) } setTimeout(blink, rnd(2500, 6000)) })();

  /* ---------- chat ---------- */
  function msg(who, text, links) {
    var d = document.createElement("div"), p = document.createElement("p"); d.className = "m " + who; p.textContent = text; d.appendChild(p);
    if (links && links.length) {
      var u = document.createElement("div"); u.className = "oc-links";
      links.forEach(function (l) { var a = document.createElement("a"); a.href = url(l[1]); a.textContent = l[0]; if (/^https?:/.test(l[1])) { a.target = "_blank"; a.rel = "noopener" } u.appendChild(a) });
      d.appendChild(u)
    }
    log.appendChild(d); log.scrollTop = log.scrollHeight
  }
  function ordi(text, links) { mood("happy", 1200); setTimeout(function () { msg("o", text, links) }, 220) }
  function plink(p) { return [p.name + (p.status !== "Released" ? " (" + p.status.toLowerCase() + ")" : ""), p.url] }
  function storeLink(p) {
    var L = { Game: window.GAMES, Asset: window.ASSETS, App: window.APPS, Resource: window.RESOURCES }[p.category] || [];
    for (var i = 0; i < L.length; i++) if (L[i][0] === p.name) return L[i][3]; return null
  }
  function list(cats, label) {
    var r = P.filter(function (p) { return cats.indexOf(p.category) > -1 });
    ordi("Here are the " + label + " on the site (" + r.length + "):", r.map(plink))
  }
  function describe(p) {
    var s = p.intro + " " + p.name + " is " + (/^[aeiou]/i.test(p.category) ? "an " : "a ") + p.category.toLowerCase() + ", status: " + p.status.toLowerCase() + (p.engine ? ", made with " + p.engine : "") + ". " + p.description;
    var l = [["Open " + p.name, p.url]], st = storeLink(p); if (st) l.push(["On itch.io", st]); return [s, l]
  }
  var PAGEINFO = {
    home: "This is the home page: a featured game, assets, apps and the latest devlog. The Menu button opens every page.",
    games: "All released games live here. Use the tag buttons to filter and Sort to reorder.", assets: "3D models and 2D graphics you can download. Filter by tag or open one for details.",
    resources: "Codes and dev resources. Each page tells you where to get it and to check the licence.", apps: "Tools and apps Wasib has built.", posts: "Devlogs and notes. Click a post to read it in full.",
    post: "This is a devlog post. The button below it links to the WhatsApp channel for release news.", videos: "Videos and streams from the YouTube channel.", about: "Who Wasib is, his skills and the C.M.W Voxy journey.",
    contact: "Tell Wasib what you need with the form, or email him directly.", links: "Every place to find and follow C.M.W Voxy, including the community.", presskit: "Bio, quick facts, logo and brand colours for writers and video makers.",
    privacy: "How the site handles your data. Short version: very little.", terms: "The simple rules for using the site and its projects.", notfound: "That page isn't here. Try the home page or the search bar."
  };
  function pageInfo() {
    var p = page === "project" ? byId(slugNow) : null;
    if (p) { var d = describe(p); ordi(d[0], d[1]) } else ordi(PAGEINFO[page] || PAGEINFO.home)
  }
  function surprise() {
    var r = P.filter(function (p) { return p.id !== slugNow }), p = pick(r), d = describe(p); ordi("Feeling lucky? " + d[0], d[1])
  }
  function contact() { ordi("Got a project in mind? The Work with me page has a short form, or you can email Wasib directly.", [["Work with me", "contact.html"], ["Email Wasib", "mailto:" + (window.MAIL || "")]]) }
  function help() {
    ordi("Quick tips: the search bar finds projects by name or tag. The Menu button opens all pages, English/Urdu, light/dark and text size. You can drag me anywhere, and hide me with the Show Ordi switch in the menu.")
  }
  var QUICK = [["What's on this page?", pageInfo], ["Games", function () { list(["Game"], "games") }], ["Assets & resources", function () { list(["Asset", "Resource"], "assets and resources") }], ["Apps", function () { list(["App"], "apps") }], ["Surprise me", surprise], ["Contact Wasib", contact], ["Help", help]];
  QUICK.forEach(function (q) { var b = document.createElement("button"); b.type = "button"; b.textContent = q[0]; b.addEventListener("click", function () { msg("u", q[0]); q[1]() }); quick.appendChild(b) });
  var STOP = /^(the|and|for|with|you|your|any|are|show|about|have|has|can|what|which|find|some|that|this|please|want|need|looking|look|there|where|how|get)$/;
  function answer(q) {
    var t = q.toLowerCase();
    if (/^(hi|hello|hey|salam|assalam)/.test(t)) return ordi(pick(["Hey there! What would you like to explore?", "Hello! I can't talk, but I can type. What are you after?"]));
    if (/contact|hire|email|commission|work with|business/.test(t)) return contact();
    if (/logo|badge/.test(t)) return ordi("That's the C.M.W Voxy badge: C, M, W and VOXY in electric blue with a thick black outline, like the whole site. You can download it from the press kit.", [["Press kit", "presskit.html"]]);
    if (/sigma|motto|quote|code|rules/.test(t)) return ordi("Wasib's code: build alone first, discipline over mood, ship it, stay quiet and stay sharp. The Code section on the home page has the details.", [["Home", "index.html"]]);
    if (/press|journalist|brand|logo/.test(t)) return ordi("Writing or making a video about C.M.W Voxy? The press kit has the bio, logo and colours.", [["Press kit", "presskit.html"]]);
    if (/help|how do|how to use|tips/.test(t)) return help();
    if (/who|wasib|owner|ceo|about us/.test(t)) return ordi("C.M.W Voxy is the independent studio of Muhammad Wasib: game developer, asset creator and graphic designer. Independent by choice, unstoppable by habit.", [["About", "about.html"]]);
    if (/surprise|random|anything/.test(t)) return surprise();
    if (/discord|whatsapp|community|youtube|twitch|github|social|follow/.test(t)) return ordi("Find the community and all social links on the Squad Up page.", [["Squad Up", "links.html"]]);
    if (/free|price|cost|paid|pay/.test(t)) return ordi("Prices are set on each itch.io page. Open a project to see its details, then press its itch.io button.");
    var cat = null; if (/\bgames?\b|play/.test(t)) cat = "Game"; else if (/\bassets?\b/.test(t)) cat = "Asset"; else if (/\bapps?\b|\btools?\b/.test(t)) cat = "App"; else if (/resource/.test(t)) cat = "Resource";
    var w = t.replace(/[^a-z0-9% ]/g, " ").split(/\s+/).filter(function (s) { return s.length > 1 && !STOP.test(s) && !/^(games?|assets?|apps?|tools?|resources?)$/.test(s) });
    var r = P.map(function (p) {
      var hay = (p.name + " " + p.category + " " + p.description + " " + p.engine + " " + p.status + " " + (p.tags || []).join(" ")).toLowerCase(), s = 0;
      w.forEach(function (k) { if (hay.indexOf(k) > -1) s++ });
      if (cat && p.category === cat) s += w.length ? .5 : 1; return { p: p, s: s }
    }).filter(function (o) { return o.s > 0 }).sort(function (a, b) { return b.s - a.s }).slice(0, 4);
    if (r.length) ordi("Here's what I found:", r.map(function (o) { return plink(o.p) }));
    else ordi("Hmm, nothing matched. Try a project name, or tags like racing, 3D, horror or pixel.")
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault(); var v = input.value.trim(); if (!v) return; input.value = ""; msg("u", v); answer(v)
  });
  function layoutChat() {
    var hh = headerBottom(), top0 = hh + H + 18, maxH = Math.max(220, Math.min(544, innerHeight - top0 - 12));
    chat.style.maxHeight = maxH + "px"; var h = chat.offsetHeight, top = top0 + Math.max(0, (innerHeight - top0 - 12 - h) / 2) * .6;
    chat.style.top = top + "px";
    place(innerWidth / 2 - W / 2, top - H - 6, 1800)
  }
  function openChat() {
    if (chatOpen || !active) return; document.dispatchEvent(new CustomEvent("ordi:chat")); chatOpen = true; hideBubble(); clearTimeout(wt); chat.hidden = false; el.setAttribute("aria-expanded", "true");
    if (!log.children.length) ordi("Hi, I'm Ordi, the C.M.W Voxy guide. I can't speak, but I type fast. What would you like to explore?");
    layoutChat(); mood("happy", 1500);
    if (window.matchMedia && matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true })
  }
  function closeChat(quiet) {
    if (!chatOpen) return; chatOpen = false; chat.hidden = true; el.removeAttribute("aria-expanded"); mood("idle");
    if (!quiet) { try { el.focus({ preventScroll: true }) } catch (e) { } } hold(3000); schedule(3500)
  }
  chat.querySelector(".oc-x").addEventListener("click", function () { closeChat() });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && chatOpen) closeChat() });
  document.addEventListener("pointerdown", function (e) { if (chatOpen && !chat.contains(e.target) && !el.contains(e.target)) closeChat(true) });

  /* ---------- start, resize, on/off ---------- */
  window.addEventListener("resize", function () { if (chatOpen) layoutChat(); else place(x, y, 0) });
  function start() {
    var b = bounds(), sp = ss("ordiPos"), q = null; try { q = sp && JSON.parse(sp) } catch (er) { }
    if (q && q.length === 2) place(q[0], q[1], 0); else place(b.x1, b.y1 - 24, 0);
    addEventListener("pagehide", function () { ss("ordiPos", JSON.stringify([x, y])) });
    schedule(4500); idleSchedule(TALK.first + 6500);
    setTimeout(function () {
      if (!active) return;
      var p = page === "project" ? byId(slugNow) : null;
      if (p && !ss("ordiP_" + p.id)) { ss("ordiP_" + p.id, "1"); ss("ordiHi", "1"); say(p.intro, { force: true, ms: 7000 }) }
      else if (!ss("ordiHi")) { ss("ordiHi", "1"); say("Hi, I'm Ordi! I know every corner of this site. Hover anything and I'll tell you what it is.", { force: true, ms: 7000 }) }
      else say(nextFrom("idle", idleLines()), { force: true, ms: 5000 })
    }, TALK.first)
  }
  function sync() {
    var on = !window.PREF || PREF.ordi !== "off"; if (on === active) return;
    active = on; el.hidden = !on;
    if (!on) { closeChat(true); hideBubble(); clearTimeout(wt); clearTimeout(idleT) } else { var b = bounds(); place(b.x1, b.y1 - 24, 0); schedule(3000); idleSchedule(12000) }
  }
  active = !window.PREF || PREF.ordi !== "off"; el.hidden = !active;
  start();
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest || t.closest("#ordi,#ordi-chat")) return;
    var r = document.documentElement, x;
    if (t.closest('[data-pref="theme"]')) setTimeout(function () { var th = r.getAttribute("data-theme"); say(th === "sigma" ? "Sigma Mode engaged. No turning back." : th === "dark" ? "Lights out. Very sigma." : "Let there be light!", { force: true }) }, 60);
    else if (t.closest('[data-pref="lang"]')) setTimeout(function () { say(r.lang === "ur" ? "Urdu mode on. I still only type English, sorry." : "Back to English!", { force: true }) }, 60);
    else if (t.closest('[data-pref="motion"]')) setTimeout(function () { say(window.PREF && PREF.motion === "off" ? "Calm mode on. I'll stop wandering." : "Motion is back. Wheee!", { force: true }) }, 60);
    else if (t.closest('[data-pref="fs"]')) say("Text size changed. Comfy?", { force: true });
    else if (t.closest(".emblem")) { say("Boom! Confetti courtesy of the logo.", { force: true }); mood("wow", 1400) }
    else if (t.closest(".fchip")) say("Filtered!", { key: "fc" })
    else if ((x = t.closest(".vsw button"))) say({ grid: "Grid view: the classic.", list: "List view: easy to scan.", big: "Big cards: showing off the covers.", poster: "Poster view: very cinematic." }[x.getAttribute("data-view")], { force: true })
  });
  var secIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return; secIO.unobserve(en.target);
      var m = SECT[(en.target.textContent || "").trim()]; if (m && Math.random() < .5 && bubble.hidden && !chatOpen) say(m, { key: "sec:" + m, ms: 4200 })
    })
  }, { threshold: .9 }) : null;
  function scanSections() { if (!secIO) return; Array.prototype.forEach.call(document.querySelectorAll("#app h2"), function (h) { if (!h.__o) { h.__o = 1; secIO.observe(h) } }) }
  var appEl = document.getElementById("app"); if (appEl && window.MutationObserver) new MutationObserver(function () { setTimeout(scanSections, 120) }).observe(appEl, { childList: true });
  scanSections();
  window.addEventListener("hashchange", function () {
    page = body.getAttribute("data-page") || "home"; slugNow = body.getAttribute("data-slug") || "";
    setTimeout(function () { var p = page === "project" ? byId(slugNow) : null; if (p && !ss("ordiP_" + p.id)) { ss("ordiP_" + p.id, "1"); say(p.intro, { force: true, ms: 7000 }) } }, 1200)
  });
  window.ORDI = { recognize: classify, version: "4.0", sync: sync, say: function (t) { return say(t, { force: true }) } };
})();
