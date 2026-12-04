// Startseite: Abschnitt "Was unsere Laser leisten" mit drei animierten Laser-Illustrationen (SVG + CSS, kein Video).
// Szenen: 1) Machine Vision – Laserlinie fährt über Stufen-Bauteil, Monitor zeichnet Profil
//         2) Positionieren – Werkstück gleitet an die Laserlinie, Haken erscheint
//         3) Powell-Linse – Vorher/Nachher: Gauß-Helligkeit vs. gleichmäßige Linie
// Stile: assets/home-calm.css (Abschnitt "Laser-Szenen"); Start/Stopp beim Sichtbarwerden: assets/home-video.js
// Aufruf: node _build/laser-scenes.js (Redesign + Testordner, DE + EN; beliebig oft)
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));

const C30 = 0.8660254, f = (n) => Math.round(n * 10) / 10;
function iso(s, ox, oy) {
  const P = (x, y, z) => [ox + (x - y) * C30 * s, oy + (x + y) * 0.5 * s - z * s];
  const pts = (...a) => a.map((p) => P(...p).map(f).join(",")).join(" ");
  const d = (x, y, z) => [f(x * C30 * s - y * C30 * s), f((x + y) * 0.5 * s - z * s)]; // Verschiebung
  return { P, pts, d };
}
const poly = (points, cls, extra = "") => `<polygon class="${cls}" points="${points}"${extra}/>`;

// ---------- Szene 1: Machine Vision ----------
function scene1(L) {
  const { P, pts, d } = iso(21, 168, 122);
  const X0 = 1.5, X1 = 8.5, H = [2.2, 1.4, 0.6], T = 0.45;
  const plate = poly(pts([0, 0, 0], [10, 0, 0], [10, 6.4, 0], [0, 6.4, 0]), "ls-top") +
    poly(pts([10, 0, 0], [10, 6.4, 0], [10, 6.4, -T], [10, 0, -T]), "ls-sx") +
    poly(pts([0, 6.4, 0], [10, 6.4, 0], [10, 6.4, -T], [0, 6.4, -T]), "ls-sy");
  const y = [0, 2, 4, 6];
  let block = "";
  for (let i = 0; i < 3; i++) {
    block += poly(pts([X0, y[i], H[i]], [X1, y[i], H[i]], [X1, y[i + 1], H[i]], [X0, y[i + 1], H[i]]), "ls-btop");
    const lo = i < 2 ? H[i + 1] : 0;
    block += poly(pts([X0, y[i + 1], lo], [X1, y[i + 1], lo], [X1, y[i + 1], H[i]], [X0, y[i + 1], H[i]]), "ls-by");
  }
  block += poly(pts([X1, 0, 0], [X1, 0, H[0]], [X1, 2, H[0]], [X1, 2, H[1]], [X1, 4, H[1]], [X1, 4, H[2]], [X1, 6, H[2]], [X1, 6, 0]), "ls-bx");
  // Laserlinie + Fächer bei x = xs (Gruppe wird per CSS verschoben)
  const xs = 2.1, xe = 7.9, prof = [[xs, 0, H[0]], [xs, 2, H[0]], [xs, 2, H[1]], [xs, 4, H[1]], [xs, 4, H[2]], [xs, 6, H[2]]];
  const A = P(xs, 3, 6.6);
  const line = prof.map((p) => P(...p).map(f).join(",")).join(" ");
  const [dx, dy] = d(xe - xs, 0, 0);
  const mod = `<g class="ls-mod"><path class="ls-cable" d="M${f(A[0])},${f(A[1] - 46)} C${f(A[0])},${f(A[1] - 70)} ${f(A[0] + 40)},${f(A[1] - 60)} ${f(A[0] + 52)},${f(A[1] - 96)}"/>
      <rect x="${f(A[0] - 9)}" y="${f(A[1] - 46)}" width="18" height="40" rx="3" class="ls-body"/><ellipse cx="${f(A[0])}" cy="${f(A[1] - 46)}" rx="9" ry="3.4" class="ls-cap"/>
      <rect x="${f(A[0] - 10.5)}" y="${f(A[1] - 12)}" width="21" height="9" rx="2" class="ls-ring"/><ellipse cx="${f(A[0])}" cy="${f(A[1] - 2.5)}" rx="5" ry="2" class="ls-ap"/></g>`;
  const scan = `<g class="ls1-scan" style="--dx:${dx}px;--dy:${dy}px">
      <polygon class="ls-fan" fill="url(#ls1-fan)" points="${f(A[0])},${f(A[1] - 2)} ${line}"/>
      <polyline class="ls-glow" points="${line}"/><polyline class="ls-beam" points="${line}"/>${mod}</g>`;
  // Monitor (oben links) mit Profil, das sich zeichnet
  const mon = `<g class="ls-mon"><rect x="12" y="12" width="128" height="86" rx="9" class="ls-screen"/>
      <path class="ls-grid" d="M24 40H128M24 60H128M24 80H128M50 24V90M76 24V90M102 24V90"/>
      <polyline class="ls1-prof" pathLength="100" points="24,40 56,40 56,60 90,60 90,80 128,80"/><circle class="ls1-dot" r="3.2" cx="0" cy="0"/>
      <rect x="62" y="98" width="28" height="8" class="ls-stand"/><rect x="50" y="105" width="52" height="5" rx="2.5" class="ls-stand"/></g>`;
  // Kamera (oben rechts), Blick auf die Messzone
  const M = P(5, 3, 1.4);
  const cam = `<g class="ls-cam"><path class="ls-sight" d="M340,92 L${f(M[0])},${f(M[1])}"/><rect x="326" y="56" width="44" height="30" rx="5" class="ls-body"/><rect x="334" y="50" width="16" height="7" rx="2" class="ls-body"/>
      <circle cx="340" cy="86" r="9" class="ls-lens"/><circle cx="340" cy="86" r="4" class="ls-ap"/></g>`;
  return svg("ls1", L.s1, `<linearGradient id="ls1-fan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00cdda" stop-opacity=".55"/><stop offset="1" stop-color="#00cdda" stop-opacity=".08"/></linearGradient>`,
    plate + block + cam + scan + mon);
}

