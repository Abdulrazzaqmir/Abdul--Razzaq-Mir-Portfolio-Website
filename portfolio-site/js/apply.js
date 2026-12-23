/* Loads saved Admin Panel content, applies the colour theme, fills editable text. Runs before the page draws. */
(function () {
  var S = window.SITE;
  window.THEMES = {
    charcoal: { n: "Charcoal Orange", bg: "#16171b", card: "#1e2026", line: "#2c2f38", tx: "#f3f1ee", mut: "#a3a7b3", dim: "#5a5e6b", a1: "#ff6a1a", a1b: "#ff8a3d", a2: "#1fa2ff" },
    midnight: { n: "Midnight Blue", bg: "#0b1226", card: "#121b36", line: "#223056", tx: "#eaf0ff", mut: "#9fb0d6", dim: "#4a5a85", a1: "#4f8cff", a1b: "#7fb0ff", a2: "#22d3ee" },
    purple: { n: "Slate Purple", bg: "#1a1822", card: "#232030", line: "#34304a", tx: "#f1eefa", mut: "#aaa3c4", dim: "#5f5a7a", a1: "#a56bff", a1b: "#c49bff", a2: "#ff5fa2" },
    emerald: { n: "Emerald Dark", bg: "#0d1714", card: "#14231e", line: "#223a32", tx: "#eaf6f1", mut: "#9dbdb2", dim: "#4a6b5f", a1: "#19c37d", a1b: "#4de3a2", a2: "#f5c542" }
  };
  window.ICONS = {
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5"/>',
    reel: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 10l3 2-3 2z"/>',
    grade: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10M4 12h4M12 12h8"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    channel: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4M10 9l5 2-5 2z"/>',
    mega: '<path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    ai: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    up: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    chat: '<path d="M21 12a8 8 0 01-11.5 7.2L4 20l1-4.5A8 8 0 1121 12z"/><path d="M9 11h6M9 14h3"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>',
    yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
    in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    gh: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>',
    x: '<path d="M4 4l16 16M20 4L4 20"/>'
  };
  window.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  window.socialHTML = function (list, cls) {
    return (list || []).map(function (s) {
      return '<a href="' + esc(s.u) + '" aria-label="' + esc(s.n) + '" title="' + esc(s.n) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24">' + (ICONS[s.i] || ICONS.star) + "</svg></a>";
    }).join("");
  };

  // Merge saved content: from the server file (data/site.js), or from this browser when testing without a server.
  window.SITE_DEFAULTS = JSON.parse(JSON.stringify(S));
  var ov = window.SITE_OVERRIDE || {};
  try { if (localStorage.getItem("rz_local") === "1") ov = JSON.parse(localStorage.getItem("rz_site")) || ov; } catch (e) {}
  Object.keys(ov).forEach(function (k) {
    var a = S[k], b = ov[k], obj = function (v) { return v && typeof v === "object" && !Array.isArray(v); };
    S[k] = obj(a) && obj(b) ? Object.assign({}, a, b) : b;
  });

  function rgb(h) { h = h.replace("#", ""); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(","); }
  window.applyTheme = function (key) {
    var t = THEMES[key] || THEMES.charcoal, r = document.documentElement.style;
    [["bg", t.bg], ["card", t.card], ["line", t.line], ["tx", t.tx], ["mut", t.mut], ["dim", t.dim], ["or", t.a1], ["or2", t.a1b], ["bl", t.a2],
     ["bgr", rgb(t.bg)], ["cardr", rgb(t.card)], ["orr", rgb(t.a1)], ["blr", rgb(t.a2)]].forEach(function (p) { r.setProperty("--" + p[0], p[1]); });
  };
  applyTheme(S.theme);

  window.applyText = function () {
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var v = S.text && S.text[el.getAttribute("data-t")];
      if (v) el.textContent = v;
    });
    var cv = S.contact && S.contact.cv;
    document.querySelectorAll("[data-cv]").forEach(function (l) {
      if (cv) { l.href = cv; l.setAttribute("download", "Abdul-Razzaq-Mir-CV.pdf"); } else l.hidden = true;
    });
    if (S.profile) document.querySelectorAll("[data-profile]").forEach(function (i) { i.src = S.profile; });
  };
  document.addEventListener("DOMContentLoaded", applyText);
})();
