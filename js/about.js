(function () {
  var A = window.SITE.about, $ = function (id) { return document.getElementById(id); };
  $("lead").textContent = A.lead;
  $("paras").innerHTML = A.paras.map(function (p) { return "<p>" + p + "</p>"; }).join("");
  $("mission").innerHTML = "<small>My mission</small><p>" + A.mission + "</p>";
  $("tl").innerHTML = A.timeline.map(function (m) {
    return '<li class="rv"><span class="dot"></span><div class="tc"><b>' + esc(m.t) + '</b><p>' + esc(m.d) + '</p></div></li>';
  }).join("");
  $("exp").innerHTML = A.experience.map(function (x, i) {
    return '<div class="ex rv" style="transition-delay:' + i * 0.08 + 's"><b>' + esc(x.m) + '</b><span>' + esc(x.n) + '</span></div>';
  }).join("");
  $("skills").innerHTML = A.skills.map(function (s, i) {
    return '<div class="sk rv" style="--d:' + i * 0.1 + 's"><b class="sn">' + esc(s.n) + '</b><div class="bar" aria-hidden="true"><i data-v="' + s.v + '"></i></div></div>';
  }).join("");

  var aw = window.SITE.awards || [];
  if (aw.length) {
    $("awSec").hidden = false;
    $("aw").innerHTML = aw.map(function (a) {
      return '<article class="awc"><svg viewBox="0 0 24 24">' + ICONS.star + '</svg><small>' + esc(a.y) + '</small><b>' + esc(a.t) + '</b><p>' + esc(a.d) + '</p></article>';
    }).join("");
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      t.classList.add("in");
      var bar = t.querySelector(".bar i");
      if (bar) bar.style.width = bar.dataset.v + "%";
      io.unobserve(t);
    });
  }, { threshold: .2 });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });
})();
