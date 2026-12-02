# Brief 6 — Kimi S46 : UX scroll de l'accueil (priorité absolue)

[de S11] Retour de Julien : « je ne peux même pas scroller sans cliquer ». Sur `/e/`, la molette ne change pas les scènes : inacceptable. À traiter avec/après le brief 5, avant toute livraison finale. Périmètre : `public/e/index.html`, `tests/`, `reports/kimi-ux-scroll.md`.

## Comportement exigé (référence : estoublon.com, immersion fluide)

1. **Molette / trackpad** : une impulsion de scroll = transition vers la scène suivante (scroll bas) ou précédente (scroll haut), avec l'animation GSAP existante. Debounce anti-double-déclenchement (~1 s, cohérent avec la durée des transitions). Lenis est déjà en vendor : utilise-le si ça fluidifie, sinon wheel natif maîtrisé. Pas de scroll hijacking qui piège : sur la DERNIÈRE scène (Venir), un scroll bas supplémentaire ne doit pas bloquer l'utilisateur (laisser atteindre pied/liens ou rester stable, au choix le plus naturel).
2. **Tactile** : swipe vertical haut/bas = même navigation sur mobile.
3. **Clavier** : flèches ↑/↓, PageUp/PageDown, Home/Fin = navigation scènes (en plus des chapitres cliquables existants).
4. **Indication** : le hint de scroll (« Défiler » / icône) visible dès la première scène, discret, qui disparaît après la première impulsion ; la barre de progression/chapitres reflète toujours la scène courante.
5. **Garde-fous** : `?nointro` et reduced-motion = comportement actuel conservé (mode empilé/document, scroll natif libre, aucune interception). Configurateur et panier : la molette ne doit JAMAIS changer de scène quand l'utilisateur interagit avec un contrôle (formats, quantité, tiroir ouvert, formulaire). Focus dans le tiroir = scroll interne du tiroir uniquement.
6. **Tests** : intégration Playwright — `page.mouse.wheel(0, 400)` sur l'accueil change de scène (vérifier `aria-label` de `.scene.cur`), wheel haut revient, le tiroir ouvert isole le scroll, reduced-motion non intercepté. Captures mises à jour si le hint change le rendu.

Écris `reports/kimi-ux-scroll.md` : comportement implémenté, tests ajoutés + résultats, limites éventuelles. Réponds en 3 lignes max.
