# Fondation technique E-v2 — assets auto-hébergés + arborescence multipage

**Auteur :** Qwen4-Max · S44 (exécutant) — brief `briefs/qwen-01-fondation.md` [de S11].
**Date : 02/12/2026.** Branche `e-v2`. **Préparation uniquement** : aucun fichier de page modifié, aucun asset téléchargé dans le repo, aucun commit, aucun déploiement. Seul ce rapport est écrit.
Vérifications faites le 02/12/2026 : registre npm (versions/licences), HEAD jsdelivr et fonts.gstatic.com (URLs réelles + poids), scrape Firecrawl kvm8 de la page de licence GSAP, dépôt `google/fonts` (OFL.txt + METADATA.pb). Les deux woff2 ont été téléchargés dans `/tmp` uniquement pour confirmer les poids.

---

## 1. Assets à auto-héberger

### 1.1 JS → `public/e/vendor/` (emplacement imposé par le brief)

| Fichier cible | Version (vérifiée npm le 02/12/2026) | Source de téléchargement (HEAD 200 vérifié) | Poids | Licence |
|---|---|---|---|---|
| `public/e/vendor/gsap.min.js` | **gsap 3.15.1** | `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js` | 73 357 o | Standard « no charge » GSAP (Webflow) — voir 1.3 |
| `public/e/vendor/ScrollTrigger.min.js` | **3.15.1** (même paquet npm `gsap`, dossier `dist/`) | `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js` | 44 683 o | Même licence que le paquet gsap |
| `public/e/vendor/lenis.min.js` | **lenis 1.3.30** | `https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js` | 22 311 o | **MIT** (champ `license` du registre npm + dépôt [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis)) |
| `public/e/vendor/lenis.css` | 1.3.30 | `https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.css` | 513 o | MIT (même paquet) |
| `public/e/vendor/LICENSE-lenis.txt` | — | Texte MIT du dépôt Lenis (fichier `LICENSE`) | ~1 ko | À joindre pour respecter MIT (notice de copyright + texte de licence dans toute copie) |

- **ScrollTrigger n'est pas un paquet séparé** : il est livré dans `dist/` du paquet npm `gsap` (vérifié : l'URL jsdelivr répond 200 et le champ licence du paquet couvre l'ensemble).
- Total JS ≈ **140 ko** (non gzippé). Le paquet `lenis` expose aussi `lenis.mjs` (39 827 o) si on passe un jour aux modules ES ; pour des pages sans build, `lenis.min.js` (UMD, global `Lenis`) suffit.
- **Écart de version assumé** : `/e/index.html` charge aujourd'hui **GSAP 3.12.5 via CDN**. Il reste **intact** (consigne du brief). Les nouvelles pages utiliseront 3.15.1 auto-hébergé. La migration de `/e/` vers le vendor local ne se fera que sur un brief ultérieur + GO.

### 1.2 Polices → `public/e/fonts/` (latin, woff2)

Fichiers servis par Google Fonts lui-même, récupérés via l'API CSS `css2` avec un UA Chrome le 02/12/2026 (subset `/* latin */`, `font-display: swap`). **Fait vérifié : pour chaque famille, l'API renvoie la même URL woff2 pour toutes les graisses demandées (400/500 et 400/500/600) → un seul fichier variable par famille couvre tous les poids du design system.**

