# Passe LUXE — accueil E-v2

**Auteur :** Kimi S46 · **date :** 02/12/2026 · **briefs :** `kimi-08-luxe-accueil.md` + `design/PASSE-LUXE.md`  
**Périmètre :** `public/e/index.html`, `tests/`, captures et ce rapport. Aucune page intérieure modifiée, aucun déploiement.

## 1. Ouverture courte et skippable

- Suppression de `DDSLogo.play()`, `hideAll()`, de la construction feuille par feuille et de l'ouverture cinéma de 6,1 s.
- Nouvelle séquence : noir + logo DDS en fondu **300 ms**, puis ouverture de la photo par un masque de **700 ms** après 350 ms. Durée composée : **1,05 s**.
- Filet de sécurité : fin forcée à **1,2 s** si le chargement du SVG se bloque.
- Mesure Chrome locale du 02/12/2026, un chargement réel sans `?nointro` : **`performance.now()` = 1 158 ms** à la disparition de `intro-on`.
- Skip immédiat au wheel, clic, touche ou toucher. Un wheel pendant l'intro termine celle-ci **puis navigue dans le même geste**, sans timestamp de verrou ajouté pendant l'intro.
- `?nointro`, session déjà ouverte, reduced-motion et mode flat conservés.

**Test ajouté :** `intro-skip`, page `/e/` sans paramètre, wheel pendant `intro-on`, disparition en moins d'une seconde puis arrivée effective sur Le domaine. **PASS.**

## 2. Retenue générale

Supprimé de l'accueil :

- curseur personnalisé et boutons aimantés ;
- tilt de la bouteille ;
- respirations infinies du logo ;
- drip infini du hint ;
- vol produit vers le panier ;
- parallaxes, dézooms décoratifs et cascades de mots ;
- sorties/entrées de texte superposées aux masques.

Il reste un seul effet principal par transition : masque de scène (**1,6 s**) ou d'étape (**800 ms**), plus le compteur fonctionnel. Survols UI : **200 ms** ; header, panneaux et tiroir : **300 ms**. L'ajout au panier ouvre directement le tiroir.

## 3. Boutons signature

CTA Défiler/Découvrir, Ajouter au panier, Commander et Itinéraire :

- hauteur **48–50 px** et zone tactile d'au moins 44 px ;
- rayon **2 px** ;
- capitales **12 px / 500 / letter-spacing .08em** ;
- inversion douce Bone ↔ Noir au survol ;
- focus visible conservé.

Formats et quantités utilisent aussi des angles 2 px ; les quantités font 48 px de haut. Le configurateur mobile passe le bouton d'ajout sur sa propre ligne pour éviter toute compression ou tout débordement à 320 px.

## 4. Header 64 px

- Hauteur calculée vérifiée dans Chrome : **64 px desktop et 64 px mobile**.
- Première scène : header transparent, texte Bone avec ombre courte.
- Dès la deuxième scène : barre opaque Noir ; sur Histoire : Paper/Ink. Transition 300 ms.
- Mobile : une seule rangée `DDS / Menu / Panier`. Les quatre liens de navigation sont dans un panneau déplié sous les 64 px, avec cibles de 44 px ; plus de double rangée permanente.
- `aria-expanded`, fermeture par Escape et fermeture au choix d'un lien ajoutés au menu.

## 5. Typographie et rythme

- Corps : **16 px / 1,5**.
- Titres Domaine/Cultures : **48 px desktop, 40 px mobile** ; titre produit : 34–48 px, 30–32 px mobile.
- Textes courants et métadonnées : au moins 13 px ; seule exception volontaire : les libellés signature explicitement imposés à 12 px.
- Palette minérale Noir/Bone/Paper conservée, sans nouveau grand fond de couleur.

## Validation

| Contrôle | Résultat |
|---|---:|
| `bash scripts/check-pages.sh` | **54/54 OK · 0 KO · 6/6 pages** |
| `cd tests/e && node --test cart.test.cjs static.test.cjs` | **61/61 PASS** |
| `E_TEST_OUTPUT=/tmp/dds-e-v2/luxe/apres node tests/e/integration.cjs` | **9/9 sections PASS** |
| `/tmp/dds-trackpad-check.js` | **PASS dès la rafale 1 : Le domaine**, puis L'histoire, puis geste lent sur L'histoire |
| `git diff --check -- public/e/index.html tests` | **OK** |

Les neuf sections incluent `accueil-desktop`, `intro-skip`, `trackpad-reel`, Boutique, Venir, sans JS, pages éditoriales, mobile 320 et reduced-motion. Le test statique vérifie aussi l'absence de `breathe`, du curseur et du tilt.

## Captures avant / après

Répertoire racine : **`/tmp/dds-e-v2/luxe/`**.

- `avant/` : 12 captures principales reprises du run `final2` (6 desktop + 6 mobile).
- `apres/` : 12 captures correspondantes après la passe luxe, toutes présentes.
- `apres/intro-0350.png` : logo seul sur noir à 350 ms, bouton Passer disponible.
- `apres/intro-ouverte.png` : photo ouverte après la fin courte de l'intro.

Relecture visuelle effectuée sur l'ouverture, la première scène mobile, le header opaque, la scène Domaine, le configurateur desktop/mobile et Venir. Aucun contrôle rogné à 320 × 568 ; CTA angulaires et barre 64 px conformes.

## Reste

- Les cinq pages intérieures restent dans la lane Qwen ; cette passe ne les modifie pas.
- Relecture orchestrateur/Sol et GO final de Julien toujours requis avant déploiement.
