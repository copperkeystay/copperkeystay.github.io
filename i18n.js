// Copper Key guide: tiny language switcher. Each page defines window.T = {en:{...}, ko:{...}, ...}
(function () {
  var LANGS = [["en", "English"], ["ko", "한국어"], ["zh-CN", "简体中文"], ["zh-TW", "繁體中文"], ["ja", "日本語"]];
  function pick() {
    // ?lang=ko 처럼 주소에 언어를 붙이면 그 언어로 연다(zh-Hans·zh-Hant도 받음)
    var q = (location.search.match(/[?&]lang=([A-Za-z-]+)/) || [])[1];
    if (q) { q = {"zh-Hans": "zh-CN", "zh-Hant": "zh-TW"}[q] || q; if (window.T[q]) return q; }
    var saved = null;
    try { saved = localStorage.getItem("ck-lang"); } catch (e) {}
    if (saved && window.T[saved]) return saved;
    var n = (navigator.language || "en").toLowerCase();
    if (n.indexOf("ko") === 0) return "ko";
    if (n.indexOf("ja") === 0) return "ja";
    if (n === "zh-tw" || n === "zh-hk" || n.indexOf("zh-hant") === 0) return "zh-TW";
    if (n.indexOf("zh") === 0) return "zh-CN";
    return "en";
  }
  function apply(lang) {
    var t = window.T[lang] || window.T.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (t[k] !== undefined) el.innerHTML = t[k];
    });
    if (t.title) document.title = t.title;
    try { localStorage.setItem("ck-lang", lang); } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () {
    var sel = document.getElementById("lang");
    LANGS.forEach(function (l) {
      var o = document.createElement("option");
      o.value = l[0]; o.textContent = l[1]; sel.appendChild(o);
    });
    var cur = pick();
    sel.value = cur;
    apply(cur);
    sel.addEventListener("change", function () { apply(sel.value); });
  });
})();
