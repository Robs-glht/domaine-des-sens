# Brief 3 — Qwen S44 : revue croisée en LECTURE SEULE

[de S11] IMPORTANT : Kimi S46 a repris ta lane (429) et écrit/finit TOUTES les pages + cart.js + tests. **N'écris dans AUCUN fichier de `public/` ou `tests/`** : collision sinon. Ton périmètre d'écriture : `reports/qwen-revue.md` uniquement.

Mission : revue croisée du code produit par Kimi, en lecture seule.

1. Lis `design/SPEC-E-V2.md` puis les 6 pages de `public/e/`, `public/e/cart.js`, `tests/e/static.test.cjs`, `tests/e/integration.cjs`.
2. Vérifie spécialement TES anciens fichiers (boutique, venir, cart.js) : Kimi les a repris — tout ce que tu avais prévu est-il là ? Régressions ?
3. Chasse : bugs JS (panier partagé entre pages, quantités, focus), incohérences de classes/ids entre pages, réponses reduced-motion, contenu non conforme à la SPEC (checkout non connecté, mailto).
4. Classe chaque trouvaille : BLOQUANT / IMPORTANT / MINEUR + fichier + ligne + correction proposée en 1 ligne. Si rien : dis-le explicitement après avoir cherché à prouver le contraire.
5. Écris `reports/qwen-revue.md` (daté, 40 lignes max).

Réponds en 3 lignes max.
