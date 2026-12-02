# Assets locaux E-v2 — livraison (brief 2, DeepSeek S45)

**Auteur :** DeepSeek V4.1 Flash · S45 (exécutant) — brief `briefs/deepseek-02-assets.md` [de S11].
**Date : 02/12/2026.** Branche `e-v2`. Toutes les valeurs ci-dessous sont mesurées par script sur les
fichiers réellement présents dans le repo (`wc -c`, `shasum -a 256`, `webpinfo`, `dwebp`, `sips`).

Périmètre écrit, et rien d'autre : `public/e/vendor/`, `public/e/fonts/`, `public/e/img/`,
`public/e/favicon.svg`, ce rapport. **Aucun HTML modifié, `public/img/` intact, aucun commit, aucun
déploiement.** Le HTML qui doit référencer ces fichiers (`/e/index.html`, pages v2) n'est pas de mon
périmètre : il charge encore les CDN tant que les briefs pages ne sont pas passés.

## 1. Vendor — 6 fichiers, 147,335 o

| Fichier | Octets | sha256 (16 premiers) |
|---|---|---|
| gsap.min.js | 73357 | 3d1bea374ab1b703 |
| ScrollTrigger.min.js | 44683 | b5bb360661f478f0 |
| lenis.min.js | 22311 | 757d08064852aba6 |
| lenis.css | 513 | 2f668ae84a668327 |
| LICENSE-lenis.txt | 1096 | bba15b1137346a73 |
| LICENSE-gsap.txt | 5375 | a0a45c941aa3f19e |

Sources exactes (celles du rapport Qwen, `reports/qwen-fondation.md` §1.1/§1.4) :

- `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js`
- `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js`
- `https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js`
- `https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.css`

**Preuves d'intégrité (pas une simple impression) :**

- Chaque URL a répondu **HTTP 200 en GET et en HEAD**, taille > 0.
- Chaque fichier a été re-téléchargé depuis **unpkg** (mirror indépendant du paquet npm) et les deux
  empreintes sha256 sont **identiques** → ce sont bien les octets publiés par l'auteur, pas une page
  d'erreur ni un fichier tronqué.
- `node --check` passe sur les 3 JS (syntaxe valide).
- Les octets correspondent au rapport Qwen au bit près : 73 357 / 44 683 / 22 311 / 513 o.

`LICENSE-lenis.txt` = texte MIT du paquet (`cdn.jsdelivr.net/npm/lenis@1.3.30/LICENSE`,
« Copyright (c) 2024 darkroom.engineering »). Lenis : licence **MIT**, vérifiée sur le champ `license`
du `package.json` publié.

