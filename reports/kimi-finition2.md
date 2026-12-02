# Corrections Sol + Qwen — finition 2

**Auteur :** Kimi S46 · **date :** 02/12/2026 · **branche :** `e-v2`  
**Briefs :** `kimi-05-corrections.md` + priorité UX `kimi-06-scroll.md`. Aucun déploiement, aucun commit créé par cette lane.

## Cadrage de fin de passe

Les corrections des pages intérieures listées ci-dessous étaient terminées et le run 7/7 était vert au moment du nouveau cadrage de Julien. Après ce cadrage, **aucune page intérieure n'a été modifiée** : Qwen reprend Domaine, Cultures, Boutique, Venir et Mentions légales selon `design/DIRECTION-UNIFICATION.md`. La suite du travail de Kimi est limitée à `public/e/index.html`, `tests/` et aux rapports demandés.

## Priorité Sol

### 1. Scènes fantômes — FAIT

- Accueil : ajout de `.motion .scene:not(.cur) .step { visibility:hidden }`. La règle est plus spécifique que `.step.on`, donc une étape d'une scène sortie ne peut plus créer son propre rendu par-dessus la scène courante.
- La classe `motion` n'est posée que dans le mode GSAP animé. Le mode `flat`, le reduced-motion et le HTML sans JavaScript ne sont pas concernés : toutes les étapes restent empilées et visibles.
- **Preuve automatisée :** parcours clavier Histoire → Cultures → Venir ; le test inspecte `getComputedStyle`, l'opacité et les rectangles de **toutes** les `.step` hors `.scene.cur`, pas seulement les classes. Aucun élément rendu.
- **Preuve visuelle :** `/tmp/dds-e-v2/final2/venir-apres-cultures.png`, sans paysage d'Histoire ni gravure d'olive superposés.

### 2. Commande démo et focus du mailto — FAIT

- « Paiement sécurisé » supprimé de l'accueil. Texte réel affiché : **« Commande par e-mail — la commande en ligne arrive bientôt »**.
- Sur Accueil, Domaine, Cultures et Mentions légales : toast déplacé hors du tiroir, pause du minuteur au survol et au focus, reprise seulement quand le focus/le survol quitte le toast.
- Le lien mailto fait partie du cycle Tab lorsqu'il est visible ; il reste affiché et focalisé au-delà de 2,2 s, jusqu'à fermeture du panier.
- **Preuves automatisées :** après Commander, Tab atteint le lien ; attentes de 2,5 s sur l'accueil et 2,4 s sur chacune des trois pages intérieures ; toast toujours visible et `document.activeElement` toujours sur le lien. Escape ferme et restitue le focus.
- **Preuve visuelle :** `/tmp/dds-e-v2/final2/desktop-4.png`.

### 3. Filigranes — FAIT

- **19/19 WebP regardés à l'œil** dans `public/e/img/`, y compris Olive, Vigne, packshots, photos du domaine et gravures.
- Seul `Amande_NB.webp` présentait un filigrane visible. Il a été remplacé dans `public/e/` par une gravure botanique provisoire Noir/Bone, créée dans `Amande_NB_provisoire.svg` puis rasterisée en WebP au même ratio 732 × 675.
- `Olive_NB.webp` et `Vigne_NB.webp` sont conservés : aucun filigrane visible. Aucun original de `public/img/` n'a été touché.
- Section **« Filigranes à remplacer »** ajoutée à `inventory/photos-manquantes.md`, avec le visuel client définitif à fournir et la réserve sur la confirmation des droits.
- **Preuves visuelles :** `/tmp/dds-e-v2/final2/cultures-desktop.png` et `mobile-320-cultures.png`.

### 4. Formulaire Venir sans JavaScript — FAIT (avant le nouveau cadrage)

