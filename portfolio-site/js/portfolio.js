(function () {
  var D = window.SITE, $ = function (id) { return document.getElementById(id); };
  var tabs = $("tabs"), pill = $("pill"), grid = $("pgrid"), lb = $("lb"), more = $("more");
  var PAGE = 12, shown = 0, cur = "", list = [], at = 0, opener = null, timer;

  function art(p) {
    return p.img ? '<img class="im" src="' + esc(p.img) + '" alt="' + esc(p.t) + '" loading="lazy">'
      : '<span class="im" style="background:radial-gradient(circle at 30% 25%,' + p.g[0] + ',transparent 60%),linear-gradient(135deg,' + p.g[1] + ',var(--bg))"></span>';
  }
  function label(k) { var c = D.cats.filter(function (c) { return c.k === k; })[0]; return c ? c.l : ""; }

  D.cats.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = c.l; b.dataset.k = c.k;
    b.setAttribute("role", "tab");
    b.onclick = function () { if (c.k !== cur) show(c.k); };
    tabs.appendChild(b);
  });
  function movePill() {
    var a = tabs.querySelector(".on");
    if (!a) return;
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = "translateX(" + a.offsetLeft + "px)";
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12 });

  function addCards(a, b) {
    grid.insertAdjacentHTML("beforeend", list.slice(a, b).map(function (p, k) {
      return '<button type="button" class="pc" data-i="' + (a + k) + '"><span class="pt">' + art(p) + '</span><span class="pb"><b>' + esc(p.t) + '</b>' + (p.d ? '<span>' + esc(p.d) + '</span>' : "") + '</span></button>';
    }).join(""));
    for (var k = a; k < b; k++) { var c = grid.children[k]; c.style.setProperty("--d", ((k - a) % 3) * 0.09 + "s"); io.observe(c); }
    shown = b;
    more.hidden = shown >= list.length;
    more.textContent = "Show more projects (" + (list.length - shown) + " left)";
  }
  function render() {
    grid.innerHTML = "";
    grid.classList.remove("swap");
    if (!list.length) { grid.innerHTML = '<p class="empty">No projects in this category yet.</p>'; more.hidden = true; return; }
    addCards(0, Math.min(PAGE, list.length));
  }
  more.onclick = function () { addCards(shown, Math.min(shown + PAGE, list.length)); };

  function show(k, instant) {
    var first = !cur;
    cur = k;
    [].forEach.call(tabs.querySelectorAll("button"), function (b) {
      var on = b.dataset.k === k;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
    });
    if (first) { pill.style.transition = "none"; movePill(); void pill.offsetWidth; pill.style.transition = ""; }
    else movePill();
    var act = tabs.querySelector(".on");
    if (act.scrollIntoView) act.scrollIntoView({ inline: "center", block: "nearest" });
    list = D.projects.filter(function (p) { return p.cat === k; });
    clearTimeout(timer);
    if (instant) return render();
    grid.classList.add("swap");
    timer = setTimeout(render, 280);
    history.replaceState(null, "", "#" + k);
  }

  function fill() {
    var p = list[at];
    $("lbI").innerHTML = art(p);
    $("lbC").textContent = label(p.cat);
    $("lbT").textContent = p.t;
    $("lbD").textContent = [p.d, p.l].filter(Boolean).join(" ");
    var tl = String(p.tools || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    $("lbTl").innerHTML = tl.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    var L = $("lbL"), ok = /^https?:\/\//i.test(p.link || "");
    L.hidden = !ok;
    if (ok) { L.href = p.link; L.textContent = p.cat === "ai" ? "Open live tool" : p.cat === "web" ? "Visit live site" : "Visit project"; }
  }
  function open(i) {
    at = i; fill();
    opener = document.activeElement;
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("lbX").focus();
  }
  function close() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  function step(n) { at = (at + n + list.length) % list.length; fill(); }

  grid.onclick = function (e) { var c = e.target.closest(".pc"); if (c) open(+c.dataset.i); };
  $("lbX").onclick = close;
  $("lbPrev").onclick = function () { step(-1); };
  $("lbNext").onclick = function () { step(1); };
  lb.onclick = function (e) { if (e.target === lb) close(); };
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") {
      var f = [].filter.call(lb.querySelectorAll("button,a"), function (x) { return !x.hidden; }), a = document.activeElement;
      if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  var h = location.hash.slice(1);
  show(D.cats.some(function (c) { return c.k === h; }) ? h : D.cats[0].k, true);
  addEventListener("resize", movePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
})();
