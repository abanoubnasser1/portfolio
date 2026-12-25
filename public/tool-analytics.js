// Google Analytics for the tool pages (/bob, /km, /stay-here, /AdvancedTrackpad, /deb-runner), which are plain
// HTML outside the app. Same property as components/analytics/GoogleAnalytics.tsx.
(function () {
  var id = "G-DVFH651BDN";
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", id);

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a || a.hostname !== "github.com") return;
    var name = a.pathname.indexOf("/releases") > -1 ? "tool_download" : "tool_source_click";
    gtag("event", name, { tool: a.pathname.split("/")[2], link_location: "tool_page", page_path: location.pathname });
  }, true);
})();
