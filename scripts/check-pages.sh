#!/usr/bin/env bash
# Contrôle mécanique des pages E-v2 (brief 3, DeepSeek S45).
#
#   ./scripts/check-pages.sh [page…]      # pages : index.html domaine/ cultures/ boutique/ venir/ mentions-legales/
#   PUBLIC_ROOT=/autre/racine ./scripts/check-pages.sh
#
# Une ligne OK/KO par contrôle et par page, code retour = nombre de KO (0 = tout passe).
# Lecture seule : ce script ne modifie aucun fichier de public/.
# Dépendances : bash, grep, sed, awk, tr, sort, wc — rien d'autre.

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PUBLIC="${PUBLIC_ROOT:-$ROOT/public}"
BASE="/e"                                  # préfixe d'URL servi depuis public/e/
PAGES_DEFAULT=(index.html domaine/ cultures/ boutique/ venir/ mentions-legales/)
NAV_TARGETS=("$BASE/domaine/" "$BASE/cultures/" "$BASE/boutique/" "$BASE/venir/" "$BASE/mentions-legales/")

KO=0
TMPDIR_CHK="$(mktemp -d "${TMPDIR:-/tmp}/check-pages.XXXXXX")"
trap 'rm -rf "$TMPDIR_CHK"' EXIT

ok() { printf '  OK   %s\n' "$1"; }
ko() { printf '  KO   %s\n' "$1"; KO=$((KO + 1)); }

# --- utilitaires -----------------------------------------------------------
# Le HTML est replié sur une seule ligne pour attraper les balises écrites sur
# plusieurs lignes. Toutes les recherches se font ensuite sur ce fichier.
fold_page() { tr '\n\r\t' '   ' < "$1" > "$2"; }

count_of() { printf '%s' "$2" | grep -o -i -E "$1" 2>/dev/null | wc -l | tr -d ' '; }

# Une ref construite par JS (`${i.img}`, `{{x}}`, concaténée) ne peut pas être
# vérifiée sur disque : elle est signalée en INFO, jamais comptée en KO.
is_dynamic() { case "$1" in *'${'*|*'{{'*|*'"+'*) return 0 ;; esac; return 1; }

