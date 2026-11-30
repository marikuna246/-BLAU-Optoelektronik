// FAQ-Seite (faq.html, DE + EN) – Inhalte aus den FAQ von blauoptoelektronik.de/faq übernommen.
// Abweichungen zur übrigen Website angeglichen (Gründungsjahr 1987, Wellenlängen laut Produktdaten, siehe unten).
// Kopf und Fuß werden von unternehmen.html übernommen; alle Footer-Links "FAQ" zeigen danach auf die eigene Seite.
// Aufruf: node _build/faq-page.js (Redesign + Testordner; beliebig oft; läuft auch am Ende von build-products.ps1)
const fs = require("fs");
const path = require("path");
const ROOTS = [...new Set([path.resolve(__dirname, ".."), path.resolve(__dirname, "..", "..", "Website_Test")])].filter((r) => fs.existsSync(r));
const ISO = "https://xtuwjizliuthdgytloju.supabase.co/storage/v1/object/public/uploads/Zirtifkat/2025_DIN%20EN%20ISO%209001-2015%20DE%20Zertifikat.PDF";

const T = {
  de: {
    title: "FAQ – häufig gestellte Fragen | BLAU Optoelektronik",
    desc: "Antworten auf häufige Fragen zu Lasermodulen, Lieferzeiten, Mustern, Qualität und technischem Support bei BLAU Optoelektronik.",
    crumb: '<li><a href="index.html">Start</a></li><li aria-current="page">FAQ</li>', crumbLabel: "Brotkrumen",
    eyebrow: "FAQ", h1: "Häufig gestellte Fragen", lead: "Antworten zu Produkten, Bestellung, Qualität und Support – kurz und verständlich.",
    jump: "Themen", more: "Ihre Frage ist nicht dabei?", moreP: "Schreiben Sie uns oder rufen Sie an – wir helfen Ihnen gerne weiter.", contact: "Kontakt aufnehmen", mail: "E-Mail senden",
    cats: [
      ["allgemein", "Allgemeine Fragen", [
        ["Seit wann gibt es BLAU Optoelektronik?", "BLAU Optoelektronik gibt es seit 1987. Wir haben mehr als 30 Jahre Erfahrung in der Entwicklung und Fertigung von optoelektronischen Komponenten und Systemen."],
        ["Wo werden Ihre Produkte hergestellt?", "Alle unsere Produkte werden in Deutschland entwickelt und gefertigt – an unserem Standort in Überlingen am Bodensee. Das garantiert hohe Qualitätsstandards und ermöglicht kurze Lieferzeiten sowie flexible Anpassungen."],
        ["Bieten Sie auch kundenspezifische Entwicklungen an?", 'Ja, wir entwickeln Optoelektronik in enger Abstimmung mit unseren Kunden. Von der Konzeption über die Prototypenfertigung bis zur Serienfertigung – auch in Kleinserien – bieten wir Komplettlösungen aus einer Hand. Mehr dazu bei den <a href="produkt-oem.html">OEM-Modulen</a>.'],
        ["Welche Branchen bedienen Sie hauptsächlich?", 'Unsere Hauptbranchen sind Medizintechnik, industrielle Bildverarbeitung, Automatisierungstechnik, Maschinenbau, Mikroelektronik sowie Forschung und Entwicklung. Beispiele finden Sie unter <a href="index.html#anwendungen">Anwendungen</a>.'],
      ]],
      ["produkte", "Produkte & Technologie", [
        ["Was ist der Unterschied zwischen MVpulse und herkömmlichen Machine-Vision-Lasern?", 'Der <a href="produkt-mvpulse.html">MVpulse</a> kombiniert zwei wichtige Kriterien: hohe Ausgangsleistung bis 100 mW und gleichzeitig Augensicherheit nach Laserklasse 2. Durch gepulste Lasertechnologie erreicht er hohe Spitzenleistungen bei Einhaltung der Augensicherheitsgrenzwerte.'],
        ["Welche Wellenlängen bieten Sie an?", 'Je nach Modul von 405 nm (violett) bis 850 nm (infrarot) – beim MVnano zum Beispiel 405, 450, 520, 640, 660, 685, 785, 830 und 850 nm. Welche Wellenlängen es für welches Modul gibt, zeigen der <a href="produkte.html#produktfinder">Produktfinder</a> und der <a href="konfigurator.html">Konfigurator</a>.'],
        ["Was sind Powell-Linsen und wofür werden sie verwendet?", 'Powell-Linsen sind asphärische Speziallinsen, die einen Laserstrahl in eine Linie mit gleichmäßiger Intensitätsverteilung umwandeln. Sie werden in Linienlasern, Barcode-Scannern und 3D-Scanning-Systemen eingesetzt. Wir fertigen sie seit 2019 selbst – mehr bei den <a href="produkt-powell-linsen.html">Powell-Linsen</a>.'],
        ["Können Ihre Laser im Dauerbetrieb eingesetzt werden?", "Ja, unsere Lasermodule sind für den industriellen Dauerbetrieb ausgelegt. Hochwertige Komponenten sorgen für Langzeitstabilität und konstante Leistung."],
      ]],
      ["bestellung", "Bestellung & Lieferung", [
        ["Wie lange sind die Lieferzeiten?", "Die Lieferzeiten hängen von Produkt und Bestellmenge ab. Standardprodukte sind in der Regel innerhalb von 2–4 Wochen lieferbar. Für kundenspezifische Entwicklungen planen Sie bitte 4–12 Wochen ein, abhängig von der Komplexität."],
        ["Gibt es Mindestbestellmengen?", "Für Standardprodukte gibt es keine Mindestbestellmenge. Bei kundenspezifischen OEM-Modulen liegt die Mindestmenge bei 10 Stück – so sind auch Kleinserien möglich."],
        ["Wie kann ich ein Angebot anfordern?", 'Über unser <a href="kontakt.html">Kontaktformular</a>, per E-Mail oder telefonisch. Geben Sie bitte möglichst genaue Informationen zu Ihrer Anwendung und den gewünschten Spezifikationen an. Mit dem <a href="konfigurator.html">Konfigurator</a> stellen Sie Ihr Modul vorab selbst zusammen.'],
        ["Bieten Sie Muster zur Evaluierung an?", "Ja, für qualifizierte Projekte bieten wir Mustergeräte zur Evaluierung an. Kontaktieren Sie uns mit Details zu Ihrer Anwendung – wir erstellen Ihnen ein individuelles Angebot."],
      ]],
      ["qualitaet", "Qualität & Zertifizierung", [
        ["Welche Qualitätszertifizierungen haben Sie?", `Wir sind nach ISO 9001:2015 zertifiziert (<a href="${ISO}" target="_blank" rel="noopener">Zertifikat als PDF</a>). Alle Produkte erfüllen die CE-Konformität und werden nach internationalen Lasersicherheitsstandards klassifiziert.`],
        ["Wie wird die Qualität Ihrer Produkte sichergestellt?", "Jedes Produkt durchläuft eine 100-prozentige Endkontrolle. Wir verwenden moderne Prüftechnik und dokumentieren alle relevanten Parameter. Die Langzeitstabilität wird durch Stichproben-Dauertests überprüft."],
        ["Welche Garantie bieten Sie?", "Wir bieten eine Standardgarantie von 24 Monaten auf Material- und Fertigungsfehler. Für spezielle Anwendungen können erweiterte Garantieleistungen vereinbart werden."],
        ["Was passiert bei einem Defekt?", "Bei einem Defekt innerhalb der Garantiezeit reparieren oder ersetzen wir das Gerät kostenlos. Kontaktieren Sie uns mit der Seriennummer und einer Fehlerbeschreibung."],
      ]],
      ["support", "Technischer Support", [
        ["Welche technische Dokumentation wird mitgeliefert?", 'Jedes Produkt wird mit Datenblatt, Maßzeichnungen, CAD-Modellen (STEP-Format) und Anwendungshinweisen geliefert. Zusätzlich stehen Lasersicherheitsdokumentationen und CE-Konformitätserklärungen zur Verfügung. Datenblätter finden Sie auch unter <a href="downloads.html">Downloads</a>.'],
        ["Bieten Sie technische Beratung an?", "Ja, unser Team berät Sie gerne – bei der Produktauswahl, der Integration und der Optimierung für Ihre Anwendung."],
        ["Wie schnell erhalte ich Antwort auf technische Anfragen?", "Technische Anfragen beantworten wir in der Regel innerhalb von 24 Stunden während der Geschäftszeiten (Montag bis Freitag, 8:00–17:00 Uhr)."],
        ["Gibt es Schulungen für Ihre Produkte?", "Für größere Projekte und OEM-Kunden bieten wir auf Anfrage Schulungen und Workshops an. Sprechen Sie uns an."],
      ]],
    ],
  },
  en: {
    title: "FAQ – frequently asked questions | BLAU Optoelektronik",
    desc: "Answers to frequently asked questions about laser modules, lead times, samples, quality and technical support at BLAU Optoelektronik.",
    crumb: '<li><a href="index.html">Home</a></li><li aria-current="page">FAQ</li>', crumbLabel: "Breadcrumb",
    eyebrow: "FAQ", h1: "Frequently asked questions", lead: "Answers about products, ordering, quality and support – short and clear.",
    jump: "Topics", more: "Your question is not listed?", moreP: "Write to us or give us a call – we are happy to help.", contact: "Contact us", mail: "Send an email",
    cats: [
      ["general", "General questions", [
        ["Since when has BLAU Optoelektronik existed?", "BLAU Optoelektronik has existed since 1987. We have more than 30 years of experience in developing and manufacturing optoelectronic components and systems."],
        ["Where are your products manufactured?", "All of our products are developed and manufactured in Germany – at our site in Überlingen on Lake Constance. This guarantees high quality standards, short lead times and flexible customisation."],
        ["Do you provide custom developments?", 'Yes, we develop optoelectronics in close collaboration with our customers. From concept through prototyping to series production – including small batches – we deliver complete solutions from a single source. Learn more about our <a href="produkt-oem.html">OEM modules</a>.'],
        ["Which industries do you primarily serve?", 'Our main industries are medical technology, industrial machine vision, automation, mechanical engineering, microelectronics as well as research and development. See examples under <a href="index.html#anwendungen">Applications</a>.'],
      ]],
      ["products", "Products & technology", [
        ["What differentiates MVpulse from conventional machine vision lasers?", 'The <a href="produkt-mvpulse.html">MVpulse</a> combines two crucial criteria: high output power up to 100 mW and laser class 2 eye safety. Pulsed laser technology delivers high peak power while staying within eye-safety limits.'],
        ["Which wavelengths do you offer?", 'Depending on the module from 405 nm (violet) to 850 nm (infrared) – for the MVnano, for example, 405, 450, 520, 640, 660, 685, 785, 830 and 850 nm. The <a href="produkte.html#produktfinder">product finder</a> and the <a href="konfigurator.html">configurator</a> show which wavelengths are available for each module.'],
        ["What are Powell lenses used for?", 'Powell lenses are aspheric specialty lenses that transform a laser beam into a line with uniform intensity. They are used in line lasers, barcode scanners and 3D scanning systems. We have produced them in-house since 2019 – see <a href="produkt-powell-linsen.html">Powell lenses</a>.'],
        ["Can your lasers operate continuously?", "Yes, our laser modules are designed for continuous industrial operation. Premium components ensure long-term stability and constant performance."],
      ]],
      ["ordering", "Ordering & delivery", [
        ["What are the delivery times?", "Lead times depend on product and order volume. Standard products typically ship within 2–4 weeks. Please allow 4–12 weeks for custom developments, depending on complexity."],
        ["Do you have minimum order quantities?", "There is no minimum order for standard products. Custom OEM modules start at 10 units, which also enables small batches."],
        ["How can I request a quotation?", 'Via our <a href="kontakt.html">contact form</a>, by email or by phone. Please provide as many details as possible about your application and required specifications. With the <a href="konfigurator.html">configurator</a> you can put your module together in advance.'],
        ["Do you offer evaluation samples?", "Yes, we provide sample units for qualified projects. Contact us with your application details and we will prepare an individual proposal."],
      ]],
      ["quality", "Quality & certification", [
        ["Which quality certifications do you hold?", `We are ISO 9001:2015 certified (<a href="${ISO}" target="_blank" rel="noopener">certificate as PDF</a>). All products comply with CE requirements and are classified according to international laser safety standards.`],
        ["How do you ensure product quality?", "Every product undergoes 100% final inspection. We use modern test technology and document all relevant parameters. Long-term stability is verified by endurance tests on samples."],
        ["What warranty do you offer?", "We provide a standard warranty of 24 months against material and manufacturing defects. Extended warranties can be arranged for special applications."],
        ["What happens in case of a defect?", "Within the warranty period we repair or replace the unit free of charge. Contact us with the serial number and a description of the fault."],
      ]],
      ["support", "Technical support", [
        ["Which technical documentation is included?", 'Each product ships with a datasheet, dimensional drawings, CAD models (STEP) and application notes. Laser safety documents and CE declarations are also available. Datasheets are also available under <a href="downloads.html">Downloads</a>.'],
        ["Do you offer technical consulting?", "Yes, our team is happy to advise you – on product selection, integration and optimisation for your application."],
        ["How fast do you respond to technical enquiries?", "We usually answer technical enquiries within 24 hours during business hours (Monday to Friday, 8:00 am – 5:00 pm)."],
        ["Do you provide product training?", "For larger projects and OEM customers we offer training sessions and workshops on request. Please get in touch."],
      ]],
    ],
  },
};

