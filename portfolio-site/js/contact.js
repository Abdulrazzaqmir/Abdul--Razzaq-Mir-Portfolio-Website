(function () {
  var C = window.SITE.contact, $ = function (id) { return document.getElementById(id); };
  $("cMail").href = "mailto:" + C.email; $("cMail").textContent = C.email;
  $("cWa").textContent = C.whatsapp;
  $("cSoc").innerHTML = socialHTML(C.social);

  var f = $("cf"), st = $("fs");
  function msg(t, ok) { st.textContent = t; st.className = "fstat show " + (ok ? "ok" : "err"); }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (f.website.value) return; // spam trap
    if (!f.checkValidity()) {
      f.classList.add("tried");
      var bad = f.querySelector(":invalid");
      bad.focus();
      return msg("Please fill in every field with a valid value.", false);
    }
    var d = { name: f.name.value.trim(), email: f.email.value.trim(), project: f.project.value, budget: f.budget.value, message: f.message.value.trim() };
    if (C.endpoint) {
      msg("Sending...", true);
      fetch(C.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) })
        .then(function (r) {
          if (!r.ok) throw 0;
          f.reset(); f.classList.remove("tried");
          msg("Thanks, " + d.name + "! Your message is on its way. I'll reply within a day.", true);
        })
        .catch(function () { msg("Something went wrong. Please email " + C.email + " directly.", false); });
    } else {
      var body = "Name: " + d.name + "\nEmail: " + d.email + "\nProject type: " + d.project + "\nBudget: " + d.budget + "\n\n" + d.message;
      location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Project inquiry: " + d.project) + "&body=" + encodeURIComponent(body);
      msg("Your email app should open with your message ready to send. If it doesn't, email " + C.email + " directly.", true);
    }
  });

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: .1 });
  document.querySelectorAll(".rv").forEach(function (el, i) { el.style.transitionDelay = i * 0.12 + "s"; io.observe(el); });
})();
