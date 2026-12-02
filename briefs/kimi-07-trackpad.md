# Brief 7 — Kimi S46 : BUG trackpad réel (Julien ne peut toujours pas scroller)

[de S11] Diagnostic orchestrateur dans `public/e/index.html:549-557` :
1. `if (busy || now < wheelLockUntil) { wheelLockUntil = now + 1000; return; }` → chaque événement INERTIEL macOS repousse le verrou d'1 s. Un trackpad émet de l'inertie plusieurs secondes → verrou repoussé à l'infini, plus aucun scroll possible. Mon test Playwright à impulsion unique ne le voyait pas.
2. `Math.abs(e.deltaY) < 6` sans accumulateur → un geste LENT de trackpad (petits deltas) ne déclenche jamais rien.

## Correction exigée (accueil uniquement + tests)

- JAMAIS de réécriture du verrou sur événement reçu pendant le verrou : `if (busy || now < wheelLockUntil) return;` (on ignore, on ne repousse rien).
- Accumulateur : cumuler les `deltaY` verticaux dominants ; déclencher la navigation quand le cumul atteint ±40 (ou un delta seul ≥40) ; remise à zéro au déclenchement et après 250 ms sans événement. Seuil bas cohérent avec un trackpad.
- Verrou = fin réelle de la transition GSAP (`busy`) + marge courte (~150 ms), pas 1 000 ms systématique.
- `e.preventDefault()` conservé pour éviter le défilement natif en mode scènes ; reduced-motion/flat/`?nointro` inchangés ; panier/configurateur/tiroir toujours exclus ; dernière/première scène : pas de piège.
- Intro : le wheel ne doit rien verrouiller AVANT `ready()` (aucun timestamp modifié pendant l'intro).

## Tests OBLIGATOIRES (simulation trackpad réaliste, pas impulsion unique)

Dans integration.cjs, ajoute : 
a) rafale de 30 petits `mouse.wheel(0,5)` espacés de ~10 ms puis traîne décroissante → la scène change UNE fois ;
b) après la transition, une NOUVELLE rafale → la scène change à nouveau (le verrou n'est plus repoussé par l'inertie) ;
c) geste lent (petits deltas cumulés) → déclenche aussi ;
d) le tout SANS `?nointro` au moins une fois (parcours utilisateur réel de Julien : charger /e/, laisser l'intro finir, scroller).
Rejoue toute la suite. Captures inchangées sauf si le hint bouge. Rapport `reports/kimi-trackpad.md`, réponse 2 lignes max.