| Fichier cible | Source (HEAD 200 vérifié le 02/12/2026) | Poids | Axe variable (source : `METADATA.pb`, dépôt google/fonts) | Licence |
|---|---|---|---|---|
| `public/e/fonts/cormorant-garamond-latin.woff2` | `https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtKky2F7g.woff2` | 37 776 o | `wght` **300–700** | **SIL OFL 1.1** — `OFL.txt` : « Copyright 2015 the Cormorant Project Authors (github.com/CatharsisFonts/Cormorant) » ; designer Christian Thalmann |
| `public/e/fonts/manrope-latin.woff2` | `https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSvfedN4.woff2` | 24 436 o | `wght` **200–800** | **SIL OFL 1.1** — `OFL.txt` : « Copyright 2018 The Manrope Project Authors (https://github.com/googlefonts/manrope) » ; designer Mikhail Sharanda |
| `public/e/fonts/OFL-cormorant-garamond.txt` | `https://raw.githubusercontent.com/google/fonts/main/ofl/cormorantgaramond/OFL.txt` | — | — | Texte de licence à joindre |
| `public/e/fonts/OFL-manrope.txt` | `https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt` | — | — | Texte de licence à joindre |

- Sources de licence vérifiées : [`ofl/cormorantgaramond/OFL.txt`](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt) et [`ofl/manrope/OFL.txt`](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt) (dépôt officiel google/fonts, consulté le 02/12/2026).
- **Obligations OFL 1.1** : joindre le texte de licence et la notice de copyright aux fichiers redistribués ; ne pas vendre les polices seules ; toute version modifiée doit être renommée si un nom réservé est déclaré. **Vérifié le 02/12/2026 : aucun « Reserved Font Name » n'est déclaré dans l'en-tête des deux OFL.txt** (seul le texte générique de la licence mentionne la notion). Auto-hébergement et usage commercial libres.
- `@font-face` prévues (2 déclarations, une par famille) : `font-weight: 300 700` (Cormorant Garamond) et `200 800` (Manrope), `font-style: normal`, `font-display: swap`, `unicode-range` latin recopié du CSS Google (U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD). Préchargement limité aux graisses critiques (conforme `design/DESIGN.md` §3).
- Total polices ≈ **62 ko**. Repli Georgia/system-ui conservé.
- Alternative de téléchargement (non utilisée) : google-webfonts-helper (`gwfh.mranftl.com`) ; la source directe fonts.gstatic.com est préférée car c'est le fichier exact servi aujourd'hui par Google.

### 1.3 Licence GSAP — vérifiée à la source (ne rien affirmer sans source)

**Source : page officielle « Standard "No Charge" GSAP License », scrapée le 02/12/2026 via Firecrawl kvm8** : [gsap.com/standard-license](https://gsap.com/standard-license/) (rendu final : `gsap.com/community/standard-license/`). Confirmé par le champ `license` du paquet npm `gsap@3.15.1` : « Standard 'no charge' license: https://gsap.com/standard-license ».

Ce que dit la licence (mots de la source) :
- Webflow concède une licence **non exclusive, mondiale, gratuite** (« no charge ») d'utiliser, reproduire, afficher et implémenter les GSAP Products.
- **« Permitted Uses »** = implémentation/usage sur **tout site web, application web ou interface numérique**, par toute personne ou entité (y compris des entreprises concurrentes de Webflow dans d'autres domaines). → **Notre site e-commerce est un usage permis, sans paiement ni attribution obligatoire.**
- **« Prohibited Uses »** = usage dans des outils permettant de construire des animations visuelles sans code qui concurrencent les capacités de Webflow ; reverse engineering à des fins de produit concurrent ; retrait des notices/branding. → Sans objet pour un site vitrine + boutique.
- La propriété intellectuelle reste à Webflow ; résiliation possible en cas de non-respect.
- **Ce n'est pas une licence open source OSI** : c'est une licence propriétaire gratuite. Conséquence pratique : garder les notices dans les fichiers minifiés (ne pas les stripper), ne pas revendre GSAP comme brique d'un builder d'animations. ScrollTrigger est couvert par la même licence (même paquet, « GSAP Products » inclut les plugins).
- Point non affirmé faute de source vérifiée ce jour : l'historique « tous les plugins gratuits depuis la version 3.13 / rachat Webflow » — inutile pour notre décision, la licence actuelle du paquet suffit.

### 1.4 Commandes de téléchargement (prêtes, NON exécutées dans le repo)

```bash
cd /Users/lopato/Documents/DAGORSEY/domaine-des-sens
mkdir -p public/e/vendor public/e/fonts
curl -fsSL -o public/e/vendor/gsap.min.js            https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js
curl -fsSL -o public/e/vendor/ScrollTrigger.min.js   https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js
curl -fsSL -o public/e/vendor/lenis.min.js           https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js
curl -fsSL -o public/e/vendor/lenis.css              https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.css
curl -fsSL -o public/e/fonts/cormorant-garamond-latin.woff2 https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtKky2F7g.woff2
curl -fsSL -o public/e/fonts/manrope-latin.woff2     https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSvfedN4.woff2
curl -fsSL -o public/e/fonts/OFL-cormorant-garamond.txt https://raw.githubusercontent.com/google/fonts/main/ofl/cormorantgaramond/OFL.txt
curl -fsSL -o public/e/fonts/OFL-manrope.txt         https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt
# + LICENSE-lenis.txt depuis le dépôt Lenis (texte MIT)
```
Contrôle après téléchargement (brief suivant) : comparer les octets aux poids du tableau, vérifier le magic `wOF2` des polices, puis commit immédiat (règle 20).

---

## 2. Arborescence `public/` multipage proposée

Contraintes : **`/e/` intact** (aucun de ses fichiers actuels modifié ; seuls `vendor/` et `fonts/` y sont ajoutés, conformément au brief), versions A–D figées, déploiement Cloudflare Workers statique (`wrangler.jsonc`, assets `./public`, domaine `domaine-des-sens.everbase.fr`). Alignée sur `design/pages-plan.md` (livré, commité) ; le tableau fait la correspondance avec les noms du brief.

```text
public/
├── index.html                  # EXISTANT — hub des propositions A–E, noindex.
│                               #   Intact pendant le chantier ; remplacé par l'accueil
│                               #   immersif seulement au déploiement (phase 7, GO Julien).
├── a/  b/  c/  d/              # EXISTANT — figés, intacts
├── e/                          # EXISTANT — immersif GSAP, INTACT (fichiers actuels non modifiés)
│   ├── index.html              #   inchangé (GSAP 3.12.5 CDN + Google Fonts conservés)
│   ├── vendor/                 # NOUVEAU — gsap.min.js, ScrollTrigger.min.js, lenis.min.js,
│   │                           #   lenis.css, LICENSE-lenis.txt (§1.1)
│   └── fonts/                  # NOUVEAU — 2 woff2 latin variables + 2 OFL.txt (§1.2)
├── img/                        # EXISTANT — photos partagées, inchangé
├── logo-anim.js                # EXISTANT — partagé, inchangé
├── motion.js                   # EXISTANT — couche reveal commune, inchangé
├── assets/v2/                  # NOUVEAU — commun aux pages v2 (hors /e/) :
│   ├── site.css                #   compilé depuis design/tokens.css + composants DESIGN.md
│   ├── fonts.css               #   @font-face pointant vers /e/fonts/ ( emplacement du brief)
│   ├── nav.js                  #   en-tête .corners + tiroir panier commun (pas de .pbar en prod)
│   ├── cart.js                 #   panier localStorage partagé boutique/produit
│   └── page-motion.js          #   Lenis + ScrollTrigger + reveals, prefers-reduced-motion respecté
├── accueil/                    # NOUVEAU — accueil immersif v2 (copie de travail de /e/,
│                               #   adaptée multipage). Bascule vers / au déploiement.
├── boutique/                   # NOUVEAU — liste des produits (huile today ; amandes/vin à venir)
│   └── huile-d-olive/          # NOUVEAU — fiche produit + configurateur 50 cl / 25 cl / 2 L
├── domaine/                    # NOUVEAU — histoire + domaine (chronologie 2017→2024)
├── cultures/                   # NOUVEAU — olive, vigne, amande
├── venir/                      # NOUVEAU — adresse, itinéraire, contact (email)
├── mentions-legales/           # NOUVEAU — mentions légales + confidentialité
└── cgv/                        # NOUVEAU — conditions générales de vente
```

Correspondance brief → URL (les URLs suivent `design/pages-plan.md`, déjà livré) :

| Nom du brief | URL proposée | Note |
|---|---|---|
| boutique | `/boutique/` | grille sobre, pas de promo (benchmark §ÉVITER Cornille) |
| produit | `/boutique/huile-d-olive/` | fiche détaillée + configurateur ; le panier reste un tiroir commun |
| histoire | `/domaine/` | pages-plan nomme la page « Histoire et domaine » ; `/histoire/` possible si l'orchestrateur préfère le mot du brief — **à arbitrer** |
| cultures | `/cultures/` | 3 sections ancrables `#olive`, `#vigne`, `#amande` |
| contact | `/venir/` | pages-plan : « Venir et contact » ; idem, arbitrage nommage possible |
| légal | `/mentions-legales/` + `/cgv/` | deux pages distinctes (liens déjà présents dans le pied de `/e/`) |

Règles d'écriture des pages v2 (rappel design system, pour les briefs suivants) :
- Contenu lisible **sans JS** (HTML sémantique complet), Lenis/GSAP en amélioration progressive ; `prefers-reduced-motion` → pas de Lenis, pas d'animations (comme le mode `flat` de `/e/`).
- Pas de `.pbar` en production (réservé aux propositions, `design/DESIGN.md` §1).
- `noindex, nofollow` conservé sur toutes les pages v2 tant que Julien n'a pas donné le GO de mise en ligne.
- Chaque page : `assets/v2/site.css` + `fonts.css`, vendor `/e/vendor/`, images `/img/`.

### Points à arbitrer par l'orchestrateur (avant les briefs pages)

1. **Emplacement des polices** : le brief impose `public/e/fonts/`, mais `design/DESIGN.md` §3 écrit « `/fonts/` ». Proposition : suivre le brief (`/e/fonts/`) et corriger DESIGN.md dans un brief dédié, OU déplacer vers `public/fonts/` (plus logique pour un site multipage). **En l'état, le brief prime.**
2. **Accueil** : construire dans `/accueil/` puis basculer vers `/` au déploiement (le hub A–E serait archivé, ex. `/propositions/`), pour ne rien casser pendant le chantier. Alternative : garder `/e/` comme accueil final et ne pas créer `/accueil/` — mais `/e/` doit rester intact, donc la copie de travail est plus sûre.
3. **Nommage** `/domaine/` vs `/histoire/` et `/venir/` vs `/contact/` : pages-plan vs brief (tableau ci-dessus).
4. **Version GSAP** : 3.15.1 pour les pages v2 vs 3.12.5 dans `/e/` : deux versions cohabitent tant que `/e/` n'est pas migré ; prévoir un test de non-régression si migration un jour.

---

## 3. Risques / limites (ce qui manque)

- Les fichiers ne sont **pas encore dans le repo** (brief = préparation). Poids et URL vérifiés par HEAD et téléchargement `/tmp` le 02/12/2026 ; l'intégrité bit-à-bit sera contrôlée au téléchargement réel.
- Licence GSAP relue ce jour sur la page officielle ; si Webflow la modifie, re-vérifier avant mise en production.
- Le sous-ensemble `latin` couvre le français (accents, œ, €, ™) ; si un contenu utilise des caractères hors latin (ex. grec, cyrillique), il faudra le subset `latin-ext` — non prévu à ce stade.
- Aucun test navigateur exécuté à ce stade (préparation uniquement) ; les tests d'abord s'appliqueront aux briefs pages (phase 4 du PLAN-E-V2).