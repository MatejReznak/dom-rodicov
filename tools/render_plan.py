# Vykreslí čistý pôdorys z src/house.json (kontrola rozmerov + podklad pre 2D plánovač).
# použitie: python3 tools/render_plan.py src/house.json out.png [--check]
import json, sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Arc

src, out = sys.argv[1], sys.argv[2]
check = "--check" in sys.argv
H = json.load(open(src))
FC = {"tile": "#dfe7ef", "parquet": "#f1e6d4"}

fig, ax = plt.subplots(figsize=(16, 13) if check else (20, 13), dpi=110)
ax.set_aspect("equal"); ax.invert_yaxis(); ax.axis("off")

def rect(x, y, w, h, **k): ax.add_patch(Rectangle((x, y), w, h, **k))

# okolie
for p in H.get("paving", []):
    rect(*p, fc="#e4e1da", ec="#b9b3a8", lw=0.6, hatch="..")
pg = H["pergola"]; x, y, w, h = pg["r"]
rect(x, y, w, h, fc="#e9eef2", ec="#7a8a99", lw=1, ls="--")
ax.text(x + w / 2, y + h / 2 - 250, "Pergola (dlažba,\nsklená strecha)", ha="center", va="center", fontsize=9, color="#46586a")
ax.text(x + w / 2, y + h / 2 + 600, f"{w/1000:.0f} × {h/1000:.0f} m", ha="center", fontsize=9, color="#46586a")
for px, py in pg["posts"]:
    rect(px - (150 if px > x else 0), py, 150, 150, fc="#444", ec="#222")
g = H["garage"]; x, y, w, h = g["r"]
rect(x, y, w, h, fc="#efe9df", ec="#333", lw=1)
rect(x + 300, y + 300, w - 600, h - 600, fc="#f7f4ee", ec="#333", lw=0.8)
dw = g["doorW"]; rect(x + (w - dw) / 2, y + h - 300, dw, 300, fc="white", ec="#333", lw=0.8)
rect(x + w, y, g["gap"], h, fc="#ebe6dc", ec="#999", lw=0.5, ls=":")
ax.text(x + w / 2, y + h / 2, "Garáž\n6 × 6 m", ha="center", va="center", fontsize=11)
ax.text(x + w / 2, y + h + 330, "brána", ha="center", fontsize=8)
p = H["portico"]
for c in p["cols"]: rect(*c, fc="#555", ec="#222")
ax.text(sum(c[0] for c in p["cols"]) / 2 + 125, 16500, "závetrie (2 kamenné stĺpy)", ha="center", fontsize=8)

# miestnosti
for r in H["rooms"]:
    A = sum(q[2] * q[3] for q in r["r"]) / 1e6
    for q in r["r"]: rect(*q, fc=FC[r["floor"]], ec="none")
    q = max(r["r"], key=lambda q: q[2] * q[3])
    fs = 8 if A < 4 else 10
    ax.text(q[0] + q[2] / 2, q[1] + q[3] / 2, f'{r["id"]}\n{r["n"]}\n{A:.1f} m²', ha="center", va="center", fontsize=fs)
# steny
for wl in H["walls"]:
    x, y, w, h = wl[:4]
    rect(x, y, w, h, fc="#3a3a3a" if len(wl) > 4 else "#6f6f6f", ec="none")
# otvory
for o in H["openings"]:
    x, y, w, h = o["x"], o["y"], o["w"], o["h"]
    if o["t"] in "wg":
        rect(x, y, w, h, fc="#bfe0f5", ec="#2a6f9e", lw=0.6)
        L = max(w, h)
        if o["t"] == "g" or L >= 1000:
            lab = f'{L}/{o["top"]-o["sill"]}' + (f'/p{o["sill"]}' if o["sill"] else "")
            if w > h: ax.text(x + w / 2, y - 120 if y < 1000 or y == 9000 else y + h + 330, lab, ha="center", fontsize=6.5, color="#2a6f9e")
            else: ax.text(x - 140 if x < 8000 else x + h + 400, y + h / 2, lab, rotation=90, ha="center", va="center", fontsize=6.5, color="#2a6f9e")
    else:
        rect(x, y, w, h, fc="white", ec="none")
        L = max(w, h)
        col = "#b5651d" if o["t"] == "e" else "#555"
        if w > h:
            ax.plot([x, x + w], [y + h / 2] * 2, color=col, lw=1.2)
        else:
            ax.plot([x + w / 2] * 2, [y, y + h], color=col, lw=1.2)

# rozmery celku
def dim(x0, y0, x1, y1, t, off):
    if y0 == y1:
        ax.annotate("", (x0, y0 + off), (x1, y1 + off), arrowprops=dict(arrowstyle="<->", lw=0.7))
        ax.text((x0 + x1) / 2, y0 + off - 120, t, ha="center", fontsize=8)
    else:
        ax.annotate("", (x0 + off, y0), (x1 + off, y1), arrowprops=dict(arrowstyle="<->", lw=0.7))
        ax.text(x0 + off - 150, (y0 + y1) / 2, t, rotation=90, ha="center", va="center", fontsize=8)
dim(0, 0, 16000, 0, "16 000", -900)
dim(16000, 0, 16000, 15000, "15 000", 650)
dim(0, 15000, 6000, 15000, "6 000", 1800)
dim(0, 0, 0, 9000, "9 000", -700) if not check else None

# svetové strany (výkres: hore západ)
ax.text(8000, -1700, "▲ ZÁPAD (záhrada)", ha="center", fontsize=10, color="#2a6f9e")
ax.text(8000, 17400, "▼ VÝCHOD – ulica Pavla Blaha", ha="center", fontsize=10, color="#2a6f9e")
ax.text(17150, 3000, "SEVER ▶", rotation=-90, ha="center", va="center", fontsize=10, color="#2a6f9e")
ax.text(-13300, 12000, "◀ JUH", rotation=90, ha="center", va="center", fontsize=10, color="#2a6f9e")
ax.set_xlim(-13800, 17400); ax.set_ylim(17900, -2200)
plt.tight_layout(); plt.savefig(out, facecolor="white"); print("ok", out)
