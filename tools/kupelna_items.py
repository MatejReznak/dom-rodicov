# Zariadenie kúpeľne 1.03 zo skenu iPhone (3D Model Anything / RoomPlan), december 2026.
# Súradnice v mm v systéme pôdorysu (house.json). Itong predstena pri vani a umývadlách = 174 mm s výklenkami.
import json, sys
def R(id,name,x0,y0,x1,y1,**k):
    # výkres → svet planéra (posun OX=13500, OY=2500 ako v tools/gen.py)
    d={"id":"k103"+id,"type":"rect","name":name,"x":x0+13500,"y":y0+2500,"w":x1-x0,"h":y1-y0}; d.update(k); return d
F=7961; B=8081; E=8135   # líc predsteny, zadná stena výklenkov, múr
I=[
 R("p1","Predstena Itong",11125,F,11488,E,kind="predstena",z3=0,h3=2600),
 R("p2","Predstena Itong pod zrkadlom",11488,F,13518,E,kind="predstena",z3=0,h3=1150),
 R("p3","Predstena Itong nad zrkadlom",11488,F,13518,E,kind="predstena",z3=2100,h3=500),
 R("p4","Predstena Itong",13518,F,13888,E,kind="predstena",z3=0,h3=2600),
 R("p5","Predstena Itong pod nikami",13888,F,15218,E,kind="predstena",z3=0,h3=800),
 R("p6","Predstena Itong medzi nikami",13888,F,15218,E,kind="predstena",z3=1150,h3=330),
 R("pa","Predstena Itong nad nikami",13888,F,15218,E,kind="predstena",z3=1830,h3=770),
 R("p7","Predstena Itong",15218,F,15700,E,kind="predstena",z3=0,h3=2600),
 R("p8","Výklenok – zadná stena",11488,B,13518,E,kind="predstena",z3=1150,h3=950),
 R("p9","Spodná nika nad vaňou – čierny obklad s kvetmi",13888,F+105,15218,E,kind="predstena",z3=800,h3=350,tc="floral"),
 R("pb","Horná nika nad vaňou – čierny obklad s kvetmi",13888,F+160,15218,E,kind="predstena",z3=1480,h3=350,tc="floral"),
 R("zr","Zrkadlo vo výklenku",11488,B-6,13518,B,kind="mirror",z3=1150,h3=950,ang=180),
 R("va","Vaňa 195×85",13614,7114,15560,F,kind="bathtub",h3=600,pc="#3a2a20",fa=1400),
 R("u1","Umývadlo so skrinkou",11488,7541,12334,F,kind="sink",z3=0,h3=900,wd="#4a3427"),
 R("u2","Umývadlo so skrinkou",12334,7541,13180,F,kind="sink",z3=0,h3=900,wd="#4a3427"),
 R("vs","Vysoká skrinka (wenge)",11125,7591,11488,F,kind="tallcab",z3=530,h3=1580),
 R("la","Lavica z lamiel (teak)",11125,6843,11505,7590,kind="bench",z3=0,h3=450),
 R("sk","Vstavaná skriňa – 2 posuvné dvere",11125,5410,11650,6820,kind="slidewr"),
 R("sp","Walk-in sprcha 120×90",13018,5410,14224,6334,kind="shower",variant="L",mk=0),
 R("pr","Priečka sprcha / WC",14224,5410,14401,6337,kind="predstena",z3=0,h3=2200),
 R("pw","Predstena WC a bidet",14401,5410,15700,5597,kind="predstena",z3=0,h3=1200,band=[860,1040]),
 R("bi","Bidet závesný",14420,5597,14780,6137,kind="bidet"),
 R("wc","WC závesné",15031,5597,15401,6180,kind="wc",fpc="#c9ced3"),
 R("rr","Rebríkový radiátor",15600,6330,15700,6830,kind="radiator",variant="t",z3=150,h3=1400),
R("o1","Obklad tmavý – sprcha dole",13030,5410,14220,5416,kind="predstena",z3=1000,h3=300,tc="#2a211c"),
 R("o2","Obklad tmavý – sprcha hore",13030,5410,14220,5416,kind="predstena",z3=1600,h3=150,tc="#2a211c"),
]
json.dump(I,sys.stdout,ensure_ascii=False)
