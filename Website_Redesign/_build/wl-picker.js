// Tools-Seite: "Welche Wellenlänge brauchen Sie?" – Schieberegler 405–905 nm, Laserlinie wechselt die Farbe,
// darunter die BLAU-Produkte mit dieser Wellenlänge (Daten aus assets/finder-data.js, beim Erzeugen eingebettet).
// Stile: assets/wl-picker.css; Bedienung: assets/wl-picker.js (nur auf tools.html eingebunden). Läuft nach tools-page.js.
// Aufruf: node _build/wl-picker.js (Redesign + Testordner, DE + EN; beliebig oft) – entfernt ihn außerdem von der Startseite
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));

function products(root) {
  global.window = {};
  delete require.cache[require.resolve(path.join(root, "assets", "finder-data.js"))];
  require(path.join(root, "assets", "finder-data.js"));
  return window.BLAU_FINDER.products.filter((p) => p.wls && p.wls.length).map((p) => ({ s: p.slug, n: p.name, e: p.nameEN || p.name, c: Object.keys(p.combos || {}).length ? p.combos : Object.fromEntries(p.wls.map((w) => [w, -1])) }));
}

const T = {
  de: { kick: "Wellenlängen", h: "Welche Wellenlänge brauchen Sie?", p: "Ziehen Sie den Regler – die Laserlinie zeigt die Farbe, darunter sehen Sie, welche BLAU-Module es damit gibt.",
    label: "Wellenlänge wählen", avail: "Erhältlich mit dieser Wellenlänge", upto: "bis", cfg: "Im Konfigurator zusammenstellen", ir: "Für das Auge unsichtbar – hier nur angedeutet",
    bands: { v: ["Violett", "Kurze Wellenlänge für sehr feine Linien – geeignet z. B. für glänzende oder glühende Metalloberflächen."],
      b: ["Blau", "Feine, scharfe Linien – geeignet z. B. für glänzende oder glühende Metalloberflächen."],
      g: ["Grün", "Für das menschliche Auge besonders hell – gut sichtbar beim Positionieren und Ausrichten."],
      r: ["Rot", "Der Klassiker für Bildverarbeitung und Ausrichtung – passt zu vielen Kamerasensoren."],
      ir: ["Infrarot", "Unsichtbar für das Auge – ideal, wenn das Licht Menschen oder Prozesse nicht stören soll."] },
    aria: "Ein Lasermodul projiziert eine Laserlinie in der gewählten Farbe auf ein Werkstück" },
  en: { kick: "Wavelengths", h: "Which wavelength do you need?", p: "Move the slider – the laser line shows the colour, and below you can see which BLAU modules offer it.",
    label: "Choose wavelength", avail: "Available at this wavelength", upto: "up to", cfg: "Build it in the configurator", ir: "Invisible to the eye – only suggested here",
    bands: { v: ["Violet", "Short wavelength for very fine lines – suitable e.g. for shiny or glowing metal surfaces."],
      b: ["Blue", "Fine, sharp lines – suitable e.g. for shiny or glowing metal surfaces."],
      g: ["Green", "Especially bright to the human eye – easy to see for positioning and alignment."],
      r: ["Red", "The classic for machine vision and alignment – matches many camera sensors."],
      ir: ["Infrared", "Invisible to the eye – ideal when the light must not disturb people or processes."] },
    aria: "A laser module projects a laser line in the selected colour onto a workpiece" },
};

