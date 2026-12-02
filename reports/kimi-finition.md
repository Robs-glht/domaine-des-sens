# Finition E-v2 — revue orchestrateur

**Auteur :** Kimi S46 · **date :** 02/12/2026 · **branche :** `e-v2`  
**Brief :** `briefs/kimi-04-finition.md`. Aucun déploiement, aucun commit créé par cette lane.

## Trois défauts de `reports/revue-orchestrateur.md`

### 1. Contraste de la navigation d’accueil — corrigé

- `public/e/index.html` : ajout d’un voile dégradé Noir derrière l’en-tête, texte Bone et suppression du mélange `difference` qui devenait illisible sur le ciel clair.
- La scène claire Histoire conserve un en-tête Paper/Ink opaque à 96 %, sans voile sombre.
- Le fond sombre déjà présent sur mobile est conservé. Contrôle visuel final : marque, quatre liens et « Panier 0 » sont nettement lisibles à 1440 px et 320 px.

### 2. Vide dans la boutique — corrigé

- `public/e/boutique/index.html` : espace sous la grille réduit de **88 à 64 px** ; espace sous le configurateur réduit de **96 à 72 px**.
- Le vide d’environ 700 px visible dans l’ancienne capture provenait aussi du configurateur encore masqué par sa révélation au scroll. Les captures finales déclenchent toutes les révélations : les trois cartes, le configurateur et le pied se suivent sans trou vide.
- Revue mobile ajoutée : à `≤600 px`, le bouton d’ajout du configurateur passe sur sa propre ligne. Son libellé et son prix ne se compressent plus à 320 px.

### 3. Logo « DEPUIS / 2020 » — conservé volontairement

Le SVG, `logo-anim.js`, la largeur du logo et son positionnement sont identiques à ceux de la maquette E d’origine. Le chevauchement signalé est donc le rendu source ; conformément au brief, aucune modification n’a été faite.

## Validation finale

| Contrôle | Résultat |
|---|---:|
| `bash scripts/check-pages.sh` | **54/54 OK · 0 KO · 6/6 pages** |
| `cd tests/e && node --test cart.test.cjs static.test.cjs` | **61/61 · 0 échec** |
| `E_TEST_OUTPUT=/tmp/dds-e-v2/final node tests/e/integration.cjs` | **6/6 sections · 0 échec** |
| `git diff --check -- public/e tests/e` | **OK** |
| Captures finales principales | **12/12 présentes · 6 desktop + 6 mobile** |

L’intégration couvre notamment axe, les six scènes, le clavier, le panier et sa persistance, le checkout mailto, le formulaire de Venir, le mobile 320 px et reduced-motion.

Le détecteur Impeccable a été exécuté une fois sur les deux fichiers modifiés. En mode regex dégradé, il signale quatre avertissements préexistants : courbe `ease-pop` des tokens et transitions des libellés de chapitres/curseur. Ils appartiennent au langage E validé et ne concernent pas les trois défauts ; ils sont conservés.

## Captures finales

Répertoire : **`/tmp/dds-e-v2/final/`**.

| Page | Desktop 1440 | Mobile 320 |
|---|---|---|
| Accueil | `desktop-0.png` | `mobile-320-home.png` |
| Domaine | `domaine-desktop.png` | `mobile-320-domaine.png` |
| Cultures | `cultures-desktop.png` | `mobile-320-cultures.png` |
| Boutique | `boutique-desktop.png` | `mobile-320-boutique.png` |
| Venir | `venir-desktop.png` | `mobile-320-venir.png` |
| Mentions légales | `mentions-legales-desktop.png` | `mobile-320-mentions-legales.png` |

Les captures d’accueil et de boutique ont été relues à l’œil après correction, sur desktop et mobile. Les autres pages disposent également de leurs captures finales dans le même run.

## TODO restants pour le client

1. Fournir les mentions légales manquantes : forme juridique, capital, SIRET, RCS, TVA, direction de publication, hébergeur, propriété intellectuelle et confidentialité.
2. Remplacer la gravure `/e/img/Amande_NB.webp` ou valider ses droits : le visuel source E comporte un filigrane iStock visible.
3. Confirmer avant publication le statut de la première récolte d’amandes ; le site indique prudemment « annoncée en 2025 ».
4. Brancher éventuellement le commerce et le formulaire dans une phase ultérieure : cette version reste volontairement en mailto, sans paiement ni backend.
5. Faire effectuer la revue finale Sol/Opus, puis obtenir le GO de Julien avant présentation ou déploiement.
