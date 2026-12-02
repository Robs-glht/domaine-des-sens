# E-v2 — version montrable prête (02/12/2026 ~19 h)

6 pages sous /e/ : accueil immersif, domaine, cultures, boutique (NON connectée), venir, mentions légales.
Passe LUXE appliquée partout : intro 1,05 s skippable (avant 6,1 s), boutons signature, header 64 px, retenue, pied unifié 3 colonnes.
Scroll accueil : molette/trackpad (inertie macOS corrigée), tactile, clavier — vérifié par l'orchestrateur avec rafales réalistes.
Tests : check-pages 6/6 · unit+static 61/61 · intégration 8/8 · sans-JS, mobile 320, reduced-motion OK.
Revues : croisée Qwen, Sol (3 défauts corrigés), fidélité DeepSeek 64 OK, unification + luxe relus à l'œil par l'orchestrateur.
Tout est commité + poussé sur TDL-133/domaine-des-sens, branche e-v2.
Démo locale : python3 -m http.server 4173 -d public → http://127.0.0.1:4173/e/
Avant production : GO Julien pour déploiement ; contenus client (photos/vidéo, légal, prix/dates/e-mail) ; retrait noindex ; redirections ; connexion paiement = phase ultérieure.