// ---------- Szene 2: Positionieren ----------
function scene2(L) {
  const { P, pts, d } = iso(20, 196, 126);
  const T = 0.45, ly = 3.2;
  const plate = poly(pts([0, 0, 0], [10, 0, 0], [10, 7, 0], [0, 7, 0]), "ls-top") +
    poly(pts([10, 0, 0], [10, 7, 0], [10, 7, -T], [10, 0, -T]), "ls-sx") +
    poly(pts([0, 7, 0], [10, 7, 0], [10, 7, -T], [0, 7, -T]), "ls-sy");
  // Markierungen auf der Platte
  const marks = [1.5, 3, 4.5, 6, 7.5, 9].map((x) => `<line class="ls-mark" x1="${f(P(x, ly - .25, 0)[0])}" y1="${f(P(x, ly - .25, 0)[1])}" x2="${f(P(x, ly + .25, 0)[0])}" y2="${f(P(x, ly + .25, 0)[1])}"/>`).join("");
  const a = P(0.4, ly, 0), b = P(9.6, ly, 0), A = P(5, ly, 6.9);
  const line = `${f(a[0])},${f(a[1])} ${f(b[0])},${f(b[1])}`;
  const beam = `<polygon class="ls-fan ls2-fan" fill="url(#ls2-fan)" points="${f(A[0])},${f(A[1] - 2)} ${line}"/><polyline class="ls-glow ls2-line" points="${line}"/><polyline class="ls-beam ls2-line" points="${line}"/>`;
  const mod = `<g class="ls-mod"><rect x="${f(A[0] - 30)}" y="${f(A[1] - 80)}" width="60" height="7" rx="3" class="ls-ring"/><path class="ls-cable" d="M${f(A[0])},${f(A[1] - 74)} V${f(A[1] - 44)}"/>
      <rect x="${f(A[0] - 9)}" y="${f(A[1] - 46)}" width="18" height="40" rx="3" class="ls-body"/><ellipse cx="${f(A[0])}" cy="${f(A[1] - 46)}" rx="9" ry="3.4" class="ls-cap"/>
      <rect x="${f(A[0] - 10.5)}" y="${f(A[1] - 12)}" width="21" height="9" rx="2" class="ls-ring"/><ellipse cx="${f(A[0])}" cy="${f(A[1] - 2.5)}" rx="5" ry="2" class="ls-ap"/></g>`;
  // Werkstück: Kante an der Linie (y = ly) – startet 2.6 Einheiten weiter vorn
  const x0 = 3.2, x1 = 6.8, y0 = ly, y1 = ly + 2.2, h = 1.1;
  const part = poly(pts([x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]), "ls-btop") +
    poly(pts([x0, y1, 0], [x1, y1, 0], [x1, y1, h], [x0, y1, h]), "ls-by") +
    poly(pts([x1, y0, 0], [x1, y1, 0], [x1, y1, h], [x1, y0, h]), "ls-bx") +
    `<polyline class="ls2-edge" points="${pts([x0, y0, h], [x1, y0, h])}"/>`;
  const [dx, dy] = d(0, 2.6, 0);
  const ok = P(x1 + .2, y0, h + 1.5);
  const check = `<g class="ls2-ok" style="transform-origin:${f(ok[0] + 14)}px ${f(ok[1])}px"><circle cx="${f(ok[0] + 14)}" cy="${f(ok[1])}" r="13" class="ls-okc"/><path d="M${f(ok[0] + 8)},${f(ok[1])} l4,4 l8,-8" class="ls-okp"/></g>`;
  return svg("ls2", L.s2, `<linearGradient id="ls2-fan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00cdda" stop-opacity=".5"/><stop offset="1" stop-color="#00cdda" stop-opacity=".06"/></linearGradient>`,
    plate + marks + beam + `<g class="ls2-part" style="--dx:${dx}px;--dy:${dy}px">${part}</g>` + check + mod);
}

