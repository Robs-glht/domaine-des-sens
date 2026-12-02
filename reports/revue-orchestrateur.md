# Revue orchestrateur (Kimi K3.1 Pro) — contrôle visuel des captures /tmp/dds-e-v2 (02/12/2026)

Captures regardées à l'œil : `desktop-0.png` (accueil), `boutique-desktop.png`.

## Défauts à corriger en passe de finition (périmètre Kimi S46)

1. **Accueil : contraste de la navigation haute.** Sur `desktop-0.png`, les liens Domaine/Cultures/Boutique/Venir et « Panier 0 » sont gris clair sur ciel clair → quasi illisibles (le `mix-blend-mode: difference` d'origine semble perdu ou mal appliqué avec la nouvelle nav). Exiger contraste AA sur image claire : rétablir difference, ou voile dégradé en haut, ou couleur bone avec ombre. Vérifier aussi « Le Domaine des Sens » en haut à gauche.
2. **Boutique : grand vide sous les 3 cartes** (~700 px de blanc avant le pied sur capture 1440 px de large). Resserrer : soit hauteur de section réduite, soit ajouter la section réassurance/lien terroir prévue par `design/pages-plan.md` §2 (contenu existant uniquement).
3. Accueil, logo : « DEPUIS » et « 2020 » chevauchent le tronc de l'arbre (visible sur desktop-0). Si c'est identique à l'ancienne version E, laisser ; sinon rapprocher du rendu d'origine.

## Points conformes

- Boutique : hiérarchie claire, prix exacts (20/11/69 €), usages corrects, pied complet (adresse, mailto, mentions).
- Accueil : photo Eygalières, logo vectoriel, CTA « Découvrir le domaine », chapters à droite = fidèle à E.
