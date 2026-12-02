# Fidélité du contenu — les 6 pages E-v2 face aux sources

**Auteur :** DeepSeek V4.1 Flash · S45 (exécutant) — brief `briefs/deepseek-04-fidelite.md` [de S11].
**Exécution : 02/12/2026 16:57.** Branche `e-v2`. Périmètre écrit : ce rapport. Lecture seule partout ailleurs.

**Bilan : 64 OK, 0 KO, 0 à vérifier, 0 nombre(s) à justifier, 6 TODO.**

## 0. Ce qui a été comparé, et sur quelles versions

Sources lues par le script : `inventory/content/*.md` (les 8 pages du site actuel), `inventory/*.md`
(`ANOMALIES.md`, `navigation.md`, `photos-manquantes.md`), `inventory/pages.csv`, `design/*.md`,
`design/tokens.css`, et l'**ancienne page E** : `git show 5167d33:public/e/index.html`.
⚠️ Le brief suggérait `HEAD~3:public/e/index.html` : ce n'est plus l'ancienne version, `HEAD~3`
(`1580713`) est déjà le commit des 6 pages multipage. La bonne référence est `5167d33`, dernier commit
qui touche l'ancienne page ; c'est elle que j'ai utilisée.

Pages auditées, empreintes à l'instant T (pour savoir de quelle version je parle) :

| URL | Fichier | Octets | sha256 | mtime |
|---|---|---|---|---|
| /e/ | public/e/index.html | 56011 | 2017f199919b | 02/12 16:54 |
| /e/domaine/ | public/e/domaine/index.html | 25887 | 6228aa87f677 | 02/12 16:47 |
| /e/cultures/ | public/e/cultures/index.html | 22865 | 8ea9224f2f4d | 02/12 16:48 |
| /e/boutique/ | public/e/boutique/index.html | 33659 | b9fe05af5b9b | 02/12 16:43 |
| /e/venir/ | public/e/venir/index.html | 27866 | 41b4ebeaa35b | 02/12 16:43 |
| /e/mentions-legales/ | public/e/mentions-legales/index.html | 21067 | c790da60c5ec | 02/12 16:49 |

⚠️ `public/e/index.html` était **modifié dans l'arbre de travail** au moment du contrôle (reprise en
cours par une autre lane) : ce rapport décrit la version ci-dessus, pas la version commitée.

## 1. Prix et formats (50 cl = 20 €, 25 cl = 11 €, 2 L = 69 €)

| Contrôle | Page | Verdict | Extrait |
|---|---|---|---|
| 1. Prix et formats | /e/ | OK | 50 cl = 20 € (data-name/data-price) |
| 1. Prix et formats | /e/ | OK | 25 cl = 11 € (data-name/data-price) |
| 1. Prix et formats | /e/ | OK | 2 L = 69 € (data-name/data-price) |
| 1. Prix et formats | /e/ | OK | 50 cl = 20 € (bouton format) |
| 1. Prix et formats | /e/ | OK | 25 cl = 11 € (bouton format) |
| 1. Prix et formats | /e/ | OK | 2 L = 69 € (bouton format) |
| 1. Prix et formats | /e/boutique/ | OK | 50 cl = 20 € (data-name/data-price) |
| 1. Prix et formats | /e/boutique/ | OK | 25 cl = 11 € (data-name/data-price) |
| 1. Prix et formats | /e/boutique/ | OK | 2 L = 69 € (data-name/data-price) |
| 1. Prix et formats | /e/boutique/ | OK | 50 cl = 20 € (bouton format) |
| 1. Prix et formats | /e/boutique/ | OK | 25 cl = 11 € (bouton format) |
| 1. Prix et formats | /e/boutique/ | OK | 2 L = 69 € (bouton format) |
| 1. Prix et formats | /e/boutique/ | OK | 50 cl = 20 € (carte boutique) |
| 1. Prix et formats | /e/boutique/ | OK | 25 cl = 11 € (carte boutique) |
| 1. Prix et formats | /e/boutique/ | OK | 2 L = 69 € (carte boutique) |
| 1. Prix et formats | /e/ | OK | prix affiché par défaut #pr = 20 € (format coché par défaut : 50 cl = 20 €) |
| 1. Prix et formats | /e/boutique/ | OK | prix affiché par défaut #pr = 20 € (format coché par défaut : 50 cl = 20 €) |
| 1. Prix et formats | /e/ | OK | total panier initial 0 € (état vide, pas un prix produit) |
| 1. Prix et formats | /e/domaine/ | OK | total panier initial 0 € (état vide, pas un prix produit) |
| 1. Prix et formats | /e/cultures/ | OK | total panier initial 0 € (état vide, pas un prix produit) |
| 1. Prix et formats | /e/boutique/ | OK | total panier initial 0 € (état vide, pas un prix produit) |
| 1. Prix et formats | /e/venir/ | OK | total panier initial 0 € (état vide, pas un prix produit) |
| 1. Prix et formats | /e/mentions-legales/ | OK | total panier initial 0 € (état vide, pas un prix produit) |

