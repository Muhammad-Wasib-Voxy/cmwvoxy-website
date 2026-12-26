/* Motion layer: reveals, tilt, magnetic buttons, counters, typing, quote rotation, progress bar,
   spotlight, back-to-top, click bursts and the first-visit intro. Works on any page and re-scans when the page content changes. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var coarse = window.matchMedia && matchMedia("(hover: none)").matches;
  function off() { return (window.PREF && PREF.motion === "off") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) }
  function el(tag, cls, html) { var e = doc.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v) } catch (e) { return null } }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }
  if (!off()) root.classList.add("js-motion");

  /* first-visit intro */
  if (!off() && !ss("introDone")) {
    ss("introDone", "1");
    var intro = el("div", "intro", '<img alt="" src="' + ((window.ROOT || "") + (window.LOGO || "")) + '"><b>' + (window.NAME || "C.M.W Voxy") + '</b><i></i>');
    intro.setAttribute("aria-hidden", "true"); doc.body.appendChild(intro);
    setTimeout(function () { intro.classList.add("out") }, 1450);
    setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro) }, 2200)
  }

  /* scroll progress + back to top */
  var bar = el("div", "sprog"), top = el("button", "totop", "&uarr;"); top.type = "button"; top.setAttribute("aria-label", "Back to top");
  doc.body.appendChild(bar); doc.body.appendChild(top);
  var sT = 0;
  function onScroll() {
    if (sT) return; sT = requestAnimationFrame(function () {
      sT = 0; var h = root.scrollHeight - innerHeight; bar.style.setProperty("--p", h > 0 ? clamp(scrollY / h, 0, 1).toFixed(4) : 0);
      top.classList.toggle("show", scrollY > 600)
    })
  }
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();
  top.addEventListener("click", function () { scrollTo({ top: 0, behavior: off() ? "auto" : "smooth" }) });

  /* cursor spotlight */
  if (!coarse && !off()) {
    var spot = el("div", "spot"); spot.setAttribute("aria-hidden", "true"); doc.body.appendChild(spot); var spT = 0;
    doc.addEventListener("pointermove", function (e) { if (spT || off()) return; spT = requestAnimationFrame(function () { spT = 0; spot.style.setProperty("--sx", e.clientX + "px"); spot.style.setProperty("--sy", e.clientY + "px") }) }, { passive: true })
  }

  /* reveal on scroll, counters */
  var SEL = "#app h2,#app .item,#app .pillar,#app .stat,#app .post,#app .rows a,#app .fact,#app .swatch,#app .feature,#app .cta,#app .vid,#app .gallery a,#app .timeline li,#app .bar,#app .now,#app .quote,#app .marquee,#app .linkcard,#app .logobox,#app .playbox,#app .crumbs,#app .pcover,#app .form";
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); count(en.target) } })
  }, { threshold: .12, rootMargin: "0px 0px -6% 0px" }) : null;
  function count(node) {
    var b = node.classList && node.classList.contains("stat") ? node.querySelector("b") : null; if (!b || off()) return;
    var n = parseInt(b.textContent, 10); if (isNaN(n) || n < 1) return; var t0 = null, dur = 900;
    b.textContent = "0";
    (function step(t) { if (t0 === null) t0 = t; var k = clamp((t - t0) / dur, 0, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step) })(performance.now())
  }
  function scan() {
    var list = doc.querySelectorAll(SEL), seen = new Map();
    Array.prototype.forEach.call(list, function (n) {
      if (n.classList.contains("rv")) return;
      var p = n.parentNode, i = seen.get(p) || 0; seen.set(p, i + 1);
      n.classList.add("rv"); n.style.setProperty("--d", Math.min(i, 8) * 70 + "ms");
      if (!io || off()) n.classList.add("in"); else io.observe(n)
    })
    typed(); quotes()
  }

  /* typing line in the hero */
  var typeTimers = [];
  function typed() {
    typeTimers.forEach(clearTimeout); typeTimers = [];
    Array.prototype.forEach.call(doc.querySelectorAll("[data-typed]"), function (n) {
      var list; try { list = JSON.parse(n.getAttribute("data-typed")) } catch (e) { return } if (!list || !list.length || off()) return;
      var i = 0, c = list[0].length, del = true;
      function tick() {
        if (!doc.body.contains(n)) return;
        var w = list[i]; n.textContent = w.slice(0, c); var d;
        if (!del) { c++; d = 60; if (c > w.length) { del = true; d = 1800 } }
        else { if (c === w.length && d === undefined) { } c--; d = 28; if (c < 0) { del = false; c = 0; i = (i + 1) % list.length; d = 350 } }
        typeTimers.push(setTimeout(tick, d))
      }
      typeTimers.push(setTimeout(tick, 2200))
    })
  }

  /* rotating quotes (home card + footer) */
  var qi = 0, qT;
  function swap(n, text) { if (off()) { n.textContent = text; return } n.classList.add("out"); setTimeout(function () { n.textContent = text; n.classList.remove("out") }, 520) }
  function quotes() {
    clearInterval(qT); var list = window.QUOTES || [], fq = doc.getElementById("fq"); if (!list.length) return;
    if (fq && !fq.getAttribute("data-set")) { fq.setAttribute("data-set", "1"); fq.textContent = list[Math.floor(Math.random() * list.length)] }
    qT = setInterval(function () {
      if (doc.hidden) return; qi = (qi + 1) % list.length;
      var card = doc.querySelector(".quote p"); if (card) swap(card, list[qi]);
      if (fq) swap(fq, list[(qi + 2) % list.length])
    }, 7000)
  }

  /* 3D tilt + glare, hero parallax, magnetic buttons */
  doc.addEventListener("pointermove", function (e) {
    if (coarse || off()) return;
    var t = e.target.closest ? e.target.closest(".item,.pillar") : null;
    if (t) { var r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      t.style.setProperty("--ry", ((px - .5) * 10).toFixed(2) + "deg"); t.style.setProperty("--rx", ((.5 - py) * 8).toFixed(2) + "deg");
      t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px") }
    var h = e.target.closest ? e.target.closest(".hero") : null;
    if (h) { var q = h.getBoundingClientRect(); h.style.setProperty("--px", ((e.clientX - q.left) / q.width * 2 - 1).toFixed(3)); h.style.setProperty("--py", ((e.clientY - q.top) / q.height * 2 - 1).toFixed(3)) }
    var b = e.target.closest ? e.target.closest(".btn") : null;
    if (b) { var k = b.getBoundingClientRect(); b.style.translate = clamp((e.clientX - k.left - k.width / 2) * .2, -8, 8) + "px " + clamp((e.clientY - k.top - k.height / 2) * .3, -6, 6) + "px" }
  }, { passive: true });
  doc.addEventListener("pointerout", function (e) {
    var t = e.target.closest ? e.target.closest(".item,.pillar") : null;
    if (t && !t.contains(e.relatedTarget)) { t.style.removeProperty("--rx"); t.style.removeProperty("--ry") }
    var h = e.target.closest ? e.target.closest(".hero") : null;
    if (h && !h.contains(e.relatedTarget)) { h.style.setProperty("--px", 0); h.style.setProperty("--py", 0) }
    var b = e.target.closest ? e.target.closest(".btn") : null;
    if (b && !b.contains(e.relatedTarget)) b.style.translate = ""
  });

  /* click burst on buttons, the logo and the hero badge */
  function burst(x, y, n) {
    if (off()) return;
    for (var i = 0; i < n; i++) {
      var p = el("i", "burst"), a = Math.random() * 6.283, d = 40 + Math.random() * 70;
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.setProperty("--bx", Math.cos(a) * d + "px"); p.style.setProperty("--by", Math.sin(a) * d + "px"); p.style.setProperty("--br", Math.round(Math.random() * 360) + "deg");
      doc.body.appendChild(p); (function (q) { setTimeout(function () { if (q.parentNode) q.parentNode.removeChild(q) }, 800) })(p)
    }
  }
  doc.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".btn,.emblem,.logo,.pillar,.fchip") : null; if (!t) return;
    burst(e.clientX, e.clientY, t.classList.contains("emblem") ? 22 : 10)
  });
  doc.addEventListener("click", function (e) { if (e.target.closest && e.target.closest('[data-pref="motion"]')) setTimeout(function () { root.classList.toggle("js-motion", !off()); scan() }, 0) });

  /* keep working when the page content changes */
  var app = doc.getElementById("app"), mT;
  if (app && window.MutationObserver) new MutationObserver(function () { clearTimeout(mT); mT = setTimeout(scan, 30) }).observe(app, { childList: true });
  scan();
  window.MOTION = { scan: scan, burst: burst };
})();