// ---------- Szene 3: Powell-Linse ----------
function scene3(L) {
  const cy = 128, sx = 300;
  const gauss = []; const flat = [];
  for (let i = 0; i <= 40; i++) {
    const yy = 40 + i * 4.4, u = (yy - cy) / 88;
    gauss.push(`${f(sx + 22 + 52 * Math.exp(-u * u * 3.2))},${f(yy)}`);
    flat.push(`${f(sx + 22 + 34 * (Math.abs(u) > .97 ? (1 - (Math.abs(u) - .97) / .03) : 1))},${f(yy)}`);
  }
  const body = `<g class="ls-mod"><rect x="14" y="${cy - 17}" width="82" height="34" rx="5" class="ls-body"/><rect x="92" y="${cy - 20}" width="16" height="40" rx="3" class="ls-ring"/><path class="ls-cable" d="M14,${cy} C0,${cy} 4,${cy + 50} -10,${cy + 60}"/></g>`;
  const beam = `<line x1="108" y1="${cy}" x2="170" y2="${cy}" class="ls-glow"/><line x1="108" y1="${cy}" x2="170" y2="${cy}" class="ls-beam ls3-in"/>`;
  const lens = `<path class="ls3-lens" d="M186,${cy - 26} L196,${cy - 26} L196,${cy + 26} L186,${cy + 26} Q166,${cy} 186,${cy - 26} Z"/>`;
  const fanG = `<polygon class="ls-fan ls3-fang" fill="url(#ls3-g)" points="190,${cy} ${sx},40 ${sx},216"/>`;
  const fanP = `<polygon class="ls-fan ls3-fanp" fill="url(#ls3-p)" points="190,${cy} ${sx},40 ${sx},216"/>`;
  const screen = `<rect x="${sx}" y="30" width="10" height="196" rx="3" class="ls-screen"/>
      <line x1="${sx + 5}" y1="40" x2="${sx + 5}" y2="216" class="ls3-lg" stroke="url(#ls3-lg)"/><line x1="${sx + 5}" y1="40" x2="${sx + 5}" y2="216" class="ls3-lp"/>`;
  const graph = `<line x1="${sx + 22}" y1="36" x2="${sx + 22}" y2="220" class="ls-axis"/>
      <polygon class="ls3-ag" points="${sx + 22},40 ${gauss.join(" ")} ${sx + 22},216"/><polygon class="ls3-ap" points="${sx + 22},40 ${flat.join(" ")} ${sx + 22},216"/><polyline class="ls3-cg" points="${gauss.join(" ")}"/><polyline class="ls3-cp" points="${flat.join(" ")}"/>`;
  const labels = `<g class="ls3-lab"><text x="150" y="262" text-anchor="middle" class="ls3-t ls3-tg">${L.s3g}</text><text x="150" y="262" text-anchor="middle" class="ls3-t ls3-tp">${L.s3p}</text></g>`;
  return svg("ls3", L.s3, `<linearGradient id="ls3-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00cdda" stop-opacity=".04"/><stop offset=".5" stop-color="#00cdda" stop-opacity=".55"/><stop offset="1" stop-color="#00cdda" stop-opacity=".04"/></linearGradient>
      <linearGradient id="ls3-p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00cdda" stop-opacity=".5"/><stop offset="1" stop-color="#00cdda" stop-opacity=".2"/></linearGradient>
      <linearGradient id="ls3-lg" x1="0" y1="40" x2="0" y2="216" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#00cdda" stop-opacity=".05"/><stop offset=".5" stop-color="#7ff4fb"/><stop offset="1" stop-color="#00cdda" stop-opacity=".05"/></linearGradient>`,
    body + beam + fanG + fanP + lens + screen + graph + labels);
}

