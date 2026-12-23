(function () {
  var $ = function (id) { return document.getElementById(id); }, e = window.esc;
  var SERVER = false, CSRF = "", DEFPW = false, dirty = false, cur = "dash", openIt = null, target = null, pfCat = "all", pfQ = "", bkCat = "", lim = {};
  var S = JSON.parse(JSON.stringify(SITE));
  var EDIT = ["text", "chips", "work", "quotes", "brands", "projects", "pricing", "awards", "about", "contact", "profile", "theme"];
  var ICONOPTS = ["film", "reel", "grade", "channel", "mega", "code", "ai", "gear", "chat", "phone", "up", "star"];
  var SOCOPTS = [["ig", "Instagram"], ["yt", "YouTube"], ["gh", "GitHub"], ["in", "LinkedIn"], ["fb", "Facebook"], ["x", "X (Twitter)"]];
  var PAL = [["#ff6a1a", "#7a2a00"], ["#1f8bff", "#0a2a5c"], ["#ff8a3d", "#2b1a4a"], ["#2fb4ff", "#4a1d00"], ["#3d7bff", "#7a2a00"]];
  var pal = function () { return PAL[Math.floor(Math.random() * PAL.length)]; };
  var gr = function (it) { return it && it.g ? "background:linear-gradient(135deg," + it.g[0] + "," + it.g[1] + ")" : ""; };
  var PHP = "background-image:url('../assets/profile-placeholder.svg')";

  /* ---------- helpers ---------- */
  function get(p) { return p.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S); }
  function set(p, v) { var ks = p.split("."), o = S; for (var i = 0; i < ks.length - 1; i++) o = o[ks[i]]; o[ks[ks.length - 1]] = v; }
  function src(v) { return /^(data:|https?:|\/)/.test(v) ? v : "../" + v; }
  function toast(m, bad) { var t = $("toast"); t.textContent = m; t.className = "toast show" + (bad ? " bad" : ""); clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = "toast"; }, 4500); }
  function changed() { dirty = true; $("dirty").hidden = false; }
  function payload() { var o = {}; EDIT.forEach(function (k) { o[k] = S[k]; }); return o; }
  function api(a, body) {
    return fetch("../api/api.php?a=" + a, { method: body ? "POST" : "GET", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-CSRF": CSRF }, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }, function () { return { ok: 0, err: "Server reply not understood.", status: r.status }; }); });
  }
  function download(name, text, type) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type || "application/json" })); a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  /* ---------- form fields ---------- */
  function inp(p, label, type, opts, wide) {
    var v = get(p), w = (wide || type === "area") ? " w" : ""; if (v == null) v = "";
    if (type === "area") return '<label class="fl' + w + '"><span>' + label + '</span><textarea data-p="' + p + '" rows="3">' + e(v) + "</textarea></label>";
    if (type === "sel") return '<label class="fl' + w + '"><span>' + label + '</span><select data-p="' + p + '">' + opts.map(function (o) { o = Array.isArray(o) ? o : [o, o]; return '<option value="' + e(o[0]) + '"' + (o[0] === v ? " selected" : "") + ">" + e(o[1]) + "</option>"; }).join("") + "</select></label>";
    if (type === "img") {
      var bg = v ? "background-image:url('" + e(src(v)) + "')" : (opts || "");
      return '<div class="imgf w"><div class="pv" style="' + bg + '"></div><div><b>' + label + '</b><button type="button" class="sb" data-act="img" data-p="' + p + '">Upload / change image</button>' + (v ? '<button type="button" class="sb dng" data-act="imgdel" data-p="' + p + '">Remove image</button>' : "") + "</div></div>";
    }
    var num = type === "num";
    return '<label class="fl' + w + '"><span>' + label + '</span><input data-p="' + p + '" data-num="' + (num ? 1 : 0) + '" type="' + (num ? "number" : type === "email" ? "email" : "text") + '" value="' + e(v) + '"' + (num ? ' step="any"' : "") + "></label>";
  }
  var BL = {};
  function list(b) {
    BL[b.path] = b;
    var arr = get(b.path) || [], h = '<div class="blk"><h3>' + b.label + "</h3>" + (b.hint ? '<p class="hint">' + b.hint + "</p>" : "");
    var cap = lim[b.path] || 40, shownN = 0, hiddenN = 0;
    arr.forEach(function (it, i) {
      if (b.filter && !b.filter(it)) return;
      if (shownN >= cap) { hiddenN++; return; }
      shownN++;
      var title = typeof it === "string" ? it : (it[b.title] || "Item " + (i + 1));
      var op = openIt && openIt.p === b.path && openIt.i === i ? " open" : "", d = ' data-p="' + b.path + '" data-i="' + i + '"';
      h += "<details class=\"it\"" + op + "><summary><b>" + e(title) + '</b><span class="ia"><button type="button" class="sb" data-act="up"' + d + ' title="Move up">&uarr;</button><button type="button" class="sb" data-act="down"' + d + ' title="Move down">&darr;</button><button type="button" class="sb dng" data-act="del"' + d + ">Remove</button></span></summary><div class=\"fg\">";
      b.item.forEach(function (f) {
        var o = typeof f[3] === "function" ? f[3](it) : f[3];
        h += inp(b.path + "." + i + (f[0] === "$" ? "" : "." + f[0]), f[1], f[2] || "text", o, f[4]);
      });
      h += "</div></details>";
    });
    if (hiddenN) h += '<button type="button" class="sb" data-act="more" data-p="' + b.path + '">Show more (' + hiddenN + ' hidden)</button> ';
    if (b.filter && !shownN) h += '<p class="hint">Nothing matches. Change the category or search above.</p>';
    return h + '<button type="button" class="btn add" data-act="add" data-p="' + b.path + '">+ Add ' + b.single + "</button></div>";
  }
  function fields(b) {
    return '<div class="blk"><h3>' + b.label + "</h3>" + (b.hint ? '<p class="hint">' + b.hint + "</p>" : "") + '<div class="fg">' + b.f.map(function (f) { return inp(f[0], f[1], f[2] || "text", f[3]); }).join("") + "</div></div>";
  }
  var T = function (k, l, t) { return ["text." + k, l, t]; };

  /* ---------- sections ---------- */
  var SEC = [
    { id: "dash", t: "Dashboard", html: dashHTML },
    { id: "home", t: "Home Page", d: "Hero, featured work, quotes, brands", c: function () { return S.work.length + " featured projects"; }, blocks: [
      { type: "fields", label: "Hero section", f: [T("home_hi", "Greeting line"), T("home_name", "Your name"), T("home_title", "Title"), T("home_tagline", "Tagline"), T("home_cta", "Button text"), T("home_cvBtn", "Download CV button text")] },
      { type: "fields", label: "Profile photo", f: [["profile", "Profile photo (also used on the About page)", "img", PHP]] },
      { type: "list", path: "chips", label: "Skill tags under your title", single: "tag", item: [["$", "Tag"]], mk: function () { return "New skill"; } },
      { type: "fields", label: "Section headings and buttons", hint: "The \"What I do\" cards on the Home page come from your Services & Prices.", f: [T("home_servicesTitle", "What I do heading"), T("home_workTitle", "Featured work heading"), T("home_workBtn", "Portfolio button"), T("home_quotesTitle", "Testimonials heading"), T("home_brandsTitle", "Brands heading")] },
      { type: "list", path: "work", label: "Featured work (thumbnails on the Home page)", single: "featured project", title: "t", item: [["t", "Project title"], ["c", "Category label"], ["img", "Thumbnail image", "img", gr]], mk: function () { return { t: "New project", c: "Video Editing", img: "", g: pal() }; } },
      { type: "list", path: "quotes", label: "Testimonials", single: "testimonial", title: "n", item: [["q", "Quote", "area"], ["n", "Client name"], ["r", "Role / company"]], mk: function () { return { q: "What the client said.", n: "Client name", r: "Role, Company" }; } },
      { type: "list", path: "brands", label: "Brand names in the sliding row", single: "brand", item: [["$", "Brand name"]], mk: function () { return "New Brand"; } },
      { type: "fields", label: "Closing call to action", f: [T("home_ctaTitle", "Heading"), T("home_ctaText", "Text"), T("home_ctaBtn", "Button text")] }
    ] },
    { id: "portfolio", t: "Portfolio Page", d: "Page text and all projects", c: function () { return S.projects.length + " projects"; }, blocks: [
      { type: "pfbar" },
      { type: "bulk" },
      { type: "list", path: "projects", label: "Projects", hint: "Use the category box and search above to find a project. Each project can have a live link and the tools you used.", single: "project", title: "t", filter: function (it) { return (pfCat === "all" || it.cat === pfCat) && (!pfQ || String(it.t || "").toLowerCase().indexOf(pfQ) > -1); }, item: [["t", "Title"], ["cat", "Category", "sel", function () { return S.cats.map(function (c) { return [c.k, c.l]; }); }], ["link", "Live link (GitHub Pages or tool address, starts with https://)", "text", null, true], ["tools", "Tools used (comma separated, e.g. ChatGPT, Claude)", "text", null, true], ["d", "One-line description (on the card)", "text", null, true], ["l", "Longer description (when opened)", "area"], ["img", "Thumbnail image", "img", gr]], mk: function () { return { cat: pfCat !== "all" ? pfCat : S.cats[0].k, t: "New project", d: "What I did on this project.", l: "More detail about this project.", g: pal(), img: "", link: "", tools: "" }; } },
      { type: "fields", label: "Page text", f: [T("pf_title", "Page heading"), T("pf_intro", "Intro line"), T("pf_ctaTitle", "Bottom heading"), T("pf_ctaText", "Bottom text"), T("pf_ctaBtn", "Bottom button")] }
    ] },
    { id: "about", t: "About Page", d: "Story, mission, timeline, experience, skills", c: function () { return S.about.timeline.length + " milestones"; }, blocks: [
      { type: "fields", label: "Story", f: [T("ab_title", "Page heading"), ["about.lead", "Headline sentence", "area"], ["about.mission", "Mission statement", "area"]] },
      { type: "list", path: "about.paras", label: "Story paragraphs", single: "paragraph", item: [["$", "Paragraph", "area"]], mk: function () { return "New paragraph."; } },
      { type: "list", path: "about.timeline", label: "Journey timeline", single: "milestone", title: "t", item: [["t", "Milestone"], ["d", "Short description", "area"]], mk: function () { return { t: "New milestone", d: "What happened." }; } },
      { type: "list", path: "about.experience", label: "Experience", single: "skill area", title: "n", item: [["n", "Skill area"], ["m", "Time (e.g. 6 months)"]], mk: function () { return { n: "New skill", m: "1 month" }; } },
      { type: "list", path: "about.skills", label: "Skill meters", single: "skill", title: "n", item: [["n", "Skill"], ["v", "Bar length, 0 to 100 (not shown as a number)", "num"]], mk: function () { return { n: "New skill", v: 80 }; } },
      { type: "fields", label: "Section headings and bottom call to action", f: [T("ab_journeyTitle", "Journey heading"), T("ab_expTitle", "Experience heading"), T("ab_skillsTitle", "Skills heading"), T("ab_awardsTitle", "Awards heading"), T("ab_ctaTitle", "Bottom heading"), T("ab_ctaText", "Bottom text"), T("ab_ctaBtn", "Bottom button"), T("ab_cvBtn", "Download CV button text")] }
    ] },
    { id: "services", t: "Services & Prices", d: "Add, remove and price services", c: function () { return S.pricing.length + " services"; }, blocks: [
      { type: "list", path: "pricing", label: "Services", hint: "Changes also update the \"What I do\" cards on the Home page.", single: "service", title: "t", item: [["t", "Service name"], ["i", "Icon", "sel", ICONOPTS], ["p", "Starting price (e.g. $150)"], ["u", "Price unit (e.g. per video)"], ["s", "One-line description (Home page)", "text", null, true], ["d", "Full description", "area"]], mk: function () { return { i: "star", t: "New service", s: "One short line about this service.", d: "Describe this service.", p: "$100", u: "per project" }; } },
      { type: "fields", label: "Page text", f: [T("sv_title", "Page heading"), T("sv_intro", "Intro line"), T("sv_ctaTitle", "Bottom heading"), T("sv_ctaText", "Bottom text"), T("sv_ctaBtn", "Bottom button")] }
    ] },
    { id: "awards", t: "Awards & Achievements", d: "Shown on the About page", c: function () { return S.awards.length + " awards"; }, blocks: [
      { type: "list", path: "awards", label: "Awards and achievements", hint: "Shown on the About page. Remove them all to hide the section.", single: "award", title: "t", item: [["t", "Title"], ["y", "Label (year, issuer or type)"], ["d", "Description", "area"]], mk: function () { return { t: "New achievement", y: "2026", d: "What you achieved." }; } }
    ] },
    { id: "contact", t: "Contact & Social", d: "Email, WhatsApp, social links, page text", c: function () { return S.contact.email; }, blocks: [
      { type: "fields", label: "Contact details", f: [["contact.email", "Email address", "email"], ["contact.whatsapp", "WhatsApp number (or a note like \"Available on request\")"], ["contact.endpoint", "Form service web address (optional, advanced)"]] },
      { type: "cv" },
      { type: "list", path: "contact.social", label: "Social media links", single: "social link", title: "n", item: [["n", "Name"], ["i", "Icon", "sel", SOCOPTS], ["u", "Link (https://...)", "text", null, true]], mk: function () { return { n: "Instagram", i: "ig", u: "https://" }; } },
      { type: "fields", label: "Page text", f: [T("ct_title", "Page heading"), T("ct_intro", "Intro line"), T("ct_invite", "Line above the form", "area"), T("ct_cvBtn", "CV link text"), T("ft_tagline", "Footer line (every page)")] }
    ] },
    { id: "images", t: "All Images", d: "Every image in one place", c: function () { return (S.work.length + S.projects.length + 1) + " image slots"; }, html: imagesHTML },
    { id: "theme", t: "Color Themes", d: "Change colors on every page", c: function () { return THEMES[S.theme].n; }, html: themeHTML },
    { id: "security", t: "Security", d: "Change username and password", c: function () { return DEFPW ? "Default password!" : "Login details"; }, html: securityHTML },
    { id: "backup", t: "Backup & Publish", d: "Download, restore or reset content", c: function () { return SERVER ? "Live on server" : "Test mode"; }, html: backupHTML }
  ];

  function pfbar() {
    var cnt = {}; S.projects.forEach(function (p) { cnt[p.cat] = (cnt[p.cat] || 0) + 1; });
    return '<div class="blk"><h3>Find projects</h3><div class="fg"><label class="fl"><span>Category</span><select data-flt="c"><option value="all">All categories (' + S.projects.length + ')</option>' + S.cats.map(function (c) { return '<option value="' + c.k + '"' + (pfCat === c.k ? " selected" : "") + ">" + e(c.l) + " (" + (cnt[c.k] || 0) + ")</option>"; }).join("") + '</select></label><label class="fl"><span>Search by title</span><input data-flt="q" value="' + e(pfQ) + '" placeholder="Type to search"></label></div></div>';
  }
  function bulk() {
    var c = bkCat || (pfCat !== "all" ? pfCat : S.cats[0].k);
    return '<div class="blk"><h3>Add many projects at once</h3><p class="hint">Choose a category. Then either paste one project per line like <b>Title | Link | One-line description</b> (link and description are optional), or choose many images and each image becomes a project titled from its file name.</p><div class="fg"><label class="fl"><span>Category for the new projects</span><select id="bkc" data-flt="b">' + S.cats.map(function (x) { return '<option value="' + x.k + '"' + (x.k === c ? " selected" : "") + ">" + e(x.l) + "</option>"; }).join("") + '</select></label><label class="fl"><span>Tools used (optional, applies to all)</span><input id="bkt" placeholder="ChatGPT, Claude"></label><label class="fl w"><span>Paste your list here</span><textarea id="bkx" rows="5" placeholder="My Portfolio Site | https://yourname.github.io/site | Built and published a responsive site."></textarea></label></div><div class="row"><button class="btn" type="button" data-act="bulk">Add pasted list</button><button class="btn ghost" type="button" data-act="bulkimg">Choose images to add</button></div></div>';
  }
  function cvblock() {
    return '<div class="blk"><h3>CV (resume PDF)</h3><p class="hint">Visitors get a Download CV button on the Home, About and Contact pages. Upload a PDF, or type a file address. Clear the box to hide the buttons.</p><div class="fg">' + inp("contact.cv", "CV file address", "text", null, true) + '</div><div class="row"><button class="btn ghost" type="button" data-act="cvup">Upload CV (PDF)</button></div></div>';
  }
  function cvUpload() {
    var i = document.createElement("input"); i.type = "file"; i.accept = "application/pdf,.pdf";
    i.onchange = function () {
      var f = i.files[0]; if (!f) return;
      if (SERVER) {
        var fd = new FormData(); fd.append("f", f, "cv.pdf"); toast("Uploading CV...");
        fetch("../api/api.php?a=upload", { method: "POST", credentials: "same-origin", headers: { "X-CSRF": CSRF }, body: fd }).then(function (r) { return r.json(); })
          .then(function (j) { if (!j.ok) throw j.err; set("contact.cv", j.path); changed(); render(); toast("CV uploaded. Press Save & publish to make it live."); })
          .catch(function (m) { toast(typeof m === "string" ? m : "Upload failed.", 1); });
      } else {
        if (f.size > 1500000) return toast("In test mode the CV must be under 1.5 MB.", 1);
        var r = new FileReader(); r.onload = function () { set("contact.cv", r.result); changed(); render(); toast("CV added for testing. Press Save."); }; r.readAsDataURL(f);
      }
    };
    i.click();
  }
  function block(b) { return b.type === "list" ? list(b) : b.type === "pfbar" ? pfbar() : b.type === "bulk" ? bulk() : b.type === "cv" ? cvblock() : fields(b); }
  function dashHTML() {
    return '<p class="hint" style="margin-bottom:1rem">Pick a section to edit. When you are done, press <b>Save &amp; publish</b> at the top.</p><div class="cards">' +
      SEC.slice(1).map(function (s) { return '<button type="button" class="dc" data-act="goto" data-s="' + s.id + '"><span>' + s.t + "</span><small>" + s.d + "</small><br><small style=\"color:var(--or)\">" + e(s.c()) + "</small></button>"; }).join("") + "</div>";
  }
  function imagesHTML() {
    return '<div class="blk"><h3>Profile photo</h3><div class="fg">' + inp("profile", "Profile photo (Home and About pages)", "img", PHP) + "</div></div>" +
      '<div class="blk"><h3>Home page: featured work thumbnails</h3><div class="fg">' + S.work.map(function (w, i) { return inp("work." + i + ".img", w.t, "img", gr(w)); }).join("") + "</div></div>" +
      '<div class="blk"><h3>Portfolio page: project thumbnails</h3><div class="fg">' + S.projects.slice(0, 30).map(function (p, i) { return inp("projects." + i + ".img", p.t, "img", gr(p)); }).join("") + (S.projects.length > 30 ? '<p class="hint w">Showing the first 30 projects. Open <b>Portfolio Page</b> to change the image of any other project.</p>' : "") + "</div></div>";
  }
  function themeHTML() {
    return '<div class="blk"><h3>Choose a theme</h3><p class="hint">Choosing a theme changes the colors on every page of your website and publishes it right away.</p><div class="themes">' +
      Object.keys(THEMES).map(function (k) { var t = THEMES[k]; return '<button type="button" class="th' + (S.theme === k ? " on" : "") + '" data-act="theme" data-k="' + k + '" style="background:' + t.bg + '"><i style="background:' + t.a1 + '"></i><i style="background:' + t.a2 + '"></i><i style="background:' + t.card + '"></i><b style="color:' + t.tx + '">' + t.n + "</b></button>"; }).join("") + "</div></div>";
  }
  function securityHTML() {
    return '<div class="blk"><h3>Change your login</h3><p class="hint">Use at least 8 characters for the new password.</p><div class="fg"><label class="fl w"><span>Current password</span><input id="sc" type="password" autocomplete="current-password"></label><label class="fl"><span>New username</span><input id="su" value="admin" autocomplete="username"></label><span></span><label class="fl"><span>New password</span><input id="sp" type="password" autocomplete="new-password"></label><label class="fl"><span>Repeat new password</span><input id="sp2" type="password" autocomplete="new-password"></label></div><div class="row"><button class="btn" type="button" data-act="chpw">Update login</button></div></div>';
  }
  function backupHTML() {
    return '<div class="blk"><h3>Backup &amp; restore</h3><p class="hint">Download a copy of all your content, or restore one you saved earlier.</p><div class="row"><button class="btn ghost" type="button" data-act="export">Download backup</button><button class="btn ghost" type="button" data-act="import">Restore from backup</button></div></div>' +
      (SERVER ? "" : '<div class="blk"><h3>Publish without a server</h3><p class="hint">Test mode keeps changes in this browser only. To put them on a hosting account without PHP, download this file and upload it to the <b>data</b> folder, replacing the old <b>site.js</b>.</p><div class="row"><button class="btn" type="button" data-act="dlsite">Download site.js</button></div></div>') +
      '<div class="blk"><h3>Start over</h3><p class="hint">Puts every text, list and image back to the original sample content. Nothing changes on the live site until you press Save &amp; publish.</p><div class="row"><button class="btn ghost" type="button" data-act="reset">Reset to original content</button></div></div>';
  }

  /* ---------- render ---------- */
  function render() {
    var y = window.scrollY, s = SEC.filter(function (x) { return x.id === cur; })[0];
    $("ptitle").textContent = s.t;
    $("view").innerHTML = s.html ? s.html() : s.blocks.map(block).join("");
    $("snav").innerHTML = SEC.map(function (x) { return '<button type="button" data-act="goto" data-s="' + x.id + '" class="' + (x.id === cur ? "on" : "") + '">' + x.t + "</button>"; }).join("");
    var b = '<div class="ban">' + (SERVER ? "Connected to your website server. <b>Save &amp; publish</b> updates the live website for every visitor." : "<b>Test mode:</b> no server was found, so changes are saved in this browser only. Use <b>View website</b> here to preview them.") + "</div>";
    if (DEFPW) b += '<div class="ban warn">You are still using the default login (admin / Admin@123). Change it now before your website goes live. <button type="button" class="sb" data-act="goto" data-s="security">Change password</button></div>';
    $("banners").innerHTML = b;
    window.scrollTo(0, y);
  }

  /* ---------- events ---------- */
  $("view").addEventListener("input", function (ev) {
    var t = ev.target, p = t.dataset && t.dataset.p, fl = t.dataset && t.dataset.flt;
    if (fl) {
      if (fl === "b") { bkCat = t.value; return; }
      if (fl === "c") pfCat = t.value; else pfQ = t.value.trim().toLowerCase();
      lim.projects = 0; render();
      if (fl === "q") { var q = document.querySelector('[data-flt="q"]'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
      return;
    }
    if (!p) return;
    set(p, t.dataset.num === "1" ? (t.value === "" ? 0 : +t.value) : t.value);
    changed();
  });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-act]");
    if (!b) return;
    var a = b.dataset.act, p = b.dataset.p, i = +b.dataset.i;
    if (b.closest("summary")) ev.preventDefault();
    if (a === "goto") { cur = b.dataset.s; openIt = null; render(); window.scrollTo(0, 0); }
    else if (a === "add") { var arr = get(p); arr.push(BL[p].mk()); openIt = { p: p, i: arr.length - 1 }; lim[p] = 99999; changed(); render(); }
    else if (a === "more") { lim[p] = (lim[p] || 40) + 40; render(); }
    else if (a === "cvup") cvUpload();
    else if (a === "bulk") bulkText();
    else if (a === "bulkimg") bulkPick();
    else if (a === "del") { if (confirm("Remove this item?")) { get(p).splice(i, 1); openIt = null; changed(); render(); } }
    else if (a === "up" || a === "down") { var l = get(p), j = a === "up" ? i - 1 : i + 1; if (j >= 0 && j < l.length) { var x = l[i]; l[i] = l[j]; l[j] = x; openIt = { p: p, i: j }; changed(); render(); } }
    else if (a === "img") { target = p; $("file").click(); }
    else if (a === "imgdel") { set(p, ""); changed(); render(); }
    else if (a === "theme") { S.theme = b.dataset.k; applyTheme(S.theme); changed(); render(); save(); }
    else if (a === "chpw") changePw();
    else if (a === "export") download("website-backup.json", JSON.stringify(payload(), null, 1));
    else if (a === "dlsite") download("site.js", "window.SITE_OVERRIDE=" + JSON.stringify(payload()) + ";", "text/javascript");
    else if (a === "import") importFile();
    else if (a === "reset") { if (confirm("Reset ALL content to the original sample content?")) { EDIT.forEach(function (k) { S[k] = JSON.parse(JSON.stringify(SITE_DEFAULTS[k])); }); applyTheme(S.theme); changed(); render(); toast("Content reset. Press Save & publish to apply."); } }
  });
  window.addEventListener("beforeunload", function (ev) { if (dirty) { ev.preventDefault(); ev.returnValue = ""; } });

  /* ---------- images ---------- */
  function resize(file, max) {
    return new Promise(function (res, rej) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        var x = c.getContext("2d"); x.fillStyle = "#16171b"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); c.toBlob(function (b) { b ? res(b) : rej(); }, "image/jpeg", SERVER ? .85 : .78);
      };
      img.onerror = rej; img.src = u;
    });
  }
  function prepImg(f) {
    return resize(f, SERVER ? 1600 : 900).then(function (blob) {
      if (SERVER) {
        var fd = new FormData(); fd.append("f", blob, "image.jpg");
        return fetch("../api/api.php?a=upload", { method: "POST", credentials: "same-origin", headers: { "X-CSRF": CSRF }, body: fd }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw j.err || "Upload failed."; return j.path; });
      }
      return new Promise(function (ok) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.readAsDataURL(blob); });
    });
  }
  $("file").onchange = function () {
    var f = this.files[0], p = target; this.value = "";
    if (!f || !p) return;
    toast("Preparing image...");
    prepImg(f).then(function (url) { set(p, url); changed(); render(); toast("Image added. Press Save & publish to make it live."); })
      .catch(function (m) { toast(typeof m === "string" ? m : "Could not use that image. Try a JPG or PNG.", 1); });
  };
  function newProject(c, t, d, img, link, tools) { return { cat: c, t: t, d: d || "", l: d || "", img: img || "", g: pal(), link: link || "", tools: tools || "" }; }
  function bulkText() {
    var c = $("bkc").value, tl = $("bkt").value.trim();
    var lines = $("bkx").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    if (!lines.length) return toast("Paste at least one line first.", 1);
    lines.forEach(function (ln) { var x = ln.split("|").map(function (s) { return s.trim(); }); S.projects.push(newProject(c, x[0], x[2], "", x[1], tl)); });
    pfCat = c; bkCat = c; lim.projects = 0; changed(); render(); toast(lines.length + " projects added. Press Save & publish to make them live.");
  }
  function bulkPick() {
    var c = $("bkc").value, tl = $("bkt").value.trim(), inp2 = document.createElement("input");
    inp2.type = "file"; inp2.accept = "image/*"; inp2.multiple = true;
    inp2.onchange = function () {
      var q = [].slice.call(inp2.files), total = q.length, n = 0;
      (function next() {
        if (!q.length) { pfCat = c; bkCat = c; lim.projects = 0; changed(); render(); return toast(n + " image projects added. Press Save & publish to make them live."); }
        var f = q.shift(); toast("Adding image " + (total - q.length) + " of " + total + "...");
        prepImg(f).then(function (url) {
          var t = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim(); t = t.charAt(0).toUpperCase() + t.slice(1);
          S.projects.push(newProject(c, t || "Untitled", "", url, "", tl)); n++; next();
        }).catch(function () { next(); });
      })();
    };
    inp2.click();
  }

  /* ---------- save / login ---------- */
  function save() {
    if (SERVER) {
      return api("save", { data: payload() }).then(function (j) {
        if (j.ok) { dirty = false; $("dirty").hidden = true; toast("Published! Your live website is updated."); }
        else if (j.status === 401) { toast("Your session ended. Please log in again.", 1); showLogin(); }
        else toast("Could not save: " + (j.err || "unknown error"), 1);
      }, function () { toast("Could not reach the server.", 1); });
    }
    try {
      localStorage.setItem("rz_site", JSON.stringify(payload())); localStorage.setItem("rz_local", "1");
      dirty = false; $("dirty").hidden = true; toast("Saved in this browser. Click View website to see it.");
    } catch (x) { toast("Browser storage is full. Use fewer or smaller images.", 1); }
  }
  $("saveBtn").onclick = save;

  function hsh(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return "x" + (h >>> 0).toString(36) + s.length; }
  function cred() { try { var c = JSON.parse(localStorage.getItem("rz_cred")); if (c) return c; } catch (x) {} return { u: "admin", h: hsh("Admin@123"), d: 1 }; }

  function changePw() {
    var c = $("sc").value, u = $("su").value.trim(), p = $("sp").value;
    if (p !== $("sp2").value) return toast("The two new passwords do not match.", 1);
    if (!u || p.length < 8) return toast("Use a username and a new password of at least 8 characters.", 1);
    if (p === "Admin@123") return toast("Please choose a password different from the default one.", 1);
    if (SERVER) api("passwd", { cur: c, u: u, p: p }).then(function (j) { if (j.ok) { DEFPW = false; render(); toast("Login updated. Use the new details next time."); } else toast(j.err || "Could not update.", 1); });
    else {
      if (hsh(c) !== cred().h) return toast("Your current password is wrong.", 1);
      localStorage.setItem("rz_cred", JSON.stringify({ u: u, h: hsh(p), d: 0 })); DEFPW = false; render(); toast("Login updated for test mode.");
    }
  }
  function importFile() {
    var i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json";
    i.onchange = function () {
      var r = new FileReader();
      r.onload = function () {
        try { var d = JSON.parse(r.result); EDIT.forEach(function (k) { if (d[k] !== undefined) S[k] = d[k]; }); applyTheme(S.theme); changed(); render(); toast("Backup loaded. Press Save & publish to apply."); }
        catch (x) { toast("That file is not a valid backup.", 1); }
      };
      r.readAsText(i.files[0]);
    };
    i.click();
  }

  function showApp() { $("login").hidden = true; $("app").hidden = false; render(); }
  function showLogin() {
    $("app").hidden = true; $("login").hidden = false;
    $("lmode").textContent = SERVER ? "Log in to manage your website." : "Test mode: no server found. Changes are saved in this browser only.";
    $("lp").value = ""; $("lerr").textContent = "";
  }
  $("lf").onsubmit = function (ev) {
    ev.preventDefault();
    var u = $("lu").value.trim(), p = $("lp").value;
    if (SERVER) {
      api("login", { u: u, p: p }).then(function (j) {
        if (j.ok) { CSRF = j.csrf; DEFPW = !!j.default; showApp(); } else $("lerr").textContent = j.err || "Could not log in.";
      }, function () { $("lerr").textContent = "Could not reach the server."; });
    } else {
      var c = cred();
      if (u === c.u && hsh(p) === c.h) { sessionStorage.setItem("rz_auth", "1"); DEFPW = !!c.d; showApp(); } else $("lerr").textContent = "Wrong username or password.";
    }
  };
  $("outBtn").onclick = function () {
    if (dirty && !confirm("You have unsaved changes. Log out anyway?")) return;
    dirty = false;
    if (SERVER) api("logout", {}); else sessionStorage.removeItem("rz_auth");
    showLogin();
  };

  /* ---------- start ---------- */
  fetch("../api/api.php?a=ping", { credentials: "same-origin" }).then(function (r) { return r.text(); }).then(function (t) {
    var j = JSON.parse(t);
    if (!j || j.ok !== 1) throw 0;
    SERVER = true; CSRF = j.csrf; DEFPW = !!j.default;
    if (localStorage.getItem("rz_local") === "1") { localStorage.removeItem("rz_local"); localStorage.removeItem("rz_site"); location.reload(); return; }
    j.auth ? showApp() : showLogin();
  }).catch(function () {
    SERVER = false;
    sessionStorage.getItem("rz_auth") === "1" ? (DEFPW = !!cred().d, showApp()) : showLogin();
  });
})();
