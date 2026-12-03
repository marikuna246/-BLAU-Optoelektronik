// Aufklapp-Menü unter "Produkte" in der Kopfzeile (Desktop): alle Produkte nach Bereichen + Konfigurator.
// Stile: styles.css (Abschnitt "Produkte-Menü"), Bedienung (Tastatur/Touch): assets/main.js bleibt unverändert, CSS :hover/:focus-within.
// Aufruf: node _build/nav-products.js (Redesign + Testordner, DE + EN; beliebig oft; läuft auch am Ende von build-products.ps1)
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));
const L = {
  de: { mv: "Machine Vision", laser: "Linien- & Punktlaser", opt: "Optik & OEM", all: "Alle Produkte ansehen", cfgH: "Ihr Modul nach Maß", cfgP: "Wellenlänge, Leistung, Optik und Gehäuse selbst zusammenstellen – mit 3D-Modell und Datenblatt.", cfgB: "Jetzt konfigurieren",
    items: { linienlaser: "Linienlaser", doe: "DOE Laser Module", punktlaser: "Punktlaser", "powell-linsen": "Powell-Linsen", oem: "OEM-Module" } },
  en: { mv: "Machine vision", laser: "Line & dot lasers", opt: "Optics & OEM", all: "View all products", cfgH: "Your module, made to measure", cfgP: "Choose wavelength, power, optics and housing yourself – with 3D model and datasheet.", cfgB: "Configure now",
    items: { linienlaser: "Line lasers", doe: "DOE laser modules", punktlaser: "Dot lasers", "powell-linsen": "Powell lenses", oem: "OEM modules" } },
};
const MV = [["mvnano", "MVnano"], ["mvpico", "MVpico"], ["mvfemto", "MVfemto"], ["mvmicro", "MVmicro / MV18"], ["mvpulse", "MVpulse"], ["mvpulsehp", "MVpulseHP"], ["mvgoldhp", "MVgoldHP"], ["mvsquare", "MVsquare"]];
const ARROW = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function drop(lang, current) {
  const t = L[lang], li = (slug, name) => `<li><a href="produkt-${slug}.html"${current === `produkt-${slug}.html` ? ' aria-current="page"' : ""}>${name}</a></li>`;
  return `<div class="nav-drop" id="nav-drop-produkte"><div class="nav-drop__in">
          <div class="nav-drop__col nav-drop__col--mv"><a class="nav-drop__h" href="produkte.html?kategorie=machine-vision">${t.mv}</a><ul>${MV.map(([s, n]) => li(s, n)).join("")}</ul></div>
          <div class="nav-drop__col"><a class="nav-drop__h" href="produkte.html?kategorie=linienlaser">${t.laser}</a><ul>${li("linienlaser", t.items.linienlaser)}${li("doe", t.items.doe)}${li("punktlaser", t.items.punktlaser)}</ul>
            <a class="nav-drop__h" href="produkte.html?kategorie=powell-linsen">${t.opt}</a><ul>${li("powell-linsen", t.items["powell-linsen"])}${li("oem", t.items.oem)}</ul></div>
          <div class="nav-drop__cta"><p class="nav-drop__ctah">${t.cfgH}</p><p>${t.cfgP}</p><a class="nav-drop__btn" href="konfigurator.html">${t.cfgB} ${ARROW}</a></div>
          <a class="nav-drop__all" href="produkte.html">${t.all} ${ARROW}</a>
        </div></div>`;
}

let n = 0;
for (const root of ROOTS) {
  for (const dir of [root, path.join(root, "en")]) {
    const lang = dir === root ? "de" : "en";
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".html"))) {
      const file = path.join(dir, f);
      let h = fs.readFileSync(file, "utf8"); const before = h;
      if (!h.includes('<nav class="main-nav"')) continue;
      // altes Menü entfernen (idempotent), dann neu einsetzen
      h = h.replace(/<li class="has-drop">(<a [^>]*href="produkte\.html"[^>]*>[^<]*<\/a>)\s*<div class="nav-drop"[\s\S]*?<\/div><\/div>\s*<\/li>/, (m, a) => "<li>" + a.replace(' aria-haspopup="true" aria-controls="nav-drop-produkte"', "") + "</li>");
      h = h.replace(/(<nav class="main-nav"[^>]*>\s*<ul>\s*)<li>(<a href="produkte\.html"[^>]*>[^<]*<\/a>)<\/li>/, (m, pre, a) =>
        `${pre}<li class="has-drop">${a.replace("<a ", '<a aria-haspopup="true" aria-controls="nav-drop-produkte" ')}\n        ${drop(lang, f)}\n        </li>`);
      if (h !== before) { fs.writeFileSync(file, h); n++; }
    }
  }
}
console.log("Produkte-Menü eingebaut in", n, "Seiten");
