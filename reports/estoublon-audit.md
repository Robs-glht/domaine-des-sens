# Audit visuel et UX — Château d’Estoublon

**Date : 02/12/2026.** Référence pour la refonte E-v2 d’un domaine d’huile d’olive.
**Méthode :** Chrome headless via Playwright ; 3 URL seulement ; desktop 1440×900 et mobile 390×844. Formulaire d’âge public validé avec France / 1990. Aucun captcha bloquant. Instantané d’un site vivant : contenus saisonniers et vidéos peuvent changer.
**Sources :** https://www.estoublon.com/ · https://www.estoublon.com/le-domaine/ · https://www.estoublon.com/e-shop/
**Preuves :** captures dans `/tmp/dds-estoublon/`, notamment `accueil-desktop-full.png`, `accueil-mobile-full.png`, `le-domaine-desktop-full.png`, `e-shop-desktop-full.png` et `e-shop-tiroir-panier.png`.

## 1. Accueil

- **VU — Onboarding :** un grand panneau « Bienvenue » (pays + année + Entrer) sur fond assombri ; aucun autre film d’introduction après validation. **E-v2 :** si le site ne vend que de l’huile, ne mettre ni contrôle d’âge ni voile d’ouverture ; afficher immédiatement le domaine.
- **VU — Hero :** vidéo aérienne plein viewport (900 px desktop, 844 px mobile), automatique, muette et en boucle ; sceau, « ESTOUBLON » et baseline centrés, sans CTA. **E-v2 :** conserver ce impact 100 svh, mais ajouter un CTA « Découvrir nos huiles », un poster et une version statique pour `prefers-reduced-motion`.
- **VU — Header desktop :** transparent sur le hero, deux rangées de 88 + 42 px (logo centré, utilitaires aux bords, navigation dessous), fixe. À 700 px de scroll : fond beige opaque, seconde rangée disparue, hauteur 60 px. **E-v2 :** prévoir 120–128 px au sommet puis 64 px après 80–120 px de scroll, avec transition de 300 ms.
- **VU — Header mobile :** hamburger, E-shop, langue et icônes sur une rangée, logo centré dessous ; navigation desktop absente ; hauteur mesurée 162 px puis 148 px au scroll. **E-v2 :** ne pas reproduire cette hauteur : viser 64–80 px, logo réduit et menu tiroir, afin de laisser le hero respirer.
- **VU — Molette :** un delta de 700 produit bien `scrollY=700` ; aucun blocage, épinglage ou smooth scroll perceptible. Des contenus apparaissent en fondu à leur entrée ; les carrousels changent aussi avec le temps. **E-v2 :** ne jamais hijacker le scroll ; révélations de 250–400 ms sans retarder la lecture et carrousels explicitement contrôlables/pausables.
- **VU — Rythme :** succession de sections de 700–1065 px, plusieurs à exactement un écran, avec larges respirations beige et alternance image/texte 50/50 ou pleine largeur. **E-v2 :** employer 96–128 px de respiration desktop et 56–72 px mobile ; une idée forte par section, sans multiplier les effets.
- **VU — Contenus :** sélection produit, domaine, film, vins/huiles, table, œnotourisme, privatisation et catégories forment un long éditorial très visuel. **E-v2 :** resserrer autour de 5 séquences — huiles, terroir, savoir-faire, recettes/visites, boutique — pour garder ce raffinement sans allonger inutilement.
- **VU — Footer :** fond beige, filets fins, logo/coordonnées, colonnes Découvrir/Eshop/Informations, newsletter et mentions ; environ 558 px desktop, tout empilé sur mobile. **E-v2 :** conserver ces groupes, avec contact visible et inscription newsletter compacte plutôt qu’un simple empilement de liens.

## 2. Le domaine

- **VU — Ouverture :** photographie aérienne pleine hauteur, H1 « LE DOMAINE » et sous-titre, sans CTA. **E-v2 :** ouvrir pareillement sur le paysage réel du domaine, avec titre court et une phrase de terroir, pas sur une grille de textes.
- **VU — Introduction :** grand bloc 50/50 de 900 px, composition texte/photo à gauche et image pleine hauteur à droite. **E-v2 :** limiter cette introduction à 80–120 mots et une image forte ; laisser les détails aux sections suivantes.
- **VU — Histoire :** chronologie en carrousel horizontal, un siècle à la fois, texte à gauche, image à droite, flèches et navigation par siècles ; le slide affiché a changé pendant l’audit. **E-v2 :** préférer une frise contrôlée par l’utilisateur, sans avance automatique ; chaque étape doit rester accessible au clavier et au tactile.
- **VU — Chronologie éditoriale :** XVe (1489), XVIe (1561), XVIIe (1642/1674), XVIIIe (1731), XXe puis XXIe siècle ; grands titres de 65 px. **E-v2 :** raconter 4–6 dates maximum, avec chiffre, fait et image cohérents, plutôt qu’un long texte institutionnel continu.
- **VU — Après l’histoire :** trois valeurs illustrées côte à côte, engagements durables en 50/50 inversé, conservatoire image/texte, puis quatre chiffres clés encadrés. **E-v2 :** alterner ainsi preuves humaines, culture et chiffres vérifiables ; utiliser des cartes seulement pour les valeurs et données, pas pour chaque paragraphe.

