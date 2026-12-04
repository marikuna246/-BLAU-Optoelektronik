/* Wellenlängen-Regler: Farbe der Laserlinie + passende Produkte */
(function () {
  var box = document.querySelector("[data-wl]"); if (!box) return;
  var D; try { D = JSON.parse(document.querySelector(".c-wl__data").textContent); } catch (e) { return; }
  var EN = document.documentElement.lang === "en";
  var r = box.querySelector("#wl-range"), nm = box.querySelector("[data-nm]"), band = box.querySelector("[data-band]"), hint = box.querySelector("[data-hint]");
  var list = box.querySelector("[data-prods]"), ah = box.querySelector("[data-avail-h]"), irn = box.querySelector(".c-wl__ir");
  function rgb(w) { // Wellenlänge -> Anzeigefarbe (Näherung)
    if (w > 780) return "rgb(150,40,60)"; // Infrarot: nur angedeutet
    var R = 0, G = 0, B = 0;
    if (w < 440) { R = -(w - 440) / 60; B = 1; } else if (w < 490) { G = (w - 440) / 50; B = 1; } else if (w < 510) { G = 1; B = -(w - 510) / 20; }
    else if (w < 580) { R = (w - 510) / 70; G = 1; } else if (w < 645) { R = 1; G = -(w - 645) / 65; } else { R = 1; }
    var f = w < 420 ? .55 + .45 * (w - 380) / 40 : w > 700 ? .4 + .6 * (780 - w) / 80 : 1;
    var c = function (v) { return Math.round(255 * Math.pow(v * f, .8)); };
    return "rgb(" + c(R) + "," + c(G) + "," + c(B) + ")";
  }
  function bandOf(w) { return w < 430 ? "v" : w < 500 ? "b" : w < 570 ? "g" : w < 760 ? "r" : "ir"; }
  function pw(m) { return m >= 1000 ? String(m / 1000).replace(".", EN ? "." : ",") + " W" : m + " mW"; }
  function set(flash) {
    var w = D.wls[+r.value], b = bandOf(w), tb = D.t.bands[b];
    box.style.setProperty("--wl", rgb(w)); box.classList.toggle("is-ir", b === "ir"); irn.hidden = b !== "ir";
    nm.textContent = w; band.textContent = tb[0]; hint.textContent = tb[1];
    r.setAttribute("aria-valuetext", w + " nm, " + tb[0]);
    var ps = D.prods.filter(function (p) { return p.c[w]; });
    ah.textContent = D.t.avail + " (" + ps.length + ")";
    list.innerHTML = ps.map(function (p, j) { return "<li><a href=\"produkt-" + p.s + ".html\" style=\"--j:" + j + "\">" + p.n + (p.c[w] > 0 ? " <small>" + D.t.upto + " " + pw(p.c[w]) + "</small>" : "") + "</a></li>"; }).join("");
    if (flash) { box.classList.remove("is-flash"); void box.offsetWidth; box.classList.add("is-flash"); }
  }
  r.addEventListener("input", function () { set(true); });
  set(false);
})();
