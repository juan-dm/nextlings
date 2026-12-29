/* The map inside a project folder. Your AI puts a tiny page there, .nextlings/map.html, that only loads this file.
   This file loads the same app as the website. The map itself is read from .nextlings/map.js, next to that page.
   It stays on this computer, unless you share it.
   fonts-inline.css is made by publish.sh: a page on the disk may not load font files from a website */
(function () {
  var base = document.currentScript.src.replace(/[^\/]*$/, ""),
    parts = location.pathname.split("/");
  window.NextlingsLive = { base: base, name: decodeURIComponent(parts[parts.length - 3] || "project") };
  document.documentElement.lang = "en";
  var put = function (tag, o) {
    var e = document.createElement(tag);
    Object.keys(o).forEach(function (k) {
      e[k] = o[k];
    });
    document.head.appendChild(e);
  };
  /* The browser loads the map file as a script (see your-map.js). So this rule comes before anything else:
    only the app and files on this computer may load, and nothing may connect or be sent */
  var site = /^http/.test(base) ? base.replace(/\/$/, "") : "file:";
  put("meta", {
    httpEquiv: "Content-Security-Policy",
    content:
      "default-src 'none'; script-src " +
      site +
      " file: 'self'; style-src " +
      site +
      " 'unsafe-inline'; img-src " +
      site +
      " data:; font-src " +
      (site === "file:" ? "file: " : "") +
      "data:; connect-src 'none'; form-action 'none'",
  });
  put("meta", { name: "viewport", content: "width=device-width,initial-scale=1,interactive-widget=resizes-content" });
  put("link", { rel: "icon", href: base + "favicon.svg", type: "image/svg+xml" });
  ["design-system/tokens.css", "design-system/components/bundle.css", "home.css", "your-map.css"]
    .concat(/^http/.test(base) ? "fonts-inline.css" : [])
    .forEach(function (f) {
      put("link", { rel: "stylesheet", href: base + f });
    });
  document.addEventListener("DOMContentLoaded", function () {
    document.body.className = "sk";
    document.body.innerHTML = '<div id="page"></div>';
    ["design-system/components/bundle.js", "reader.js", "your-map.js"].forEach(function (f) {
      put("script", { async: false, src: base + f });
    });
  });
})();
