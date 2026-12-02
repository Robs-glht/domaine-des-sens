# Contrôle mécanique de l'inventaire E-v2 (brief 1, S45/DeepSeek)

Généré par script (`/tmp/dds_inv.py`), sans accès web, source = `inventory/` + `public/img/` uniquement.
Date : 02/12/2026. Périmètre écrit : `inventory/pages.csv`, `inventory/images.csv`, ce fichier.

## 1. Couverture pages ↔ fichiers de contenu

- URLs dans `inventory/pages.csv` : **8**
- Fichiers dans `inventory/content/` : **8**
- URLs avec fichier correspondant : **8**
- URLs sans fichier : **0** (aucune)
- Fichiers sans page dans le CSV : **0** (aucun)

Règle d'appariement : la ligne `- URL :` en tête de chaque fichier `.md`, pas le nom de fichier.

## 2. Champs `h1`

| Fichier source | h1 écrit dans pages.csv |
|---|---|
| accueil.md | absent |
| shop.md | absent |
| liste-de-mariage.md | absent |
| cart.md | absent |

- Les `h1` déjà renseignés (3 fiches produit + `my-account`) n'ont pas été touchés ; ils sont identiques à la ligne `- H1 :` du fichier source.
- **4 pages déclarées « H1 : absent »** par l'inventaire (accueil, shop, liste-de-mariage, cart) : la valeur `absent` est écrite telle quelle, **aucun titre n'a été inventé**.
- À revérifier : `cart.md` annonce `H1 : absent` mais son contenu commence par le texte « Panier ». Un h1 réel a pu échapper à l'extracteur. Le HTML brut n'est pas conservé dans `inventory/`, donc non vérifiable ici → contrôle live à faire avant la phase 5.

## 3. Images (64 occurrences sur 6 pages)

| Page (slug) | Images listées |
|---|---|
| accueil.md | 28 |
| shop.md | 6 |
| liste-de-mariage.md | 6 |
| bidon-dhuile-dolive-2l.md | 8 |
| huile-dolive-50-cl.md | 8 |
| huile-dolive-25-cl.md | 8 |
| cart.md | 0 |
| my-account.md | 0 |

- Occurrences avec fichier local correspondant : **33**
- Occurrences **sans** fichier local : **31** (URLs distinctes : 11)
- Règle d'appariement local : nom de base du fichier, suffixe de taille `-NNNxNNN` et `-scaled` retirés. `bidon-grand-300x300.jpg` compte donc « oui » parce que `public/img/bidon-grand-768x768.jpg` existe.
- `alt` vide sur **49 occurrences sur 64** (site actuel) ; renseigné sur 15, uniquement les vignettes produit des pages boutique (accessibilité à traiter en phase 5).
- 22 occurrences pointent vers un fichier local qui porte un autre nom (taille ou suffixe différent) : mêmes visuels, résolution différente de celle du site — détail plus bas.

### Images absentes en local

| URL source | Pages qui l’utilisent (occurrences) |
|---|---|
| `https://ledomainedessens.fr/wp-content/uploads/2022/08/Cyans-scaled.jpg` | accueil |
| `https://ledomainedessens.fr/wp-content/uploads/2022/08/IMG_5185.jpg` | accueil |
| `https://ledomainedessens.fr/wp-content/uploads/2022/08/Maison-en-travaux-scaled.jpg` | accueil |
| `https://ledomainedessens.fr/wp-content/uploads/2022/08/Travaux-scaled.jpg` | accueil |
| `https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg` | accueil ×3, bidon-dhuile-dolive-2l ×3, huile-dolive-25-cl ×3, huile-dolive-50-cl ×3, liste-de-mariage ×3, shop ×3 |
| `https://ledomainedessens.fr/wp-content/uploads/2024/05/4-600x600.jpg` | bidon-dhuile-dolive-2l, huile-dolive-25-cl, huile-dolive-50-cl |
| `https://ledomainedessens.fr/wp-content/uploads/2024/06/IMG_1267-scaled.jpg` | accueil |
| `https://ledomainedessens.fr/wp-content/uploads/2024/06/Sans-titre3.png` | accueil ×2 |
| `https://ledomainedessens.fr/wp-content/uploads/2024/06/Sans-titre4.png` | accueil |
| `https://ledomainedessens.fr/wp-content/uploads/2024/06/Vignes-au-pied-de-la-Sainte-Victoire_Sophie-Spiteri-1920x1080-1.jpg` | accueil |
| `https://ledomainedessens.fr/wp-content/uploads/2024/06/gettyimages-129222186-2048x2048-transformed-1.jpeg` | accueil |

