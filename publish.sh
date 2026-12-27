#!/bin/sh
# Puts the website on AWS Amplify: only the files a visitor needs, not the notes, test pages and pictures.
# ./publish.sh              a test version (preview)
# ./publish.sh production   the real website
# ./publish.sh only FOLDER  only puts the files in FOLDER
set -e
cd "$(dirname "$0")/nextlings"
if [ "$1" = only ]; then out="$2"; mkdir -p "$out"; else out="$(mktemp -d)/site"; mkdir "$out"; fi
for f in index.html sample.html your-map.html favicon.svg home.css home.js motion.js your-map.css your-map.js reader.js live.js \
 design-system/tokens.css design-system/fonts design-system/components/bundle.css design-system/components/bundle.js; do
  mkdir -p "$out/$(dirname "$f")"; cp -R "$f" "$out/$(dirname "$f")/"
done
# the same fonts, but inside a stylesheet (see live.js)
grep '^@font-face' design-system/tokens.css | while IFS= read -r line; do
  file=$(printf %s "$line" | sed 's/.*url("\([^"]*\)").*/\1/')
  printf '%s\n' "$line" | sed "s|$file|data:font/woff2;base64,$(base64 < "design-system/$file" | tr -d '\n')|"
done > "$out/fonts-inline.css"
[ "$1" = only ] && exit 0
cd ..
exec aws amplifygen3 deploy --app nextlings --prebuilt "$out" -e "${1:-preview}" --region eu-north-1
