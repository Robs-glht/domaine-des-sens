# Pages E-v2 — accueil, domaine, cultures, mentions légales

**Auteur :** Kimi S46 · **date :** 02/12/2026 · **branche :** `e-v2`  
**Périmètres :** briefs `kimi-02-pages.md` puis `kimi-03-integration.md`. Aucun déploiement, aucun commit créé par cette lane.

## Livrables

- `public/e/index.html` : six scènes GSAP conservées, intro avec `?nointro` et « Passer », navigation multipage, liens « En savoir plus », trois formats et configurateur clavier, tiroir `DDSCart`, checkout en toast + mailto. Assets locaux et WebP.
- `public/e/domaine/index.html` : manifeste bergerie, 30 hectares / 1 500 amandiers / 3 cultures, chronologie-galerie 2017–2024 en flux vertical, liens Cultures / Boutique / Venir.
- `public/e/cultures/index.html` : ancres `#olive`, `#vigne`, `#amande`, gravures WebP, calendriers de E. L’amande indique explicitement « Première récolte **annoncée** en 2025 ».
- `public/e/mentions-legales/index.html` : identité, adresse et contact connus ; les données absentes sont des commentaires `TODO: à fournir par le client`, sans valeurs inventées.
- Socle commun aux quatre pages : tokens inline, Cormorant Garamond + Manrope auto-hébergées, vendors locaux, head complet, un seul `h1`, pied avec adresse/contact/mentions, panier accessible et persistance commune `localStorage` sous `dds-e-cart`.

Contenu tiré de `public/e/index.html` (maquette E) et `inventory/content/accueil.md`. Les autres pages ne sont pas des scènes fixes et restent en défilement documentaire.

## Vérifications du brief 2

- `bash scripts/check-pages.sh` : **6/6 pages présentes, 54/54 contrôles OK, 0 KO** (02/12/2026, run final).
- Un `h1` par page ; `alt=` sur toutes les images, y compris les images de lignes panier générées en JS ; aucun Google Fonts / gstatic / jsDelivr ; aucun `src` JPG/PNG ; toutes les références locales et tous les liens internes de la SPEC existent.
- `node --test cart.test.cjs static.test.cjs` depuis `tests/e/` : **61/61 tests passent**.
- Intégration Chrome : **6/6 sections passent**, dont axe, clavier, panier, mobile 320 px et reduced-motion. Détail dans `reports/kimi-tests.md` et `/tmp/dds-e-v2/integration-report.json`.
- Contrôle supplémentaire avec JavaScript désactivé, viewport 320 px : **6/6 pages lisibles, sans débordement horizontal ni contenu `.rv` masqué** ; les six scènes de l’accueil sont visibles en flux empilé.
- Captures desktop et mobile relues visuellement après déclenchement des révélations au scroll. Menu mobile sur photo renforcé par un fond sombre ; en-tête de la scène Histoire passé en Ink sur Paper pour le contraste.

## Corrections d’intégration effectuées

- Tiroir panier accessible ajouté aux pages éditoriales et légales, avec focus piégé, `Escape`, retour du focus, option cadeau, quantités et toast mailto.
- Panier de l’accueil branché sur les fonctions pures `DDSCart` et sur la même persistance que la boutique.
- Durée du dézoom de la scène Cultures ajustée pour éviter deux `.scene.cur` pendant le changement de chapitre.
- Tests d’intégration étendus aux pages éditoriales en mobile/reduced-motion ; captures pleine page précédées d’un défilement pour ne pas photographier des éléments encore masqués par leur révélation. Aucune assertion métier n’a été supprimée ou affaiblie.

## TODO / limites honnêtes

1. **Mentions légales** : forme juridique, capital, SIRET, RCS, TVA, direction de publication, hébergeur, propriété intellectuelle et confidentialité restent à fournir par le client.
2. **Visuel amande** : `/e/img/Amande_NB.webp`, repris de la maquette E, contient un filigrane iStock visible. Remplacement ou validation des droits nécessaire avant publication ; aucun nouvel asset n’a été inventé ou téléchargé.
3. **Commerce** : checkout volontairement non connecté ; aucun paiement ni backend. Le mailto est le seul moyen de commande dans cette version.
4. **Calendrier amande** : 2025 reste une annonce de la maquette, pas une récolte affirmée.
5. Revue finale Sol/Opus puis décision de Julien toujours requises avant présentation ou déploiement.
