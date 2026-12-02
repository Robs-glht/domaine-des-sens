# Brief 2 — DeepSeek S45 : assets locaux E-v2

[de S11] Lis `design/SPEC-E-V2.md` et `reports/qwen-fondation.md` (URLs exactes vérifiées). Périmètre d'écriture STRICT : `public/e/vendor/`, `public/e/fonts/`, `public/e/img/`, `public/e/favicon.svg`, `reports/deepseek-assets.md`. Ne touche à AUCUN HTML ni à `public/img/` (originaux intacts). Pas de commit, pas de déploiement.

1. **Vendor** : télécharge `gsap.min.js` + `ScrollTrigger.min.js` (gsap 3.15.1), `lenis.min.js` + `lenis.css` (lenis 1.3.30) depuis les URLs jsdelivr du rapport Qwen dans `public/e/vendor/`, + `LICENSE-lenis.txt` (MIT, dépôt darkroomengineering/lenis) + `LICENSE-gsap.txt` (texte de la licence GSAP, source du rapport). Vérifie chaque téléchargement (taille > 0, HEAD 200).
2. **Fonts** : `cormorant-garamond-latin.woff2` et `manrope-latin.woff2` depuis les URLs fonts.gstatic.com du rapport, + les 2 fichiers OFL (`OFL-cormorant-garamond.txt`, `OFL-manrope.txt` depuis google/fonts). Dossier `public/e/fonts/`.
3. **Images WebP** : `cwebp` est installé (`/opt/homebrew/bin/cwebp`). Convertis TOUTES les images de `public/img/` en `.webp` dans `public/e/img/` (même nom de base, `-q 82`, redimensionne à max 2048 px de large si plus grand avec `sips` ou `cwebp -resize`). Ne supprime rien.
4. **Favicon** : crée `public/e/favicon.svg` : arbre stylisé simple inspiré de `public/img/logo-dds.svg` (lecture seule), fond transparent, trait olive #55592b.
5. **Rapport** `reports/deepseek-assets.md` : liste par script de chaque fichier créé avec sa taille ; `ls` de contrôle ; toute URL en échec signalée (ne rien inventer).

Réponds en 3 lignes max quand c'est fini.