const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;");
function mainHtml(t) {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.cats.flatMap(([, , qs]) => qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } }))) };
  return `<main id="main">
  <section class="page-hero" aria-labelledby="page-title">
    <div class="wrap">
      <nav class="breadcrumb" aria-label="${t.crumbLabel}"><ol>${t.crumb}</ol></nav>
      <p class="eyebrow">${t.eyebrow}</p>
      <h1 id="page-title">${t.h1}</h1>
      <p class="lead">${t.lead}</p>
    </div>
  </section>

  <section class="section faq" aria-label="${t.h1}">
    <div class="wrap faq__grid">
      <nav class="faq__nav" aria-label="${t.jump}"><p class="faq__navh">${t.jump}</p><ul>${t.cats.map(([id, h]) => `<li><a href="#${id}">${h}</a></li>`).join("")}</ul></nav>
      <div class="faq__list">${t.cats.map(([id, h, qs]) => `
        <section class="faq__cat" id="${id}" aria-labelledby="${id}-h">
          <h2 id="${id}-h">${h}</h2>${qs.map(([q, a]) => `
          <details class="faq__item"><summary>${q}<span class="faq__icon" aria-hidden="true"></span></summary><div class="faq__a"><p>${a}</p></div></details>`).join("")}
        </section>`).join("")}
        <div class="faq__more">
          <div><h2>${t.more}</h2><p>${t.moreP}</p></div>
          <div class="faq__more-actions"><a class="btn btn--accent" href="kontakt.html">${t.contact} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a><a class="btn btn--ghost" href="mailto:info@blauoptoelektronik.de">${t.mail}</a></div>
        </div>
      </div>
    </div>
  </section>
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</main>`;
}

