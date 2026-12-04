/* Startseiten-Video (Testordner): Pause-Knopf */
(function () {
  var sec = document.querySelector(".c-video"); if (!sec) return;
  var v = sec.querySelector("video"), b = sec.querySelector(".c-video__toggle");
  function set(paused) {
    if (paused) v.pause(); else { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    sec.classList.toggle("is-paused", paused);
    b.setAttribute("aria-pressed", paused ? "true" : "false");
    b.setAttribute("aria-label", paused ? b.dataset.lPlay : b.dataset.lPause);
  }
  b.addEventListener("click", function () { set(!v.paused); });
})();

/* Kennzahlen unter dem Video: zählen beim Hineinscrollen hoch (30+, 500+, 100 %, 40.000+) */
(function () {
  var box = document.querySelector(".c-trust"); if (!box) return;
  var els = [].slice.call(box.querySelectorAll("b"));
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window)) return; // Hochzählen auch bei "Bewegung reduzieren" (keine Bewegung, nur Zahlen); Gleiten per CSS aus
  var EN = document.documentElement.lang === "en";
  var items = els.map(function (b) {
    var m = b.textContent.match(/^(\D*)([\d.,]+)(.*)$/); if (!m) return null;
    var n = parseInt(m[2].replace(/[.,]/g, ""), 10);
    b.setAttribute("aria-label", b.textContent);
    return { b: b, pre: m[1], n: n, suf: m[3], sep: /[.,]/.test(m[2]) };
  }).filter(Boolean);
  function fmt(v, sep) { var s = String(v); return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, EN ? "," : ".") : s; }
  items.forEach(function (it) { it.b.textContent = it.pre + "0" + it.suf; });
  box.classList.add("is-count");
  var io = new IntersectionObserver(function (en) {
    if (!en[0].isIntersecting) return; io.disconnect();
    var wait = Math.max(0, 900 - performance.now()); // nicht schon während des Ladens fertig zählen
    setTimeout(go, wait + 250);
  }, { threshold: 0.6 });
  function go() {
    box.classList.add("is-in");
    var t0 = performance.now(), D = 2400;
    (function step(t) {
      var p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3);
      items.forEach(function (it) { it.b.textContent = it.pre + fmt(Math.round(it.n * e), it.sep) + it.suf; });
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  io.observe(box);
})();

/* Laser-Szenen: Animation nur, solange die Karte sichtbar ist */
(function () {
  var s = document.querySelectorAll(".ls-scene"); if (!s.length) return;
  if (!("IntersectionObserver" in window)) { s.forEach(function (e) { e.classList.add("is-live"); }); return; }
  var io = new IntersectionObserver(function (en) { en.forEach(function (e) { e.target.classList.toggle("is-live", e.isIntersecting); }); }, { threshold: 0.15 });
  s.forEach(function (e) { io.observe(e); });
})();
