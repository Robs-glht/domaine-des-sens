# Brief 4 — DeepSeek S45 : fidélité du contenu (QA mécanique)

[de S11] Périmètre STRICT : `reports/deepseek-fidelite.md` uniquement. Lecture seule sur tout le reste.

Compare par script le contenu des 6 pages de `public/e/` avec les sources `inventory/content/*.md`, `inventory/pages.csv` et `design/SPEC-E-V2.md` :

1. **Prix et formats** : 50 cl = 20 €, 25 cl = 11 €, 2 L = 69 € partout où ils apparaissent (accueil + boutique). Signale toute divergence.
2. **Coordonnées** : « 433 chemin de Tourredon », « 13810 Eygalières », « contact@ledomainedessens.fr » sur venir + pieds de page. Vérifie le mailto.
3. **Dates clés de l'histoire** : 2017, 2020, 2021, 2022, 2023, 2024 présentes sur domaine ; cultures : olive (mise en bouteille novembre 2023), vigne (2024), amande (1 500 amandiers, 2022 ; récolte 2025 doit rester « annoncée/prévue », JAMAIS affirmée).
4. **Aucun contenu inventé** : repère dans les pages les chiffres, horaires, témoignages ou mentions (SIRET, médailles, notes de dégustation) ABSENTS des sources inventory/ et de l'ancien `public/e/index.html` (version git : `git show HEAD~3:public/e/index.html` si besoin). Liste-les comme suspects avec fichier + extrait.
5. **TODO** : liste tous les `<!-- TODO` restants avec leur page.

Écris le rapport daté, tableau : contrôle / page / OK-KO / extrait. Réponds en 2 lignes max.
