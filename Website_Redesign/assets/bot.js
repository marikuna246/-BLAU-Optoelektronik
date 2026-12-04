/* BLAU-Assistent: einfacher Frage-Antwort-Bot OHNE KI.
   Antworten kommen aus FAQ, Produktdaten (assets/bot-de.js / bot-en.js, erzeugt von _build/site-bot.js) und dem Suchindex.
   Alles läuft im Browser – keine Daten verlassen die Seite. */
(function () {
  var EN = document.documentElement.lang === "en", BASE = EN ? "../" : "";
  var T = EN ? {
    fab: "Questions?", title: "BLAU assistant", sub: "Automatic answers from our FAQ and product data", close: "Close", ph: "Type your question …", send: "Send",
    hello: "Hello! I can answer questions about our laser modules, wavelengths, line lengths and BLAU. What would you like to know?",
    sug: ["Which wavelengths are available?", "What is a Powell lens?", "MVnano power", "Line length at 500 mm and 30°", "Contact"],
    contact: "You can reach us by phone at {tel} ({hours}) or by e-mail at {mail}. Address: {addr}.", ask: "Send an enquiry", faqMore: "More in the FAQ",
    wl: "{n} is available at {list}.", wlNone: "No wavelengths are listed for {n} – we are happy to advise.", power: "{n}: up to {p} (depending on wavelength).", powerBy: "Output power by wavelength:",
    ang: "{n} is available with fan angles of {list}.", hous: "{n} housing: {h}.", sum: "{n} ({cat}) – wavelengths {w}, up to {p}.", view: "View {n}",
    atWl: "At {w} nm we offer: {list}.", atWlNone: "We have no standard module at {w} nm – please ask us about custom solutions.", wlRange: "Our modules cover {list} nm.",
    calc: "At a working distance of {d} and a fan angle of {a}° the laser line is about {l} long (L = 2 · d · tan(α/2)).", calcHelp: "Tell me the working distance and the fan angle, e.g. “line length at 500 mm and 30°” – or use the line length calculator.", calcLink: "Line length calculator",
    found: "This is what I found on our website:", none: "Sorry, I can't answer that reliably. Our team is happy to help personally:", thanks: "You're welcome! Anything else?",
    note: "Simple assistant without AI – for binding information please contact us.", bye: "Thanks"
  } : {
    fab: "Fragen?", title: "BLAU-Assistent", sub: "Automatische Antworten aus unseren FAQ und Produktdaten", close: "Schließen", ph: "Ihre Frage eingeben …", send: "Senden",
    hello: "Hallo! Ich beantworte Fragen zu unseren Lasermodulen, Wellenlängen, Linienlängen und zu BLAU. Was möchten Sie wissen?",
    sug: ["Welche Wellenlängen gibt es?", "Was ist eine Powell-Linse?", "Leistung MVnano", "Linienlänge bei 500 mm und 30°", "Kontakt"],
    contact: "Sie erreichen uns telefonisch unter {tel} ({hours}) oder per E-Mail an {mail}. Adresse: {addr}.", ask: "Anfrage senden", faqMore: "Mehr in den FAQ",
    wl: "Das {n} gibt es mit {list}.", wlNone: "Für das {n} sind keine Wellenlängen hinterlegt – wir beraten Sie gern.", power: "{n}: bis {p} (je nach Wellenlänge).", powerBy: "Leistung je Wellenlänge:",
    ang: "Das {n} gibt es mit Öffnungswinkeln von {list}.", hous: "Gehäuse des {n}: {h}.", sum: "{n} ({cat}) – Wellenlängen {w}, bis {p}.", view: "{n} ansehen",
    atWl: "Mit {w} nm bieten wir: {list}.", atWlNone: "Mit {w} nm haben wir kein Standardmodul – fragen Sie uns gern nach einer Sonderlösung.", wlRange: "Unsere Module decken {list} nm ab.",
    calc: "Bei {d} Arbeitsabstand und {a}° Öffnungswinkel wird die Laserlinie etwa {l} lang (L = 2 · d · tan(α/2)).", calcHelp: "Nennen Sie mir Arbeitsabstand und Öffnungswinkel, z. B. „Linienlänge bei 500 mm und 30°“ – oder nutzen Sie den Linienlängen-Rechner.", calcLink: "Linienlängen-Rechner",
    found: "Das habe ich auf unserer Website gefunden:", none: "Das kann ich leider nicht sicher beantworten. Unser Team hilft Ihnen gern persönlich:", thanks: "Gern geschehen! Kann ich sonst noch helfen?",
    note: "Einfacher Assistent ohne KI – verbindliche Auskünfte erhalten Sie von unserem Team.", bye: "Danke"
  };
  var D = null, S = null, fab, panel, log, input, opened = false;

  function norm(s) { return (s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.,°]+/g, " ").trim(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fill(t, o) { return t.replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function num(v, dec) { return v.toLocaleString(EN ? "en-GB" : "de-DE", { maximumFractionDigits: dec || 0 }); }
  function pw(m) { return m >= 1000 ? num(m / 1000, 1) + " W" : m + " mW"; }
  function joinList(a) { if (a.length < 2) return a.join(""); return a.slice(0, -1).join(", ") + (EN ? " and " : " und ") + a[a.length - 1]; }
  function link(href, text) { return '<a href="' + esc(href) + '">' + esc(text) + "</a>"; }
  var STOP = new Set((EN ? "the a an is are do does what which how can i you your we our of for to in on at and or with it be have has me my about there" : "der die das ein eine einer ist sind was welche welcher welches wie kann ich sie ihr ihre wir unser unsere von fuer zu im in am an und oder mit es gibt hat haben mir mein bei auf den dem des auch noch").split(" "));
  function toks(s) { return norm(s).split(" ").filter(function (w) { return w.length > 2 && !STOP.has(w); }); }
  function stem(w) { return w.slice(0, 5); }

  function load(cb) {
    if (D && S) return cb();
    var left = 0;
    function one(src, test) { if (test()) return; left++; var s = document.createElement("script"); s.src = BASE + src; s.onload = s.onerror = function () { if (--left === 0) done(); }; document.head.appendChild(s); }
    function done() {
      D = window.BLAU_BOT || { faq: [], prods: [], contact: {} };
      S = (window.BLAU_SEARCH || []).map(function (e) { return { e: e, t: norm(e.t), k: norm(e.k + " " + e.d), x: norm(e.x) }; });
      cb();
    }
    one("assets/bot-" + (EN ? "en" : "de") + ".js", function () { return !!window.BLAU_BOT; });
    one("assets/search-" + (EN ? "en" : "de") + ".js", function () { return !!window.BLAU_SEARCH; });
    if (!left) done();
  }

  /* ---------- Antwortlogik ---------- */
  function findProduct(q) {
    var best = null;
    D.prods.forEach(function (p) {
      var keys = [norm(p.n), p.s].concat(p.s === "mvmicro" ? ["mv18"] : []).concat(p.s === "powell-linsen" ? ["powell"] : []).concat(p.s === "linienlaser" ? ["linienlaser", "line laser", "linelaser"] : []).concat(p.s === "punktlaser" ? ["punktlaser", "dot laser", "punkt"] : []).concat(p.s === "oem" ? ["oem"] : []).concat(p.s === "doe" ? ["doe"] : []);
      keys.forEach(function (k) { k = norm(k); if (k && (" " + q + " ").indexOf(" " + k) > -1 && (!best || k.length > best.k.length)) best = { p: p, k: k }; });
    });
    return best && best.p;
  }
  function wlsOf(p) { var w = Object.keys(p.c).map(Number); return (w.length ? w : p.w).slice().sort(function (a, b) { return a - b; }); }
  function prodLink(p) { return link("produkt-" + p.s + ".html", fill(T.view, { n: p.n })); }
  function contactHtml() { var c = D.contact; return fill(esc(T.contact), { tel: link(c.telHref, c.tel), hours: esc(c.hours), mail: link("mailto:" + c.mail, c.mail), addr: esc(c.addr) }); }

  function answer(raw) {
    var q = norm(raw), out = [], links = [];
    if (!q) return null;
    if (/^(hallo|hi|hey|guten (tag|morgen|abend)|servus|moin|hello|good (morning|afternoon|evening))\b/.test(q) && q.split(" ").length <= 3) return { html: esc(T.hello) };
    if (/\b(danke|vielen dank|thanks|thank you)\b/.test(q)) return { html: esc(T.thanks) };

    // Linienlänge berechnen
    var dm = q.match(/(\d+(?:[.,]\d+)?)\s*(mm|cm|m)\b/), am = q.match(/(\d+(?:[.,]\d+)?)\s*(°|grad|deg|degrees?)/);
    var lineQ = /linienlaeng|linie.*lang|wie lang.*linie|line length|how long.*line|arbeitsabstand|working distance/.test(q);
    if (dm && am) {
      var d = parseFloat(dm[1].replace(",", ".")) * (dm[2] === "cm" ? 10 : dm[2] === "m" ? 1000 : 1), a = parseFloat(am[1].replace(",", "."));
      if (d > 0 && a > 0 && a < 180) {
        var L = 2 * d * Math.tan(a / 2 * Math.PI / 180);
        return { html: esc(fill(T.calc, { d: num(d) + " mm", a: num(a, 1), l: num(Math.round(L)) + " mm" })), links: [link("tools.html#linienlaenge", T.calcLink)] };
      }
    }
    if (lineQ && !findProduct(q)) return { html: esc(T.calcHelp), links: [link("tools.html#linienlaenge", T.calcLink)] };

    // Kontakt
    if (/kontakt|telefon|anruf|nummer|e ?mail|mail|adresse|anschrift|standort|wo sitz|oeffnungszeit|erreichbar|contact|phone|call|address|located|opening hours|reach you/.test(q) && !/powell|laser|modul/.test(q))
      return { html: contactHtml(), links: [link("kontakt.html", T.ask)] };

    // Produktfragen
    var p = findProduct(q);
    var wantWl = /wellenlaeng|wavelength|\bnm\b|farbe|colou?r/.test(q), wantPw = /leistung|power|\bmw\b|watt|hell/.test(q), wantAng = /winkel|oeffnung|angle|fan/.test(q), wantH = /gehaeuse|groesse|mass|abmessung|durchmesser|housing|size|dimension|diameter/.test(q);
    var nmM = q.match(/\b(\d{3})\s*nm\b/) || (wantWl || p ? null : q.match(/\b(4\d\d|5\d\d|6\d\d|7\d\d|8\d\d|9\d\d)\b/));
    if (p && !(p.s === "powell-linsen" && !wantWl && !wantPw && !wantAng && !wantH)) {
      var w = wlsOf(p);
      if (nmM) {
        var x = +nmM[1], ok = w.indexOf(x) > -1;
        out.push(esc(ok ? fill(T.wl, { n: p.n, list: x + " nm" }) + (p.c[x] ? " " + fill(T.power, { n: p.n, p: pw(p.c[x]) }).replace(/ \(.*\)\./, ".") : "") : fill(T.atWlNone, { w: x })));
      } else if (wantWl) out.push(esc(w.length ? fill(T.wl, { n: p.n, list: joinList(w.map(function (v) { return v + " nm"; })) }) : fill(T.wlNone, { n: p.n })));
      if (wantPw && !nmM) {
        var ks = Object.keys(p.c);
        if (ks.length) out.push(esc(fill(T.power, { n: p.n, p: pw(p.mp || Math.max.apply(null, ks.map(function (k) { return p.c[k]; }))) })) + "<br><small>" + esc(T.powerBy) + " " + ks.map(function (k) { return k + " nm: " + pw(p.c[k]); }).join(" · ") + "</small>");
      }
      if (wantAng && p.a.length) out.push(esc(fill(T.ang, { n: p.n, list: joinList(p.a.map(function (v) { return v + "°"; })) })));
      if (wantH && p.h) out.push(esc(fill(T.hous, { n: p.n, h: p.h })));
      if (!out.length) out.push(esc(fill(T.sum, { n: p.n, cat: p.cat, w: w.length ? w[0] + "–" + w[w.length - 1] + " nm" : "–", p: p.mp ? pw(p.mp) : "–" })).replace(/, bis –|, up to –/, ""));
      return { html: out.join("<br><br>"), links: [prodLink(p), link("konfigurator.html", EN ? "Configurator" : "Konfigurator")] };
    }

    // Wellenlänge ohne Produkt
    var colQ = /\b(rot|gruen|blau|violett|infrarot|red|green|blue|violet|infrared)/.test(q) && (wantWl || /laser|linie|modul|line|module|licht|light/.test(q) || q.split(" ").length <= 2);
    if (nmM || colQ) {
      var ranges = { rot: [620, 700], red: [620, 700], gruen: [500, 560], green: [500, 560], blau: [430, 490], blue: [430, 490], violett: [380, 430], violet: [380, 430], infrarot: [750, 1000], infrared: [750, 1000] };
      var wl = nmM ? [+nmM[1], +nmM[1]] : ranges[(q.match(/\b(rot|gruen|blau|violett|infrarot|red|green|blue|violet|infrared)/) || [])[1]];
      var hit = D.prods.filter(function (pp) { return wlsOf(pp).some(function (v) { return v >= wl[0] && v <= wl[1]; }); });
      var label = nmM ? nmM[1] : wl[0] + "–" + wl[1];
      return { html: esc(hit.length ? fill(T.atWl, { w: label, list: hit.map(function (pp) { return pp.n; }).join(", ") }) : fill(T.atWlNone, { w: label })), links: hit.slice(0, 4).map(prodLink).concat([link("tools.html#wellenlaenge", EN ? "Wavelength slider" : "Wellenlängen-Regler")]) };
    }

    // FAQ
    var qt = toks(raw).map(stem), best = null;
    if (qt.length) D.faq.forEach(function (f) {
      var ft = toks(f.q).map(stem), at = toks(f.a.replace(/<[^>]+>/g, "")).map(stem), s = 0;
      qt.forEach(function (w) { if (ft.indexOf(w) > -1) s += 3; else if (at.indexOf(w) > -1) s += 1; });
      s = s / Math.sqrt(ft.length + 2);
      if (!best || s > best.s) best = { f: f, s: s };
    });
    if (best && best.s >= 1.1) return { html: "<b>" + esc(best.f.q) + "</b><br>" + best.f.a, links: [link("faq.html#" + best.f.c, T.faqMore)] };

    // Suchindex
    var words = norm(raw).split(" ").filter(function (w) { return w.length > 2 && !STOP.has(w); });
    if (words.length && S.length) {
      var res = S.map(function (o) {
        var s = 0; words.forEach(function (w) { if (o.t.indexOf(w) > -1) s += 6; else if (o.k.indexOf(w) > -1) s += 3; else if (o.x.indexOf(w) > -1) s += 1; });
        return { o: o, s: s };
      }).filter(function (r) { return r.s >= Math.max(3, words.length * 2); }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
      if (res.length) return { html: esc(T.found), links: res.map(function (r) { var u = r.o.e.u; return link(/^assets\//.test(u) ? BASE + u : u, r.o.e.t); }) };
    }
    return { html: esc(T.none) + "<br>" + contactHtml(), links: [link("kontakt.html", T.ask)] };
  }

  /* ---------- Oberfläche ---------- */
  var ICON = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/></svg>';
  function add(who, html, links) {
    var li = document.createElement("li"); li.className = "bot__msg bot__msg--" + who;
    li.innerHTML = '<div class="bot__bubble">' + html + (links && links.length ? '<div class="bot__links">' + links.join("") + "</div>" : "") + "</div>";
    log.appendChild(li); log.scrollTop = log.scrollHeight; return li;
  }
  function sugs() {
    var li = document.createElement("li"); li.className = "bot__sugs";
    li.innerHTML = T.sug.map(function (s) { return '<button type="button" data-q="' + esc(s) + '">' + esc(s) + "</button>"; }).join("");
    log.appendChild(li);
  }
  function ask(text) {
    text = (text || "").trim(); if (!text) return;
    add("me", esc(text));
    var typing = add("bot", '<span class="bot__dots"><i></i><i></i><i></i></span>');
    load(function () {
      setTimeout(function () {
        var a = answer(text) || { html: esc(T.hello) };
        typing.remove(); add("bot", a.html, a.links);
      }, 380);
    });
  }
  function build() {
    fab = document.createElement("button");
    fab.type = "button"; fab.className = "bot-fab"; fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "bot");
    fab.innerHTML = ICON + '<span class="bot-fab__t">' + esc(T.fab) + "</span>";
    panel = document.createElement("section");
    panel.className = "bot"; panel.id = "bot"; panel.hidden = true; panel.setAttribute("aria-label", T.title);
    panel.innerHTML =
      '<header class="bot__head"><span class="bot__ava" aria-hidden="true">' + ICON + '</span><div><h2 class="bot__title">' + esc(T.title) + '</h2><p class="bot__sub">' + esc(T.sub) + '</p></div>' +
      '<button type="button" class="bot__x" aria-label="' + esc(T.close) + '"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>' +
      '<ol class="bot__log" aria-live="polite"></ol>' +
      '<form class="bot__form"><input type="text" autocomplete="off" placeholder="' + esc(T.ph) + '" aria-label="' + esc(T.ph) + '" maxlength="300"><button type="submit" aria-label="' + esc(T.send) + '"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></form>' +
      '<p class="bot__note">' + esc(T.note) + "</p>";
    document.body.appendChild(panel); document.body.appendChild(fab);
    document.documentElement.classList.add("has-bot");
    log = panel.querySelector(".bot__log"); input = panel.querySelector("input");
    fab.addEventListener("click", function () { toggle(panel.hidden); });
    panel.querySelector(".bot__x").addEventListener("click", function () { toggle(false); });
    panel.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; ask(v); });
    log.addEventListener("click", function (e) { var b = e.target.closest("[data-q]"); if (b) ask(b.getAttribute("data-q")); });
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); toggle(false); } });
  }
  function toggle(open) {
    panel.hidden = !open; fab.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.classList.toggle("bot-open", open);
    if (open) {
      if (!opened) { opened = true; add("bot", esc(T.hello)); sugs(); load(function () {}); }
      setTimeout(function () { input.focus(); }, 30);
    } else fab.focus();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
