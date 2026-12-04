// Website-Assistent (FAQ-Bot ohne KI): beantwortet Fragen aus FAQ, Produktdaten und Suchindex – läuft komplett im Browser.
// Erzeugt assets/bot-de.js / bot-en.js (Wissen) und bindet assets/bot.css + assets/bot.js in alle Seiten ein.
// Aufruf: node _build/site-bot.js (Redesign + Testordner; beliebig oft; läuft am Ende von build-products.ps1 nach site-search.js)
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));
const SKIP = new Set(["onepage.html", "produktfinder.html", "404.html"]);
const V = "2026120414";

const clean = (s) => s.replace(/\s+/g, " ").trim();
function faq(file) {
  const h = fs.readFileSync(file, "utf8"), out = [];
  const re = /<section class="faq__cat" id="([^"]+)"[\s\S]*?(?=<section class="faq__cat"|<\/main>|<aside)/g;
  let m;
  while ((m = re.exec(h))) {
    const cat = m[1], body = m[0];
    const qre = /<details class="faq__item"><summary>([\s\S]*?)<span[\s\S]*?<div class="faq__a">([\s\S]*?)<\/div><\/details>/g;
    let q;
    while ((q = qre.exec(body))) {
      const a = clean(q[2].replace(/<(?!\/?(a|p|b|strong)\b)[^>]+>/g, "").replace(/<p>/g, "").replace(/<\/p>/g, " "));
      out.push({ q: clean(q[1].replace(/<[^>]+>/g, "")), a, c: cat });
    }
  }
  return out;
}
function products(root) {
  global.window = {};
  const f = path.join(root, "assets", "finder-data.js");
  delete require.cache[require.resolve(f)]; require(f);
  return window.BLAU_FINDER.products.map((p) => ({ s: p.slug, n: p.name, e: p.nameEN || p.name, cat: p.cat, catE: p.catEN || p.cat, type: p.type, w: p.wls || [], c: p.combos || {}, a: p.angles || [], h: p.housing || "", mp: p.maxPower || 0 }));
}
const CONTACT = { tel: "+49 7551 93748-0", telHref: "tel:+497551937480", mail: "info@blauoptoelektronik.de", addr: "Askaniaweg 4c, 88662 Überlingen", hours: { de: "Mo–Fr, 8:00–17:00 Uhr", en: "Mon–Fri, 8:00–17:00" } };

let n = 0;
for (const root of ROOTS) {
  const prods = products(root);
  for (const [dir, lang] of [["", "de"], ["en", "en"]]) {
    const data = { faq: faq(path.join(root, dir, "faq.html")), prods: prods.map((p) => ({ ...p, n: lang === "en" ? p.e : p.n, cat: lang === "en" ? p.catE : p.cat })), contact: { ...CONTACT, hours: CONTACT.hours[lang] } };
    data.prods.forEach((p) => { delete p.e; delete p.catE; });
    fs.writeFileSync(path.join(root, "assets", `bot-${lang}.js`), `/* Automatisch erzeugt von _build/site-bot.js */\nwindow.BLAU_BOT=${JSON.stringify(data)};\n`);
    const pre = lang === "en" ? "../" : "";
    for (const f of fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".html") && !SKIP.has(f))) {
      const file = path.join(root, dir, f);
      let h = fs.readFileSync(file, "utf8"); const before = h;
      if (!h.includes("</body>")) continue;
      h = h.replace(/\n?\s*<link rel="stylesheet" href="[^"]*assets\/bot\.css[^"]*">/, "").replace(/\n?<script src="[^"]*assets\/bot\.js[^"]*" defer><\/script>/, "");
      h = h.replace(/(<link rel="stylesheet" href="[^"]*assets\/styles\.css[^"]*">)/, `$1\n  <link rel="stylesheet" href="${pre}assets/bot.css?v=${V}">`);
      h = h.replace(/<\/body>/, `<script src="${pre}assets/bot.js?v=${V}" defer></script>\n</body>`);
      if (h !== before) { fs.writeFileSync(file, h); n++; }
    }
  }
}
console.log("Assistent eingebunden in", n, "Seiten");
