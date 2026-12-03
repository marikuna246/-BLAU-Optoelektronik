// Produktfinder entfernen (Wunsch): Produkte-Seite zeigt nur noch die Produktkarten (assets/pf.js ohne Filter),
// alle Links "Produktfinder" verschwinden, die alte Seite produktfinder.html wird gelöscht.
// Aufruf: node _build/no-finder.js (Redesign + Testordner, DE + EN; beliebig oft)
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));
const PATH01 = {
  de: ['<a class="c-path" href="produkte.html"><span class="n">01</span><h3>Produktübersicht</h3><p>Alle Lasermodule und Optiken im Überblick – mit Datenblättern.</p><span class="link-arrow">Produkte ansehen ', "Produktübersicht", "Alle Lasermodule und Optiken im Überblick – mit Datenblättern.", "Produkte ansehen"],
  en: ['<a class="c-path" href="produkte.html"><span class="n">01</span><h3>Product overview</h3><p>All laser modules and optics at a glance – with datasheets.</p><span class="link-arrow">View products ', "Product overview", "All laser modules and optics at a glance – with datasheets.", "View products"],
};
let changed = 0, removed = 0;
for (const root of ROOTS) {
  const files = [];
  for (const d of [root, path.join(root, "en")]) for (const f of fs.readdirSync(d)) if (f.endsWith(".html")) files.push(path.join(d, f));
  for (const f of ["build-products.ps1", "konfigurator.body.html", "lasersicherheit.body.html", "downloads.body.html"]) { const p = path.join(root, "_build", f); if (fs.existsSync(p)) files.push(p); }
  for (const file of files) {
    const base = path.basename(file), en = file.includes(path.sep + "en" + path.sep);
    if (base === "produktfinder.html") continue;
    let h = fs.readFileSync(file, "utf8"); const before = h;
    h = h.replace(/<li><a href="(?:\.\.\/)?produktfinder\.html"[^>]*>[^<]*<\/a><\/li>/g, "");   // Footer, Branchen-Chips
    h = h.replace(/#produktfinder\b/g, "#alle-produkte");
    // Startseite "Drei Wege": Weg 01 Produktfinder -> Produktübersicht
    h = h.replace(/<a class="c-path" href="produktfinder\.html"><span class="n">01<\/span><h3>[^<]*<\/h3><p>[^<]*<\/p><span class="link-arrow">[^<]*/, PATH01[en ? "en" : "de"][0]);
    if (base === "produkte.html") {
      h = h.replace(/\s*<p class="finder-cta">[\s\S]*?<\/p>/, "");
      h = h.replace('id="produktfinder"', 'id="alle-produkte"');
      h = h.replace(/<h2 id="pf-title">[^<]*<\/h2><p>[^<]*<\/p>/, en ? '<h2 id="pf-title">All products</h2><p>All laser modules and optics at a glance – click a product for details, datasheet and quote.</p>' : '<h2 id="pf-title">Alle Produkte</h2><p>Alle Lasermodule und Optiken im Überblick – mit einem Klick zu Details, Datenblatt und Angebot.</p>');
      h = h.replace(/<div data-pf aria-label="[^"]*"><noscript><p>[^<]*<\/p><\/noscript><\/div>/, en ? '<div data-pf aria-label="Product list"><noscript><p>Please enable JavaScript to show the product list.</p></noscript></div>' : '<div data-pf aria-label="Produktliste"><noscript><p>Bitte JavaScript aktivieren, um die Produktliste anzuzeigen.</p></noscript></div>');
    }
    if (h !== before) { fs.writeFileSync(file, h); changed++; }
  }
  for (const f of [path.join(root, "produktfinder.html"), path.join(root, "en", "produktfinder.html")]) if (fs.existsSync(f)) { fs.unlinkSync(f); removed++; }
}
console.log("Produktfinder entfernt: geändert", changed, "Dateien, gelöscht", removed, "Seiten");
