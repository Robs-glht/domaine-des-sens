# Plan du site multipage — Le Domaine des Sens

## Arborescence proposée

```text
/                              Accueil immersif
/boutique/                     Boutique
/boutique/huile-d-olive/       Fiche produit et configurateur
/domaine/                      Histoire et domaine
/cultures/                     Olive, vigne et amande
/venir/                        Venir et contact
/mentions-legales/             Mentions légales et confidentialité
/cgv/                          Conditions générales de vente
```

L’accueil reste l’unique expérience à scènes plein écran pilotées. Les autres pages reprennent ses compositions dans un flux vertical classique, avec URL propres, liens d’ancre et contenu visible sans JavaScript. Le panier est un tiroir commun, pas une scène.

## Socle commun à toutes les pages

- **En-tête** : adaptation de `.corners` avec marque, liens Domaine, Cultures, Boutique, Venir et compteur panier ; sur les pages claires, remplacer le mélange `difference` par les couleurs Ink/Paper.
- **Navigation courante** : `aria-current="page"` sur le lien actif ; les `.chapters` restent propres à l’accueil et ne deviennent pas le menu principal du site.
- **Pied** : extension de `.foot` avec logo animé sobre, adresse, courriel, itinéraire, mentions légales et CGV ; conserver ces liens sur mobile.
- **Commerce** : `.drawer`, `.scrim`, `.toast`, quantités, option cadeau et total partagés entre boutique, produit et accueil.
- **Mouvement** : `motion.js` pour les révélations éditoriales seulement ; pas de voile d’intro répété à chaque page et respect systématique de `prefers-reduced-motion`.

## 1. Accueil — `/`

**But** : conserver intégralement la narration immersive de E, faire découvrir le lieu et offrir des sorties claires vers les pages de contenu et d’achat.

**Sections reprises de E, dans l’ordre** :
1. **Accueil (`.s-home`)** : Eygalières et les Alpilles, logo central, « Découvrir le domaine ».
2. **Le domaine (`.s-dom`)** : bergerie, « Trente hectares au pied des Alpilles », texte familial et trois `.facts`.
3. **L’histoire (`.s-hist`)** : les six étapes 2017–2024, images, dates et `.counter`.
4. **Les cultures (`.s-cult`)** : olive, vigne et amande, gravures et dates de première récolte/mise en bouteille.
5. **L’huile (`.s-shop`)** : configurateur compact, trois formats, quantité et ajout au panier.
6. **Venir (`.s-come`)** : mot géant Eygalières, adresse, courriel, itinéraire et pied légal.

**Adaptation multipage** : les titres Domaine, Histoire, Cultures et L’huile comportent aussi un lien discret « En savoir plus » vers la page correspondante ; le configurateur reste utilisable sur place.

## 2. Boutique — `/boutique/`

**But** : présenter les produits disponibles, comparer rapidement formats et prix, puis ouvrir une fiche ou ajouter au panier.

**Sections reprises de E** :
- **Introduction** : fond assombri de `.s-shop`, `.kick` « 04 — L’huile », titre et promesse « AOP bio, récoltée… pressée au moulin ».
- **Cartes produit** : déclinaison de `.stage`/`.tilt` pour l’image et de `.panel` pour nom, formats, prix et usage ; conserver les trois références 50 cl / 20 €, 25 cl / 11 €, 2 L / 69 € tant qu’elles sont exactes.
- **Sélection rapide** : `.fmt`, `.qty` et `.add`, avec `aria-checked`, prix tabulaires et état sélectionné identiques à E.
- **Réassurance** : `.assur` — option cadeau manuscrite et paiement sécurisé — complétée seulement par des informations logistiques validées.
- **Lien terroir** : courte reprise de `.s-dom` ou de la culture olive pour relier l’achat au domaine.

**Règle de composition** : une grille régulière en flux normal, pas de scènes fixes ; les cartes utilisent le zoom discret `.mo-zoom` et un vrai lien vers la fiche produit.

## 3. Produit — `/boutique/huile-d-olive/`

**But** : donner toutes les informations nécessaires à l’achat et faire du configurateur de E le cœur de la page.

**Sections reprises de E** :
- **Configurateur principal (`.s-shop`)** : galerie `.stage`/`.tilt`, trois visuels de formats, `.panel`, titre, `.lead`, `.formats`, `.use`, quantité et bouton `.add`.
- **Origine et fabrication** : texte de `.s-cult` consacré à l’olive — récolte au peigne, pression au moulin, AOP bio — et rappel du lieu issu de `.s-dom`.
- **Usages** : les trois textes `.use` deviennent des repères stables : service à table, découverte/cadeau, cuisine quotidienne.
- **Cadeau et réassurance** : `.assur`, puis rappel de l’option `.gift` et du message manuscrit disponible dans le panier.
- **Retour boutique** : lien texte `.u-line` et autres formats/produits sous forme de cartes sobres.

