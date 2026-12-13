/* Lernentwicklungsgespräch BF · Lehrkraft: Vergleich-Fenster (Moderationsansicht)
   Die Lehrkraft-Seite schickt eine bereinigte Kopie des Gesprächs an ein zweites Fenster (vergleich.html).
   Der Weg geht nur innerhalb des Browsers (BroadcastChannel, gleiche Seite), nie ins Internet.
   Was die Lernenden nicht sehen dürfen, wird vor dem Senden entfernt: Uhr, Hinweise, Bemerkungen,
   Klasse, Knöpfe der Lehrkraft und alles mit der Klasse „nur-lk“. Außerhalb der fünf Schritte zeigt das Fenster nur „Gleich geht es los“. */
(function () {
  "use strict";
  var LEG = window.LEG;
  var KANAL = "leg1-vergleich";
  var FENSTER = "leg-vergleich";
  var kanal = null;
  try { if (typeof window.BroadcastChannel === "function") kanal = new window.BroadcastChannel(KANAL); } catch (e) { kanal = null; }

  var S = (LEG.spiegel = { geht: !!kanal, offen: false });
  var zuletzt = "";
  var plan = 0;

  /* Alles, was nie im Vergleich-Fenster erscheinen darf */
  var WEG = [".nur-lk", ".lk-spalte", ".uhr", ".no-print", ".u-neu", ".spiegel-knopf", ".spiegel-weg", "script", "style", "iframe", "object", "embed", "link"];

  function bereinigen(quelle) {
    var kopie = quelle.cloneNode(true);
    /* Eingaben: den aktuellen Wert als Text mitnehmen (cloneNode übernimmt ihn nicht) */
    var qf = quelle.querySelectorAll("input, textarea, select"), kf = kopie.querySelectorAll("input, textarea, select");
    for (var i = 0; i < qf.length && i < kf.length; i++) {
      var q = qf[i], k = kf[i];
      if (k.tagName === "TEXTAREA") k.textContent = q.value;
      else if (k.tagName === "INPUT") k.setAttribute("value", q.value);
      k.setAttribute("readonly", "");
      k.setAttribute("tabindex", "-1");
      k.removeAttribute("placeholder");
    }
    /* Unterschriften: Zeichnung als Bild */
    var qc = quelle.querySelectorAll("canvas"), kc = kopie.querySelectorAll("canvas");
    for (var j = 0; j < qc.length && j < kc.length; j++) {
      var bild = document.createElement("img");
      bild.setAttribute("class", "u-bild");
      bild.setAttribute("alt", "");
      try { bild.setAttribute("src", qc[j].toDataURL("image/png")); } catch (e) { /* dann leer */ }
      kc[j].parentNode.replaceChild(bild, kc[j]);
    }
    WEG.forEach(function (sel) {
      [].slice.call(kopie.querySelectorAll(sel)).forEach(function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
    });
    /* Bärchen in seiner Haltung zeigen, nicht mitten im Sprung */
    [].slice.call(kopie.querySelectorAll(".baer")).forEach(function (b) {
      b.classList.remove("unterwegs", "freut");
      var s = "s" + (b.getAttribute("data-s") || 0);
      if (!b.classList.contains(s)) b.classList.add(s);
    });
    [].slice.call(kopie.querySelectorAll("button, a, [tabindex]")).forEach(function (e) {
      e.setAttribute("tabindex", "-1");
      e.removeAttribute("href");
    });
    return kopie;
  }

  /* Was das Fenster gerade zeigen soll */
  function inhalt() {
    var app = document.getElementById("app");
    var r = LEG.lk && LEG.lk.route ? LEG.lk.route() : [];
    var imGespraech = document.body.classList.contains("gs") && r[0] === "gespraech" && LEG.lager && LEG.lager.offen();
    if (!imGespraech || !app) return { art: "warten" };
    var weg = app.querySelector(".weg"), tafel = app.querySelector(".gs-raster > .tafel");
    if (!weg || !tafel) {
      var ecke = app.querySelector(".tafel .figur-ecke");
      return { art: "warten", baer: ecke ? bereinigenOhneNoPrint(ecke) : "" };
    }
    /* bereinigen() entfernt nur Kinder; .weg selbst trägt „no-print“ und bleibt */
    var w = bereinigen(weg), t = bereinigen(tafel);
    return { art: "zeigen", weg: w.outerHTML, tafel: t.outerHTML };
  }
  /* Das Bärchen der Vorbereitung trägt die Klasse no-print; für die Wartefläche ohne diese Regel kopieren */
  function bereinigenOhneNoPrint(e) {
    var k = e.cloneNode(true);
    k.classList.remove("no-print", "figur-ecke");
    k.classList.add("figur-warten");
    return k.outerHTML;
  }

  function senden(immer) {
    plan = 0;
    if (!kanal) return;
    var n = inhalt();
    var text = JSON.stringify(n);
    if (!immer && text === zuletzt) return;
    zuletzt = text;
    try { kanal.postMessage(n); } catch (e) { /* egal */ }
  }
  function bald() {
    if (!kanal || !S.offen || plan) return;
    plan = window.setTimeout(function () { senden(false); }, 120);
  }
  S.senden = senden;

  /* Knöpfe „Vergleich-Fenster“ auf den aktuellen Stand bringen */
  function knoepfeZeigen() {
    [].slice.call(document.querySelectorAll(".spiegel-knopf")).forEach(function (b) {
      b.textContent = S.offen ? "Vergleich-Fenster ist offen" : "Vergleich-Fenster öffnen";
      b.classList.toggle("leise", !S.offen);
      b.setAttribute("aria-pressed", S.offen ? "true" : "false");
    });
  }

  S.oeffnen = function () {
    if (!kanal) {
      LEG.dialog({ titel: "Geht in diesem Browser nicht",
        inhalt: "Dieser Browser kann kein zweites Fenster mitlaufen lassen. Nimm einen aktuellen Browser, zum Beispiel Chrome, Edge, Firefox oder Safari ab Version 15.4." });
      return;
    }
    var basis = window.location.href.split("#")[0].replace(/[^/]*$/, "");
    var w = null;
    try {
      w = S.offen ? window.open("", FENSTER) : window.open(basis + "vergleich.html", FENSTER, "popup=yes,width=1280,height=800");
    } catch (e) { w = null; }
    if (w && w.location && String(w.location.href) === "about:blank") {
      try { w.location.href = basis + "vergleich.html"; } catch (e) { /* egal */ }
    }
    if (!w) {
      LEG.dialog({ titel: "Fenster wurde blockiert",
        inhalt: "Der Browser hat das neue Fenster blockiert. Erlaube Pop-ups für diese Seite oder öffne den Link selbst in einem neuen Fenster: " + basis + "vergleich.html" });
      return;
    }
    try { w.focus(); } catch (e) { /* egal */ }
    senden(true);
  };

  /* Knopf für die Gesprächsansicht. Im eigenen Fenster der Lehrkraft gedacht, deshalb nur-lk. */
  S.knopf = function () {
    var b = LEG.h("button", { type: "button", class: "btn schmal spiegel-knopf nur-lk no-print", onclick: S.oeffnen });
    window.setTimeout(knoepfeZeigen, 0);
    return b;
  };

  if (kanal) {
    kanal.onmessage = function (ev) {
      var d = ev.data || {};
      if (d.art === "hallo") { S.offen = true; knoepfeZeigen(); senden(true); }
      if (d.art === "tschuess") { S.offen = false; knoepfeZeigen(); }
    };
    /* Fragen, ob schon ein Vergleich-Fenster offen ist (zum Beispiel nach dem Neuladen) */
    try { kanal.postMessage({ art: "wer-ist-da" }); } catch (e) { /* egal */ }

    var app = document.getElementById("app");
    if (app && typeof window.MutationObserver === "function") {
      new window.MutationObserver(function (liste) {
        /* Die Uhr ändert sich jede Sekunde; sie erscheint nie im Fenster */
        for (var i = 0; i < liste.length; i++) {
          var z = liste[i].target;
          var e = z.nodeType === 1 ? z : z.parentNode;
          if (!(e && e.closest && e.closest(".uhr"))) { bald(); return; }
        }
      }).observe(app, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "value", "aria-pressed"] });
    }
    document.addEventListener("input", bald, true);
    document.addEventListener("change", bald, true);
    document.addEventListener("pointerup", function () { window.setTimeout(bald, 30); }, true);
    window.addEventListener("pagehide", function () { try { kanal.postMessage({ art: "warten" }); } catch (e) { /* egal */ } });
  }
})();
