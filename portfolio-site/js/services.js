(function () {
  var D = window.SITE, $ = function (id) { return document.getElementById(id); };
  $("svgrid").innerHTML = D.pricing.map(function (s, i) {
    return '<article class="sv" style="--d:' + (i % 2) * 0.12 + 's"><div class="sic"><svg viewBox="0 0 24 24">' + (ICONS[s.i] || ICONS.star) + '</svg></div><h2>' + esc(s.t) + '</h2><p>' + esc(s.d) + '</p><div class="sp"><div><small>Starting at</small><b>' + esc(s.p) + '</b> <span>' + esc(s.u) + '</span></div><a class="btn ghost sm" href="contact.html">Book this</a></div></article>';
  }).join("");

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: .15 });
  document.querySelectorAll(".sv,.rv").forEach(function (el) { io.observe(el); });
})();
