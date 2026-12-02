# E-v2 — chantier de refonte multipage (02/12/2026)

## Décisions de Julien
- La version E devient un vrai site multipage ; les versions A-D restent figées sur `main`.
- Référence n°1 : estoublon.com (rêve, onboarding, UX). Autres : Castelas, Cornille, Brightland, Graza.
- Méthode du zip `refonte-site-pi-cmux.zip` (inventaire → design → pages → QA) mais **sans OpenRouter** : subagents Pi + lanes cmux avec les comptes existants.
- Photos : actuelles ou placeholders ; on livre au client la liste des photos à fournir.
- Tests d'abord (unitaires + intégration), subagents qui se corrigent, Julien = gate finale. Rien n'est déployé sans son GO.

## Organisation
- Orchestrateur : Kimi K3.1 Pro (cette session) — dispatch, surveillance, arbitrages, merge, jamais de grosse production.
- Lane cmux : **Qwen4-Max · S44** (`qwen-token-plan`, surface 19895a0a-7d0d-424f-839b-e5e2ea9190e0) = exécutant, briefs dans `briefs/` envoyés par cmux send.
- Lane cmux : **DeepSeek V4.1 Flash · S45** (provider deepseek, surface ad3239d3-877c-414c-9c39-ea1944bfdd67) = tâches mécaniques et contrôles scriptés. ⚠️ id API accepté = `deepseek-flash` (le provider refuse `deepseek-v4.1-flash-1017`, erreur 400 du 02/12).
- Correction Julien 02/12 : PAS de GLM ni Grok sur ce chantier (lanes ouvertes par erreur, fermées). « Qwen 5.4 » : absent du catalogue local, à vérifier ; dispo = Qwen4-Max et Qwen 3.8 Flash.
- Subagents Pi (K3.1 Pro) : benchmark (livré), inventaire, design (livré).
- Vérification finale : Sol (OpenAI) ou Opus, puis Julien.

## Branche
- `e-v2` créée depuis `origin/main` le 02/12/2026.
- ⚠️ **Push résolu** : fork créé sur le compte de Julien → `origin` = `TDL-133/domaine-des-sens` (push OK), `upstream` = `Robs-glht/domaine-des-sens` (lecture). Branche `e-v2` poussée sur origin.
- Les `tests/` non commités sont rangés dans un stash `tests E avant e-v2` sur `fix/version-e-audit`.

## État au 02/12/2026 ~18 h 45
- Phases 1-6 faites : benchmark, inventaire, design, assets (DeepSeek), 6 pages (Kimi+Qwen), tests 61/61 + intégration 8/8.
- Revues : croisée Qwen (0 bloquant), Sol (3 défauts → corrigés), fidélité DeepSeek 64 OK.
- UX : scroll molette/tactile/clavier sur l'accueil (bug inertie trackpad corrigé, vérif orchestrateur par rafales).
- Passe LUXE (GO Julien) : pages intérieures faites (Qwen) ; accueil en cours (Kimi) : intro ≤1,2 s skippable (elle durait 6,1 s), boutons signature, header 64 px, retenue.
- Audit Estoublon réel livré (`reports/estoublon-audit.md`).
- Reste : livraison accueil luxe → tests finaux + relecture → verdict → GO Julien pour déploiement.
- Client : `inventory/photos-manquantes.md` (14 visuels + amande provisoire), infos légales, CGV plus tard, confirmer prix/dates/e-mail (contact@ vs l.demontalier@).

## Phases
| Phase | Quoi | Qui | État |
|---|---|---|---|
| 0 | Branche + lanes | Orchestrateur | fait (push à débloquer) |
| 1 | Benchmark 5 sites → `research/benchmark.md` | subagent researcher | ✅ livré, commité, poussé |
| 2 | Inventaire ledomainedessens.fr → `inventory/` + photos à demander | subagent worker | ✅ livré, commité (8 pages ; URLs 25cl/50cl inversées sur le site actuel, vérifié en direct) |
| 3 | Design system depuis E → `design/` | subagent worker | ✅ livré, commité, poussé |
| 3b | Fondation assets/fonts → `reports/qwen-fondation.md` | Qwen S44 | en cours |
| 4 | Specs + tests multipage (adapter `tests/`) | lane tests | à faire |
| 5 | Pages : accueil, boutique+panier, histoire, contact | Qwen S44 + lanes | à faire |
| 6 | QA (tests, axe, navigateur) + revue Sol/Opus | lanes croisées | à faire |
| 7 | Validation Julien, puis déploiement | Julien | à faire |
