# Z src/house.json vyrobí:
#   src/gen.js   – konštanty pre 3D (steny, otvory, miestnosti, masky podláh a terénu, strecha …) vo svetových súradniciach
#   src/plan.png – čistý 2D pôdorys ako podklad plánovača
# Svetové súradnice = súradnice z výkresu + posun (OX, OY), aby bolo všetko kladné (garáž je vľavo od domu).
import json, sys, base64, io, math
from PIL import Image, ImageDraw, ImageFont

H = json.load(open("src/house.json"))
OX, OY = 13500, 2500           # posun výkresu do sveta
W_MM, H_MM = 32000, 22000      # svet (2D plán aj 3D terén)
MK = 20                        # mm/px masiek


def T(r):  # posun obdĺžnika
    x, y, w, h = r[:4]
    return [x + OX, y + OY, w, h]


def tp(p):
    return [p[0] + OX, p[1] + OY]


# steny rozdelené okolo otvorov (otvor = výplň medzi parapetom a nadpražím rieši 3D)
walls, wallx, wallxe = [], [], {}
for wl in H["walls"]:
    x, y, w, h = wl[:4]; ext = len(wl) > 4 and wl[4] == "ext"; hor = w >= h
    a0, a1 = (x, x + w) if hor else (y, y + h)
    cuts = []
    for o in H["openings"]:
        ox, oy, ow, oh = o["x"], o["y"], o["w"], o["h"]
        if hor and oy >= y - 1 and oy + oh <= y + h + 1 and ox < a1 and ox + ow > a0: cuts.append((max(ox, a0), min(ox + ow, a1)))
        if not hor and ox >= x - 1 and ox + ow <= x + w + 1 and oy < a1 and oy + oh > a0: cuts.append((max(oy, a0), min(oy + oh, a1)))
    pos = a0
    for c0, c1 in sorted(cuts) + [(a1, a1)]:
        if c0 > pos + 1:
            seg = [pos, y, c0 - pos, h] if hor else [x, pos, w, c0 - pos]
            if ext: wallx.append(len(walls)); wallxe[len(walls)] = [int(pos == a0), int(c0 == a1)]   # koniec = pôvodný roh steny
            walls.append(T(seg))
        pos = max(pos, c1)

# ---------- miestnosti ----------
OPEN_SPACE = {"1.08", "1.09", "1.12", "1.13", "1.14"}   # otvorený priestor bez dverí
rooms = []
for r in H["rooms"]:
    rr = [T(q) for q in r["r"]]
    rooms.append(dict(id=r["id"], n=r["n"], floor=r["floor"], r=rr))
names = {}
for r in rooms:
    dup = sum(1 for q in rooms if q["n"] == r["n"]) > 1
    r["nm"] = f'{r["n"]} {r["id"]}' if dup else r["n"]
ROOMS, XROOMS, RID = [], [], {}
rid = 2
for r in rooms:
    q = max(r["r"], key=lambda q: q[2] * q[3])
    ROOMS.append([r["nm"], q[0], q[0] + q[2], q[1], q[1] + q[3], {}])
    for e in r["r"]:
        if e is not q:
            XROOMS.append([r["nm"], e[0], e[0] + e[2], e[1], e[1] + e[3]])
    if r["id"] in OPEN_SPACE:
        RID[r["nm"]] = 1
    else:
        RID[r["nm"]] = rid; rid += 1


def room_at(x, y, pad=0):
    for r in rooms:
        for q in r["r"]:
            if q[0] - pad <= x <= q[0] + q[2] + pad and q[1] - pad <= y <= q[1] + q[3] + pad:
                return r
    return None


