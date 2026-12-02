# PASSE LUXE — direction minimale inspirée de l'audit Estoublon (02/12/2026, GO Julien)

Objectif de Julien : « beaucoup plus minimal, notamment l'ouverture avec l'animation ; encore plus luxe ».
Principe de l'audit : **le luxe = images + serif + vide + retenue**, pas d'effets. Contenu inchangé, pure direction artistique. Tests et reduced-motion toujours verts.

## 1. Ouverture de l'accueil (Kimi)

- Fin du long cinéma : **noir → logo DDS en fondu simple (≤1,2 s) → la photo s'ouvre**. Plus de construction feuille par feuille ni cascade de mots à l'arrivée.
- **Skip immédiat** au moindre geste : clic, molette, touche, tactile (l'intro ne doit jamais retenir).
- Hero : un seul fondu/montée sobre du titre et du CTA. Le logo animé complet reste disponible dans `logo-anim.js` mais ne bloque plus l'entrée.
- `?nointro` et reduced-motion : comportement actuel conservé.

## 2. Retenue générale (toutes pages)

- Supprimer les gadgets : curseur personnalisé, tilt prononcé des bouteilles, parallaxes décoratifs non essentiels, respirations infinies. Un seul effet par vue, jamais deux simultanés.
- **Palette** : 3 teintes minérales (noir #0c0b09, bone #efe9dd, paper #f4efe6) ; l'olive n'apparaît qu'en petit accent (lien, filet, détail), jamais en grand fond.
- **Transitions standardisées** : 200 ms survols, 300 ms panneaux/header/tiroir. Rien d'autre.

## 3. Boutons signature (toutes pages)

Angles droits (rayon 0–2 px), hauteur 48–52 px, libellé en capitales 12 px / 500 / letter-spacing .08em, padding 18×32 px ; inversion douce noir↔taupe/paper au survol (200–300 ms) ; zone tactile ≥44 px ; `:focus-visible` net.

## 4. Header (accueil + intérieures)

Transparent au sommet ; après ~100 px de scroll (ou dès la 2e scène sur l'accueil) : **barre fine opaque 64 px**, fond paper ou noir selon la page, transition 300 ms. Mobile : 64 px, jamais de double rangée.

## 5. Typographie et rythme

H1 56–64 px desktop / 36–40 mobile ; H2 42–48 / 30–34 ; corps 16 px interligne 1,5 ; mesure ≤64 ch ; aucun texte <13 px. Sections 96–128 px desktop / 64–72 mobile : **plus de vide, une idée par section**.

## 6. Pied (pages intérieures)

Sobre mais complet : marque + adresse + contact@ ; 3 colonnes « Découvrir » (Domaine, Cultures, Venir), « Boutique » (Boutique, Panier), « Informations » (Mentions légales, e-mail) ; filets fins ; © 2026. Pas de newsletter (aucun backend).

## Validation

`check-pages.sh` + 61 tests + intégration 7/7 après chaque passe ; captures avant/après des 6 pages dans `/tmp/dds-e-v2/luxe/` ; relecture orchestrateur à l'œil ; verdict Sol/Qwen.