## 3. E-shop et panier

- **VU — Entrée boutique :** hero photo assombri de 900 px, H1 64 px, baseline et CTA rectangulaire ; navigation spécifique aux catégories sous le logo. **E-v2 :** reprendre la distinction Domaine/Boutique, mais réduire le hero boutique à 55–65 svh pour atteindre plus vite les produits.
- **VU — Catalogue :** sur l’URL auditée, aucune grille produit, aucun filtre et aucun prix n’est visible ; la page visible enchaîne carrousel saisonnier, présentation du domaine et tuiles de catégories. **E-v2 :** afficher les huiles et prix dès le premier ou deuxième écran, avec filtres Variété/Intensité/Format et tri ; ne pas imposer un clic de catégorie supplémentaire.
- **VU — Tuiles :** grandes photos de catégories en bandes horizontales, titres serif centrés, flèches de navigation. **E-v2 :** utiliser ces tuiles comme raccourcis secondaires seulement ; sur mobile, deux cartes lisibles ou un défilement avec aperçu de la suivante.
- **VU — Ajout testé :** ajout public d’une huile AOP à 46 € sur `/e-shop/`, sans paiement ; compteur passé à 1 et confirmation explicite. **E-v2 :** confirmer chaque ajout près du CTA et ouvrir le panier sans rechargement, tout en laissant la boutique visible derrière.
- **VU — Tiroir panier :** panneau blanc de 600 px à droite, pleine hauteur, fond du site assombri ; produit, miniature, prix, quantité −/+, sous-total et deux CTA ; translation de 300 ms. **E-v2 :** viser 440–480 px desktop et 100 % mobile, avec total toujours visible, fermeture Échap et focus piégé.
- **VU — Boutons :** angles droits, 52 px de haut, texte Gotham Pro 12 px/500 en capitales, padding 18×45 px ; au survol du CTA principal, noir/texte blanc devient taupe `rgb(170,161,148)`/texte noir en 300 ms. **E-v2 :** CTA de 48–52 px, rayon 0–2 px, inversion douce 200–300 ms et zone tactile minimale de 44 px.

## 4. Système visuel et règles transversales

- **VU — Typographie :** titres « Bon Vivant » serif, graisse 700 ; corps/navigation « Gotham Pro » 400–500. H1 desktop 64 px/83 px, mobile 40 px/52 px ; H2 courants 48 px desktop et 34 px mobile. **E-v2 :** retenir une serif de caractère + une sans lisible, H1 56–64/36–40 px, H2 42–48/30–34 px, corps 16 px avec interligne 1,5.
- **VU — Palette :** beige `rgb(236,232,225)`, noir, blanc et taupe de survol ; les visuels fournissent les couleurs. **E-v2 :** conserver une base minérale de 3 teintes et réserver un accent olive/doré aux liens ou petits détails, pas aux grands fonds.
- **VU — Transitions :** 300 ms mesurées sur header, boutons et tiroir ; le contenu reste lisible pendant le défilement. **E-v2 :** standardiser 200 ms pour les survols, 300 ms pour panneaux/header et supprimer toute animation non essentielle en réduction de mouvement.
- **VU — Mobile :** aucune largeur débordante (`scrollWidth=390`), blocs 50/50 empilés, vidéo hero conservée, carrousels encore présents. **E-v2 :** tester à 390 px, empiler texte puis image selon le sens de lecture et garder flèches/CTA à au moins 44 px.
- **INFÉRÉ — Premium :** l’impression de luxe vient surtout des images, de la serif et du vide, non du scroll complexe. **E-v2 :** investir d’abord dans direction artistique, retouche et espacements ; ne pas ajouter de parallaxe pour compenser des visuels faibles.
- **INFÉRÉ — Lisibilité :** les textes blancs sur vidéo dépendent du plan et certains libellés sont petits. **E-v2 :** poser un voile sombre stable de 30–45 %, viser un contraste WCAG AA et ne pas descendre le corps de texte sous 16 px.

**Limites :** audit visuel en navigateur headless, pas un test sur appareil physique ; clavier, lecteur d’écran, performances et paiement non testés. Les éléments de catalogue présents mais masqués dans le DOM ne sont pas traités comme des observations visuelles.