- Attribut booléen `novalidate="false"` supprimé.
- Formulaire `hidden` par défaut et affiché par JavaScript seulement après initialisation du comportement mailto.
- Sans JavaScript : seul un bloc `<noscript>` avec le mailto direct est utilisable ; aucun GET de nom, courriel, sujet ou message dans l'URL.
- **Preuves :** assertion statique d'absence de `novalidate` ; section navigateur `sans-js` vérifiant formulaire invisible + lien direct, et neuf étapes d'accueil toujours lisibles sans JS.

## Priorité Qwen

| Point | État | Preuve / remarque |
|---|---|---|
| #2 Toast accueil | **FAIT** | Motif externe + pause survol/focus ; test au-delà de 2,2 s. |
| #3 `data-dec/data-inc` et labels produit | **FAIT** | Accueil unifié ; labels « Retirer un / Ajouter un » suivis du nom produit. |
| #4 Repli focus trap | **FAIT** | Focus extérieur au tiroir/toast ramené au premier contrôle. |
| #5 Garde `DDSCart` absent | **FAIT** | Rendu, ajout et changement de quantité gardés ; le reste de l'initialisation continue. |
| #6 `novalidate` Venir | **FAIT** | Supprimé ; validation native + garde sans JS. |
| #7 États/annonces/labels | **FAIT** | `#qm` désactivé à q=1 sur Accueil/Boutique ; `#count aria-live="polite"` sur les six pages ; label cadeau visible harmonisé. |
| #8 Classes/header divergents | **NON FAIT VOLONTAIREMENT** | Le brief l'exclut ; unification visuelle laissée à Qwen. |
| #9 Sections légales vides | **FAIT** | Cinq notes visibles « Informations à compléter avant mise en ligne. » ; TODO client conservés. |
| #10 Persistance cross-page | **FAIT** | Test Boutique → Accueil : compteur 1 et total 69 € après navigation. |
| Lenis inutilisé | **FAIT** | Retiré de Domaine/Cultures/Mentions ; test statique adapté. Accueil conserve un wheel natif maîtrisé, sans ajouter Lenis. |

## Priorité UX Julien — scroll accueil

La molette fonctionne dès la première impulsion, haut et bas ; tactile et clavier ↑/↓, PageUp/PageDown, Home/Fin sont couverts. Le hint « Défiler » disparaît après la première impulsion. Panier et configurateur isolent les interactions. Reduced-motion et `?nointro` ne subissent aucune interception en mode empilé. Détail dans `reports/kimi-ux-scroll.md`.

## Validation et captures

| Contrôle | Résultat final |
|---|---:|
| `bash scripts/check-pages.sh` | **54/54 OK · 0 KO · 6/6 pages** |
| `cd tests/e && node --test cart.test.cjs static.test.cjs` | **61/61 · 0 échec** |
| `E_TEST_OUTPUT=/tmp/dds-e-v2/final2 node tests/e/integration.cjs` | **7/7 sections · 0 échec** |
| Captures principales + scène Venir après Cultures | **13/13 présentes** |
| `git diff --check -- public/e tests/e inventory/photos-manquantes.md` | **OK** |

Les six pages ont leurs captures desktop 1440 et mobile 320 dans **`/tmp/dds-e-v2/final2/`**, plus `venir-apres-cultures.png`. Les captures critiques ont été relues : absence de scènes fantômes, amande sans filigrane, texte de commande exact, notes légales visibles et hint mobile « Défiler ».

## Reste à faire / à confirmer

- **Qwen :** unification visuelle des cinq pages intérieures et point #8, selon la nouvelle direction ; Kimi n'y touche plus.
- **Client :** informations juridiques, droits des images et remplacement définitif de la gravure amande, confirmation des dates de récolte/prix et de l'adresse e-mail de contact.
- **Démo :** aucun paiement ni backend ; mailto uniquement, conforme à la SPEC.
- Revue finale Sol/Opus et GO Julien toujours nécessaires avant présentation ou déploiement.
