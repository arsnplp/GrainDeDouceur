(function () {
  var burger = document.querySelector('.topnav-burger');
  var nav = document.querySelector('.topnav-links');
  var dropdown = document.querySelector('.topnav-dropdown');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  if (dropdown) {
    var trigger = dropdown.querySelector('.topnav-dropdown-trigger');
    if (trigger) {
      trigger.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          dropdown.classList.toggle('open');
        }
      });
    }
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.topnav-inner')) {
      if (nav) nav.classList.remove('open');
      if (burger) { burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
      if (dropdown) dropdown.classList.remove('open');
    }
  });
}());

/* Carte Google Maps chargée uniquement au clic (aucun cookie tiers avant action) */
(function () {
  var boxes = document.querySelectorAll('[data-map-embed]');
  Array.prototype.forEach.call(boxes, function (box) {
    var btn = box.querySelector('[data-map-load]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = box.getAttribute('data-src');
      f.title = box.getAttribute('data-title') || 'Carte';
      f.width = '100%';
      f.height = '360';
      f.style.border = '0';
      f.style.display = 'block';
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      box.parentNode.replaceChild(f, box);
    });
  });
}());

/* ── Annonce congés — visible du 31 décembre 2026 au 28 janvier 2027 inclus, apparaît et disparaît seule ── */
(function () {
  var SHOW = new Date(2026, 11, 31);     // début d'affichage : 31 décembre 2026 à 00h00
  var START = new Date(2027, 0, 5);      // 5 janvier 2027 (début de la fermeture)
  var END = new Date(2027, 0, 29);       // fin d'affichage : 29 janvier 2027 à 00h00
  var now = new Date();
  if (now < SHOW || now >= END) return;

  var during = now >= START;
  var banner = during
    ? 'L’institut est fermé pour congés jusqu’au 28 janvier inclus. Retour le 29 janvier — à très vite !'
    : 'Congés : l’institut sera fermé du 5 au 28 janvier inclus. Pensez à réserver vos soins avant !';
  var note = 'Fermé pour congés du 5 au 28 janvier inclus';

  if (sessionStorage.getItem('gdd-conges-ferme') !== '1') {
    var bar = document.createElement('div');
    bar.className = 'conges-banner';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<p><span class="conges-dot" aria-hidden="true"></span>' + banner + '</p>' +
      '<button type="button" class="conges-close" aria-label="Masquer l’annonce">&times;</button>';
    var nav = document.querySelector('.topnav');
    if (nav) nav.parentNode.insertBefore(bar, nav);
    bar.querySelector('.conges-close').addEventListener('click', function () {
      bar.remove();
      sessionStorage.setItem('gdd-conges-ferme', '1');
    });
  }

  function addNote(target, tag) {
    if (!target) return;
    var el = document.createElement(tag);
    el.className = 'conges-note';
    el.textContent = note;
    target.appendChild(el);
  }
  document.querySelectorAll('.contact-info-item').forEach(function (item) {
    var s = item.querySelector('strong');
    if (s && s.textContent.trim() === 'Horaires') addNote(item, 'span');
  });
  document.querySelectorAll('.footer-col h4').forEach(function (h) {
    if (h.textContent.trim() === 'Horaires') addNote(h.parentNode, 'p');
  });
}());
