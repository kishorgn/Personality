// Small floating bar on every topic page: back to all topics, and switch Learn / Practice.
// Usage (from <topic>/<section>/index.html): <script src="../../assets/topic-nav.js" data-topic="calm" data-section="learn"></script>
(function () {
  var me = document.currentScript;
  var section = me.getAttribute("data-section");
  var label = { learn: "Learn", practice: "Practice" };

  var css = document.createElement("style");
  css.textContent =
    ".pd-wrap{padding:12px 12px 0;position:relative;z-index:40}.pd-nav{display:inline-flex;align-items:center;gap:2px;" +
    "padding:4px;border-radius:999px;background:rgba(10,18,16,.78);border:1px solid rgba(255,255,255,.14);" +
    "backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font:600 13px/1 ui-sans-serif,system-ui,-apple-system,sans-serif}" +
    ".pd-nav a{color:#e9efe9;text-decoration:none;padding:7px 11px;border-radius:999px;white-space:nowrap}" +
    ".pd-nav a:hover{background:rgba(255,255,255,.1)}" +
    ".pd-nav a[aria-current]{background:#e9efe9;color:#10201a}" +
    ".pd-nav .pd-sep{width:1px;height:16px;background:rgba(255,255,255,.2);margin:0 2px}" +
    "@media print{.pd-wrap{display:none}}";
  document.head.appendChild(css);

  var nav = document.createElement("nav");
  var wrap = document.createElement("div");
  wrap.className = "pd-wrap";
  nav.className = "pd-nav";
  nav.setAttribute("aria-label", "Site");
  nav.innerHTML =
    '<a href="../../index.html">← Topics</a><span class="pd-sep"></span>' +
    ["learn", "practice"].map(function (s) {
      return '<a href="../' + s + '/index.html"' + (s === section ? ' aria-current="page"' : "") + ">" + label[s] + "</a>";
    }).join("");
  wrap.appendChild(nav);
  document.body.insertBefore(wrap, document.body.firstChild);
})();