# ---------- otvory ----------
OPEN, DOORS, WINS = [], [], []
for o in H["openings"]:
    x, y, w, h = T([o["x"], o["y"], o["w"], o["h"]])
    t = o["t"]
    flags = {}
    if t == "e":
        flags["entry"] = 1; t = "d"
    if o.get("glass"):
        flags["glass"] = 1
    if "split" in o:
        flags["split"] = o["split"]          # 0 = jedno krídlo / pevné sklo bez priečky
    if t == "d" and "dc" not in o:
        flags["dc"] = "wood:wenge"           # všetky interiérové dvere wenge (podľa fotky kúpeľne)
    if "dc" in o:
        flags["dc"] = int(o["dc"].lstrip("#"), 16) if o["dc"].startswith("#") else o["dc"]   # farba krídla a zárubne ("#hex" alebo "wood:wenge")
    sill = o.get("sill", 0)
    top = o.get("top", 1970)
    OPEN.append([x, y, w, h, t, sill, top, flags])
    i = len(OPEN) - 1
    if t == "d":
        # krídlo sa otvára do miestnosti, ku ktorej dvere patria (room)
        rr = next(q for q in rooms if q["id"] == o.get("into", o["room"]))
        c = max(rr["r"], key=lambda q: q[2] * q[3])
        sw = (1 if c[1] + c[3] / 2 > y + h / 2 else -1) if w >= h else (1 if c[0] + c[2] / 2 > x + w / 2 else -1)
        DOORS.append([i, o.get("hinge", "l"), sw])
    if t in "wg":
        # normála von: strana otvoru, na ktorej nie je miestnosť
        cx, cy = x + w / 2, y + h / 2
        if w >= h:
            inside_lo = room_at(cx, y - 150) is not None
            nx, nz = 0, (1 if inside_lo else -1)
            ip = [cx, y - 400] if inside_lo else [cx, y + h + 400]
        else:
            inside_lo = room_at(x - 150, cy) is not None
            nx, nz = (1 if inside_lo else -1), 0
            ip = [x - 400, cy] if inside_lo else [x + w + 400, cy]
        flags["in"] = -1 if inside_lo else 1          # strana interiéru (nižšia / vyššia súradnica)
        A = max(w, h) * (top - sill) / 1e6
        WINS.append([i, nx, nz, round((sill + top) / 2), round(A, 2), [round(ip[0]), round(ip[1])]])
WINS.sort(key=lambda q: -q[4])

# ---------- obrysy ----------
FOOT = [[6000, 0, 10000, 15000], [0, 9000, 6000, 6000]]          # dom (výkres)
FOOTW = [T(r) for r in FOOT]
g = H["garage"]; GAR = T(g["r"]); LINK = [GAR[0] + GAR[2], GAR[1], g["gap"], GAR[3]]
pg = H["pergola"]; PERG = T(pg["r"]); POSTS = [tp(p) for p in pg["posts"]]
po = H["portico"]; PCOLS = [T(c) for c in po["cols"]]; PROOF = T(po["roof"])
LAND = T([8500, 15000, 3625, 1450])                                # závetrie – dlažba 40×40
PATH = T([10900, 16450, 1300, 1300])                               # chodník k bránke
PAVE = T([-8600, 15000, 8600, 3300])                               # dlažba pred garážou
ROOFR = [T(r) for r in [[6000, 0, 10000, 15000], [0, 9000, 16000, 6000]]]   # valby: obdĺžnik A, krídlo B (cez celý dom)

# ---------- masky ----------
mw, mh = W_MM // MK, H_MM // MK


def mask():
    return Image.new("L", (mw, mh), 0)


def rect(d, r, v=255, pad=0):
    x, y, w, h = r
    d.rectangle([(x - pad) / MK, (y - pad) / MK, (x + w + pad) / MK - 1, (y + h + pad) / MK - 1], fill=v)


def rrect(d, r, rad, v=255):
    x, y, w, h = r
    d.rounded_rectangle([x / MK, y / MK, (x + w) / MK - 1, (y + h) / MK - 1], radius=rad / MK, fill=v)


def durl(img, fmt="PNG"):
    b = io.BytesIO()
    if fmt == "PNG":
        img.save(b, "PNG", optimize=True)
    else:
        img.convert("RGB").save(b, "JPEG", quality=82)
    return f"data:image/{fmt.lower()};base64," + base64.b64encode(b.getvalue()).decode()


def rgba(m):  # maska → RGBA (alfa)
    im = Image.new("RGBA", m.size, (255, 255, 255, 0)); im.putalpha(m); return im


# parkety / dlažba (vyplnené až po steny, aby nevznikla škára)
fm, wm = mask(), mask()
dF, dW = ImageDraw.Draw(fm), ImageDraw.Draw(wm)
for r in rooms:
    for q in r["r"]:
        rect(dF if r["floor"] == "parquet" else dW, q, pad=60)
for wl in walls:                 # pod stenou nič (steny sú nad tým)
    pass