### Correspondances approximatives (nom local différent)

| Référencé dans le contenu | Fichier local retenu | Page |
|---|---|---|
| 249b1258-fb8a-495f-b7dd-62ab31fa986e-scaled.jpg | 249b1258-fb8a-495f-b7dd-62ab31fa986e-2048x1901.jpg | accueil |
| bidon-grand-300x300.jpg | bidon-grand-768x768.jpg | accueil |
| bouteille-grande-300x300.jpg | bouteille-grande-768x768.jpg | accueil |
| bouteille-petite-300x300.jpg | bouteille-petite-768x768.jpg | accueil |
| bidon-grand-300x300.jpg | bidon-grand-768x768.jpg | shop |
| bouteille-petite-300x300.jpg | bouteille-petite-768x768.jpg | shop |
| bouteille-grande-300x300.jpg | bouteille-grande-768x768.jpg | shop |
| bidon-grand-300x300.jpg | bidon-grand-768x768.jpg | liste-de-mariage |
| bouteille-petite-300x300.jpg | bouteille-petite-768x768.jpg | liste-de-mariage |
| bouteille-grande-300x300.jpg | bouteille-grande-768x768.jpg | liste-de-mariage |
| bidon-grand-600x600.jpg | bidon-grand-768x768.jpg | bidon-dhuile-dolive-2l |
| bidon-grand-300x300.jpg | bidon-grand-768x768.jpg | bidon-dhuile-dolive-2l |
| bouteille-grande-300x300.jpg | bouteille-grande-768x768.jpg | bidon-dhuile-dolive-2l |
| bouteille-petite-300x300.jpg | bouteille-petite-768x768.jpg | bidon-dhuile-dolive-2l |
| bouteille-petite-600x600.jpg | bouteille-petite-768x768.jpg | huile-dolive-50-cl |
| bouteille-petite-300x300.jpg | bouteille-petite-768x768.jpg | huile-dolive-50-cl |
| bouteille-grande-300x300.jpg | bouteille-grande-768x768.jpg | huile-dolive-50-cl |
| bidon-grand-300x300.jpg | bidon-grand-768x768.jpg | huile-dolive-50-cl |
| bouteille-grande-600x600.jpg | bouteille-grande-768x768.jpg | huile-dolive-25-cl |
| bouteille-grande-300x300.jpg | bouteille-grande-768x768.jpg | huile-dolive-25-cl |
| bouteille-petite-300x300.jpg | bouteille-petite-768x768.jpg | huile-dolive-25-cl |
| bidon-grand-300x300.jpg | bidon-grand-768x768.jpg | huile-dolive-25-cl |

### Fichiers locaux non référencés par l'inventaire

`eygalieres.jpg`, `logo-dds.svg`, `olives-filets.jpg`, `olives-recolte.jpg`, `panneau.jpg`, `scions.jpg`, `trio.jpg`, `vignes.jpg`

(8 fichiers sur 20 dans `public/img/`.) Non cités dans les `inventory/content/*.md` ni dans `navigation.md` : ce sont probablement des `background-image` CSS ou des pages hors des 8 du périmètre — **à vérifier avant de les jeter**, ils peuvent servir à la refonte telle quelle.

`Le-Domaine-des-Sens-1.png` n'est pas perdu : c'est le logo d'en-tête, cité dans `navigation.md`.

## 4. Doublons et incohérences

### a. Même image listée plusieurs fois sur une même page

