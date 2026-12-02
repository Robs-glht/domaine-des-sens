# Brief 3 — Kimi S46 : intégration + tests (reprise de la lane Qwen, 429 quota)

[de S11] Qwen est tombé en 429 (quota). Tu reprends sa fin de mission en plus de la tienne. Ton périmètre est désormais ÉTENDU à : `public/e/**` (toutes pages + `cart.js`), `tests/`, `reports/kimi-pages.md`, `reports/kimi-tests.md`. Ne touche pas à `public/img/` ni aux versions A-D. Pas de déploiement.

1. Termine tes vérifs du brief 2 et écris `reports/kimi-pages.md` (4 pages : accueil, domaine, cultures, mentions).
2. Lis `briefs/qwen-02-build.md` et `design/SPEC-E-V2.md` : Qwen a écrit `public/e/cart.js`, `public/e/boutique/index.html`, `public/e/venir/index.html` et adapté `tests/e/`. Vérifie que la boutique et venir respectent la SPEC (checkout NON connecté = toast + mailto ; pas de backend ; ids de test présents).
3. Exécute `bash scripts/check-pages.sh` : corrige tous les KO (toutes pages, y compris boutique/venir).
4. Lance les tests : `cd tests/e && npm install` si besoin, puis `node --test cart.test.cjs static.test.cjs`, puis `node integration.cjs` (serveur 4173, Chrome installé). Corrige jusqu'au vert. Si un test est mal écrit par rapport à la SPEC, corrige le test et dis-le dans ton rapport (jamais l'inverse pour tricher).
5. Écris `reports/kimi-tests.md` : résultats chiffrés (X/Y), captures d'écran des 6 pages desktop + mobile 320 dans `/tmp/dds-e-v2/`, problèmes restants honnêtes.

Réponds en 3 lignes max quand tout est vert ou quand tu bloques (dis exactement où).
