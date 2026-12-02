/* Bouton Menu des pages intérieures sur mobile (l'accueil a déjà le sien). */
(function () {
  var hd = document.querySelector('.corners'), nav = hd && hd.querySelector('.main-nav');
  if (!nav || hd.querySelector('.menu-toggle')) return;
  nav.id = nav.id || 'main-nav';
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'menu-toggle'; btn.textContent = 'Menu';
  btn.setAttribute('aria-controls', nav.id); btn.setAttribute('aria-expanded', 'false');
  hd.insertBefore(btn, hd.querySelector('.cart-btn'));
  var set = function (open) {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Fermer' : 'Menu';
  };
  btn.addEventListener('click', function () { set(!document.body.classList.contains('menu-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  matchMedia('(min-width:901px)').addEventListener('change', function (m) { if (m.matches) set(false); });
  var cart = hd.querySelector('.cart-btn');
  if (cart) cart.addEventListener('click', function () { set(false); });
})();
