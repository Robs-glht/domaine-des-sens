# Design system — Le Domaine des Sens

Référence extraite de la maquette E, de `logo-anim.js` et de `motion.js`. L’accueil conserve son récit immersif ; les autres pages utilisent un défilement documentaire avec les mêmes matières, rythmes et composants.

## 1. Principes

- **Le lieu d’abord** : photographies plein cadre, cadrages `object-fit: cover`, texte bref et respirant.
- **Noir minéral, papier chaud** : alterner scènes sombres et éditoriales claires, sans blanc de page agressif.
- **Un geste, une information** : une impulsion fait avancer le récit d’un pas ; jamais d’animation gratuite.
- **Luxe discret** : filets fins, chiffres tabulaires, petits libellés, très grands titres, peu d’effets simultanés.
- **Verre liquide rare** : réservé à la navigation, aux aides et aux panneaux posés sur une image.
- **Mouvement organique** : mots masqués, images dévoilées par `clip-path`, croissance du logo et léger dézoom.
- **Contenu autonome** : chaque page multipage reste lisible sans animation, sans survol et sans curseur personnalisé.
- **La maquette n’est pas une navigation produit** : `.pbar` sert aux propositions et ne doit pas être reprise en production.

## 2. Palette et matières

| Rôle | Valeur | Usage |
|---|---|---|
| Noir | `#0c0b09` | fond principal, voile d’ouverture proche |
| Bone | `#efe9dd` | texte clair, bouton primaire sur noir |
| Paper | `#f4efe6` | pages éditoriales, panier |
| Ink | `#171511` | texte principal clair-fond |
| Ink 2 | `#5a544a` | texte secondaire clair-fond |
| Ink 3 | `#8f887b` | métadonnées clair-fond |
| Bone 72 % | `rgba(239,233,221,.72)` | paragraphes sur image/noir |
| Bone 48 % | `rgba(239,233,221,.48)` | métadonnées sombres |
| Filet clair-fond | `rgba(23,21,17,.12)` | séparateurs et champs |
| Filet sombre-fond | `rgba(239,233,221,.16)` | séparateurs et options |
| Verre | blanc à 8 %, contour à 20 % | surfaces translucides |
| Verre survolé | blanc à 16 % | boutons et aide interactifs |

Le verre combine `blur(18px) saturate(150%)`, un reflet intérieur supérieur blanc à 28 %, un filet inférieur à 4 % et une ombre `0 8px 32px rgba(0,0,0,.18)`. Sur fond clair, les chapitres passent à un voile Ink à 5 % et un contour à 12 %. Les voiles photo utilisent uniquement des dégradés de Noir ; la boutique assombrit son fond avec `blur(6px) brightness(.42)`.

## 3. Typographies

- **Cormorant Garamond**, graisses 400 et 500 : logo texte, titres, dates, adresses et chiffres éditoriaux ; repli `Georgia, serif`.
- **Manrope**, graisses 400, 500 et 600 : interface, paragraphes, formulaires et prix ; repli `system-ui, sans-serif`.
- **Auto-hébergement obligatoire** : fournir les fichiers WOFF2 **latin** dans `/fonts/`, déclarer deux `@font-face` par famille/graisses avec `font-display: swap`, précharger seulement les graisses critiques ; aucun Google Fonts ni CSS distant.
- Corps : `16px/1.6` ; texte de scène : `17px`, resserré à `15px` sous 900 px ; métadonnées : `13px` ; navigation : `12–14px`.
- Titres : poids 500, interligne 1 ; `clamp(48px,6vw,96px)` pour le domaine, `clamp(72px,9vw,150px)` pour les cultures.
- Produit : `clamp(40px,4vw,60px)` ; dates : `clamp(72px,8vw,136px)/.9` ; mot géant : `clamp(110px,19vw,320px)/.8`.
- Ne pas justifier les textes ; limiter les paragraphes à `36–44ch`, les grands titres à quelques mots et conserver les chiffres en `tabular-nums`.

