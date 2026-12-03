/* Produktliste auf der Produktseite (ohne Filter – Produktfinder entfernt): alle Produkte als Karten, "Mehr laden".
   ?kategorie=… zeigt nur einen Bereich. Daten: window.BLAU_FINDER (assets/finder-data.js) + Ergänzungen unten. */
(function () {
  var root = document.querySelector("[data-pf]");
  if (!root || !window.BLAU_FINDER) return;
  var EN = (document.documentElement.lang || "de").slice(0, 2) === "en";
  var t = function (de, en) { return EN ? en : de; };
  var DS = (EN ? "../" : "") + "assets/downloads/datenblaetter/";
  var PAGE = 9;

  // Ergänzungen je Produkt (aus den Produktseiten und der Startseite des Prototyps)
  var X = {
    mvnano:   { area: "machine-vision", apps: ["mv", "auto", "me"], mode: ["cw"], feats: [], ds: ["FP-MVnano-25_Datenblatt_DE.pdf", "FP-MVnano-25_Datasheet_EN.pdf"] },
    mvpulse:  { area: "machine-vision", apps: ["mv", "auto", "med"], mode: ["pulsed"], feats: ["m12"], cls: "2", ds: ["FP-MVpulse-25_Datenblatt_DE.pdf", "FP-MVpulse-25_Datasheet_EN.pdf"] },
    mvpulsehp:{ area: "machine-vision", apps: ["mv", "auto"], mode: ["pulsed"], feats: [], ds: ["MVpulseHP_Datenblatt_DE.pdf", "MVpulseHP_Datasheet_EN.pdf"] },
    mvsquare: { area: "machine-vision", apps: ["mv", "auto"], mode: ["cw"], feats: ["fixed"] },
    mvfemto:  { area: "machine-vision", apps: ["mv", "auto", "me"], mode: ["cw", "mod"], feats: ["compact"] },
    mvpico:   { area: "machine-vision", apps: ["mv", "auto", "me"], mode: ["cw"], feats: ["compact", "focus"] },
    mvmicro:  { area: "machine-vision", apps: ["mv", "auto"], mode: ["cw"], feats: ["m12", "focus"] },
    mvgoldhp: { area: "machine-vision", apps: ["mv", "auto"], mode: ["cw", "mod"], feats: ["tec"], ds: ["FP-MVgoldHP_Datenblatt_DE.pdf", "FP-MVgoldHP_Datasheet_EN.pdf"] },
    linienlaser: { area: "linienlaser", apps: ["med", "mb", "auto"], mode: ["cw", "mod"], feats: [], wl: [405, 905], p: 100, ds: ["FP-L-XXX-2026_Datenblatt_DE.pdf", "FP-L-XXX-2026_Datasheet_EN.pdf"] },
    doe:      { area: "linienlaser", apps: ["mb", "fe"], mode: ["cw"], feats: ["focus"] },
    punktlaser: { area: "punktlaser", apps: ["med", "mb", "me", "fe"], mode: ["cw"], feats: [], ds: ["FP-D-XXX-2026_Datenblatt_DE.pdf", "FP-D-XXX-2026_Datasheet_EN.pdf"] },
    "powell-linsen": { area: "powell-linsen", apps: ["fe"], mode: [], feats: [], ds: ["Powell-Linsen_Datenblatt_DE.pdf", "Powell-Lenses_Datasheet_EN.pdf"] },
    oem:      { area: "oem", apps: ["med", "mb", "me", "fe"], mode: [], feats: [] },
  };
  var APPS = { mv: t("Bildverarbeitung / 3D-Messung", "Machine vision / 3D measurement"), med: t("Medizintechnik", "Medical technology"), mb: t("Maschinenbau", "Mechanical engineering"), auto: t("Automatisierung", "Automation"), me: t("Mikroelektronik", "Microelectronics"), fe: t("Forschung & Entwicklung", "Research & development") };
  var AREAS = { "machine-vision": "Machine Vision", linienlaser: t("Linienlaser", "Line lasers"), punktlaser: t("Punktlaser", "Dot lasers"), "powell-linsen": t("Powell-Linsen", "Powell lenses"), oem: t("OEM-Module", "OEM modules") };
  var FEATS = {
    focus: [t("Fokus einstellbar", "Adjustable focus"), '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>'],
    m12: [t("M12-Anschluss", "M12 connector"), '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/><circle cx="15" cy="15" r="1.2"/>'],
    tec: [t("Aktive Kühlung (TEC)", "Active cooling (TEC)"), '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/><path d="M17 6h3M17 10h3M17 14h2"/>'],
    compact: [t("Kompakt (bis Ø 10 mm)", "Compact (up to Ø 10 mm)"), '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><rect x="9" y="9" width="6" height="6" rx="1"/>'],
    fixed: [t("Ab Werk justiert", "Factory-aligned"), '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
  };
  var MODES = { cw: t("Dauerbetrieb (CW)", "Continuous (CW)"), pulsed: t("Gepulst", "Pulsed"), mod: t("Modulierbar", "Modulatable") };
  var POWERS = [["p1", "≤ 10 mW", 0, 10], ["p2", "11 – 50 mW", 11, 50], ["p3", "51 – 100 mW", 51, 100], ["p4", "> 100 mW", 101, 1e9]];
  var TYPES = { line: t("Linienlaser", "Line laser"), dot: t("Punktlaser", "Dot laser"), pattern: t("Strahlmuster (DOE)", "Beam patterns (DOE)"), lens: t("Optik", "Optics"), oem: t("Kundenspezifisch", "Custom") };
  var WLC = { 405: "#7b2cff", 445: "#2a3cff", 450: "#1f4dff", 520: "#19b84a", 525: "#19b84a", 532: "#27c93f", 640: "#ff3b1f", 660: "#e3121b", 685: "#b00d1c" };
  var arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmtP = function (mw) { return mw >= 1000 ? (mw / 1000).toLocaleString(EN ? "en" : "de") + " W" : mw + " mW"; };

  // Einträge: je Wellenlänge eine Karte (wie Bestellvarianten), sonst eine Karte je Produkt
  var items = [];
  window.BLAU_FINDER.products.forEach(function (p) {
    var x = X[p.slug] || { area: "", apps: [], mode: [], feats: [] };
    var base = { slug: p.slug, name: EN ? p.nameEN : p.name, img: p.img, type: p.type, angle: p.angleRange, housing: p.housing, x: x };
    var wls = Object.keys(p.combos || {});
    if (wls.length) wls.forEach(function (w) { items.push(Object.assign({ wl: +w, wlMin: +w, wlMax: +w, p: p.combos[w] }, base)); });
    else items.push(Object.assign({ wl: x.wl ? x.wl[0] : null, wlMin: x.wl ? x.wl[0] : null, wlMax: x.wl ? x.wl[1] : null, p: x.p || null }, base));
  });
  items.sort(function (a, b) { return (a.wl || 9999) - (b.wl || 9999) || a.name.localeCompare(b.name); });

  // ---------- Nur Produktliste (ohne Filter); ?kategorie=… zeigt einen Bereich ----------
  var k = (location.search.match(/kategorie=([\w-]+)/) || [])[1]; if (!AREAS[k]) k = "";
  root.innerHTML =
    '<div class="pf-bar"><p class="pf-count" aria-live="polite" data-count></p>' +
      (k ? '<p class="pf-area">' + t("Bereich: ", "Area: ") + "<b>" + esc(AREAS[k]) + '</b> · <a href="produkte.html#alle-produkte">' + t("Alle Produkte anzeigen", "Show all products") + "</a></p>" : "") + "</div>" +
    '<div class="pf-grid" data-grid></div>' +
    '<div class="pf-more"><button type="button" class="pf-more__btn" data-more hidden>' + t("Mehr laden", "Load more") + "</button></div>";
  var $ = function (s) { return root.querySelector(s); };
  var shown = PAGE;
  function match(i) { return !k || i.x.area === k; }

  function card(i) {
    var ds = i.x.ds ? DS + i.x.ds[EN ? 1 : 0] : null;
    var code = i.name + (i.wl ? (i.wlMin !== i.wlMax ? " · " + i.wlMin + "–" + i.wlMax + " nm" : " · " + i.wl + " nm") : "");
    var spec = [];
    if (i.wl) spec.push([t("Wellenlänge", "Wavelength"), i.wlMin !== i.wlMax ? i.wlMin + " – " + i.wlMax + " nm" : i.wl + " nm"]);
    if (i.p) spec.push([t("Leistung", "Power"), t("bis ", "up to ") + fmtP(i.p)]);
    if (i.angle && i.type !== "dot") spec.push([t("Öffnungswinkel", "Fan angle"), i.angle]);
    if (i.housing) spec.push([t("Gehäuse", "Housing"), i.housing]);
    var sub = [TYPES[i.type], i.x.mode.map(function (m) { return MODES[m]; }).join(" · ")].filter(Boolean);
    return '<article class="pf-card">' +
      '<a class="pf-card__img" href="produkt-' + i.slug + '.html" tabindex="-1" aria-hidden="true"><img src="' + esc(i.img) + '" alt="" loading="lazy"></a>' +
      '<div class="pf-card__body">' +
        '<p class="pf-card__code">' + esc(code) + "</p>" +
        '<h3 class="pf-card__title"><a href="produkt-' + i.slug + '.html">' + esc(i.name) + "</a></h3>" +
        '<dl class="pf-card__spec">' + spec.map(function (s) { return "<div><dt>" + s[0] + ":</dt><dd>" + esc(s[1]) + "</dd></div>"; }).join("") + "</dl>" +
        '<p class="pf-card__sub">' + sub.map(esc).join("<br>") + "</p>" +
        (i.x.feats.length ? '<ul class="pf-card__feats">' + i.x.feats.map(function (f) { return '<li title="' + FEATS[f][0] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + FEATS[f][1] + '</svg><span class="sr-only">' + FEATS[f][0] + "</span></li>"; }).join("") + "</ul>" : "") +
        '<a class="pf-card__more" href="produkt-' + i.slug + '.html">' + arrow + t("Mehr erfahren", "Read more") + "</a>" +
        '<div class="pf-card__btns">' +
          (ds ? '<a class="pf-btn" href="' + ds + '" target="_blank" rel="noopener">' + t("Datenblatt", "Datasheet") + ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a>' : '<a class="pf-btn" href="produkt-' + i.slug + '.html#produkt-interaktiv">' + t("Konfigurieren", "Configure") + "</a>") +
          '<a class="pf-btn" href="kontakt.html?produkt=' + encodeURIComponent(code) + '">' + t("Angebot anfordern", "Get quote") + "</a>" +
        "</div>" +
      "</div></article>";
  }

  function render() {
    var res = items.filter(match);
    $("[data-grid]").innerHTML = res.slice(0, shown).map(card).join("");
    var prods = res.map(function (i) { return i.slug; }).filter(function (s, n, a) { return a.indexOf(s) === n; }).length;
    $("[data-count]").textContent = prods + " " + (prods === 1 ? t("Produkt", "product") : t("Produkte", "products")) + " · " + res.length + " " + t("Ausführungen", "versions") + (res.length > shown ? " · " + t("angezeigt: ", "showing ") + shown : "");
    $("[data-more]").hidden = res.length <= shown;
  }
  $("[data-more]").addEventListener("click", function () { shown += PAGE; render(); });
  if (k) setTimeout(function () { var sec = root.closest("section"); if (sec) sec.scrollIntoView(); }, 50);
  render();
})();
