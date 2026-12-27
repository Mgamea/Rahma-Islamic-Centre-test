/* ============================================================
   RAHMA ISLAMIC CENTRE — shared.js  v6
   Menu, horloge et formulaire de contact, communs aux pages.
============================================================ */

/* ---------- BARRE DE NAVIGATION ---------- */
(function () {
  var navbar = document.getElementById('navbar');
  var menu = document.getElementById('mobileMenu');
  var burger = document.getElementById('hamburger');

  function onScroll() { navbar.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    menu.classList.toggle('active', open);
    navbar.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    burger.innerHTML = '<i class="fas ' + (open ? 'fa-times' : 'fa-bars') + '" aria-hidden="true"></i>';
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('active')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('active')) { setMenu(false); burger.focus(); }
  });
  window.matchMedia('(min-width: 1181px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });
})();

/* ---------- HORLOGE (heure de Winnipeg) ---------- */
(function () {
  var clock = document.getElementById('clock');
  var date = document.getElementById('today');
  if (!clock || !date) return;
  var tz = 'America/Winnipeg';
  function tick() {
    var now = new Date();
    clock.textContent = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz });
    date.textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: tz });
  }
  tick();
  setInterval(tick, 1000);
})();

/* ---------- FORMULAIRE DE CONTACT ----------
   Le site n'a pas de serveur : le message s'ouvre, déjà rempli,
   dans l'application courriel du visiteur. */
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var asked = new URLSearchParams(location.search).get('subject');
  if (asked) form.subject.value = asked.slice(0, 120);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var body = form.message.value.trim() + '\n\n' + form.fullName.value.trim() + '\n' + form.email.value.trim();
    location.href = 'mailto:contact@rahmaonline.org?subject=' + encodeURIComponent(form.subject.value.trim()) +
      '&body=' + encodeURIComponent(body.trim());
    document.getElementById('contactNote').textContent =
      'Your email app should now be open with your message. Press Send there to finish. If nothing opened, write to contact@rahmaonline.org.';
  });
})();