# terén
terr, pave, grav, grass = mask(), mask(), mask(), mask()
dT, dP, dG, dS = (ImageDraw.Draw(m) for m in (terr, pave, grav, grass))
rect(dT, PERG); rect(dT, LAND); rect(dT, PATH)
rrect(dP, PAVE, 2200)
rect(dP, T([-8600, 15000, 8600, 1400]))       # rovný okraj pri garáži
occupied = mask(); dO = ImageDraw.Draw(occupied)
for r in FOOTW + [GAR, LINK]:
    rect(dO, r)
# štrkový okapový chodník 500 mm okolo domu a garáže
for r in FOOTW + [GAR, LINK]:
    rect(dG, r, pad=500)
for m in (terr, pave):
    grav.paste(0, mask=m)
grav.paste(0, mask=occupied)
dS.rectangle([0, 0, mw, mh], fill=255)
for m in (terr, pave, grav, occupied):
    grass.paste(0, mask=m)

# podklad podlahy 3D (pod parketami / dlažbou / trávou)
ground = Image.new("RGB", (mw, mh), (112, 98, 80))
dg = ImageDraw.Draw(ground)
for r in FOOTW:
    rect(dg, r, (190, 188, 184))
rect(dg, GAR, (150, 148, 144)); rect(dg, LINK, (160, 158, 152))
for r in [PERG, LAND, PATH]:
    rect(dg, r, (182, 180, 174))

# ---------- strecha: výškové pole = max valieb obdĺžnikov (L-dom) ----------
ov = H["overhang"]; eave = H["eave"]
tanp = (H["ridge"] - eave) / ((FOOT[0][2] + 2 * ov) / 2)
RPOLY = [tp(p) for p in [[6000 - ov, -ov], [16000 + ov, -ov], [16000 + ov, 15000 + ov], [-ov, 15000 + ov], [-ov, 9000 - ov], [6000 - ov, 9000 - ov]]]
ROOF = dict(poly=RPOLY, rects=[[r[0] - ov, r[1] - ov, r[2] + 2 * ov, r[3] + 2 * ov] for r in ROOFR], eave=eave, tan=round(tanp, 5),
            foot=[[r[0] - ov, r[1] - ov, r[2] + 2 * ov, r[3] + 2 * ov] for r in FOOTW])

EXT = dict(foot=FOOTW, garage=GAR, gdoor=[g["doorW"], g["doorH"], g["door"]], link=LINK, pergola=PERG, posts=POSTS,
           pcols=PCOLS, proof=PROOF, land=LAND, roof=ROOF, chimney=tp([2950, 9000]), center=tp([8000, 9000]),
           entry=tp([10312, 17500]), ceil=FOOTW)

js = []
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
js.append(f"const GROUND={J(durl(ground,'JPEG'))}; // podklad 3D podlahy (pôda, poter, garáž)")
js.append("const FENCE=[];")
js.append(f"const CEIL={H['ceil']}, SILL=850, WTOP=2350, DTOP=2050, EYE=1640;")
js.append(f"const WALLS={J(walls)};")
js.append(f"const WALLX={J(wallx)},WALLXE={J(wallxe)}; // obvodové steny (fasáda), [začiatok, koniec] je roh")
js.append("const TSLAB=null,SLANT=null,SLANTB=[];")
js.append(f"const OPEN={J(OPEN)}; // [x,y,w,h,typ(w okno, g presklené dvere, d dvere),parapet,nadpražie,{{entry,glass}}]")
js.append("const DOORW=0xffffff;")
js.append(f"const DOORS={J(DOORS)};")
js.append(f"const ROOMS={J(ROOMS)};")
js.append(f"const XROOMS={J(XROOMS)};")
js.append(f"const RID={J(RID)};")
js.append(f"const HROOMS={J([dict(id=r['id'],n=r['nm'],floor=r['floor'],r=r['r']) for r in rooms])};")
js.append(f"const WINS={J(WINS[:6])},WIN_K=0.35;")
js.append(f"const TERRMASK={J(durl(rgba(terr)))};")
js.append(f"const PAVEMASK={J(durl(rgba(pave)))};")
js.append(f"const GRASSMASK={J(durl(rgba(grass)))},GRAVMASK={J(durl(rgba(grav)))};")
js.append(f"const FLOORMASK={J(durl(rgba(fm)))}; // parkety")
js.append(f"const WETMASK={{tile:{J(durl(rgba(wm)))}}}; // dlažba v miestnostiach")
# obklad stien po strop v miestnostiach s "walltile": [o, a0, a1, c, n, z0, z1] (z0/z1 = výška od-do; otvory vynechané)
WETF = {}
for r in H["rooms"]:
    if not r.get("walltile"):
        continue
    F = []
    for (x, y, w, hh) in r["r"]:
        for hor, c, a0, a1, n in [(1, y, x, x + w, 1), (1, y + hh, x, x + w, -1), (0, x, y, y + hh, 1), (0, x + w, y, y + hh, -1)]:
            cuts = []
            for o in H["openings"]:
                ox, oy, ow, oh = o["x"], o["y"], o["w"], o["h"]
                if hor and ow >= oh and (abs(oy + oh - c) < 30 or abs(oy - c) < 30) and ox < a1 and ox + ow > a0:
                    cuts.append((max(ox, a0), min(ox + ow, a1), o))
                if not hor and oh > ow and (abs(ox + ow - c) < 30 or abs(ox - c) < 30) and oy < a1 and oy + oh > a0:
                    cuts.append((max(oy, a0), min(oy + oh, a1), o))
            pos = a0
            off = OX if hor else OY
            cw = (OY if hor else OX)
            for c0, c1, o in sorted(cuts, key=lambda q: q[0]) + [(a1, a1, None)]:
                if c0 > pos + 1:
                    F.append(["h" if hor else "v", pos + off, c0 + off, c + cw, n, 0, H["ceil"]])
                if o is not None:
                    if o["t"] in "de":
                        F.append(["h" if hor else "v", c0 + off, c1 + off, c + cw, n, o.get("top", 1970) + 80, H["ceil"]])
                    else:
                        if o.get("sill", 0) > 0:
                            F.append(["h" if hor else "v", c0 + off, c1 + off, c + cw, n, 0, o["sill"]])
                        if o.get("top", 2350) < H["ceil"]:
                            F.append(["h" if hor else "v", c0 + off, c1 + off, c + cw, n, o["top"], H["ceil"]])
                pos = max(pos, c1)
    WETF[r["id"]] = F
