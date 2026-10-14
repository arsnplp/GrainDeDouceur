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
