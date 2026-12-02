# Brief 2 — Qwen S44 : cart.js + boutique + venir + tests

[de S11] Lis d'abord `design/SPEC-E-V2.md` (contrat complet, OBLIGATOIRE), `design/DESIGN.md`, `design/pages-plan.md`. Périmètre d'écriture STRICT : `public/e/cart.js`, `public/e/boutique/index.html`, `public/e/venir/index.html`, `tests/`, `reports/qwen-build.md`. Ne touche à rien d'autre (Kimi fait accueil/domaine/cultures/mentions ; DeepSeek fait les assets : utilise les chemins de la SPEC).

**Ordre : tests d'abord, puis code, jusqu'à ce que les tests passent.**

1. **Tests** : `tests/e/` existe (restauré). Adapte `static.test.cjs` au multipage (chaque page de la SPEC : head, nav, h1 unique, assets locaux, alt) ; garde `cart.test.cjs` tel quel ; adapte `integration.cjs` au parcours de la SPEC (accueil 6 scènes, boutique avec checkout NON connecté = toast + mailto, venir, pages éditoriales, axe, mobile 320, reduced-motion). Le serveur de test : `python3 -m http.server 4173 -d public` lancé par le test lui-même (spawn) si absent, base `http://127.0.0.1:4173/e/?nointro`.
2. **`public/e/cart.js`** : contrat exact de la SPEC (UMD, fonctions pures). Les tests unitaires doivent passer.
3. **Boutique** `public/e/boutique/index.html` : SPEC boutique (grille Paper/Ink, 3 produits, configurateur, tiroir panier, checkout non connecté). Réutilise le markup/classes du tiroir de `public/e/index.html` pour rester cohérent (lecture seule), branche `cart.js`.
4. **Venir** `public/e/venir/index.html` : SPEC venir (formulaire → mailto prérempli, pas de backend, pas d'horaires inventés).
5. Lance `node --test tests/e/cart.test.cjs tests/e/static.test.cjs` et l'intégration (Chrome : `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, playwright-core + axe-core déjà dans `tests/e/package.json`, `npm install` si besoin). Corrige jusqu'au vert pour TON périmètre ; si un échec vient des pages de Kimi ou des assets de DeepSeek, note-le dans ton rapport, ne modifie pas leurs fichiers.
6. `reports/qwen-build.md` : résultats de tests (nombres), captures (/tmp), TODO, ce qui reste à l'intégration.

Réponds en 3 lignes max quand c'est écrit.