js.append(f"const WETFACES={J(WETF)};")
js.append(f"const PLOT=[[0,0],[{W_MM},0],[{W_MM},{H_MM}],[0,{H_MM}]];")
js.append(f"const HX={J(EXT)}; // exteriér: strecha, garáž, pergola, závetrie")
open("src/gen.js", "w").write("\n".join(js) + "\n")

# ---------- 2D pôdorys ----------
PX = 8                              # mm/px
iw, ih = W_MM // PX, H_MM // PX
im = Image.new("RGB", (iw, ih), (255, 255, 255))
d = ImageDraw.Draw(im)
F = lambda s, b=False: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf" % ("-Bold" if b else ""), s)


def R(r, fill=None, outline=None, width=1):
    x, y, w, h = r
    d.rectangle([x / PX, y / PX, (x + w) / PX, (y + h) / PX], fill=fill, outline=outline, width=width)


def hatch(r, col=(205, 200, 190), step=12):
    x, y, w, h = [v / PX for v in r]
    for k in range(int(-h), int(w), step):
        a = (x + max(k, 0), y + max(-k, 0)); b = (x + min(k + h, w), y + min(w - k, h))
        d.line([a, b], fill=col, width=1)


R(PAVE, fill=(236, 233, 227)); hatch(PAVE)
R(PERG, fill=(236, 240, 244), outline=(120, 135, 150), width=2)
R(LAND, fill=(236, 240, 244), outline=(150, 160, 170)); R(PATH, fill=(236, 240, 244), outline=(150, 160, 170))
for p in POSTS:
    R([p[0] - (150 if p[0] > PERG[0] else 0), p[1], 150, 150], fill=(70, 70, 70))
R(GAR, fill=(70, 70, 70)); R([GAR[0] + 300, GAR[1] + 300, GAR[2] - 600, GAR[3] - 600], fill=(246, 243, 238))
gw_ = g["doorW"]; R([GAR[0] + (GAR[2] - gw_) / 2, GAR[1] + GAR[3] - 300, gw_, 300], fill=(255, 255, 255))
R(LINK, fill=(240, 237, 230)); hatch(LINK, (225, 220, 210), 18)
for c in PCOLS:
    R(c, fill=(70, 70, 70))
FC = {"tile": (225, 233, 241), "parquet": (243, 234, 218)}
for r in rooms:
    for q in r["r"]:
        R(q, fill=FC[r["floor"]])
for wl in walls:
    R(wl, fill=(58, 58, 58))
for i in wallx:
    R(walls[i], fill=(40, 40, 40))