function section(lang, all) {
  const t = T[lang], prods = all.map((p) => ({ s: p.s, n: lang === "en" ? p.e : p.n, c: p.c }));
  const wls = [...new Set(prods.flatMap((p) => Object.keys(p.c).map(Number)))].sort((a, b) => a - b);
  const start = wls.indexOf(660) >= 0 ? wls.indexOf(660) : 0;
  const data = { wls, prods, t: { bands: t.bands, avail: t.avail, upto: t.upto, ir: t.ir } };
  const line = "70,300 240,300 240,276 360,276 360,300 530,300";
  return `<!-- wl-picker:start -->
  <section class="section c-wl" id="wellenlaenge" aria-labelledby="wl-title">
    <div class="wrap">
      <div class="section-head"><p class="eyebrow">${t.kick}</p><h2 id="wl-title">${t.h}</h2><p class="lead">${t.p}</p></div>
      <div class="c-wl__box" data-wl style="--wl:#ff2a00">
        <div class="c-wl__scene">
          <svg class="wl-svg" viewBox="0 0 600 380" role="img" aria-label="${t.aria}"><defs>
            <linearGradient id="wl-fan" x1="0" y1="0" x2="0" y2="1"><stop class="wl-s1" offset="0"/><stop class="wl-s2" offset="1"/></linearGradient>
            <radialGradient id="wl-amb" cx=".5" cy=".85" r=".6"><stop class="wl-s3" offset="0"/><stop offset="1" stop-color="#0b1622" stop-opacity="0"/></radialGradient></defs>
            <rect width="600" height="380" fill="#0b1622"/><rect width="600" height="380" fill="url(#wl-amb)"/>
            <path class="wl-grid" d="${Array.from({ length: 11 }, (_, i) => `M${i * 60},0 V380`).join(" ")} ${Array.from({ length: 7 }, (_, i) => `M0,${i * 60} H600`).join(" ")}"/>
            <polygon class="wl-plate" points="40,288 560,288 600,350 0,350"/><polygon class="wl-plate-e" points="0,350 600,350 600,362 0,362"/>
            <polygon class="wl-blk" points="240,276 360,276 364,300 236,300"/><polygon class="wl-blk-f" points="236,300 364,300 364,306 236,306"/>
            <polygon class="wl-fan" fill="url(#wl-fan)" points="300,104 ${line}"/>
            <polyline class="wl-glow" points="${line}"/><polyline class="wl-line" points="${line}"/>
            <g class="wl-mod"><path d="M300,0 V40" class="wl-cable"/><rect x="286" y="38" width="28" height="56" rx="4" class="wl-body"/><rect x="283" y="86" width="34" height="14" rx="3" class="wl-ring"/><ellipse cx="300" cy="102" rx="8" ry="3" class="wl-ap"/></g>
          </svg>
          <p class="c-wl__ir" hidden>${t.ir}</p>
        </div>
        <div class="c-wl__ctl">
          <p class="c-wl__val"><b data-nm>660</b> <span>nm</span></p>
          <p class="c-wl__band"><span class="c-wl__dot"></span><b data-band></b></p>
          <p class="c-wl__hint" data-hint></p>
          <label class="c-wl__lab" for="wl-range">${t.label}</label>
          <input class="c-wl__range" id="wl-range" type="range" min="0" max="${wls.length - 1}" step="1" value="${start}">
          <div class="c-wl__ticks" aria-hidden="true">${wls.map((w) => `<span>${w}</span>`).join("")}</div>
          <p class="c-wl__avail" data-avail-h></p>
          <ul class="c-wl__prods" data-prods aria-live="polite"></ul>
          <a class="link-arrow c-wl__cfg" href="konfigurator.html">${t.cfg} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
    </div>
    <script type="application/json" class="c-wl__data">${JSON.stringify(data)}</script>
  </section>
  <!-- wl-picker:end -->`;
}

const CARD = {
  de: `<a class="tool" href="#wellenlaenge"><h3>Wellenlängen-Regler</h3><p>Farbe der Laserlinie von 405 bis 905 nm ansehen – mit allen BLAU-Modulen je Wellenlänge.</p><span class="link-arrow">Ausprobieren <svg aria-hidden="true"><use href="#i-arrow"/></svg></span></a>`,
  en: `<a class="tool" href="#wellenlaenge"><h3>Wavelength slider</h3><p>See the laser line colour from 405 to 905 nm – with all BLAU modules per wavelength.</p><span class="link-arrow">Try it <svg aria-hidden="true"><use href="#i-arrow"/></svg></span></a>`,
};
const V = "2026120411";
let n = 0;
for (const root of ROOTS) {
  const prods = products(root);
  for (const [dir, lang] of [["", "de"], ["en", "en"]]) {
    const A = lang === "en" ? "../assets/" : "assets/";
    // 1) von der Startseite entfernen (frühere Fassung)
    const home = path.join(root, dir, "index.html");
    let hh = fs.readFileSync(home, "utf8");
    const hb = hh;
    hh = hh.replace(/\n*\s*<!-- wl-picker:start -->[\s\S]*?<!-- wl-picker:end -->/, "");
    if (hh !== hb) fs.writeFileSync(home, hh);
    // 2) auf der Tools-Seite einbauen (nach "Auf dieser Website")
    const file = path.join(root, dir, "tools.html");
    let h = fs.readFileSync(file, "utf8");
    const sec = section(lang, prods);
    if (h.includes("<!-- wl-picker:start -->")) h = h.replace(/<!-- wl-picker:start -->[\s\S]*?<!-- wl-picker:end -->/, sec);
    else {
      const re = /(<section class="section" aria-labelledby="own-title">[\s\S]*?<\/section>)/;
      if (!re.test(h)) throw new Error("Tools-Abschnitt nicht gefunden: " + file);
      h = h.replace(re, `$1\n\n  ${sec}`);
    }
    if (!h.includes(`href="#wellenlaenge"`)) h = h.replace(/(<div class="tool-grid tools-own[^"]*">[\s\S]*?<\/a>)/, `$1\n        ${CARD[lang]}`);
    if (!h.includes("wl-picker.css")) h = h.replace(/(<link rel="stylesheet" href="[^"]*styles\.css[^"]*">)/, `$1\n  <link rel="stylesheet" href="${A}wl-picker.css?v=${V}">`);
    if (!h.includes("wl-picker.js")) h = h.replace(/(<script src="[^"]*search\.js[^"]*" defer><\/script>)/, `$1\n<script src="${A}wl-picker.js?v=${V}" defer></script>`);
    fs.writeFileSync(file, h); n++;
  }
}
console.log("Wellenlängen-Regler auf der Tools-Seite eingebaut in", n, "Seiten");
