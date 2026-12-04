// Startseite: Kontakt-Abschnitt ("Sie haben eine konkrete Anwendung?") mit Video-Hintergrund (wie oben, BLAU-Video).
// Video lädt erst, wenn der Abschnitt in Sicht kommt; Pause-Knopf. Stile: home-calm.css ("Video unten"), Steuerung: home-video.js
// Aufruf: node _build/cta-video.js (Redesign + Testordner, DE + EN; beliebig oft)
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));
const L = { de: ["Video anhalten", "Video abspielen"], en: ["Pause video", "Play video"] };

let n = 0;
for (const root of ROOTS) {
  for (const [rel, lang] of [["index.html", "de"], ["en/index.html", "en"]]) {
    const file = path.join(root, rel);
    let h = fs.readFileSync(file, "utf8");
    // alte Fassung entfernen (idempotent)
    h = h.replace(/\n\s*<!-- ctav:bg -->[\s\S]*?<!-- \/ctav:bg -->/g, "").replace(/\n\s*<!-- ctav:btn -->[\s\S]*?<!-- \/ctav:btn -->/g, "");
    h = h.replace('<section class="c-sec c-ctav" aria-labelledby="cta-title">', '<section class="c-sec" aria-labelledby="cta-title">');
    const [lp, ly] = L[lang];
    const bg = `<!-- ctav:bg --><div class="c-ctav__bg" aria-hidden="true"><video data-src="https://blauoptoelektronik.de/Hero.mp4" muted loop playsinline preload="none"></video><span class="c-ctav__shade"></span></div><!-- /ctav:bg -->`;
    const btn = `<!-- ctav:btn --><button class="c-video__toggle c-ctav__toggle" type="button" aria-pressed="false" aria-label="${lp}" data-l-pause="${lp}" data-l-play="${ly}"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg></button><!-- /ctav:btn -->`;
    const re = /<section class="c-sec" aria-labelledby="cta-title">([\s\S]*?)(\n  <\/section>)/;
    if (!re.test(h)) throw new Error("Kontakt-Abschnitt nicht gefunden: " + file);
    h = h.replace(re, (m, inner, end) => `<section class="c-sec c-ctav" aria-labelledby="cta-title">\n    ${bg}${inner}\n    ${btn}${end}`);
    fs.writeFileSync(file, h); n++;
  }
}
console.log("Video im Kontakt-Abschnitt eingebaut in", n, "Seiten");
