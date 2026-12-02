# Images E-v2 — fond des gravures et filigranes

**Auteur :** DeepSeek V4.1 Flash · S45 (exécutant). **Exécution : 02/12/2026 17:46.** Branche `e-v2`.
Brief : `design/DIRECTION-UNIFICATION.md` §Images. Périmètre écrit : `public/e/img/` (3 fichiers) + ce rapport.

**Résultat en une phrase : les trois gravures ont maintenant un fond exactement `#0c0b09` (vérifié pixel par
pixel), et aucun filigrane n'a été trouvé dans les 21 fichiers de `public/e/img/` — mais deux images ont des
bords blancs qui jureront sur le noir, et une troisième est d'origine inconnue (détail §4).**

## 1. Ce qui a été fait, et pourquoi ainsi

Les trois gravures (`Olive_NB`, `Vigne_NB`, `Amande_NB`) avaient trois fonds différents :

- `Olive_NB` et `Vigne_NB` : fond **noir pur (0,0,0)**, plus du bruit JPEG autour des traits ;
- `Amande_NB` : fond **(12,12,10)**, soit `#0c0c0a` — presque `#0c0b09`, mais pas exactement.

Sur une page dont le fond est `#0c0b09`, un rectangle `#000000` se voit. D'où le traitement, image par image :

1. **Fond mesuré** = médiane du cadre extérieur (les 4 bords), canal par canal.
2. **Soustraction du fond** : le fond tombe à 0, le bruit de compression part avec. Un gain
   `255/(255 - fond)` ré-étale ensuite l'image pour que les blancs restent blancs (utile à l'amande,
   dont le fond d'origine était posé 12 niveaux au-dessus du noir).
3. **Point noir** : on ramène à 0 le halo gris que la compression JPEG laisse autour des traits, puis on
   ré-étale 0..255 (les blancs restent blancs). Valeur choisie à l'œil **et** au chiffre : `8` pour l'olive
   (déjà propre), `18` pour la vigne (la plus bruitée), `0` pour l'amande (fond déjà uni, ses traits fins
   seraient mangés).
4. **Composition « écran » sur le noir cible** : `sortie = trait + (1 - trait/255) × #0c0b09`. Résultat :
   tout pixel de fond vaut **exactement (12, 11, 9)**, et un trait blanc reste blanc.
5. **Encodage WebP sans perte** (`cwebp -lossless -z 9`). C'est le point clé : un WebP avec perte
   ré-introduirait du bruit dans les aplats et le fond ne serait plus exactement `#0c0b09`.

Le script est `/tmp/dds_images.py` (hors dépôt : le brief n'autorisait que `public/e/img/` en écriture ;
si l'orchestrateur veut le versionner dans `scripts/`, c'est une ligne à ajouter au brief suivant).

## 2. Mesures avant / après

| Fichier | Fond avant | Hex | Point noir | Cadre exactement `#0c0b09` | Fond exact (image entière) | Zones plates exactes | Pixels plus sombres que le fond | Traits (moy. des pixels > 40) | Octets |
|---|---|---|---|---|---|---|---|---|---|
| `Olive_NB.webp` | 0,0,0 | #000000 | 8 | 100.0 % | 83.55 % | 100.0 % | 0 | 201.2 → 200.5 | 51 674 → 80 318 o |
| `Vigne_NB.webp` | 0,0,0 | #000000 | 18 | 100.0 % | 84.91 % | 99.66 % | 0 | 150.1 → 152.5 | 41 986 → 79 890 o |
| `Amande_NB.webp` | 12,12,10 | #0c0c0a | 0 | 100.0 % | 89.66 % | 99.38 % | 0 | 177.0 → 177.0 | 42 272 → 52 282 o |

Lecture des colonnes :