for o in OPEN:
    x, y, w, h, t = o[:5]
    if t in "wg":
        R([x, y, w, h], fill=(190, 224, 245), outline=(42, 111, 158))
        if w >= h:
            d.line([x / PX, (y + h / 2) / PX, (x + w) / PX, (y + h / 2) / PX], fill=(42, 111, 158), width=2)
        else:
            d.line([(x + w / 2) / PX, y / PX, (x + w / 2) / PX, (y + h) / PX], fill=(42, 111, 158), width=2)
    else:
        R([x, y, w, h], fill=(255, 255, 255))
# oblúky dverí: krídlo sa otvára do miestnosti (sw), pánty na nižšej (l) / vyššej (r) súradnici
for i, hs, sw in DOORS:
    x, y, w, h = OPEN[i][:4]
    hor = w >= h; L = (w if hor else h) - 80
    if hor:
        px0 = x + 40 if hs == "l" else x + w - 40; py0 = y + h if sw > 0 else y
        ex, ey = (px0 + (L if hs == "l" else -L), py0), (px0, py0 + sw * L)
    else:
        py0 = y + 40 if hs == "l" else y + h - 40; px0 = x + w if sw > 0 else x
        ex, ey = (px0, py0 + (L if hs == "l" else -L)), (px0 + sw * L, py0)
    d.line([px0 / PX, py0 / PX, ey[0] / PX, ey[1] / PX], fill=(120, 120, 120), width=2)
    a0 = math.degrees(math.atan2(ex[1] - py0, ex[0] - px0)); a1 = math.degrees(math.atan2(ey[1] - py0, ey[0] - px0))
    lo, hi = (a0, a1) if (a1 - a0) % 360 < 180 else (a1, a0)
    d.arc([(px0 - L) / PX, (py0 - L) / PX, (px0 + L) / PX, (py0 + L) / PX], lo, hi, fill=(160, 160, 160), width=1)
for r in rooms:
    q = max(r["r"], key=lambda q: q[2] * q[3]); A = sum(e[2] * e[3] for e in r["r"]) / 1e6
    cx, cy = (q[0] + q[2] / 2) / PX, (q[1] + q[3] / 2) / PX
    small = A < 4
    t1, t2 = f'{r["id"]} {r["n"]}', f"{A:.1f} m²".replace(".", ",")
    f1, f2 = F(15 if small else 22, True), F(14 if small else 19)
    for k, (t, f) in enumerate([(t1, f1), (t2, f2)]):
        bw = d.textlength(t, font=f)
        d.text((cx - bw / 2, cy - (16 if small else 22) + k * (18 if small else 26)), t, fill=(60, 66, 74), font=f)


def label(p, t, s=22, col=(70, 90, 110), b=False):
    f = F(s, b); bw = d.textlength(t, font=f); d.text((p[0] / PX - bw / 2, p[1] / PX), t, fill=col, font=f)


label([GAR[0] + GAR[2] / 2, GAR[1] + GAR[3] / 2 - 300], "Garáž 6 × 6 m", 26, (60, 66, 74), True)
label([LINK[0] + LINK[2] / 2, LINK[1] + 400], "kryté", 16)
label([PERG[0] + PERG[2] / 2, PERG[1] + PERG[3] / 2 - 300], "Pergola 6 × 5 m", 24, (70, 90, 110), True)
label([PERG[0] + PERG[2] / 2, PERG[1] + PERG[3] / 2 + 100], "dlažba, sklená strecha", 18)
label([LAND[0] + LAND[2] / 2, LAND[1] + LAND[3] + 100], "závetrie", 18)
label([PAVE[0] + PAVE[2] / 2, PAVE[1] + 1600], "dlažba pred garážou", 20)
label([OX + 8000, 500], "▲ ZÁPAD – záhrada", 26, (42, 111, 158), True)
label([OX + 8000, H_MM - 1100], "▼ VÝCHOD – ulica Pavla Blaha", 26, (42, 111, 158), True)
f = F(26, True)
d.text(((OX + 16000 + 700) / PX, (OY + 6000) / PX), "SEVER ▶", fill=(42, 111, 158), font=f)
d.text((300 / PX, (OY + 12000) / PX), "◀ JUH", fill=(42, 111, 158), font=f)
im.save("src/plan.png", optimize=True)
print("gen.js", len(open("src/gen.js").read()), "plan.png", im.size, "WINS", len(WINS), "rooms", len(ROOMS))