`LICENSE-gsap.txt` = **texte de la licence GSAP récupéré à la source**, pas résumé par moi :
[gsap.com/standard-license](https://gsap.com/standard-license/) (HTTP 200 le 02/12/2026), sections
I à VI + FAQ + « Effective date: April 30, 2025 / Last modified date: May 30, 2025 /
Copyright (©) 2025, Webflow », copiées mot pour mot ; seul le découpage en lignes des titres a été
rétabli. En tête du fichier : l'URL source, la date, et le champ `license` du `package.json` de
`gsap@3.15.1`. Ce n'est pas une licence open source, c'est la licence propriétaire gratuite de
Webflow — l'analyse juridique d'usage est celle de Qwen (rapport §1.3), pas la mienne.

## 2. Fonts — 4 fichiers, 70,986 o

| Fichier | Octets | sha256 (16 premiers) |
|---|---|---|
| cormorant-garamond-latin.woff2 | 37776 | 5d618c462b7a5b74 |
| manrope-latin.woff2 | 24436 | 8bd97e6bbbc1f602 |
| OFL-cormorant-garamond.txt | 4387 | 60700d351cac4650 |
| OFL-manrope.txt | 4387 | 58172e0c0fac2cda |

- woff2 : magic `wOF2` vérifié sur les 2 fichiers ; tailles **identiques** au rapport Qwen
  (37 776 o et 24 436 o).
- Sources : `fonts.gstatic.com` (URLs du rapport Qwen §1.2) + `raw.githubusercontent.com/google/fonts/main/ofl/...`
  pour les OFL ; les 4 URL ont répondu 200.
- Contrôle de licence : les 2 `OFL.txt` sont bien des « SIL OPEN FONT LICENSE Version 1.1 » et portent
  la notice de copyright attendue (« Cormorant Project Authors », « Manrope Project Authors »).
- Variables : Cormorant Garamond `wght 300–700`, Manrope `wght 200–800` (déclaré par Qwen depuis
  `METADATA.pb` ; non revérifié ici — ce que je vérifie, c'est que les fichiers sont ceux du rapport).

## 3. Images — 20 fichiers dans `public/e/img/` (19 WebP + 1 SVG copié), 4,188,417 o pour 7,812,540 o d'origine (54 %)

Conversion : `cwebp -q 82 -mt`, sans redimensionnement (**aucune image ne dépasse 2048 px de large :
la plus large fait 2000 px** — la règle de resize n'a donc jamais eu à s'appliquer). Rien n'a été
supprimé de `public/img/`.

| WebP créé | Dimensions source | Octets source | Octets WebP | Dimensions WebP | Poids |
|---|---|---|---|---|---|
| 249b1258-fb8a-495f-b7dd-62ab31fa986e-2048x1901.webp | 2000×1856 | 1120789 | 567938 | 2000×1856 | 51 % |
| 9110b5ec-966b-4cea-8888-afd0d970410a-scaled.webp | 1500×2000 | 934195 | 480210 | 1500×2000 | 51 % |
| Amande_NB.webp | 732×675 | 133762 | 49946 | 732×675 | 37 % |
| DDS_Logotype-blanc-small.webp | 620×675 | 188691 | 39798 | 620×675 | 21 % |
| IMG_7281-scaled.webp | 1500×2000 | 434557 | 145546 | 1500×2000 | 33 % |
| IMG_7651-scaled.webp | 2000×1500 | 745432 | 376496 | 2000×1500 | 51 % |
| Le-Domaine-des-Sens-1.webp | 1390×134 | 12939 | 6708 | 1390×134 | 52 % |
| Olive_NB.webp | 732×675 | 130012 | 51674 | 732×675 | 40 % |
| Vigne_NB.webp | 732×675 | 140132 | 41986 | 732×675 | 30 % |
| bidon-grand-768x768.webp | 768×768 | 80365 | 30026 | 768×768 | 37 % |
| bouteille-grande-768x768.webp | 768×768 | 74595 | 25964 | 768×768 | 35 % |
| bouteille-petite-768x768.webp | 768×768 | 69761 | 24322 | 768×768 | 35 % |
| eygalieres.webp | 1800×1200 | 524287 | 256232 | 1800×1200 | 49 % |
| logo-dds.svg | SVG copié tel quel | 182513 | 182513 | — | identique |
| olives-filets.webp | 1068×564 | 276785 | 157400 | 1068×564 | 57 % |
| olives-recolte.webp | 1004×564 | 184246 | 86914 | 1004×564 | 47 % |
| panneau.webp | 1350×1800 | 1364435 | 838408 | 1350×1800 | 61 % |
| scions.webp | 1350×1800 | 646800 | 274268 | 1350×1800 | 42 % |
| trio.webp | 768×768 | 71246 | 42544 | 768×768 | 60 % |
| vignes.webp | 1920×1080 | 496998 | 509524 | 1920×1080 | 103 % |

Contrôles par fichier : `webpinfo -summary` = « No error detected » + dimensions identiques à l'original,
et `dwebp` décode chaque fichier sans erreur pour les 19 WebP.

Points à connaître pour les briefs pages :

- **`logo-dds.svg` n'est pas converti** : `cwebp` ne lit pas le SVG. Il est **copié à l'identique**
  (sha256 comparé) dans `public/e/img/logo-dds.svg`. Rasteriser un logo vectoriel aurait été une perte.
- **Transparence conservée** sur les 2 PNG à fond transparent :
  `Le-Domaine-des-Sens-1.webp` (canal alpha=1), `DDS_Logotype-blanc-small.webp` (canal alpha=1). Les autres images sont opaques.
- Le seul cas **au-dessus de 100 %** est `vignes.webp` (103 % du JPEG d'origine). Test mesuré en
  parallèle à `-q 78`, sur les 3 photos les plus lourdes : `vignes` → 452 660 o (91 % du JPEG),
  `panneau` → 742 030 o (−11 % vs q82), `scions` → 235 346 o (−14 % vs q82). Le brief impose `-q 82` :
  **rien n'a été changé** ; si l'orchestrateur veut q78 sur ces 3 fichiers, c'est une commande à passer.
  Qualité visuelle comparée à l'œil uniquement sur `trio.webp` (packshot) : nette, étiquettes lisibles.
- Correspondance produit utile aux pages boutique, d'après les `alt` de `inventory/content/` :
  `bidon-grand-768x768.webp` = bidon 2 L, `bouteille-grande-768x768.webp` = 50 cl,
  `bouteille-petite-768x768.webp` = 25 cl (`inventory/content/shop.md`, `liste-de-mariage.md`).

## 4. Favicon — `public/e/favicon.svg` (461 o, sha256 79c8d93afb418c3f)

- Arbre stylisé : couronne trilobée, tronc, deux branches, ligne de sol — motif de l'emblème du logo
  (`public/img/logo-dds.svg`, lu en lecture seule : 86 feuilles, 32 fleurs, 1 tronc, 1 ligne de sol,
  centré sur x≈310 pour un viewBox 620×675), réduit à 5 tracés.
- **Fond transparent** (aucun `<rect>`), **trait `#55592b`** — couleur vérifiée dans le fichier
  (oui), `fill="none"`, `viewBox="0 0 64 64"`, `role="img"` +
  `aria-label="Le Domaine des Sens"`.
- Rendu contrôlé à l'œil (qlmanage, 02/12/2026) : lisible à 256 px et à 32 px ; à **16 px** les
  tracés se rapprochent (couronne ~8 px de large) et l'icône devient pâteuse. C'est une limite du
  dessin au trait fin, pas un bug. Si Julien veut une icône nette à 16 px, l'option est une couronne
  **pleine** (silhouette) au lieu d'un tracé — **non faite ici** : le brief demande un trait.
- Pas de `.ico` ni de PNG de repli : le brief ne les demande pas, et `<link rel="icon" href="/e/favicon.svg">`
  est prévu tel quel dans `design/SPEC-E-V2.md`.

## 5. Écarts, échecs, ce qui reste à faire

- **URL en échec : aucune.** 13 URL sur 13 en HTTP 200 (9 fichiers du brief + 4 vérifications de mirror
  et de licence) ; 0 fichier à 0 octet.
- Écarts relevés par le contrôle :
  - vignes.webp : 103 % de l'original (le WebP ne gagne rien sur ce fichier)
- Images de `public/img/` sans WebP correspondant : **aucune** ;
  WebP sans original : **aucun**.
- **Non fait, hors périmètre :** aucune page HTML n'a été touchée — `/e/index.html` charge encore
  GSAP 3.12.5 et Google Fonts par CDN. Le remplacement par `/e/vendor/` et `/e/fonts/` revient aux
  briefs pages (Kimi S46, Qwen S44) avec le `@font-face` de `design/SPEC-E-V2.md`.
- Nouveau dossier créé : `reports/` (il n'existait pas ; il contient aussi `deepseek-inventaire.md`).
- Aucun commit (consigne du brief). Les fichiers sont dans l'arbre de travail sur `e-v2`.

## 6. Contrôle `ls` (sortie brute, répertoires finaux)

```text
$ ls -l public/e/vendor
     5375 o  LICENSE-gsap.txt
     1096 o  LICENSE-lenis.txt
    44683 o  ScrollTrigger.min.js
    73357 o  gsap.min.js
      513 o  lenis.css
    22311 o  lenis.min.js

$ ls -l public/e/fonts
     4387 o  OFL-cormorant-garamond.txt
     4387 o  OFL-manrope.txt
    37776 o  cormorant-garamond-latin.woff2
    24436 o  manrope-latin.woff2

$ ls -l public/e/img
   567938 o  249b1258-fb8a-495f-b7dd-62ab31fa986e-2048x1901.webp
   480210 o  9110b5ec-966b-4cea-8888-afd0d970410a-scaled.webp
    49946 o  Amande_NB.webp
    39798 o  DDS_Logotype-blanc-small.webp
   145546 o  IMG_7281-scaled.webp
   376496 o  IMG_7651-scaled.webp
     6708 o  Le-Domaine-des-Sens-1.webp
    51674 o  Olive_NB.webp
    41986 o  Vigne_NB.webp
    30026 o  bidon-grand-768x768.webp
    25964 o  bouteille-grande-768x768.webp
    24322 o  bouteille-petite-768x768.webp
   256232 o  eygalieres.webp
   182513 o  logo-dds.svg
   157400 o  olives-filets.webp
    86914 o  olives-recolte.webp
   838408 o  panneau.webp
   274268 o  scions.webp
    42544 o  trio.webp
   509524 o  vignes.webp

$ ls -l public/e/favicon.svg
      461 o  favicon.svg
```

Reproductibilité : scripts de travail `/tmp/dds_assets_preflight.sh` (téléchargement + vérifications,
0 échec) puis `/tmp/dds_assets_install.sh` (copie + conversion) ; hors dépôt, non commités.
