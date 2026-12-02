# E-v2 — chantier de refonte multipage (02/12/2026)

## Décisions de Julien
- La version E devient un vrai site multipage ; les versions A-D restent figées sur `main`.
- Référence n°1 : estoublon.com (rêve, onboarding, UX). Autres : Castelas, Cornille, Brightland, Graza.
- Méthode du zip `refonte-site-pi-cmux.zip` (inventaire → design → pages → QA) mais **sans OpenRouter** : subagents Pi + lanes cmux avec les comptes existants.
- Photos : actuelles ou placeholders ; on livre au client la liste des photos à fournir.
- Tests d'abord (unitaires + intégration), subagents qui se corrigent, Julien = gate finale. Rien n'est déployé sans son GO.

## Organisation
- Orchestrateur : Kimi K3.1 Pro (cette session) — dispatch, surveillance, arbitrages, merge, jamais de grosse production.
- Lane cmux : **Qwen4-Max · S44** (`qwen-token-plan`, surface 19895a0a-7d0d-424f-839b-e5e2ea9190e0) = exécutant, briefs par `cmux_message_send`.
- Subagents Pi (K3.1 Pro) : benchmark, inventaire, design, puis lanes pages + tests.
- Vérification finale : Sol (OpenAI) ou Opus, puis Julien.

## Branche
- `e-v2` créée depuis `origin/main` le 02/12/2026.
- ⚠️ **Push bloqué** : le compte git local est `TDL-133`, qui n'a que READ sur `Robs-glht/domaine-des-sens`. Il faut soit ajouter TDL-133 en collaborateur (write), soit authentifier le compte Robs-glht (`gh auth login`). En attendant : commits locaux uniquement.
- Les `tests/` non commités sont rangés dans un stash `tests E avant e-v2` sur `fix/version-e-audit`.

## Phases
| Phase | Quoi | Qui | État |
|---|---|---|---|
| 0 | Branche + lanes | Orchestrateur | fait (push à débloquer) |
| 1 | Benchmark 5 sites → `research/benchmark.md` | subagent researcher | en cours |
| 2 | Inventaire ledomainedessens.fr → `inventory/` + photos à demander | subagent worker | en cours |
| 3 | Design system depuis E → `design/` | subagent worker | en cours |
| 4 | Specs + tests multipage (adapter `tests/`) | lane tests | à faire |
| 5 | Pages : accueil, boutique+panier, histoire, contact | Qwen S44 + lanes | à faire |
| 6 | QA (tests, axe, navigateur) + revue Sol/Opus | lanes croisées | à faire |
| 7 | Validation Julien, puis déploiement | Julien | à faire |
