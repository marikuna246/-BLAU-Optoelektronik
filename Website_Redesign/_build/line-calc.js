// Tools-Seite: "Wie lang wird meine Laserlinie?" – Linienlänge aus Arbeitsabstand und Öffnungswinkel (L = 2 · d · tan(α/2))
// und umgekehrt: nötiger Öffnungswinkel für eine gewünschte Linienlänge (mit nächstem BLAU-Standardwinkel).
// Winkel und Produkte aus assets/finder-data.js (beim Erzeugen eingebettet).
// Stile: assets/line-calc.css; Bedienung: assets/line-calc.js (nur auf tools.html). Läuft nach tools-page.js und wl-picker.js.
// Aufruf: node _build/line-calc.js (Redesign + Testordner, DE + EN; beliebig oft)
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));
const V = "2026120412";

function products(root) {
  global.window = {};
  const f = path.join(root, "assets", "finder-data.js");
  delete require.cache[require.resolve(f)]; require(f);
  return window.BLAU_FINDER.products.filter((p) => p.type === "line" && p.angles && p.angles.length).map((p) => ({ s: p.slug, n: p.name, e: p.nameEN || p.name, a: p.angles }));
}

const T = {
  de: { kick: "Linienlänge", h: "Wie lang wird meine Laserlinie?", p: "Geben Sie Arbeitsabstand und Öffnungswinkel ein – oder umgekehrt die gewünschte Linienlänge.",
    m1: "Linienlänge berechnen", m2: "Öffnungswinkel berechnen", dist: "Arbeitsabstand", ang: "Öffnungswinkel", len: "Gewünschte Linienlänge",
    resL: "Linienlänge", resA: "Nötiger Öffnungswinkel", std: "Nächster BLAU-Standardwinkel", gives: "ergibt", with: "Module mit diesem Winkel",
    note: "Näherung: L = 2 · d · tan(α/2). Die nutzbare Linienlänge hängt auch von Optik und Homogenität ab – wir beraten Sie gern.", none: "Größer als unsere Standardwinkel – sprechen Sie uns an.", cta: "Beratung anfragen",
    aria: "Zeichnung: Lasermodul mit Lichtfächer, Arbeitsabstand und Linienlänge", card: ["Linienlängen-Rechner", "Linienlänge aus Abstand und Öffnungswinkel berechnen – oder den passenden Winkel finden.", "Berechnen"] },
  en: { kick: "Line length", h: "How long will my laser line be?", p: "Enter working distance and fan angle – or the line length you need.",
    m1: "Calculate line length", m2: "Calculate fan angle", dist: "Working distance", ang: "Fan angle", len: "Required line length",
    resL: "Line length", resA: "Required fan angle", std: "Nearest BLAU standard angle", gives: "gives", with: "Modules with this angle",
    note: "Approximation: L = 2 · d · tan(α/2). The usable line length also depends on optics and homogeneity – we are happy to advise.", none: "Larger than our standard angles – please contact us.", cta: "Ask for advice",
    aria: "Drawing: laser module with light fan, working distance and line length", card: ["Line length calculator", "Calculate line length from distance and fan angle – or find the right angle.", "Calculate"] },
};

