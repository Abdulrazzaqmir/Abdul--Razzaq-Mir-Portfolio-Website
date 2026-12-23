(function () {
  var D = window.SITE, $ = function (id) { return document.getElementById(id); }, e = window.esc;

  $("chips").innerHTML = D.chips.map(function (c) { return "<li>" + e(c) + "</li>"; }).join("");
  $("services").innerHTML = D.pricing.map(function (s) {
    return '<article class="svc"><svg viewBox="0 0 24 24">' + (ICONS[s.i] || ICONS.star) + '</svg><h4>' + e(s.t) + '</h4><p>' + e(s.s || s.d) + '</p></article>';
  }).join("");
  $("work").innerHTML = D.work.map(function (w) {
    var art = w.img ? '<img class="im" src="' + e(w.img) + '" alt="' + e(w.t) + '" loading="lazy">'
      : '<div class="im" style="background:radial-gradient(circle at 30% 25%,' + w.g[0] + ',transparent 60%),linear-gradient(135deg,' + w.g[1] + ',var(--bg))"></div>';
    return '<article class="thumb">' + art + '<div class="play"></div><div class="cap"><b>' + e(w.t) + '</b><small>' + e(w.c) + '</small></div></article>';
  }).join("");
  $("track").innerHTML = D.quotes.map(function (q) {
    return '<div class="q"><div class="qc"><p>' + e(q.q) + '</p><b>' + e(q.n) + '</b><small>' + e(q.r) + '</small></div></div>';
  }).join("");
  var bl = D.brands.map(function (b) { return "<span>" + e(b) + "</span>"; }).join("");
  $("brands").innerHTML = bl + bl;
  $("soc").innerHTML = socialHTML(D.contact.social);
  $("yr").textContent = new Date().getFullYear();

  var nav = $("nav"), menu = $("menu"), burger = $("burger");
  addEventListener("scroll", function () { nav.classList.toggle("sc", scrollY > 30); }, { passive: true });
  burger.onclick = function () { var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };

  var chips = document.querySelectorAll("#chips li"), ci = 0;
  if (chips.length) setInterval(function () {
    chips.forEach(function (c) { c.classList.remove("hl"); });
    chips[ci++ % chips.length].classList.add("hl");
  }, 1800);

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) {
      if (!x.isIntersecting) return;
      x.target.classList.add("in");
      io.unobserve(x.target);
    });
  }, { threshold: .15 });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  var track = $("track"), dots = $("dots"), i = 0, n = D.quotes.length, timer;
  D.quotes.forEach(function (_, k) {
    var b = document.createElement("button");
    b.setAttribute("aria-label", "Show testimonial " + (k + 1));
    b.onclick = function () { go(k); auto(); };
    dots.appendChild(b);
  });
  function go(k) {
    if (!n) return;
    i = (k + n) % n;
    track.style.transform = "translateX(-" + i * 100 + "%)";
    [].forEach.call(dots.children, function (d, j) { d.classList.toggle("on", j === i); });
  }
  function auto() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 5500); }
  track.onclick = function () { go(i + 1); auto(); };
  go(0); auto();
})();
