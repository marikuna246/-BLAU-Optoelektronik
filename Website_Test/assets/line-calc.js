/* Linienlängen-Rechner (Tools-Seite) – erzeugt von _build/line-calc.js
   L = 2 · d · tan(α/2); umgekehrt α = 2 · atan(L / 2d) und nächster BLAU-Standardwinkel. */
(function () {
  var box = document.querySelector("[data-lc]"); if (!box) return;
  var D; try { D = JSON.parse(document.querySelector(".lc-data").textContent); } catch (e) { return; }
  var EN = document.documentElement.lang === "en", mode = "len";
  var $ = function (s) { return box.querySelector(s); };
  var d = $("#lc-d"), dn = $("#lc-dn"), a = $("#lc-a"), ao = $("#lc-ao"), l = $("#lc-l"), ln = $("#lc-ln");
  var fAng = $('[data-f="ang"]'), fLen = $('[data-f="len"]'), rl = $("[data-rl]"), rv = $("[data-rv]"), std = $("[data-std]"), sv = $("[data-sv]"), list = $("[data-prods]");
  var fan = $(".lc-fan"), glow = $(".lc-glow"), line = $(".lc-line"), arc = $(".lc-arc"), at = $(".lc-at"), dt = $(".lc-dt"), ll = $(".lc-ll"), lt = $(".lc-lt"), lx = $(".lc-lx");
  var R = Math.PI / 180, AX = 300, AY = 72, SY = 320, H = SY - AY;
  function fmt(v, dec) { return v.toLocaleString(EN ? "en-GB" : "de-DE", { maximumFractionDigits: dec || 0, minimumFractionDigits: 0 }); }
  function mm(v) { return fmt(Math.round(v)) + " mm"; }
  function draw(alpha, L, dist) {
    var w = Math.min(292, H * Math.tan(Math.min(alpha, 150) / 2 * R)), x1 = AX - w, x2 = AX + w;
    fan.setAttribute("points", AX + "," + AY + " " + x1.toFixed(1) + "," + SY + " " + x2.toFixed(1) + "," + SY);
    [glow, line].forEach(function (e) { e.setAttribute("x1", x1.toFixed(1)); e.setAttribute("x2", x2.toFixed(1)); });
    var r = 54, h = Math.min(alpha, 150) / 2 * R, p1 = [AX - r * Math.sin(h), AY + r * Math.cos(h)], p2 = [AX + r * Math.sin(h), AY + r * Math.cos(h)];
    arc.setAttribute("d", "M" + p1[0].toFixed(1) + "," + p1[1].toFixed(1) + " A" + r + "," + r + " 0 0 0 " + p2[0].toFixed(1) + "," + p2[1].toFixed(1));
    at.setAttribute("y", AY + r + 22); at.textContent = "α = " + fmt(alpha, 1) + "°";
    dt.textContent = "d = " + mm(dist);
    ll.setAttribute("x1", x1.toFixed(1)); ll.setAttribute("x2", x2.toFixed(1));
    lt.setAttribute("d", "M" + x1.toFixed(1) + ",340 V356 M" + x2.toFixed(1) + ",340 V356");
    lx.textContent = "L = " + mm(L);
  }
  function prods(ang) {
    var ps = ang ? D.prods.filter(function (p) { return p.a.indexOf(ang) >= 0; }) : [];
    list.innerHTML = ps.map(function (p, j) { return "<li><a href=\"produkt-" + p.s + ".html\" style=\"--j:" + j + "\">" + p.n + "</a></li>"; }).join("");
  }
  function calc() {
    var dist = Math.max(1, +dn.value || 1);
    if (mode === "len") {
      var alpha = D.angles[+a.value]; ao.textContent = alpha + "°";
      var L = 2 * dist * Math.tan(alpha / 2 * R);
      rl.textContent = D.rl; rv.textContent = mm(L); std.hidden = true;
      draw(alpha, L, dist); prods(alpha);
    } else {
      var Lw = Math.max(1, +ln.value || 1), need = 2 * Math.atan(Lw / (2 * dist)) / R;
      var s = D.angles.filter(function (x) { return x >= need - 1e-9; })[0];
      rl.textContent = D.ra; rv.textContent = fmt(need, 1) + "°"; std.hidden = false;
      sv.textContent = s ? s + "° – " + D.t.gives + " " + mm(2 * dist * Math.tan(s / 2 * R)) : D.t.none;
      draw(need, Lw, dist); prods(s);
    }
  }
  function sync(range, num) {
    range.addEventListener("input", function () { num.value = range.value; calc(); });
    num.addEventListener("input", function () { var v = +num.value; if (v) range.value = Math.min(+range.max, Math.max(+range.min, v)); calc(); });
  }
  sync(d, dn); sync(l, ln); a.addEventListener("input", calc);
  var tabs = [].slice.call(box.querySelectorAll('[role="tab"]'));
  function setMode(t) {
    mode = t.dataset.mode;
    tabs.forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
    $("#lc-p").setAttribute("aria-labelledby", t.id);
    fAng.hidden = mode !== "len"; fLen.hidden = mode !== "ang";
    calc();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { setMode(t); });
    t.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var n = tabs[(i + 1) % 2]; n.focus(); setMode(n); } });
  });
  calc();
})();
