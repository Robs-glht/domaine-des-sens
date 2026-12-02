# Rejeu du contrôle mécanique des pages E-v2 — les 6 pages sont là

**Auteur :** DeepSeek V4.1 Flash · S45 (exécutant). **Exécution : 02/12/2026 16:52.** Branche `e-v2`.
Commande : `./scripts/check-pages.sh` (script du brief 3, inchangé).

**Résultat : 6 / 6, 0 KO, code retour 0.** Les 54 contrôles passent.
Comparaison avec `reports/deepseek-checks.md` (16:34) : 1 page sur 6 présente, 10 KO → **6 pages sur 6, 0 KO**.

```
check-pages — 2026-12-02 16:52:35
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

`tests passés: 19 — échecs: 0` — c'est la suite de fixtures du script (hors dépôt, `/tmp/test-check-pages.sh`) : chaque contrôle sait encore détecter un défaut, le 0 KO ci-dessus n'est pas un script devenu aveugle.

## 1. Résumé par page (lu dans la sortie ci-dessus)

| Page | `<h1>` | `<img>` avec `alt` | Refs locales vérifiées | `src` jpg/png | CDN |
|---|---|---|---|---|---|
| `/e/index.html` | 1 | s) | ) CSS | 0 | 0 |
| `/e/domaine/` | 1 | s) | ) CSS | 0 | 0 |
| `/e/cultures/` | 1 | s) | ) CSS | 0 | 0 |
| `/e/boutique/` | 1 | s) | ) CSS | 0 | 0 |
| `/e/venir/` | 1 | s) | ) CSS | 0 | 0 |
| `/e/mentions-legales/` | 1 | s) | ) CSS | 0 | 0 |


Toutes les refs locales pointent donc vers des fichiers qui existent réellement sous `public/` :
c'est ce qui prouve que `/e/vendor/{gsap,ScrollTrigger,lenis}.min.js`, `/e/fonts/{cormorant-garamond,manrope}-latin.woff2`,
`/e/img/*.webp` et `/e/favicon.svg` sont bien cités et servis — vérifié fichier par fichier, pas à l'œil.

## 2. Ce qui a disparu depuis le premier passage

| Contrôle | 16:34 | 02/12/2026 16:52 |
|---|---|---|
| Pages présentes | 1 / 6 | 6 / 6 |
| `<h1>` unique | KO sur `/e/index.html` | OK partout |
| Meta description | KO sur `/e/index.html` | OK partout |
| CDN externes (googleapis / gstatic / jsdelivr) | KO sur `/e/index.html` | OK partout |
| Images `.jpg` en `src` | KO, 13 refs | OK partout (webp) |
| Liens internes sans page | KO, 5 cibles | OK partout |
| Refs locales introuvables | 0 | 0 |
| `alt=` sur chaque `<img>` | OK | OK |

## 3. Le seul point non tranchable par script

Chaque page affiche une ligne `INFO` :

```
INFO 1 ref(s) construite(s) par JS, non vérifiable(s) sur disque : ${esc(i.img)}
```

C'est le tiroir panier commun : l'`<img>` du panier est fabriqué à l'exécution à partir des données
localStorage, donc il n'y a **pas de fichier à vérifier sur disque**. Ce n'est pas un défaut et ce n'est
pas compté en KO. En revanche **son `alt` est vide par construction** : pour un produit ajouté au panier,
l'image arrive avec `alt=""`. Mon contrôle ne peut pas le voir (il ne lit que le HTML statique). Si l'on
veut l'annoncer correctement aux lecteurs d'écran, c'est dans `cart.js` / le rendu du tiroir que ça se
joue, pas dans les pages.

## 4. Ce que ce 0 KO ne dit pas

Le brief 3 ne demande que dix contrôles mécaniques. **0 KO signifie « les dix passent », pas « page valide »** :
ne sont pas couverts ici — `<!doctype>`, structure `<html>/<head>/<body>`, validité HTML, contrastes AA,
focus clavier, `prefers-reduced-motion`, rendu 320 px, audit axe, absence de débordement horizontal.
Ces points relèvent de `tests/e/` (static + integration) et de l'audit axe prévus par `design/SPEC-E-V2.md` §Tests.

## 5. Rejouer

```bash
cd /Users/lopato/Documents/DAGORSEY/domaine-des-sens
./scripts/check-pages.sh; echo "exit=$?"     # 0 = tous les contrôles passent
```

Périmètre écrit : ce rapport. Aucune page modifiée, aucun commit, aucun déploiement.
