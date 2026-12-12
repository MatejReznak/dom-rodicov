# Zariadenie kúpeľne 1.03 zo skenu iPhone (3D Model Anything / RoomPlan), december 2026.
# Súradnice v mm v systéme pôdorysu (house.json). Itong predstena pri vani a umývadlách = 174 mm s výklenkami.
import json, sys
def R(id,name,x0,y0,x1,y1,**k):
    # výkres → svet planéra (posun OX=13500, OY=2500 ako v tools/gen.py)
    d={"id":"k103"+id,"type":"rect","name":name,"x":x0+13500,"y":y0+2500,"w":x1-x0,"h":y1-y0}; d.update(k); return d
F=7961; B=8081; E=8135   # líc predsteny, zadná stena výklenkov, múr
I=[
 # Itong predstena 174 mm: výklenok so zrkadlom nad umývadlami, 2 niky nad vaňou (sken + fotky 12/2026)
 R("p1","Predstena Itong",11125,F,11551,E,kind="predstena",z3=0,h3=2600),
 R("p2","Predstena Itong pod zrkadlom",11551,F,13202,E,kind="predstena",z3=0,h3=1300,band=[1195,1300]),
 R("p3","Predstena Itong nad zrkadlom",11551,F,13202,E,kind="predstena",z3=2170,h3=430),
 R("p4","Predstena Itong",13202,F,13950,E,kind="predstena",z3=0,h3=2600),
 R("p5","Predstena Itong pod nikami",13950,F,15300,E,kind="predstena",z3=0,h3=850),
 R("p6","Predstena Itong medzi nikami",13950,F,15300,E,kind="predstena",z3=1230,h3=260),
 R("pa","Predstena Itong nad nikami",13950,F,15300,E,kind="predstena",z3=1870,h3=730),
 R("p7","Predstena Itong",15300,F,15700,E,kind="predstena",z3=0,h3=2600),
 R("p8","Výklenok – zadná stena",11551,F+150,13202,E,kind="predstena",z3=1300,h3=870),
 R("p9","Spodná nika – čierny obklad s kvetmi",13950,F+105,15300,E,kind="predstena",z3=850,h3=380,tc="floral"),
 R("pb","Horná nika – čierny obklad s kvetmi",13950,F+160,15300,E,kind="predstena",z3=1490,h3=380,tc="floral"),
 R("zr","Zrkadlo vo výklenku",11551,F+144,13202,F+150,kind="mirror",z3=1300,h3=870,ang=180),
 R("l1","Bodovka vo výklenku",11780,F+20,11870,F+110,kind="lamp",variant="spot",z3=2160,h3=10),
 R("l2","Bodovka vo výklenku",12180,F+20,12270,F+110,kind="lamp",variant="spot",z3=2160,h3=10),
 R("l3","Bodovka vo výklenku",12580,F+20,12670,F+110,kind="lamp",variant="spot",z3=2160,h3=10),
 R("l4","Bodovka vo výklenku",12980,F+20,13070,F+110,kind="lamp",variant="spot",z3=2160,h3=10),
 R("va","Vaňa 195×85",13614,7114,15560,F,kind="bathtub",h3=600,pc="wood:wenge",fa=1400),
 R("u1","Umývadlo 60 so skrinkou (wenge)",12480,7501,13080,F,kind="basin",h3=850),
 R("u2","Umývadlo 60 so skrinkou (wenge)",11680,7501,12280,F,kind="basin",h3=850),
 R("vs","Vysoká skrinka (wenge)",11151,7591,11551,F,kind="tallcab",z3=400,h3=1700),
 R("la","Lavica z lamiel (teak)",11125,6843,11505,7590,kind="bench",z3=0,h3=450),
 R("sk","Vstavaná skriňa – 2 posuvné dvere",11125,5410,11650,6820,kind="slidewr",bs=2),
 R("sp","Walk-in sprcha 120×90",13018,5410,14224,6334,kind="shower",variant="L",mk=0),
 R("pr","Priečka sprcha / WC",14224,5410,14401,6337,kind="predstena",z3=0,h3=2200),
 R("pw","Predstena WC a bidet",14401,5410,15700,5597,kind="predstena",z3=0,h3=1300,band=[[120,270],[600,770],[1195,1300]]),
 R("bi","Bidet závesný",14420,5597,14780,6137,kind="bidet"),
 R("wc","WC závesné",15031,5597,15401,6180,kind="wc",fpc="#e8e9ea"),
 R("rr","Rebríkový radiátor",15600,6330,15700,6830,kind="radiator",variant="t",z3=150,h3=1400),
 # tmavé pásy obkladu v sprche (zadná stena a priečka)
 R("o1","Obklad tmavý pás – sprcha",13030,5410,14218,5416,kind="predstena",z3=570,h3=310,tc="#1e1a19"),
 R("o2","Obklad tmavý pás – sprcha",13030,5410,14218,5416,kind="predstena",z3=1190,h3=310,tc="#1e1a19"),
 R("o3","Obklad tmavý pás – priečka v sprche",14218,5416,14224,6330,kind="predstena",z3=570,h3=310,tc="#1e1a19"),
 R("o4","Obklad tmavý pás – priečka v sprche",14218,5416,14224,6330,kind="predstena",z3=1190,h3=310,tc="#1e1a19"),
]
json.dump(I,sys.stdout,ensure_ascii=False)
