/* DDSCart — contrat design/SPEC-E-V2.md (Qwen S44).
   UMD : module.exports en CJS (tests Node), sinon window.DDSCart.
   Fonctions pures, sans DOM. Le câblage DOM (tiroir, rendu, persistance) vit dans chaque page.
   Persistance conseillée entre pages : localStorage 'dds-e-cart' (JSON du panier). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DDSCart = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var nf = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  /* '20 €', '1 234 €' — Intl fr-FR (espace fine insécable U+202F), 0 décimale. TypeError si NaN. */
  function formatPrice(n) {
    if (typeof n !== 'number' || Number.isNaN(n)) throw new TypeError('formatPrice : un nombre est attendu');
    return nf.format(n) + ' €';
  }

  /* item {name, img, p} ; q entier >= 1 (RangeError), p >= 0 (RangeError), name non vide (TypeError).
     Accumule cart[name] = {name, img, p, q}. */
  function addItem(cart, item, q) {
    if (!item || typeof item.name !== 'string' || item.name.trim() === '') throw new TypeError('addItem : nom de produit non vide requis');
    if (typeof item.p !== 'number' || !(item.p >= 0)) throw new RangeError('addItem : prix >= 0 requis');
    if (!Number.isInteger(q) || q < 1) throw new RangeError('addItem : quantité entière >= 1 requise');
    if (cart[item.name]) cart[item.name].q += q;
    else cart[item.name] = { name: item.name, img: item.img, p: item.p, q: q };
    return cart[item.name];
  }

  /* Nouvelle quantité ; supprime la ligne à 0 ; jamais < 0 ; 0 si absent. */
  function changeQuantity(cart, name, delta) {
    var line = cart[name];
    if (!line) return 0;
    var q = Math.max(0, line.q + delta);
    if (q === 0) delete cart[name];
    else line.q = q;
    return q;
  }

  /* {count, total} sur toutes les lignes. */
  function totals(cart) {
    var count = 0, total = 0;
    Object.keys(cart).forEach(function (name) {
      var l = cart[name];
      count += l.q;
      total += l.q * l.p;
    });
    return { count: count, total: total };
  }

  return { formatPrice: formatPrice, addItem: addItem, changeQuantity: changeQuantity, totals: totals };
});