## 4. Espacement, grille et ruptures

- Échelle : `4, 8, 10, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 88, 96px`.
- Gouttière éditoriale de scène : `8vw` ; droite `7vw` ; composition produit : haut `96px`, côtés `8–9vw`, bas `72px`.
- Grille produit : deux colonnes égales, écart `5vw` ; visuel carré limité à `min(100%,68vh,560px)`, panneau limité à `480px` et rembourré de `40px`.
- Grille venue : trois colonnes égales, écart `40px` ; pied et contenu à `8vw`.
- Cartes formats : trois colonnes égales, écart `8px` ; ligne panier : `72px 1fr auto`, écart `16px`.
- **> 900 px** : scènes fixes sur l’accueil, chapitres visibles, compositions asymétriques.
- **≤ 900 px** : gouttière `20–24px`, chapitres masqués, texte ancré bas, images d’histoire en haut sur 42 %, produit en une colonne, venue en une colonne.
- **≤ 600 px** : panier pleine largeur ; les contrôles restent natifs et le contenu ne dépend jamais du survol.
- Pages courantes : largeur de lecture `620px`, texte produit `480px`, panier `min(440px,100%)` ; ne pas reproduire le `100vh` rigide hors accueil.

## 5. Composants nommés

- **`.corners`** : en-tête fixe, marque à gauche et panier à droite, `24px 32px`, blanc en `mix-blend-mode:difference`, éléments interactifs seuls cliquables.
- **`.chapters`** : rail vertical centré à droite, pastilles de `6px`, libellé déplié au survol, `aria-current` avec pastille ×1,6 ; variante `.on-light`.
- **`.scene`, `.step`, `.bg`, `.shade`** : plein cadre sur l’accueil ; `.cur`/`.on` gèrent la visibilité, les étapes internes portent `.counter` et sa barre de progression.
- **`.sp > .m > .i`** : titres découpés en mots masqués ; `.a` marque les apparitions décalées ; `Eygalières` est découpé en lettres.
- **`.kick`** : numéro médium, trait de `32px`, libellé `13px`, écart `12px`, marge basse `24px`.
- **`.glass`** : surface commune de `.chapters`, `.hint`, `.panel` et `.btn-glass` ; ne pas empiler plusieurs verres.
- **Boutons** : `.u-line` trace un filet ; `.hint`/`.btn-glass` sont des pilules de `44px` ; `.add`/`.checkout` font `54px`, rayon `12px` ; `.qty` cadre des boutons de `40px`.
- **Carte produit** : `.stage` avec perspective `1200px`, `.tilt` carré au rayon `6px`, reflet directionnel et ombre `0 30px 80px` ; `.panel` regroupe `.formats`, `.use`, `.buy`, `.assur`.
- **`.fmt`** : option-radio avec format en 600 et prix tabulaire ; état choisi matérialisé par contour clair à 85 % et fond blanc à 10 %.
- **Tiroir panier** : `.scrim` noir à 45 %, `.drawer` Paper, en-tête `76px`, `.lines` défilantes, `.line`, option `.gift`, `.total`, `.checkout` ; fermeture par `Escape` et scrim.
- **Formulaire** : labels Manrope `14px`, champs blancs sur Paper, contour `--line`, rayon `8px`, padding `10–12px`, zone de message redimensionnable verticalement ; conserver label visible et focus natif renforcé.
- **`.toast`** : retour `role="status"`, bas-centré, Ink/Paper, rayon `8px` ; `.cursor` est un appoint de `10px`, ×4,4 sur lien, désactivé au tactile.

## 6. États et interaction

