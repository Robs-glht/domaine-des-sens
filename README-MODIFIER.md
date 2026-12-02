# Modifier le site domainedesens.everbase.fr

Un seul site, une seule source : ce dépôt, branche `e-v2`.

1. Récupérer la dernière version avant de commencer : `git pull`
2. Modifier les fichiers dans `public/e/` (une page = un dossier : domaine, cultures, boutique, commande, venir…).
3. Tester en local : `npx serve public` puis ouvrir http://localhost:3000/e/
4. Enregistrer et envoyer : `git add -A && git commit -m "ce qui change" && git push`

La mise en ligne est automatique : une minute après le `push`, https://domainedesens.everbase.fr est à jour (onglet Actions de GitHub pour suivre).
Les chemins s'écrivent `/e/...` dans `public/e/` ; le build les transforme en `/...` pour le site en ligne.
