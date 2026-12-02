# Correctif trackpad — verrou inertiel et petits deltas

**Auteur :** Kimi S46 · **date :** 02/12/2026 · **brief :** `kimi-07-trackpad.md`  
**Périmètre :** `public/e/index.html`, `tests/` et ce rapport. Aucune page intérieure modifiée, aucun déploiement.

## Correctif appliqué

- Suppression de toute réécriture du verrou pendant une transition ou sa marge : les événements reçus dans ces états sont ignorés, sans modifier `wheelLockUntil`.
- `wheelLockUntil` n'est plus un délai systématique d'une seconde. Il est défini à **fin GSAP + 150 ms**, dans les callbacks de fin de scène et d'étape.
- Pendant l'intro, le wheel est empêché nativement mais ne modifie **aucun timestamp ni verrou** avant `ready()`.
- Ajout d'un accumulateur vertical dominant :
  - seuil de déclenchement **±40**, atteint par cumul ou par un delta isolé ;
  - remise à zéro au déclenchement et après **250 ms** sans événement ;
  - aucun cumul des événements reçus pendant `busy` ou la marge.
- `preventDefault()` conservé en mode scènes. Panier, tiroir, liens, boutons et configurateur restent exclus ; premières/dernières scènes restent stables. Reduced-motion/flat conservent le défilement natif.

## Test réaliste obligatoire

Nouvelle section `trackpad-reel` dans `tests/e/integration.cjs`, chargée sur **`/e/` sans `?nointro`** et après la vraie intro :

1. **30 × `wheel(0,5)`**, espacés de 10 ms.
2. Traîne macOS de **36 événements décroissants jusqu'à 1 px**, espacés de 90 ms, donc plus longue que la transition GSAP.
3. Vérification par observateur des mutations de classe : **une seule entrée de scène**, vers Le domaine.
4. Nouvelle rafale de 30 × 5 juste après cette traîne : **seconde navigation effective**, vers L'histoire — preuve que l'ancienne inertie ne repousse plus le verrou.
5. Geste lent de **8 × 5**, espacés de 30 ms : le cumul fait passer la chronologie de 2017 à 2020, sans double transition de scène.

**Résultat : `trackpad-reel` PASS.** Les sections `accueil-desktop` (wheel bas/haut, Home/End, tiroir isolé), `sans-js` et `reduced-motion` passent également dans le dernier run complet.

## Autres résultats

- `bash scripts/check-pages.sh` : **54/54 OK · 0 KO**.
- `node --test cart.test.cjs static.test.cjs` : **61/61 PASS**.
- `git diff --check -- public/e/index.html tests` : **OK**.
- Captures inchangées : le hint et le rendu n'ont pas été modifiés par ce correctif.

Le sélecteur des tests d'ouverture du panier est devenu `.corners [data-open-cart]` afin de cibler explicitement l'en-tête après l'ajout d'un second opener par la passe Qwen ; aucune assertion métier n'est supprimée.

## Blocage extérieur au périmètre trackpad

Dernier run complet `/tmp/dds-e-v2/final2/integration-report.json` : **4/8 sections PASS**. Les quatre échecs sont survenus dans les pages intérieures pendant leur réécriture Qwen, après le PASS du test trackpad :

- `boutique-desktop` : axe `label-content-name-mismatch` sur `.cart-btn`.
- `venir-desktop` : contrastes de l'en-tête (`.brand-full`, `.main-nav`, `.cart-lbl`) et nom accessible du panier.
- `pages-editoriales` : mêmes défauts sur Domaine.
- `mobile-320` : nom accessible du panier Boutique.

Ces erreurs ne concernent pas le gestionnaire wheel de l'accueil. Conformément au cadrage de Julien, Kimi n'y touche pas : **Qwen doit terminer ses corrections, puis la suite complète doit être relancée** avant le GO de démo.
