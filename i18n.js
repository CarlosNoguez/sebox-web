/* Idioma de la página de SeBox (compartido por index.html y pruebas.html).
   El español está escrito en el HTML; el inglés lo pasa cada página en SeBoxI18n.start({ en: {...} }).
   Idioma por defecto: el primero de español o inglés en la lista del navegador (que en la PC y en el
   teléfono sigue al del sistema); si no hay ninguno, inglés. La elección con ES/EN se recuerda y gana. */
(function () {
  "use strict";
  var ES = {};
  var EN = {};
  var lang = "es";
  var onApply = null;

  function readSpanish(extra) {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (!(key in ES)) { ES[key] = nodes[i].textContent; }
    }
    var metas = document.querySelectorAll("[data-i18n-content]");
    for (var j = 0; j < metas.length; j++) {
      var mk = metas[j].getAttribute("data-i18n-content");
      if (!(mk in ES)) { ES[mk] = metas[j].getAttribute("content"); }
    }
    for (var k in extra) { if (extra.hasOwnProperty(k)) { ES[k] = extra[k]; } }
  }

  function t(key) {
    var dict = lang === "en" ? EN : ES;
    return key in dict ? dict[key] : (ES[key] || key);
  }

  function apply() {
    document.documentElement.lang = lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) { nodes[i].textContent = t(nodes[i].getAttribute("data-i18n")); }
    var metas = document.querySelectorAll("[data-i18n-content]");
    for (var j = 0; j < metas.length; j++) { metas[j].setAttribute("content", t(metas[j].getAttribute("data-i18n-content"))); }
    var arias = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < arias.length; a++) { arias[a].setAttribute("aria-label", t(arias[a].getAttribute("data-i18n-aria"))); }
    var og = document.querySelector('meta[property="og:locale"]');
    if (og) { og.setAttribute("content", lang === "en" ? "en_US" : "es_AR"); }
    var buttons = document.querySelectorAll("[data-lang]");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute("aria-pressed", buttons[b].getAttribute("data-lang") === lang ? "true" : "false");
    }
    if (onApply) { onApply(lang); }
  }

  function setLang(next, remember) {
    lang = next === "en" ? "en" : "es";
    if (remember) { try { localStorage.setItem("sebox-lang", lang); } catch (e) {} }
    apply();
  }

  function browserLang() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase();
      if (code.indexOf("es") === 0) { return "es"; }
      if (code.indexOf("en") === 0) { return "en"; }
    }
    return "en";
  }

  function start(opts) {
    EN = opts.en || {};
    onApply = opts.onApply || null;
    readSpanish(opts.es || {});
    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () { setLang(this.getAttribute("data-lang"), true); });
    }
    var saved = null;
    try { saved = localStorage.getItem("sebox-lang"); } catch (e) {}
    setLang(saved || browserLang(), false);
  }

  window.SeBoxI18n = { start: start, t: t };
})();