# Résout une référence locale et dit si le fichier existe sous $PUBLIC.
#   $1 = valeur de l'attribut, $2 = répertoire de la page (relatif à public/)
#   $3 = "html" (attributs src/href) ou "css" (url(...) dans une feuille inline)
ref_exists() {
  local ref="$1" basedir="$2" kind="$3" p
  case "$ref" in
    ''|'#'*|http://*|https://*|//*|mailto:*|tel:*|data:*|javascript:*|whatsapp:*|sms:*) return 0 ;;
  esac
  ref="${ref%%#*}"; ref="${ref%%\?*}"                 # on retire ?query et #ancre
  case "$ref" in
    "$BASE"/*) p="$PUBLIC/${ref#/}" ;;                # /e/... → public/e/...
    /*)        p="$PUBLIC$ref" ;;                     # /autre → public/autre
    *)         p="$PUBLIC/$basedir/$ref" ;;           # relatif à la page
  esac
  if [ -d "$p" ] || [ "${ref: -1}" = "/" ]; then
    p="${p%/}/index.html"
  fi
  [ -f "$p" ]
}

# --------------------------------------------------------------------------
printf 'check-pages — %s\n' "$(date '+%Y-%m-%d %H:%M:%S')"
printf 'racine publique : %s\n' "$PUBLIC"
printf 'pages          : %s\n\n' "${PAGES_DEFAULT[*]}"

if [ "$#" -gt 0 ]; then PAGES=("$@"); else PAGES=("${PAGES_DEFAULT[@]}"); fi
PRESENT=0
MISSING_PAGES=()

for page in "${PAGES[@]}"; do
  file="$PUBLIC$BASE/$page"
  [ -d "$file" ] && file="${file%/}/index.html"
  label="$BASE/$page"

  printf '%s\n' "=== $label"

  if [ ! -f "$file" ]; then
    ko "fichier absent ($file) — contrôles de contenu non exécutés"
    MISSING_PAGES+=("$label")
    printf '\n'
    continue
  fi
  PRESENT=$((PRESENT + 1))
  flat="$TMPDIR_CHK/flat"
  fold_page "$file" "$flat"

  # 1. un seul <h1>
  n=$(count_of '<h1[ >]' "$(cat "$flat")")
  if [ "$n" = "1" ]; then ok "un seul <h1> (1)"; else ko "un seul <h1> ($n trouvé(s))"; fi

  # 2. <title> non vide
  if printf '%s' "$(cat "$flat")" | grep -q -i -E '<title>[^<]+</title>'; then
    ok "<title> présent"
  else
    ko "<title> absent ou vide"
  fi

  # 3. <meta name="description"> non vide
  if printf '%s' "$(cat "$flat")" | grep -q -i -E '<meta[^>]*name=["'"'"']?description["'"'"']?[^>]*content=["'"'"'][^"'"'"']+'; then
    ok 'meta description présente'
  else
    ko 'meta name="description" absente ou vide'
  fi

  # 4. lang="fr"
  if printf '%s' "$(cat "$flat")" | grep -q -i -E '<html[^>]*lang=["'"'"']fr(-[A-Za-z]+)?["'"'"']'; then
    ok 'lang="fr" sur <html>'
  else
    ko 'lang="fr" absent sur <html>'
  fi

  # 5. aucun CDN externe
  if printf '%s' "$(cat "$flat")" | grep -q -E 'fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr'; then
    ko "CDN externe présent ($(printf '%s' "$(cat "$flat")" | grep -o -E 'fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr' | sort -u | tr '\n' ' '))"
  else
    ok 'aucun CDN externe (googleapis / gstatic / jsdelivr)'
  fi

  # 6. chaque <img> a un alt=
  imgs=$(printf '%s' "$(cat "$flat")" | grep -o -i '<img[^>]*>' | wc -l | tr -d ' ')
  noalt=$(printf '%s' "$(cat "$flat")" | grep -o -i '<img[^>]*>' | grep -v -i 'alt=' | wc -l | tr -d ' ')
  if [ "$noalt" = "0" ]; then
    ok "alt= sur chaque <img> ($imgs image(s))"
  else
    ko "alt= manquant sur $noalt <img> sur $imgs"
  fi

  # 7. aucune image jpg/png via src/srcset (webp attendu)
  legacy=$(printf '%s' "$(cat "$flat")" \
           | grep -o -E '(src|srcset)="[^"]*/img/[^"]*\.(jpg|jpeg|png|JPG|JPEG|PNG)' \
           | sed 's/.*="//' | sort -u)
  if [ -z "$legacy" ]; then
    ok 'aucun src/srcset en .jpg/.png (webp attendu)'
  else
    ko "référence(s) jpg/png : $(printf '%s' "$legacy" | tr '\n' ' ')"
  fi

  # 8. refs locales (src, href, url() de CSS inline) → fichier existant sous public/
  bad=""
  basedir="$(dirname "$BASE/$page")"; basedir="${basedir#/}"; [ "$basedir" = "." ] && basedir="e"
  # Les 5 cibles de nav sont contrôlées juste après, par leur propre contrôle :
  # on les sort d'ici pour ne pas signaler deux fois le même manque.
  is_nav() { local r="${1%%#*}"; r="${r%%\?*}"; local t; for t in "${NAV_TARGETS[@]}"; do [ "$r" = "$t" ] && return 0; done; return 1; }
  dynamic=""
  while IFS= read -r ref; do
    [ -z "$ref" ] && continue
    is_nav "$ref" && continue
    if is_dynamic "$ref"; then dynamic="$dynamic $ref"; continue; fi
    ref_exists "$ref" "$basedir" html || bad="$bad $ref"
  done < <(printf '%s' "$(cat "$flat")" | grep -o -E '(src|href)="[^"]*"' | sed 's/^[a-z]*="//; s/"$//' | sort -u)

  cssurls=$(printf '%s' "$(cat "$flat")" | grep -o -E "url\((['\"]?)[^)'\"]+" | sed -E "s/^url\((['\"]?)(.*)$/\2/" | sort -u)
  while IFS= read -r ref; do
    [ -z "$ref" ] && continue
    if is_dynamic "$ref"; then dynamic="$dynamic url($ref)"; continue; fi
    ref_exists "$ref" "$basedir" css || bad="$bad url($ref)"
  done <<< "$cssurls"

  nref=$(printf '%s' "$(cat "$flat")" | grep -o -E '(src|href)="[^"]*"' | wc -l | tr -d ' ')
  if [ -z "$bad" ]; then
    ok "refs locales existantes ($nref attribut(s) src/href + url() CSS)"
  else
    ko "ref(s) locale(s) introuvable(s) :$bad"
  fi
  if [ -n "$dynamic" ]; then
    printf '  INFO %s ref(s) construite(s) par JS, non vérifiable(s) sur disque :%s\n' \
      "$(printf '%s' "$dynamic" | wc -w | tr -d ' ')" "$dynamic"
  fi

  # 9. les 5 liens de nav internes ont leur page
  missnav=""
  for tgt in "${NAV_TARGETS[@]}"; do
    ref_exists "$tgt" "$basedir" html || missnav="$missnav $tgt"
  done
  if [ -z "$missnav" ]; then
    ok 'liens internes /e/{domaine,cultures,boutique,venir,mentions-legales}/ servis'
  else
    ko "cible(s) interne(s) sans page :$missnav"
  fi

  printf '\n'
done

# --- bilan ---------------------------------------------------------------
printf '%s\n' '=== bilan'
printf '  pages présentes : %s / %s\n' "$PRESENT" "${#PAGES[@]}"
if [ "${#MISSING_PAGES[@]}" -gt 0 ]; then
  printf '  pages manquantes : %s\n' "${MISSING_PAGES[*]}"
fi
printf '  contrôles KO    : %s\n' "$KO"

[ "$KO" -eq 0 ] || exit "$KO"
exit 0
