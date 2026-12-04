// Startseite: "Was steckt in einem Lasermodul?" – schematische Explosionsansicht (MVnano, Ø 11,5 × 54 mm), per Scrollen gesteuert.
// Teile: Kabel/Endkappe, Treiberelektronik, Laserdiode, Fokusoptik, Powell-Linse, Frontfenster, Gehäuse.
// Stile: assets/home-calm.css ("Explosionsansicht"); Scroll-Steuerung: assets/home-video.js
// Aufruf: node _build/explode.js (Redesign + Testordner, DE + EN; beliebig oft) – steht nach den Laser-Szenen
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));

const T = {
  de: { kick: "Im Inneren", h: "Was steckt in einem Lasermodul?", p: "Scrollen Sie weiter – das MVnano zerlegt sich in seine Bauteile.", note: "Schematische Darstellung, nicht maßstabsgetreu.",
    caps: ["MVnano – Ø 11,5 × 54 mm", "Sieben Bauteile, präzise ausgerichtet", "Aus der Diode wird eine gleichmäßige Laserlinie"],
    parts: [["Anschlusskabel", "mit dichter Endkappe"], ["Treiberelektronik", "regelt Strom und Leistung"], ["Laserdiode", "im Halter justiert"], ["Fokusoptik", "verstellbar oder fix"], ["Powell-Linse", "aus eigener Fertigung"], ["Frontfenster", "staub- und spritzwassergeschützt"], ["Gehäuse", "Ø 11,5 × 54 mm"]],
    aria: "Schematische Explosionsansicht eines MVnano-Lasermoduls mit sieben Bauteilen", cta: "MVnano ansehen" },
  en: { kick: "Inside", h: "What’s inside a laser module?", p: "Keep scrolling – the MVnano comes apart into its components.", note: "Schematic illustration, not to scale.",
    caps: ["MVnano – Ø 11.5 × 54 mm", "Seven components, precisely aligned", "From diode to a uniform laser line"],
    parts: [["Connection cable", "with sealed end cap"], ["Driver electronics", "controls current and power"], ["Laser diode", "aligned in its mount"], ["Focus optics", "adjustable or fixed"], ["Powell lens", "made in-house"], ["Front window", "dust and splash-proof"], ["Housing", "Ø 11.5 × 54 mm"]],
    aria: "Schematic exploded view of an MVnano laser module with seven components", cta: "View MVnano" },
};
// Verschiebung im zerlegten Zustand (dx, dy) und Beschriftungsposition (x, y, Ankerpunkt am Bauteil)
const P = [
  { id: "rear", dx: -150, dy: 0, lx: 90, ly: 350, ay: 247 },
  { id: "pcb", dx: -70, dy: 0, lx: 290, ly: 400, ay: 244 },
  { id: "diode", dx: 0, dy: 0, lx: 492, ly: 350, ay: 255 },
  { id: "focus", dx: 80, dy: 0, lx: 645, ly: 400, ay: 258 },
  { id: "powell", dx: 150, dy: 0, lx: 765, ly: 350, ay: 250 },
  { id: "front", dx: 200, dy: 0, lx: 945, ly: 400, ay: 272 },
  { id: "hous", dx: 0, dy: -150, lx: 830, ly: 62, ay: 0 },
];

function art() {
  const y = 220;
  return {
    rear: `<path class="ex-cable" d="M-20,${y + 6} C60,${y + 6} 120,${y} 196,${y}"/><path class="ex-gland" d="M190,${y - 22} L226,${y - 32} L226,${y + 32} L190,${y + 22} Z"/><rect class="ex-metal" x="225" y="${y - 42}" width="42" height="84" rx="6"/><path class="ex-hl" d="M229,${y - 34} H263"/>`,
    pcb: `<rect class="ex-pcb" x="280" y="${y - 24}" width="160" height="48" rx="3"/><rect class="ex-chip" x="300" y="${y - 14}" width="34" height="28" rx="2"/><rect class="ex-chip" x="346" y="${y - 10}" width="22" height="20" rx="2"/><rect class="ex-chip ex-chip--s" x="380" y="${y - 16}" width="14" height="10" rx="1"/><rect class="ex-chip ex-chip--s" x="380" y="${y + 6}" width="14" height="10" rx="1"/><path class="ex-trace" d="M334,${y} H346 M368,${y} H380 M394,${y - 11} H430 M394,${y + 11} H430 M286,${y - 18} H296"/><circle class="ex-gold" cx="430" cy="${y - 11}" r="3"/><circle class="ex-gold" cx="430" cy="${y + 11}" r="3"/>`,
    diode: `<path class="ex-pin" d="M440,${y - 8} H452 M440,${y + 8} H452"/><rect class="ex-mount" x="452" y="${y - 35}" width="66" height="70" rx="5"/><path class="ex-hl" d="M457,${y - 28} H513"/><rect class="ex-can" x="516" y="${y - 15}" width="20" height="30" rx="4"/><circle class="ex-led" cx="536" cy="${y}" r="4"/>`,
    focus: `<rect class="ex-metal" x="545" y="${y - 38}" width="40" height="76" rx="5"/><ellipse class="ex-glass" cx="565" cy="${y}" rx="9" ry="28"/><path class="ex-hl" d="M549,${y - 31} H581"/>`,
    powell: `<path class="ex-powell" d="M603,${y - 30} L630,${y - 30} L630,${y + 30} L603,${y + 30} Q588,${y} 603,${y - 30} Z"/><path class="ex-hl ex-hl--g" d="M606,${y - 24} L626,${y - 24}"/>`,
    front: `<rect class="ex-metal" x="735" y="${y - 52}" width="40" height="104" rx="7"/><rect class="ex-glass" x="766" y="${y - 30}" width="9" height="60" rx="2"/><path class="ex-hl" d="M740,${y - 44} H770"/>`,
    hous: `<rect class="ex-tube" x="265" y="${y - 50}" width="472" height="100" rx="8" fill="url(#ex-tube)"/><path class="ex-tube-hl" d="M275,${y - 36} H727"/><g class="ex-thread">${Array.from({ length: 9 }, (_, i) => `<path d="M${690 + i * 5},${y - 50} V${y + 50}"/>`).join("")}</g><text class="ex-brand" x="300" y="${y + 6}">FLEXPOINT® MVnano</text>`,
  };
}

