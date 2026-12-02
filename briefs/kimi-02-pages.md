# Brief 2 — Kimi S46 : accueil + domaine + cultures + mentions légales

[de S11] Lis d'abord `design/SPEC-E-V2.md` (contrat complet, OBLIGATOIRE), `design/DESIGN.md`, `design/tokens.css`, `design/pages-plan.md`. Périmètre d'écriture STRICT : `public/e/index.html`, `public/e/domaine/index.html`, `public/e/cultures/index.html`, `public/e/mentions-legales/index.html`, `reports/kimi-pages.md`. Ne touche à rien d'autre (ni cart.js, ni boutique, ni vendor/fonts/img : DeepSeek les prépare, utilise les chemins de la SPEC, ils existeront à l'intégration).

1. **Accueil** `public/e/index.html` : conserve les 6 scènes et le configurateur ; applique la section « Accueil » de la SPEC (nav multipage, liens En savoir plus, assets locaux, webp, head complet, ids/classes de test préservés). Branche le tiroir sur `/e/cart.js` (global `DDSCart`, contrat dans la SPEC) en remplaçant la logique panier inline ; checkout = toast non connecté avec mailto (voir SPEC boutique, même comportement).
2. **Domaine** `public/e/domaine/index.html` : flux vertical (pas de scènes fixes), reprend manifeste bergerie, chiffres, chronologie 2017–2024, galerie, liens prolongements (pages-plan §4). Contenu = `inventory/content/accueil.md` + textes de E, rien d'inventé.
3. **Cultures** `public/e/cultures/index.html` : pages-plan §5, ancres #olive #vigne #amande, gravures webp, calendriers de E. Première récolte amande 2025 = « annoncée », ne pas affirmer qu'elle a eu lieu.
4. **Mentions légales** : SPEC dédiée, TODO pour ce qui manque.
5. **Vérifie par script** : un h1/page, alt partout, aucun fonts.googleapis/gstatic/jsdelivr, aucun `/img/*.jpg|png` en src (webp uniquement), liens internes existants (chemins de la SPEC). Écris résultats + TODO dans `reports/kimi-pages.md`.

Contenu lisible sans JS ; reduced-motion respecté ; mobile 320 px. Réponds en 3 lignes max quand les 4 pages + rapport sont écrits.
