# Passe luxe — 5 pages intérieures (Qwen S44)
**02/12/2026**, `design/PASSE-LUXE.md` §2,3,5,6 + §4 header. DA pure, contenu inchangé. `index.html` et `img/` non touchés. Couche `<style>` « PASSE LUXE » en fin de head + ajustements markup/JS ciblés.
## Appliqué
- **§2 Retenue** : tilt bouteille + reflet supprimés (boutique), cascade de lettres du mot géant supprimée (venir), Lenis retiré (boutique/venir) ; reveals unifiés en fondu/montée 300 ms via ScrollTrigger (domaine/cultures compris) ; transitions standardisées 200 ms survols / 300 ms panneaux-header-tiroir (tokens surchargés) ; olive #55592b en petit accent (filets `.u-line`) uniquement.
- **§3 Boutons signature** : `.add`, `.checkout`, `.btn-line`, submit = 50 px, rayon 2 px, capitales 12 px/500/ls .08em, padding 32 px, inversion noir↔paper 200 ms ; zones tactiles ≥44 px (qty 44×48, lignes panier 44×44, liens nav/pied paddings) ; `:focus-visible` conservé.
- **§4 Header** : transparent au sommet (voile dégradé sombre discret sur domaine/venir/cultures pour lisibilité sur photo), barre opaque 64 px après 100 px de scroll (paper clair / noir cultures), transition 300 ms ; mobile 64 px **une seule rangée** : sigle DDS + 4 liens complets + compteur (nom complet et libellé Panier conservés dans le DOM, `aria-label` panier suit le compteur).
- **§5 Typo/rythme** : H1 56–64 desktop / 38 mobile, H2 42–48 / 30–32, corps 16/1,5, mesures ≤64ch, aucun texte <13 px ; sections 96–128 desktop / 64–72 mobile (trous venir résorbés).
- **§6 Pied** : 3 colonnes « Découvrir / Boutique / Informations » (Panier = bouton tiroir), marque+adresse+contact@ en tête, filets fins, © 2026 ; identique sur les 5 pages, couleurs selon thème.
## Vérifications (rejouées après passe)
- `check-pages.sh` : 6/6 pages, **0 KO**. `node --test cart.test.cjs static.test.cjs` : **61/61**. Intégration : **8/8 sections**.
- Captures avant/après : `/tmp/dds-e-v2/luxe/avant/` et `apres/` (33 png chacun, 6 pages + mobile + panier + reduced). Relues à l'œil : boutique, venir 320, cultures.
- Deux régressions axe rencontrées puis corrigées : `label-content-name-mismatch` (aria-label panier sans le compteur) et contraste bone/paper du header transparent lu sur le fond body (voile dégradé au sommet).
## Notes
- Premier run « avant » : seul `trackpad-reel` (accueil, Kimi) échouait ; vert au run final sans que je touche l'accueil.
- Hors périmètre inchangé : ouverture accueil (Kimi), gravures webp (DeepSeek), adresse email à valider client.