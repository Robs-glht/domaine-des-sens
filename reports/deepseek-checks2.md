# Rejeu du contrôle mécanique des pages E-v2 — les 6 pages sont là

**Auteur :** DeepSeek V4.1 Flash · S45 (exécutant). **Exécution : 02/12/2026 16:52.** Branche `e-v2`.
Commande : `./scripts/check-pages.sh` (script du brief 3, inchangé).

**Résultat : 6 pages présentes sur 6, 0 contrôle(s) KO, code retour 0.**
Les 54 contrôles passent, tous les OK. Face au passage précédent (`reports/deepseek-checks.md`, même
journée à 16:34 : 1 page présente, 10 KO) → **plus aucun KO**.

```
check-pages — 2026-12-02 16:52:55
racine publique : /Users/lopato/Documents/DAGORSEY/domaine-des-sens/public
pages          : index.html domaine/ cultures/ boutique/ venir/ mentions-legales/

=== /e/index.html
  OK   un seul <h1> (1)
  OK   <title> présent
  OK   meta description présente
  OK   lang="fr" sur <html>
  OK   aucun CDN externe (googleapis / gstatic / jsdelivr)
  OK   alt= sur chaque <img> (16 image(s))
  OK   aucun src/srcset en .jpg/.png (webp attendu)
  OK   refs locales existantes (39 attribut(s) src/href + url() CSS)
  INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
  OK   liens internes /e/{domaine,cultures,boutique,venir,mentions-legales}/ servis

=== /e/domaine/
  OK   un seul <h1> (1)
  OK   <title> présent
  OK   meta description présente
  OK   lang="fr" sur <html>
  OK   aucun CDN externe (googleapis / gstatic / jsdelivr)
  OK   alt= sur chaque <img> (8 image(s))
  OK   aucun src/srcset en .jpg/.png (webp attendu)
  OK   refs locales existantes (28 attribut(s) src/href + url() CSS)
  INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
  OK   liens internes /e/{domaine,cultures,boutique,venir,mentions-legales}/ servis

=== /e/cultures/
  OK   un seul <h1> (1)
  OK   <title> présent
  OK   meta description présente
  OK   lang="fr" sur <html>
  OK   aucun CDN externe (googleapis / gstatic / jsdelivr)
  OK   alt= sur chaque <img> (4 image(s))
  OK   aucun src/srcset en .jpg/.png (webp attendu)
  OK   refs locales existantes (25 attribut(s) src/href + url() CSS)
  INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
  OK   liens internes /e/{domaine,cultures,boutique,venir,mentions-legales}/ servis

=== /e/boutique/
  OK   un seul <h1> (1)
  OK   <title> présent
  OK   meta description présente
  OK   lang="fr" sur <html>
  OK   aucun CDN externe (googleapis / gstatic / jsdelivr)
  OK   alt= sur chaque <img> (7 image(s))
  OK   aucun src/srcset en .jpg/.png (webp attendu)
  OK   refs locales existantes (29 attribut(s) src/href + url() CSS)
  INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
  OK   liens internes /e/{domaine,cultures,boutique,venir,mentions-legales}/ servis

=== /e/venir/
  OK   un seul <h1> (1)
  OK   <title> présent
  OK   meta description présente
  OK   lang="fr" sur <html>
  OK   aucun CDN externe (googleapis / gstatic / jsdelivr)
  OK   alt= sur chaque <img> (2 image(s))
  OK   aucun src/srcset en .jpg/.png (webp attendu)
  OK   refs locales existantes (24 attribut(s) src/href + url() CSS)
  INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
  OK   liens internes /e/{domaine,cultures,boutique,venir,mentions-legales}/ servis

=== /e/mentions-legales/
  OK   un seul <h1> (1)
  OK   <title> présent
  OK   meta description présente
  OK   lang="fr" sur <html>
  OK   aucun CDN externe (googleapis / gstatic / jsdelivr)
  OK   alt= sur chaque <img> (1 image(s))
  OK   aucun src/srcset en .jpg/.png (webp attendu)
  OK   refs locales existantes (19 attribut(s) src/href + url() CSS)
  INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
  OK   liens internes /e/{domaine,cultures,boutique,venir,mentions-legales}/ servis

=== bilan
  pages présentes : 6 / 6
  contrôles KO    : 0
```

