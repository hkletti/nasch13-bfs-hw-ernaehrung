/* Lernentwicklungsgespräch BF · das Bärchen
   Eigene, einfache Zeichnung. Auf der Schürze trägt es das Logo der Nachhaltigen Schülerfirma 13.
   Es steht im Gespräch auf dem Schild des aktuellen Schritts,
   passt sich dem Thema des Schritts an und hüpft zum nächsten Schritt.
   Haltungen: 0 wartet · 1 winkt (Ankommen) · 2 zeigt die Sonne = Ich (Selbsteinschätzung)
              3 wiegt Sonne und Herz (Vergleich) · 4 hält das Ziel und geht los (Lernziele) · 5 jubelt (Abschluss)
   Bewegung: Schleifen stehen in style.css, das Hüpfen macht der Browser (Web Animations).
   Ohne Bewegung bleibt das Bärchen, wenn am Gerät „Bewegung reduzieren“ eingestellt ist
   oder wenn auf der Seite „Bärchen ohne Bewegung“ eingeschaltet wurde. */
(function () {
  "use strict";
  var LEG = window.LEG, h = LEG.h;
  var FELL = "#f28c79", HELL = "#ffe3d8", RAND = "#6e2f27", STOFF = "#3d3d40", STOFF_RAND = "#1f2023";
  /* Logo der Nachhaltigen Schülerfirma 13 auf der Schürze. Dieselbe Datei wie im Kopf der Seiten. */
  var LOGO = "assets/logo-nasch13.png";
  var vorab = new window.Image(); // einmal laden, damit das Logo bei jedem neuen Zeichnen sofort da ist
  vorab.src = LOGO;

  /* Was das Bärchen in der Pfote hält. Mittelpunkt ist immer 0,0. */
  function ding(x, art) {
    var innen = "";
    if (art === "sonne") {
      innen = '<g class="b-strahlen" stroke="#f2a600" stroke-width="3.4" stroke-linecap="round">';
      for (var k = 0; k < 8; k++) {
        var a = Math.PI * k / 4;
        innen += '<path d="M' + (Math.cos(a) * 13.8).toFixed(1) + " " + (Math.sin(a) * 13.8).toFixed(1) +
          "L" + (Math.cos(a) * 18).toFixed(1) + " " + (Math.sin(a) * 18).toFixed(1) + '"/>';
      }
      innen += '</g><circle r="10.4" fill="#f2a600" stroke="#a86f00" stroke-width="1.5"/>';
    } else if (art === "herz") {
      innen = '<g class="b-gerade"><path transform="translate(-18.6 -19.2) scale(1.55)" d="M12 20.5C5.5 15.6 3 12.4 3 8.9 3 6.2 5.1 4.2 7.6 4.2c1.8 0 3.4 1 4.4 2.5 1-1.5 2.6-2.5 4.4-2.5 2.5 0 4.6 2 4.6 4.7 0 3.5-2.5 6.7-9 11.6z" fill="#e24d8b" stroke="#9c2459" stroke-width="1" stroke-linejoin="round"/></g>';
    } else {
      innen = '<circle r="14.6" fill="#fff" stroke="#008a17" stroke-width="3.6"/><circle r="7.8" fill="none" stroke="#008a17" stroke-width="3.4"/><circle r="2.9" fill="#008a17"/>';
    }
    return '<g transform="translate(' + x + ' 149)"><g class="b-ding b-' + art + '">' + innen + "</g></g>";
  }

  /* Ein Arm: dreht sich um die Schulter. Außen die Haltung des Schritts, innen die kleine Bewegung. */
  function arm(seite) {
    var links = seite === "l";
    var sx = links ? 58 : 102, px = links ? 50 : 110, dx = links ? 45 : 115;
    var linie = "M" + sx + " 104L" + px + " 132";
    return '<g class="b-arm b-' + seite + '"><g class="b-geste">' +
      (links ? ding(dx, "sonne") + ding(dx, "ziel") : ding(dx, "sonne") + ding(dx, "herz")) +
      '<path d="' + linie + '" fill="none" stroke="' + RAND + '" stroke-width="19.5" stroke-linecap="round"/>' +
      '<circle cx="' + px + '" cy="132" r="9.4" fill="' + FELL + '" stroke="' + RAND + '" stroke-width="3"/>' +
      '<path d="' + linie + '" fill="none" stroke="' + FELL + '" stroke-width="13.5" stroke-linecap="round"/>' +
      '<circle cx="' + px + '" cy="132.6" r="4.3" fill="' + HELL + '"/></g></g>';
  }

  function auge(seite, x) {
    return '<g class="b-auge b-' + seite + '"><ellipse cx="' + x + '" cy="54" rx="4.8" ry="6.2" fill="#2a1512"/>' +
      '<circle cx="' + (x + 1.7) + '" cy="51.4" r="2" fill="#fff"/><circle cx="' + (x - 1.4) + '" cy="56.7" r=".95" fill="#fff" opacity=".85"/></g>';
  }

  function ohr(x) {
    return '<circle cx="' + x + '" cy="31" r="14" fill="' + FELL + '" stroke="' + RAND + '" stroke-width="3"/><circle cx="' + x + '" cy="32" r="7.4" fill="' + HELL + '"/>';
  }

  function fuss(seite, x) {
    return '<g class="b-fuss b-' + seite + '"><ellipse cx="' + x + '" cy="147.5" rx="13.5" ry="8" fill="' + FELL + '" stroke="' + RAND + '" stroke-width="3"/>' +
      '<ellipse cx="' + x + '" cy="149" rx="7" ry="3.5" fill="' + HELL + '"/></g>';
  }

  var KONFETTI = [
    [22, 30, "#257de0", 1], [36, 8, "#f2a600", 0], [58, -5, "#e24d8b", 1], [80, -9, "#008a17", 0], [102, -5, "#257de0", 1],
    [124, 8, "#e24d8b", 0], [138, 30, "#f2a600", 1], [13, 55, "#008a17", 0], [147, 55, "#257de0", 0]
  ].map(function (k, n) {
    return '<g class="b-k">' + (k[3]
      ? '<rect x="' + (k[0] - 3.2) + '" y="' + (k[1] - 2.4) + '" width="6.4" height="4.8" rx="1" fill="' + k[2] + '" transform="rotate(' + (n * 37 % 70 - 35) + " " + k[0] + " " + k[1] + ')"/>'
      : '<circle cx="' + k[0] + '" cy="' + k[1] + '" r="3.1" fill="' + k[2] + '"/>') + "</g>";
  }).join("");

  /* Die Zeichenfläche hat oben 16 Einheiten Luft, damit auch das Konfetti innerhalb des Bildes bleibt.
     Alle Drehpunkte in style.css gelten für die Maße der Zeichnung (ohne diese Verschiebung). */
  var BILD = '<svg viewBox="0 0 160 176" aria-hidden="true" focusable="false"><g transform="translate(0 16)">' +
    '<ellipse class="b-schatten" cx="80" cy="155" rx="33" ry="4.5" fill="#2b2d31" opacity=".2"/>' +
    '<g class="b-ganz">' +
      fuss("l", 65) + fuss("r", 95) +
      '<g class="b-rumpf">' +
        '<ellipse cx="80" cy="117" rx="27" ry="27" fill="' + FELL + '" stroke="' + RAND + '" stroke-width="3"/>' +
        '<path d="M70.5 100.5L61.5 92.5M89.5 100.5L98.5 92.5" fill="none" stroke="' + STOFF_RAND + '" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M70.5 100H89.5L101 127Q101.5 139 80 140.5Q58.5 139 59 127Z" fill="' + STOFF + '" stroke="' + STOFF_RAND + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<circle cx="80" cy="121.5" r="16.6" fill="#fff"/>' +
        '<image class="b-logo" href="' + LOGO + '" xlink:href="' + LOGO + '" x="64" y="105.5" width="32" height="32" preserveAspectRatio="xMidYMid meet"/>' +
      "</g>" +
      '<g class="b-kopf">' +
        ohr(49) + ohr(111) +
        '<ellipse cx="80" cy="60" rx="41" ry="36" fill="' + FELL + '" stroke="' + RAND + '" stroke-width="3"/>' +
        '<ellipse cx="65" cy="37" rx="13" ry="5" fill="#fff" opacity=".22" transform="rotate(-18 65 37)"/>' +
        '<ellipse cx="80" cy="72" rx="17.5" ry="12.5" fill="' + HELL + '"/>' +
        '<ellipse cx="51" cy="68.5" rx="6.8" ry="5.4" fill="#ff5f7a" opacity=".42"/><ellipse cx="109" cy="68.5" rx="6.8" ry="5.4" fill="#ff5f7a" opacity=".42"/>' +
        '<g class="b-augen">' + auge("l", 63) + auge("r", 97) + "</g>" +
        '<path d="M56.5 43.2q6.5-3.6 13 0M90.5 43.2q6.5-3.6 13 0" fill="none" stroke="' + RAND + '" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>' +
        '<ellipse cx="80" cy="65.5" rx="5.4" ry="3.9" fill="' + RAND + '"/><ellipse cx="78.3" cy="64.3" rx="1.7" ry=".95" fill="#fff" opacity=".65"/>' +
        '<path class="b-mund-zu" d="M80 69.4v2.8M72.8 72.2q7.2 8.4 14.4 0" fill="none" stroke="' + RAND + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<g class="b-mund-auf"><path d="M80 69.4v2.4" fill="none" stroke="' + RAND + '" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M72 72.2q8 2.6 16 0-.6 10.4-8 10.4t-8-10.4z" fill="#7a2a2a" stroke="' + RAND + '" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="M75.3 79.9q4.7-3 9.4 0-1.8 2.3-4.7 2.3t-4.7-2.3z" fill="#ff8fa3"/></g>' +
      "</g>" +
      arm("l") + arm("r") +
    "</g>" +
    '<g class="b-konfetti">' + KONFETTI + "</g>" +
    "</g></svg>";

  function zeichne() {
    var t = document.createElement("template");
    t.innerHTML = BILD; // nur die feste, eigene Zeichnung von oben
    return t.content.firstChild;
  }

  /* „Bärchen ohne Bewegung“: Die Wahl bleibt auf diesem Gerät gespeichert (nur dieses eine Wort, keine Daten). */
  var MERK = "leg1.baer", ruhig = false;
  try { ruhig = window.localStorage.getItem(MERK) === "ruhig"; } catch (e) { ruhig = false; }
  function zeigeRuhe() { document.documentElement.classList[ruhig ? "add" : "remove"]("baer-ruhig"); }
  zeigeRuhe();
  /* Ohne Angabe: liefert, ob das Bärchen ruhig steht. Mit true oder false: stellt es um. */
  LEG.baerRuhig = function (neu) {
    if (neu === undefined) return ruhig;
    ruhig = !!neu;
    try {
      if (ruhig) window.localStorage.setItem(MERK, "ruhig"); else window.localStorage.removeItem(MERK);
    } catch (e) { /* dann gilt die Wahl bis zum Neuladen */ }
    zeigeRuhe();
    return ruhig;
  };

  /* true = das Bärchen darf sich bewegen (nicht ruhig gestellt, Gerät verlangt keine reduzierte Bewegung) */
  LEG.baerBewegt = function () {
    var wenig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !ruhig && !wenig && typeof document.documentElement.animate === "function";
  };

  /* Das Bärchen als Element. schritt 0–5 = Haltung, o.klasse = weitere Klasse, o.unterwegs = startet im Sprung */
  LEG.baer = function (schritt, o) {
    o = o || {};
    var bild = zeichne();
    bild.setAttribute("data-s", String(schritt || 0));
    bild.setAttribute("class", "baer " + (o.unterwegs ? "unterwegs" : "s" + (schritt || 0)));
    return h("span", { class: "figur" + (o.klasse ? " " + o.klasse : ""), "aria-hidden": "true" }, h("span", { class: "figur-in" }, bild));
  };

  /* Nach dem Sprung: Haltung des Schritts einnehmen */
  function ankommen(bild) {
    if (!bild) return;
    bild.classList.remove("unterwegs");
    bild.classList.add("s" + (bild.getAttribute("data-s") || 0));
  }
  function landen(figur) {
    ankommen(figur.querySelector(".baer"));
    figur.firstChild.animate([
      { transform: "scale(1.13,.85)" }, { transform: "scale(.96,1.05)", offset: 0.55 }, { transform: "scale(1,1)" }
    ], { duration: 260, easing: "ease-out" });
  }

  /* Hüpft von dort, wo es vorher stand, zu seinem neuen Platz.
     dx = Abstand in Pixeln zum alten Platz (negativ = der alte Platz liegt links), spruenge = Zahl der Sprünge.
     o.neu = das Bärchen kommt neu dazu und wird dabei eingeblendet */
  LEG.baerHuepft = function (figur, dx, spruenge, o) {
    o = o || {};
    var bild = figur.querySelector(".baer"), innen = figur.firstChild;
    if (!LEG.baerBewegt() || !dx) { ankommen(bild); return null; }
    spruenge = Math.max(1, Math.min(4, spruenge || 1));
    var hoehe = Math.max(14, figur.offsetWidth * 0.36);
    var dauer = spruenge === 1 ? 600 : 340 * spruenge + 180;
    var neigung = dx < 0 ? 7 : -7;
    var weg = [], form = [], N = 8;
    for (var s = 0; s < spruenge; s++) {
      for (var i = s ? 1 : 0; i <= N; i++) {
        var u = i / N, t = (s + u) / spruenge;
        var punkt = { offset: t, transform: "translate(" + (dx * (1 - t)).toFixed(1) + "px," + (-hoehe * 4 * u * (1 - u)).toFixed(1) + "px)" };
        if (o.neu) punkt.opacity = Math.min(1, t * 4);
        weg.push(punkt);
      }
      var a = s / spruenge, b = 1 / spruenge;
      form.push({ offset: a, transform: "rotate(0deg) scale(1.12,.86)" });
      form.push({ offset: a + b * 0.5, transform: "rotate(" + neigung + "deg) scale(.95,1.06)" });
    }
    form.push({ offset: 1, transform: "rotate(0deg) scale(1.12,.86)" });
    if (bild) { bild.classList.remove("s" + bild.getAttribute("data-s")); bild.classList.add("unterwegs"); }
    var lauf = figur.animate(weg, { duration: dauer, easing: "linear" });
    innen.animate(form, { duration: dauer, easing: "linear" });
    lauf.onfinish = function () { landen(figur); };
    return lauf;
  };

  /* Kleiner Freudensprung auf der Stelle (beim Antippen) */
  LEG.baerFreut = function (figur) {
    if (!figur || !LEG.baerBewegt()) return;
    var bild = figur.querySelector(".baer"), hoch = Math.max(10, figur.offsetWidth * 0.28);
    if (!bild || bild.classList.contains("unterwegs") || bild.classList.contains("freut")) return;
    bild.classList.add("freut");
    var lauf = figur.firstChild.animate([
      { transform: "translateY(0) scale(1,1)" },
      { transform: "translateY(0) scale(1.1,.88)", offset: 0.16 },
      { transform: "translateY(-" + hoch.toFixed(1) + "px) scale(.95,1.06)", offset: 0.5 },
      { transform: "translateY(0) scale(1.1,.9)", offset: 0.84 },
      { transform: "translateY(0) scale(1,1)" }
    ], { duration: 560, easing: "ease-out" });
    lauf.onfinish = function () { bild.classList.remove("freut"); };
  };
})();
