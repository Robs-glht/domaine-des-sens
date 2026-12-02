# Brief 4 — Kimi S46 : passe de finition (après tests verts)

[de S11] À exécuter après `reports/kimi-tests.md`. Périmètre : `public/e/**`, `reports/kimi-finition.md`. Contenu existant uniquement, pas de nouvelle page.

1. Applique les 3 corrections de `reports/revue-orchestrateur.md` (contraste nav accueil, vide boutique, logo si nécessaire).
2. Traite les BLOQUANT/IMPORTANT éventuels de `reports/kimi-tests.md`.
3. Rejoue `bash scripts/check-pages.sh` + les tests unit/static + intégration après corrections : tout doit rester vert.
4. Captures finales des 6 pages (desktop 1440 + mobile 320) dans `/tmp/dds-e-v2/final/`.
5. Écris `reports/kimi-finition.md` : corrections faites, résultats de tests, TODO restants pour le client.

Réponds en 3 lignes max.
