// Paisly Designs - site interactions
(function () {
  "use strict";

  // Load photos from data-img; fall back to a placeholder when the file is missing.
  document.querySelectorAll("[data-img]").forEach(function (el) {
    var src = el.getAttribute("data-img");
    var img = new Image();
    img.onload = function () { el.style.backgroundImage = "url('" + src + "')"; };
    img.onerror = function () { el.classList.add("placeholder"); };
    img.src = src;
  });

  // Header style on scroll
  var header = document.getElementById("header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  function setMenu(open) {
    links.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  links.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  // Reveal on scroll and count-up stats
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1600, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // Project filters
  var filters = document.querySelectorAll(".filter");
  var projects = document.querySelectorAll(".project");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      projects.forEach(function (p) {
        p.classList.toggle("hide", f !== "all" && p.getAttribute("data-cat") !== f);
      });
    });
  });

  // Testimonial slider
  var quotes = document.querySelectorAll(".quote");
  var dots = document.getElementById("quoteDots");
  var current = 0;
  function show(i) {
    quotes[current].classList.remove("active");
    dots.children[current].classList.remove("active");
    current = i;
    quotes[current].classList.add("active");
    dots.children[current].classList.add("active");
  }
  quotes.forEach(function (_, i) {
    var d = document.createElement("button");
    d.setAttribute("aria-label", "Show review " + (i + 1));
    if (i === 0) d.classList.add("active");
    d.addEventListener("click", function () { show(i); });
    dots.appendChild(d);
  });
  setInterval(function () { show((current + 1) % quotes.length); }, 6000);

  // Contact form: validate, then open the visitor's email app with the details.
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll("[required]").forEach(function (f) {
      var bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in your name, phone and a valid email."; return; }
    var d = new FormData(form);
    var body = ["Name: " + d.get("name"), "Phone: " + d.get("phone"), "Email: " + d.get("email"),
      "Project type: " + d.get("type"), "Budget: " + d.get("budget"), "", d.get("message")].join("\n");
    var to = document.querySelector('.contact-list a[href^="mailto:"]').getAttribute("href").slice(7);
    window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Project enquiry - " + d.get("type")) +
      "&body=" + encodeURIComponent(body);
    note.textContent = "Thank you! Your email app will open so you can send the enquiry.";
    form.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
