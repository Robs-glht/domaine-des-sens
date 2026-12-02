# Brief 5 — Kimi S46 : corrections Sol + Qwen avant démo client

[de S11] Lis `reports/sol-verdict.md` (3 corrections exigées) et `reports/qwen-revue.md`. Périmètre : `public/e/**`, `tests/`, `reports/kimi-finition2.md`. Rejoue tout après correction. Pas de déploiement.

## Priorité 1 — Sol (bloquants démo)

1. **Scènes fantômes accueil** : après navigation clavier Histoire → Cultures → Venir, des `.step.on` de scènes précédentes restent visibles et recouvrent le texte (`index.html:148-149,176-177,523-525`). Masquer réellement les étapes des scènes sorties (pas seulement la classe `.cur`), sans casser le mode empilé reduced-motion. Ajoute un test d'intégration qui vérifie le RENDU après transition (visibilité effective des `.step` hors scène courante), pas seulement les classes.
2. **Commande démo** : supprime « Paiement sécurisé » (`index.html:409`) ; remplace par la règle réelle « Commande par e-mail — la commande en ligne arrive bientôt ». Toast : applique le motif boutique (pause au survol/focus, hors tiroir, lien mailto qui garde le focus jusqu'à fermeture) sur accueil + domaine + cultures + mentions. Ajoute le test focus/maintenu de Sol.
3. **Filigrane iStock** sur `Amande_NB` (cultures + accueil). Vérifie AUSSI Olive_NB, Vigne_NB et les autres webp (regarde-les). Remplace toute image watermarquée par un visuel provisoire propre : gravure SVG botanique simple et cohérente (amande/olive/vigne) ou carte Paper « Visuel à fournir » soignée. Ne touche pas aux originaux `public/img/`. Ajoute la liste des images à remplacer dans `inventory/photos-manquantes.md` (section « filigranes à remplacer »).
4. **Formulaire venir sans JS** : retire `novalidate="false"` et fais que, sans JS, seul le lien e-mail direct soit utilisable (pas de GET avec données personnelles dans l'URL). Cache le formulaire sans JS (`<noscript>` inverse : form affiché seulement si JS, sinon bloc mailto).

## Priorité 2 — Qwen (rapide)

- Toast accueil = point 2 ci-dessus (couvre Qwen #2). Unifie `data-dec/data-inc` + aria-labels nommés produit (#3), repli focus trap (#4), garde `if (!C)` sur accueil (#5), `#qm` disabled + `#count` aria-live + label cadeau visible harmonisés (#7).
- `mentions-legales` : ajoute la note visible « Informations à compléter avant mise en ligne. » dans les sections vides (#9).
- Ajoute le test de persistance panier **cross-page** boutique → accueil (#10).
- Retire `lenis.min.js` des pages qui ne l'utilisent pas (domaine/cultures/mentions) si inutile.
- NE unifie PAS les classes `.site-nav`/`.main-nav` (#8) : prochaine passe, note-le dans ton rapport.

## Validation

`check-pages.sh` + `node --test` + intégration complète + captures des 6 pages (dont venir après cultures au clavier, et cultures sans filigrane) dans `/tmp/dds-e-v2/final2/`. Écris `reports/kimi-finition2.md` : chaque point Sol/Qwen → fait + preuve. Réponds en 3 lignes max.