- Focus global : `:focus-visible { outline:2px solid currentColor; outline-offset:3px }`, jamais supprimé sur verre ou image.
- Soulignement : passage de `scaleX(0)` à `1`, origine droite puis gauche, en `.5s --ease`.
- Boutons : décollage maximal de `1–2px`, retour actif à `scale(.98)` ; fond verre éclairci, jamais de saut de mise en page.
- Images déjà rognées : zoom `1.035` et saturation `1.06` au survol du contenant ; transition `1.4s`.
- Formats : survol = contour blanc à 40 % + translation `-2px` ; sélection = `aria-checked="true"`, contour et fond renforcés.
- Panier : entrée/sortie horizontale en `.7s --io`, compteur « bump » ×1,7, toast visible `2,2s`.
- Curseur et inclinaison uniquement avec `(hover:hover) and (pointer:fine)` ; ne pas en faire une condition d’accès à l’information.

## 7. Mobile

Sous 900 px, le texte du domaine et des cultures descend au bas avec voile vertical ; l’histoire devient image 42 % puis texte. Le produit affiche visuel puis panneau compact (`20px`), masque seulement `.lead` et `.assur` dans la scène d’accueil — ces informations doivent rester présentes sur la fiche produit. Les chapitres disparaissent au profit d’un parcours tactile explicite, le mot géant passe à `24vw`, les informations de venue s’empilent et le menu légal du pied ne doit pas être supprimé sur les pages réelles.

## 8. Mouvement et `prefers-reduced-motion`

- Courbes : `--ease: cubic-bezier(.2,.7,.2,1)` pour les entrées, `--io: cubic-bezier(.76,0,.24,1)` pour les voiles et tiroirs ; rebond du logo `cubic-bezier(.34,1.5,.64,1)`.
- Entrées : mots `1,1s`, décalage `50ms` ; blocs `1s`, décalage `90ms` ; images de `1,2` à `2,4s`, sans parallaxe excessive.
- Logo : sol, tronc, feuilles du centre vers l’extérieur, fleurs, puis lettres ; respiration lente de `2,6–4,4s` une fois posé.
- Intro une fois par session, bouton « Passer », échappatoire à `6s`, désactivée en iframe ; le voile ne bloque jamais durablement le contenu.
- `motion.js` ajoute `.rv` seulement si le mouvement est permis : apparition `28px`, images en `clip-path`, délais plafonnés à `660ms`, dézoom du hero `1,14 → 1`.
- **Réduction de mouvement** : aucun voile, curseur, tilt, vol produit, parallaxe, respiration ni transition de scène ; ajouter `.flat`, rétablir `overflow:auto`, empiler les scènes et étapes visibles.
- En mode `.flat`, chaque étape mesure au moins `640px`, chapitres/compteurs sont masqués ; préférer un défilement instantané au `scrollIntoView({behavior:"smooth"})`.
- Sans GSAP ou en aperçu intégré, appliquer le même rendu statique ; le HTML et les achats restent fonctionnels.

## Recette pour une nouvelle page

1. Poser `lang="fr"`, le viewport, les fontes WOFF2 latin auto-hébergées, puis importer `tokens.css`.
2. Choisir Paper/Ink pour une page éditoriale ou Black/Bone pour une page immersive ; définir le titre SEO.
3. Ajouter `.corners`, la navigation multipage, le panier commun et un pied avec contact, mentions légales et CGV.
4. Construire un `main` en défilement normal ; réserver `.scene` et `.step` à l’accueil immersif.
5. Ouvrir par un hero ou un `.kick`, un titre Cormorant en `clamp()` et un paragraphe limité à `44ch`.
6. Composer les sections avec la grille et l’échelle d’espacement ; utiliser `.glass` uniquement sur image.
7. Réutiliser `.u-line`, `.btn-glass`, `.add`, `.fmt`, `.panel` et les états ARIA plutôt que créer un style local.
8. Ajouter `.rv`/`.rv-img` via `motion.js`, sans cibler header, footer, panier ni contrôles ; prévoir le contenu visible sans JS.
9. Vérifier clavier, focus, contrastes, tactile, ≤900/≤600 px et `prefers-reduced-motion` avant les finitions de survol.
10. Contrôler les images et leurs textes alternatifs, auto-héberger les médias critiques, puis tester les liens et le parcours panier.
