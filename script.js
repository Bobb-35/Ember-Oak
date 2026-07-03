// ============================================================
// Ember & Oak — simple shared JavaScript
// Toggles the mobile navigation menu (hamburger) below 768px
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      // Update accessible state
      var expanded = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  // Friendly confirmation for the contact form (no backend)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Asante sana! Your message has been received. Karibu Ember & Oak!');
      form.reset();
    });
  }
});
