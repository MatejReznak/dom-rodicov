# Dom rodičov – pôdorys, 3D a maľovanie stien

Stránka: https://matejreznak.github.io/dom-rodicov/

Bungalov z roku 2008 (Záhorská Bystrica, Pavla Blaha). Pôdorys je prekreslený z kót projektu APEX A (pôdorys prízemia 1:50), doplnený o garáž 6 × 6 m, krytý prechod a pergolu 6 × 5 m.

- `index.html` – hotová stránka: 2D pôdorys s nábytkom, 3D (interiér aj exteriér so strechou), realistické svetlo, fotka pre Gemini.
- **Maľovanie:** v 3D tlačidlo 🎨 Maľovanie → klik na stenu (alebo fasádu) → odtieň Primalex Inspiro, Dulux EasyCare alebo vlastný. Vpravo je súhrn odtieňov s plochou v m².
- **Strecha:** tlačidlo Strecha zap./vyp. – bez strechy vidno do izieb zhora.
- **Ukladanie:** rozloženie sa ukladá do `data/layout.json` vo vetve **data** (každé uloženie = commit). V hlavičke klikni na stav a vlož GitHub token (fine-grained, len tento repozitár, Contents: Read and write). Bez tokenu je stránka len na čítanie.
- **Verzie:** Verzia 1 = súčasný stav, ďalšie verzie = návrhy (`data/versions/`, názvy v `data/versions.json`).

## Úpravy
- Rozmery domu, steny, okná, dvere, miestnosti: `src/house.json` (mm podľa výkresu, hore = západ, dole = východ/ulica).
- `tools/gen.py` z neho vyrobí `src/gen.js` (3D dáta a masky podláh) a `src/plan.png` (2D pôdorys).
- Exteriér: `src/ext.js`, maľovanie a vzorkovníky: `src/paint.js`, zvyšok aplikácie: `src/base.html`, `src/3d.js`.
- Po zmene spusti `./build.sh`, ktorý vytvorí `index.html`.

Odtiene: Primalex Inspiro – HEX kódy zo stránky primalex.eu; Dulux EasyCare – farba oficiálnych vzoriek z duluxmaliar.sk. Na obrazovke sú orientačné.
