// Ersetzt auf produkte.html (DE + EN) Kategorie-Leiste und Produktliste durch die Produktliste (assets/pf.js, ohne Filter – Produktfinder entfernt).
// Aufruf: node Website_Redesign/_build/build-pf.js   (kann beliebig oft laufen)
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const T = {
  de: { h: "Alle Produkte", p: "Alle Lasermodule und Optiken im Überblick – mit einem Klick zu Details, Datenblatt und Angebot.", label: "Produktliste", noscript: "Bitte JavaScript aktivieren, um die Produktliste anzuzeigen." },
  en: { h: "All products", p: "All laser modules and optics at a glance – click a product for details, datasheet and quote.", label: "Product list", noscript: "Please enable JavaScript to show the product list." },
};
for (const lang of ["de", "en"]) {
  const t = T[lang], A = lang === "en" ? "../assets/" : "assets/";
  const file = path.join(root, lang === "en" ? "en" : "", "produkte.html");
  let h = fs.readFileSync(file, "utf8");
  const sec = `<!-- pf:start -->
  <section class="pf-sec" id="alle-produkte" aria-labelledby="pf-title">
    <div class="wrap">
      <div class="pf-head"><h2 id="pf-title">${t.h}</h2><p>${t.p}</p></div>
      <div data-pf aria-label="${t.label}"><noscript><p>${t.noscript}</p></noscript></div>
    </div>
  </section>
  <!-- pf:end -->`;
  if (h.includes("<!-- pf:start -->")) h = h.replace(/<!-- pf:start -->[\s\S]*?<!-- pf:end -->/, sec);
  else h = h.replace(/<div class="filter-bar">[\s\S]*?(\n\s*<section class="section section--panel" aria-labelledby="help-title">)/, sec + "\n$1");
  h = h.replace(/\s*<p class="finder-cta">[\s\S]*?<\/p>/, ""); // Knopf "Produktfinder öffnen" entfällt
  if (!h.includes("pf.css")) h = h.replace(/(<link rel="stylesheet" href="[^"]*styles\.css">)/, `$1\n  <link rel="stylesheet" href="${A}pf.css">`);
  if (!h.includes("pf.js")) h = h.replace(/(<script src="[^"]*main\.js" defer><\/script>)/, `$1\n<script src="${A}finder-data.js" defer></script>\n<script src="${A}pf.js" defer></script>`);
  if (!h.includes('data-pf ')) throw new Error("Einfügen fehlgeschlagen: " + file);
  fs.writeFileSync(file, h);
  console.log("Produktliste eingebaut:", path.relative(root, file));
}
