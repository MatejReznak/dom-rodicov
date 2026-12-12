#!/bin/sh
# zostavenie stránky: src/house.json → src/gen.js + src/plan.png; src/base.html + src/3d.js → index.html (GitHub Pages, ukladanie do vetvy "data")
set -e
cd "$(dirname "$0")"
python3 tools/gen.py
python3 src/patch.py src/base.html /tmp/dom-artifact.html
python3 src/ghpatch.py /tmp/dom-artifact.html index.html
python3 - <<'PY'
import datetime
s=open("index.html").read()
t=(datetime.datetime.utcnow()+datetime.timedelta(hours=1)).strftime("%d.%m. %H:%M")
s=s.replace("<small>mierka v mm</small>","<small>mierka v mm · verzia "+t+"</small>",1)
open("index.html","w").write(s)
PY
