# Contrôle mécanique des pages E-v2 — état à l'instant T

**Auteur :** DeepSeek V4.1 Flash · S45 (exécutant) — brief `briefs/deepseek-03-checks.md` [de S11].
**Exécution : 02/12/2026 16:34.** Branche `e-v2`. Script : `scripts/check-pages.sh`.

**Résultat brut de cette exécution : 1 page(s) présente(s) sur 6, 10 contrôle(s) KO, code retour 10.**
Aucune page n'a été modifiée : le script est en lecture seule (`public/` n'est écrit par personne ici).

```
check-pages — 2026-12-02 16:34:14
racine publique : /Users/lopato/Documents/DAGORSEY/domaine-des-sens/public
pages          : index.html domaine/ cultures/ boutique/ venir/ mentions-legales/

=== /e/index.html
  KO   un seul <h1> (0 trouvé(s))
  OK   <title> présent
  KO   meta name="description" absente ou vide
  OK   lang="fr" sur <html>
  KO   CDN externe présent (cdn.jsdelivr fonts.googleapis fonts.gstatic )
  OK   alt= sur chaque <img> (16 image(s))
  KO   référence(s) jpg/png : /img/249b1258-fb8a-495f-b7dd-62ab31fa986e-2048x1901.jpg /img/9110b5ec-966b-4cea-8888-afd0d970410a-scaled.jpg /img/Amande_NB.jpg /img/Olive_NB.jpg /img/Vigne_NB.jpg /img/bidon-grand-768x768.jpg /img/bouteille-grande-768x768.jpg /img/bouteille-petite-768x768.jpg /img/eygalieres.jpg /img/panneau.jpg /img/scions.jpg /img/trio.jpg /img/vignes.jpg
  OK   refs locales existantes (31 attribut(s) src/href + url() CSS)
  INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${i.img}
  KO   cible(s) interne(s) sans page : /e/domaine/ /e/cultures/ /e/boutique/ /e/venir/ /e/mentions-legales/

=== /e/domaine/
  KO   fichier absent (/Users/lopato/Documents/DAGORSEY/domaine-des-sens/public/e/domaine/) — contrôles de contenu non exécutés

=== /e/cultures/
  KO   fichier absent (/Users/lopato/Documents/DAGORSEY/domaine-des-sens/public/e/cultures/) — contrôles de contenu non exécutés

=== /e/boutique/
  KO   fichier absent (/Users/lopato/Documents/DAGORSEY/domaine-des-sens/public/e/boutique/) — contrôles de contenu non exécutés

=== /e/venir/
  KO   fichier absent (/Users/lopato/Documents/DAGORSEY/domaine-des-sens/public/e/venir/) — contrôles de contenu non exécutés

=== /e/mentions-legales/
  KO   fichier absent (/Users/lopato/Documents/DAGORSEY/domaine-des-sens/public/e/mentions-legales/) — contrôles de contenu non exécutés

=== bilan
  pages présentes : 1 / 6
  pages manquantes : /e/domaine/ /e/cultures/ /e/boutique/ /e/venir/ /e/mentions-legales/
  contrôles KO    : 10
```

`tests passés: 19 — échecs: 0`

## 1. Ce que vérifie le script, et comment

Une ligne OK/KO par contrôle et par page ; code retour = nombre de KO (0 = tout passe).
Neuf contrôles par page, dans l'ordre du brief :

| # | Contrôle | Méthode |
|---|---|---|
| 1 | fichier de la page présent | `public/e/<page>` (`/` → `index.html`) |
| 2 | un seul `<h1>` | comptage de `<h1` sur le HTML replié sur une ligne |
| 3 | `<title>` non vide | `<title>…</title>` avec au moins un caractère |
| 4 | `<meta name="description">` non vide | balise + attribut `content` non vide |
| 5 | `lang="fr"` | sur la balise `<html>` (accepte `fr-FR`) |
| 6 | aucun CDN | recherche de `fonts.googleapis`, `fonts.gstatic`, `cdn.jsdelivr` |
| 7 | `alt=` sur chaque `<img>` | chaque balise `<img …>` doit contenir `alt=` (même vide) |
| 8 | pas d'image `.jpg/.jpeg/.png` en `src`/`srcset` | webp attendu |
| 9 | refs locales existantes | chaque `src`/`href` et `url()` CSS local (`/e/…`, `/…`, relatif) résolu sur disque ; un dossier exige son `index.html` |
| 10 | les 5 liens internes ont leur page | `/e/domaine/`, `/e/cultures/`, `/e/boutique/`, `/e/venir/`, `/e/mentions-legales/` |

Précisions qui évitent les faux verdicts :

- Le HTML est **replié sur une ligne** avant analyse, donc une balise `<img>` écrite sur trois lignes est bien vue.
- Les refs **construites par JS** (`${i.img}` dans le tiroir panier) ne sont **pas** des KO : elles sortent en ligne `INFO`, non vérifiables sur disque.
- `?query` et `#ancre` sont retirés avant résolution ; `mailto:`, `tel:`, `http(s):`, `//`, `data:` et `javascript:` sont ignorés (ce ne sont pas des fichiers locaux).
- Les 5 cibles de nav sont contrôlées **une seule fois** (contrôle 10), pour ne pas signaler deux fois le même manque.