function section(lang, all) {
  const t = T[lang];
  const prods = all.map((p) => ({ s: p.s, n: lang === "en" ? p.e : p.n, a: p.a }));
  const angles = [...new Set(prods.flatMap((p) => p.a))].sort((a, b) => a - b);
  const data = { angles, prods, t: { gives: t.gives, none: t.none } };
  const ai = Math.max(0, angles.indexOf(45));
  return `<!-- line-calc:start -->
  <section class="section section--panel c-lc" id="linienlaenge" aria-labelledby="lc-title">
    <div class="wrap">
      <div class="section-head"><p class="eyebrow">${t.kick}</p><h2 id="lc-title">${t.h}</h2><p class="lead">${t.p}</p></div>
      <div class="lc-box" data-lc>
        <div class="lc-scene">
          <svg class="lc-svg" viewBox="0 0 600 380" role="img" aria-label="${t.aria}"><defs>
            <linearGradient id="lc-fan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00cdda" stop-opacity=".55"/><stop offset="1" stop-color="#00cdda" stop-opacity=".12"/></linearGradient></defs>
            <rect width="600" height="380" fill="#0b1622"/>
            <path class="lc-grid" d="${Array.from({ length: 11 }, (_, i) => `M${i * 60},0 V380`).join(" ")} ${Array.from({ length: 7 }, (_, i) => `M0,${i * 60} H600`).join(" ")}"/>
            <rect class="lc-surf" x="0" y="320" width="600" height="60"/>
            <polygon class="lc-fan" fill="url(#lc-fan)" points="300,72 100,320 500,320"/>
            <line class="lc-glow" x1="100" y1="320" x2="500" y2="320"/><line class="lc-line" x1="100" y1="320" x2="500" y2="320"/>
            <path class="lc-arc" d=""/><text class="lc-at" x="300" y="128" text-anchor="middle"></text>
            <g class="lc-dim lc-dim--d"><line x1="560" y1="72" x2="560" y2="320"/><path d="M552,72 H568 M552,320 H568"/><text class="lc-dt" x="548" y="200" text-anchor="end"></text></g>
            <g class="lc-dim lc-dim--l"><line class="lc-ll" x1="100" y1="348" x2="500" y2="348"/><path class="lc-lt" d=""/><text class="lc-lx" x="300" y="370" text-anchor="middle"></text></g>
            <g><path d="M300,0 V16" class="lc-cable"/><rect x="286" y="14" width="28" height="46" rx="4" class="lc-body"/><rect x="283" y="56" width="34" height="12" rx="3" class="lc-ring"/><ellipse cx="300" cy="70" rx="8" ry="3" class="lc-ap"/></g>
          </svg>
        </div>
        <div class="lc-ctl">
          <div class="lc-tabs" role="tablist" aria-label="${t.kick}">
            <button type="button" role="tab" id="lc-t1" aria-selected="true" aria-controls="lc-p" data-mode="len">${t.m1}</button>
            <button type="button" role="tab" id="lc-t2" aria-selected="false" aria-controls="lc-p" data-mode="ang" tabindex="-1">${t.m2}</button>
          </div>
          <div id="lc-p" role="tabpanel" aria-labelledby="lc-t1">
            <div class="lc-field"><label for="lc-d">${t.dist}</label><div class="lc-row"><input id="lc-d" type="range" min="20" max="2000" step="10" value="300"><span class="lc-num"><input id="lc-dn" type="number" min="1" max="10000" step="1" value="300" aria-label="${t.dist} (mm)"> mm</span></div></div>
            <div class="lc-field" data-f="ang"><label for="lc-a">${t.ang}</label><div class="lc-row"><input id="lc-a" type="range" min="0" max="${angles.length - 1}" step="1" value="${ai}"><output class="lc-out" id="lc-ao" for="lc-a">${angles[ai]}°</output></div>
              <div class="lc-ticks" aria-hidden="true">${angles.map((a) => `<span>${a}°</span>`).join("")}</div></div>
            <div class="lc-field" data-f="len" hidden><label for="lc-l">${t.len}</label><div class="lc-row"><input id="lc-l" type="range" min="10" max="4000" step="10" value="500"><span class="lc-num"><input id="lc-ln" type="number" min="1" max="20000" step="1" value="500" aria-label="${t.len} (mm)"> mm</span></div></div>
            <div class="lc-res" aria-live="polite">
              <p class="lc-rl" data-rl>${t.resL}</p><p class="lc-rv"><b data-rv>–</b></p>
              <p class="lc-std" data-std hidden>${t.std}: <b data-sv></b></p>
            </div>
            <p class="lc-wh">${t.with}</p>
            <ul class="lc-prods" data-prods></ul>
            <p class="lc-note">${t.note}</p>
            <a class="link-arrow" href="kontakt.html">${t.cta} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </div>
        </div>
      </div>
    </div>
    <script type="application/json" class="lc-data">${JSON.stringify({ ...data, rl: t.resL, ra: t.resA })}</script>
  </section>
  <!-- line-calc:end -->`;
}

let n = 0;
for (const root of ROOTS) {
  const prods = products(root);
  for (const [dir, lang] of [["", "de"], ["en", "en"]]) {
    const A = lang === "en" ? "../assets/" : "assets/", t = T[lang];
    const file = path.join(root, dir, "tools.html");
    let h = fs.readFileSync(file, "utf8");
    const sec = section(lang, prods);
    if (h.includes("<!-- line-calc:start -->")) h = h.replace(/<!-- line-calc:start -->[\s\S]*?<!-- line-calc:end -->/, sec);
    else if (h.includes("<!-- wl-picker:end -->")) h = h.replace("<!-- wl-picker:end -->", `<!-- wl-picker:end -->\n\n  ${sec}`);
    else {
      const re = /(<section class="section" aria-labelledby="own-title">[\s\S]*?<\/section>)/;
      if (!re.test(h)) throw new Error("Tools-Abschnitt nicht gefunden: " + file);
      h = h.replace(re, `$1\n\n  ${sec}`);
    }
    const card = `<a class="tool" href="#linienlaenge"><h3>${t.card[0]}</h3><p>${t.card[1]}</p><span class="link-arrow">${t.card[2]} <svg aria-hidden="true"><use href="#i-arrow"/></svg></span></a>`;
    if (!h.includes('href="#linienlaenge"')) h = h.replace(/(<div class="tool-grid tools-own[^"]*">[\s\S]*?)(\n      <\/div>)/, `$1\n        ${card}$2`);
    if (!h.includes("line-calc.css")) h = h.replace(/(<link rel="stylesheet" href="[^"]*styles\.css[^"]*">)/, `$1\n  <link rel="stylesheet" href="${A}line-calc.css?v=${V}">`);
    if (!h.includes("line-calc.js")) h = h.replace(/(<script src="[^"]*search\.js[^"]*" defer><\/script>)/, `$1\n<script src="${A}line-calc.js?v=${V}" defer></script>`);
    fs.writeFileSync(file, h); n++;
  }
}
console.log("Linienlängen-Rechner eingebaut in", n, "Seiten");
