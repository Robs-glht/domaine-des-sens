# UX scroll de l'accueil — priorité Julien

**Auteur :** Kimi S46 · **date :** 02/12/2026 · **brief :** `kimi-06-scroll.md`  
**Périmètre appliqué :** `public/e/index.html` et `tests/` uniquement. Aucun déploiement.

## Comportement implémenté

### Molette et trackpad

- Gestionnaire `wheel` natif conservé, sans Lenis : une impulsion verticale valide appelle la navigation GSAP existante (`next`), y compris les étapes internes Histoire/Cultures.
- La première impulsion est acceptée dès que l'accueil est prêt ; le défaut initial « Découvrir » est affiché comme **« Défiler »** dans le mode animé.
- Debounce de **1 000 ms**, complété par l'état `busy` des transitions GSAP. Les événements inertiels reçus pendant le blocage repoussent la fenêtre pour éviter les doubles changements.
- Molette haut/bas : scène ou étape précédente/suivante. À la première scène, un wheel haut reste stable ; à la dernière scène, un wheel bas reste stable et ne piège pas une boucle de navigation. Les liens et le pied restent accessibles au clavier et au clic.
- Les deltas horizontaux dominants et les très petits deltas ne changent pas de scène.

### Tactile

- Swipe vertical de plus de **40 px** : même navigation, haut = suivant et bas = précédent.
- Le geste n'est pas armé depuis un bouton, lien, format, quantité, panneau produit ou tiroir. Le `touchmove` n'est intercepté que pour un swipe réellement armé hors panier.

### Clavier

- `ArrowDown`, `PageDown`, espace : suivant.
- `ArrowUp`, `PageUp` : précédent.
- `Home` : première scène ; `End` : dernière scène.
- Espace conserve son comportement natif sur les boutons/liens. Les champs, formats, quantités et le tiroir sont exclus de la navigation globale.

### Indication et progression

- Deux libellés dans le même CTA : « Défiler » uniquement en mode animé ; « Découvrir le domaine » en mode empilé/sans JS/reduced-motion.
- La première impulsion molette, tactile ou clavier ajoute `hint-used` : le hint disparaît et ne revient pas lors d'un retour à l'accueil dans la même session de page.
- Le rail de chapitres continue d'utiliser `aria-current="step"` via `setChrome`.

### Garde-fous

- Tiroir ouvert : le listener global retourne sans `preventDefault`, donc seul le contenu du tiroir peut défiler ; aucune scène ne change.
- Configurateur : molette et gestes depuis `.panel`, radios, quantité ou contrôles ne changent pas de scène.
- `?nointro` : intro désactivée comme avant, mais wheel actif une fois la page prête.
- Reduced-motion, absence de GSAP, iframe et absence de JavaScript : aucun listener du mode animé n'entre en jeu ; le mode `flat` garde le scroll natif libre.

## Tests ajoutés et résultats

Dans `tests/e/integration.cjs` :

1. `page.mouse.wheel(0, 400)` depuis la première scène → **Le domaine** ; vérification que `hint-used` est posé.
2. `page.mouse.wheel(0, -400)` → retour **Accueil**.
3. `End` → **Venir au domaine**, puis `Home` → **Accueil**.
4. Tiroir ouvert sur L'huile + wheel dans le tiroir → scène inchangée.
5. Reduced-motion : événement wheel `defaultPrevented === false` et `scrollY > 0`, prouvant le défilement natif non intercepté.
6. Le parcours clavier Histoire → Cultures → Venir vérifie en plus l'absence de rendu des étapes sorties.

**Run final : 7/7 sections d'intégration PASS**, avec **61/61 tests unitaires/statiques** et **54/54 contrôles mécaniques**. Captures : **`/tmp/dds-e-v2/final2/`**.

- `mobile-320-home.png` : hint « Défiler » visible avant interaction.
- `venir-apres-cultures.png` : navigation clavier terminée sans étape fantôme.
- `desktop-0.png` est pris après les tests wheel : le hint y est volontairement masqué, conformément au comportement demandé.

## Limites honnêtes

- Le swipe tactile est implémenté mais n'a pas de geste CDP synthétique dédié dans le test ; les parcours tactiles mobile 320 et les contrôles restent couverts par Playwright. Un essai physique sur appareil reste utile avant publication.
- Le choix à la dernière scène est **stabilité**, pas ajout d'un long défilement documentaire : un wheel bas supplémentaire ne provoque aucune transition ni boucle.
- L'unification visuelle des cinq pages intérieures appartient désormais à Qwen ; ce chantier scroll ne la modifie pas.
