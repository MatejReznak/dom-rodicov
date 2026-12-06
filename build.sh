#!/bin/sh
# zostavenie stránky: src/house.json → src/gen.js + src/plan.png; src/base.html + src/3d.js → index.html (GitHub Pages, ukladanie do vetvy "data")
set -e
cd "$(dirname "$0")"
python3 tools/gen.py
python3 src/patch.py src/base.html /tmp/dom-artifact.html
python3 src/ghpatch.py /tmp/dom-artifact.html index.html
