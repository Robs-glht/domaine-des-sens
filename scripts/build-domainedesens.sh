#!/bin/sh
# Construit la version en ligne de domainedesens.everbase.fr à partir de public/e :
# les chemins /e/… deviennent /…, et logo-anim.js est copié à la racine.
set -e
cd "$(dirname "$0")/.."
OUT=dist-domainedesens
rm -rf "$OUT"
cp -R public/e "$OUT"
cp public/logo-anim.js "$OUT/logo-anim.js"
find "$OUT" -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' \) -exec perl -pi -e 's#/e/#/#g' {} +
echo "ok : $OUT ($(find "$OUT" -type f | wc -l | tr -d ' ') fichiers)"