Usage : `./scripts/check-pages.sh` (les 6 pages) ou `./scripts/check-pages.sh boutique/ venir/` (une page précise).
`PUBLIC_ROOT=/un/autre/public ./scripts/check-pages.sh` permet de tester le script sans toucher au dépôt.

Le script **n'a pas été livré sans test** : 19 cas de fixtures hors dépôt (`/tmp/test-check-pages.sh`, non commité) — un défaut par contrôle doit être détecté, une page saine doit passer, et le code retour doit suivre. **19/19 passent** : h1 en double, `<title>` retiré, description vide, `lang="en"`, CDN Google, `<img>` sans `alt` (dont une balise sur 3 lignes), `src` en `.jpg`, fichier vendor absent, `woff2` absent d'un `url()`, page de nav supprimée, page elle-même absente, `?query#ancre`, ref relative, et gabarit JS compté en INFO.

## 2. Les manques à cet instant (02/12/2026 16:34)

### État par page

| Page | État | Contrôles KO |
|---|---|---|
| `/e/index.html` | présente, en cours de reprise | 5 |
| `/e/domaine/` | **fichier absent** | 1 |
| `/e/cultures/` | **fichier absent** | 1 |
| `/e/boutique/` | **fichier absent** | 1 |
| `/e/venir/` | **fichier absent** | 1 |
| `/e/mentions-legales/` | **fichier absent** | 1 |

Pages manquantes : **/e/domaine/ /e/cultures/ /e/boutique/ /e/venir/ /e/mentions-legales/**

### Défauts relevés sur `/e/index.html` (la seule page présente)

1. **Aucun `<h1>`** — la page a 6 `<h2>` et 6 `<h3>` mais aucun titre de niveau 1. Le SPEC E-v2 en impose un seul par page.
2. **Pas de `<meta name="description">`** — balise absente du `<head>`.
3. **CDN externes encore en place** (le SPEC demande `/e/vendor/` et `/e/fonts/`, livrés le 02/12) :
   - ligne 10 : `https://fonts.googleapis.com/css2?family=Cormorant+Garamond…`
   - lignes 8-9 : préconnexions `fonts.googleapis.com` / `fonts.gstatic.com`
   - ligne 361 : `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js`
4. **13 images encore en `.jpg`** sous `/img/` : `249b1258…-2048x1901.jpg`, `9110b5ec…-scaled.jpg`, `Amande_NB.jpg`, `Olive_NB.jpg`, `Vigne_NB.jpg`, `bidon-grand-768x768.jpg`, `bouteille-grande-768x768.jpg`, `bouteille-petite-768x768.jpg`, `eygalieres.jpg`, `panneau.jpg`, `scions.jpg`, `trio.jpg`, `vignes.jpg` → les équivalents `.webp` existent dans `public/e/img/`.
5. **Les 5 liens de nav pointent vers des pages qui n'existent pas encore.**

### Ce qui passe déjà sur `/e/index.html`

- `<title>` présent, `lang="fr"` présent.
- `alt=` présent sur les 16 `<img>` de la page.
- Les 31 autres refs locales (`src`/`href`/`url()`) pointent vers des fichiers qui existent réellement sous `public/` — donc `/e/favicon.svg` et le vendor sont bien servis là où ils sont cités.

## 3. Lecture honnête de ces chiffres

- **Ces KO ne sont pas un verdict sur le travail des autres lanes** : à 02/12/2026 16:34, 5 pages sur 6 ne sont pas encore écrites (Kimi S46, Qwen S44 sont en cours). Les KO « fichier absent » sont attendus et disparaîtront à la livraison.
- Les 5 KO de `/e/index.html` sont, eux, de vrais écarts au SPEC **sur la version actuelle du fichier** : ils seront à rejouer quand Kimi aura livré sa reprise.
- Rien n'a été corrigé ici : le brief interdit de modifier `public/`. Ce rapport ne fait que constater.
- **Ce qui pourrait donner un faux OK** et n'est pas couvert par le brief : la validité HTML (`<!doctype>`), les contrastes AA, le clavier, `prefers-reduced-motion`, le 320 px, l'absence de `<html>`/`<head>`/`<body>`. Ces points relèvent de `tests/e/` et de l'audit axe, pas de ce script.

## 4. Pour rejouer

```bash
cd /Users/lopato/Documents/DAGORSEY/domaine-des-sens
./scripts/check-pages.sh            # toutes les pages, code retour = nb de KO
./scripts/check-pages.sh boutique/  # une page
echo $?                            # 0 = tout est vert
```

Périmètre écrit par ce brief : `scripts/check-pages.sh` et ce rapport. Aucun commit, aucun déploiement.
