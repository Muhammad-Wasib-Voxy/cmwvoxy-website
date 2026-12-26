/* Extras: page transitions, custom cursor, heading scramble, Sigma Mode helpers, stacking cards, particle hero,
   404 mini-game, achievements, share bar + toasts, and PWA install. Each part switches off with "Reduce motion" where it animates. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, body = doc.body;
  var SPA = body.hasAttribute("data-spa"), R = body.getAttribute("data-root") || "";
  var coarse = window.matchMedia && matchMedia("(hover: none)").matches;
  function off() { return (window.PREF && PREF.motion === "off") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) }
  function el(tag, cls, html) { var e = doc.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }
  function rnd(a, b) { return a + Math.random() * (b - a) }
  function jget(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d } catch (e) { return d } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } }
  function pageKey() { return SPA ? (location.hash || "#home") : location.pathname.replace(/^.*\//, "") || "index.html" }

  /* ================= 1. page transitions: blue curtain wipe ================= */
  var CW = 280, logoSrc = (window.ROOT || "") + (window.LOGO || "");
  function wipe(fn) {
    var c = el("div", "curtain", '<img alt="" src="' + logoSrc + '"><i></i>'); c.setAttribute("aria-hidden", "true"); body.appendChild(c);
    void c.offsetWidth; c.classList.add("go"); setTimeout(fn, CW + 40); return c
  }
  function plainClick(e, a) { return !(e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.hasAttribute("download")) }
  if (!SPA) {
    doc.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a[href]") : null; if (!a || !plainClick(e, a) || off() || doc.querySelector(".curtain")) return;
      var u; try { u = new URL(a.href, location.href) } catch (er) { return }
      if (!/^https?:$/.test(u.protocol) || u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
      e.preventDefault(); try { sessionStorage.setItem("cw", "1") } catch (er) { } wipe(function () { location.href = a.href })
    });
    addEventListener("pageshow", function (e) { var c = doc.querySelector(".curtain"); if (c) c.parentNode.removeChild(c); if (e.persisted) root.classList.remove("cw-in", "cw-out") });
    if (root.classList.contains("cw-in")) {
      var t0 = performance.now(), lifted = false;
      var lift = function () { if (lifted) return; lifted = true; setTimeout(function () { root.classList.add("cw-out"); setTimeout(function () { root.classList.remove("cw-in", "cw-out") }, 440) }, Math.max(0, 140 - (performance.now() - t0))) };
      if (doc.readyState === "complete") lift(); else { addEventListener("load", lift); setTimeout(lift, 1500) }
    }
  } else {
    doc.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a[href^='#']") : null; if (!a || !plainClick(e, a) || off() || doc.querySelector(".curtain")) return;
      var h = a.getAttribute("href"); if (!/^#[a-z0-9][a-z0-9-]*$/i.test(h) || h === location.hash) return; e.preventDefault();
      var c = wipe(function () { location.hash = h; setTimeout(function () { c.classList.remove("go"); c.classList.add("lift"); setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c) }, 460) }, 180) })
    })
  }

  /* ================= toasts ================= */
  var tbox = el("div", "toasts"); tbox.setAttribute("role", "status"); tbox.setAttribute("aria-live", "polite"); body.appendChild(tbox);
  function toast(msg, sub, icon) {
    var t = el("div", "toast", '<i aria-hidden="true">' + (icon || "\u2713") + '</i><span></span>'); var s = t.querySelector("span"); s.textContent = msg;
    if (sub) { var m = el("small"); m.textContent = sub; s.appendChild(m) }
    tbox.appendChild(t); setTimeout(function () { t.classList.add("out"); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t) }, 320) }, 2800)
  }

  /* ================= 10. achievements ================= */
  var ACH = [["welcome", "Welcome aboard", "Opened the site."], ["logo", "Found the logo", "Clicked the big logo on the home page."], ["ordi", "Small talk", "Opened a chat with Ordi."], ["poke", "Ordi's friend", "Tapped Ordi 5 times."],
    ["layouts", "Layout lover", "Tried all four project layouts."], ["night", "Night owl", "Switched to a dark theme."], ["sigma", "Sigma mindset", "Turned on Sigma Mode."], ["explorer", "Explorer", "Visited 5 different pages."],
    ["curious", "Curious cat", "Opened 3 different projects."], ["bottom", "All the way down", "Scrolled to the bottom of a page."], ["urdu", "Bilingual", "Switched the site to Urdu."], ["dodge", "Dodge master", "Survived 20 seconds in the 404 game."],
    ["share", "Spread the word", "Copied or shared a link."], ["installed", "App installed", "Installed the site as an app."]];
  var got = jget("ach", {}), stats = jget("achs", { pages: [], projects: [], views: [], pokes: 0 });
  function saveStats() { jset("achs", stats) }
  function count() { var n = 0; ACH.forEach(function (a) { if (got[a[0]]) n++ }); return n }
  function paintCount() { var c = doc.getElementById("achc"); if (c) c.textContent = count() + "/" + ACH.length }
  function unlock(id) {
    if (got[id]) return; var a = ACH.filter(function (x) { return x[0] === id })[0]; if (!a) return;
    got[id] = Date.now(); jset("ach", got); paintCount();
    setTimeout(function () { toast("Achievement unlocked: " + a[1], a[2], "\u2605"); if (window.MOTION && !off()) { MOTION.burst(innerWidth / 2, innerHeight - 60, 14) } }, id === "welcome" ? 2600 : 150)
  }
  var back = el("div", "ach-back"); back.hidden = true;
  back.innerHTML = '<div class="ach-modal" role="dialog" aria-modal="true" aria-labelledby="ach-h" tabindex="-1"><h2 id="ach-h">Achievements</h2><p class="sub"></p><ul class="ach-list"></ul><button type="button" class="btn alt ach-close">Close</button></div>';
  body.appendChild(back);
  function openAch() {
    back.querySelector(".sub").textContent = count() + " of " + ACH.length + " unlocked. They are saved on this device only.";
    back.querySelector(".ach-list").innerHTML = ACH.map(function (a) { var on = !!got[a[0]]; return '<li class="' + (on ? "" : "lock") + '"><i aria-hidden="true">' + (on ? "\u2605" : "?") + '</i><div><b>' + (on ? a[1] : "Locked") + '</b><span>' + a[2] + '</span></div></li>' }).join("");
    back.hidden = false; back.querySelector(".ach-modal").focus()
  }
  function closeAch() { back.hidden = true }
  back.addEventListener("click", function (e) { if (e.target === back || e.target.closest(".ach-close")) closeAch() });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && !back.hidden) closeAch() });
  doc.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest) return;
    if (t.closest("#achbtn")) { openAch(); return }
    if (t.closest(".emblem")) unlock("logo");
    var th = t.closest('[data-pref="theme"]'); if (th) setTimeout(function () { var v = root.getAttribute("data-theme"); if (v === "dark" || v === "sigma") unlock("night"); if (v === "sigma") unlock("sigma") }, 50);
    if (t.closest('[data-pref="lang"][data-val="ur"]')) unlock("urdu");
    var vb = t.closest(".vsw button"); if (vb) { var m = vb.getAttribute("data-view"); if (stats.views.indexOf(m) < 0) { stats.views.push(m); saveStats() } if (stats.views.length >= 4) unlock("layouts") }
  });
  doc.addEventListener("ordi:chat", function () { unlock("ordi") });
  doc.addEventListener("ordi:tap", function () { stats.pokes++; saveStats(); if (stats.pokes >= 5) unlock("poke") });
  function track() {
    var k = pageKey(); if (stats.pages.indexOf(k) < 0) { stats.pages.push(k); saveStats() } if (stats.pages.length >= 5) unlock("explorer");
    if (body.getAttribute("data-page") === "project") { var s = body.getAttribute("data-slug"); if (s && stats.projects.indexOf(s) < 0) { stats.projects.push(s); saveStats() } if (stats.projects.length >= 3) unlock("curious") }
  }
  var bT = 0; addEventListener("scroll", function () { if (bT) return; bT = requestAnimationFrame(function () { bT = 0; var h = root.scrollHeight; if (h > innerHeight + 400 && scrollY + innerHeight >= h - 30) unlock("bottom") }) }, { passive: true });
  addEventListener("hashchange", track);
  unlock("welcome"); paintCount(); track();

  /* ================= 15. share bar ================= */
  function shareUrl() { var c = doc.querySelector('link[rel="canonical"]'); return SPA || !c ? location.href : c.href }
  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt);
    return new Promise(function (ok, no) { var t = el("textarea"); t.value = txt; t.style.cssText = "position:fixed;opacity:0"; body.appendChild(t); t.select(); try { doc.execCommand("copy") ? ok() : no() } catch (e) { no(e) } body.removeChild(t) })
  }
  doc.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-share]") : null; if (!b) return;
    var kind = b.getAttribute("data-share"), url = shareUrl(), title = doc.title, enc = encodeURIComponent;
    if (kind === "copy") { e.preventDefault(); copyText(url).then(function () { toast("Link copied", "Paste it anywhere.", "\u2713"); unlock("share") }, function () { toast("Could not copy", "Copy it from the address bar.", "!") }) }
    else if (kind === "native") { e.preventDefault(); if (navigator.share) navigator.share({ title: title, url: url }).then(function () { unlock("share") }, function () { }) }
    else { var u = { whatsapp: "https://wa.me/?text=" + enc(title + " " + url), x: "https://twitter.com/intent/tweet?text=" + enc(title) + "&url=" + enc(url), mail: "mailto:?subject=" + enc(title) + "&body=" + enc(url) }[kind]; if (u) { e.preventDefault(); if (kind === "mail") location.href = u; else window.open(u, "_blank", "noopener"); unlock("share") } }
  });

  /* ================= 3. custom cursor ================= */
  var dot = el("div", "cur-dot"), ring = el("div", "cur-ring"), cx = -100, cy = -100, rx = -100, ry = -100, cT = 0, cOn = false;
  dot.setAttribute("aria-hidden", "true"); ring.setAttribute("aria-hidden", "true"); body.appendChild(ring); body.appendChild(dot);
  var HOT = "a,button,[role=button],[role=switch],.item,.pillar,.fchip,.vbtn,.playbtn,select,label,summary,.feature,.rule,.linkcard,#ordi";
  function wantCursor() { return !coarse && !off() && !(window.PREF && PREF.cursor === "off") }
  function sync() {
    var on = wantCursor(); if (on !== cOn) { cOn = on; root.classList.toggle("cc", on); root.classList.toggle("cc-on", on) }
    var sg = root.getAttribute("data-theme") === "sigma"; root.toggleAttribute("data-sigma", sg);
    if (!off()) { scan() } else { stopParticles() }
  }
  function cloop() {
    cT = 0; rx += (cx - rx) * .2; ry += (cy - ry) * .2;
    ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
    if (Math.abs(cx - rx) > .3 || Math.abs(cy - ry) > .3) cT = requestAnimationFrame(cloop)
  }
  doc.addEventListener("pointermove", function (e) {
    if (!cOn) return; cx = e.clientX; cy = e.clientY; dot.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
    var t = e.target, hot = t.closest && t.closest(HOT), txt = t.closest && t.closest("input:not([type=checkbox]):not([type=submit]),textarea");
    ring.classList.toggle("hot", !!hot && !txt); dot.classList.toggle("hot", !!hot && !txt); ring.classList.toggle("txt", !!txt); dot.classList.toggle("txt", !!txt);
    if (!cT) cT = requestAnimationFrame(cloop)
  }, { passive: true });
  doc.addEventListener("pointerdown", function () { ring.classList.add("down") });
  doc.addEventListener("pointerup", function () { ring.classList.remove("down") });
  doc.documentElement.addEventListener("pointerleave", function () { ring.style.opacity = 0; dot.style.opacity = 0 });
  doc.documentElement.addEventListener("pointerenter", function () { ring.style.opacity = ""; dot.style.opacity = "" });

  /* ================= 4. heading scramble ================= */
  var GL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/";
  function scramble(h) {
    if (off() || root.lang === "ur" || h.children.length || h.__s) return; h.__s = 1;
    var t = h.textContent, n = t.length, st = performance.now(), dur = Math.min(900, 350 + n * 28);
    h.setAttribute("aria-label", t); h.style.minHeight = h.offsetHeight + "px";
    (function f(now) {
      var k = clamp((now - st) / dur, 0, 1), fixed = Math.floor(k * n), s = "";
      for (var i = 0; i < n; i++) s += (i < fixed || t[i] === " ") ? t[i] : GL[Math.floor(Math.random() * GL.length)];
      h.textContent = s; if (k < 1) requestAnimationFrame(f); else { h.textContent = t; h.style.minHeight = ""; h.removeAttribute("aria-label") }
    })(st)
  }
  var sio = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { sio.unobserve(en.target); var h = en.target; if (doc.querySelector(".intro")) setTimeout(function () { scramble(h) }, 1700); else scramble(h) } })
  }, { threshold: .6 }) : null;

  /* ================= 6. stacking cards ================= */
  var stT = 0;
  function stackUpdate() {
    stT = 0; var cards = doc.querySelectorAll(".code .rule"); if (!cards.length) return;
    var on = innerWidth >= 700 && !off();
    Array.prototype.forEach.call(cards, function (c, i) {
      c.style.setProperty("--i", i); var k = 0;
      if (on) for (var j = i + 1; j < cards.length; j++) { var cs = parseFloat(getComputedStyle(cards[j]).top) || 0; if (cards[j].getBoundingClientRect().top <= cs + 6) k++ }
      c.style.setProperty("--k", k)
    })
  }
  addEventListener("scroll", function () { if (!stT) stT = requestAnimationFrame(stackUpdate) }, { passive: true });
  addEventListener("resize", stackUpdate);

  /* ================= 7. particle network in the hero ================= */
  var pStop = [];
  function stopParticles() { pStop.forEach(function (f) { f() }); pStop = [] }
  function particles(hero) {
    if (hero.querySelector(".pcv") || off()) return;
    var cv = el("canvas", "pcv"); cv.setAttribute("aria-hidden", "true"); hero.insertBefore(cv, hero.firstChild);
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), pts = [], mx = -999, my = -999, vis = true, dead = false;
    function size() {
      var r = hero.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(clamp(W / 24, 16, 44)); while (pts.length < n) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: rnd(-.3, .3), vy: rnd(-.3, .3), r: rnd(1.3, 3) }); pts.length = n
    }
    size(); addEventListener("resize", size);
    hero.addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top });
    hero.addEventListener("pointerleave", function () { mx = my = -999 });
    var io = new IntersectionObserver(function (es) { vis = es[0].isIntersecting }); io.observe(hero);
    function frame() {
      if (dead || !doc.body.contains(cv)) { dead = true; return }
      requestAnimationFrame(frame); if (!vis || doc.hidden) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i], dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 90) { p.x += dx / d * .8; p.y += dy / d * .8 }
        p.x += p.vx; p.y += p.vy; if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) { var q = pts[j], dd = Math.hypot(p.x - q.x, p.y - q.y); if (dd < 110) { ctx.strokeStyle = "rgba(255,255,255," + ((1 - dd / 110) * .32).toFixed(3) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke() } }
        if (d < 150) { ctx.strokeStyle = "rgba(255,255,255," + ((1 - d / 150) * .6).toFixed(3) + ")"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke() }
      }
    }
    requestAnimationFrame(frame); pStop.push(function () { dead = true; if (cv.parentNode) cv.parentNode.removeChild(cv) })
  }

  /* ================= 8. 404 mini-game ================= */
  function game404(box) {
    if (box.__g) return; box.__g = 1;
    var cv = box.querySelector("canvas"), ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
    var best = +localStorage.getItem("g404best") || 0, scoreEl = box.querySelector(".g404-score");
    var st = "idle", px = W / 2, tx = W / 2, blocks = [], t = 0, spawn = 0, last = 0, keys = {}, vis = true;
    function showScore(s) { scoreEl.textContent = (st === "play" ? "Time: " + s.toFixed(1) + "s  |  " : "") + "Best: " + best.toFixed(1) + "s" }
    function reset() { blocks = []; t = 0; spawn = .4; px = tx = W / 2; st = "play"; last = performance.now() }
    function rr(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h) }
    function drawBot(x, y) {
      ctx.lineWidth = 3; ctx.strokeStyle = "#000"; ctx.fillStyle = "#78b0ff"; ctx.beginPath(); ctx.moveTo(x - 7, y + 24); ctx.lineTo(x - 5, y + 30); ctx.lineTo(x + 5, y + 30); ctx.lineTo(x + 7, y + 24); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0070ff"; rr(x - 16, y, 32, 26, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#78b0ff"; rr(x - 11, y + 5, 22, 15, 6); ctx.fill(); ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#0a2878"; ctx.beginPath(); ctx.ellipse(x - 5, y + 13, 2.2, 3.2, 0, 0, 6.283); ctx.ellipse(x + 5, y + 13, 2.2, 3.2, 0, 0, 6.283); ctx.fill();
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 6); ctx.stroke(); ctx.fillStyle = "#78b0ff"; ctx.beginPath(); ctx.arc(x, y - 8, 3, 0, 6.283); ctx.fill(); ctx.lineWidth = 2; ctx.stroke()
    }
    function draw() {
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0a2878"); g.addColorStop(1, "#0070ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1; for (var x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
      ctx.fillStyle = "#000"; ctx.fillRect(0, H - 14, W, 14); ctx.fillStyle = "#78b0ff"; ctx.fillRect(0, H - 14, W, 3);
      blocks.forEach(function (b) { ctx.fillStyle = "#fff"; ctx.strokeStyle = "#000"; ctx.lineWidth = 3; rr(b.x - b.s / 2, b.y, b.s, b.s, 4); ctx.fill(); ctx.stroke() });
      drawBot(px, H - 14 - 30);
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "800 20px Sora, system-ui, sans-serif";
      if (st === "idle") { ctx.fillText("404: dodge the cubes", W / 2, 70); ctx.font = "600 14px Sora, system-ui, sans-serif"; ctx.fillText("Press Space or tap to start", W / 2, 98) }
      if (st === "over") { ctx.fillText("Game over: " + t.toFixed(1) + "s", W / 2, 70); ctx.font = "600 14px Sora, system-ui, sans-serif"; ctx.fillText("Press Space or tap to retry", W / 2, 98) }
    }
    function step(now) {
      requestAnimationFrame(step); if (!vis || doc.hidden || !doc.body.contains(cv)) { last = now; return }
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (st === "play") {
        t += dt; var dir = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0); if (dir) tx = clamp(tx + dir * 420 * dt, 20, W - 20);
        px += (tx - px) * Math.min(1, dt * 14); spawn -= dt;
        if (spawn <= 0) { var s = rnd(16, 34); blocks.push({ x: rnd(s, W - s), y: -s, s: s, v: rnd(130, 190) + t * 7 }); spawn = Math.max(.3, .9 - t * .018) }
        blocks.forEach(function (b) { b.y += b.v * dt }); blocks = blocks.filter(function (b) { return b.y < H });
        var by = H - 14 - 30;
        for (var i = 0; i < blocks.length; i++) { var b = blocks[i]; if (Math.abs(b.x - px) < b.s / 2 + 12 && b.y + b.s > by + 2 && b.y < by + 28) { st = "over"; if (t > best) { best = t; try { localStorage.setItem("g404best", String(best)) } catch (e) { } } if (t >= 20) unlock("dodge"); break } }
        showScore(t)
      } else showScore(t);
      draw()
    }
    function start() { if (st !== "play") { reset() } }
    function pos(e) { var r = cv.getBoundingClientRect(); tx = clamp((e.clientX - r.left) / r.width * W, 20, W - 20) }
    cv.addEventListener("pointerdown", function (e) { pos(e); start() });
    cv.addEventListener("pointermove", function (e) { if (st === "play" && (e.pointerType === "mouse" || e.buttons)) pos(e) });
    doc.addEventListener("keydown", function (e) {
      if (!doc.body.contains(cv) || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ""))) return;
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (k === " " || k === "ArrowLeft" || k === "ArrowRight") e.preventDefault();
      keys[k] = true; if (k === " " || k === "Enter") start()
    });
    doc.addEventListener("keyup", function (e) { var k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = false });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting }).observe(cv);
    showScore(0); last = performance.now(); requestAnimationFrame(step)
  }

  /* ================= 16. PWA: service worker + install button ================= */
  if (!SPA && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) addEventListener("load", function () { navigator.serviceWorker.register(R + "sw.js").catch(function () { }) });
  var deferred = null, ib = doc.getElementById("installbtn");
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; if (ib) ib.hidden = false });
  if (ib) ib.addEventListener("click", function () { if (!deferred) return; deferred.prompt(); deferred.userChoice.then(function () { deferred = null; ib.hidden = true }) });
  addEventListener("appinstalled", function () { if (ib) ib.hidden = true; unlock("installed"); toast("App installed", "Find it on your home screen.", "\u2713") });

  /* ================= scan: runs on load and whenever the page content changes ================= */
  function scan() {
    var hero = doc.querySelector(".hero"); if (hero && !off()) particles(hero);
    if (sio) Array.prototype.forEach.call(doc.querySelectorAll("#app h1,#app h2"), function (h) { if (!h.__so) { h.__so = 1; sio.observe(h) } });
    var share = doc.querySelector(".share [data-share=native]"); if (share && navigator.share) share.hidden = false;
    var g = doc.querySelector(".g404"); if (g) game404(g);
    stackUpdate()
  }
  var app = doc.getElementById("app"), mT;
  if (app && window.MutationObserver) new MutationObserver(function () { clearTimeout(mT); mT = setTimeout(scan, 40) }).observe(app, { childList: true });
  window.EXTRAS = { sync: sync, unlock: unlock, toast: toast };
  sync(); scan()
})();
