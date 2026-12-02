# Revue croisée E-v2 — Qwen S44 (LECTURE SEULE)
**02/12/2026**, HEAD `354ec86`. Lu : SPEC, 6 pages, cart.js, static.test.cjs, integration.cjs. Relancé à HEAD : **61/61 unitaires, 6/6 intégration** (captures `/tmp/dds-e-build`). Aucune écriture dans public/ ni tests/.
**Bilan : 0 BLOQUANT, 1 IMPORTANT, 9 MINEUR.** Cherché à prouver le contraire : clé `dds-e-cart` identique sur les 6 pages, noms/prix 20/11/69 cohérents, quantités/focus/reduced-motion/checkout/mailto vérifiés code + tests.
## IMPORTANT
1. `index.html:409` — « Paiement sécurisé » dans `.assur` : affirmation fausse, shop NON connecté (SPEC). → Supprimer ce span, garder l'option cadeau.
## MINEUR
2. `index.html:666` — toast masqué à 2,2 s sans pause survol/focus, et placé dans le tiroir (masqué à Escape) ; boutique/venir pausent et persistent. → Aligner sur le motif boutique (pause + toast hors tiroir).
3. `index.html:649` — boutons de ligne `data-d/data-i` + aria-label sans nom produit ; autres pages `data-dec/data-inc` + label nommé. → Unifier `data-dec/data-inc` et « Retirer un {produit} ».
4. `index.html:687` — trap Tab sans repli si le focus est hors tiroir (les autres pages ont `!drawer.contains → first.focus()`). → Ajouter le même repli.
5. `index.html:597` — `Cart` non gardé : si cart.js manque, `render()` jette et coupe l'init curseur ; boutique/venir gardent `if (!C)`. → Garder la présence de Cart.
6. `venir/index.html:395` — `novalidate="false"` : attribut booléen, sa présence DÉSACTIVE la validation native ; `reportValidity()` JS sauve le comportement, mais sans JS le form recharge en GET. → Retirer l'attribut. (Bug de ma version d'origine, repris tel quel — mea culpa.)
7. `index.html` — `#qm` disabled à q=1 vs no-op ailleurs ; `#count` aria-live vs absent ailleurs ; label cadeau sr-only (`:271`) vs visible ailleurs. → Harmoniser états, annonces et labels.
8. Classes divergentes : `.site-nav`/`.site-foot`/header sticky (Kimi) vs `.main-nav`/`.foot`/header fixed (boutique/venir). Fonctionnel, mais DESIGN.md demande les composants nommés. → Unifier au prochain pass.
9. `mentions-legales` — 5 sections h2 sans contenu visible (TODO commentaires, conforme SPEC mais vide à l'écran). → Note visible neutre « Informations à compléter avant mise en ligne. »
10. Test manquant : persistance panier testée au reload seulement, pas en navigation boutique→accueil. → Ajouter un test cross-page `#count`/`#total`.
## Vérifié OK (preuves, pas des affirmations)
- cart.js contrat intact (5/5). Mes fonctions boutique/venir toutes présentes : roving tabindex, `#q` aria-live, quick-add, cadeau, toast mailto, trap+Escape+retour focus, persistance, tilt, reveals, contrastes ink-2, tiroir `div`.
- Finitions Kimi correctes : contraste nav (dégradé sombre + bone, `on-light` paper), `.buy` wrap mobile boutique.
- Tests non affaiblis : static identique à ma version ; integration renforcée (`revealForCapture` + mobile/reduced sur les 5 pages intérieures).
- reduced-motion : `*{animation:none;transition:none}` + scroll auto sur les 6 pages, JS conditionnel. Zéro CDN, webp+alt partout, h1 unique, aria-current, pieds complets.
- `lenis.min.js` chargé mais inutilisé sur domaine/cultures/mentions (~22 ko) : imposé par le socle SPEC, à arbitrer par l'orchestrateur.
## À confirmer client (hors code)
- `contact@ledomainedessens.fr` (SPEC) vs `l.demontalier@` (inventaire) : les 6 pages suivent la SPEC ; valider l'adresse avant production. Horaires de visite : TODO conforme, rien d'inventé.