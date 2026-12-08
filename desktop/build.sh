#!/usr/bin/env bash
# Rakentaa pelin Windows-version (Neutralinojs) zip-paketiksi.
# Käyttö: desktop/build.sh <neutralino-win_x64.exe> [kohdekansio] [peli]
#   peli = paljun (oletus, Paljun herra) tai mech (Työttömät Rellestää)
# Neutralinon ajotiedosto: https://github.com/neutralinojs/neutralinojs/releases (v5.6.0, zip-paketista).
# Tarvitsee: python3 (Pillow kuvakkeelle), zip. Sisältö paketoidaan omalla skriptillä (pack_neu.py), ei npm-riippuvuuksia.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd)"
EXE="${1:?Anna polku tiedostoon neutralino-win_x64.exe}"
OUT="${2:-$HERE/dist}"; mkdir -p "$OUT"; OUT="$(cd "$OUT" && pwd)"   # absoluuttinen, koska zip ajetaan työkansiosta
GAME="${3:-paljun}"
# Pelikohtaiset tiedot: asetuskansio (neutralino.config.json, icon.png, LUEMINUT.txt), nimi ja pelin tiedostot
case "$GAME" in
  paljun) CONF="$HERE"; NAME=PaljunHerra; FILES=("$ROOT/index.html") ;;
  mech)   CONF="$HERE/mech"; NAME=TyottomatRellestaa; FILES=("$ROOT/mech/index.html" "$ROOT/mech/three.min.js" "$ROOT/mech/three.LICENSE") ;;
  *) echo "Tuntematon peli: $GAME (paljun tai mech)" >&2; exit 1 ;;
esac
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

# Sovelluksen rakenne: asetukset + resources/
mkdir -p "$WORK/app/resources" "$WORK/$NAME"
cp "$CONF/neutralino.config.json" "$WORK/app/"
cp "${FILES[@]}" "$CONF/icon.png" "$WORK/app/resources/"

# Paketti: ohjelma, sisältö ja ohje
python3 "$HERE/pack_neu.py" "$WORK/app" "$WORK/$NAME/resources.neu"
cp "$EXE" "$WORK/$NAME/$NAME-win_x64.exe"
python3 "$HERE/set_icon.py" "$WORK/$NAME/$NAME-win_x64.exe" "$CONF/icon.png" >/dev/null
cp "$CONF/LUEMINUT.txt" "$WORK/$NAME/"

mkdir -p "$OUT"
rm -f "$OUT/$NAME-Windows.zip"
(cd "$WORK" && zip -q -r "$OUT/$NAME-Windows.zip" "$NAME")
echo "Valmis: $OUT/$NAME-Windows.zip"
