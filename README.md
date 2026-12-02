# Le Domaine des Sens · nouveau site

Cinq propositions de refonte pour [ledomainedessens.fr](https://ledomainedessens.fr), domaine agricole à Eygalières (huile d'olive AOP bio, amandes, vin).

En ligne : https://domaine-des-sens.everbase.fr

- `/a/` Photo, `/b/` Étiquette, `/c/` Nuit, `/d/` Fidèle (refonte du site actuel)
- `/e/` Immersion : GSAP + ScrollTrigger + Lenis, frise horizontale épinglée, configurateur de bouteille, panier en tiroir
- `logo-anim.js` + `img/logo-dds.svg` : logo vectorisé, chaque feuille et chaque lettre animée (l'arbre pousse)
- `motion.js` : intro avec le logo, apparitions au scroll, parallaxe

HTML/CSS/JS statique, hébergé sur Cloudflare Workers (`npx wrangler deploy`).
