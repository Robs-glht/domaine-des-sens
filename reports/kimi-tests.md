# Tests E-v2 — intégration complète

**Auteur :** Kimi S46 · **date :** 02/12/2026 · **branche :** `e-v2`  
**Environnement :** Node local, Chrome `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, Playwright + axe-core depuis `tests/e/node_modules`, serveur statique de test sur `127.0.0.1:4173`. Aucun déploiement.

## Résultats chiffrés

| Contrôle | Commande / source | Résultat final |
|---|---|---:|
| Contrôles mécaniques des six pages | `bash scripts/check-pages.sh` | **54/54 OK · 0 KO · 6/6 pages** |
| Unitaires `cart.js` + statiques multipage | `cd tests/e && node --test cart.test.cjs static.test.cjs` | **61/61 · 0 échec** |
| Intégration navigateur | `E_TEST_OUTPUT=/tmp/dds-e-v2 node tests/e/integration.cjs` | **6/6 sections · 0 échec** |
| Lecture sans JavaScript à 320 px | contrôle Playwright complémentaire, Chrome | **6/6 pages · 0 débordement · 0 reveal masqué** |
| Vérification whitespace du diff | `git diff --check -- public/e tests/e` | **OK** |

Les cinq tests unitaires du contrat `DDSCart` et les 56 tests statiques sont inclus dans le total 61/61. Les références d’images panier construites dynamiquement sont signalées en `INFO` par `check-pages.sh`, puis vérifiées à l’exécution par les parcours panier et axe.

## Sections d’intégration

Rapport brut : `/tmp/dds-e-v2/integration-report.json`.

1. **`accueil-desktop` — PASS** : un `h1`, intro désactivée par `?nointro`, six scènes, axe sur chaque scène, radios fléchées + Espace, quantité/prix, ajout, total, cadeau, toast checkout + mailto, focus piégé/restauré, aucune ressource distante ou erreur HTTP/console.
2. **`boutique-desktop` — PASS** : trois produits 50 cl / 20 €, 25 cl / 11 €, 2 L / 69 €, navigation active, configurateur clavier, ajout et ajout rapide, quantités/suppression, cadeau, toast non connecté + mailto, persistance après reload, axe.
3. **`venir-desktop` — PASS** : héro Eygalières, adresse, Maps `rel="noopener"`, formulaire natif requis, mailto avec sujet/corps préremplis et lien direct, axe.
4. **`pages-editoriales` — PASS** : Domaine, Cultures, Mentions légales ; `h1`, nav, axe après révélations, zéro 404/console.
5. **`mobile-320` — PASS** : accueil Boutique/Venir sans contrôle rogné ; les cinq pages intérieures sans débordement horizontal, axe et tiroir tactile ouvert.
6. **`reduced-motion` — PASS** : accueil empilé sans animation infinie ; cinq pages intérieures sans reveal caché ni scroll smooth, panier fonctionnel.

Le serveur de test est lancé par `integration.cjs` uniquement si le port 4173 ne répond pas, puis arrêté en fin de run.

## Captures — six pages, desktop + mobile 320 px

Toutes les captures sont dans **`/tmp/dds-e-v2/`**. Les captures pleine page sont prises après un défilement qui déclenche les révélations, puis retour en haut.

| Page | Desktop | Mobile 320 px |
|---|---|---|
| Accueil | `desktop-0.png` | `mobile-320-home.png` |
| Domaine | `domaine-desktop.png` | `mobile-320-domaine.png` |
| Cultures | `cultures-desktop.png` | `mobile-320-cultures.png` |
| Boutique | `boutique-desktop.png` | `mobile-320-boutique.png` |
| Venir | `venir-desktop.png` | `mobile-320-venir.png` |
| Mentions légales | `mentions-legales-desktop.png` | `mobile-320-mentions-legales.png` |

Compléments : `desktop-0.png` à `desktop-5.png` pour les six scènes, `desktop-cart.png`, `boutique-cart.png`, `mobile-320-shop.png`, `mobile-320-contact.png`, les tiroirs `mobile-320-*-cart.png`, et `reduced-motion*.png`.

Les douze captures principales et les deux scènes mobiles critiques ont été relues visuellement : contenu complet après révélation, navigation mobile lisible, configurateur et contact non rognés à 320 × 568.

## Adaptations des tests

`tests/e/integration.cjs` a été étendu pour :

- capturer l’accueil mobile ;
- appliquer les contrôles mobile et reduced-motion à **toutes** les pages intérieures, pas seulement Boutique/Venir ;
- défiler avant audit/capture pleine page afin de révéler le contenu et d’éviter de fausses captures blanches.

Aucun test n’a été modifié pour accepter un écart à la SPEC. Les corrections ont porté sur le contraste de l’en-tête d’Histoire, le chevauchement temporaire de deux scènes GSAP, le socle panier commun et la procédure de capture.

## Problèmes restants (non masqués par les tests)

- Données juridiques manquantes : TODO client dans `public/e/mentions-legales/index.html` et `reports/kimi-pages.md`.
- Filigrane iStock visible dans la gravure amande reprise de E : asset à remplacer ou droits à valider avant publication.
- Checkout et formulaire volontairement sans backend : mailto uniquement, conforme à la SPEC.
- Validation finale Sol/Opus puis Julien non réalisée par ces tests automatiques.