let pages = 0, links = 0;
for (const root of ROOTS) {
  for (const lang of ["de", "en"]) {
    const dir = lang === "en" ? path.join(root, "en") : root, t = T[lang];
    let h = fs.readFileSync(path.join(dir, "unternehmen.html"), "utf8");
    h = h.replace(/<title>[^<]*<\/title>/, `<title>${t.title}</title>`)
         .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${t.desc}">`)
         .replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://blauoptoelektronik.de/faq">')
         .replace(/<main id="main">[\s\S]*?<\/main>/, () => mainHtml(t))
         .replace(/ aria-current="page"(?=>[^<]*<\/a><\/li>)/g, "")
         .replace(/href="((?:\.\.\/|en\/)?)unternehmen\.html" hreflang=/g, 'href="$1faq.html" hreflang='); // Sprachumschalter
    fs.writeFileSync(path.join(dir, "faq.html"), h); pages++;
  }
  // Footer-Links "FAQ" auf die eigene Seite
  const files = [];
  for (const d of [root, path.join(root, "en")]) for (const f of fs.readdirSync(d)) if (f.endsWith(".html")) files.push(path.join(d, f));
  for (const f of ["build-products.ps1", "konfigurator.body.html", "lasersicherheit.body.html", "downloads.body.html"]) { const p = path.join(root, "_build", f); if (fs.existsSync(p)) files.push(p); }
  for (const file of files) {
    let h = fs.readFileSync(file, "utf8"); const before = h;
    h = h.replace(/href="https:\/\/blauoptoelektronik\.de\/(?:en\/)?faq"(?: target="_blank" rel="noopener")?/g, 'href="faq.html"');
    // FAQ im Hauptmenü (vor "Kontakt") und im Handy-Menü (nach "Karriere")
    if (file.endsWith(".html")) {
      const isFaq = path.basename(file) === "faq.html", cur = isFaq ? ' aria-current="page"' : "";
      h = h.replace(/<li><a href="faq\.html"(?: aria-current="page")?>FAQ<\/a><\/li>\s*(<li><a href="kontakt\.html")/, "$1"); // alter Menüeintrag (idempotent)
      h = h.replace(/(<li><a href="https:\/\/blauoptoelektronik\.de\/(?:en\/)?(?:karriere|careers)"[^>]*>[^<]*<\/a><\/li>)\s*<li><a href="faq\.html"(?: aria-current="page")?>FAQ<\/a><\/li>/, "$1");
      // Footer: FAQ-Link nach "Downloads" sicherstellen
      const fi = h.indexOf("<footer");
      if (fi > -1 && !/href="faq\.html"/.test(h.slice(fi)))
        h = h.slice(0, fi) + h.slice(fi).replace(/(<li><a href="downloads\.html"[^>]*>[^<]*<\/a><\/li>)/, '$1\n          <li><a href="faq.html">FAQ</a></li>');
      h = h.replace(/(<nav class="main-nav"[\s\S]*?)(<li><a href="kontakt\.html"[^>]*>)/, `$1<li><a href="faq.html"${cur}>FAQ</a></li>\n        $2`);
      h = h.replace(/(<div class="mobile-nav"[\s\S]*?<li><a href="https:\/\/blauoptoelektronik\.de\/(?:en\/)?(?:karriere|careers)"[^>]*>[^<]*<\/a><\/li>)/, `$1\n    <li><a href="faq.html"${cur}>FAQ</a></li>`);
    }
    if (h !== before) { fs.writeFileSync(file, h); links++; }
  }
}
console.log("FAQ-Seiten erstellt:", pages, "– FAQ-Links angepasst in", links, "Dateien");