| Page | URL | Occurrences |
|---|---|---|
| accueil.md | https://ledomainedessens.fr/wp-content/uploads/2024/06/Sans-titre3.png | 2 |
| accueil.md | https://ledomainedessens.fr/wp-content/uploads/2024/06/IMG_7281-scaled.jpg | 2 |
| accueil.md | https://ledomainedessens.fr/wp-content/uploads/2022/08/Olive_NB.jpg | 2 |
| accueil.md | https://ledomainedessens.fr/wp-content/uploads/2022/08/Vigne_NB.jpg | 2 |
| accueil.md | https://ledomainedessens.fr/wp-content/uploads/2022/08/Amande_NB.jpg | 2 |
| accueil.md | https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg | 3 |
| shop.md | https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg | 3 |
| liste-de-mariage.md | https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg | 3 |
| bidon-dhuile-dolive-2l.md | https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg | 3 |
| huile-dolive-50-cl.md | https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg | 3 |
| huile-dolive-25-cl.md | https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg | 3 |

Ce sont des répétitions de placement sur la page source (le même visuel sert plusieurs blocs), pas une erreur d'inventaire. À ne pas dédupliquer dans `images.csv` : la colonne `ordre` garde la position réelle.

### b. Images partagées entre plusieurs pages

| URL | Occurrences totales |
|---|---|
| https://ledomainedessens.fr/wp-content/uploads/2024/05/4-300x300.jpg | 18 |
| https://ledomainedessens.fr/wp-content/uploads/2024/05/bidon-grand-300x300.jpg | 6 |
| https://ledomainedessens.fr/wp-content/uploads/2024/05/bouteille-grande-300x300.jpg | 6 |
| https://ledomainedessens.fr/wp-content/uploads/2024/05/bouteille-petite-300x300.jpg | 6 |
| https://ledomainedessens.fr/wp-content/uploads/2024/05/4-600x600.jpg | 3 |
| https://ledomainedessens.fr/wp-content/uploads/2022/08/Amande_NB.jpg | 2 |
| https://ledomainedessens.fr/wp-content/uploads/2022/08/Olive_NB.jpg | 2 |
| https://ledomainedessens.fr/wp-content/uploads/2022/08/Vigne_NB.jpg | 2 |
| https://ledomainedessens.fr/wp-content/uploads/2024/06/IMG_7281-scaled.jpg | 2 |
| https://ledomainedessens.fr/wp-content/uploads/2024/06/Sans-titre3.png | 2 |

### c. Incohérence de fond : URLs produit inversées (héritée du site, pas du CSV)

Constat déjà consigné dans `inventory/ANOMALIES.md` §1, noté là comme **vérifié en direct le 02/12/2026**. Ce brief n'a pas d'accès web : je ne l'ai pas revérifié moi-même, je contrôle seulement la cohérence des fichiers.

- `https://ledomainedessens.fr/product/huile-dolive-50-cl/` → produit **« Huile d'olive 25cl » — 11 €**
- `https://ledomainedessens.fr/product/huile-dolive-25-cl/` → produit **« Huile d'olive 50cl » — 20 €**

`pages.csv` et les 5 fichiers de contenu qui citent ces URLs (accueil, shop, liste-de-mariage, bidon) sont **cohérents entre eux** : ils reprennent le libellé réellement affiché par le site. Ce n'est donc pas une erreur d'inventaire, c'est le site qui est inversé. Les nouvelles fiches doivent utiliser les bons libellés et prévoir les redirections (décision E-v2 déjà notée dans `ANOMALIES.md`).

### d. Autres points relevés (à trancher par l'orchestrateur, non modifiés ici)

1. `my-account.md` : le bloc `#` du fichier source s'intitule « Compte », la ligne `- H1 :` dit `My account`. Le `#` est un libellé d'extracteur, pas le h1 du site — écart de forme, pas bloquant.
2. `pages.csv` : `meta_description` vide sur 8 pages sur 8 ; `complexité` renseignée partout (`complexe` 1, `simple` 7).
3. Les prix relevés (69 / 20 / 11 €) ne sont pas dans `pages.csv` ; ils devront être confirmés par le client avant la boutique (déjà demandé dans `ANOMALIES.md`).
4. `inventory/images.csv` n'existait pas avant ce brief : 64 lignes créées, une par occurrence (colonnes : slug_page, page_url, ordre, url_source, alt, present_localement, fichier_local).
5. `public/img/` : 20 fichiers, dont 8 que l'inventaire ne cite nulle part (voir §3), plus le logo d'en-tête `Le-Domaine-des-Sens-1.png`, lui bien cité dans `navigation.md`.
