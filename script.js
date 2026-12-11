// Sindhu S - Portfolio scripts
document.addEventListener("DOMContentLoaded", function () {

  // 1. Current year in footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // 2. Show initials if the profile photo is missing
  var photo = document.getElementById("profilePhoto");
  var fallback = document.getElementById("photoFallback");
  function showFallback() { photo.style.display = "none"; fallback.hidden = false; }
  photo.addEventListener("error", showFallback);
  if (photo.complete && photo.naturalWidth === 0) showFallback();

  // 3. Mobile menu
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Navbar shadow on scroll
  var navbar = document.getElementById("navbar");
  window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  });

  // 5. Highlight the current section in the menu
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = links.querySelectorAll("a");
  function setActive() {
    var pos = window.scrollY + 120;
    var current = "home";
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s.id; });
    navAnchors.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", setActive);
  setActive();

  // 6. Contact form: opens the visitor's email app with the message filled in
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email and message.";
      status.className = "form-status error";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "Please enter a valid email address.";
      status.className = "form-status error";
      return;
    }

    var to = document.getElementById("emailLink").textContent.trim();
    var subject = encodeURIComponent("Portfolio message from " + name);
    var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
    status.textContent = "Opening your email app...";
    status.className = "form-status";
    window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
  });
});
