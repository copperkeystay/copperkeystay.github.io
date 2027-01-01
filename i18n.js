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
  // 기기 안내 페이지 공통: T[lang].secs = [[제목, [줄...], 사진 설명?], ...] 을 HTML로 바꾼다.
  // icons[i][j]: 줄 앞 아이콘("1"처럼 숫자면 동그라미 번호, ""면 없음), pics[i]: [[주소, 설명], ...]
  window.ckSecs = function (icons, pics) {
    function link(s) { return s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<a href="$2">$1</a>'); }
    Object.keys(window.T).forEach(function (lang) {
      var t = window.T[lang];
      if (typeof t.secs === "string") return;
      t.secs = t.secs.map(function (sec, i) {
        var p = (pics && pics[i]) || [];
        var im = p.length ? '<div class="pics' + (p.length > 1 ? ' two' : '') + '">' + p.map(function (x) {
          return '<img class="prod" src="' + x[0] + '" alt="' + x[1] + '" loading="lazy">';
        }).join("") + '</div>' : "";
        var cap = sec[2] ? '<p class="cap">' + sec[2] + '</p>' : "";
        var rows = sec[1].map(function (tx, j) {
          var ic = (icons[i] && icons[i][j]) || "";
          if (/^\d+$/.test(ic)) ic = '<span class="n">' + ic + '</span>';
          return '<li>' + (ic ? '<span class="ic" aria-hidden="true">' + ic + '</span>' : "") +
            '<span class="tx">' + link(tx) + '</span></li>';
        }).join("");
        return '<section class="sec"><h2>' + sec[0] + '</h2>' + im + cap + '<ul class="rows">' + rows + '</ul></section>';
      }).join("");
    });
  };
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