- **Cadre exactement `#0c0b09` : 100 %** sur les trois — c'est ce qui se voit d'abord, le bord du cadre.
- **Zones plates** = pixels à plus de 4 px de tout trait : elles sont exactement `#0c0b09` à **100 %**
  (olive), **99,66 %** (vigne), **99,38 %** (amande). Ce qui reste n'est pas du fond mais les traits très
  pâles de la gravure (les hachures de l'amande, les feuilles légères de la vigne) : les effacer aurait
  troué le dessin. Choix assumé, pas un oubli.
- **Aucun pixel plus sombre que le fond** : plus de rectangle noir qui « découpe » la page.
- **Traits conservés** : 201,2 → 200,5 (olive), 150,1 → 152,5 (vigne), 177,0 → **177,0** (amande, au
  niveau près). Le gain de l'étape 2 évite que le recalage du fond n'assombrisse le dessin — vérifié sur
  comparaison 1:1 avant/après, pas seulement au chiffre.
- **Dimensions inchangées** : 732×675 pour les trois (règle « conserver les tailles de cadre »).

⚠️ **Le WebP sans perte pèse plus lourd** : 51 674 → 80 318 o (olive), 41 986 → 79 890 o (vigne),
42 272 → 51 922 o (amande), soit **+76 ko au total**. C'est le coût de l'exactitude du fond. Si le poids
devient un sujet, l'alternative est un WebP lossy + un fond opaque posé en CSS (`background:#0c0b09` sur
l'image), mais alors le fond de l'image n'est plus `#0c0b09` — c'est moins propre, pas plus.

## 3. Contrôles d'intégrité

- Les trois fichiers livrés sont le **résultat d'un seul passage** depuis les originaux ; les originaux
  sont conservés dans `/tmp/orig-imgs/` (hors dépôt) et `public/img/` n'a **pas** été touché
  (`git status public/img` vide).
- Empreintes des fichiers livrés :
  - `Olive_NB.webp` — sha256 f1097be815332512…
  - `Vigne_NB.webp` — sha256 4d3d34790bef19f2…
  - `Amande_NB.webp` — sha256 36c80bf1ae288e98…
- Les pages n'ont pas eu à changer : elles citent les mêmes noms de fichiers
  (`/e/img/Olive_NB.webp` dans `public/e/index.html` l. 381-383 et `public/e/cultures/index.html` l. 130-138).

## 4. Filigranes — inspection, et ce qu'on ne peut pas garantir

**Méthode (trois passes, à l'œil) :**

1. planche contact des **21 fichiers** de `public/e/img/` (vignettes 300 px) ;
2. **coins à 1:1** des 6 photos où un crédit d'agence se planque d'habitude
   (`249b1258…`, `9110b5ec…`, `IMG_7281`, `eygalieres`, `olives-filets`, `olives-recolte`, `vignes`) ;
3. **centres à 1:1** de 14 images (les photos + les trois packshots + le panneau).

**Résultat : aucun filigrane, aucun crédit, aucune signature visible.** Les seuls textes présents dans les
images sont les nôtres : « HUILE D'OLIVE / LE DOMAINE DES SENS / EYGALIÈRES / DEPUIS 2020 » sur les
étiquettes et sur le panneau en bois du domaine.

**Ce que cette inspection ne prouve pas** — à lire avant de rassurer le client :

- Je n'ai pas scanné chaque pixel : un filigrane très pâle, dans un angle inhabituel, pourrait passer.
  Les outils de détection automatique de filigrane (Hive, etc.) ne sont pas installés ici.
- **La provenance des photos n'est pas vérifiée.** `olives-filets` et `olives-recolte` ressemblent à des
  images extérieures (traitement peint, cadrage « banque d'images »), `IMG_7281` (branche d'amandier en
  fleurs) aussi. Pas de filigrane ≠ droits cédés : c'est une question à poser au client, pas à moi.
- Les images de `public/img/` (les originaux JPEG/PNG) n'ont pas été inspectées : seules les versions
  `.webp` de `public/e/img/` l'ont été.

**Deux choses gênantes vues au passage, hors filigrane mais à trancher :**

1. **`olives-filets.webp` et `olives-recolte.webp` ont un bord blanc pur** (255 sur les 4 côtés, mesuré) :
   posées sur le noir, elles feront un liseré blanc — ou un cadre blanc, selon la mise en page.
2. **`Amande_NB_provisoire.svg`** (ajouté par une autre lane à 17:29) n'est **référencé par aucune page**.
   C'est un SVG de secours de la même gravure ; s'il est un jour utilisé à la place du `.webp`, il faudra
   vérifier son fond à lui aussi — ce traitement ne s'applique qu'au `.webp`.

## 5. Inventaire de `public/e/img/` après intervention

| Fichier | Taille | Alpha | Octets |
|---|---|---|---|
| `249b1258-fb8a-495f-b7dd-62ab31fa986e-2048x1901.webp` | 2000×1856 | non | 567 938 o |
| `9110b5ec-966b-4cea-8888-afd0d970410a-scaled.webp` | 1500×2000 | non | 480 210 o |
| `Amande_NB.webp` | 732×675 | non | 52 282 o |
| `Amande_NB_provisoire.svg` | — | — | 2 944 o |
| `DDS_Logotype-blanc-small.webp` | 620×675 | oui | 39 798 o |
| `IMG_7281-scaled.webp` | 1500×2000 | non | 145 546 o |
| `IMG_7651-scaled.webp` | 2000×1500 | non | 376 496 o |
| `Le-Domaine-des-Sens-1.webp` | 1390×134 | oui | 6 708 o |
| `Olive_NB.webp` | 732×675 | non | 80 318 o |
| `Vigne_NB.webp` | 732×675 | non | 79 890 o |
| `bidon-grand-768x768.webp` | 768×768 | non | 30 026 o |
| `bouteille-grande-768x768.webp` | 768×768 | non | 25 964 o |
| `bouteille-petite-768x768.webp` | 768×768 | non | 24 322 o |
| `eygalieres.webp` | 1800×1200 | non | 256 232 o |
| `logo-dds.svg` | — | — | 182 513 o |
| `olives-filets.webp` | 1068×564 | non | 157 400 o |
| `olives-recolte.webp` | 1004×564 | non | 86 914 o |
| `panneau.webp` | 1350×1800 | non | 838 408 o |
| `scions.webp` | 1350×1800 | non | 274 268 o |
| `trio.webp` | 768×768 | non | 42 544 o |
| `vignes.webp` | 1920×1080 | non | 509 524 o |

## 6. Limites et suite

- **Aucun test de non-régression visuel automatisé** : j'ai comparé à l'œil (1:1 avant/après, planches), pas
  avec un diff perceptuel chiffré (`pixelmatch`, SSIM). Sur une gravure, l'œil reste le bon juge, mais ce
  n'est pas une mesure.
- Les pages n'ont pas été rejouées après ce changement (hors périmètre) : `scripts/check-pages.sh` ne teste
  pas les couleurs, il ne dira rien de cette intervention.
- Rien n'est commité ni déployé.