function svg(id, label, defs, content) {
  return `<svg class="ls-svg" viewBox="0 0 400 290" role="img" aria-label="${label}"><defs>${defs}
      <filter id="${id}-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter></defs>
      <g style="--glow:url(#${id}-glow)">${content}</g></svg>`;
}

const T = {
  de: { kick: "Anwendungen", h: "Was unsere Laser leisten", p: "Drei typische Aufgaben – einfach erklärt.",
    s1: "Animation: Eine Laserlinie fährt über ein Bauteil, ein Monitor zeigt das gemessene Höhenprofil", s2: "Animation: Ein Werkstück wird an einer projizierten Laserlinie ausgerichtet", s3: "Animation: Vergleich einer Laserlinie ohne und mit Powell-Linse", s3g: "ohne Powell-Linse", s3p: "mit Powell-Linse",
    cards: [["3D-Messung mit Machine Vision", "Die Kamera erfasst die Laserlinie auf dem Bauteil und berechnet daraus das Höhenprofil.", "produkte.html?kategorie=machine-vision", "Machine-Vision-Laser"],
      ["Positionieren und Ausrichten", "Eine scharfe Laserlinie zeigt, wo Werkstück, Schnitt oder Naht sitzen müssen.", "produkte.html?kategorie=linienlaser", "Linienlaser"],
      ["Gleichmäßig hell mit Powell-Linse", "Normale Optiken machen die Linie in der Mitte hell und außen dunkel. Die Powell-Linse verteilt das Licht gleichmäßig.", "produkt-powell-linsen.html", "Powell-Linsen"]] },
  en: { kick: "Applications", h: "What our lasers do", p: "Three typical tasks – simply explained.",
    s1: "Animation: a laser line moves across a part while a monitor shows the measured height profile", s2: "Animation: a workpiece is aligned with a projected laser line", s3: "Animation: a laser line without and with a Powell lens", s3g: "without Powell lens", s3p: "with Powell lens",
    cards: [["3D measurement with machine vision", "The camera captures the laser line on the part and calculates its height profile.", "produkte.html?kategorie=machine-vision", "Machine vision lasers"],
      ["Positioning and alignment", "A sharp laser line shows exactly where a workpiece, cut or seam belongs.", "produkte.html?kategorie=linienlaser", "Line lasers"],
      ["Uniform brightness with Powell lenses", "Standard optics make a line bright in the centre and dark at the ends. A Powell lens spreads the light evenly.", "produkt-powell-linsen.html", "Powell lenses"]] },
};
const ARROW = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';

function section(lang) {
  const t = T[lang], scenes = [scene1(t), scene2(t), scene3(t)];
  return `<!-- laser-scenes:start -->
  <section class="c-sec c-ls" aria-labelledby="ls-title">
    <div class="wrap">
      <div class="c-head reveal"><div><p class="c-kicker">${t.kick}</p><h2 class="c-h2" id="ls-title">${t.h}</h2></div><p>${t.p}</p></div>
      <div class="c-ls__grid">
${t.cards.map(([h, p, href, more], i) => `        <a class="c-ls__card" href="${href}">
          <div class="c-ls__fig ls-scene">${scenes[i]}</div>
          <div class="c-ls__body"><h3>${h}</h3><p>${p}</p><span class="more">${more} ${ARROW}</span></div>
        </a>`).join("\n")}
      </div>
    </div>
  </section>
  <!-- laser-scenes:end -->`;
}

let n = 0;
for (const root of ROOTS) {
  for (const [rel, lang] of [["index.html", "de"], ["en/index.html", "en"]]) {
    const file = path.join(root, rel);
    let h = fs.readFileSync(file, "utf8");
    const sec = section(lang);
    if (h.includes("<!-- laser-scenes:start -->")) h = h.replace(/<!-- laser-scenes:start -->[\s\S]*?<!-- laser-scenes:end -->/, sec);
    else {
      const re = /(<section class="c-sec" id="sortiment"[\s\S]*?<\/section>)/;
      if (!re.test(h)) throw new Error("Sortiment-Abschnitt nicht gefunden: " + file);
      h = h.replace(re, `$1\n\n  ${sec}`);
    }
    fs.writeFileSync(file, h); n++;
  }
}
console.log("Laser-Szenen eingebaut in", n, "Seiten");
