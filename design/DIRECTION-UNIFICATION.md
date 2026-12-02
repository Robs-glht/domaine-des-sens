# Direction unification E-v2 (02/12/2026, retour Julien : « incohérences, pas top »)

Diagnostic orchestrateur après relecture des captures domaine/cultures/venir : contenu bon, unité visuelle insuffisante. Une seule passe, aucune nouvelle fonctionnalité.

## Règles communes aux 5 pages intérieures (Qwen S44)

1. **Navigation unique** : reprendre le composant nav de `boutique` (marque à gauche, Domaine/Cultures/Boutique/Venir, Panier) sur TOUTES les pages intérieures, mêmes classes, même hauteur, `aria-current` sur la page courante. Thème sombre pour `cultures`, clair ailleurs.
2. **Pied unique** : même contenu partout = marque + adresse (433 chemin de Tourredon, 13810 Eygalières), contact@ledomainedessens.fr (mailto), Mentions légales, Venir au domaine, © 2026 Le Domaine des Sens. Couleurs adaptées au thème de la page, structure identique. Remplacer le pied sombre divergent de `domaine`.
3. **Hero intérieur commun** (domaine, venir) : image ≤60vh, voile dégradé sombre en bas, titre Cormorant très grand, sous-titre Bone **toujours lisible** (≥4,5:1 — le sous-titre actuel est illisible sur la photo). Sur `venir`, le mot « Eygalières » ne doit pas écraser le sous-titre.
4. **Typo et contrastes** : corps ≥16px ; secondaire ≥14px ; jamais de texte <13px ; mesure 60–68ch ; sur sombre = bone/bone-72 (pas de gris trop faible) ; sur clair = ink/ink-2. Sous-titres et dates des chronologies `domaine` : taille et graisse harmonisées (le texte 2017 est minuscule).
5. **Rythme** : sections 96px desktop / 64px mobile ; aucun vide >120px entre blocs (gros trou actuel entre infos et formulaire sur `venir`) ; images rayon 8px partout.
6. **Boutons** : primaire = style boutique (fond noir, texte Paper) ; secondaire = `.u-line` ; `:focus-visible` partout.
7. **Gravures cultures** : fond uniforme noir `--black` (DeepSeek uniformise les fichiers) ; conserver les tailles de cadre identiques.
8. Conserver TOUTES les corrections Sol/Qwen déjà faites et les ids/classes utilisés par les tests. Rejouer `check-pages.sh` + tests après.

## Accueil (Kimi S46, ne touche PAS aux autres pages)

Scroll molette/tactile/clavier (brief 06), scènes fantômes, toast/« paiement sécurisé » (brief 05 point 2), rien d'autre.

## Images (DeepSeek S45)

Uniformiser le fond des gravures (`Olive_NB`, `Vigne_NB`, `Amande_NB` webp) sur le noir exact `#0c0b09` via script (Pillow/cwebp), vérifier qu'aucune autre image n'a de filigrane, sans toucher aux originaux `public/img/`.
