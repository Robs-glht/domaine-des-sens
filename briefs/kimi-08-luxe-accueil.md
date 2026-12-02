# Brief 8 — Kimi S46 : passe LUXE accueil (minimal + ouverture)

[de S11] Lis `design/PASSE-LUXE.md` (GO Julien). Périmètre : `public/e/index.html` + `tests/` + `reports/kimi-luxe.md`. Qwen fait les pages intérieures, n'y touche pas.

1. **Ouverture** : remplace le cinéma actuel (**6,1 s mesurées par l'orchestrateur !**) par : noir → logo DDS en fondu simple (≤1,2 s au total) → la photo s'ouvre. Plus de construction feuille par feuille ni cascade de mots. **Skip immédiat** au moindre geste (wheel, clic, touche, tactile) : le geste saute l'intro ET doit pouvoir naviguer ensuite sans délai injustifié. `?nointro`/reduced-motion inchangés.
2. **Retenue** : supprime curseur personnalisé, tilt prononcé, respirations infinies et parallaxes décoratifs de l'accueil ; un seul effet par vue. Transitions standardisées 200 ms survols / 300 ms panneaux.
3. **Boutons signature** : angles droits (0–2 px), 48–52 px, capitales 12 px/500/.08em, inversion douce au survol, zone tactile ≥44 px (CTA « Défiler/Découvrir », « Ajouter au panier », itinéraire…).
4. **Header** : transparent sur la 1re scène ; dès la 2e scène : barre fine opaque 64 px (noir ou paper selon la scène), transition 300 ms. Mobile 64 px.
5. **Typo/rythme** : H1 56–64 px / 36–40 mobile, corps 16 px interligne 1,5, aucun texte <13 px ; palette minérale 3 teintes, olive en petit accent seulement.
6. **Tests** : ajoute « wheel PENDANT l'intro = intro sautée puis navigation » + rejoue tout (dont trackpad-reel et ton mon test /tmp/dds-trackpad-check.js doit passer dès la rafale 1). Captures avant/après dans /tmp/dds-e-v2/luxe/. Rapport `reports/kimi-luxe.md`, 2 lignes de réponse max.