## 2. Coordonnées

| Contrôle | Page | Verdict | Extrait |
|---|---|---|---|
| 2. Coordonnées | /e/ | OK | 433 chemin de Tourredon — 2 occurrence(s) |
| 2. Coordonnées | /e/ | OK | 13810 Eygalières — 2 occurrence(s) |
| 2. Coordonnées | /e/ | OK | contact@ledomainedessens.fr — 3 occurrence(s) |
| 2. Coordonnées | /e/ | OK | lien mailto:contact@ledomainedessens.fr — 3 |
| 2. Coordonnées | /e/domaine/ | OK | 433 chemin de Tourredon — 1 occurrence(s) |
| 2. Coordonnées | /e/domaine/ | OK | 13810 Eygalières — 1 occurrence(s) |
| 2. Coordonnées | /e/domaine/ | OK | contact@ledomainedessens.fr — 2 occurrence(s) |
| 2. Coordonnées | /e/domaine/ | OK | lien mailto:contact@ledomainedessens.fr — 2 |
| 2. Coordonnées | /e/cultures/ | OK | 433 chemin de Tourredon — 1 occurrence(s) |
| 2. Coordonnées | /e/cultures/ | OK | 13810 Eygalières — 1 occurrence(s) |
| 2. Coordonnées | /e/cultures/ | OK | contact@ledomainedessens.fr — 2 occurrence(s) |
| 2. Coordonnées | /e/cultures/ | OK | lien mailto:contact@ledomainedessens.fr — 2 |
| 2. Coordonnées | /e/boutique/ | OK | 433 chemin de Tourredon — 1 occurrence(s) |
| 2. Coordonnées | /e/boutique/ | OK | 13810 Eygalières — 1 occurrence(s) |
| 2. Coordonnées | /e/boutique/ | OK | contact@ledomainedessens.fr — 5 occurrence(s) |
| 2. Coordonnées | /e/boutique/ | OK | lien mailto:contact@ledomainedessens.fr — 5 |
| 2. Coordonnées | /e/venir/ | OK | 433 chemin de Tourredon — 2 occurrence(s) |
| 2. Coordonnées | /e/venir/ | OK | 13810 Eygalières — 2 occurrence(s) |
| 2. Coordonnées | /e/venir/ | OK | contact@ledomainedessens.fr — 5 occurrence(s) |
| 2. Coordonnées | /e/venir/ | OK | lien mailto:contact@ledomainedessens.fr — 5 |
| 2. Coordonnées | /e/mentions-legales/ | OK | 433 chemin de Tourredon — 2 occurrence(s) |
| 2. Coordonnées | /e/mentions-legales/ | OK | 13810 Eygalières — 2 occurrence(s) |
| 2. Coordonnées | /e/mentions-legales/ | OK | contact@ledomainedessens.fr — 3 occurrence(s) |
| 2. Coordonnées | /e/mentions-legales/ | OK | lien mailto:contact@ledomainedessens.fr — 3 |

## 3. Dates clés de l'histoire et des cultures

| Contrôle | Page | Verdict | Extrait |
|---|---|---|---|
| 3. Dates de l'histoire | /e/domaine/ | OK | 2017 présente — années trouvées : 2017, 2020, 2021, 2022, 2023, 2024 |
| 3. Dates de l'histoire | /e/domaine/ | OK | 2020 présente — années trouvées : 2017, 2020, 2021, 2022, 2023, 2024 |
| 3. Dates de l'histoire | /e/domaine/ | OK | 2021 présente — années trouvées : 2017, 2020, 2021, 2022, 2023, 2024 |
| 3. Dates de l'histoire | /e/domaine/ | OK | 2022 présente — années trouvées : 2017, 2020, 2021, 2022, 2023, 2024 |
| 3. Dates de l'histoire | /e/domaine/ | OK | 2023 présente — années trouvées : 2017, 2020, 2021, 2022, 2023, 2024 |
| 3. Dates de l'histoire | /e/domaine/ | OK | 2024 présente — années trouvées : 2017, 2020, 2021, 2022, 2023, 2024 |
| 3. Dates de l'histoire | /e/cultures/ | OK | olive : mise en bouteille : « novembre 2023 » |
| 3. Dates de l'histoire | /e/cultures/ | OK | vigne : première récolte : « 2024 » |
| 3. Dates de l'histoire | /e/cultures/ | OK | amande : plantation : « 1 500 amandiers » |
| 3. Dates de l'histoire | /e/ | OK | 2025 annoncée/prévue — « …amande 1 500 amandiers plantés depuis 2022, pour une première récolte d'amandes. Première récolte annoncée en 2025 01 03 04 L'huile Huile d'olive du domaine AOP bio, récoltée |
| 3. Dates de l'histoire | /e/cultures/ | OK | 2025 annoncée/prévue — « …amande 1 500 amandiers plantés depuis 2022, pour une première récolte d'amandes. Première récolte annoncée en 2025 Découvrir l'huile d'olive du domaine Le Domaine des Sens 43 |

