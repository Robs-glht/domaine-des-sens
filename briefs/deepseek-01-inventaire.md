# Brief 1 — DeepSeek S45 : contrôles mécaniques de l'inventaire

[de S11] Repo : /Users/lopato/Documents/DAGORSEY/domaine-des-sens, branche `e-v2`. Travail par script, pas à l'œil. Aucun accès web nécessaire : tout est dans `inventory/`.

1. Vérifie par script que chaque URL de `inventory/pages.csv` a son fichier dans `inventory/content/` (8 attendus). Affiche les deux comptes.
2. Complète les champs `h1` vides de `inventory/pages.csv` à partir des fichiers `inventory/content/*.md` (ne change rien d'autre dans le CSV).
3. Produit `inventory/images.csv` : pour chaque page, liste les images mentionnées dans son `content/<slug>.md` (url source, alt si présent). Puis compare avec les fichiers de `public/img/` (`ls`) et ajoute une colonne `present_localement` (oui/non).
4. Écris `reports/deepseek-inventaire.md` : comptes, images manquantes en local, tout doublon ou incohérence trouvée.

Périmètre d'écriture : `inventory/pages.csv`, `inventory/images.csv`, `reports/deepseek-inventaire.md` uniquement. Ne commit pas, ne déploie pas. Réponds en 3 lignes max quand c'est écrit.