function section(lang) {
  const t = T[lang], A = art();
  const parts = P.map((p) => `<g class="ex-part" data-part="${p.id}" data-dx="${p.dx}" data-dy="${p.dy}">${A[p.id]}</g>`);
  // Reihenfolge: Strahl unten, Innenteile, Gehäuse drüber, Frontkappe zuletzt
  const order = ["rear", "pcb", "diode", "focus", "powell", "hous", "front"];
  const byId = Object.fromEntries(P.map((p, i) => [p.id, parts[i]]));
  const labels = P.map((p, i) => {
    const [a, b] = t.parts[i], n = i + 1, top = p.id === "hous";
    const lead = top ? `<path class="ex-lead" d="M${p.lx - 52},${p.ly + 2} H744"/>` : `<path class="ex-lead" d="M${p.lx},${p.ly - 26} V${p.ay + 10}"/>`;
    const anchor = top ? "start" : "middle", tx = top ? p.lx - 14 : p.lx;
    return `<g class="ex-lab" style="--k:${i}">${lead}<circle class="ex-num" cx="${top ? p.lx - 36 : p.lx}" cy="${top ? p.ly + 2 : p.ly - 12}" r="15"/><text class="ex-numt" x="${top ? p.lx - 36 : p.lx}" y="${top ? p.ly + 7 : p.ly - 7}" text-anchor="middle">${n}</text>` +
      `<text class="ex-t" x="${top ? tx + 8 : tx}" y="${top ? p.ly + 8 : p.ly + 20}" text-anchor="${anchor}"><tspan class="ex-t1">${a}</tspan><tspan class="ex-t2" x="${top ? tx + 8 : tx}" dy="19">${b}</tspan></text></g>`;
  }).join("");
  return `<!-- explode:start -->
  <section class="c-exp" aria-labelledby="exp-title">
    <div class="c-exp__stage">
      <div class="wrap c-exp__in">
        <div class="c-exp__head"><p class="c-kicker">${t.kick}</p><h2 class="c-h2" id="exp-title">${t.h}</h2><p>${t.p}</p></div>
        <div class="c-exp__fig">
          <svg class="ex-svg" viewBox="0 0 1000 460" role="img" aria-label="${t.aria}"><defs>
            <linearGradient id="ex-tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a78bd"/><stop offset=".28" stop-color="#0b4d8c"/><stop offset=".7" stop-color="#003d74"/><stop offset="1" stop-color="#002448"/></linearGradient>
            <linearGradient id="ex-fan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00cdda" stop-opacity=".6"/><stop offset="1" stop-color="#00cdda" stop-opacity="0"/></linearGradient>
          </defs>
            <polygon class="ex-fan" fill="url(#ex-fan)" points="630,220 1000,110 1000,330"/>
            <line class="ex-beam" x1="536" y1="220" x2="603" y2="220"/>
            ${order.map((id) => byId[id]).join("\n            ")}
            ${labels}
          </svg>
          <p class="c-exp__cap" aria-live="polite"><span data-cap>${t.caps[0]}</span></p>
          <ol class="c-exp__legend">${t.parts.map(([a, b]) => `<li><b>${a}</b> – ${b}</li>`).join("")}</ol>
          <div class="c-exp__bar" aria-hidden="true"><span></span></div>
        </div>
        <p class="c-exp__foot"><small>${t.note}</small> <a class="link-arrow" href="produkt-mvnano.html">${t.cta} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a></p>
      </div>
    </div>
    <script type="application/json" class="c-exp__caps">${JSON.stringify(t.caps)}</script>
  </section>
  <!-- explode:end -->`;
}

let n = 0;
for (const root of ROOTS) {
  for (const [rel, lang] of [["index.html", "de"], ["en/index.html", "en"]]) {
    const file = path.join(root, rel);
    let h = fs.readFileSync(file, "utf8");
    const sec = section(lang);
    if (h.includes("<!-- explode:start -->")) h = h.replace(/<!-- explode:start -->[\s\S]*?<!-- explode:end -->/, sec);
    else {
      if (!h.includes("<!-- laser-scenes:end -->")) throw new Error("Laser-Szenen fehlen: " + file);
      h = h.replace("<!-- laser-scenes:end -->", `<!-- laser-scenes:end -->\n\n  ${sec}`);
    }
    fs.writeFileSync(file, h); n++;
  }
}
console.log("Explosionsansicht eingebaut in", n, "Seiten");
