# Brief 3 — DeepSeek S45 : contrôleur mécanique des pages

[de S11] Assets livrés, merci. Nouvelle mission, périmètre STRICT : `scripts/`, `reports/deepseek-checks.md`. Ne modifie AUCUN fichier de `public/`.

1. Écris `scripts/check-pages.sh` (bash, sans dépendance exotique) qui contrôle chaque page de `public/e/` (`index.html`, `domaine/`, `cultures/`, `boutique/`, `venir/`, `mentions-legales/`) :
   - exactement 1 `<h1` ; `<title>` et `<meta name="description"` présents ; `lang="fr"` ;
   - aucun `fonts.googleapis`, `fonts.gstatic`, `cdn.jsdelivr` ;
   - aucun `<img` sans `alt=` ; aucun `src="/img/...jpg|png"` (webp attendu) ;
   - chaque `src`/`href` local (`/e/...`) pointe vers un fichier existant sous `public/` (y compris vendor/fonts/img) ;
   - chaque lien interne `/e/domaine/`, `/e/cultures/`, `/e/boutique/`, `/e/venir/`, `/e/mentions-legales/` a bien sa page.
   Sortie : une ligne OK/KO par contrôle et par page, code retour non nul si KO.
2. Exécute-le maintenant : certaines pages sont encore en cours d'écriture par d'autres agents → les KO sont attendus, liste-les sans jamais modifier les pages.
3. Écris `reports/deepseek-checks.md` : résultat brut + liste des manques à l'instant T (daté).

Réponds en 2 lignes max quand le script et le rapport existent. Ensuite reste disponible : je te redemanderai pour rejouer le script à chaque livraison.