**Adaptation multipage** : le descriptif et les réassurances masqués sur mobile dans l’accueil restent visibles ici ; l’inclinaison et le vol vers le panier sont facultatifs, jamais nécessaires à l’achat.

## 4. Histoire et domaine — `/domaine/`

**But** : raconter le coup de cœur familial, l’apprentissage agricole et la construction du domaine avec plus de profondeur que l’accueil.

**Sections reprises de E** :
- **Manifeste (`.s-dom`)** : photographie de la bergerie, titre « Trente hectares au pied des Alpilles » et texte fondateur de 2020.
- **Chiffres (`.facts`)** : 30 hectares, 1 500 amandiers, 3 cultures.
- **Chronologie (`.s-hist`)** : 2017 découverte, 2020 acquisition, 2021 apprentissage et première huile pressée, 2022 naissance et extension, 2023 première huile en bouteille, 2024 premier vin.
- **Galerie documentaire** : reprise des images Eygalières, bergerie, scions, panneau, trio et vignes dans les `.step` transformées en sections verticales.
- **Prolongement** : liens `.u-line` vers Cultures, Boutique et Venir.

**Adaptation multipage** : conserver l’alternance photo 50 % / texte sur grand écran ; sur mobile, image puis texte, sans hauteur de viewport imposée ni compteur nécessaire.

## 5. Cultures — `/cultures/`

**But** : expliquer les trois cultures et leurs calendriers, avec une identité éditoriale commune et des ancres directes.

**Sections reprises de E** :
- **Ouverture (`.s-cult`)** : fond noir, `.kick` « 03 — Les cultures », titre et première gravure botanique.
- **`#olive`** : gravure `Olive_NB.jpg`, récolte au peigne, pression au moulin, AOP bio et mise en bouteille depuis novembre 2023.
- **`#vigne`** : gravure `Vigne_NB.jpg`, première récolte et premier vin en 2024.
- **`#amande`** : gravure `Amande_NB.jpg`, 1 500 amandiers plantés depuis 2022 et première récolte annoncée en 2025, à actualiser avant publication.
- **Lien produit** : vers la fiche huile d’olive ; les liens vin ou amande ne sont ajoutés que si une offre existe réellement.

**Adaptation multipage** : les trois `.step` deviennent des chapitres vertuels successifs ; titres Cormorant très grands, texte limité à `36ch`, gravure en `object-fit: contain` et compteurs remplacés par des ancres.

## 6. Venir et contact — `/venir/`

**But** : permettre de localiser le domaine, écrire facilement et préparer une visite sans ambiguïté.

**Sections reprises de E** :
- **Hero (`.s-come`)** : mot géant « Eygalières », traitement en lettres masquées si le mouvement est permis.
- **Coordonnées (`.come-row`)** : adresse 433 chemin de Tourredon, 13810 Eygalières ; courriel ; situation entre Saint-Rémy-de-Provence et Orgon.
- **Itinéraire** : `.btn-glass` vers Google Maps, lien externe sécurisé avec `rel="noopener"`.
- **Formulaire de contact** : extension du langage `.gift-msg` — nom, courriel, sujet, message et consentement si requis — avec labels visibles, focus et états d’erreur textuels.
- **Informations de visite** : n’afficher horaires, visites ou disponibilités qu’après validation métier ; ne pas les déduire de la maquette.
- **Pied (`.foot`)** : logo, copyright, mentions légales et CGV.

## 7. Pages légales

### Mentions légales — `/mentions-legales/`

**But** : publier l’identité de l’éditeur, l’hébergement, la propriété intellectuelle et la politique de confidentialité validées.

**Reprise de E** : traitement `.s-hist` clair — Paper, Ink, filets `--line`, titres Cormorant et corps Manrope — dans une colonne de lecture ; entrée depuis le lien du `.foot`.

### CGV — `/cgv/`

**But** : préciser prix, commande, paiement, livraison, rétractation, retours et médiation selon les règles applicables et les informations validées.

**Reprise de E** : même gabarit légal, sommaire à ancres `.u-line`, chiffres tabulaires et liens retour Boutique/Panier ; aucun verre sur le fond Paper, aucune scène fixe.

## Parcours prioritaires

1. **Découverte** : Accueil → Domaine → Cultures → Venir.
2. **Achat** : Accueil ou Boutique → Produit → Ajout au panier → Tiroir panier → Commande.
3. **Confiance** : Produit → Culture olive / Domaine → retour Produit.
4. **Contact** : toute page → pied ou Venir → itinéraire, courriel ou formulaire.
5. **Obligations** : pied et panier → Mentions légales / CGV, avec retour au parcours d’origine.
