// "Für Ihre Branche gemacht" (Startseite): passende Anwendungsbilder je Branche, lokal gespeichert (assets/branchen/),
// einheitliches Format mit Bildunterschrift und Laser-Scan-Effekt. Stile: styles.css (Abschnitt "Branchen-Bilder").
// Aufruf: node _build/branchen-img.js  (Redesign + Testordner, DE + EN; beliebig oft)
const fs = require("fs");
const path = require("path");
const ROOTS = [path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")];
const P = {
  med: { img: "medizintechnik.jpg", w: 612, h: 408, pos: "50% 45%",
    de: ["Laserlinien zur Patientenpositionierung an einem Phantomkopf", "Patientenpositionierung mit Laserlinien"],
    en: ["Laser lines for patient positioning on a phantom head", "Patient positioning with laser lines"] },
  mb: { img: "maschinenbau.jpg", w: 612, h: 408, pos: "55% 60%",
    de: ["Laserlinie zur Positionierung an einer Schneidemaschine", "Laserlinie zur Positionierung beim Zuschnitt"],
    en: ["Laser line for positioning on a cutting machine", "Laser line for positioning during cutting"] },
  auto: { img: "automatisierung.jpg", w: 1264, h: 848, pos: "55% 50%",
    de: ["Lasersensor prüft Bauteile auf einem Förderband", "Laser-Sensorik an der Förderstrecke"],
    en: ["Laser sensor inspecting parts on a conveyor", "Laser sensing on a conveyor line"] },
  me: { img: "mikroelektronik.jpg", w: 1600, h: 574, pos: "53% 60%",
    de: ["Bestückungsautomat mit Laser-Ausrichtung über Elektronikbauteilen", "Bestückung mit Laser-Ausrichtung"],
    en: ["Placement machine with laser alignment above electronic components", "Component placement with laser alignment"] },
  fe: { img: "forschung.jpg", w: 1400, h: 1050, pos: "58% 58%",
    de: ["BLAU-Lasermodul in einem Justier- und Prüfaufbau im Labor", "Prüfaufbau im BLAU-Labor"],
    en: ["BLAU laser module in an alignment and test setup in the lab", "Test setup in the BLAU lab"] },
};
const EYEBROW = { de: "Anwendungsbeispiel", en: "Application example" };
let n = 0;
for (const root of ROOTS) {
  const imgDir = path.join(root, "assets", "branchen");
  if (root !== ROOTS[0]) { fs.mkdirSync(imgDir, { recursive: true }); for (const k in P) fs.copyFileSync(path.join(ROOTS[0], "assets", "branchen", P[k].img), path.join(imgDir, P[k].img)); }
  for (const lang of ["de", "en"]) {
    const file = path.join(root, lang === "en" ? "en" : "", "index.html");
    if (!fs.existsSync(file)) continue;
    let h = fs.readFileSync(file, "utf8"); const before = h;
    const pre = lang === "en" ? "../" : "";
    for (const [id, p] of Object.entries(P)) {
      const [alt, cap] = p[lang];
      const fig = `<figure class="media ind-media"><img src="${pre}assets/branchen/${p.img}" alt="${alt}" loading="lazy" width="${p.w}" height="${p.h}" style="object-position:${p.pos}"><span class="ind-scan" aria-hidden="true"></span><figcaption><small>${EYEBROW[lang]}</small>${cap}</figcaption></figure>`;
      h = h.replace(new RegExp(`(id="panel-${id}"[^>]*>\\s*)(?:<div class="media">[\\s\\S]*?</div>|<figure class="media ind-media">[\\s\\S]*?</figure>)`), `$1${fig}`);
    }
    if (h !== before) { fs.writeFileSync(file, h); n++; }
  }
}
console.log("Branchen-Bilder aktualisiert in", n, "Startseiten");