`tests passés: 19 — échecs: 0` — suite de fixtures du script (hors dépôt, `/tmp/test-check-pages.sh`) : chaque contrôle sait
encore détecter un défaut, donc ce 0 KO n'est pas un script devenu aveugle.

## 1. Résumé par page (lu dans la sortie ci-dessus, rien saisi à la main)

| Page | `<h1>` | `<img>` avec `alt=` | Refs locales vérifiées | `src` jpg/png | CDN |
|---|---|---|---|---|---|
| `/e/index.html` | 1 | 16 image(s) | 39 attribut(s) src/href + url() CSS | 0 | 0 |
| `/e/domaine/` | 1 | 8 image(s) | 28 attribut(s) src/href + url() CSS | 0 | 0 |
| `/e/cultures/` | 1 | 4 image(s) | 25 attribut(s) src/href + url() CSS | 0 | 0 |
| `/e/boutique/` | 1 | 7 image(s) | 29 attribut(s) src/href + url() CSS | 0 | 0 |
| `/e/venir/` | 1 | 2 image(s) | 24 attribut(s) src/href + url() CSS | 0 | 0 |
| `/e/mentions-legales/` | 1 | 1 image(s) | 19 attribut(s) src/href + url() CSS | 0 | 0 |

Conséquence vérifiée fichier par fichier : les refs locales des 6 pages pointent toutes vers des fichiers
qui existent réellement sous `public/` — donc `/e/vendor/{gsap,ScrollTrigger,lenis}.min.js`,
`/e/fonts/{cormorant-garamond,manrope}-latin.woff2`, `/e/img/*.webp` et `/e/favicon.svg` sont bien cités,
et les 5 liens de nav tombent sur une page existante.

## 2. Ce qui a disparu depuis 16:34

| Contrôle | 02/12 16:34 | 02/12 16:52 |
|---|---|---|
| Pages présentes | 1 / 6 | 6 / 6 |
| `<h1>` unique | KO sur `/e/index.html` | OK sur les 6 pages |
| Meta description | KO sur `/e/index.html` | OK sur les 6 pages |
| CDN externes (googleapis / gstatic / jsdelivr) | KO sur `/e/index.html` | OK sur les 6 pages |
| Images `.jpg` en `src`/`srcset` | KO, 13 refs | OK, plus aucun jpg/png |
| Liens internes sans page | KO, 5 cibles | OK, les 5 cibles existent |
| `alt=` sur chaque `<img>` | OK | OK |
| Refs locales introuvables | 0 | 0 |

## 3. Les deux points que le script ne peut pas trancher

1. Chaque page affiche une ligne `INFO` :

   ```
   INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
   ```

   C'est le tiroir panier commun : l'`<img>` du panier est fabriqué à l'exécution depuis `localStorage`,
   il n'y a donc **aucun fichier à vérifier sur disque**. Ce n'est pas un défaut, et ce n'est pas compté
   en KO. Mais **cet `alt` est vide par construction** (`alt=""`) : mon contrôle ne lit que le HTML
   statique et ne peut pas le voir. Pour l'annoncer correctement aux lecteurs d'écran, c'est dans le rendu
   du panier que ça se joue, pas dans les pages.

2. **« 0 KO » veut dire « les dix contrôles du brief passent », pas « page valide ».** Ne sont pas couverts
   ici : `<!doctype>`, structure `<html>/<head>/<body>`, validité HTML, contrastes AA, focus clavier,
   `prefers-reduced-motion`, rendu 320 px, audit axe, débordement horizontal. Ces points relèvent de
   `tests/e/` (static + integration) et de l'audit axe prévus dans `design/SPEC-E-V2.md`.

## 4. Rejouer

```bash
cd /Users/lopato/Documents/DAGORSEY/domaine-des-sens
./scripts/check-pages.sh; echo "exit=$?"     # 0 = les dix contrôles passent sur les 6 pages
```

Périmètre écrit : ce rapport. Aucune page de `public/` modifiée, aucun commit, aucun déploiement.