## 4. Contenu inventé — mots-clés à risque

| Contrôle | Page | Verdict | Extrait |
|---|---|---|---|
| 4. Contenu inventé | /e/ | OK | certifications — 6 occurrence(s), traçables dans inventory/, design/ ou l'ancienne page E |
| 4. Contenu inventé | /e/ | OK | origine géographique nouvelle — 2 occurrence(s), traçables dans inventory/, design/ ou l'ancienne page E |
| 4. Contenu inventé | /e/domaine/ | OK | certifications — 2 occurrence(s), traçables dans inventory/, design/ ou l'ancienne page E |
| 4. Contenu inventé | /e/cultures/ | OK | certifications — 2 occurrence(s), traçables dans inventory/, design/ ou l'ancienne page E |
| 4. Contenu inventé | /e/boutique/ | OK | certifications — 2 occurrence(s), traçables dans inventory/, design/ ou l'ancienne page E |
| 4. Contenu inventé | /e/venir/ | OK | origine géographique nouvelle — 4 occurrence(s), traçables dans inventory/, design/ ou l'ancienne page E |

### 4 bis. Nombres absents des sources

Aucun nombre absent des sources.

## 5. TODO restants

| Page | Ligne | Commentaire |
|---|---|---|
| /e/venir/ | 391 | TODO: horaires de visite et disponibilités à fournir par le client — ne rien inventer (SPEC). |
| /e/mentions-legales/ | 128 | TODO: à fournir par le client — forme juridique, capital social, SIRET, RCS et numéro de TVA intracommunautaire. |
| /e/mentions-legales/ | 129 | TODO: à fournir par le client. |
| /e/mentions-legales/ | 130 | TODO: à fournir par le client — nom, adresse et coordonnées de l'hébergeur. |
| /e/mentions-legales/ | 131 | TODO: à fournir par le client. |
| /e/mentions-legales/ | 132 | TODO: à fournir par le client — politique de confidentialité, traitement des données et cookies. |

## 6. Ce que le script voit mais ne peut pas trancher (lecture humaine)

1. **« 1 500 amandiers » — exact en cumulé, approximatif en datation.** Les sources disent
   « Plantation de 1100 amandiers » (mars 2022) puis « Plantation de 400 amandiers supplémentaires »
   (mars 2024) — `inventory/content/accueil.md`. `1 100 + 400 = 1 500` ✔️. Mais `/e/cultures/` écrit
   « **1 500 amandiers plantés depuis 2022** » : en 2022 il n'y en a eu que 1 100. La tournure
   « depuis 2022 » sauve le cumul ; « 1 500 plantés **en** 2022 » serait faux. À surveiller si le client
   relit, c'est la seule formulation qui passe aujourd'hui.
2. **L'inventaire se contredit sur les dates de récolte.** `inventory/content/accueil.md` contient deux
   blocs successifs qui donnent des années différentes pour les mêmes cultures :
   « Août 2024 — La vigne — 1ère récolte » **et** « Août 2025 — La vigne — 1ère récolte » ;
   « Septembre 2024 — L'amande — 1ère récolte » **et** « Septembre 2025 — L'amande — 1ère récolte ».
   Les pages ont tranché : vigne **2024**, amande **annoncée 2025** — conforme au brief, mais **ce choix
   ne vient pas d'une source claire**. À faire confirmer par Julien avant mise en ligne.
3. **Sur l'amande, l'ancienne page affirmait plus que la nouvelle.** `5167d33:public/e/index.html`
   écrivait « Première récolte **en** 2025 » (affirmé) ; `/e/cultures/` écrit « Première récolte
   **annoncée** en 2025 » — donc plus prudent, ce que demande le brief. `design/pages-plan.md` ajoutait
   « à actualiser avant publication » : c'est toujours vrai aujourd'hui.
4. **Les prix sont ceux du site actuel, pas une validation client.** `inventory/ANOMALIES.md` §1 :
   « Prix à faire confirmer par le client avant mise en production de la nouvelle boutique ».
   Le contrôle garantit « identique à la source », pas « vrai ».

## 7. Ce que ce contrôle ne peut pas dire

- Il compare des **chaînes et des nombres**, pas le sens : une phrase fausse avec les bons mots passerait.
- Les sources `inventory/` sont elles-mêmes une extraction automatique du site actuel : si l'inventaire
  s'est trompé, ce contrôle le répète fidèlement. Voir `inventory/ANOMALIES.md` (URLs 25 cl/50 cl inversées).
- Il ne vérifie pas la **cohérence interne** des pages entre elles (doublons de titres, promesses
  contradictoires), ni l'orthographe, ni les mentions légales manquantes.
- Les prix proviennent du site actuel et **restent à confirmer par le client** avant toute mise en ligne
  (`ANOMALIES.md` §1) : « OK » ici veut dire « identique à la source », pas « validé par Julien ».
