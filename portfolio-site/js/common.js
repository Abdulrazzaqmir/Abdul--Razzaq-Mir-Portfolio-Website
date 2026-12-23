(function () {
  var D = window.SITE, $ = function (id) { return document.getElementById(id); };
  $("soc").innerHTML = socialHTML(D.contact.social);
  $("yr").textContent = new Date().getFullYear();
  var nav = $("nav"), menu = $("menu"), burger = $("burger");
  addEventListener("scroll", function () { nav.classList.toggle("sc", scrollY > 30); }, { passive: true });
  burger.onclick = function () {
    var o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  };
})();
