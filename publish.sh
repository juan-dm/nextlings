#!/bin/sh
# Puts the website on AWS Amplify: only the files a visitor needs, not the notes, test pages and pictures.
# ./publish.sh                    a test version (preview), with its own database
# ./publish.sh production         the real website
# ./publish.sh production first   only when that environment has no database yet: makes it, and puts the website up without the share button. Then publish again
# ./publish.sh only FOLDER DATABASE KEY SITE   only puts the files in FOLDER. Without the last three there is no share button
set -e
cd "$(dirname "$0")/nextlings"
app=nextlings region=eu-north-1 env="${1:-preview}"
if [ "$1" = only ]; then
  out="$2" db="$3" key="$4" site="$5"; mkdir -p "$out"
else
  out="$(mktemp -d)/site"; mkdir "$out"
  if [ "$2" != first ]; then
    # the key is the public one: it can only save, open and delete one map at a time (see migrations/)
    ask() { aws amplifygen3 "$1" "$2" --app $app --region $region --output text --query "$3" $4; }
    db=$(ask backend info BackendUrl "-e $env"); key=$(ask backend info PublishableKey "-e $env")
    site=$(ask app get "Environments[?name=='$env'].url | [0]")
    case "$db $key $site" in https://*\ eyJ*\ https://*) ;; *) echo "No database address for $env, so nothing was published. The first time: ./publish.sh $env first" >&2; exit 1;; esac
  fi
fi
for f in index.html sample.html your-map.html run.html our-map.html 404.html favicon.svg cover.png home.css home.js motion.js your-map.css your-map.js reader.js live.js our-map.js view.js run.css run.js test.html test.css test.js test-projects.js \
 design-system/tokens.css design-system/fonts design-system/components/bundle.css design-system/components/bundle.js; do
  mkdir -p "$out/$(dirname "$f")"; cp -R "$f" "$out/$(dirname "$f")/"
done
if [ -n "$db" ]; then
  cp share.js share.css "$out/"
  sed "s|BACKEND|$db|" share.html > "$out/share.html"
  printf 'window.NextlingsShare={"url":"%s","key":"%s"};\n' "$db" "$key" > "$out/share-config.js"
fi
# the address of the share page goes into the reader. If that place is not found, nothing may be published: the share button would be gone
sed "s|^\( *var SHARE *= *\)['\"][^'\"]*['\"];|\1\"${db:+$site/share.html}\";|" reader.js > "$out/reader.js"
grep -q "^ *var SHARE *= *\"${db:+$site/share.html}\";" "$out/reader.js" || { echo "The place for the share address in reader.js was not found, so nothing was published." >&2; exit 1; }
# the same fonts, but inside a stylesheet (see live.js)
grep '^@font-face' design-system/tokens.css | while IFS= read -r line; do
  file=$(printf %s "$line" | sed 's/.*url("\([^"]*\)").*/\1/')
  printf '%s\n' "$line" | sed "s|$file|data:font/woff2;base64,$(base64 < "design-system/$file" | tr -d '\n')|"
done > "$out/fonts-inline.css"
[ "$1" = only ] && exit 0
cd ..
exec aws amplifygen3 deploy --app $app --prebuilt "$out" -e "$env" --region $region
