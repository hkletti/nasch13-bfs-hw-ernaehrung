/* Lernentwicklungsgespräch BF · Vergleich-Fenster für die lernende Person (vergleich.html)
   Zeigt nur, was die Lehrkraft-Seite im selben Browser schickt (BroadcastChannel). Kein Passwort, keine gespeicherten Daten.
   Die Lehrkraft-Seite entfernt vorher alles, was nur für die Lehrkraft ist. Dieses Fenster kann nichts ändern. */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var kanal = null;
  try { if (typeof window.BroadcastChannel === "function") kanal = new window.BroadcastChannel("leg1-vergleich"); } catch (e) { kanal = null; }
  try { if (window.localStorage.getItem("leg1.baer") === "ruhig") document.documentElement.classList.add("baer-ruhig"); } catch (e) { /* egal */ }

  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text) e.textContent = text;
    return e;
  }
  function leeren(e) { while (e.firstChild) e.removeChild(e.firstChild); }

  /* Nur harmlose Bausteine übernehmen: keine Skripte, keine Ereignis-Attribute, keine Links */
  var VERBOTEN = "script,style,iframe,object,embed,link,meta,base,form,a";
  /* Erlaubte Adressen: Bilder dieser Seite, eingebettete PNG-Bilder (Unterschriften), Verweise innerhalb einer Grafik */
  var SICHER = /^(assets\/[\w.-]+\.(png|svg)|data:image\/png;base64,[A-Za-z0-9+\/=]*|#[\w-]+)$/;
  function einlesen(html) {
    if (typeof html !== "string" || !html) return null;
    /* <template> ist träge: nichts darin lädt oder läuft, bevor es bereinigt ist */
    var vorlage = document.createElement("template");
    vorlage.innerHTML = "<div>" + html + "</div>";
    var wurzel = vorlage.content.firstChild;
    if (!wurzel) return null;
    [].slice.call(wurzel.querySelectorAll(VERBOTEN)).forEach(function (e) { e.parentNode.removeChild(e); });
    [].slice.call(wurzel.querySelectorAll("*")).forEach(function (e) {
      [].slice.call(e.attributes).forEach(function (a) {
        var n = a.name.toLowerCase();
        if (n.slice(0, 2) === "on" || n === "formaction" || n === "style" && /url\(/i.test(a.value)) { e.removeAttribute(a.name); return; }
        if ((n === "href" || n === "xlink:href" || n === "src") && !SICHER.test(a.value)) e.removeAttribute(a.name);
      });
    });
    return wurzel.firstChild ? document.importNode(wurzel.firstChild, true) : null;
  }

  var letzteArt = "", wegHtml = "", tafelHtml = "", baerHtml = null;

  function warten(baer) {
    if (letzteArt === "warten" && baerHtml === (baer || "")) return;
    letzteArt = "warten"; baerHtml = baer || ""; wegHtml = ""; tafelHtml = "";
    leeren(app);
    var tafel = el("main", "tafel warten");
    var b = einlesen(baer);
    if (b) tafel.appendChild(b);
    else {
      var logo = el("img", "warten-logo");
      logo.setAttribute("src", "assets/logo-nasch13.png");
      logo.setAttribute("alt", "");
      tafel.appendChild(logo);
    }
    tafel.appendChild(el("div", "kicker", "Unser Gespräch"));
    tafel.appendChild(el("h1", null, "Gleich geht es los."));
    if (!kanal) tafel.appendChild(el("p", "muted", "Dieser Browser kann das Fenster nicht mitlaufen lassen. Nimm einen aktuellen Browser."));
    app.appendChild(tafel);
  }

  function zeigen(d) {
    if (letzteArt !== "zeigen") { leeren(app); wegHtml = ""; tafelHtml = ""; }
    letzteArt = "zeigen"; baerHtml = null;
    var altWeg = app.querySelector(".weg"), altTafel = app.querySelector(".tafel");
    /* Nur ersetzen, was sich geändert hat. So bleibt das Bärchen beim Tippen ruhig. */
    if (d.weg !== wegHtml) {
      var w = einlesen(d.weg);
      if (w) { if (altWeg) app.replaceChild(w, altWeg); else app.insertBefore(w, app.firstChild); }
      wegHtml = d.weg;
    }
    if (d.tafel !== tafelHtml) {
      var t = einlesen(d.tafel);
      altTafel = app.querySelector(".tafel");
      if (t) { if (altTafel) app.replaceChild(t, altTafel); else app.appendChild(t); }
      tafelHtml = d.tafel;
    }
  }

  /* Vollbild: nur ein kleiner Knopf, verschwindet im Vollbild */
  var voll = el("button", "btn schmal leise vollbild-knopf", "Vollbild");
  voll.type = "button";
  voll.addEventListener("click", function () {
    var d = document.documentElement;
    if (d.requestFullscreen) d.requestFullscreen().catch(function () { /* egal */ });
    else if (d.webkitRequestFullscreen) d.webkitRequestFullscreen();
  });
  document.body.appendChild(voll);
  /* Der Knopf erscheint nur, solange sich die Maus bewegt, damit er beim Teilen nicht stört */
  var ruhe = 0;
  function vollZeigen() {
    var istVoll = !!(document.fullscreenElement || document.webkitFullscreenElement);
    voll.hidden = istVoll;
    voll.classList.add("zeigen");
    window.clearTimeout(ruhe);
    ruhe = window.setTimeout(function () { voll.classList.remove("zeigen"); }, 3000);
  }
  document.addEventListener("mousemove", vollZeigen);
  vollZeigen();
  document.addEventListener("fullscreenchange", vollZeigen);
  document.addEventListener("webkitfullscreenchange", vollZeigen);

  warten("");
  if (kanal) {
    kanal.onmessage = function (ev) {
      var d = ev.data || {};
      if (d.art === "zeigen") zeigen(d);
      else if (d.art === "warten") warten(d.baer);
      else if (d.art === "wer-ist-da") kanal.postMessage({ art: "hallo" });
    };
    kanal.postMessage({ art: "hallo" });
    window.addEventListener("pagehide", function () { try { kanal.postMessage({ art: "tschuess" }); } catch (e) { /* egal */ } });
  }
})();
