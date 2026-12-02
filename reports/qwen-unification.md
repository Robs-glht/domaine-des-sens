# Unification E-v2 — 5 pages intérieures (Qwen S44)
**02/12/2026**, une seule passe, `design/DIRECTION-UNIFICATION.md` règles 1-8. Périmètre : domaine, cultures, boutique, venir, mentions-legales. `index.html` et `img/` non touchés.
## Règles appliquées
1. **Nav unique** : composant boutique (`.corners` fixed + `.main-nav` + `.cart-btn`, mêmes classes/hauteurs) sur les 5 pages ; thème clair partout sauf cultures (`.on-dark`, bone/d2). `aria-current` conservé.
2. **Pied unique** : `.foot` = marque+adresse, contact@ (mailto), Mentions légales, Venir au domaine, © 2026 ; couleurs ink-2 (clair) / d2 (cultures) ; pied sombre divergent de domaine supprimé ; `pageInert` mis à jour.
3. **Hero intérieur** : domaine 60vh + voile dégradé sombre en bas, sous-titre Bone 17px (≥4,5:1) ; venir 60vh (min 420/400px), même voile, sous-titre Bone 16px, marge du mot géant `.22em` pour compenser le `-.14em` des `.m` (le sous-titre était mordu par les descendantes — vérifié sur capture avant/après).
4. **Typo/contrastes** : mesures 64ch (leads, intros, textes cultures/chronologie) ; h3 chronologie 20→24px ; labels cadeau 13→14px ; nav mobile 11-12→13px ; aucun texte <13px ; secondaire ink-2/d2 uniquement.
5. **Rythme** : sections 96px desktop / 64px mobile (facts, section-head, prolongements, cultures, shop-head, grille, configurateur, legal-hero) ; trou venir infos→formulaire ramené à 112px ; images rayon 8px (`.tilt`, `.line img`, `.event-media`, `.culture-art` ; figures boutique déjà 8).
6. **Boutons** : primaire noir/Paper (référence boutique) conservé partout ; secondaire `.u-line` ; `:focus-visible` global intact.
7. **Gravures** : `.culture-art` fond `--black` + rayon 8, cadres inchangés (fichiers webp uniformisés par DeepSeek, non touchés).
8. **Corrections Sol/Qwen conservées** : toast hors tiroir + pause survol/focus + trap étendu (domaine/cultures/mentions), form venir `hidden` sans `novalidate` + noscript mailto, note visible mentions-legales, lenis retiré des 3 pages qui ne l'utilisaient pas, `#qm` disabled + `#count` aria-live (boutique). Tous ids/classes de tests préservés.
## Résultats (rejoués après la passe)
- `bash scripts/check-pages.sh` : **6/6 pages, 0 KO**.
- `node --test cart.test.cjs static.test.cjs` : **61/61**.
- `node integration.cjs` : **7/7 sections** (accueil, boutique, venir, éditoriales, sans-js, mobile 320, reduced-motion), captures `/tmp/dds-e-build`.
- Contrôle visuel : captures venir + domaine relues (nav/pied unifiés, sous-titres lisibles, chronologie harmonisée).
## Restant / hors périmètre
- Accueil : Kimi (molette/clavier, toast, « paiement sécurisé ») — non touché. Gravures webp : DeepSeek — non touchées.
- `contact@` vs `l.demontalier@` : à valider client avant production (SPEC suivie).