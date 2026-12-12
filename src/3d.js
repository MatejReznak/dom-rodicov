/* ---------- 3D ---------- */
__GEN__
__EXT__
// dvere: [index otvoru, pánty l (nižšia súradnica) / r, krídlo sa otvára na stranu sw (+1 = väčšia súradnica)]
// lokálne: u pozdĺž steny, v kolmo do miestnosti (v=0 líc steny); krídlo je postavené otvorené (kolmo na stenu)
function doorParts(){const out=[],K=0x111111,F=40,T=40;
  for(const[i,hs,sw]of DOORS){const o=OPEN[i],[x,y,w,h]=o,fl=o[7]||{},top=(o[6]||1970)+80,hor=w>=h,L=hor?w:h,D=hor?h:w,W=fl.entry?0x3c3d40:(fl.dc!=null?fl.dc:DOORW),HK=fl.dc!=null?0xc9ced3:K,lo=hs==="l";
    const R=(u0,u1,v0,v1)=>{if(hor){const Y=sw>0?[y+h+v0,y+h+v1]:[y-v1,y-v0];return[x+u0,Y[0],u1-u0,Y[1]-Y[0]];}const X=sw>0?[x+w+v0,x+w+v1]:[x-v1,x-v0];return[X[0],y+u0,X[1]-X[0],u1-u0];};
    const P=(u,v)=>hor?[x+u,sw>0?y+h+v:y-v]:[sw>0?x+w+v:x-v,y+u];
    out.push([...R(0,F,-D,0),0,top,W],[...R(L-F,L,-D,0),0,top,W],[...R(0,L,-D,0),top-F,top,W]); // zárubňa
    if(fl.dc!=null&&!fl.entry)for(const[v0,v1]of[[0,12],[-D-12,-D]])out.push([...R(-60,F,v0,v1),0,top+60,W],[...R(L-F,L+60,v0,v1),0,top+60,W],[...R(-60,L+60,v0,v1),top,top+60,W]); // obložky
    const lw=L-2*F-6,lu=lo?F:L-F-T,pu=lo?lu:lu+T,pv=P(pu,0),hv=lw-75;
    const eu=hor?[1,0]:[0,1],ev=hor?[0,sw]:[sw,0],dc=lo?eu:[-eu[0],-eu[1]],s=ev[1]?dc[0]/ev[1]:-dc[1]/ev[0];
    const add=(r,z0,z1,c)=>out.push([...r,z0,z1,c,i,s,pv[0],pv[1]]);
    add(R(lu,lu+T,0,lw),8,top-F-4,W);                                   // krídlo otvorené o 90°
    for(const sd of[-1,1]){const fu=sd<0?lu-12:lu+T,eu2=sd<0?lu-12-22:lu+T+12;
      add(R(fu,fu+12,hv-25,hv+25),1020,1070,HK);                          // hranatá rozeta
      add(R(eu2,eu2+22,hv-150,hv+25),1034,1056,HK);                       // hranatá kľučka
      add(R(fu,fu+12,hv-25,hv+25),880,930,HK);}}                          // rozeta zámku
  return out;}
function isFull(it){const n=(it.name||"").toLowerCase();return it.type==="pantry"||it.kind==="fridge2"||/skri[nň]a|špajz|spajz|chladni|rúra|rura|trojuholn|kni[zž]nic/.test(n);}
function def3(it){const n=(it.name||"").toLowerCase();
  if(it.kind==="lamp"){const v=it.variant;return v==="lin"?[1900,40]:v==="spot"?[CEIL-10,10]:v==="bollard"?[0,600]:v==="floor"?[0,1650]:v==="table"?[750,450]:v==="wall"?[1750,180]:v==="ceil"?[CEIL-90,90]:v==="strip"?[1480,12]:v==="stripup"?[1000,12]:v==="ring"?[60,10]:v==="spotp"?[CEIL-120,120]:v==="track"?[CEIL-270,270]:v==="plin"?[CEIL-50,50]:v==="read"?[1000,300]:v==="desk"?[800,450]:[1700,250];}
  if(it.kind==="decor"){const v=it.variant;return v==="rug"?[0,10]:v==="blind"?[1300,1150]:v==="art"?[1250,700]:v==="books"?[450,90]:v==="pillow"?[450,160]:[750,380];}
  if(it.kind==="plant"){const v=it.variant;return v==="small"?[750,350]:v==="sans"?[0,900]:v==="ficus"?[0,1800]:v==="olive"?[0,1600]:v==="areca"?[0,1700]:[0,1300];}
  if(it.kind==="curtain"||it.kind==="curtain2")return[0,CEIL];
  if(it.kind==="radiator")return it.variant==="h"?[150,600]:it.variant==="t"?[150,1400]:[150,1800];
  if(it.kind==="bidet")return[250,160];
  if(it.kind==="bathtub")return[0,600];
  if(it.kind==="basin")return[0,850];
  if(it.kind==="bench")return[0,450];
  if(it.kind==="tallcab")return[500,1600];
  if(it.kind==="ac")return[2120,300];
  if(it.kind==="acout")return[0,560];
  if(it.kind==="storebox")return[0,(SBOX[it.model]||[])[3]||1050];
  if(isFull(it))return[0,CEIL];
  if(it.kind==="tv")return[600,950];
  if(it.kind==="predstena")return[0,1200];
  if(it.kind==="wc")return[250,170];
  if(it.kind==="niche")return[1200,160];
  if(/zrkadlov/.test(n))return[1200,CEIL-1200];
  if(it.kind==="mirror")return[900,1000];
  if(it.kind==="shower")return[0,0];
  if(it.kind==="sink")return[0,850];
  if(it.kind==="bed")return[0,400];
  if(/vaj[ií]čk/.test(n))return[0,1910];
  if(it.kind==="stool")return[0,650];
  if(it.kind==="spa"||/v[ií]rivk/.test(n))return[0,900];
  if(/drez/.test(n))return[885,25];
  if(/varn/.test(n))return[900,12];
  if(/linka|umýva[čc]k|umyvack|ostrov/.test(n))return[0,900];
  if(/konferen/.test(n))return[0,400];
  if(/tv stol/.test(n))return[0,450];
  if(/no[čc]n/.test(n))return[0,500];
  if(/stoli[čc]k/.test(n))return[0,850];
  if(/st[oô]l/.test(n))return[0,750];
  if(/poste[lľ]/.test(n))return[0,1000];
  if(/komod/.test(n))return[0,900];
  if(it.type==="L"||/seda[čc]k|gau[čc]/.test(n))return[0,750];
  if(it.kind==="set")return[0,750];
  if(/skrink/.test(n))return[0,900];
  return[0,750];}
function z3(it){return it.z3!=null?it.z3:def3(it)[0];}
function h3(it){return it.h3!=null?it.h3:def3(it)[1];}
function pantryShelves(it){const T=18,h=h3(it),dl=pDl(it),db=pDb(it),mT=Math.max(100,dl-T-5),mR=Math.max(100,db-T-5);
  if(it.psh)return{t:(it.psh.t||[]).map(q=>({z:q.z,d:Math.min(mT,Math.max(80,q.d))})),r:(it.psh.r||[]).map(q=>({z:q.z,d:Math.min(mR,Math.max(80,q.d))})),mT,mR};
  const zs=[];for(let zz=400;zz<h-300;zz+=380)zs.push(zz);return{t:zs.map(z=>({z,d:Math.min(mT,450)})),r:zs.map(z=>({z,d:Math.min(mR,450)})),mT,mR};}
function insetPoly(P,d){let A=0;for(let i=0;i<P.length;i++){const[a,b]=P[i],[c,e]=P[(i+1)%P.length];A+=a*e-c*b;}const sg=A>0?1:-1,N=P.length;
  return P.map((p,i)=>{const a=P[(i-1+N)%N],c=P[(i+1)%N],e1=[p[0]-a[0],p[1]-a[1]],e2=[c[0]-p[0],c[1]-p[1]],l1=Math.hypot(...e1)||1,l2=Math.hypot(...e2)||1,n1=[-e1[1]/l1*sg,e1[0]/l1*sg],n2=[-e2[1]/l2*sg,e2[0]/l2*sg],k=d/(1+n1[0]*n2[0]+n1[1]*n2[1]||1);return[p[0]+(n1[0]+n2[0])*k,p[1]+(n1[1]+n2[1])*k];});}
function isLinka(it){return it.type==="rect"&&/linka/i.test(it.name||"");}
const LTYPES=[["ceil","Stropné prisadené (opál)"],["pend","Závesné (zvon)"],["lin","Lineárne závesné"],["spotp","Prisadená bodovka"],["track","Lištový systém s reflektormi"],["plin","Prisadený LED profil"],["wall","Nástenné hore/dole"],["read","Nástenná lampička na čítanie"],["floor","Stojacia lampa"],["bollard","Záhradný stĺpik"],["table","Stolová lampa"],["desk","Pracovná lampa"],["strip","LED pás (pod skrinky)"],["stripup","LED pás svietiaci hore (za čelom)"],["ring","LED okolo postele (pod rámom)"],["spot","Zapustená bodovka (len do podhľadu)"]];
const LDEF={ceil:[450,450],pend:[300,300],lin:[1400,60],spotp:[90,90],track:[2000,40],plin:[2000,60],wall:[128,140],read:[250,120],bollard:[120,120],floor:[400,400],table:[240,240],desk:[220,220],strip:[1200,20],stripup:[1800,20],ring:[2200,1800],spot:[90,90]},LLIN=["lin","wall","strip","stripup","ring","track","plin","read"];
function h3Section(it){
  return `<section style="display:grid;gap:10px"><h2>Výška (3D)</h2>
      <div class="field"><label for="p-h3">Výška</label><div class="unit"><input type="number" id="p-h3" min="5" step="10" value="${Math.round(h3(it))}"></div></div>
      <div class="field"><label for="p-z3">Od zeme</label><div class="unit"><input type="number" id="p-z3" min="0" step="10" value="${Math.round(z3(it))}"></div></div>
      ${isLinka(it)?`<label class="check"><input type="checkbox" id="p-up" ${it.up!==false?"checked":""}> Horné skrinky 1500–2600 mm (hĺbka 350, pri stene)</label>`:""}
      <div class="row"><button id="p-ceil">Po strop (${CEIL})</button><button id="p-h3r">Predvolená</button>${cabUnits(it)?`<button id="p-front">Upraviť čelo v 3D</button>`:""}</div>
      ${cabUnits(it)&&!isLinka(it)?`<div class="field"><label for="p-fs">Čelo smerom</label><select id="p-fs">${[["","automaticky (od steny)"],["0","hore (v pôdoryse)"],["1","dole"],["2","vľavo"],["3","vpravo"]].map(([v,t])=>`<option value="${v}" ${String(it.fs??"")===v?"selected":""}>${t}</option>`).join("")}</select></div>`:""}
      ${it.kind==="curtain"?`<div class="field"><label for="p-cc">Farba látky</label><input type="color" id="p-cc" value="${it.cc||(it.variant==="zaclona"?"#f7f5f0":"#7c7368")}"></div>
      <div class="row">${(it.variant==="zaclona"?["#f7f5f0","#ece6da","#e3e3e0"]:["#7c7368","#4a4f57","#2f3236","#b9ab95","#8a6f5a","#5e6b5a"]).map(c=>`<button class="chip" data-cc="${c}" style="background:${c};width:34px;height:28px"></button>`).join("")}</div>
      <label class="check"><input type="checkbox" id="p-cl" ${(it.variant==="zaclona"?it.closed!==false:!!it.closed)?"checked":""}> Zatiahnuté (inak odhrnuté k stranám)</label>`:""}
      ${it.kind==="curtain2"?["zv","zc"].map(k=>{const c=curPart(it,k),nm=k==="zv"?"Záves (zatemňovací)":"Záclona",pal=k==="zc"?["#f7f5f0","#ece6da","#e3e3e0","#f3eee4"]:["#7c7368","#4a4f57","#2f3236","#b9ab95","#8a6f5a","#5e6b5a"];
        return `<h2 style="margin-top:6px">${nm}</h2><div class="row"><button data-ct="${k}">${c.open?"Zatiahnuť":"Odhrnúť"}</button><span class="muted">${c.open?"odhrnutý k stranám":"zatiahnutý"}</span></div>
        <div class="field"><label>Farba</label><input type="color" data-cf="${k}" value="${c.cc}"></div>
        <div class="row">${pal.map(x=>`<button class="chip" data-cp="${k}|${x}" style="background:${x};width:34px;height:28px"></button>`).join("")}</div>
        <div class="field"><label>Od zeme (spodný okraj)</label><div class="unit"><input type="number" min="0" step="5" data-cg="${k}" value="${c.gap}"></div></div>
        <div class="field"><label>Šírka vlny</label><div class="unit"><input type="number" min="40" step="10" data-cw="${k}" value="${c.pw}"></div></div>`;}).join("")+`<label class="check"><input type="checkbox" id="p-led" ${it.led?"checked":""}> Podsvietenie závesov (LED v strope v tvare koľajnice)</label><div class="field"><label>Ramená ďalej od ľavej steny o</label><div class="unit"><input type="number" min="0" step="10" id="p-cl0" value="${Math.round(it.clrL||0)}"></div></div><div class="field"><label>Ramená ďalej od pravej steny o</label><div class="unit"><input type="number" min="0" step="10" id="p-cl1" value="${Math.round(it.clrR||0)}"></div></div><div class="field"><label>Ramená U (za roh na bočné steny)</label><div class="unit"><input type="number" min="0" step="50" id="p-ret" value="${Math.round(it.ret||0)}"></div></div><p class="muted">Pri ramenách U sa odhrnutá látka zhrnie za roh na bočné steny a okno ostane celé voľné. 0 = rovná koľajnica.</p>`+`<p class="muted">V 3D klikni na záves alebo záclonu – otvorí sa / zatvorí. Odporúčaný odstup od zeme je 1 cm (0,5–2 cm), aby sa látka nešúchala, no nevidno pod ňou medzeru.</p>`:""}
      ${it.type==="tri"?(()=>{const n=triShelves(it),d=triDoors(it,n),TT=[["drevo","Drevo (dub)"],["sklo","Sklo v drevenom ráme"],["biela","Biele"],["kasmir","Kašmír"],["open","Bez dvierok (otvorené)"]];
        return `<h2 style="margin-top:6px">Dvierka (zhora nadol)</h2><div class="field"><label>Počet políc (políčok)</label><input type="number" min="2" max="12" step="1" id="t-ns" value="${n}"></div>`+
        d.map((x,i)=>`<div class="row" style="align-items:center;gap:6px"><span class="muted" style="min-width:58px">${i+1}. dvierka</span><select data-tdt="${i}">${TT.map(([v,l])=>`<option value="${v}" ${x.t===v?"selected":""}>${l}</option>`).join("")}</select><input type="number" min="1" max="${n}" data-tdn="${i}" value="${x.n}" style="width:56px" title="Koľko políčok zakrýva"><span class="muted">pol.</span>${d.length>1?`<button data-tdx="${i}" title="Odstrániť">✕</button>`:""}</div>`).join("")+
        `<div class="row"><button id="t-add">Pridať dvierka</button><button id="t-rst">Pôvodné</button></div><p class="muted">Číslo = koľko políčok dané dvierka zakrývajú. Posledné dvierka dorovnajú zvyšok.</p>`;})():""}
      ${it.type==="pantry"?(()=>{const PS=pantryShelves(it),grp=(k,nm,mx)=>`<div style="display:grid;gap:6px"><div class="muted" style="font-weight:600">${nm}</div>${PS[k].map((q,i)=>`<div class="row" style="flex-wrap:nowrap;gap:6px"><div class="unit" style="flex:1"><input type="number" step="10" aria-label="Výška od zeme" data-ps="${k}:${i}:z" value="${Math.round(q.z)}"></div><div class="unit" style="flex:1"><input type="number" step="10" aria-label="Hĺbka" data-ps="${k}:${i}:d" value="${Math.round(q.d)}"></div><button data-psdel="${k}:${i}" aria-label="Odstrániť policu">✕</button></div>`).join("")}<div class="muted" style="font-size:12px">ľavé pole = výška od zeme, pravé = hĺbka (max ${mx} mm)</div><button data-psadd="${k}">+ Polica</button></div>`;
        return `<section style="display:grid;gap:10px"><h3 style="margin:0">Police v špajzi</h3>${grp("t","Horná strana (pri hornej stene)",PS.mT)}${grp("r","Pravá strana (pri pravej stene)",PS.mR)}${it.psh?`<button id="ps-rst">Obnoviť predvolené police</button>`:""}</section>`;})():""}
      ${it.kind==="radiator"?`<div class="field"><label for="r-v">Typ</label><select id="r-v"><option value="v" ${it.variant!=="h"&&it.variant!=="t"?"selected":""}>Vertikálne rúrky (vysoký)</option><option value="t" ${it.variant==="t"?"selected":""}>Rebríkový (kúpeľňa)</option><option value="h" ${it.variant==="h"?"selected":""}>Horizontálne rúrky (pod okno)</option></select></div>
      <div class="field"><label for="r-c">Farba</label><select id="r-c">${[["#34373b","Antracit"],["#f2f2f0","Biela"],["#1c1c1e","Čierna"]].map(([v,l])=>`<option value="${v}" ${(it.rc||"#f2f2f0")===v?"selected":""}>${l}</option>`).join("")}</select></div>`:""}
      ${it.kind==="storebox"?`<div class="field"><label for="sb-m">Model</label><select id="sb-m">${SBOX.map((m,i)=>`<option value="${i}" ${it.model===i?"selected":""}>${m[0]} – ${m[1]/10}×${m[2]/10}×${m[3]/10} cm</option>`).join("")}</select></div><p class="muted">Rozmery sú približné, pred kúpou over na stránke predajcu.</p>`:""}
      ${it.kind==="acout"?`<label class="check"><input type="checkbox" id="ac-cv" ${it.cover!==false?"checked":""}> Kryt na klimatizáciu (antracit, 90 × 40 × 60 cm)</label>`:""}
      ${(isTable(it)||/konferen|stoli[čc]k/i.test(it.name||""))&&!/kancel/i.test(it.name||"")?`<div class="field"><label for="w-t">Odtieň dreva</label><select id="w-t"><option value="">Ako kuchyňa (podľa výberu hore)</option>${Object.entries(Object.assign({},WOODS,WOODX)).map(([k,v])=>`<option value="${k}" ${it.wt===k?"selected":""}>${v[0]}</option>`).join("")}</select></div>`:""}
      ${/stoli[čc]k/i.test(it.name||"")&&!/kancel/i.test(it.name||"")?`<div class="field"><label for="c-t">Typ stoličky</label><select id="c-t">${[["","Klasická (dub, sedák)"],["uph","Čalúnená (látka, drevené nohy)"],["garden","Záhradná (antracit hliník + výplet)"]].map(([v,l])=>`<option value="${v}" ${(it.ct||"")===v?"selected":""}>${l}</option>`).join("")}</select></div>${it.ct==="uph"?`<div class="field"><label for="c-f">Farba látky</label><input type="color" id="c-f" value="${it.fc||"#6b6157"}"></div>`:""}`:""}
      ${/komod/i.test(it.name||"")?`<label class="check"><input type="checkbox" id="v-on" ${it.vent?"checked":""}> Prekrytie radiátora (doska až k parapetu + mriežka)</label>${it.vent?`<div class="field"><label for="v-col">Mriežka</label><select id="v-col">${[["cierna","Čierna"],["antracit","Antracit"],["hlinik","Hliník (strieborná)"],["biela","Biela"]].map(([v,l])=>`<option value="${v}" ${(it.vent.col||"cierna")===v?"selected":""}>${l}</option>`).join("")}</select></div><div class="field"><label for="v-l">Dĺžka mriežky</label><div class="unit"><input type="number" id="v-l" min="200" step="10" value="${Math.round(it.vent.len||1200)}"></div></div><div class="field"><label for="v-w">Šírka mriežky</label><div class="unit"><input type="number" id="v-w" min="40" step="5" value="${Math.round(it.vent.w||120)}"></div></div><div class="field"><label for="v-d">Presah dosky</label><div class="unit"><input type="number" id="v-d" min="60" step="5" value="${Math.round(it.vent.d||150)}"></div></div>`:""}`:""}
      ${it.kind==="bed"?`<label class="check"><input type="checkbox" id="b-pl" ${it.pl!==false?"checked":""}> Zasadené rastliny (paradajky, šalát, cuketa, bazalka, rozmarín)</label>`:""}
      ${it.kind==="plant"?`<div class="field"><label for="p-pc">Farba kvetináča</label><input type="color" id="p-pc" value="${typeof it.pc==="string"?it.pc:(it.variant==="olive"?"#b5653b":it.variant==="sans"?"#2f3134":"#ece8e1")}"></div>`:""}
      ${it.kind==="lamp"?`<h2 style="margin-top:6px">Svietidlo</h2>
      <div class="field"><label for="l-v">Typ</label><select id="l-v">${LTYPES.map(([v,l])=>`<option value="${v}" ${(it.variant||"pend")===v?"selected":""}>${l}</option>`).join("")}</select></div>
      <div class="field"><label for="l-k">Farba svetla</label><select id="l-k">${[[2700,"2700 K – teplá (obývačka, spálňa)"],[3000,"3000 K – teplá biela (kuchyňa, kúpeľňa, chodba)"],[4000,"4000 K – neutrálna (práca, učenie)"]].map(([v,l])=>`<option value="${v}" ${lampK(it)===v?"selected":""}>${l}</option>`).join("")}</select></div>
      <div class="field"><label for="l-on">Zapnutie (realistické svetlo)</label><select id="l-on">${[["auto","Automaticky po zotmení"],["on","Zapnuté"],["off","Vypnuté"]].map(([v,l])=>`<option value="${v}" ${(it.off===undefined?"auto":it.off?"off":"on")===v?"selected":""}>${l}</option>`).join("")}</select></div>
      <p class="muted">Strop bez podhľadu: prisadené a závesné svietidlá, lišta s reflektormi, LED profil. Zapustené bodovky len do podhľadu.</p>`:""}
      <p class="muted">Strop je vo výške ${fmt(CEIL)} mm. „Od zeme" použi napr. pre zavesené skrinky alebo TV.</p></section>`;}
function bindH3(it,q){
  const hh=q('#p-h3'), zz=q('#p-z3'); if(!hh)return;
  const b=(el,fn)=>{el.addEventListener('focus',()=>push(),{once:true});el.addEventListener('input',()=>{const v=parseFloat(el.value);if(isFinite(v)&&v>=0){fn(v);changed(false);}});};
  b(hh,v=>{if(v>0)it.h3=v;}); b(zz,v=>{it.z3=v;});
  q('#p-ceil').onclick=()=>{push();it.z3=0;it.h3=CEIL;changed();};
  document.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{const k=b.dataset.ct;push();it[k]=Object.assign(curPart(it,k),{open:!curPart(it,k).open});changed();renderPanel();});
  document.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>{const[k,c]=b.dataset.cp.split("|");push();it[k]=Object.assign(curPart(it,k),{cc:c});changed();renderPanel();});
  for(const[a,f]of[["cf","cc"],["cg","gap"],["cw","pw"]])document.querySelectorAll(`[data-${a}]`).forEach(el=>{el.addEventListener('focus',()=>push(),{once:true});el.oninput=()=>{const k=el.dataset[a],v=f==="cc"?el.value:parseFloat(el.value);if(f!=="cc"&&!isFinite(v))return;it[k]=Object.assign(curPart(it,k),{[f]:v});changed(false);};});
  {const lc=q('#p-led');if(lc)lc.onchange=()=>{push();it.led=lc.checked;changed();};}
  for(const[id,k]of[['#p-cl0','clrL'],['#p-cl1','clrR']]){const el=q(id);if(el){el.addEventListener('focus',()=>push(),{once:true});el.oninput=()=>{const v=parseFloat(el.value);if(isFinite(v)&&v>=0){it[k]=v;changed(false);}};}}
  {const rt=q('#p-ret');if(rt){rt.addEventListener('focus',()=>push(),{once:true});rt.oninput=()=>{const v=parseFloat(rt.value);if(isFinite(v)&&v>=0){it.ret=v;changed(false);}};}}
  if(it.type==="tri"){const get=()=>triDoors(it,triShelves(it)).map(x=>({...x}));
    const ns=q('#t-ns');if(ns)ns.onchange=()=>{const v=Math.round(+ns.value);if(v>=2){push();it.ns=v;changed();renderPanel();}};
    document.querySelectorAll('[data-tdt]').forEach(el=>el.onchange=()=>{push();const d=get();d[+el.dataset.tdt].t=el.value;it.td=d;changed();renderPanel();});
    document.querySelectorAll('[data-tdn]').forEach(el=>el.onchange=()=>{const v=Math.round(+el.value);if(!(v>=1))return;push();const d=get();d[+el.dataset.tdn].n=v;it.td=d;changed();renderPanel();});
    document.querySelectorAll('[data-tdx]').forEach(el=>el.onclick=()=>{push();const d=get();const i=+el.dataset.tdx,r=d.splice(i,1)[0];(d[i]||d[i-1]).n+=r.n;it.td=d;changed();renderPanel();});
    const ad=q('#t-add');if(ad)ad.onclick=()=>{push();const d=get();const big=d.reduce((m,x,i)=>x.n>d[m].n?i:m,0);if(d[big].n<2)return;d[big].n--;d.splice(big+1,0,{n:1,t:"drevo"});it.td=d;changed();renderPanel();};
    const rs=q('#t-rst');if(rs)rs.onclick=()=>{push();delete it.td;delete it.ns;changed();renderPanel();};}
  if(it.type==="pantry"){const get=()=>{const PS=pantryShelves(it);return{t:PS.t.map(o=>({...o})),r:PS.r.map(o=>({...o}))};},setp=v=>{v.t.sort((a,b)=>a.z-b.z);v.r.sort((a,b)=>a.z-b.z);it.psh=v;changed();renderPanel();};
    panel.querySelectorAll('[data-ps]').forEach(el=>el.addEventListener('change',()=>{const[k,i,f]=el.dataset.ps.split(':');const v=get();v[k][+i][f]=Math.max(f==="z"?50:80,parseFloat(el.value)||0);push();setp(v);}));
    panel.querySelectorAll('[data-psdel]').forEach(el=>el.addEventListener('click',()=>{const[k,i]=el.dataset.psdel.split(':');const v=get();v[k].splice(+i,1);push();setp(v);}));
    panel.querySelectorAll('[data-psadd]').forEach(el=>el.addEventListener('click',()=>{const k=el.dataset.psadd,v=get(),L=v[k],last=L.length?Math.max(...L.map(o=>o.z)):100,dd=L.length?L[L.length-1].d:400;v[k].push({z:Math.min(h3(it)-150,last+350),d:dd});push();setp(v);}));
    const pr=q('#ps-rst');if(pr)pr.onclick=()=>{push();delete it.psh;changed();renderPanel();};}
  {const rv=q('#r-v');if(rv)rv.onchange=()=>{push();it.variant=rv.value;delete it.h3;delete it.z3;changed();renderPanel();};const rc=q('#r-c');if(rc)rc.onchange=()=>{push();it.rc=rc.value;changed();};}
  {const sm=q('#sb-m');if(sm)sm.onchange=()=>{const m=SBOX[+sm.value];push();const cx=it.x+it.w/2,cy=it.y+it.h/2,wide=it.w>=it.h;it.model=+sm.value;it.w=wide?m[1]:m[2];it.h=wide?m[2]:m[1];it.x=Math.round(cx-it.w/2);it.y=Math.round(cy-it.h/2);it.h3=m[3];it.name=m[0];changed();renderPanel();};}
  {const cv=q('#ac-cv');if(cv)cv.onchange=()=>{push();it.cover=cv.checked;changed();};}
  {const lv=q('#l-v');if(lv)lv.onchange=()=>{push();const cx=it.x+it.w/2,cy=it.y+it.h/2,vert=it.h>it.w,d=LDEF[lv.value]||[300,300];it.variant=lv.value;
      it.type=LLIN.includes(it.variant)?"rect":"circle";it.w=vert?d[1]:d[0];it.h=vert?d[0]:d[1];it.x=Math.round(cx-it.w/2);it.y=Math.round(cy-it.h/2);delete it.z3;delete it.h3;changed();renderPanel();};
   const lk=q('#l-k');if(lk)lk.onchange=()=>{push();it.k=+lk.value;changed();};
   const lo=q('#l-on');if(lo)lo.onchange=()=>{push();if(lo.value==="auto")delete it.off;else it.off=lo.value==="off";changed();};}
  {const wt=q('#w-t');if(wt)wt.onchange=()=>{push();if(wt.value)it.wt=wt.value;else delete it.wt;changed();};
   const ct=q('#c-t');if(ct)ct.onchange=()=>{push();if(ct.value)it.ct=ct.value;else delete it.ct;changed();renderPanel();};
   const cf=q('#c-f');if(cf){cf.addEventListener('focus',()=>push(),{once:true});cf.oninput=()=>{it.fc=cf.value;changed(false);};}
   {const vo=q('#v-on');if(vo)vo.onchange=()=>{push();if(vo.checked)it.vent={d:150,col:"cierna"};else delete it.vent;changed();};const vc=q('#v-col');if(vc)vc.onchange=()=>{push();it.vent=Object.assign({},it.vent,{col:vc.value});changed();};
    for(const[id,k,mn]of[['#v-l','len',200],['#v-w','w',40]]){const el=q(id);if(el){el.addEventListener('focus',()=>push(),{once:true});el.oninput=()=>{const v=parseFloat(el.value);if(v>=mn){it.vent=Object.assign({},it.vent,{[k]:v});changed(false);}};}}
    const vd=q('#v-d');if(vd){vd.addEventListener('focus',()=>push(),{once:true});vd.oninput=()=>{const v=parseFloat(vd.value);if(v>=60){it.vent=Object.assign({},it.vent,{d:v});changed(false);}};}}
   const bp=q('#b-pl');if(bp)bp.onchange=()=>{push();it.pl=bp.checked;changed();};}
  {const cc=q('#p-cc');if(cc){cc.addEventListener('focus',()=>push(),{once:true});cc.oninput=()=>{it.cc=cc.value;changed(false);};}
   document.querySelectorAll('[data-cc]').forEach(b=>b.onclick=()=>{push();it.cc=b.dataset.cc;changed();});
   const cl=q('#p-cl');if(cl)cl.onchange=()=>{push();it.closed=cl.checked;changed();};
   const pc=q('#p-pc');if(pc){pc.addEventListener('focus',()=>push(),{once:true});pc.oninput=()=>{it.pc=pc.value;changed(false);};}}
  {const fsl=q('#p-fs');if(fsl)fsl.onchange=()=>{push();if(fsl.value==='')delete it.fs;else it.fs=+fsl.value;changed();};}
  q('#p-h3r').onclick=()=>{push();delete it.z3;delete it.h3;changed();};
  const pf=q('#p-front');if(pf)pf.onclick=()=>openFront(it.id);
  const up=q('#p-up'); if(up)up.onchange=()=>{push();it.up=up.checked;changed();};
}
function rot2(it,P){const A=(it.ang||0)*Math.PI/180;if(!A)return P;const cx=it.x+it.w/2,cy=it.y+it.h/2,c=Math.cos(A),s=Math.sin(A);
  return P.map(([x,y])=>[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]);}
function rectP(it,lx,ly,lw,lh){return rot2(it,[[it.x+lx,it.y+ly],[it.x+lx+lw,it.y+ly],[it.x+lx+lw,it.y+ly+lh],[it.x+lx,it.y+ly+lh]]);}
function footP(it){
  if(it.type==="L"){const{w,h,d}=it,d2=it.d2??d;return rot2(it,[[0,0],[w,0],[w,d],[d2,d],[d2,h],[0,h]].map(([x,y])=>[it.x+(it.o===1||it.o===2?w-x:x),it.y+(it.o===2||it.o===3?h-y:y)]));}
  if(it.type==="pantry")return rot2(it,pLoc(it).map(([x,y])=>pOr(it,x,y)));
  if(it.type==="tri")return rot2(it,[[0,0],[it.w,0],[0,it.h]].map(([x,y])=>pOr(it,x,y)));
  return rectP(it,0,0,it.w,it.h);}
let XWALLS=[];
function nearWall(x,y,pad){for(const[wx,wy,ww,wh]of WALLS.concat(XWALLS))if(x>wx-pad&&x<wx+ww+pad&&y>wy-pad&&y<wy+wh+pad)return true;return false;}
const C3={cab:0xe4d9c6,wood:0xb98a5a,oak:0xc49a6c,brown:0xdfc195,top:0xf3f0ea,white:0xf4f2ee,core:0x2a2420,dark:0x2b2f36,black:0x141414,steel:0xb9c0c7,
  beige:0xc4b192,chrome:0xc9ced3,beige2:0xb39f80,linen:0xeee8de,green:0x6f9a4a,water:0x58a8d6,glass:0xeef3f4,egg:0x9a9a96,led:0xfff0c8,splash:0xe7ddcd};
const OPP=[1,0,3,2];
function lenOf(it,s){return s<2?it.w:it.h;} function depOf(it,s){return s<2?it.h:it.w;}
// pás od strany s: hĺbka d0..d1 smerom dnu, pozdĺž strany a0..a1
function sideR(it,s,d0,d1,a0,a1){const W=it.w,H=it.h;
  if(s===0)return rectP(it,a0,d0,a1-a0,d1-d0);if(s===1)return rectP(it,a0,H-d1,a1-a0,d1-d0);
  if(s===2)return rectP(it,d0,a0,d1-d0,a1-a0);return rectP(it,W-d1,a0,d1-d0,a1-a0);}
function backSide(it,pad){const S=[[it.w/2,-80],[it.w/2,it.h+80],[-80,it.h/2],[it.w+80,it.h/2]];
  for(let i=0;i<4;i++){const[[px,py]]=rot2(it,[[it.x+S[i][0],it.y+S[i][1]]]);if(nearWall(px,py,pad||60))return i;}return -1;}
const isTable=t=>t.type==="rect"&&(/st[oô]l/i.test(t.name||"")&&!/stoli[čc]k|tv stol|no[čc]n/i.test(t.name||""));
function towards(it,pred){let best=null,bd=1e12;const cx=it.x+it.w/2,cy=it.y+it.h/2;
  for(const t of items){if(t===it||!pred(t))continue;const d=Math.hypot(t.x+t.w/2-cx,t.y+t.h/2-cy);if(d<bd){bd=d;best=t;}}
  if(!best||bd>3500)return -1;const dx=best.x+best.w/2-cx,dy=best.y+best.h/2-cy;return Math.abs(dx)>Math.abs(dy)?(dx>0?3:2):(dy>0?1:0);}
// skrinka rozdelená na moduly (dvierka/zásuvky) s tmavou škárou
function cabinet(out,it,s,col,rows,o={}){
  const D=o.d1!=null?o.d1:depOf(it,s),d0=o.d0||0,L=lenOf(it,s),a0=o.a0||0,a1=o.a1!=null?o.a1:L,mod=o.mod||600,z0=o.z0!=null?o.z0:0;
  const n=Math.max(1,Math.round((a1-a0)/mod)),seg=(a1-a0)/n,g=4,top=rows[rows.length-1][1];
  out.push({P:sideR(it,s,d0+2,D-10,a0+3,a1-3),z:z0,h:top-z0-6,col:C3.core});
  for(let i=0;i<n;i++)for(const[r0,r1]of rows)out.push({P:sideR(it,s,d0,D,a0+i*seg+g/2,a0+(i+1)*seg-g/2),z:r0+g/2,h:r1-r0-g,col});}
const kitchenTall=n=>/chladni|špajz|spajz|rúra|rura|trojuholn/.test(n);
function triDoors(it,n){let d=Array.isArray(it.td)?it.td.map(x=>({n:Math.max(1,Math.round(+x.n||1)),t:x.t||"drevo"})):[{n:2,t:"drevo"},{n:3,t:"sklo"},{n:2,t:"drevo"}];
  if(!Array.isArray(it.td)&&n<5)d=[{n,t:"drevo"}];let sum=d.reduce((a,b)=>a+b.n,0);
  while(sum>n&&d.length){const l=d[d.length-1];if(l.n>1){l.n--;sum--;}else{d.pop();sum--;}}if(sum<n){if(d.length)d[d.length-1].n+=n-sum;else d=[{n,t:"open"}];}return d;}
function triShelves(it){const h=h3(it);return it.ns>0?Math.round(it.ns):Math.max(1,Math.round((h-36)/370));}
const SBOX=[["Ratanový box Granby 1000 l",1600,790,1050],["Keter Java 870 l (ratan, antracit)",1800,820,1000],["Keter Borneo 416 l (ratan)",1300,720,640],["Keter Comfy 270 l (ratan)",1170,570,580],["Keter Rattan 350 l (lavica)",1400,600,620],["Biohort StyleBox 210 – 990 l (tmavosivá metalíza)",2100,800,810,"metal"]];
const LINC={};function lin(h){if(typeof h==="string")h=parseInt(h.replace("#",""),16);return LINC[h]??(LINC[h]=new THREE.Color(h).convertSRGBToLinear().getHex());}
function parts3(it){
  const n=(it.name||"").toLowerCase(), z=z3(it), h=h3(it), out=[];
  const poly=(P,zz,hh,col,bev,o)=>out.push({P,z:zz,h:hh,col,bev,...(o||{})});
  if(it.kind==="lamp")return lampParts(it);
  if(it.kind==="plant")return plantParts(it);
  if(it.kind==="decor")return decorParts(it);
  if(it.kind==="curtain")return curtainParts(it);
  if(it.kind==="curtain2")return curtain2Parts(it);
  if(it.kind==="ac"){const C2=it.w>=it.h?[0,1]:[2,3],SS=[[it.w/2,-80],[it.w/2,it.h+80],[-80,it.h/2],[it.w+80,it.h/2]],s=C2.find(i=>{const[[px,py]]=rot2(it,[[it.x+SS[i][0],it.y+SS[i][1]]]);return nearWall(px,py,60);})??C2[0],L=lenOf(it,s),D=depOf(it,s);
    out.push({P:sideR(it,s,0,D,0,L),z:z+30,h:h-30,col:0xf6f6f4,bev:22});out.push({P:sideR(it,s,8,D-20,15,L-15),z,h:40,col:0xe9e9e7,bev:10});
    out.push({P:sideR(it,s,D-30,D-5,30,L-30),z:z+8,h:14,col:0x3a3d40});out.push({P:sideR(it,s,D+1,D+3,L-110,L-60),z:z+h-90,h:12,col:0x9ad0ff,emis:true});
    out.push({P:sideR(it,s,D-1,D+1,40,L-40),z:z+h-60,h:2,col:0xdedede});return out;}
  if(it.kind==="acout"){const s0=backSide(it,120),lg=it.w>=it.h?[0,1]:[2,3],s=lg.includes(s0)?s0:(it.fs!=null?it.fs:lg[0]),L=lenOf(it,s),D=depOf(it,s),fh=h-40;
    for(const a of[60,L-110])out.push({P:sideR(it,s,20,D-20,a,a+50),z,h:40,col:0x55585c});
    out.push({P:sideR(it,s,0,D,0,L),z:z+40,h:fh,col:0xe8e8e6,bev:8});
    const fx=L*0.4,c=mid(sideR(it,s,D,D+1,fx-1,fx+1)),th=[Math.PI,0,-Math.PI/2,Math.PI/2][OPP[s]];
    out.push({hcyl:[c[0],c[1],z+40+fh/2,Math.min(fh*0.42,L*0.3),6,th],col:0x2b2d30});
    {const R=Math.min(fh*0.42,L*0.3);for(let k=-4;k<=4;k++){const zz=z+40+fh/2+k*R/4.6,hw=Math.sqrt(Math.max(0,R*R-(k*R/4.6)**2));out.push({P:sideR(it,s,D,D+6,fx-hw,fx+hw),z:zz-3,h:6,col:0x9a9da1});}
      out.push({P:sideR(it,s,D,D+7,fx-R,fx+R),z:z+40+fh/2-3,h:6,col:0x9a9da1});}
    out.push({P:sideR(it,s,0,D,L*0.78,L-20),z:z+60,h:fh-40,col:0xd6d6d3});
    if(it.cover!==false){const K=0x0e0f11,cw=+it.cw||900,cd=+it.cd||400,chh=+it.ch||600,a0=(L-cw)/2,a1=a0+cw,d0=Math.min(0,D-cd+30),d1=d0+cd,T=25,sl=22,gp=24;
      for(const[a,b]of[[a0,a0+T],[a1-T,a1]])for(const[c,e]of[[d0,d0+T],[d1-T,d1]])out.push({P:sideR(it,s,c,e,a,b),z,h:chh,col:K});
      out.push({P:sideR(it,s,d0-15,d1+15,a0-15,a1+15),z:z+chh,h:18,col:K,bev:4});
      for(let zz=z+60;zz<z+chh-30;zz+=sl+gp){out.push({P:sideR(it,s,d1-14,d1-4,a0+T,a1-T),z:zz,h:sl,col:K});
        out.push({P:sideR(it,s,d0+T,d1-T,a0+4,a0+14),z:zz,h:sl,col:K});out.push({P:sideR(it,s,d0+T,d1-T,a1-14,a1-4),z:zz,h:sl,col:K});}
      out.push({P:sideR(it,s,d1-T,d1,a0,a1),z,h:40,col:K});}
    return out;}
  if(it.kind==="storebox"){const s0=backSide(it,150),lg=it.w>=it.h?[0,1]:[2,3],s=lg.includes(s0)?s0:lg[0],L=lenOf(it,s),D=depOf(it,s);
    if((SBOX[it.model]||[])[4]==="metal"){ // Biohort StyleBox: oceľové steny s vertikálnymi rebrami, hliníkové veko, dvojkrídlové dvere vpredu
      const M=0x2f3236,Md=0x26282b,A=0x3b3e42,ft=35,lt=45,bt=z+ft,bh=h-ft-lt;
      out.push({P:sideR(it,s,0,D,0,L),z:bt,h:bh,col:M,metal:true});
      for(const a of[40,L-90])for(const b of[40,D-90])out.push({P:sideR(it,s,b,b+50,a,a+50),z,h:ft,col:0x222326});
      // rebrá na bokoch a zadnej stene
      for(let a=100;a<D-60;a+=110){out.push({P:sideR(it,s,a,a+22,-6,0),z:bt+20,h:bh-40,col:Md});out.push({P:sideR(it,s,a,a+22,L,L+6),z:bt+20,h:bh-40,col:Md});}
      // predné dvojkrídlové dvere s rebrami
      const g=8,dl=(L-60-g)/2;for(const d0 of[30,30+dl+g]){out.push({P:sideR(it,s,D,D+14,d0,d0+dl),z:bt+25,h:bh-50,col:M,metal:true});
        for(let a=d0+70;a<d0+dl-50;a+=110)out.push({P:sideR(it,s,D+14,D+20,a,a+22),z:bt+70,h:bh-140,col:Md});}
      for(const a of[30+dl-60,30+dl+g+30])out.push({P:sideR(it,s,D+14,D+34,a,a+30),z:bt+bh/2-70,h:140,col:0x1d1e20,bev:4});
      out.push({P:sideR(it,s,D-2,D+30,24,L-24),z:bt+bh-28,h:6,col:Md});
      // veko z hliníka s presahom a zaoblenou hranou
      out.push({P:sideR(it,s,-12,D+40,-15,L+15),z:z+h-lt,h:lt,col:A,bev:10,metal:true});
      out.push({P:sideR(it,s,D+20,D+40,L/2-40,L/2+40),z:z+h-lt-30,h:30,col:0x1d1e20});
      return out;}
    out.push({P:sideR(it,s,0,D,0,L),z,h:h-70,col:"rattan"});
    out.push({P:sideR(it,s,-10,D+15,-10,L+10),z:z+h-70,h:70,col:"rattan",bev:10});
    out.push({P:sideR(it,s,-12,D+17,-12,L+12),z:z+h-72,h:6,col:0x2b2c2e});
    for(const a of[60,L-110])out.push({P:sideR(it,s,15,D-15,a,a+50),z:z-1,h:20,col:0x2b2c2e});
    for(const a of[-30,L])out.push({P:sideR(it,s,D*0.35,D*0.65,a,a+30),z:z+h-260,h:40,col:0x2b2c2e});
    return out;}
  if(it.kind==="radiator"){const C2=it.w>=it.h?[0,1]:[2,3],SS=[[it.w/2,-80],[it.w/2,it.h+80],[-80,it.h/2],[it.w+80,it.h/2]],s=C2.find(i=>{const[[px,py]]=rot2(it,[[it.x+SS[i][0],it.y+SS[i][1]]]);return nearWall(px,py,60);})??C2[0],L=lenOf(it,s),D=depOf(it,s),C=it.rc?parseInt(String(it.rc).slice(1),16):0xf2f2f0,tw=28,gp=18;
    if(it.variant==="t"){const tw2=24; // rebríkový radiátor: 2 zvislé stĺpiky + priečky v skupinách
      for(const a of[15,L-15-tw2])out.push({P:sideR(it,s,D-62,D-62+tw2,a,a+tw2),z,h,col:C,bev:6,gloss2:true});
      for(let zz=z+50,k=0;zz<z+h-30;k++){out.push({P:sideR(it,s,D-58,D-42,15,L-15),z:zz,h:16,col:C,bev:5});zz+=(k%6===5)?120:52;}
      for(const a of[15,L-15-tw2])for(const zz of[z+140,z+h-160])out.push({P:sideR(it,s,0,D-62,a+4,a+tw2-4),z:zz,h:20,col:0xd9d9d6});
      return out;}
    if(it.variant==="h"){const n=Math.max(2,Math.floor((h+gp)/(tw+gp))),z0=z+(h-(n*tw+(n-1)*gp))/2;
      for(let k=0;k<n;k++)out.push({P:sideR(it,s,D-75,D-5,40,L-40),z:z0+k*(tw+gp),h:tw,col:C,bev:6});
      out.push({P:sideR(it,s,D-80,D-10,0,45),z,h,col:C,bev:6});out.push({P:sideR(it,s,D-80,D-10,L-45,L),z,h,col:C,bev:6});
      for(const a of[120,L-120])for(const zz of[z+60,z+h-90])out.push({P:sideR(it,s,0,D-75,a-15,a+15),z:zz,h:30,col:0x2a2c2f});
      out.push({cyl:[...mid(sideR(it,s,D-45,D-43,20,22)),11,z-110,110],col:0xb9bec3});out.push({cyl:[...mid(sideR(it,s,D-45,D-43,L-22,L-20)),11,z-110,110],col:0xb9bec3});return out;}
    const n=Math.max(2,Math.floor((L+gp)/(tw+gp))),x0=(L-(n*tw+(n-1)*gp))/2;
    for(let k=0;k<n;k++){const a=x0+k*(tw+gp);out.push({P:sideR(it,s,D-75,D-5,a,a+tw),z:z,h,col:C,bev:6,gloss2:true});}
    out.push({P:sideR(it,s,D-70,D-10,x0,L-x0),z:z+25,h:45,col:C,bev:6});out.push({P:sideR(it,s,D-70,D-10,x0,L-x0),z:z+h-70,h:45,col:C,bev:6});
    for(const zz of[z+200,z+h-200])for(const a of[x0+40,L-x0-40])out.push({P:sideR(it,s,0,D-70,a-15,a+15),z:zz,h:30,col:0x2a2c2f});
    out.push({cyl:[...mid(sideR(it,s,D-40,D-38,x0+15,x0+17)),11,z-110,110],col:0xb9bec3});out.push({cyl:[...mid(sideR(it,s,D-40,D-38,L-x0-17,L-x0-15)),11,z-110,110],col:0xb9bec3});
    return out;}
  if(it.kind==="predstena"){const P0=footP(it),TC=it.tc==="floral"?"floral":it.tc?(String(it.tc).startsWith("wood:")?it.tc:lin(it.tc)):"wet",zt=z+h;
    // pásy obkladu ako vrstvy na sebe (žiadne prekrývajúce sa plochy → nebliká); pás až po vrch nechá 3 mm svetlý vrch poličky
    const BS=Array.isArray(it.band)&&it.band.length?(typeof it.band[0]==="number"?[it.band]:it.band):[],DK=lin(it.bc||0x141110),L=[];
    for(const[b0,b1]of BS){const q0=Math.max(b0,z),q1=Math.min(b1,zt);if(q1>q0)L.push([q0,q1>=zt-1?zt-3:q1]);}L.sort((a,b)=>a[0]-b[0]);
    let cur=z;for(const[q0,q1]of L){if(q0>cur)out.push({P:P0,z:cur,h:q0-cur,col:TC});if(q1>q0)out.push({P:P0,z:q0,h:q1-q0,col:DK});cur=Math.max(cur,q1);}
    if(zt>cur)out.push({P:P0,z:cur,h:zt-cur,col:TC});return out;}
  if(it.kind==="niche"||it.kind==="wc"){const s0=backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s),Wd=0xdfc195;
    if(it.kind==="niche"){const T=18;poly(sideR(it,s,0,D,0,L),z,T,Wd);poly(sideR(it,s,0,D,0,L),z+h-T,T,Wd);poly(sideR(it,s,0,D,0,T),z,h,Wd);poly(sideR(it,s,0,D,L-T,L),z,h,Wd);poly(sideR(it,s,0,10,0,L),z,h,Wd);return out;}
    const B=mid(sideR(it,s,0,1,L/2-1,L/2+1)),F=mid(sideR(it,s,D-1,D,L/2-1,L/2+1)),fx=F[0]-B[0],fy=F[1]-B[1],fl=Math.hypot(fx,fy)||1;
    out.push({wcbowl:[B[0],B[1],Math.atan2(fx/fl,fy/fl),z,L,D]});
    const PL=it.fpc?parseInt(String(it.fpc).slice(1),16):0x141414,PB=it.fpc?0xaeb4ba:0x2a2a2a;poly(sideR(it,s,1,7,L/2-123,L/2+123),920,164,PL);poly(sideR(it,s,7,10,L/2-112,L/2-4),935,134,PB);poly(sideR(it,s,7,10,L/2+4,L/2+112),935,134,PB);return out;}
  if(it.kind==="slidewr"){const s0=it.bs!=null?+it.bs:backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s),AL=lin(0xc3c8cc),GL=lin(it.gc||0xe9e1cf),BD=it.bdc?lin(it.bdc):"wood:wenge",WH=lin(0xf2f0eb),sb=18,
      BANDS=Array.isArray(it.bands)?it.bands:[[600,840],[1010,1250]];
    poly(sideR(it,s,0,D-70,sb,L-sb),z,h,lin(0xe6e0d4));                                   // korpus
    poly(sideR(it,s,0,D,0,sb),z,h,WH);poly(sideR(it,s,0,D,L-sb,L),z,h,WH);              // biele bočnice
    poly(sideR(it,s,0,D,sb,L-sb),z+h-60,60,WH);poly(sideR(it,s,D-62,D-2,sb,L-sb),z+h-90,30,AL); // horný vence a koľajnica
    poly(sideR(it,s,D-62,D-2,sb,L-sb),z,12,AL);                                      // spodná koľajnica
    const W2=(L-2*sb)/2+15,st=26,dv=12,zt=z+h-92,zb=z+14;
    for(const[a0,a1,d0,d1]of[[sb,sb+W2,D-30,D-8],[L-sb-W2,L-sb,D-58,D-36]]){
      poly(sideR(it,s,d0,d1,a0,a0+st),zb,zt-zb,AL);poly(sideR(it,s,d0,d1,a1-st,a1),zb,zt-zb,AL);poly(sideR(it,s,d0,d1,a0,a1),zb,40,AL);poly(sideR(it,s,d0,d1,a0,a1),zt-30,30,AL);
      const cuts=[zb+40];for(const[b0,b1]of BANDS)cuts.push(z+b0,z+b1);cuts.push(zt-30);
      for(let k=0;k<cuts.length-1;k++){const q0=cuts[k]+(k?dv/2:0),q1=cuts[k+1]-(k<cuts.length-2?dv/2:0);poly(sideR(it,s,d0+5,d1-5,a0+st,a1-st),q0,q1-q0,k%2?BD:GL);
        if(k<cuts.length-2)poly(sideR(it,s,d0+2,d1-2,a0+st,a1-st),cuts[k+1]-dv/2,dv,AL);}}
    return out;}
  if(it.kind==="bench"){const lg=it.w>=it.h,s=lg?0:2,L=lenOf(it,s),D=depOf(it,s),TK=it.bc?parseInt(String(it.bc).slice(1),16):"wood:teak",t=32,n=Math.max(3,Math.round(D/55));
    for(const a of[0,L-t])poly(sideR(it,s,0,D,a,a+t),z,h,TK);
    for(let i=0;i<n;i++){const d0=i*D/n+4,d1=(i+1)*D/n-4;poly(sideR(it,s,d0,d1,0,L),z+h-24,24,TK);poly(sideR(it,s,d0,d1,t,L-t),z+110,20,TK);}
    return out;}
  if(it.kind==="tallcab"){const s0=backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s),WG=it.wd||"wood:wenge",AL=0xc3c8cc,fr=Array.isArray(it.doors)?it.doors:[0.53,0.15],g=3;
    poly(sideR(it,s,0,D-19,0,L),z,h,WG);
    const zA=z+h-h*fr[0],zB=zA-h*fr[1];
    for(const[q0,q1,hz]of[[zA,z+h,zA+50],[zB,zA,zB+50],[z,zB,zB-150]]){poly(sideR(it,s,D-19,D,g,L-g),q0+g,q1-q0-2*g,WG);poly(sideR(it,s,D,D+22,L-75,L-60),hz,16,AL,3);poly(sideR(it,s,D,D+22,L-150,L-60),hz,16,AL,3);}
    return out;}
  if(it.kind==="basin"){const s0=backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s),WG=it.wd||"wood:wenge",AL=0xc3c8cc,cz=+it.cz||380,ct=z+h-150,cd=D-50,ci=25;
    poly(sideR(it,s,0,cd-18,ci,L-ci),cz,ct-cz,WG);poly(sideR(it,s,cd-18,cd,ci+2,L-ci-2),cz+2,ct-cz-4,WG);    // skrinka + čelo zásuvky
    poly(sideR(it,s,cd,cd+14,L*0.18,L*0.82),ct-62,18,AL,3);                                                       // dlhá úchytka
    poly(sideR(it,s,0,D,0,L),ct,150,C3.white,22,{fin:"ceramic"});poly(sideR(it,s,90,D-55,60,L-60),z+h-2,3,0xe3e7ea); // keramické umývadlo
    poly(sideR(it,s,30,60,L/2-18,L/2+18),z+h,140,C3.chrome);poly(sideR(it,s,30,170,L/2-11,L/2+11),z+h+120,22,C3.chrome);return out;}
  if(it.kind==="bidet"){const s0=backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s),B=mid(sideR(it,s,0,1,L/2-1,L/2+1)),F=mid(sideR(it,s,D-1,D,L/2-1,L/2+1)),fx=F[0]-B[0],fy=F[1]-B[1],fl=Math.hypot(fx,fy)||1;
    out.push({wcbowl:[B[0],B[1],Math.atan2(fx/fl,fy/fl),z,L,D]});poly(sideR(it,s,45,75,L/2-15,L/2+15),z+159,110,C3.chrome);poly(sideR(it,s,45,165,L/2-10,L/2+10),z+250,18,C3.chrome);return out;}
  if(it.kind==="bathtub"){const s0=backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s),PC=it.pc?(String(it.pc).startsWith("wood:")?it.pc:lin(it.pc)):"wood:wenge",t=20,rim=55,dep=380;
    // obklad vane (panel) – 4 strany, vnútri biela vaňa zapustená 50 mm pod lem
    poly(sideR(it,s,0,t,0,L),z,h-40,PC);poly(sideR(it,s,D-t,D,0,L),z,h-40,PC);poly(sideR(it,s,t,D-t,0,t),z,h-40,PC);poly(sideR(it,s,t,D-t,L-t,L),z,h-40,PC);
    poly(sideR(it,s,rim,D-rim,rim,L-rim),z+h-dep,dep-50,C3.white,0,{fin:"ceramic"});
    for(const R of[sideR(it,s,0,rim,0,L),sideR(it,s,D-rim,D,0,L),sideR(it,s,rim,D-rim,0,rim),sideR(it,s,rim,D-rim,L-rim,L)])poly(R,z+h-40,40,C3.white,0,{fin:"ceramic"});
    const fa=it.fa!=null?+it.fa:L/2;for(const da of[-60,60])poly(sideR(it,s,0,30,fa+da-18,fa+da+18),z+h+122,36,C3.chrome,8);poly(sideR(it,s,26,66,fa-110,fa+110),z+h+120,40,C3.chrome,16);poly(sideR(it,s,40,175,fa-12,fa+12),z+h+104,22,C3.chrome,6);return out;}
  if(it.type==="circle"){const r=it.w/2,cx=it.x+r,cy=it.y+r;
    if(/vaj[ií]čk/.test(n)){out.push({eggchair:[cx,cy,r,z,h]});}
    else if(it.kind==="stool"){const sz=Math.max(400,h-280);for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2;out.push({cyl:[cx+Math.cos(a)*r*0.62,cy+Math.sin(a)*r*0.62,16,z,sz],col:C3.oak});}
      out.push({cyl:[cx,cy,r*0.8,z+sz,55],col:C3.beige,round:true});
      out.push({P:[[cx-r*0.7,cy-r*0.85],[cx+r*0.7,cy-r*0.85],[cx+r*0.7,cy-r*0.7],[cx-r*0.7,cy-r*0.7]],z:z+sz+150,h:130,col:C3.beige,bev:20});}
    else if(/v[ií]rivk/.test(n)){out.push({spa:[cx,cy,r,z,h]});}
    else out.push({cyl:[cx,cy,r,z,h],col:C3.cab});
    return out;}
  if(it.type==="L"&&/skri/.test(n)){const U=cabUnits(it);if(U)return cabParts(it,U,out,poly);}
  if(it.type==="L"&&!/linka/.test(n)){ // sedačka typu Lutario: béžová ženilka, voľné operadlové vankúše
    const o=it.o||0,{w,h:H,d}=it,b=Math.min(220,d*0.28),seat=Math.min(420,h-150);
    const M=(x,y)=>[it.x+(o===1||o===2?w-x:x),it.y+(o===2||o===3?H-y:y)],R=(x,y,ww,hh)=>rot2(it,[M(x,y),M(x+ww,y),M(x+ww,y+hh),M(x,y+hh)]);
    poly(footP({...it,d:d}),z,70,C3.dark);
    poly(R(0,0,w,b),z+70,h-70,C3.beige2,30);poly(R(0,b,b,H-b),z+70,h-70,C3.beige2,30);
    const run=(len,fn)=>{const k=Math.max(1,Math.round(len/850)),sg=len/k;for(let i=0;i<k;i++)fn(i*sg,sg);};
    run(w-b,(a,sg)=>{poly(R(b+a+6,b,sg-12,d-b),z+70,seat-70,C3.beige,40);poly(R(b+a+15,b,sg-30,170),z+seat,Math.max(150,h-seat-40),C3.beige,55);});
    run(H-d,(a,sg)=>{poly(R(b,d+a+6,d-b,sg-12),z+70,seat-70,C3.beige,40);poly(R(b,d+a+15,170,sg-30),z+seat,Math.max(150,h-seat-40),C3.beige,55);});
    if(it.deco!==false){const A=hx3(it.acc,0x9aa58f),B=hx3(it.acc2,0xc48f6e),Cw=hx3(null,0xefe9df); // ozdobné vankúše a prehoz
      poly(R(b+185,b+175,430,120),z+seat,380,A,55);poly(R(b+560,b+185,380,110),z+seat,330,Cw,50);poly(R(w-470,b+175,430,120),z+seat,380,B,55);
      if(H-d>900){poly(R(b+175,H-480,120,430),z+seat,380,A,55);poly(R(b+175,d+60,d-b-200,330),z+seat,16,B,7);}}
    return out;}
  if(it.type==="tri"){const T=18,PL=0,W=it.w,H=it.h,KS=0xcdc5bb,Wd=C3.brown,Lp=P=>rot2(it,P.map(([x,y])=>pOr(it,x,y))); // korpus v kašmíre, otvorená časť zvnútra dub
    const tri=Lp([[0,0],[W,0],[0,H]]),n=it.ns>0?Math.round(it.ns):Math.max(1,Math.round((h-PL-T)/370)),st=(h-PL-T)/n,za=z+PL,zd=z+h,segs=triDoors(it,n),opn=[];
    {let top=n;for(const sg of segs){const bot=top-sg.n,z1=top>=n?zd:za+top*st,z0=bot<=0?za:za+bot*st;top=bot;if(sg.t==="open")opn.push([z0,z1]);}}
    const inO=zz=>opn.some(([a,b])=>zz>=a-T&&zz<=b+T);
    poly(Lp([[0,0],[W,0],[W-W*T/H,T],[0,T]]),z+PL,h-PL,KS);poly(Lp([[0,T],[T,T],[T,H-H*T/W],[0,H]]),z+PL,h-PL,KS);
    for(const[a,b]of opn){poly(Lp([[T,T],[W-W*T/H,T],[W-W*(T+3)/H,T+3],[T+3,T+3]]),a,b-a,Wd);poly(Lp([[T,T+3],[T+3,T+3],[T+3,H-H*(T+3)/W],[T,H-H*T/W]]),a,b-a,Wd);}
    poly(tri,z+PL,T,inO(z+PL)?Wd:KS);poly(tri,z+h-T,T,inO(z+h-T)?Wd:KS);
    {const tin=Lp([[T,T],[W-W*T/H-4,T],[T,H-H*T/W-4]]);for(let i=1;i<n;i++){const zz=z+PL+i*st-T/2;poly(tin,zz,T,inO(zz)?Wd:KS);}}
    {const L=Math.hypot(W,H),dx=-W/L,dy=H/L,nx=H/L,ny=W/L,gp=2,g=22,F=45;
      const qq=(o0,o1,u0,u1)=>Lp([[W+dx*u0-nx*o0,dy*u0-ny*o0],[W+dx*u1-nx*o0,dy*u1-ny*o0],[W+dx*u1-nx*o1,dy*u1-ny*o1],[W+dx*u0-nx*o1,dy*u0-ny*o1]]);
      const D=qq(-19,0,g,L-g),pt=(o,u)=>Lp([[W+dx*u-nx*o,dy*u-ny*o]])[0],P0=pt(-19,g),P1=pt(-19,L-g),Pn=pt(-29,g);let top=n;
      for(let si=0;si<segs.length;si++){const sg=segs[si],bot=top-sg.n,z1=top>=n?zd:za+top*st,z0=bot<=0?za:za+bot*st;top=bot;
        const a=z0+gp,b=z1-gp;if(sg.t==="open"||b-a<20)continue;const MC=sg.t==="biela"?0xf4f2ee:sg.t==="kasmir"?KS:Wd,
          mv={k:`${it.id}|tri|${si}`,t:"door",piv:[P0[0],0,P0[1]],ax:[0,1,0],far:[P1[0],0,P1[1]],n:[(Pn[0]-P0[0])/10,(Pn[1]-P0[1])/10],ang:100},pp=(P,zz,hh,col,x)=>out.push({P,z:zz,h:hh,col,mv,...x});
        if(sg.t==="sklo"){pp(D,a,F,Wd);pp(D,b-F,F,Wd);pp(qq(-19,0,g,g+F),a,b-a,Wd);pp(qq(-19,0,L-g-F,L-g),a,b-a,Wd);pp(qq(-12,-7,g+F,L-g-F),a+F,b-a-2*F,C3.glass,{glass:true});}
        else pp(D,a,b-a,MC);}}
    return out;}
  if(it.type==="pantry"){ // rohová špajza až po zem bez sokla; dvierka na šikmej strane ku kuchyni (pánty pri chladničke), vnútri police
    const W=it.w,H=it.h,KS=0xcdc5bb,T=18,Lp=P=>rot2(it,P.map(([x,y])=>pOr(it,x,y))),Ploc=pLoc(it),N=Ploc.length,Pw=Lp(Ploc);
    let A2=0;for(let i=0;i<N;i++){const[a,b]=Ploc[i],[c,e]=Ploc[(i+1)%N];A2+=a*e-c*b;}const sg=A2>0?1:-1;
    const db=pDb(it),dl=pDl(it),A=[W-db,H],B=[0,dl],isDiag=(p,q)=>(Math.abs(p[0]-A[0])<1&&Math.abs(p[1]-A[1])<1&&Math.abs(q[0]-B[0])<1&&Math.abs(q[1]-B[1])<1);
    for(let i=0;i<N;i++){const p=Ploc[i],q=Ploc[(i+1)%N];if(isDiag(p,q))continue;const ex=q[0]-p[0],ey=q[1]-p[1],l=Math.hypot(ex,ey)||1,nx=-ey/l*sg*T,ny=ex/l*sg*T;
      poly(Lp([p,q,[q[0]+nx,q[1]+ny],[p[0]+nx,p[1]+ny]]),z,h,KS);}
    poly(Pw,z,T,KS);poly(Pw,z+h-T,T,KS);
    {const PS=pantryShelves(it),cw=Math.min(it.cw||0,W-20),ch=Math.min(it.ch||0,H-20),xe=cw>0?W-cw-2:W-T-2,ys=cw>0?ch+2:T+2,R=(x0,y0,x1,y1)=>Lp([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);
     for(const q of PS.t)poly(R(T+2,T+2,xe,T+q.d),z+q.z-T/2,T,KS); // horná strana (pri hornej stene v pôdoryse)
     for(const q of PS.r)poly(R(W-T-q.d,ys,W-T-2,H+(it.ext||0)-T-2),z+q.z-T/2+0.5,T,KS);} // pravá strana
    {const ex=B[0]-A[0],ey=B[1]-A[1],l=Math.hypot(ex,ey),ux=ex/l,uy=ey/l,inx=-uy*sg,iny=ux*sg,gp=3,
       q4=(o0,o1,u0,u1)=>Lp([[A[0]+ux*u0+inx*o0,A[1]+uy*u0+iny*o0],[A[0]+ux*u1+inx*o0,A[1]+uy*u1+iny*o0],[A[0]+ux*u1+inx*o1,A[1]+uy*u1+iny*o1],[A[0]+ux*u0+inx*o1,A[1]+uy*u0+iny*o1]]),
       pt=(o,u)=>Lp([[A[0]+ux*u+inx*o,A[1]+uy*u+iny*o]])[0],P0=pt(0,gp),P1=pt(0,l-gp),Pn=pt(-10,gp),
       mv={k:`${it.id}|pantry`,t:"door",piv:[P0[0],0,P0[1]],ax:[0,1,0],far:[P1[0],0,P1[1]],n:[(Pn[0]-P0[0])/10,(Pn[1]-P0[1])/10],ang:100};
     out.push({P:q4(0,19,gp,l-gp),z:z+gp,h:h-2*gp,col:KS,mv});}
    return out;}
  if(it.type!=="rect"){poly(footP(it),z,h,C3.wood);return out;}
  if(it.kind==="tv"){const cand=it.w<it.h?[2,3]:[0,1],s=cand.find(i=>{const S=[[it.w/2,-150],[it.w/2,it.h+150],[-150,it.h/2],[it.w+150,it.h/2]][i];const[[px,py]]=rot2(it,[[it.x+S[0],it.y+S[1]]]);return nearWall(px,py,80);})??cand[0],L=lenOf(it,s),D=depOf(it,s),t=Math.min(D,45);
    poly(sideR(it,s,0,t*0.5,L*0.25,L*0.75),z+h*0.2,h*0.6,0x1a1b1d);poly(sideR(it,s,t*0.4,t,0,L),z,h,0x16171a);
    out.push({P:sideR(it,s,t,t+1.5,8,L-8),z:z+8,h:h-28,col:0x07080a,gloss:true});poly(sideR(it,s,t-2,t+2,L/2-40,L/2+40),z+2,10,0x3a3c40);return out;}
  if(it.kind==="mirror"){poly(footP(it),z,h,0x2b2b2b);return out;}
  if(it.kind==="bed"){poly(footP(it),z,h,"wood:teak");poly(rectP(it,40,40,it.w-80,it.h-80),z,h+8,0x23180f);if(it.pl===false)return out;
    const top=z+h+8,lng=it.w>=it.h,L=lng?it.w:it.h,D=lng?it.h:it.w,P=(a,d)=>lng?[it.x+a,it.y+d]:[it.x+d,it.y+a];let sd=(it.id||"b").split("").reduce((q,c)=>q*31+c.charCodeAt(0),3)>>>0;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
    const G=[0x12300c,0x173a10,0x0f2a09,0x1d4214];const lf=(x,y,zz,rx,ry,rz,a,t,c)=>out.push({ell:[x,y,zz,rx,ry,rz,a,t],col:c});
    const plants=it.pv?String(it.pv).split(","):(L>=1800?["tom","sal","cuk","baz","roz"]:["sal","baz","roz","tom"]);const seg=(L-120)/plants.length;
    plants.forEach((pk,i)=>{const a0=60+i*seg,ac=a0+seg/2;
      if(pk==="tom"){for(const dd of[D*0.3,D*0.7]){const[x,y]=P(ac,dd);out.push({cyl:[x,y,8,top,1300],col:0x9b7a52});
        for(let k=0;k<34;k++){const an=rnd()*6.28,r=40+rnd()*110,zz=top+120+rnd()*1100;lf(x+Math.cos(an)*r,y+Math.sin(an)*r,zz,42,9,28,an,0.5,G[k%4]);}
        for(let k=0;k<5;k++){const an=rnd()*6.28,r=50+rnd()*80;out.push({ell:[x+Math.cos(an)*r,y+Math.sin(an)*r,top+400+rnd()*700,24,24,24,0,0],col:k%3?0xc8321e:0xe0a028});}}}
      else if(pk==="sal"){for(let r=0;r<2;r++)for(let c=0;c<Math.max(1,Math.floor(seg/220));c++){const[x,y]=P(a0+110+c*220,D*(0.3+r*0.4));for(let k=0;k<9;k++){const an=k/9*6.28;lf(x+Math.cos(an)*45,y+Math.sin(an)*45,top+60,70,22,45,an,0.5,k%2?0x3a6e1a:0x2c5c14);}lf(x,y,top+80,40,40,40,0,0,0x5a9030);}}
      else if(pk==="cuk"){const[x,y]=P(ac,D/2);for(let k=0;k<9;k++){const an=k/9*6.28;lf(x+Math.cos(an)*170,y+Math.sin(an)*170,top+220,180,18,150,an,0.35,G[k%4]);}out.push({ell:[x+60,y,top+60,90,35,35,0.5,0],col:0x1a3a12});}
      else if(pk==="baz"){for(let c=0;c<3;c++){const[x,y]=P(a0+seg*(0.2+c*0.3),D*(0.3+(c%2)*0.4));for(let k=0;k<12;k++)lf(x+(rnd()-0.5)*90,y+(rnd()-0.5)*90,top+60+rnd()*200,35,14,25,rnd()*6,0.4,0x184812);}}
      else{const[x,y]=P(ac,D/2);for(let k=0;k<40;k++){const an=rnd()*6.28,r=rnd()*140;out.push({ell:[x+Math.cos(an)*r,y+Math.sin(an)*r,top+150+rnd()*350,8,120,8,an,(rnd()-0.5)*0.6],col:k%2?0x26381f:0x1f301a});}}});
    return out;}
  const s0=backSide(it,60),s=s0<0?0:s0,f=OPP[s],L=lenOf(it,s),D=depOf(it,s);
  const BK=0x050505;
  if(it.kind==="shower"){ // walk-in: plochá vanička, sklo podľa pôdorysu (30 mm až 70 % dĺžky), čierna sprchová batéria
    poly(rectP(it,it.w*0.82-350,it.h*0.72-20,700,40),z,3,0x8f969c);poly(rectP(it,it.w*0.82-340,it.h*0.72-6,680,12),z+3,1,0x2a2c2f);
    if(it.variant==="L"){const FR=C3.chrome;out.push({P:rectP(it,30,it.h-18,it.w-60,10),z:z+h,h:2000,col:C3.glass,glass:true});out.push({P:rectP(it,8,30,10,it.h-48),z:z+h,h:2000,col:C3.glass,glass:true});
      poly(rectP(it,4,it.h-22,it.w-26,18),z+h+1980,20,FR);poly(rectP(it,4,4,18,it.h-26),z+h+1980,20,FR);poly(rectP(it,it.w-30,it.h-22,22,18),z+h,2000,FR);poly(rectP(it,4,4,18,18),z+h,2000,FR);}
    else{const gx0=30,gx1=it.w*0.7;out.push({P:rectP(it,gx0,8,gx1-gx0,10),z:z+h,h:2050,col:C3.glass,glass:true});
    poly(rectP(it,gx0,4,gx1-gx0,18),z+h+1990,20,BK);poly(rectP(it,gx0-4,4,24,18),z+h,2000,BK);}
    let k=-1;if(it.mk!=null)k=+it.mk;else for(const i of[2,3,1]){const S=[[it.w/2,-80],[it.w/2,it.h+80],[-80,it.h/2],[it.w+80,it.h/2]][i];const[[px,py]]=rot2(it,[[it.x+S[0],it.y+S[1]]]);if(nearWall(px,py,80)){k=i;break;}}if(k<0)k=2;
    if(it.variant==="L"){const Lk=lenOf(it,k),a=it.mxa!=null?+it.mxa:Lk-350,mz=z+h+(+it.mz||1000),CH=C3.chrome; // nástenná termostatická batéria (len batéria, bez tyče)
      for(const da of[-115,115])poly(sideR(it,k,0,34,a+da-22,a+da+22),mz-22,44,CH,8);
      poly(sideR(it,k,30,76,a-150,a+150),mz-21,42,CH,18);
      for(const da of[-178,148])poly(sideR(it,k,24,82,a+da,a+da+30),mz-32,64,CH,12);
      poly(sideR(it,k,40,66,a+60,a+86),mz-70,50,CH,6);
      {const r=it.rla!=null?+it.rla:a-360,z0=z+h+700,z1=z+h+2000; // posuvná tyč s ručnou sprchou (vľavo od batérie)
       for(const zz of[z0,z1-40])poly(sideR(it,k,0,48,r-16,r+16),zz,40,CH,8);
       poly(sideR(it,k,36,62,r-13,r+13),z0+10,z1-z0-20,CH,10);
       poly(sideR(it,k,30,80,r-28,r+28),z+h+1520,60,CH,10);                     // posuvný držiak
       poly(sideR(it,k,70,100,r+20,r+50),z+h+1480,240,CH,12);                   // rúčka
       poly(sideR(it,k,80,112,r+5,r+125),z+h+1720,150,CH,40);}                  // hlavica
      return out;}
    const MX=BK;const Lk=lenOf(it,k),c=Lk/2;
    poly(sideR(it,k,35,65,c-15,c+15),z+h+950,1200,MX);poly(sideR(it,k,15,75,c-70,c+70),z+h+1000,110,MX);
    poly(sideR(it,k,35,255,c-10,c+10),z+h+2130,20,MX);poly(sideR(it,k,75,355,c-140,c+140),z+h+2110,12,MX);
    poly(sideR(it,k,45,85,c+120,c+150),z+h+1150,260,MX);return out;}
  if(it.kind==="sink"&&it.x+it.w/2<8000){cabinet(out,it,s,C3.brown,[[z+h-480,z+h-30]],{z0:z+h-480,mod:L});poly(footP(it),z+h-30,30,C3.white,6,{fin:"ceramic"});
    poly(sideR(it,s,110,D-50,70,L-70),z+h-1,3,0xdfe3e6);poly(sideR(it,s,25,55,L/2-16,L/2+16),z+h,210,BK);poly(sideR(it,s,25,170,L/2-11,L/2+11),z+h+190,20,BK);return out;}
  if(it.kind==="sink"){ // podľa PDF: drevená závesná skrinka s 2 šuflíkmi, drevená doska, biele umývadlo na doske, držiak na uterák
    const zt=z+h-30,WD=it.wd?parseInt(String(it.wd).slice(1),16):0xdfc195,FC=it.wd?C3.chrome:BK;poly(sideR(it,s,0,12,0,L),zt-470,470,0x2a2420);poly(sideR(it,s,0,D-20,0,15),zt-470,470,0x2a2420);poly(sideR(it,s,0,D-20,L-15,L),zt-470,470,0x2a2420);poly(sideR(it,s,0,D-20,0,L),zt-470,15,0x2a2420);
    {const Fp=mid(sideR(it,s,D-1,D,L/2-1,L/2+1)),Bp=mid(sideR(it,s,D-21,D-20,L/2-1,L/2+1)),nl=Math.hypot(Fp[0]-Bp[0],Fp[1]-Bp[1])||1,N=[(Fp[0]-Bp[0])/nl,(Fp[1]-Bp[1])/nl];
     [[zt-468,230],[zt-234,230]].forEach(([zz,hh],i)=>{const mv={k:`${it.id}|sink|${i}`,t:"drawer",n:N,dist:Math.max(200,(D-40)*0.75)},pp=(P,a,b,col)=>out.push({P,z:a,h:b,col,mv});
       pp(sideR(it,s,D-20,D,3,L-3),zz,hh,WD);const BX=0xe6e4e0,e0=40,e1=D-21,a=30,b=L-30,zb=zz+25,top=zz+(i===1?hh-60:hh-40);
       pp(sideR(it,s,e0,e1,a,b),zb,12,BX);pp(sideR(it,s,e0,e1,a,a+12),zb,top-zb,BX);pp(sideR(it,s,e0,e1,b-12,b),zb,top-zb,BX);pp(sideR(it,s,e0,e0+12,a,b),zb,top-zb,BX);});}
    poly(sideR(it,s,0,D,0,L),zt,30,it.wd?C3.white:WD,it.wd?6:0,it.wd?{fin:"ceramic"}:undefined);const bw=Math.min(600,L-120),bd=Math.min(380,D-60);
    poly(sideR(it,s,D/2-bd/2+20,D/2+bd/2+20,L/2-bw/2,L/2+bw/2),zt+30,130,C3.white,10,{fin:"ceramic"});poly(sideR(it,s,D/2-bd/2+45,D/2+bd/2-5,L/2-bw/2+25,L/2+bw/2-25),zt+158,4,0xe9ecee);
    poly(sideR(it,s,40,70,L/2-15,L/2+15),zt+30,260,FC);poly(sideR(it,s,40,170,L/2-10,L/2+10),zt+270,18,FC);
    poly(sideR(it,s,D+18,D+30,80,L-80),zt-80,12,(it.wd?C3.chrome:C3.steel));for(const a of[80,L-92])poly(sideR(it,s,D-2,D+30,a,a+12),zt-80,12,(it.wd?C3.chrome:C3.steel));return out;}
  if(/drez/.test(n)){ // zapustený granitový drez s hĺbkou 200 mm + batéria
    {const zt=z+15,B=0x2b2c2e,dep=200,t=8;poly(sideR(it,s,90,D-70,60,L-60),zt-dep,10,0x232426);
      poly(sideR(it,s,90,90+t,60,L-60),zt-dep,dep,B);poly(sideR(it,s,D-70-t,D-70,60,L-60),zt-dep,dep,B);poly(sideR(it,s,90,D-70,60,60+t),zt-dep,dep,B);poly(sideR(it,s,90,D-70,L-60-t,L-60),zt-dep,dep,B);
      out.push({cyl:[...mid(sideR(it,s,(90+D-70)/2-1,(90+D-70)/2+1,L/2-1,L/2+1)),35,zt-dep+10,2],col:0x8a8f94});
      const sc=mid(sideR(it,s,(90+D-70)/2-1,(90+D-70)/2+1,L/2-1,L/2+1)),PV=0xe9eaea; // sifón: odtok, fľaškový sifón, rúra do steny
      out.push({cyl:[...sc,20,zt-dep-150,150],col:PV});out.push({cyl:[...sc,34,zt-dep-260,130],col:PV});poly(sideR(it,s,-60,(90+D-70)/2,L/2-19,L/2+19),zt-dep-190,38,PV);
      for(const dx of[-150,150])out.push({cyl:[...mid(sideR(it,s,-60,10,L/2+dx-1,L/2+dx+1)),14,zt-dep-120,60],col:C3.steel});}
    const fx=L/2,top=z+25;const FB=0x161617;poly(sideR(it,s,40,80,fx-20,fx+20),top,320,FB);poly(sideR(it,s,40,280,fx-14,fx+14),top+300,26,FB);poly(sideR(it,s,250,280,fx-14,fx+14),top+200,110,FB);poly(sideR(it,s,45,75,fx+20,fx+90),top+250,14,FB);
    return out;}
  if(/varn/.test(n)){ // indukcia s odsávaním v strede dosky
    poly(footP(it),z,8,0x0d0d0f);const cx=it.x+it.w/2,cy=it.y+it.h/2;
    poly(sideR(it,s,40,D-40,L/2-55,L/2+55),z+8,3,0x3b3f45);for(let k=1;k<6;k++)poly(sideR(it,s,40+k*(D-80)/6-4,40+k*(D-80)/6+4,L/2-50,L/2+50),z+11,2,0x15171a);
    for(const[ax,ad]of[[L*0.22,D*0.3],[L*0.22,D*0.7],[L*0.78,D*0.3],[L*0.78,D*0.7]]){const P=sideR(it,s,ad-1,ad+1,ax-1,ax+1);const px=(P[0][0]+P[2][0])/2,py=(P[0][1]+P[2][1])/2;out.push({cyl:[px,py,Math.min(L,D)*0.15,z+8,2],col:0x4a4d52});out.push({cyl:[px,py,Math.min(L,D)*0.13,z+8,3],col:0x0d0d0f});}
    return out;}
  if(/umýva[čc]k|umyvack/.test(n)&&items.some(o=>isLinka(o)&&inPoly(it.x+it.w/2,it.y+it.h/2,footP(o),0)))return out;
  if(/umýva[čc]k|umyvack/.test(n)){const ST=0xbfc4c9,RK=0x8d939a,Q=(d0,d1,a0,a1,zz,hh,col)=>poly(sideR(it,s,d0,d1,a0,a1),zz,hh,col); // integrovaná umývačka: nerezová vaňa, 2 koše, ostrekovacie ramená
    Q(20,34,20,L-20,z+110,h-180,ST);Q(20,D-40,20,32,z+110,h-180,ST);Q(20,D-40,L-32,L-20,z+110,h-180,ST);Q(20,D-40,20,L-20,z+100,12,ST);Q(20,D-40,20,L-20,z+h-82,12,ST);Q(D-40,D-25,20,L-20,z+100,h-170,0x2a2c2f);
    for(const[zb,hb]of[[z+170,150],[z+470,120]]){Q(45,D-60,40,L-40,zb,4,RK);for(let k=1;k<9;k++){const a=40+k*(L-80)/9;Q(45,D-60,a,a+4,zb,4,RK);}
      Q(45,49,40,L-40,zb,hb,RK);Q(D-64,D-60,40,L-40,zb,hb,RK);Q(45,D-60,40,44,zb,hb,RK);Q(45,D-60,L-44,L-40,zb,hb,RK);
      for(let k=0;k<5;k++){const a=80+k*(L-160)/4;Q(70+k*0,D-90,a,a+3,zb,hb*0.75,RK);}}
    {const th=[Math.PI,0,-Math.PI/2,Math.PI/2][OPP[s]];for(let k=0;k<4;k++){const dd=120+k*85,q=mid(sideR(it,s,dd,dd+1,L/2-1,L/2+1));out.push({hcyl:[q[0],q[1],z+180+100,100,6,th],col:0xf4f4f2});}}
    Q(D/2-12,D/2+12,60,L-60,z+140,10,0x9ca2a8);Q(D/2-12,D/2+12,60,L-60,z+440,10,0x9ca2a8);Q(60,D-70,50,L-50,z+h-150,10,RK);
    return out;}
  {const U=cabUnits(it);if(U)return cabParts(it,U,out,poly);}
  if((isTable(it)||/konferen/.test(n))&&/z[áa]hrad/.test(n)){const W="wood:"+(it.wt||"teak"),t=35,sl=Math.round(it.w/90),K=0x2b2d30;
    for(let k=0;k<sl;k++){const a=k*it.w/sl+4,b=(k+1)*it.w/sl-4;poly(rectP(it,a,0,b-a,it.h),z+h-t,t,W,3);}
    poly(rectP(it,30,30,it.w-60,40),z+h-t-60,60,W);poly(rectP(it,30,it.h-70,it.w-60,40),z+h-t-60,60,W);
    for(const[lx,ly]of[[30,30],[it.w-90,30],[30,it.h-90],[it.w-90,it.h-90]])poly(rectP(it,lx,ly,60,60),z,h-t,W,4);return out;}
  if(isTable(it)||/konferen/.test(n)){const t=/konferen/.test(n)?30:40,W="wood:"+(it.wt||""),K=0x1f2123;poly(footP(it),z+h-t,t,W,6);
    if(/konferen/.test(n)){poly(rectP(it,40,40,it.w-80,it.h-80),z+60,20,W,4);for(const[lx,ly]of[[25,25],[it.w-55,25],[25,it.h-55],[it.w-55,it.h-55]])poly(rectP(it,lx,ly,30,30),z,h-t,K);return out;}
    const l=60,i=70;for(const[lx,ly]of[[i,i],[it.w-i-l,i],[i,it.h-i-l],[it.w-i-l,it.h-i-l]])poly(rectP(it,lx,ly,l,l),z,h-t,W,4);
    poly(rectP(it,i,i+15,it.w-2*i,30),z+h-t-80,80,W);poly(rectP(it,i,it.h-i-45,it.w-2*i,30),z+h-t-80,80,W);return out;}
  if(/stoli[čc]k/.test(n)&&(it.ct==="garden"||/z[áa]hrad/.test(n))){const ff=towards(it,isTable),fr=ff<0?f:ff,bs=OPP[fr],Lc=lenOf(it,bs),Dc=depOf(it,bs),sz=z+440,K=0x111214,R=0x6f6a62;
    for(const[a,dd]of[[30,30],[Lc-55,30],[30,Dc-55],[Lc-55,Dc-55]])poly(sideR(it,bs,dd,dd+25,a,a+25),z,sz-z,K);
    poly(sideR(it,bs,30,Dc-30,30,Lc-30),sz-30,30,K);for(let k=0;k<7;k++){const d0=45+k*(Dc-90)/7;poly(sideR(it,bs,d0,d0+(Dc-90)/7-8,40,Lc-40),sz-8,10,R);}
    for(const a of[30,Lc-55])poly(sideR(it,bs,30,55,a,a+25),sz,400,K);poly(sideR(it,bs,30,55,30,Lc-30),sz+370,30,K);
    for(let k=0;k<6;k++)poly(sideR(it,bs,36,48,55,Lc-55),sz+60+k*52,14,R);
    for(const a of[20,Lc-45])poly(sideR(it,bs,30,Dc-40,a,a+25),sz+200,25,K);return out;}
  if(/stoli[čc]k/.test(n)&&(it.ct==="uph"||(!it.ct&&/[čc]al[úu]n/.test(n)))){const ff=towards(it,isTable),fr=ff<0?f:ff,bs=OPP[fr],Lc=lenOf(it,bs),Dc=depOf(it,bs),sz=z+460,top=Math.max(sz+330,z+h),W="wood:"+(it.wt||""),F=it.fc?parseInt(String(it.fc).slice(1),16):0x6b6157;
    for(const[a,dd,dx]of[[40,Dc-70,0],[Lc-70,Dc-70,0],[40,40,0],[Lc-70,40,0]])poly(sideR(it,bs,dd,dd+30,a,a+30),z,sz-z-60,W,4);
    poly(sideR(it,bs,25,Dc-20,25,Lc-25),sz-70,90,F,30);poly(sideR(it,bs,20,95,25,Lc-25),sz,top-sz,F,35);return out;}
  if(/stoli[čc]k/.test(n)){ // stolička: nohy z dubu, čalúnený sedák a operadlo, otočená k stolu
    const ff=towards(it,isTable),fr=ff<0?f:ff,bs=OPP[fr],Lc=lenOf(it,bs),Dc=depOf(it,bs),sz=z+440,top=Math.max(sz+200,z+h),off=/kancel/.test(n);
    const wood=off?C3.dark:C3.oak,pad=off?0x3a3f47:C3.beige;
    if(off){out.push({cyl:[it.x+it.w/2,it.y+it.h/2,it.w*0.42,z,40],col:C3.dark});out.push({cyl:[it.x+it.w/2,it.y+it.h/2,30,z+40,sz-z-40],col:C3.steel});}
    else for(const[a,dd]of[[20,20],[Lc-55,20],[20,Dc-55],[Lc-55,Dc-55]])poly(sideR(it,bs,dd,dd+35,a,a+35),z,sz-z,wood);
    poly(sideR(it,bs,15,Dc-10,15,Lc-15),sz,55,pad,18);
    if(!off)for(const a of[20,Lc-55])poly(sideR(it,bs,20,55,a,a+35),sz,top-sz,wood);
    poly(sideR(it,bs,15,65,15,Lc-15),Math.max(sz+120,top-210),190,pad,22);return out;}
  if(/poste[lľ]/.test(n)){ // čalúnená posteľ Velo: béžová, vysoké čelo s pásmi, úložný rám
    const hs=s0<0?2:s0,Lb=lenOf(it,hs),Db=depOf(it,hs),hb=90,fr=330,mt=200,hh=Math.max(fr+mt+100,h);
    poly(sideR(it,hs,hb,Db,0,Lb),z,fr,C3.beige,25);poly(sideR(it,hs,hb+15,Db-25,25,Lb-25),z+fr,mt,C3.linen,45);
    const k=Math.max(3,Math.round(Lb/280)),sg=Lb/k;for(let i=0;i<k;i++)poly(sideR(it,hs,0,hb,i*sg+3,(i+1)*sg-3),z,hh,C3.beige,30);
    const np=Lb>1200?2:1,pw=Math.min(650,(Lb-120)/np-40);for(let i=0;i<np;i++){const c=Lb/(np*2)*(2*i+1);poly(sideR(it,hs,hb+40,hb+400,c-pw/2,c+pw/2),z+fr+mt,130,0xfbf9f5,55);}
    {const zt=z+fr+mt,A=hx3(it.acc,0x9aa58f),Dv=hx3(it.dv,0xf1ede6),Wt=hx3(null,0xfbf9f5); // prikrývka s prehnutým okrajom, prehoz, ozdobný vankúš
      poly(sideR(it,hs,hb+470,Db-12,6,Lb-6),zt-70,125,Dv,45);poly(sideR(it,hs,hb+420,hb+560,6,Lb-6),zt+30,50,Wt,22);
      poly(sideR(it,hs,Db*0.74,Db-70,2,Lb-2),zt+44,24,A,10);
      const pw2=Math.min(420,Lb*0.45);poly(sideR(it,hs,hb+300,hb+410,Lb/2-pw2/2,Lb/2+pw2/2),zt+95,300,A,50);}
    return out;}
  if(/krycia li[sš]ta/.test(n)){poly(footP(it),z,h,mcol(it.mat||"kasmir"));return out;} // dorez k stene v materiáli čiel
  poly(footP(it),z,h,C3.wood,Math.min(6,h/4));return out;}

/* ---------- čelá nábytku: dvierka, zásuvky, police, výrezy, spotrebiče ---------- */
const MATS={dub:[0xdfc195,"Drevo dub (vzorka)"],wenge:[0x4a3427,"Wenge (tmavé drevo)"],kasmir:[0xcdc5bb,"Kašmír šedá (Egger U702 PM)"],biela:[0xf4f2ee,"Biela matná"],cierna:[0x1d1e20,"Čierna matná"],antracit:[0x3a3d42,"Antracit matný"],zrkadlo:[0xb9c2c6,"Zrkadlo"]};
const CT={door:"Dvierka",drawer:"Zásuvka",pull:"Vysúvacie (celé čelo)",sink:"Pod drez: šuflík s košmi + vnútorný šuflík",fix:"Pevný panel",open:"Otvorené s policami",niche:"Výklenok (drevo + LED)",cut:"Výrez (prázdne)",app:"Spotrebič"};
const APPS={rura:"Rúra",mikro:"Mikrovlnka",umyvacka:"Umývačka (integrovaná, sklápa sa dole)",pracka:"Práčka"};
const mcol=m=>(MATS[m]||MATS.dub)[0];
// jednotky (časti) skrinky: s = zadná strana, d0..d1 hĺbka od zadnej strany (d1 = čelo), a0..a1 pozdĺž, z0..z1 výška
function cabUnits(it){if(it.type==="L"&&/skri/i.test(it.name||"")){const W=it.w,H=it.h,d=it.d,d2=it.d2??d,xf=it.o===1||it.o===2,yf=it.o===2||it.o===3,z=z3(it),h=h3(it);
    const A={key:"b",nm:"rameno pri stene ↔",s:yf?1:0,d0:0,d1:d,a0:xf?0:d2,a1:xf?W-d2:W,z0:z,z1:z+h,cat:"ward"},B={key:"c",nm:"rameno pri stene ↕",s:xf?3:2,d0:0,d1:d2,a0:yf?0:d,a1:yf?H-d:H,z0:z,z1:z+h,cat:"ward"};
    for(const[u,ac]of[[A,xf?A.a1:A.a0],[B,yf?B.a1:B.a0]]){const atC0=rev(u)?ac===u.a1:ac===u.a0;if(atC0)u.noL=1;else u.noR=1;}
    A.corner=[xf?W-d2:0,yf?H-d:0,d2,d];return[A,B];}
  if(it.type!=="rect"||it.kind)return null;const n=(it.name||"").toLowerCase(),z=z3(it),h=h3(it);
  if(!/tv stol|no[čc]n/.test(n)&&/drez|varn|umýva[čc]k|umyvack|st[oô]l|stoli|poste|seda/.test(n))return null;
  const s0=it.fs!=null?OPP[it.fs]:backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s);
  if(/linka/.test(n)&&!isFull(it)){const u=[{key:"b",nm:"spodné skrinky",s,d0:0,d1:D,a0:0,a1:L,z0:z,z1:z+h-40,cat:"base"}];
    if(it.up!==false&&z+h<1500)u.push({key:"u",nm:"horné skrinky",s,d0:0,d1:Math.min(350,D),a0:0,a1:L,z0:1500,z1:CEIL,cat:"upper"});return u;}
  if(/ostrov/.test(n)){const ov=towards(it,isTable),so=ov<0?OPP[s]:ov,Lo=lenOf(it,so),Do=depOf(it,so),OV=Math.min(150,Do-300);
    return[{key:"b",nm:"korpus",s:OPP[so],d0:OV,d1:Do,a0:40,a1:Lo-40,z0:z,z1:z+h-40,cat:"island"}];}
  if(kitchenTall(n))return[{key:"b",nm:"",s,d0:0,d1:D,a0:0,a1:L,z0:z,z1:z+h,cat:/rúra|rura/.test(n)?"oven":"tall"}];
  if(/zrkadlov/.test(n))return[{key:"b",nm:"",s,d0:0,d1:D,a0:0,a1:L,z0:z,z1:z+h,cat:"mirror"}];
  if(isFull(it))return[{key:"b",nm:"",s,d0:0,d1:D,a0:0,a1:L,z0:z,z1:z+h,cat:"ward"}];
  if(/komod|skrink|no[čc]n|tv stol/.test(n))return[{key:"b",nm:"",s,d0:0,d1:D,a0:0,a1:L,z0:z,z1:z+h,cat:/komod/.test(n)?"chest":"low"}];
  return null;}
function cols(W,mod,rows){const k=Math.max(1,Math.round(W/mod));return Array.from({length:k},(_,i)=>({w:W/k,rows:rows.map(r=>({...r,hinge:i%2?"r":"l",sh:r.sh?r.sh.slice():undefined}))}));}
function defFront(it,u){const W=u.a1-u.a0,H=u.z1-u.z0;let K=u.cat==="upper"?"kasmir":/oven|tall/.test(u.cat)?"kasmir":/kitchen|base|island/.test(u.cat)?"dub":"kasmir";if(it.mat&&MATS[it.mat])K=it.mat;
  const room=/ward|chest|low/.test(u.cat),DM=room?"kasmir":K;if(room)K="dub";
  const R=(h,t,x)=>({h,t,mat:DM,...x});let pl=60,rows;
  if(u.cat==="low"&&/no[čc]n/i.test(it.name||"")){const r=(H-60)/2;return{mat:K,pl:60,cols:[{w:W,rows:[R(r,"drawer"),R(H-60-r,"drawer")]}]};}
  if(u.cat==="base"){pl=100;const r=H-pl;rows=[R(r*0.31,"drawer"),R(r*0.35,"drawer"),R(r-r*0.31-r*0.35,"drawer")];return{mat:K,pl,cols:cols(W,600,rows)};}
  if(u.cat==="mirror"){const nh=Math.min(150,H/3);return{mat:"dub",pl:0,cols:cols(W,400,[R(nh,"niche",{mat:"dub"}),R(H-nh,"door",{mat:"zrkadlo"})])};}
  if(u.cat==="upper"){pl=0;return{mat:K,pl,cols:cols(W,600,[R(H,"door")])};}
  if(u.cat==="island"){pl=100; /* strana ku kuchyni: 2 stĺpce × 3 biele (kašmír) šuflíky so soklom; strana k obývačke je dubový panel až po zem */const r=H-pl,IM="kasmir",RI=(h,t)=>({h,t,mat:IM});return{mat:IM,pl,cols:cols(W,1000,[RI(r*0.31,"drawer"),RI(r*0.35,"drawer"),RI(r-r*0.31-r*0.35,"drawer")])};}
  if(u.cat==="oven"){pl=100;const a=Math.max(50,700-pl),rest=H-pl-a-600-400;return{mat:K,pl,cols:[{w:W,rows:[R(a,"drawer"),R(600,"app",{app:"rura"}),R(400,"app",{app:"mikro"}),R(Math.max(50,rest),"door",{hinge:"l"})]}]};}
  if(u.cat==="tall"&&/chladni/.test((it.name||"").toLowerCase())){pl=100;const r=H-pl;return{mat:K,pl,cols:[{w:W,rows:[R(740,"door",{hinge:"r"}),R(Math.min(1204,r-740-100),"door",{hinge:"r"}),R(Math.max(100,r-740-Math.min(1204,r-740-100)),"door",{hinge:"r"})]}]};}
  if(u.cat==="tall"){pl=100;const a=Math.min(H-pl-100,1750);return{mat:K,pl,cols:cols(W,600,[R(a,"door"),R(H-pl-a,"door")])};}
  if(u.cat==="wash"){pl=0;return{mat:"dub",pl,cols:[{w:W,rows:[R(900,"app",{app:"pracka",mat:"dub"}),R(Math.max(50,H-900),"door",{hinge:"l",mat:"dub"})]}]};}
  if(u.cat==="ward"){pl=60;const a=Math.min(H-pl-100,2040);return{mat:K,pl,cols:cols(W,500,[R(a,"door"),R(H-pl-a,"door")])};}
  if(u.cat==="chest"){pl=60;const r=(H-pl)/3;return{mat:K,pl,cols:cols(W,500,[R(r,"drawer"),R(r,"drawer"),R(r,"drawer")])};}
  return{mat:K,pl:60,cols:cols(W,500,[R(H-60,"door")])};}
function fitList(arr,key,tot){let s=arr.reduce((a,b)=>a+b[key],0);if(Math.abs(s-tot)<0.5)return;const last=arr[arr.length-1];
  if(last[key]+tot-s>=40)last[key]+=tot-s;else{const k=tot/s;arr.forEach(x=>x[key]*=k);}}
function getFront(it,u){let f=it.fr&&it.fr[u.key];if(!f||!f.cols||!f.cols.length)return defFront(it,u);
  f=JSON.parse(JSON.stringify(f));fitList(f.cols,"w",u.a1-u.a0);for(const c of f.cols)fitList(c.rows,"h",u.z1-u.z0-f.pl);return f;}
function ensureFront(it,key){const u=cabUnits(it).find(x=>x.key===key);if(!it.fr)it.fr={};it.fr[key]=getFront(it,u);return it.fr[key];}
// prevod "zľava pri pohľade spredu" (c) na os a
function rev(u){return u.s===1||u.s===2;}
function cR(it,u,c0,c1,d0,d1){const A=rev(u)?[u.a1-c1,u.a1-c0]:[u.a0+c0,u.a0+c1];return sideR(it,u.s,d0,d1,A[0],A[1]);}
function mid(P){return[(P[0][0]+P[2][0])/2,(P[0][1]+P[2][1])/2];}
function drezHoles(lk){const res=[],F=footP(lk);for(const d of items){if(d===lk||!/drez/i.test(d.name||"")||d.type!=="rect")continue;const c=[d.x+d.w/2,d.y+d.h/2];if(!inPoly(c[0],c[1],F,0))continue;
    const s0=backSide(d,60),s=s0<0?0:s0,L=lenOf(d,s),D=depOf(d,s);res.push(sideR(d,s,90,D-70,60,L-60));}return res;}
function cabParts(it,U,out,poly){const n=(it.name||"").toLowerCase(),z=z3(it),h=h3(it),T=18,FT=19,g=3;
  for(const u of U){const f=getFront(it,u),K=mcol(f.mat),W=u.a1-u.a0,zA=u.z0+f.pl,zB=u.z1,d0=u.d0,d1=u.d1,P=(c0,c1,e0,e1,za,zb,col,x)=>out.push({P:cR(it,u,c0,c1,e0,e1),z:za,h:zb-za,col,...x});
    // spotrebiče s otváraním: N = smer von z čiel, mvD = sklápacie dvierka (pánt dole), mvS = bočné dvierka (pánt vľavo / vpravo)
    const NRM=()=>{const cm=W/2,Fp=mid(cR(it,u,cm-0.5,cm+0.5,d1-0.5,d1)),Bp=mid(cR(it,u,cm-0.5,cm+0.5,d1-FT,d1-FT+0.5)),nl=Math.hypot(Fp[0]-Bp[0],Fp[1]-Bp[1])||1;return[(Fp[0]-Bp[0])/nl,(Fp[1]-Bp[1])/nl];};
    const mvD=(k,xa,xb,za,zt,df,ang)=>{const A0=mid(cR(it,u,xa,xa+0.5,df-0.5,df)),A1=mid(cR(it,u,xb-0.5,xb,df-0.5,df)),F=mid(cR(it,u,(xa+xb)/2-0.5,(xa+xb)/2+0.5,df-0.5,df));return{k,t:"door",piv:[A0[0],za,A0[1]],ax:[A1[0]-A0[0],0,A1[1]-A0[1]],far:[F[0],zt,F[1]],n:NRM(),ang};};
    const mvS=(k,ch,cf,df,ang)=>{const H=mid(cR(it,u,ch,ch+0.01,df-0.01,df)),Fr=mid(cR(it,u,cf,cf+0.01,df-0.01,df));return{k,t:"door",piv:[H[0],0,H[1]],ax:[0,1,0],far:[Fr[0],0,Fr[1]],n:NRM(),ang};};
    const HC=(cc,df,len,zc,r,col,x)=>{const q=mid(cR(it,u,cc-1,cc+1,df-len,df)),th=[Math.PI,0,-Math.PI/2,Math.PI/2][OPP[u.s]];out.push({hcyl:[q[0],q[1],zc,r,len,th],col,...x});};
    const HR=(cc,df,len,zc,ro,ri,col,x)=>{const q=mid(cR(it,u,cc-1,cc+1,df-len,df)),th=[Math.PI,0,-Math.PI/2,Math.PI/2][OPP[u.s]];out.push({hring:[q[0],q[1],zc,ro,ri,len,th],col,...x});};
    // práčka (predom plnená): biele telo, ovládací panel, dávkovač, gumená manžeta s bubnom, okrúhle dvierka s pántom vľavo
    const washer=(cw,x0,x1,z0,rh,d0,fw,k)=>{const ww=Math.min(600,cw-40),wd=Math.min(560,fw-d0-20),cc=(x0+x1)/2,hh=Math.min(850,rh-20),WH=0xf2f2f1,zc=z0+hh*0.42,R=Math.min(190,ww*0.31);
      P(cc-ww/2,cc+ww/2,fw-wd,fw,z0,z0+hh,WH,{bev:8});
      P(cc-ww/2+12,cc+ww/2-12,fw,fw+5,z0+hh-118,z0+hh-14,0xf7f7f6,{gloss:true});
      P(cc-ww/2+22,cc-ww/2+190,fw+5,fw+9,z0+hh-108,z0+hh-26,0xe6e6e5,{gloss:true});P(cc-ww/2+30,cc-ww/2+182,fw+9,fw+11,z0+hh-60,z0+hh-50,0xcfd0d1);
      P(cc+40,cc+150,fw+5,fw+6,z0+hh-92,z0+hh-48,0x15191d,{gloss:true});P(cc+60,cc+100,fw+6,fw+7,z0+hh-80,z0+hh-62,C3.led,{emis:true});
      HC(cc-45,fw+28,23,z0+hh-68,34,0xdcdedf,{metal:true});HC(cc-45,fw+30,3,z0+hh-68,6,0x3a3d40);
      for(let i=0;i<3;i++)HC(cc+170+i*0,fw+10,5,z0+hh-95+i*24,7,0xbfc2c5);
      P(cc-ww/2+12,cc+ww/2-12,fw,fw+3,z0+10,z0+70,0xe9e9e8);P(cc+ww/2-110,cc+ww/2-30,fw+3,fw+5,z0+20,z0+60,0xdadada); // sokel + servisná klapka (filter)
      HR(cc,fw+12,12,zc,R-8,R-40,0xe5e6e7);HC(cc,fw+6,6,zc,R-40,0x2e3033);HC(cc,fw+9,9,zc,R-62,0xaab0b6,{metal:true});HC(cc,fw+12,3,zc,R-120,0x7f868d,{metal:true});
      for(let i=0;i<3;i++){const a=i*2.094+0.4;P(cc+Math.cos(a)*(R-85)-12,cc+Math.cos(a)*(R-85)+12,fw+9,fw+20,zc+Math.sin(a)*(R-85)-12,zc+Math.sin(a)*(R-85)+12,0xc9ced3);}
      const df=fw+58,mv=mvS(k,cc-R,cc+R,df,115);
      HR(cc,df,44,zc,R,R-48,0xeef0f1,{mv,gloss:true});HR(cc,df-6,10,zc,R-46,R-62,0x9ea4aa,{mv,metal:true});HC(cc,df-20,10,zc,R-48,0xbfd0da,{mv,glass:true});HC(cc,df-34,16,zc,R-80,0xc5d4dd,{mv,glass:true});
      P(cc+R-56,cc+R-20,df,df+8,zc-40,zc+40,0xc9cdd1,{mv,gloss:true});};
    // vstavaná rúra (dvierka sklopné dole) a mikrovlnka (dvierka s pántom vľavo): dutina so smaltom, rošty, sklo
    const appliance=(ap,x0,x1,z0,z1,d0,d1,k)=>{const xa=x0+g/2,xb=x1-g/2,za=z0+g/2,zb=z1-g/2,fd=d1-FT,BK=0x111214,EN=0x24272b,GL=0x16191c,ST=C3.steel,df=d1+22;
      const box=(c0,c1,e0,e1,z0,z1,col,o)=>{P(c0,c1,e0,e0+6,z0,z1,col,o);P(c0,c0+6,e0,e1,z0,z1,col,o);P(c1-6,c1,e0,e1,z0,z1,col,o);P(c0,c1,e0,e1,z0,z0+6,col,o);P(c0,c1,e0,e1,z1-6,z1,col,o);};
      if(ap==="rura"){const zc=zb-96,cx0=xa+42,cx1=xb-42,cz0=za+46,cz1=zc-34,ce0=Math.max(d0+30,fd-540);
        P(xa,xb,fd-20,df-2,zc,zb,BK,{gloss:true});P((xa+xb)/2-70,(xa+xb)/2+70,df-2,df-1,zc+28,zc+66,0x0f2433,{gloss:true});P((xa+xb)/2-40,(xa+xb)/2-6,df-1,df,zc+40,zc+54,0xff9a3c,{emis:true});
        HC(xa+80,df+16,18,zc+48,24,ST,{metal:true});HC(xb-80,df+16,18,zc+48,24,ST,{metal:true});
        box(cx0,cx1,ce0,fd,cz0,cz1,EN);HC((xa+xb)/2,ce0+14,8,(cz0+cz1)/2,95,0x30343a); // ventilátor na zadnej stene
        for(const f of[0.3,0.58])P(cx0+8,cx1-8,ce0+20,fd-30,cz0+(cz1-cz0)*f,cz0+(cz1-cz0)*f+4,ST,{metal:true});
        P(cx0+12,cx1-12,ce0+30,fd-40,cz0+(cz1-cz0)*0.3+4,cz0+(cz1-cz0)*0.3+22,0x3a3d41); // plech
        P(xa,cx0,fd-20,fd,za,zc,BK);P(cx1,xb,fd-20,fd,za,zc,BK);P(cx0,cx1,fd-20,fd,za,cz0,BK);P(cx0,cx1,fd-20,fd,cz1,zc,BK);
        const dz=zc-3,mv=mvD(k,xa,xb,za,dz,df,88);
        P(xa,xb,fd,df,za,dz,BK,{mv,gloss:true});P(xa+75,xb-75,df,df+1,za+85,dz-125,GL,{mv,gloss:true});P(xa+40,xb-40,fd-4,fd,za+40,dz-40,0x2b2f34,{mv});
        P(xa+55,xb-55,df+30,df+46,dz-62,dz-44,ST,{mv,metal:true});P(xa+75,xa+87,df,df+30,dz-59,dz-47,ST,{mv,metal:true});P(xb-87,xb-75,df,df+30,dz-59,dz-47,ST,{mv,metal:true});}
      else{const wv=xa+(xb-xa)*0.72,cx0=xa+30,cx1=wv-26,cz0=za+34,cz1=zb-34,ce0=Math.max(d0+30,fd-330),LG=0xcfd2d4;
        P(wv,xb,fd-20,df,za,zb,BK,{gloss:true});P(wv+22,xb-22,df,df+1,zb-92,zb-52,0x0f2433,{gloss:true});P(wv+40,wv+80,df+1,df+2,zb-80,zb-64,0x7fd4ff,{emis:true});
        HC((wv+xb)/2,df+14,14,(za+zb)/2-20,26,ST,{metal:true});for(let i=0;i<2;i++)P(wv+30,xb-30,df,df+3,za+40+i*34,za+62+i*34,0x2a2d31);
        box(cx0,cx1,ce0,fd,cz0,cz1,LG);out.push({cyl:[...mid(cR(it,u,(cx0+cx1)/2-1,(cx0+cx1)/2+1,(ce0+fd)/2-1,(ce0+fd)/2+1)),Math.min(130,(cx1-cx0)/2-25),cz0+16,6],col:0xe8eef2,glass:true});
        out.push({cyl:[...mid(cR(it,u,(cx0+cx1)/2-1,(cx0+cx1)/2+1,(ce0+fd)/2-1,(ce0+fd)/2+1)),40,cz0+6,10],col:0x8a8f94});
        P(xa,cx0,fd-20,fd,za,zb,BK);P(cx1,wv,fd-20,fd,za,zb,BK);P(cx0,cx1,fd-20,fd,za,cz0,BK);P(cx0,cx1,fd-20,fd,cz1,zb,BK);
        const mv=mvS(k,xa,wv-2,df,105);
        P(xa,wv-2,fd,df,za,zb,BK,{mv,gloss:true});P(xa+38,wv-58,df,df+1,za+44,zb-44,GL,{mv,gloss:true});P(xa+30,wv-40,fd-4,fd,za+30,zb-30,0x2b2f34,{mv});
        P(wv-34,wv-18,df,df+18,za+60,zb-60,ST,{mv,metal:true});}};
    if(u.corner){const[cx,cy,cw,ch]=u.corner,R=(x,y,w,h)=>rectP(it,x,y,w,h),xf=it.o===1||it.o===2,yf=it.o===2||it.o===3;{const{w,h,d}=it,d2=it.d2??d,q=FT+1;out.push({P:rot2(it,[[0,0],[w,0],[w,d-q],[d2-q,d-q],[d2-q,h],[0,h]].map(([x,y])=>[it.x+(xf?w-x:x),it.y+(yf?h-y:y)])),z:zB-T,h:T,col:K});}out.push({P:R(cx,cy,cw,ch),z:zA,h:T,col:K});
      out.push({P:R(cx,cy,cw,ch),z:u.z0,h:zA-u.z0,col:"plinth"});out.push({P:R(cx,yf?cy+ch-8:cy,cw,8),z:zA,h:zB-zA,col:K});out.push({P:R(xf?cx+cw-8:cx,cy,8,ch),z:zA,h:zB-zA,col:K});}
    // bok pri susednej skrinke/stene: sokel ide popod bok až ku kraju (súvislý sokel); voľný bok ide až po zem
    const cov=at=>{if(!(f.pl>0))return false;const c=at?W+25:-25,[px,py]=mid(cR(it,u,c,c+1,d1-90,d1-89));if(nearWall(px,py,10)||inPoly(px,py,footP(it),0))return true;
      return items.some(o=>o!==it&&o.type!=="line"&&o.kind!=="lamp"&&(o.type==="pantry"||o.type==="tri"||cabUnits(o)||/um[ýy]va[čc]k|r[úu]ra|chladni/i.test(o.name||""))&&z3(o)<zA&&inPoly(px,py,footP(o),0));},cL=cov(0),cRt=cov(1);
    const isFr=u.cat==="tall"&&/chladni/.test(n);
    if(f.pl>0&&isFr){const p0=u.noL||cL?0:T,p1=u.noR||cRt?W:W-T;P(p0+g/2,p1-g/2,d1-FT,d1,u.z0+2,zA-g/2,"plinth");P(p0+40,p1-40,d1-FT-30,d1-FT,u.z0,zA,0x101112); // chladnička: sokel v rovine dvierok s vetracou mriežkou
      for(let a=p0+50;a<p1-56;a+=16)P(a,a+8,d1-0.5,d1+0.5,u.z0+22,zA-22,0x0d0d0e);}
    else if(f.pl>0)P(u.noL||cL?0:T,u.noR||cRt?W:W-T,d0+20,d1-50,u.z0,zA,"plinth");
    {const side=(ci,flag,x0)=>{const C=f.cols[ci];let cuts=[];let cz=zA;for(const r of C.rows){if(r[flag])cuts.push([cz,cz+r.h]);cz+=r.h;}let z=(x0===0?cL:cRt)?zA:u.z0;for(const[a,b]of cuts){if(a>z)P(x0,x0+T,d0,d1-FT,z,a,K);z=b;}if(zB>z)P(x0,x0+T,d0,d1-FT,z,zB,K);};
     if(!u.noL)side(0,"ol",0);if(!u.noR)side(f.cols.length-1,"or",W-T);}if(u.cat!=="base"&&u.cat!=="island"&&it.type!=="L")P(0,W,d0,d1-FT,zB-T,zB,K);P(0,W,d0,d1-FT,zA,zA+T,K);
    const rowAt=(ci,zz)=>{if(ci<0||ci>=f.cols.length)return null;let q=zA;for(const r of f.cols[ci].rows){if(zz>=q&&zz<q+r.h)return r;q+=r.h;}return null;};
    const isN=(ci,a,b)=>{const r=rowAt(ci,(a+b)/2);return r&&r.t==="niche";};
    // čo je nad stĺpcom: drez (sifón) alebo varná doska s odsávaním (motor + potrubie) → šuflíky sa im musia vyhnúť
    const colC=pt=>{const A=mid(cR(it,u,0,0.01,d0,d0+0.01)),B=mid(cR(it,u,W-0.01,W,d0,d0+0.01)),vx=B[0]-A[0],vy=B[1]-A[1];return((pt[0]-A[0])*vx+(pt[1]-A[1])*vy)/(vx*vx+vy*vy)*W;};
    const above=(re,x0,x1)=>items.find(o=>o.type==="rect"&&re.test(o.name||"")&&inPoly(o.x+o.w/2,o.y+o.h/2,cR(it,u,x0,x1,d0,d1),0));
    let cx=0;f.cols.forEach((c,ci)=>{const x0=cx,x1=cx+c.w;cx=x1;
      const SNK=u.cat==="base"&&above(/drez/i,x0,x1),HOB=(u.cat==="island"||u.cat==="base")&&above(/varn/i,x0,x1);
      if(SNK){for(const r of c.rows)if(r.t==="pull"&&c.rows.length===1)r.t="sink";} // celé čelo pod drezom = šuflík s košmi + vnútorný šuflík
      if(HOB){const hc=colC([HOB.x+HOB.w/2,HOB.y+HOB.h/2]),zD=zB-230;let q=zA;
        P(hc-280,hc+280,d0+70,d1-FT-60,zD,zB-14,0x2c2f33); // odsávacia jednotka pod doskou
        P(hc-115,hc+115,d0+12,d0+102,u.z0+20,zD,0x3a3e43); // potrubie dole do sokla
        P(hc-115,hc+115,d0+12,d1-FT-140,u.z0+8,u.z0+80,0x3a3e43); // motor v sokli
        for(const r of c.rows){const a=q,b=q+r.h;q=b;if(/drawer|pull/.test(r.t)){if(b>zD+5)r.t="fix";else r.minE=d0+115;}}}
      if(ci>0){let q=zA,zs=zA;for(const r of c.rows){const a=q,b=q+r.h;q=b;if((r.t==="niche"&&isN(ci-1,a,b))||r.ol||(rowAt(ci-1,(a+b)/2)||{}).or){if(a>zs)P(x0-T/2,x0+T/2,d0,d1-FT,zs,a,K);zs=b;}}const zT=(u.cat!=="base"&&u.cat!=="island")?zB-T:zB;if(zT>zs)P(x0-T/2,x0+T/2,d0,d1-FT,zs,zT,K);}
      let cz=zA;c.rows.forEach((r,ri)=>{const z0=cz,z1=cz+r.h;cz=z1;if(ri>0){P(x0,x1,d0,d1-FT,z0-T/2,z0+T/2,K);const pr=c.rows[ri-1],fr=t=>/door|drawer|pull|fix/.test(t);if(fr(r.t)&&fr(pr.t)&&r.t!=="sink")P(x0+g,x1-g,d1-FT-2,d1-2,z0-3,z0+3,0x6e6a64);}
        if(r.t!=="cut")P(x0,x1,d0,d0+8,z0,z1,K);
        const M=mcol(r.mat||f.mat);
        if(r.t==="door"||r.t==="drawer"||r.t==="pull"||r.t==="sink"||r.t==="fix"||(r.t==="app"&&r.app==="umyvacka")){
          const mk=`${it.id}|${u.key}|${ci}|${ri}`,typ=(r.t==="drawer"||r.t==="pull"||r.t==="sink")?"drawer":(r.t==="door"||(r.t==="app"&&r.app==="umyvacka"))?"door":null;let mv=null;
            if(typ){const hg=r.t==="app"?"d":(r.hinge||"l"),cm=(x0+x1)/2,Fp=mid(cR(it,u,cm-0.5,cm+0.5,d1-0.5,d1)),Bp=mid(cR(it,u,cm-0.5,cm+0.5,d1-FT,d1-FT+0.5)),nl=Math.hypot(Fp[0]-Bp[0],Fp[1]-Bp[1])||1,N=[(Fp[0]-Bp[0])/nl,(Fp[1]-Bp[1])/nl];
              if(typ==="drawer")mv={k:mk,t:"drawer",n:N,dist:Math.max(200,(d1-d0)*0.72)};
              else if(hg==="d"||hg==="u"){const A0=mid(cR(it,u,x0,x0+0.5,d1-0.5,d1)),A1=mid(cR(it,u,x1-0.5,x1,d1-0.5,d1)),zp=hg==="d"?z0+g/2:z1-g/2;mv={k:mk,t:"door",piv:[A0[0],zp,A0[1]],ax:[A1[0]-A0[0],0,A1[1]-A0[1]],far:[Fp[0],hg==="d"?z1:z0,Fp[1]],n:N,ang:hg==="d"?88:100};}
              else{const ch=hg==="l"?x0+g/2:x1-g/2,cf=hg==="l"?x1-g/2:x0+g/2,H=mid(cR(it,u,ch,ch+0.01,d1-0.01,d1)),Fr=mid(cR(it,u,cf,cf+0.01,d1-0.01,d1));mv={k:mk,t:"door",piv:[H[0],0,H[1]],ax:[0,1,0],far:[Fr[0],0,Fr[1]],n:N,ang:110};}}
          if((r.mat||f.mat)==="zrkadlo"){P(x0+g/2,x1-g/2,d1-FT,d1-4,z0+g/2,z1-g/2,0x8d969b,{mv});const Fm=mid(cR(it,u,x0+g/2,x1-g/2,d1-1,d1)),Bm=mid(cR(it,u,x0+g/2,x1-g/2,d1-FT,d1-FT+1)),nx=Fm[0]-Bm[0],ny=Fm[1]-Bm[1],nl=Math.hypot(nx,ny)||1;
            out.push({mirq:[Fm[0]-nx/nl*3,Fm[1]-ny/nl*3,nx/nl,ny/nl,x1-x0-g-2,z1-z0-g-2,(z0+z1)/2],mv});
            for(const sz of[z0+(z1-z0)/3,z0+2*(z1-z0)/3])P(x0+T/2,x1-T/2,d0+8,d1-FT-10,sz-6,sz+6,C3.glass,{glass:true});}
          else{
            P(x0+g/2,x1-g/2,d1-FT,d1,z0+g/2-(u.cat==="upper"&&ri===0&&f.ov>0?f.ov:0),z1-g/2,M,{door:r.t==="door"?{hinge:r.hinge||"l"}:null,mv}); // horné skrinky: čelo môže presahovať dole (úchop za hranu, skryje LED)
            if(r.t==="sink"){const BX=0xe6e4e0,IN=0xdcd8d0,dd=Math.max(150,d1-d0-FT-60),e0=d1-FT-dd,e1=d1-FT-1,a=x0+30,b=x1-30,zb=z0+25,zt=Math.min(z1-200,z0+330),
                cm=(a+b)/2,eN=Math.min(e1-160,d0+470),cL=cm-150,cRr=cm+150,zi=zt+40,zh=zi+95,ei=e1-26,mvI={k:mk+"|in",t:"drawer",n:mv.n,dist:Math.max(150,(ei-eN)*0.85)};
              // spodný šuflík (otvorí sa celým čelom): nízke boky pod sifónom, 3 koše na triedený odpad
              P(a,b,e0,e1,zb,zb+12,BX,{mv});P(a,a+12,e0,e1,zb,zt,BX,{mv});P(b-12,b,e0,e1,zb,zt,BX,{mv});P(a,b,e0,e0+12,zb,zt,BX,{mv});
              const nb=3,bw=(b-a-24-24)/nb,bd=Math.min(400,e1-e0-60),bh=zt-zb-30;
              [[0x5d6166,0x4a4e52],[0xe0b43a,0xc99f2c],[0x3a6db2,0x2f5c98]].forEach(([c1,c2],i)=>{const q0=a+12+8+i*(bw+8),q1=q0+bw,f0=e1-14-bd,f1=e1-14;
                P(q0,q1,f0,f1,zb+12,zb+12+bh-14,c1,{mv,gloss:true});P(q0-2,q1+2,f0-2,f1+2,zb+12+bh-14,zb+12+bh,c2,{mv,gloss:true});P(q0+bw/2-40,q0+bw/2+40,f1-60,f1-36,zb+12+bh,zb+12+bh+10,0x2a2c2e,{mv});});
              P(a+20,b-20,e0+20,e1-28-bd,zb+12,zb+150,0xcfd2d4,{mv}); // vzadu: zásobník na vrecia a čistiace prostriedky
              // vnútorný šuflík (za čelom, otvára sa zvlášť): tvar U okolo sifónu
              P(a,cL,e0,ei,zi,zi+10,BX,{mv:mvI});P(cRr,b,e0,ei,zi,zi+10,BX,{mv:mvI});P(cL,cRr,eN,ei,zi,zi+10,BX,{mv:mvI});
              P(a,a+12,e0,ei,zi,zh,BX,{mv:mvI});P(b-12,b,e0,ei,zi,zh,BX,{mv:mvI});P(a,cL,e0,e0+12,zi,zh,BX,{mv:mvI});P(cRr,b,e0,e0+12,zi,zh,BX,{mv:mvI});
              P(cL-12,cL,e0,eN,zi,zh,BX,{mv:mvI});P(cRr,cRr+12,e0,eN,zi,zh,BX,{mv:mvI});P(cL,cRr,eN-12,eN,zi,zh,BX,{mv:mvI});
              P(a,b,ei-16,ei,zi,zh+20,IN,{mv:mvI});P(cm-90,cm+90,ei,ei+3,zh+2,zh+12,0x2a2c2e,{mv:mvI});
              for(const[cc,ee,R,H,cl]of[[a+70,e0+90,32,80,0x4fa3d1],[a+150,e0+90,28,75,0xf2f2f2],[b-80,e0+100,35,85,0x9bc46a]]){out.push({cyl:[...mid(cR(it,u,cc-1,cc+1,ee-1,ee+1)),R,zi+10,Math.min(H,CEIL)],col:cl,mv:mvI});}}
            else if(typ==="drawer"&&r.t!=="pull"){const BX=0xe6e4e0,dd=Math.max(150,d1-d0-FT-60),e0=Math.max(d1-FT-dd,r.minE||0),e1=d1-FT-1,a=x0+30,b=x1-30,zb=z0+30,zt=Math.max(zb+60,z1-45);
              P(a,b,e0,e1,zb,zb+12,BX,{mv});P(a,a+12,e0,e1,zb,zt,BX,{mv});P(b-12,b,e0,e1,zb,zt,BX,{mv});P(a,b,e0,e0+12,zb,zt,BX,{mv});}
            if(r.t==="pull"){const BX=0x9aa0a6,dd=Math.max(150,d1-d0-FT-60),e0=d1-FT-dd,e1=d1-FT-1,a=x0+30,b=x1-30,za=z0+40,zt=z1-40; // výsuvný kôš: rám a 3 drôtené police
              P(a,a+8,e0,e1,za,zt,BX,{mv});P(b-8,b,e0,e1,za,zt,BX,{mv});P(a,b,e0,e0+8,za,zt,BX,{mv});
              for(let k=0;k<3;k++){const zz=za+k*(zt-za-60)/2.5;P(a,b,e0,e1,zz,zz+8,0xd4d7da,{mv});P(a,b,e1-8,e1,zz,zz+70,BX,{mv});P(a,b,e0,e0+8,zz,zz+70,BX,{mv});}}
            if(r.t==="app"&&r.app==="umyvacka"){const ST=0xbfc4c9,RK=0x8d939a,a=x0+20,b=x1-20,e0=d0+20,e1=d1-FT-4,za=z0+30,zt=z1-20,Lw=b-a;
              P(a,b,e0,e0+12,za,zt,ST);P(a,a+12,e0,e1,za,zt,ST);P(b-12,b,e0,e1,za,zt,ST);P(a,b,e0,e1,za,za+12,ST);P(a,b,e0,e1,zt-12,zt,ST);
              P(x0+g/2+25,x1-g/2-25,d1-FT-10,d1-FT,z0+40,z1-60,ST,{mv});P(x0+g/2+60,x1-g/2-60,d1-FT-14,d1-FT-10,z1-180,z1-140,0x2a2c2f,{mv}); // nerezová vnútorná strana dvierok
              const mb={k:mk+"#b",t:"drawer",n:mv.n,dist:Math.min(420,d1-d0-80)},mt={k:mk+"#t",t:"drawer",n:mv.n,dist:Math.min(220,d1-d0-80)};
              for(const[zb,hb,m2]of[[za+60,170,mb],[za+330,130,mt]]){const ee0=e0+30,ee1=e1-30;P(a+25,b-25,ee0,ee1,zb,zb+5,RK,{mv:m2});
                for(let k=1;k<9;k++){const q=a+25+k*(Lw-50)/9;P(q,q+4,ee0,ee1,zb,zb+5,RK,{mv:m2});}
                P(a+25,a+29,ee0,ee1,zb,zb+hb,RK,{mv:m2});P(b-29,b-25,ee0,ee1,zb,zb+hb,RK,{mv:m2});P(a+25,b-25,ee0,ee0+4,zb,zb+hb,RK,{mv:m2});P(a+25,b-25,ee1-4,ee1,zb,zb+hb,RK,{mv:m2});
                if(m2===mb)for(let k=0;k<6;k++){const q=a+60+k*(Lw-120)/5;P(q,q+6,ee0+40,ee1-40,zb+5,zb+hb*0.9,0xf4f4f2,{mv:m2});}}
              P(a+40,b-40,(e0+e1)/2-12,(e0+e1)/2+12,za+40,za+52,0x9ca2a8);P(a+40,b-40,(e0+e1)/2-12,(e0+e1)/2+12,za+310,za+320,0x9ca2a8);}
            if(r.t==="door")for(const sz of(r.sh||[]))if(sz>z0+T&&sz<z1-T)P(x0+T/2,x1-T/2,d0+8,d1-FT-10,sz-T/2,sz+T/2,K);
            if(isFr&&r.t==="door"&&ri<=1){const LN=0xf2f4f5,a=x0+T,b=x1-T,e0=d0+10,e1=d1-FT-6;P(a,b,e0,e0+12,z0+6,z1-6,LN);P(a,a+12,e0,e1,z0+6,z1-6,LN);P(b-12,b,e0,e1,z0+6,z1-6,LN);P(a,b,e0,e1,z0+6,z0+18,LN);P(a,b,e0,e1,z1-18,z1-6,LN);
              P(x0+g/2+14,x1-g/2-14,d1-FT-14,d1-FT,z0+20,z1-20,LN,{mv});
              if(ri===1){for(let k=1;k<=3;k++){const zz=z0+18+k*(z1-z0-40)/4.2;P(a+12,b-12,e0+12,e1-110,zz,zz+6,C3.glass,{glass:true});P(a+12,b-12,e1-114,e1-108,zz-4,zz+8,0xd9dde0);}
                P(a+16,b-16,e0+20,e1-110,z0+22,z0+230,0xdde5ea,{glass:true});P(a+16,b-16,e1-116,e1-110,z0+22,z0+230,0xc9d2d8);
                for(let k=0;k<3;k++){const zz=z0+120+k*(z1-z0-260)/2.4;P(x0+40,x1-40,d1-FT-95,d1-FT-14,zz,zz+75,0xe3eaee,{mv,glass:true});P(x0+40,x1-40,d1-FT-95,d1-FT-90,zz,zz+75,0xcfd8de,{mv});}
                P(a+40,b-40,e1-140,e1-120,z1-26,z1-20,C3.led,{emis:true});}
              else{for(let k=0;k<3;k++){const zz=z0+30+k*(z1-z0-60)/3;P(a+18,b-18,e0+25,e1-10,zz,zz+(z1-z0-60)/3-22,0xe1e6e9,{glass:true});P(a+18,b-18,e1-16,e1-10,zz,zz+(z1-z0-60)/3-22,0xcfd6db);}}}
            if(r.t==="door"&&r.app==="pracka")washer(c.w,x0,x1,z0,r.h,d0,d1-FT-60,`${it.id}|wash|${ci}|${ri}`);}
}
        else if(r.t==="niche"){const Wd=0xdfc195,L=10;P(x0,x1,d0,d0+12,z0,z1,Wd);P(x0,x1,d0,d1-FT,z0,z0+L+9,Wd);P(x0,x1,d0,d1-FT,z1-L-9,z1,Wd);if(!isN(ci-1,z0,z1))P(x0,x0+L+9,d0,d1-FT,z0,z1,Wd);if(!isN(ci+1,z0,z1))P(x1-L-9,x1,d0,d1-FT,z0,z1,Wd);
          out.push({P:cR(it,u,x0+20,x1-20,d1-FT-60,d1-FT-40),z:z1-L-12,h:3,col:C3.led,emis:true});}
        else if(r.t==="open"){for(const sz of(r.sh||[]))if(sz>z0+T&&sz<z1-T)P(x0+T/2,x1-T/2,d0+8,d1-FT-10,sz-T/2,sz+T/2,K);}
        else if(r.t==="app"){const ap=r.app||"rura",mk=`${it.id}|${u.key}|${ci}|${ri}`;
          if(ap==="pracka")washer(c.w,x0,x1,z0,r.h,d0,d1-20,mk);
          else appliance(ap,x0,x1,z0,z1,d0,d1,mk);}
      });});}
  // prekrytie radiátora za komodou: predĺžená vrchná doska + vetracia mriežka, boky v dekore s otvorom dole
  if(it.vent&&/komod/.test(n)){const u=U[0],f=getFront(it,u),K=mcol(f.mat),W=u.a1-u.a0,E=Math.max(60,+it.vent.d||150),top=u.z1,T=25,GC={cierna:0x161718,antracit:0x3a3d42,hlinik:0xb4b9be,biela:0xf2f2f0}[it.vent.col||"cierna"],
      Q=(c0,c1,e0,e1,za,zb,col)=>out.push({P:cR(it,u,c0,c1,e0,e1),z:za,h:zb-za,col}),gw=Math.min(+it.vent.w||120,E-30),gl=Math.min(W-80,+it.vent.len||1200),g0=(W-gl)/2,g1=g0+gl,e0=-E+15,e1=e0+gw;
    Q(0,W,-E,e0,top-T,top,K);Q(0,W,e1,0,top-T,top,K);Q(0,g0,e0,e1,top-T,top,K);Q(g1,W,e0,e1,top-T,top,K);
    Q(g0,g1,e0,e1,top-T,top-T+4,0x0c0c0c);Q(g0,g1,e0,e0+6,top-6,top+1,GC);Q(g0,g1,e1-6,e1,top-6,top+1,GC);Q(g0,g0+6,e0,e1,top-6,top+1,GC);Q(g1-6,g1,e0,e1,top-6,top+1,GC);
    const nC=Math.max(4,Math.round((gl-12)/55)),cw=(gl-12)/nC;for(let k=0;k<=nC;k++){const a=g0+6+k*cw;Q(a-4,a+4,e0+6,e1-6,top-6,top+1,GC);}
    const nS=5,sw=(gw-12)/nS;for(let k=1;k<nS;k++){const e=e0+6+k*sw;Q(g0+6,g1-6,e-2,e+2,top-6,top+1,GC);}
    // boky: celé v dekore ako pokračovanie komody, pod parapetom až k stene (bez viditeľnej fugy)
    {const SP=+(it.vent.sp??45),zs=top-T,zp=u.z0+f.pl,R=-E-SP;Q(0,18,R,0,zp,zs,K);Q(W-18,W,R,0,zp,zs,K);Q(0,18,R,u.d0+25,u.z0,zp,K);Q(W-18,W,R,u.d0+25,u.z0,zp,K);Q(0,W,R,-E,zs,top-1,K);}
    // vetracia mriežka v sokli (sokel ostáva rovnaký ako v kuchyni, mriežka je zapustená v ňom)
    {const D=u.d1,pf=D-50,za=u.z0+8,zb=u.z0+f.pl-8,c0=60,c1=W-60,SC="plinth";
     Q(c0,c1,pf-4,pf+1,za,zb,0x0c0c0c);Q(c0,c1,pf+1,pf+4,za,za+4,SC);Q(c0,c1,pf+1,pf+4,zb-4,zb,SC);
     const nb=Math.max(8,Math.round((c1-c0)/12));for(let k=1;k<nb;k++){const a=c0+k*(c1-c0)/nb;Q(a-2,a+2,pf+1,pf+4,za+4,zb-4,SC);}}}
  // doplnky podľa typu
  const s0=backSide(it,60),s=s0<0?0:s0,L=lenOf(it,s),D=depOf(it,s);
  if(/linka/.test(n)&&!isFull(it)){out.push({P:footP(it),z:z+h-40,h:40,col:C3.top,holes:drezHoles(it)});
    if(U.length>1){poly(sideR(it,s,0,12,0,L),z+h,1500-z-h,C3.splash);}}
  if(/ostrov/.test(n)){const u=U[0],Lo=lenOf(it,u.s),Do=depOf(it,u.s),top=z+h;poly(footP(it),top-40,40,C3.top);{poly(sideR(it,u.s,u.d0-9,u.d0,40,Lo-40),z,h-40,0xcdc5bb);const sw=27,gpp=13,len=Lo-80,ns=Math.floor((len+gpp)/(sw+gpp)),off=40+(len-(ns*(sw+gpp)-gpp))/2;
   for(let k=0;k<ns;k++){const a=off+k*(sw+gpp);poly(sideR(it,u.s,u.d0-21,u.d0-9,a,a+sw),z,h-40,0xcdc5bb);}} /* strana k obývačke: akustický lamelový panel v kašmíre na čiernej plsti */poly(sideR(it,u.s,0,Do,0,40),z,h-40,C3.top);poly(sideR(it,u.s,0,Do,Lo-40,Lo),z,h-40,C3.top);}
  return out;}
/* svetlá (pridávajú sa v pôdoryse) */
/* kvetiny */
// dekor: koberec, obraz na stenu, knihy, váza, vankúš
const hx3=(c,d)=>{const v=typeof c==="string"?parseInt(c.slice(1),16):c;if(v!=null&&!isNaN(v)){FABRIC_COLS.add(v);return v;}FABRIC_COLS.add(d);return d;};
function decorParts(it){const out=[],z=z3(it),h=h3(it),v=it.variant||"rug",hx=c=>typeof c==="string"?parseInt(c.slice(1),16):c,
    mix=(a,b,t)=>{const f=i=>Math.round(((a>>i)&255)*(1-t)+((b>>i)&255)*t);return(f(16)<<16)|(f(8)<<8)|f(0);},col=hx(it.dc)||(v==="rug"?0xd9d2c5:v==="art"?0xe9e2d6:v==="pillow"?0xc9b8a0:0xcfc6b8);if(v==="rug"||v==="pillow"){FABRIC_COLS.add(col);FABRIC_COLS.add(mix(col,0x000000,0.12));}
  if(v==="rug"){const m=Math.min(it.w,it.h)*0.07;out.push({P:it.type==="circle"?footP(it):rectP(it,0,0,it.w,it.h),z,h:8,col:mix(col,0x000000,0.12),soft:true});
    if(it.type==="circle"){out.push({cyl:[it.x+it.w/2,it.y+it.h/2,Math.min(it.w,it.h)/2-m,z+8,2],col});return out;}
    out.push({P:rectP(it,m,m,it.w-2*m,it.h-2*m),z:z+8,h:2,col,soft:true});
    if(it.pat==="stripe"){const n=Math.max(3,Math.round(Math.max(it.w,it.h)/420)),lw=it.w>=it.h;for(let i=1;i<n;i++){const t=i/n;out.push({P:lw?rectP(it,it.w*t-14,m,28,it.h-2*m):rectP(it,m,it.h*t-14,it.w-2*m,28),z:z+10,h:1,col:mix(col,0xffffff,0.35)});}}
    return out;}
  if(v==="art"){const C2=it.w>=it.h?[0,1]:[2,3],SS=[[it.w/2,-80],[it.w/2,it.h+80],[-80,it.h/2],[it.w+80,it.h/2]],s=C2.find(i=>{const[[px,py]]=rot2(it,[[it.x+SS[i][0],it.y+SS[i][1]]]);return nearWall(px,py,60);})??C2[0],L=lenOf(it,s),D=Math.min(depOf(it,s),35),f=22,A=hx(it.a1)||0xb7653f,B=hx(it.a2)||0x2f4a4f,Cc=hx(it.a3)||0xd9b97a;
    out.push({P:sideR(it,s,0,D,0,L),z,h,col:hx(it.fc)||0x1f1f20});out.push({P:sideR(it,s,D,D+2,f,L-f),z:z+f,h:h-2*f,col});
    // abstraktná kompozícia: tri pokojné plochy
    out.push({P:sideR(it,s,D+2,D+3,f+L*0.08,f+L*0.46),z:z+f+h*0.12,h:h*0.5,col:A});
    out.push({P:sideR(it,s,D+2,D+3.5,f+L*0.36,L-f-L*0.1),z:z+f+h*0.3,h:h*0.42,col:B});
    out.push({cyl:[...mid(sideR(it,s,D+3,D+5,L*0.62-1,L*0.62+1)),Math.min(L,h)*0.11,0,0],skip:true});
    out.push({P:sideR(it,s,D+3.5,D+4.5,f+L*0.14,L-f-L*0.3),z:z+f+h*0.2,h:h*0.035,col:Cc});return out.filter(p=>!p.skip);}
  if(v==="blind"){const C2=it.w>=it.h?[0,1]:[2,3],SS=[[it.w/2,-80],[it.w/2,it.h+80],[-80,it.h/2],[it.w+80,it.h/2]],s=C2.find(i=>{const[[px,py]]=rot2(it,[[it.x+SS[i][0],it.y+SS[i][1]]]);return nearWall(px,py,60);})??C2[0],L=lenOf(it,s),c2=hx(it.dc)||0xe7e1d6;FABRIC_COLS.add(c2);
    out.push({P:sideR(it,s,0,60,0,L),z:z+h-70,h:70,col:0xf2f2f0});out.push({P:sideR(it,s,22,26,12,L-12),z,h:h-70,col:c2});out.push({P:sideR(it,s,16,32,8,L-8),z:z-18,h:18,col:0xdadad6});return out;} // roleta: kazeta, látka, spodná lišta
  if(v==="books"){const cs=[0x2f4a4f,0xc9a36b,0xe7e1d6,0x8a4b3a],n=Math.max(2,Math.min(4,Math.round(h/30))),t=h/n;for(let i=0;i<n;i++){const k=i*14;out.push({P:rectP(it,k%20,(k*0.6)%14,it.w-20,it.h-14),z:z+i*t,h:t-2,col:cs[i%4],bev:3});}return out;}
  if(v==="pillow"){out.push({P:rectP(it,0,0,it.w,it.h),z,h,col,bev:Math.min(60,h*0.45),soft:true});return out;}
  {const cx=it.x+it.w/2,cy=it.y+it.h/2,R=Math.min(it.w,it.h)/2,hv=h*0.55; // váza so suchými trávami
    for(const[a,b,k]of[[0,0.12,0.55],[0.12,0.5,1],[0.5,0.8,0.8],[0.8,1,0.45]])out.push({cyl:[cx,cy,R*k,z+hv*a,hv*(b-a)],col,gloss:true});
    for(let i=0;i<7;i++){const a=i*2.4,r=R*0.25*(i%3);out.push({cyl:[cx+Math.cos(a)*r,cy+Math.sin(a)*r,3,z+hv,h*0.45*(0.7+0.3*((i*37)%10)/10)],col:0xc8b48a});out.push({cyl:[cx+Math.cos(a)*r,cy+Math.sin(a)*r,9,z+hv+h*0.45*(0.7+0.3*((i*37)%10)/10)-40,60],col:0xe3d6b4});}
    return out;}}
function plantParts(it){const out=[],z=z3(it),h=h3(it),R=Math.min(it.w,it.h)/2,cx=it.x+it.w/2,cy=it.y+it.h/2,v=it.variant||"monstera";
  let sd=(it.id||"x").split("").reduce((a,c)=>a*31+c.charCodeAt(0),7)>>>0;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  const potH=v==="small"?Math.min(140,h*0.4):Math.min(420,h*0.28),potR=v==="small"?R*0.7:R*0.48,PC=it.pc||(v==="olive"?0xb5653b:v==="sans"?0x2f3134:0xece8e1);
  out.push({cyl:[cx,cy,potR,z,potH],col:typeof PC==="string"?parseInt(PC.slice(1),16):PC});out.push({cyl:[cx,cy,potR*0.93,z+potH,6],col:0x3a2a1c});
  const z0=z+potH,top=z+h,G=[0x2f6b2a,0x3c7d32,0x285f26,0x4a8a3a];
  const leaf=(ang,dist,hz,len,wid,tilt,col)=>{out.push({ell:[cx+Math.cos(ang)*dist,cy+Math.sin(ang)*dist,hz,len,4,wid,-ang,tilt],col});};
  if(v==="monstera"){const n=13;for(let i=0;i<n;i++){const a=rnd()*6.28,hz=z0+(top-z0)*(0.35+rnd()*0.6),d=R*(0.25+rnd()*0.45);
      out.push({ell:[cx+Math.cos(a)*d*0.5,cy+Math.sin(a)*d*0.5,(z0+hz)/2,6,(hz-z0)/2,6,0,0],col:0x3f6b2e});leaf(a,d,hz,R*0.38,R*0.3,-0.25-rnd()*0.4,G[i%4]);}}
  else if(v==="sans"){for(let i=0;i<11;i++){const a=rnd()*6.28,d=potR*0.45*rnd(),hh=(top-z0)*(0.55+rnd()*0.45);out.push({ell:[cx+Math.cos(a)*d,cy+Math.sin(a)*d,z0+hh/2,30+rnd()*12,hh/2,7,-a+rnd(),(rnd()-0.5)*0.25],col:i%3?0x2e5a2b:0x5b7a35});}}
  else if(v==="ficus"||v==="olive"){const tr=v==="olive"?0x6b5a45:0x5a4632,lc=v==="olive"?[0x7d8b63,0x8c9a72,0x6f7d58]:[0x2a5a22,0x356b2b,0x234d1d];
    out.push({cyl:[cx,cy,v==="olive"?22:14,z0,(top-z0)*0.6],col:tr});
    for(let i=0;i<26;i++){const a=rnd()*6.28,d=R*0.75*Math.sqrt(rnd()),hz=z0+(top-z0)*(0.5+rnd()*0.48),rr=R*(0.18+rnd()*0.16);out.push({ell:[cx+Math.cos(a)*d,cy+Math.sin(a)*d,hz,rr,rr*0.8,rr,rnd()*3,0],col:lc[i%3]});}}
  else if(v==="areca"){for(let i=0;i<14;i++){const a=rnd()*6.28,len=(top-z0)*(0.5+rnd()*0.4),tl=0.35+rnd()*0.5;
      out.push({ell:[cx+Math.cos(a)*len*0.35*Math.sin(tl),cy+Math.sin(a)*len*0.35*Math.sin(tl),z0+len*0.5*Math.cos(tl),R*0.12,len*0.55,R*0.05,-a,tl],col:G[i%4]});}}
  else{for(let i=0;i<14;i++){const a=rnd()*6.28,d=potR*0.6*rnd(),rr=potR*(0.35+rnd()*0.3);out.push({ell:[cx+Math.cos(a)*d,cy+Math.sin(a)*d,z0+(top-z0)*(0.3+rnd()*0.5),rr,rr*0.7,rr,rnd()*3,0],col:G[i%4]});}}
  return out;}
/* záves + záclona: dve samostatné koľajnice tesne vedľa seba, každá sa otvára/zatvára zvlášť (klik v 3D) */
const CUR_DEF={zc:{cc:"#f7f5f0",open:true,gap:10,pw:80},zv:{cc:"#7c7368",open:true,gap:10,pw:120}};
function curPart(it,k){return Object.assign({},CUR_DEF[k],it[k]||{});}
function curWinSide(it){const C=it.w>=it.h?[0,1]:[2,3],S=[[it.w/2,-120],[it.w/2,it.h+120],[-120,it.h/2],[it.w+120,it.h/2]];
  for(const i of C){const[[px,py]]=rot2(it,[[it.x+S[i][0],it.y+S[i][1]]]);if(nearWall(px,py,30)||OPEN.some(([x,y,w,h])=>px>x-60&&px<x+w+60&&py>y-60&&py<y+h+60))return i;}return C[1];}
function curPath(o,L,R,c0=0,c1=0){ // [d,a]; U s oblúkmi v rohoch, ramená môžu byť ďalej od bočnej steny (c0/c1), ukončenie oblúkom k stene
  if(!(R>0))return{P:[[o,0],[o,L]],k0:0,k1:0};
  const s0=o+c0,s1=o+c1,rc=Math.max(30,Math.min(R*0.4,120-(o-35))),r0=Math.max(10,s0-8),r1=Math.max(10,s1-8),P=[],arc=(cd,ca,r,t0,t1,n=14)=>{for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;P.push([cd+r*Math.cos(t),ca+r*Math.sin(t)]);}};
  arc(o+R-r0,s0-r0,r0,0,Math.PI/2,10);const k0=P.length;arc(o+rc,s0+rc,rc,-Math.PI/2,-Math.PI);arc(o+rc,L-s1-rc,rc,Math.PI,Math.PI/2);const k1=P.length;arc(o+R-r1,L-s1+r1,r1,-Math.PI/2,0,10);
  return{P,k0,k1};}
function curtain2Parts(it){const out=[],s=curWinSide(it),L=lenOf(it,s),D=depOf(it,s),zt=CEIL-55,R=Math.max(0,+it.ret||0);
  const pt=(dd,a)=>mid(sideR(it,s,dd-0.5,dd+0.5,a-0.5,a+0.5));
  const e0=pt(0,0),e1=pt(0,L),lowFirst=(it.w>=it.h?e0[0]<e1[0]:e0[1]<e1[1]),c0=+(lowFirst?it.clrL:it.clrR)||0,c1=+(lowFirst?it.clrR:it.clrL)||0;
  const mk=(o)=>{const{P,k0,k1}=curPath(o,L,R,c0,c1),seg=[];let tot=0,u0=0,u1=0;
    for(let i=0;i<P.length-1;i++){const[d0,a0]=P[i],[d1,a1]=P[i+1],l=Math.hypot(d1-d0,a1-a0);if(l<0.01)continue;if(i===k0-1)u0=tot;if(i===k1-1)u1=tot;seg.push({d0,a0,dd:(d1-d0)/l,da:(a1-a0)/l,l,s:tot});tot+=l;}
    if(!(R>0)){u0=0;u1=tot;}
    const at=u=>{let g=seg[seg.length-1];for(const q of seg)if(u<=q.s+q.l){g=q;break;}const v=u-g.s;return[g.d0+g.dd*v,g.a0+g.da*v,g.da,-g.dd];};
    return{seg,tot,u0,u1,at};};
  const band=(o,w,z,h,col,x)=>{const{seg}=mk(o);for(const q of seg){const A=[q.d0,q.a0],B=[q.d0+q.dd*q.l,q.a0+q.da*q.l],nd=q.da*w/2,na=-q.dd*w/2,e=Math.min(3,q.l/2),ed=q.dd*e,ea=q.da*e;
      out.push({P:[pt(A[0]-nd-ed,A[1]-na-ea),pt(B[0]-nd+ed,B[1]-na+ea),pt(B[0]+nd+ed,B[1]+na+ea),pt(A[0]+nd-ed,A[1]+na-ea)],z,h,col,noEdge:true,...x});}};
  const lane=(k,o)=>{const c=curPart(it,k),sheer=k==="zc",col=parseInt(String(c.cc).replace("#",""),16),t=sheer?2:5,zb=Math.max(0,+c.gap||0),{tot,u0,u1,at}=mk(o);
    band(o,20,CEIL-40,28,0xd9d9d6,{part:k});
    const run=(a0,a1,pw,amp)=>{const n=Math.max(1,Math.round((a1-a0)/pw)),w=(a1-a0)/n,m=Math.max(12,n*10),F=[],Bk=[];
      for(let i=0;i<=m;i++){const u=a0+(a1-a0)*i/m,[d,a,nd,na]=at(Math.min(tot-0.01,Math.max(0.01,u))),off=amp*Math.sin(Math.PI*2*(u-a0)/w);
        F.push(pt(d+nd*off,a+na*off));Bk.push(pt(d+nd*(off+t),a+na*(off+t)));}
      out.push({P:F.concat(Bk.reverse()),z:zb,h:zt-zb,col,sheer,noEdge:true,part:k});};
    const pw=Math.max(40,+c.pw||100),amp=Math.min(pw*0.28,R>0?22:30),tp=Math.max(30,pw*0.3);
    let uL=u0-5,uR=u1+5;
    if(R>0){const p0=pt(o,0),p1=pt(o,L),dx=(p1[0]-p0[0])/L,dy=(p1[1]-p0[1])/L,nx=-dy,ny=dx;
      for(const[x,y,w,h]of OPEN){const cs=[[x,y],[x+w,y],[x,y+h],[x+w,y+h]],ds=cs.map(([cx,cy])=>Math.abs((cx-p0[0])*nx+(cy-p0[1])*ny));if(Math.min(...ds)>700)continue;
        const as=cs.map(([cx,cy])=>(cx-p0[0])*dx+(cy-p0[1])*dy),a0=Math.max(0,Math.min(...as)),a1=Math.min(L,Math.max(...as));if(a1-a0<300)continue;
        const ua=aa=>{let best=null,bd=1e9;for(const q of mk(o).seg){if(Math.abs(q.da)<1e-6)continue;const v=(aa-q.a0)/q.da;if(v<-0.5||v>q.l+0.5)continue;const dd=q.d0+q.dd*v;if(dd<bd){bd=dd;best=q.s+v;}}return best;};
        const A=ua(a0),B=ua(a1);if(A!=null&&B!=null){uL=Math.max(uL,Math.min(A,B)-10);uR=Math.min(uR,Math.max(A,B)+10);}}
}
    if(!c.open){if(R>0)run(u0,u1,pw,amp);else run(0,tot,pw,amp);}
    else if(R>0){run(0,Math.max(60,uL),tp,amp);run(Math.min(tot-60,uR),tot,tp,amp);}
    else{const bw=Math.max(200,Math.min(tot*0.13,450)),tw=sheer?90:120,tz=1050,N=40,pp=Math.max(25,pw*0.3);
      for(const side of[0,1]){const nF=Math.max(3,Math.round(bw/pp)),M=nF*8,rows=[];
        for(let i=0;i<=N;i++){const zz=zb+(zt-zb)*i/N,f=zz>tz?Math.pow((zz-tz)/(zt-tz),1.6):Math.pow((tz-zz)/(tz-zb),1.3)*0.45,w=tw+(bw-tw)*f,A=side?tot-w:0,B=side?tot:w,ww=(B-A)/nF,am=Math.min(ww*0.45,amp*Math.sqrt(bw/w)),row=[];
          for(let j=0;j<=M;j++){const u=A+(B-A)*j/M,[d,a,nd,na]=at(Math.min(tot-0.01,Math.max(0.01,u))),off=am*Math.sin(Math.PI*2*(u-A)/ww)+am*0.3,q=pt(d+nd*off,a+na*off);row.push([q[0],zz,q[1]]);}
          rows.push(row);}
        out.push({surf:rows,col,sheer,part:k});}
      if(!sheer)for(const side of[0,1]){const A=side?tot-tw-10:0,B=side?tot:tw+10,[d0,a0]=at(Math.max(0.01,A)),[d1,a1]=at(Math.min(tot-0.01,B));
        out.push({P:[pt(d0-amp-8,a0),pt(d1-amp-8,a1),pt(d1+amp+t+8,a1),pt(d0+amp+t+8,a0)],z:tz-30,h:60,col,part:k});}}};
  let oz,ov;if(R>0){oz=35;ov=90;}else{oz=Math.min(45,D*0.3);ov=Math.min(D-35,oz+75);}
  lane("zc",oz);lane("zv",ov);
  if(it.led){const ol=ov+75;band(ol,14,CEIL-3,3,C3.led,{emis:true,part:"led"});
    const{tot,at}=mk(ol),n=Math.max(2,Math.round(tot/900));for(let i=0;i<n;i++){const[d,a]=at((i+0.5)*tot/n),q=pt(d-40,a);out.push({plight:[q[0],q[1],CEIL-140]});}}
  return out;}
/* závesy a záclony – riasenie, zatiahnuté / odhrnuté */
function curtainParts(it){const out=[],z=z3(it),h=h3(it),s=it.w>=it.h?0:2,L=lenOf(it,s),D=depOf(it,s),sheer=it.variant==="zaclona";
  const col=parseInt(String(it.cc||(sheer?"#f7f5f0":"#7c7368")).replace("#",""),16);
  const pt=(dd,a)=>mid(sideR(it,s,dd-0.5,dd+0.5,a-0.5,a+0.5));
  out.push({P:sideR(it,s,D/2-12,D/2+12,0,L),z:CEIL-45,h:30,col:0xd9d9d6});
  const zb=Math.max(z,8),zt=CEIL-55,t=sheer?2:5,run=(a0,a1,pw,amp)=>{const n=Math.max(1,Math.round((a1-a0)/pw)),w=(a1-a0)/n;
    for(let k=0;k<n;k++){const A=a0+k*w,B=A+w,dA=D/2+(k%2?amp:-amp),dB=D/2+(k%2?-amp:amp);
      out.push({P:[pt(dA,A),pt(dB,B),pt(dB+t,B),pt(dA+t,A)],z:zb,h:zt-zb,col,sheer,noEdge:true});}};
  if(it.closed!==false&&(sheer?it.closed!==false:it.closed)){run(0,L,sheer?70:110,sheer?18:30);}
  else{const bw=Math.max(180,Math.min(L*0.16,420));run(0,bw,40,D/2-8);run(L-bw,L,40,D/2-8);}
  return out;}
/* realistický trávnik a štrk – samostatné plochy s jemnou textúrou */
function grassCanvas(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');let sd=99;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  x.fillStyle="#58803a";x.fillRect(0,0,1024,1024);
  for(let i=0;i<60;i++){const g=x.createRadialGradient(0,0,0,0,0,1);x.fillStyle=`rgba(${rnd()<0.5?"70,105,40":"110,150,60"},0.12)`;x.beginPath();x.arc(rnd()*1024,rnd()*1024,40+rnd()*140,0,7);x.fill();}
  const C=["58,96,34","74,118,44","92,138,52","110,156,64","130,170,78","66,104,38","150,178,92"];
  for(let i=0;i<42000;i++){const px=rnd()*1024,py=rnd()*1024,L=5+rnd()*11,a=-Math.PI/2+(rnd()-0.5)*1.4;x.strokeStyle=`rgba(${C[Math.floor(rnd()*C.length)]},${0.55+rnd()*0.45})`;x.lineWidth=0.8+rnd()*1.4;
    x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*L,py+Math.sin(a)*L);x.stroke();}
  for(let i=0;i<5000;i++){x.fillStyle=`rgba(30,50,20,${0.15+rnd()*0.2})`;x.fillRect(rnd()*1024,rnd()*1024,1.5,1.5);}
  return c;}
function gravelCanvas(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');let sd=55;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  x.fillStyle="#9c958a";x.fillRect(0,0,1024,1024);const C=[[214,208,198],[196,188,176],[228,224,216],[178,170,160],[205,196,180],[160,154,146],[236,232,226],[188,176,158]];
  for(let pass=0;pass<2;pass++)for(let i=0;i<(pass?9000:7000);i++){const px=rnd()*1024,py=rnd()*1024,rx=4+rnd()*8,ry=rx*(0.6+rnd()*0.4),an=rnd()*3.14,[r,g,b]=C[Math.floor(rnd()*C.length)],v=0.85+rnd()*0.25;
    x.fillStyle="rgba(60,55,50,0.35)";x.beginPath();x.ellipse(px+1.6,py+2,rx,ry,an,0,7);x.fill();
    const gr=x.createRadialGradient(px-rx*0.3,py-ry*0.3,0,px,py,rx);gr.addColorStop(0,`rgb(${Math.min(255,r*v+25)},${Math.min(255,g*v+25)},${Math.min(255,b*v+25)})`);gr.addColorStop(1,`rgb(${r*v*0.82|0},${g*v*0.82|0},${b*v*0.82|0})`);
    x.fillStyle=gr;x.beginPath();x.ellipse(px,py,rx,ry,an,0,7);x.fill();}
  return c;}
function maskedPlane(maskSrc,canvas,tileMM,y,rough){const T=THREE,img=new Image();const mat=new T.MeshStandardMaterial({roughness:rough,metalness:0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const t=new T.CanvasTexture(canvas);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(W_MM/tileMM,H_MM/tileMM);t.encoding=T.sRGBEncoding;t.anisotropy=v3.R.capabilities.getMaxAnisotropy();mat.map=t;
  const mt=new T.Texture(img);img.onload=()=>{mt.needsUpdate=true;};img.src=maskSrc;
  mat.onBeforeCompile=sh=>{roomInject(sh);sh.uniforms.maskMap={value:mt};sh.vertexShader=sh.vertexShader.replace('void main() {','varying vec2 vRaw;\nvoid main() {\nvRaw=uv;');
    sh.fragmentShader=sh.fragmentShader.replace('void main() {','uniform sampler2D maskMap;varying vec2 vRaw;\nvoid main() {\nif(texture2D(maskMap,vRaw).a<0.5)discard;');};
  const m=new T.Mesh(new T.PlaneGeometry(W_MM,H_MM),mat);m.rotation.x=-Math.PI/2;m.position.set(W_MM/2,y,H_MM/2);m.receiveShadow=true;v3.S.add(m);return m;}
function terraceCanvas(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');let sd=313;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  // 2×2 dlaždice 60×60 (veľkoformátová betónová dlažba), škára 4 mm
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x0=i*512,y0=j*512,v=0.93+rnd()*0.1;x.fillStyle=`rgb(${190*v|0},${188*v|0},${182*v|0})`;x.fillRect(x0,y0,512,512);
    for(let k=0;k<900;k++){const r=1+rnd()*5,d=rnd()<0.5;x.fillStyle=`rgba(${d?"60,58,54":"255,255,250"},${0.04+rnd()*0.07})`;x.beginPath();x.arc(x0+rnd()*512,y0+rnd()*512,r,0,7);x.fill();}
    for(let k=0;k<26;k++){const g=x.createRadialGradient(0,0,0,0,0,1);x.fillStyle=`rgba(${rnd()<0.5?"120,116,108":"220,218,212"},0.06)`;x.beginPath();x.ellipse(x0+rnd()*512,y0+rnd()*512,30+rnd()*90,20+rnd()*60,rnd()*3,0,7);x.fill();}
    x.fillStyle="rgba(255,255,255,0.18)";x.fillRect(x0+3,y0+3,506,2);x.fillStyle="rgba(0,0,0,0.12)";x.fillRect(x0+3,y0+507,506,2);}
  x.fillStyle="#7d7a74";for(const q of[0,512])x.fillRect(q,0,4,1024),x.fillRect(0,q,1024,4);return c;}
function pavingCanvas(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');let sd=77;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  // betónová zámková dlažba (kocky ~ 14–21 × 14 cm, väzba na preskok), svetlosivá ako pred garážou
  x.fillStyle="#8d8a84";x.fillRect(0,0,1024,1024);const rowH=128;
  for(let r=0;r<8;r++){let px=-rnd()*100;while(px<1024){const w=128+Math.floor(rnd()*3)*32,v=0.9+rnd()*0.14,g=4;x.fillStyle=`rgb(${178*v|0},${175*v|0},${168*v|0})`;
      x.fillRect(px+g,r*rowH+g,w-2*g,rowH-2*g);if(px+w>1024)x.fillRect(px-1024+g,r*rowH+g,w-2*g,rowH-2*g);
      for(let k=0;k<60;k++){x.fillStyle=`rgba(${rnd()<0.5?"80,78,72":"240,238,230"},${0.05+rnd()*0.08})`;x.fillRect(px+g+rnd()*(w-2*g),r*rowH+g+rnd()*(rowH-2*g),2+rnd()*4,2+rnd()*4);}
      x.fillStyle="rgba(255,255,255,0.14)";x.fillRect(px+g,r*rowH+g,w-2*g,3);x.fillStyle="rgba(0,0,0,0.16)";x.fillRect(px+g,r*rowH+rowH-g-3,w-2*g,3);px+=w;}}
  return c;}
function buildGarden(){if(v3.garden)return;const tp=maskedPlane(TERRMASK,terraceCanvas(),1200,0.9,0.75);tp.material.map.offset.set(-(HX.pergola[0]%1200)/1200,-(HX.pergola[1]%1200)/1200);
  v3.garden=[maskedPlane(GRASSMASK,grassCanvas(),900,0.6,0.95),maskedPlane(GRAVMASK,gravelCanvas(),700,0.6,0.9),tp,maskedPlane(PAVEMASK,pavingCanvas(),1300,0.8,0.85)];}
/* vírivka: obklad z lamiel, akrylátová vaňa, voda, trysky, opierky */
function eggChair(g,id,cx,cy,r,z,h){const T=THREE,add=(geo,m,sh=true)=>{const o=new T.Mesh(geo,m);o.castShadow=sh;o.receiveShadow=true;o.userData.id=id;g.add(o);return o;};
  const K=new T.MeshStandardMaterial({color:0x1a1b1d,roughness:0.45,metalness:0.6}),top=z+h,bx=cx-r*0.55;
  let geo=new T.CylinderGeometry(r*0.75,r*0.8,25,48);geo.translate(cx,z+12,cy);add(geo,K);
  const path=new T.CatmullRomCurve3([new T.Vector3(bx,z+25,cy),new T.Vector3(bx-r*0.05,z+h*0.55,cy),new T.Vector3(bx+r*0.15,top-60,cy),new T.Vector3(cx,top-40,cy)]);
  geo=new T.TubeGeometry(path,40,22,12,false);add(geo,K);
  geo=new T.CylinderGeometry(4,4,180,8);geo.translate(cx,top-150,cy);add(geo,K);
  const rt=texMat("rattan").clone();rt.map=rt.map.clone();rt.map.repeat.set(10,6);rt.map.needsUpdate=true;rt.side=T.DoubleSide;rt.roughness=0.85;
  const R=r*0.78,H=h*0.62,cz=top-240-H*0.5;
  geo=new T.SphereGeometry(1,40,28,Math.PI*1.45,Math.PI*1.1,0,Math.PI);geo.scale(R,H*0.5,R);geo.translate(cx,cz,cy);add(geo,rt);
  const cm=new T.MeshStandardMaterial({color:0xe9e3d6,roughness:0.95});
  geo=new T.SphereGeometry(1,28,16);geo.scale(R*0.8,90,R*0.8);geo.translate(cx,cz-H*0.18,cy);add(geo,cm);
  geo=new T.SphereGeometry(1,24,16);geo.scale(110,R*0.45,R*0.5);geo.translate(cx-R*0.6,cz+H*0.1,cy);add(geo,cm);}
function spaMeshes(g,id,cx,cy,r,z,h){const T=THREE,ri=r*0.84,wl=z+h-110;
  const sc=document.createElement('canvas');sc.width=1024;sc.height=128;const sx=sc.getContext('2d');let sd=5;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  for(let i=0;i<64;i++){const v=0.9+rnd()*0.2;sx.fillStyle=`rgb(${120*v|0},${104*v|0},${88*v|0})`;sx.fillRect(i*16,0,16,128);sx.fillStyle="rgba(40,30,22,0.55)";sx.fillRect(i*16,0,1.5,128);
    for(let k=0;k<6;k++){sx.strokeStyle=`rgba(70,55,40,${0.15+rnd()*0.2})`;sx.lineWidth=0.7;sx.beginPath();const gx=i*16+2+rnd()*12;sx.moveTo(gx,0);sx.lineTo(gx+(rnd()-0.5)*3,128);sx.stroke();}}
  const st=new T.CanvasTexture(sc);st.wrapS=T.RepeatWrapping;st.repeat.set(Math.round(2*Math.PI*r/1600),1);st.encoding=T.sRGBEncoding;
  const add=(geo,mt,sh=true)=>{const m=new T.Mesh(geo,mt);m.castShadow=sh;m.receiveShadow=true;m.userData.id=id;g.add(m);return m;};
  let geo=new T.CylinderGeometry(r,r,h-40,64,1,true);geo.translate(cx,z+(h-40)/2,cy);add(geo,new T.MeshStandardMaterial({map:st,roughness:0.75}));
  geo=new T.CylinderGeometry(r+12,r+12,40,64,1,true);geo.translate(cx,z+h-20,cy);add(geo,new T.MeshStandardMaterial({color:0x4a4744,roughness:0.5}));
  geo=new T.RingGeometry(ri,r+12,64);geo.rotateX(-Math.PI/2);geo.translate(cx,z+h+0.5,cy);add(geo,new T.MeshStandardMaterial({color:0x3f3c39,roughness:0.45}),false);
  const ac=new T.MeshStandardMaterial({color:0xf2f2f0,roughness:0.25,side:T.BackSide});
  geo=new T.CylinderGeometry(ri,ri,h-60,64,1,true);geo.translate(cx,z+60+(h-60)/2,cy);add(geo,ac,false);
  geo=new T.CylinderGeometry(ri,ri*0.98,40,64,1,true);geo.translate(cx,wl-420,cy);add(geo,ac,false);
  geo=new T.CircleGeometry(ri,64);geo.rotateX(-Math.PI/2);geo.translate(cx,z+60,cy);add(geo,new T.MeshStandardMaterial({color:0xe8eef0,roughness:0.3}),false);
  geo=new T.CylinderGeometry(ri-8,ri-8,40,64);geo.translate(cx,wl-440,cy);add(geo,new T.MeshStandardMaterial({color:0xf0f0ee,roughness:0.3}));
  const jm=new T.MeshStandardMaterial({color:0x8f969b,roughness:0.2,metalness:0.7});
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;geo=new T.CylinderGeometry(22,22,8,20);geo.rotateZ(Math.PI/2);geo.rotateY(-a);geo.translate(cx+Math.cos(a)*(ri-3),wl-200-(i%2)*120,cy+Math.sin(a)*(ri-3));add(geo,jm,false);}
  const pm=new T.MeshStandardMaterial({color:0x2e2e30,roughness:0.6});
  for(let i=0;i<3;i++){const a=Math.PI*0.25+i*Math.PI*2/3;geo=new T.BoxGeometry(260,70,110);geo.rotateY(-a+Math.PI/2);geo.translate(cx+Math.cos(a)*(ri+10),z+h+25,cy+Math.sin(a)*(ri+10));add(geo,pm);}
  geo=new T.CircleGeometry(ri,64);geo.rotateX(-Math.PI/2);geo.translate(cx,wl,cy);
  add(geo,new T.MeshStandardMaterial({color:0x6fc3d8,roughness:0.04,metalness:0.15,transparent:true,opacity:0.72}),false);}
// svietidlá: čierny matný kov (prášková farba), opálový difúzor; ľanové tienidlá pri stojacej a stolovej lampe
const LBK=0x1c1c1d,LSH=0xefe7da;
function lampParts(it){const out=[],z=z3(it),h=h3(it),cx=it.x+it.w/2,cy=it.y+it.h/2,v=it.variant||"pend",E=C3.led,R0=Math.min(it.w,it.h)/2;
  const cyl=(x,y,R,zz,hh,col,o)=>{if(hh>0)out.push({cyl:[x,y,R,zz,hh],col,...(o||{})});};
  const em=(x,y,R,zz,hh)=>out.push({cyl:[x,y,R,zz,hh],col:E,emis:true});
  const at=(s,d,a)=>mid(sideR(it,s,d-1,d+1,a-1,a+1));
  if(v==="bollard"){cyl(cx,cy,R0*0.75,z,h-70,LBK);em(cx,cy,R0*0.7,z+h-70,40);cyl(cx,cy,R0*0.85,z+h-30,30,LBK);return out;}
  if(v==="floor"){cyl(cx,cy,R0*0.55,z,18,LBK);cyl(cx,cy,10,z+18,h-320,LBK);cyl(cx,cy,R0*0.92,z+h-310,300,LSH,{shade:true});em(cx,cy,R0*0.8,z+h-314,4);cyl(cx,cy,4,z+h-10,10,LBK);return out;}
  if(v==="table"){cyl(cx,cy,R0*0.52,z,18,LBK);cyl(cx,cy,7,z+18,h*0.55-18,LBK);cyl(cx,cy,R0*0.95,z+h*0.55,h*0.45,LSH,{shade:true});em(cx,cy,R0*0.8,z+h*0.55-4,4);return out;}
  if(v==="desk"){const bx=cx-R0*0.45,hx=cx+R0*0.35;cyl(bx,cy,R0*0.5,z,16,LBK);cyl(bx,cy,8,z+16,h-106,LBK);
    out.push({P:rectP(it,bx-it.x-6,cy-it.y-7,hx-bx+12,14),z:z+h-90,h:14,col:LBK});cyl(hx,cy,55,z+h-120,56,LBK);em(hx,cy,46,z+h-124,4);return out;}
  if(v==="ceil"){cyl(cx,cy,R0,CEIL-h,h-6,LBK);cyl(cx,cy,R0*0.97,CEIL-6,6,LBK);em(cx,cy,R0*0.92,CEIL-h-4,4);return out;}
  if(v==="spotp"){cyl(cx,cy,R0*0.7,CEIL-8,8,LBK);cyl(cx,cy,R0,CEIL-h,h-8,LBK);em(cx,cy,R0*0.6,CEIL-h-4,4);return out;}
  if(v==="spot"){cyl(cx,cy,R0,CEIL-8,8,0xf2f2f2);em(cx,cy,R0*0.7,CEIL-10,3);return out;} // zapustená – len do podhľadu
  if(v==="wall"||v==="read"){const sb=backSide(it,80),s=sb<0?0:sb,L=lenOf(it,s),D=depOf(it,s);
    if(v==="wall"){out.push({P:sideR(it,s,0,14,L/2-30,L/2+30),z:z+h/2-50,h:100,col:LBK});const q=at(s,D/2+7,L/2),R=Math.max(30,Math.min(D-14,L)/2);
      cyl(q[0],q[1],R,z,h,LBK);em(q[0],q[1],R*0.8,z+h,3);em(q[0],q[1],R*0.8,z-3,3);return out;}
    // lampička na čítanie: rozeta na stene, vodorovné rameno, malá hlava svietiaca dolu
    out.push({P:sideR(it,s,0,22,L/2-32,L/2+32),z:z+h-170,h:110,col:LBK});out.push({P:sideR(it,s,22,D-60,L/2-8,L/2+8),z:z+h-110,h:14,col:LBK});
    const q=at(s,D-70,L/2);cyl(q[0],q[1],42,z+h-150,62,LBK);em(q[0],q[1],34,z+h-154,4);return out;}
  const s0=it.w>=it.h?0:2,L=lenOf(it,s0),D=depOf(it,s0);
  if(v==="track"){out.push({P:sideR(it,s0,D/2-17,D/2+17,0,L),z:CEIL-36,h:36,col:LBK});const n=Math.max(2,Math.round(L/650)),aim=trackAim(it,s0,L,D);
    for(let i=0;i<n;i++){const q=at(s0,D/2,L*(i+0.5)/n),a2=it.aim===2?(i%2?-1:1):1,hx=q[0]+aim[0]*330*a2,hy=q[1]+aim[1]*330*a2;cyl(q[0],q[1],8,CEIL-120,84,LBK);
      out.push({hcyl:[(q[0]+hx)/2,(q[1]+hy)/2,CEIL-122,6,Math.hypot(hx-q[0],hy-q[1])+14,Math.atan2(hx-q[0],hy-q[1])],col:LBK});cyl(hx,hy,38,CEIL-262,150,LBK);em(hx,hy,30,CEIL-266,4);}
    return out;}
  if(v==="plin"){out.push({P:sideR(it,s0,0,D,0,L),z:CEIL-h,h,col:LBK});out.push({P:sideR(it,s0,6,D-6,5,L-5),z:CEIL-h-3,h:3,col:E,emis:true});return out;}
  if(v==="stripup"){out.push({P:sideR(it,s0,0,D,0,L),z,h:Math.max(6,h-4),col:0xb8bcc0});out.push({P:sideR(it,s0,3,D-3,5,L-5),z:z+Math.max(6,h-4),h:4,col:E,emis:true});return out;}
  if(v==="ring"){const sb=backSide(it,80);for(let s=0;s<4;s++){if(s===sb)continue;const Ls=lenOf(it,s);out.push({P:sideR(it,s,25,37,40,Ls-40),z,h:4,col:E,emis:true});}return out;}
  if(v==="strip"){out.push({P:sideR(it,s0,0,D,0,L),z:z+4,h:Math.max(6,h-4),col:0xb8bcc0});out.push({P:sideR(it,s0,3,D-3,5,L-5),z,h:4,col:E,emis:true});return out;}
  if(v==="lin"){out.push({P:sideR(it,s0,0,D,0,L),z,h:Math.max(10,h),col:LBK});out.push({P:sideR(it,s0,D/2-D/3,D/2+D/3,15,L-15),z:z-3,h:3,col:E,emis:true});
    for(const a of[90,L-90]){const q=at(s0,D/2,a);cyl(q[0],q[1],1.5,z+h,CEIL-z-h-10,0x111111);cyl(q[0],q[1],22,CEIL-10,10,LBK);}return out;}
  // závesné: čierne kovové tienidlo (zvon), otvor dolu
  {const hh=Math.max(60,h-40);out.push({cone:[cx,cy,R0,R0*0.82,z,hh*0.5],col:LBK});out.push({cone:[cx,cy,R0*0.82,R0*0.3,z+hh*0.5,hh*0.5],col:LBK});
    cyl(cx,cy,R0*0.22,z+hh,40,LBK);em(cx,cy,R0*0.86,z-3,3);cyl(cx,cy,2,z+h,CEIL-z-h-12,0x111111);cyl(cx,cy,45,CEIL-12,12,LBK);}
  return out;}

/* ---------- pohľady na steny: úprava čiel nábytku ---------- */
let wallEls=[], selW=null, curWall=null, fsel=null;
const WVIEWS=[];for(const[r,x0,x1,y0,y1,nm]of ROOMS){const id=r.replace(/\W+/g,"").slice(0,6)+"_";
  WVIEWS.push({id:id+"t",room:r,name:"horná stena"+(nm.t?" ("+nm.t+")":""),A:[x0,y0],B:[x1,y0],n:[0,1]});
  WVIEWS.push({id:id+"r",room:r,name:"pravá stena"+(nm.r?" ("+nm.r+")":""),A:[x1,y0],B:[x1,y1],n:[-1,0]});
  WVIEWS.push({id:id+"b",room:r,name:"dolná stena"+(nm.b?" ("+nm.b+")":""),A:[x1,y1],B:[x0,y1],n:[0,-1]});
  WVIEWS.push({id:id+"l",room:r,name:"ľavá stena"+(nm.l?" ("+nm.l+")":""),A:[x0,y1],B:[x0,y0],n:[1,0]});}
function unitView(it,u){const W=u.a1-u.a0,L0=mid(cR(it,u,0,1,u.d1-1,u.d1)),R0=mid(cR(it,u,W-1,W,u.d1-1,u.d1)),B0=mid(cR(it,u,0,1,u.d0,u.d0+1));
  const dx=L0[0]-B0[0],dy=L0[1]-B0[1],l=Math.hypot(dx,dy)||1;return{L0,R0,B0,nf:[dx/l,dy/l]};}
function wv(id){if(id&&id.startsWith("item:")){const it=byId(id.slice(5)),U=it&&cabUnits(it);
    if(U){const g=unitView(it,U[0]),dx=g.R0[0]-g.L0[0],dy=g.R0[1]-g.L0[1],L=Math.hypot(dx,dy)||1;return{id,item:it.id,room:"Čelo",name:it.name||"skrinka",A:g.L0,n:g.nf,r:[dx/L,dy/L],L};}
    id=null;}
  const w=WVIEWS.find(v=>v.id===id)||WVIEWS[0];const r=[w.n[1],-w.n[0]],L=Math.hypot(w.B[0]-w.A[0],w.B[1]-w.A[1]);return{...w,r,L};}
const WK={zasuvka:{n:"Zásuvka",w:80,h:80,v:300,c:"#2f8f57"},vypinac:{n:"Vypínač",w:80,h:80,v:1110,c:"#2f8f57"}};
function wRect(w,u0,u1,t0,t1){const p=(u,t)=>[w.A[0]+w.r[0]*u+w.n[0]*t,w.A[1]+w.r[1]*u+w.n[1]*t];const a=p(u0,t0),b=p(u1,t1);
  return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])];}
function buildWalls(){const T=THREE,S=v3.S;if(v3.wallG)S.remove(v3.wallG);const G=new T.Group(),boxes=v3.baseBoxes;
  const wm=new T.InstancedMesh(new T.BoxGeometry(1,1,1),v3.wallMat,boxes.length),M=new T.Matrix4();
  boxes.forEach(([x,y,w,h,z0,z1],i)=>{M.makeScale(w,z1-z0,h);M.setPosition(x+w/2,(z0+z1)/2,y+h/2);wm.setMatrixAt(i,M);});wm.castShadow=wm.receiveShadow=true;G.add(wm);
  const E=[];for(const[x,y,w,h,z0,z1]of boxes){const X=[x,x+w],Z=[y,y+h],Y=[z0,z1];
    for(const a of[0,1])for(const b of[0,1]){E.push(X[a],Y[0],Z[b],X[a],Y[1],Z[b]);E.push(X[0],Y[a],Z[b],X[1],Y[a],Z[b]);E.push(X[a],Y[b],Z[0],X[a],Y[b],Z[1]);}}
  const eg=new T.BufferGeometry();eg.setAttribute('position',new T.Float32BufferAttribute(E,3));G.add(new T.LineSegments(eg,new T.LineBasicMaterial({color:0xb9b4ac,transparent:true,opacity:0.12})));
  S.add(G);v3.wallG=G;v3.block=boxes.filter(b=>b[4]<1600&&b[5]>200).map(b=>b.slice(0,4)).concat(v3.fixBlock,SLANTB);}
function wallSig(){return "";}
function wallElParts(){const out=[];for(const e of wallEls){if(!WK[e.k])continue;const w=wv(e.wall);if(w.item)continue;
    const add=(u0,u1,t0,t1,z0,z1,c)=>{const[x,y,ww,hh]=wRect(w,u0,u1,t0,t1);out.push({P:[[x,y],[x+ww,y],[x+ww,y+hh],[x,y+hh]],z:z0,h:z1-z0,col:c});};
    const u0=e.u,u1=e.u+e.w,v0=e.v,v1=e.v+e.h,cu=(u0+u1)/2,cv=(v0+v1)/2;add(u0,u1,0,24,v0,v1,0xfafafa);
    if(e.k==="zasuvka"){add(cu-22,cu-12,24,27,cv-5,cv+5,0x333333);add(cu+12,cu+22,24,27,cv-5,cv+5,0x333333);}else add(cu-12,cu+12,24,28,cv-20,cv+20,0xe6e6e6);}
  return out;}
function viewUnits(w){const res=[];for(const it of items){const U=cabUnits(it);if(!U)continue;for(const u of U){const g=unitView(it,u);
    if(w.item){if(it.id!==w.item)continue;}else{if(g.nf[0]*w.n[0]+g.nf[1]*w.n[1]<0.9)continue;const back=(g.B0[0]-w.A[0])*w.n[0]+(g.B0[1]-w.A[1])*w.n[1];if(back<-80||back>250)continue;}
    const ua=(g.L0[0]-w.A[0])*w.r[0]+(g.L0[1]-w.A[1])*w.r[1],ub=(g.R0[0]-w.A[0])*w.r[0]+(g.R0[1]-w.A[1])*w.r[1];
    if(Math.max(ua,ub)<0||Math.min(ua,ub)>w.L)continue;res.push({it,u,uL:Math.min(ua,ub),f:getFront(it,u)});}}return res;}
/* presný výrez steny: od rohu po roh, od podlahy po strop */
function wallFrame(){const el=document.getElementById('v3'),cw=el.clientWidth||1,ch=el.clientHeight||1,w=wv(curWall),wb=document.getElementById('wbar'),
  top=wb&&!wb.hidden?wb.offsetTop+wb.offsetHeight+30:120,bot=58,aw=cw-60,ah=Math.max(100,ch-top-bot),s=Math.min(aw/w.L,ah/CEIL),pw=w.L*s,ph=CEIL*s;
  return{w,s,pw,ph,px:(cw-pw)/2,py:top+(ah-ph)/2,cw,ch};}
function setWallCam(){const T=THREE,f=wallFrame(),w=f.w;v3.wf=f;if(!v3.ocam){v3.ocam=new T.OrthographicCamera(-1,1,1,-1,1,10);v3.ocam.layers.enable(1);v3.ocam.layers.enable(2);}
  const D=1500,c=v3.ocam,px=w.A[0]+w.r[0]*w.L/2+w.n[0]*D,pz=w.A[1]+w.r[1]*w.L/2+w.n[1]*D;
  c.position.set(px,CEIL/2,pz);c.up.set(0,1,0);c.lookAt(px-w.n[0],CEIL/2,pz-w.n[1]);
  c.left=-w.L/2;c.right=w.L/2;c.top=CEIL/2;c.bottom=-CEIL/2;c.near=w.item?D-250:D-1300;c.far=w.item?D+1400:D+60;c.updateProjectionMatrix();
  const ov=document.getElementById('wov');Object.assign(ov.style,{left:f.px+"px",top:f.py+"px",width:f.pw+"px",height:f.ph+"px"});drawWall();}
function rowZ(f,u,c,ri){let z=u.z0+f.pl;for(let i=0;i<ri;i++)z+=c.rows[i].h;return z;}
function colX(f,ci){let x=0;for(let i=0;i<ci;i++)x+=f.cols[i].w;return x;}
function drawWall(){const f=v3.wf||wallFrame(),w=f.w,ov=document.getElementById('wov'),k=1/f.s,fs=12*k,B="#1d5fd6";
  ov.setAttribute('viewBox',`0 ${-CEIL} ${w.L} ${CEIL}`);ov.setAttribute('preserveAspectRatio','none');
  const T=(x,y,t,a,c,bold)=>`<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${a||"middle"}" fill="${c||"#1b2430"}" ${bold?'font-weight="700"':""} paint-order="stroke" stroke="#fff" stroke-width="${3*k}" style="font-family:var(--f-num);pointer-events:none">${t}</text>`;
  const dl=(x1,y1,x2,y2,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||B}" stroke-width="${k}" stroke-dasharray="${4*k} ${3*k}" style="pointer-events:none"/>`;
  let g=`<rect x="0" y="${-CEIL}" width="${w.L}" height="${CEIL}" fill="none" stroke="#1b2430" stroke-width="${2*k}" style="pointer-events:none"/>`;
  const VU=viewUnits(w);v3.vu=VU;let selInfo=null;
  for(const{it,u,uL,f:fr}of VU){const isSelU=fsel&&fsel.id===it.id&&fsel.key===u.key,W=u.a1-u.a0;
    if(fr.pl>0)g+=`<rect x="${uL}" y="${-u.z0-fr.pl}" width="${W}" height="${fr.pl}" fill="#1b2430" fill-opacity="0.08" style="pointer-events:none"/>`;
    fr.cols.forEach((c,ci)=>{const x0=uL+colX(fr,ci);c.rows.forEach((r,ri)=>{const z0=rowZ(fr,u,c,ri),on=isSelU&&fsel.ci===ci&&fsel.ri===ri;
      g+=`<rect data-cell="${it.id}|${u.key}|${ci}|${ri}" x="${x0}" y="${-z0-r.h}" width="${c.w}" height="${r.h}" fill="${on?B:"#fff"}" fill-opacity="${on?0.22:0.001}" stroke="${isSelU?B:"rgba(29,95,214,.55)"}" stroke-width="${(on?2.5:1)*k}" style="cursor:pointer"/>`;
      const lab=r.t==="door"?"Dvierka "+({r:"▷",d:"▽",u:"△"}[r.hinge]||"◁"):r.t==="app"?(r.app==="umyvacka"?"Umývačka ▽":APPS[r.app]||"Spotrebič"):r.t==="pull"?"Vysúvacie ⇵":r.t==="sink"?"Pod drez ⇵ (koše)":r.t==="fix"?"Pevný":CT[r.t];
      if(c.w>70*k&&r.h>18*k)g+=T(x0+c.w/2,-z0-r.h/2+4*k,lab,"middle",isSelU?B:"#1b2430");
      if(r.t==="open"||r.t==="door")for(const sz of r.sh||[])if(sz>z0&&sz<z0+r.h)g+=`<line x1="${x0+6*k}" y1="${-sz}" x2="${x0+c.w-6*k}" y2="${-sz}" stroke="#b7863f" stroke-width="${3*k}" style="pointer-events:none"/>`+(isSelU?T(x0+c.w-8*k,-sz-4*k,fmt(sz),"end","#8a5a12"):"");
      if(on)selInfo={x0,z0,c,r,uL,W,u,fr};});});
    if(isSelU){g+=T(uL+W/2,-u.z1-6*k,esc(it.name||"")+(u.nm?" – "+u.nm:"")+" · "+fmt(W)+" mm","middle",B,true);
      fr.cols.forEach((c,ci)=>{const x0=uL+colX(fr,ci);if(ci>0)g+=`<line data-div="c|${ci}" x1="${x0}" y1="${-u.z1}" x2="${x0}" y2="${-u.z0-fr.pl}" stroke="${B}" stroke-opacity="0.01" stroke-width="${14*k}" style="cursor:ew-resize"/>`;
        c.rows.forEach((r,ri)=>{if(ri>0){const z=rowZ(fr,u,c,ri);g+=`<line data-div="r|${ci}|${ri}" x1="${x0}" y1="${-z}" x2="${x0+c.w}" y2="${-z}" stroke="${B}" stroke-opacity="0.01" stroke-width="${14*k}" style="cursor:ns-resize"/>`;}});});}}
  if(selInfo){const{x0,z0,c,r}=selInfo,ym=-z0-r.h/2,xm=x0+c.w/2;
    g+=dl(0,ym,x0,ym)+T(x0/2,ym-5*k,fmt(x0))+dl(x0+c.w,ym,w.L,ym)+T((x0+c.w+w.L)/2,ym-5*k,fmt(w.L-x0-c.w));
    g+=dl(xm,0,xm,-z0)+T(xm+5*k,-z0/2+4*k,fmt(z0),"start")+T(xm,-z0-r.h-5*k,fmt(c.w)+" × "+fmt(r.h),"middle",B,true);}
  for(const e of wallEls){if(e.wall!==w.id||!WK[e.k])continue;const on=e.id===selW;
    g+=`<g data-wid="${e.id}" style="cursor:move"><rect x="${e.u}" y="${-e.v-e.h}" width="${Math.max(e.w,20*k)}" height="${Math.max(e.h,20*k)}" fill="#2f8f57" fill-opacity="0.3" stroke="${on?B:"#2f8f57"}" stroke-width="${(on?2.5:1.5)*k}"/></g>`;
    if(on){const y=-e.v-e.h/2,xm=e.u+e.w/2;g+=dl(0,y,e.u,y)+T(e.u/2,y-5*k,fmt(e.u))+dl(xm,0,xm,-e.v)+T(xm+5*k,-e.v/2+4*k,fmt(e.v),"start");}}
  g+=T(w.L/2,-8*k,fmt(w.L)+" mm","middle","#5d6876");
  ov.innerHTML=g;}
function wNew(k){const w=wv(curWall),K=WK[k];push();const e={id:uid(),wall:w.id,k,u:Math.round(w.L/2/10)*10,v:K.v,w:K.w,h:K.h};wallEls.push(e);selW=e.id;fsel=null;wChanged();}
function wChanged(panelToo=true){if(v3&&v3.mode==="wall")drawWall();sched3d();if(panelToo)renderPanel();save();}
const selHtml=(id,obj,cur,lab)=>`<select id="${id}" style="font:inherit;padding:7px;border-radius:7px;border:1px solid var(--line);background:var(--bg);color:var(--ink);width:100%">${Object.entries(obj).map(([k,v])=>`<option value="${k}" ${k===cur?"selected":""}>${Array.isArray(v)?v[1]:v}</option>`).join("")}</select>`;
function wallPanel(){
  if(!(v3&&v3.on&&v3.mode==="wall"))return false;const w=wv(curWall),q=s=>panel.querySelector(s);let h="";
  const num=(id,l,v,mn,ro)=>`<div class="field"><label for="${id}">${l}</label><div class="unit"><input type="number" id="${id}" min="${mn||0}" step="10" value="${Math.round(v)}" ${ro?"readonly":""}></div></div>`;
  const fld=(l,x)=>`<div class="field"><label>${l}</label>${x}</div>`;
  const it=fsel&&byId(fsel.id),U=it&&cabUnits(it),u=U&&U.find(x=>x.key===fsel.key);
  if(u){const fr=getFront(it,u);if(!fr.cols[fsel.ci]||!fr.cols[fsel.ci].rows[fsel.ri])fsel.ci=fsel.ri=0;const c=fr.cols[fsel.ci],r=c.rows[fsel.ri],z0=rowZ(fr,u,c,fsel.ri);
    h=`<section style="display:grid;gap:10px"><h2>${esc(it.name||"Skrinka")}${u.nm?" – "+u.nm:""}</h2>
      ${fld("Korpus",selHtml("f-km",MATS,fr.mat))}${num("f-pl","Sokel",fr.pl)}
      ${fld("Všetky čelá",`<div class="row">${selHtml("f-am",{"":"— zmeniť materiál všetkých —",...Object.fromEntries(Object.entries(MATS).map(([k,v])=>[k,v[1]]))},"")}</div>`)}</section>
    <section style="display:grid;gap:10px"><h2>Políčko</h2>
      ${fld("Typ",selHtml("f-t",CT,r.t))}
      ${r.t==="door"?fld("Pánty",selHtml("f-hg",{l:"Vľavo",r:"Vpravo",d:"Dole (sklápacie)",u:"Hore (výklopné)"},r.hinge||"l")):""}
      ${r.t==="app"?fld("Spotrebič",selHtml("f-ap",APPS,r.app||"rura")):""}
      ${(r.t==="open"||r.t==="niche"||r.t==="cut")?`<label class="check"><input type="checkbox" id="f-ol" ${r.ol?"checked":""}> Bez steny vľavo (otvorené do susedného priestoru)</label><label class="check"><input type="checkbox" id="f-or" ${r.or?"checked":""}> Bez steny vpravo</label>`:""}
      ${r.t==="door"||r.t==="drawer"||r.t==="pull"||r.t==="fix"||(r.t==="app"&&r.app==="umyvacka")?fld("Materiál čela",selHtml("f-m",MATS,r.mat||fr.mat)):""}
      ${num("f-w","Šírka",c.w,50)}${num("f-h","Výška",r.h,50)}${num("f-z","Od zeme",z0,0,true)}
      ${(r.t==="open"||r.t==="door")?`<div style="display:grid;gap:6px"><div class="muted" style="font-weight:600">Police${r.t==="door"?" za dvierkami":""} (výška od zeme)</div>${(r.sh||[]).map((sz,i)=>`<div class="row" style="flex-wrap:nowrap"><div class="unit" style="flex:1"><input type="number" data-sh="${i}" step="10" value="${Math.round(sz)}"></div><button data-shdel="${i}" aria-label="Zmazať policu">✕</button></div>`).join("")}
        <div class="row"><button id="f-sh1">+ Polica</button><button id="f-sh30">+ o 30 cm vyššie</button></div></div>`:""}
      <div style="display:grid;gap:6px"><div class="muted" style="font-weight:600">Rozdeliť políčko</div><div class="row"><button id="f-h2">Na 2 pod sebou</button><button id="f-v2">Na 2 vedľa seba</button></div>
        <div class="row" style="flex-wrap:nowrap"><div class="unit" style="flex:1"><input type="number" id="f-sz" step="10" value="${Math.round(z0+r.h/2)}" aria-label="Výška deliacej čiary od zeme"></div><button id="f-sv">Vodorovne</button></div>
        <div class="row" style="flex-wrap:nowrap"><div class="unit" style="flex:1"><input type="number" id="f-sx" step="10" value="${Math.round(c.w/2)}" aria-label="Šírka ľavej časti"></div><button id="f-sc">Zvisle</button></div>
        <p class="muted">Vodorovne: výška deliacej čiary od zeme. Zvisle: šírka ľavej časti.</p></div>
      <div class="row">${fsel.ri<c.rows.length-1?`<button id="f-mu">Zlúčiť s políčkom nad</button>`:""}${fsel.ci<fr.cols.length-1?`<button id="f-mr">Zlúčiť so stĺpcom vpravo</button>`:""}<button id="f-rs">Pôvodné rozloženie</button></div>
      <p class="muted">Klikni na políčko vo výkrese. Modré deliace čiary vybranej skrinky ťaháš myšou.</p></section>`;
    panel.innerHTML=h;
    const ed=fn=>{push();const F=ensureFront(it,u.key);fn(F,F.cols[fsel.ci],F.cols[fsel.ci].rows[fsel.ri]);};
    const on=(id,ev,fn,re=true)=>{const el=q(id);if(el)el.addEventListener(ev,()=>{ed((F,C,R)=>fn(F,C,R,el));wChanged(re);});};
    on('#f-km','change',(F,C,R,el)=>F.mat=el.value);on('#f-t','change',(F,C,R,el)=>{R.t=el.value;if(R.t==="open"&&!R.sh)R.sh=[];if(R.t==="app"&&!R.app)R.app="rura";});
    on('#f-ol','change',(F,C,R,el)=>{R.ol=el.checked;});on('#f-or','change',(F,C,R,el)=>{R.or=el.checked;});
    on('#f-hg','change',(F,C,R,el)=>R.hinge=el.value);on('#f-ap','change',(F,C,R,el)=>R.app=el.value);on('#f-m','change',(F,C,R,el)=>R.mat=el.value);
    on('#f-am','change',(F,C,R,el)=>{if(el.value)F.cols.forEach(cc=>cc.rows.forEach(rr=>rr.mat=el.value));});
    on('#f-pl','change',(F,C,R,el)=>{const v=Math.max(0,parseFloat(el.value)||0),d=v-F.pl;F.pl=v;F.cols.forEach(cc=>{cc.rows[0].h=Math.max(40,cc.rows[0].h-d);});});
    on('#f-w','change',(F,C,R,el)=>{const v=Math.max(50,parseFloat(el.value)||0),i=fsel.ci,j=i<F.cols.length-1?i+1:i-1;if(j<0)return;const d=v-C.w;if(F.cols[j].w-d<50)return;C.w=v;F.cols[j].w-=d;});
    on('#f-h','change',(F,C,R,el)=>{const v=Math.max(40,parseFloat(el.value)||0),i=fsel.ri,j=i<C.rows.length-1?i+1:i-1;if(j<0)return;const d=v-R.h;if(C.rows[j].h-d<40)return;R.h=v;C.rows[j].h-=d;});
    on('#f-sv','click',(F,C,R)=>{const v=parseFloat(q('#f-sz').value),z=rowZ(F,u,C,fsel.ri),a=v-z;if(!(a>=40&&R.h-a>=40))return;C.rows.splice(fsel.ri+1,0,{...JSON.parse(JSON.stringify(R)),h:R.h-a});R.h=a;});
    on('#f-sc','click',(F,C,R)=>{const v=parseFloat(q('#f-sx').value);if(!(v>=50&&C.w-v>=50))return;const nc=JSON.parse(JSON.stringify(C));nc.w=C.w-v;C.w=v;nc.rows.forEach(rr=>rr.hinge="r");F.cols.splice(fsel.ci+1,0,nc);});
    on('#f-h2','click',(F,C,R)=>{if(R.h<80)return;const a=R.h/2;C.rows.splice(fsel.ri+1,0,{...JSON.parse(JSON.stringify(R)),h:R.h-a});R.h=a;});
    on('#f-v2','click',(F,C,R)=>{if(C.w<100)return;const nc=JSON.parse(JSON.stringify(C));nc.w=C.w/2;C.w=C.w/2;nc.rows.forEach(rr=>{if(rr.hinge==="l")rr.hinge="r";});F.cols.splice(fsel.ci+1,0,nc);});
    on('#f-mu','click',(F,C,R)=>{const nx=C.rows[fsel.ri+1];R.h+=nx.h;C.rows.splice(fsel.ri+1,1);});
    on('#f-mr','click',(F,C,R)=>{const nx=F.cols[fsel.ci+1];C.w+=nx.w;F.cols.splice(fsel.ci+1,1);});
    on('#f-rs','click',(F)=>{delete it.fr[u.key];fsel.ci=fsel.ri=0;});
    on('#f-sh1','click',(F,C,R)=>{R.sh=R.sh||[];const z=rowZ(F,u,C,fsel.ri);R.sh.push(Math.round(z+R.h/2));});
    on('#f-sh30','click',(F,C,R)=>{R.sh=R.sh||[];const z=rowZ(F,u,C,fsel.ri),last=R.sh.length?Math.max(...R.sh):z;if(last+300<z+R.h-20)R.sh.push(last+300);});
    panel.querySelectorAll('[data-sh]').forEach(el=>el.addEventListener('change',()=>{ed((F,C,R)=>{R.sh[+el.dataset.sh]=parseFloat(el.value)||0;R.sh.sort((a,b)=>a-b);});wChanged();}));
    panel.querySelectorAll('[data-shdel]').forEach(el=>el.addEventListener('click',()=>{ed((F,C,R)=>R.sh.splice(+el.dataset.shdel,1));wChanged();}));
    return true;}
  const e=wallEls.find(x=>x.id===selW);
  if(e){h=`<section style="display:grid;gap:10px"><h2>${WK[e.k].n}</h2>${num("w-u","Od ľavého rohu",e.u)}${num("w-v","Od zeme",e.v)}
      <div class="row"><button id="w-dup">Duplikovať</button><button id="w-del" class="danger">Zmazať</button></div></section>`;
    panel.innerHTML=h;const bn=(id,fn)=>{const el=q(id);el.addEventListener('focus',()=>push(),{once:true});el.addEventListener('input',()=>{const v=parseFloat(el.value);if(isFinite(v)&&v>=0){fn(v);wChanged(false);}});};
    bn('#w-u',v=>e.u=v);bn('#w-v',v=>e.v=v);
    q('#w-dup').onclick=()=>{push();const n={...e,id:uid(),u:e.u+e.w+20};wallEls.push(n);selW=n.id;wChanged();};
    q('#w-del').onclick=()=>{push();wallEls=wallEls.filter(x=>x!==e);selW=null;wChanged();};return true;}
  const VU=v3.vu||[];
  h=`<section style="display:grid;gap:8px"><h2>${esc(w.room)} – ${esc(w.name)}</h2><p class="muted">Dĺžka ${fmt(w.L)} mm, výška ${fmt(CEIL)} mm (podlaha → strop). Klikni na políčko skrinky vo výkrese a uprav ho tu: dvierka, zásuvky, otvorené police, výrez alebo spotrebič a materiál.</p>
    ${VU.length?`<div class="chips">${VU.map(v=>`<button class="chip" data-unit="${v.it.id}|${v.u.key}">${esc(v.it.name||"Skrinka")}${v.u.nm?" – "+v.u.nm:""}</button>`).join("")}</div>`:`<p class="muted">Na tejto stene nie je žiadna skrinka.</p>`}</section>`;
  panel.innerHTML=h;panel.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{const[id,key]=b.dataset.unit.split("|");fsel={id,key,ci:0,ri:0};selW=null;drawWall();renderPanel();});
  return true;}
function fillWallSel(){const sel_=document.getElementById('wsel');let h="";
  h+=`<optgroup label="Nábytok – čelo (aj samostatne stojaci)">${items.filter(i=>cabUnits(i)).map(i=>`<option value="item:${i.id}">Čelo: ${esc(i.name||"skrinka")}${/ostrov/i.test(i.name||"")?" (k linke)":""}</option>`).join("")}</optgroup>`;
  h+=ROOMS.map(([r])=>`<optgroup label="${r}">${WVIEWS.filter(v=>v.room===r).map(v=>`<option value="${v.id}">${r} – ${v.name}</option>`).join("")}</optgroup>`).join("");
  sel_.innerHTML=h;sel_.value=curWall;}
async function openFront(id){if(!(v3&&v3.on))await toggle3d();if(!v3||!v3.on)return;curWall="item:"+id;const U=cabUnits(byId(id));fsel=U?{id,key:U[0].key,ci:0,ri:0}:null;selW=null;fillWallSel();setMode3d("wall");}
function bindWallView(){
  const ov=document.getElementById('wov'),sel_=document.getElementById('wsel');curWall=WVIEWS[0].id;fillWallSel();
  sel_.onchange=()=>{curWall=sel_.value;selW=null;fsel=null;fillWallSel();setWallCam();renderPanel();};
  document.querySelectorAll('#wadd [data-wk]').forEach(b=>b.onclick=()=>wNew(b.dataset.wk));
  document.getElementById('wfurn').onchange=e=>{v3.furn.visible=e.target.checked;};
  let dr=null;const pt=e=>{const r=ov.getBoundingClientRect(),w=wv(curWall);return{u:(e.clientX-r.left)/r.width*w.L,v:CEIL-(e.clientY-r.top)/r.height*CEIL};};
  ov.addEventListener('pointerdown',e=>{const p=pt(e),dv=e.target.closest('[data-div]'),ce=e.target.closest('[data-cell]'),we=e.target.closest('[data-wid]');
    if(dv&&fsel){const it=byId(fsel.id);push();const F=ensureFront(it,fsel.key),a=dv.dataset.div.split("|");dr={m:a[0],ci:+a[1],ri:+a[2],F,p,o:JSON.parse(JSON.stringify(F))};}
    else if(ce){const[id,key,ci,ri]=ce.dataset.cell.split("|");fsel={id,key,ci:+ci,ri:+ri};selW=null;drawWall();renderPanel();return;}
    else if(we){const it=wallEls.find(x=>x.id===we.dataset.wid);push();selW=it.id;fsel=null;dr={m:"w",it,p,o:{...it}};drawWall();renderPanel();}
    else{if(fsel||selW){fsel=null;selW=null;drawWall();renderPanel();}return;}
    ov.setPointerCapture(e.pointerId);e.preventDefault();});
  ov.addEventListener('pointermove',e=>{if(!dr)return;const p=pt(e),du=snap(p.u-dr.p.u),dvv=snap(p.v-dr.p.v);
    if(dr.m==="w"){dr.it.u=dr.o.u+du;dr.it.v=Math.max(0,dr.o.v+dvv);}
    else if(dr.m==="c"){const A=dr.o.cols[dr.ci-1].w,Bw=dr.o.cols[dr.ci].w,d=Math.max(50-A,Math.min(Bw-50,du));dr.F.cols[dr.ci-1].w=A+d;dr.F.cols[dr.ci].w=Bw-d;}
    else if(dr.m==="r"){const R=dr.o.cols[dr.ci].rows,A=R[dr.ri-1].h,Bh=R[dr.ri].h,d=Math.max(40-A,Math.min(Bh-40,dvv));dr.F.cols[dr.ci].rows[dr.ri-1].h=A+d;dr.F.cols[dr.ci].rows[dr.ri].h=Bh-d;}
    drawWall();sched3d();});
  const end=()=>{if(dr){dr=null;renderPanel();save();}};ov.addEventListener('pointerup',end);ov.addEventListener('pointercancel',end);
  window.addEventListener('keydown',e=>{if(!(v3&&v3.on&&v3.mode==="wall")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const it=wallEls.find(x=>x.id===selW);if(!it)return;
    const mv={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];
    if(mv){push();it.u+=mv[0];it.v=Math.max(0,it.v+mv[1]);wChanged();e.preventDefault();e.stopImmediatePropagation();}
    else if(e.key==="Delete"||e.key==="Backspace"){push();wallEls=wallEls.filter(x=>x!==it);selW=null;wChanged();e.preventDefault();e.stopImmediatePropagation();}},true);}

/* podlaha: parkety v celom byte okrem WC a kúpeľne */
let floorSel="skand";
const FLOORS={plan:["Pôdorys (bez parkiet)",null],belsivy:["Dub bielený sivý",[217,212,203]],greige:["Dub greige",[203,191,174]],skand:["Dub škandinávsky",[226,211,187]],
  jasen:["Jaseň svetlý",[228,214,191]],prir:["Dub prírodný svetlý",[214,185,145]],sivohn:["Dub sivohnedý",[183,168,150]],med:["Dub medový",[201,162,115]],karamel:["Dub karamelový",[185,141,95]]};
/* parkety: samostatná plocha s vysoko-rozlíšenou textúrou dosiek (kresba dubu, katedrály, suky, zrazené hrany) */
const PQCACHE={};
function parquetCanvas(key){if(PQCACHE[key])return PQCACHE[key];const F=FLOORS[key]||FLOORS.skand,[R0,G0,B0]=F[1],rustic=/prir|med|karamel|sivohn/.test(key),ash=key==="jasen";
  const PW=190,NC=8,TW=PW*NC,TH=3040,c=document.createElement('canvas');c.width=1024;c.height=2048;const x=c.getContext('2d'),k=c.width/TW,ky=c.height/TH;
  let sd=key.length*977+13;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  const col=(f,a)=>`rgba(${Math.round(R0*f)},${Math.round(G0*f)},${Math.round(B0*f)},${a})`;
  const plank=(px,py,pw,ph)=>{x.save();x.beginPath();x.rect(px,py,pw,ph);x.clip();const v=1+(rnd()-0.5)*(rustic?0.2:0.12);
    const gr=x.createLinearGradient(px,py,px,py+ph);gr.addColorStop(0,col(v*(1+(rnd()-0.5)*0.05),1));gr.addColorStop(1,col(v*(1+(rnd()-0.5)*0.05),1));x.fillStyle=gr;x.fillRect(px,py,pw,ph);
    for(let i=0;i<5;i++){x.fillStyle=col(rnd()<0.5?0.9:1.07,0.10+rnd()*0.12);x.fillRect(px+rnd()*pw,py,4+rnd()*26,ph);}
    const nl=ash?45:70;for(let i=0;i<nl;i++){const gx=px+rnd()*pw,amp=0.6+rnd()*2.5,f=0.004+rnd()*0.01,ph0=rnd()*6;x.strokeStyle=col(0.68+rnd()*0.12,0.05+rnd()*(rustic?0.14:0.1));x.lineWidth=0.5+rnd()*1.3;x.beginPath();
      for(let yy=0;yy<=ph;yy+=24){const xx=gx+Math.sin(yy*f+ph0)*amp;yy?x.lineTo(xx,py+yy):x.moveTo(xx,py+yy);}x.stroke();}
    if(rnd()<(ash?0.6:0.45)){const cx=px+pw*(0.25+rnd()*0.5),cy=py+ph*(0.2+rnd()*0.6),n=5+Math.floor(rnd()*4);x.lineWidth=1.1;
      for(let j=1;j<=n;j++){x.strokeStyle=col(0.7,0.07+rnd()*0.06);x.beginPath();x.ellipse(cx,cy,5+j*(5+rnd()*3),30+j*(28+rnd()*18),0,0,Math.PI);x.stroke();}}
    if(!ash)for(let i=0;i<45;i++){x.fillStyle=col(1.12,0.10+rnd()*0.08);x.fillRect(px+rnd()*pw,py+rnd()*ph,1+rnd()*1.5,3+rnd()*7);}
    const nk=rustic?(rnd()<0.45?1+Math.floor(rnd()*2):0):(rnd()<0.08?1:0);
    for(let i=0;i<nk;i++){const kx=px+pw*(0.15+rnd()*0.7),kyy=py+rnd()*ph,rx=2.5+rnd()*(rustic?6:3),ry=rx*(1.3+rnd()*0.8);x.fillStyle=col(0.5,0.75);x.beginPath();x.ellipse(kx,kyy,rx,ry,0,0,7);x.fill();
      for(let j=1;j<4;j++){x.strokeStyle=col(0.62,0.25/j);x.lineWidth=1;x.beginPath();x.ellipse(kx,kyy,rx+j*3,ry+j*5,0,0,7);x.stroke();}}
    x.fillStyle="rgba(40,30,20,0.32)";x.fillRect(px,py,1.4,ph);x.fillStyle="rgba(255,255,255,0.12)";x.fillRect(px+pw-1.2,py,1.2,ph);
    x.fillStyle="rgba(40,30,20,0.34)";x.fillRect(px,py,pw,1.3);x.fillStyle="rgba(255,255,255,0.10)";x.fillRect(px,py+1.3,pw,1);x.restore();};
  for(let ci=0;ci<NC;ci++){const n=2+Math.floor(rnd()*2),L=[];for(let i=0;i<n;i++)L.push(0.7+rnd()*0.6);const sm=L.reduce((a,b)=>a+b,0);let y0=rnd()*TH;
    for(const l of L){const h=l/sm*TH;for(const off of[0,-TH])plank(ci*PW*k,(y0+off)*ky,PW*k,h*ky);y0+=h;}}
  return PQCACHE[key]=c;}
function setParquet(){if(!v3||!v3.fmask)return;const T=THREE,F=FLOORS[floorSel]||FLOORS.skand;
  if(!v3.pq){const mc=document.createElement('canvas'),fm=v3.fmask;mc.width=fm.naturalWidth;mc.height=fm.naturalHeight;const mx=mc.getContext('2d');mx.drawImage(fm,0,0);mx.fillStyle='#fff';
    {const k=mc.width/W_MM,ky=mc.height/H_MM;for(const[x,y,w,h,t]of OPEN)if(t==="g"||t==="d")mx.fillRect(x*k,y*ky,w*k,(t==="g"?h/2:h)*ky);}
    const mt=new T.CanvasTexture(mc);mt.needsUpdate=true;const mat=new T.MeshStandardMaterial({roughness:0.5,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    mat.onBeforeCompile=sh=>{roomInject(sh);sh.uniforms.maskMap={value:mt};sh.vertexShader=sh.vertexShader.replace('void main() {','varying vec2 vRaw;\nvoid main() {\nvRaw=uv;');
      sh.fragmentShader=sh.fragmentShader.replace('void main() {','uniform sampler2D maskMap;varying vec2 vRaw;\nvoid main() {\nif(texture2D(maskMap,vRaw).a<0.5)discard;');};
    const m=new T.Mesh(new T.PlaneGeometry(W_MM,H_MM),mat);m.rotation.x=-Math.PI/2;m.position.set(W_MM/2,0.5,H_MM/2);m.receiveShadow=true;v3.S.add(m);v3.pq=m;}
  if(!F[1]){v3.pq.visible=false;return;}v3.pq.visible=true;
  const t=new T.CanvasTexture(parquetCanvas(floorSel));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(W_MM/1520,H_MM/3040);t.encoding=T.sRGBEncoding;t.anisotropy=v3.R.capabilities.getMaxAnisotropy();
  const mm=v3.pq.material;if(mm.map)mm.map.dispose();mm.map=t;mm.needsUpdate=true;}
function applyFloor(){if(!v3||!v3.gimg)return;const T=THREE,im=v3.gimg,c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);
  setParquet();
  drawWetFloor(x,c);drawOutside(x,c);
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=v3.R.capabilities.getMaxAnisotropy();
  if(v3.floorMat.map)v3.floorMat.map.dispose();v3.floorMat.map=t;v3.floorMat.needsUpdate=true;}
/* ---------- kúpeľňa (mramor) a WC (obklad 120×60), predsteny, skrinky, WC, zrkadlá ---------- */
let bathSel="kremova", wcSel="kremova";
const MARBLES={kremova:["Krémový obklad (súčasný stav)",[241,235,222],[224,214,197],0.08],statuario:["Statuario biely",[246,246,244],[120,122,128],1.1],carrara:["Carrara biely",[236,236,234],[146,148,154],0.9],calacatta:["Calacatta jemný",[243,240,233],[188,162,124],0.9],
  perla:["Perlový sivo-biely",[222,222,220],[160,162,166],0.7],grigio:["Grigio svetlosivý",[196,198,200],[138,140,146],0.8],ladovy:["Ľadovo biely, jemná sivá žilka",[250,250,249],[178,181,188],0.45],bielymat:["Biely matný (takmer bez žilky)",[247,247,245],[214,214,214],0.25],
  bezkamen:["Svetlý béžový kameň",[239,234,225],[206,196,180],0.35],travertin:["Svetlý travertín krémový",[242,237,228],[196,182,160],0.5],
  kuchyna:["Cream Navona – Kronospan kompakt (kuchyňa)",[176,165,152],[232,226,217],1.0]};
const WCTILES={biela:["Biela",[238,238,235]],svsiva:["Svetlosivá",[206,205,201]],beton:["Betónová sivá",[156,154,148]],antracit:["Antracit",[74,75,78]]};
const TILE_W=600,TILE_H=300; // obklad/dlažba 60×30 (kúpeľňa podľa skenu)
function tileCanvas(kind,key,seed,noGrout){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');let sd=seed||7;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  if(kind==="marble"){const[,b,v,str]=MARBLES[key]||MARBLES.carrara;x.fillStyle=`rgb(${b})`;x.fillRect(0,0,1024,512);
    for(let i=0;i<260;i++){const r=20+rnd()*120,a=0.025+rnd()*0.04;x.fillStyle=`rgba(${v},${a})`;x.beginPath();x.arc(rnd()*1024,rnd()*512,r,0,7);x.fill();}
    x.lineCap="round";for(let i=0;i<9;i++){let px=rnd()*1024,py=rnd()*512;const ang=rnd()*Math.PI*2;x.strokeStyle=`rgba(${v},${(0.18+rnd()*0.35)*str})`;
      for(let s=0;s<3;s++){x.lineWidth=(s===0?3.5:1)*(0.6+rnd());x.beginPath();x.moveTo(px,py);let qx=px,qy=py,a=ang;
        for(let k=0;k<14;k++){a+=(rnd()-0.5)*0.9;const L=25+rnd()*55;const nx=qx+Math.cos(a)*L,ny=qy+Math.sin(a)*L;x.quadraticCurveTo(qx+(rnd()-0.5)*30,qy+(rnd()-0.5)*30,nx,ny);qx=nx;qy=ny;}x.stroke();px+=(rnd()-0.5)*20;py+=(rnd()-0.5)*20;}}}
  else{const[,b]=WCTILES[key]||WCTILES.svsiva;x.fillStyle=`rgb(${b})`;x.fillRect(0,0,1024,512);
    for(let i=0;i<1800;i++){const r=2+rnd()*10,d=(rnd()-0.5)*14;x.fillStyle=`rgba(${d>0?"255,255,255":"0,0,0"},${0.025+rnd()*0.03})`;x.beginPath();x.arc(rnd()*1024,rnd()*512,r,0,7);x.fill();}}
  const lum=(kind==="marble"?(MARBLES[key]||MARBLES.carrara)[1]:(WCTILES[key]||WCTILES.svsiva)[1]).reduce((a,b)=>a+b)/3;
  if(noGrout)return c;x.strokeStyle=lum>110?"rgba(120,118,112,0.75)":"rgba(150,150,150,0.6)";x.lineWidth=3;x.strokeRect(1.5,1.5,1021,509);return c;}
function wetTex(kind,key){const T=THREE,t=new T.CanvasTexture(tileCanvas(kind,key,kind==="marble"?11:5));t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;return t;}
function drawWetFloor(x,c){if(!v3.wmasks)return;const k=c.width/W_MM,ky=c.height/H_MM;
  for(const nm in v3.wmasks){const tc=tileCanvas("marble",bathSel,9),o=document.createElement('canvas');o.width=c.width;o.height=c.height;const ox=o.getContext('2d');
    for(let ty=0;ty<H_MM;ty+=TILE_H)for(let tx=0;tx<W_MM;tx+=TILE_W)ox.drawImage(tc,tx*k,ty*ky,TILE_W*k,TILE_H*ky);
    ox.globalCompositeOperation="destination-in";ox.drawImage(v3.wmasks[nm],0,0,o.width,o.height);x.drawImage(o,0,0);}}
function drawOutside(x,c){const k=c.width/W_MM,ky=c.height/H_MM;x.save();x.beginPath();x.rect(0,0,c.width,c.height);x.moveTo(PLOT[0][0]*k,PLOT[0][1]*ky);for(const[a,b]of PLOT.slice(1))x.lineTo(a*k,b*ky);x.closePath();
  x.fillStyle="#a7a196";x.fill("evenodd");x.restore();}
/* zrkadlo: skutočný odraz (rovinný reflektor) */
function makeMirror(w,h){const T=THREE,rt=new T.WebGLRenderTarget(512,512),vc=new T.PerspectiveCamera(),__l=(vc.layers.set(0),vc.layers.enable(2)),tm=new T.Matrix4();
  const mtl=new T.ShaderMaterial({uniforms:{tDiffuse:{value:rt.texture},textureMatrix:{value:tm},on:{value:1}},
    vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv;void main(){vUv=textureMatrix*vec4(position,1.0);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:"uniform sampler2D tDiffuse;uniform float on;varying vec4 vUv;void main(){vec3 b=texture2DProj(tDiffuse,vUv).rgb;gl_FragColor=vec4(mix(vec3(0.80,0.84,0.86),b*0.93+0.02,on),1.0);}"});
  const m=new T.Mesh(new T.PlaneGeometry(w,h),mtl);m.userData.rt=rt;m.layers.set(2);
  const P=new T.Plane(),N=new T.Vector3(),RW=new T.Vector3(),CW=new T.Vector3(),RM=new T.Matrix4(),LA=new T.Vector3(),V=new T.Vector3(),TG=new T.Vector3(),q=new T.Vector4(),CP=new T.Vector4();
  m.onBeforeRender=(R,S,cam)=>{if(cam.isOrthographicCamera||window.__mirBusy){mtl.uniforms.on.value=window.__mirBusy?0.85:0;return;}mtl.uniforms.on.value=1;
    RW.setFromMatrixPosition(m.matrixWorld);CW.setFromMatrixPosition(cam.matrixWorld);RM.extractRotation(m.matrixWorld);N.set(0,0,1).applyMatrix4(RM);
    V.subVectors(RW,CW);if(V.dot(N)>0||V.length()>5000)return;LA.set(0,0,-1).applyQuaternion(cam.quaternion);if(V.dot(LA)<-600)return;m.userData.fc=(m.userData.fc||Math.floor(Math.random()*3))+1;m.userData.done=true;V.reflect(N).negate();V.add(RW);
    RM.extractRotation(cam.matrixWorld);LA.set(0,0,-1).applyMatrix4(RM).add(CW);TG.subVectors(RW,LA);TG.reflect(N).negate();TG.add(RW);
    vc.position.copy(V);vc.up.set(0,1,0).applyMatrix4(RM).reflect(N);vc.lookAt(TG);vc.far=cam.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);
    tm.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);tm.multiply(vc.projectionMatrix);tm.multiply(vc.matrixWorldInverse);tm.multiply(m.matrixWorld);
    P.setFromNormalAndCoplanarPoint(N,RW);P.applyMatrix4(vc.matrixWorldInverse);CP.set(P.normal.x,P.normal.y,P.normal.z,P.constant);const pm=vc.projectionMatrix;
    q.x=(Math.sign(CP.x)+pm.elements[8])/pm.elements[0];q.y=(Math.sign(CP.y)+pm.elements[9])/pm.elements[5];q.z=-1;q.w=(1+pm.elements[10])/pm.elements[14];
    CP.multiplyScalar(2/CP.dot(q));pm.elements[2]=CP.x;pm.elements[6]=CP.y;pm.elements[10]=CP.z+1;pm.elements[14]=CP.w;
    rt.texture.encoding=R.outputEncoding;m.visible=false;window.__mirBusy=true;const cur=R.getRenderTarget(),sa=R.shadowMap.autoUpdate,sc=R.getScissorTest();R.shadowMap.autoUpdate=false;R.setScissorTest(false);
    R.setRenderTarget(rt);R.clear();R.render(S,vc);R.setRenderTarget(cur);R.shadowMap.autoUpdate=sa;R.setScissorTest(sc);m.visible=true;window.__mirBusy=false;};
  return m;}
// statické prvky: predsteny s Geberitom, skrinky, závesné WC, zrkadlová skrinka
function wetFixed(){return [];}
// obklad v jednej línii: UV v mm podľa svetových súradníc (rady od podlahy, škáry naprieč všetkými stenami a predstenami)
function worldUV(g,ox=0,oy=0){const P=g.attributes.position,N=(g.computeVertexNormals(),g.attributes.normal),uv=new Float32Array(P.count*2);
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),nx=Math.abs(N.getX(i)),ny=Math.abs(N.getY(i)),nz=Math.abs(N.getZ(i));
    if(ny>0.7){uv[2*i]=x-ox;uv[2*i+1]=z-oy;}else if(nx>nz){uv[2*i]=z-oy;uv[2*i+1]=y;}else{uv[2*i]=x-ox;uv[2*i+1]=y;}}
  g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g;}
function buildWet(){const T=THREE,S=v3.S;if(v3.wetG){S.remove(v3.wetG);v3.wetG.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.userData.rt)o.userData.rt.dispose();});}
  const G=new T.Group(),tx={},rough={};for(const nm in WETFACES){tx[nm]=wetTex("marble",bathSel);rough[nm]=wetRough(bathSel);}
  const cladMat=(nm,len,hgt)=>{const t=tx[nm].clone();t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/TILE_W,1/TILE_H);return new T.MeshStandardMaterial({map:t,roughness:rough[nm],metalness:0});};
  for(const nm in WETFACES)for(const[o,a0,a1,c,n,q5,q6]of WETFACES[nm]){const L=a1-a0,z0=q5===true?DTOP:(+q5||0),H=(q6!=null?+q6:CEIL)-z0,m=new T.Mesh(new T.PlaneGeometry(L,H),cladMat(nm,L,H));
    if(o==="h"){m.position.set((a0+a1)/2,z0+H/2,c+n*4);if(n<0)m.rotation.y=Math.PI;}else{m.position.set(c+n*4,z0+H/2,(a0+a1)/2);m.rotation.y=n>0?Math.PI/2:-Math.PI/2;}
    m.updateMatrix();m.geometry.applyMatrix4(m.matrix);m.position.set(0,0,0);m.rotation.set(0,0,0);{const cc=(a0+a1)/2-TILE_W/2;worldUV(m.geometry,o==="h"?cc:0,o==="v"?cc:0);}m.receiveShadow=true;G.add(m);}
  for(const p of wetFixed()){const[x0,x1,y0,y1,z0,z1]=p.b,w=x1-x0,d=y1-y0,h=z1-z0;
    if(p.mirror){const fr=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:0x8d969b,roughness:0.2}));fr.position.set((x0+x1)/2,(z0+z1)/2,(y0+y1)/2);G.add(fr);
      const mm=makeMirror(w-4,h-4);mm.position.set((x0+x1)/2,(z0+z1)/2,y1+1);G.add(mm);continue;}
    if(p.clad){const mats=[];const t=tx[p.clad];for(const[l,hh]of[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]]){const c=t.clone();c.needsUpdate=true;c.repeat.set(l/TILE_W,hh/TILE_H);mats.push(new T.MeshStandardMaterial({map:c,roughness:rough[p.clad]}));}
      const m=new T.Mesh(new T.BoxGeometry(w,h,d),mats);m.position.set((x0+x1)/2,(z0+z1)/2,(y0+y1)/2);m.castShadow=m.receiveShadow=true;G.add(m);continue;}
    if(p.c===0xdfc195&&!p.emis){const m=new T.Mesh(prism([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],z0,h),texMat("wood"));m.castShadow=m.receiveShadow=true;G.add(m);continue;}
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),p.emis?new T.MeshBasicMaterial({color:p.c}):p.c===0xdfc195?texMat("wood"):new T.MeshStandardMaterial({color:p.c,roughness:p.c===0x141414?0.4:0.7}));m.position.set((x0+x1)/2,(z0+z1)/2,(y0+y1)/2);m.castShadow=m.receiveShadow=true;G.add(m);}
  S.add(G);v3.wetG=G;}
function wetSelects(){const bs=document.getElementById('bsel'),ws=document.getElementById('csel');
  if(!MARBLES[bathSel]||bathSel==="kuchyna")bathSel="statuario";bs.innerHTML=Object.entries(MARBLES).filter(([k])=>k!=="kuchyna").map(([k,v])=>`<option value="${k}">Dlažba: ${v[0]}</option>`).join("");bs.value=bathSel;ws.hidden=true;
  bs.onchange=()=>{bathSel=bs.value;buildWet();applyFloor();sched3d();save();};}

let v3=null; // stav 3D
try{window.__dom={get v3(){return v3;},get items(){return items;},get RU(){return RU;},get LS(){return LS;},dbg:{setPaintMode:o=>setPaintMode(o),paintSet:c=>paintSet(c),faces:()=>paintFaces(),sel:id=>{paintSel=id;paintHi();renderPanel();},setRoof:o=>setRoof(o)}};}catch(e){}
function sched3d(){if(v3&&v3.on&&!v3.pending){v3.pending=true;requestAnimationFrame(()=>{v3.pending=false;build3d();precompile();});}}
function loadThree(){return window.THREE?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
const MCACHE={};
const WOODX={wenge:["Wenge (tmavá dyha)",[62,44,37],[44,30,25],[80,60,50],[30,20,16]],teak:["Teak (záhradný)",[150,104,62],[112,74,42],[178,132,88],[78,50,28]],orech:["Orech tmavý",[112,82,60],[80,56,40],[140,108,82],[52,36,24]]};
const WOODS={shinnoki:["Shinnoki prírodná dubová dyha",[182,148,114],[142,110,80],[204,176,146],[100,76,54]],dub:["Dub pôvodný (teplý)",[179,149,117],[138,106,74],[205,176,140],[92,64,40]],prir:["Dub prírodný svetlý",[192,168,139],[152,128,102],[215,195,170],[112,90,68]],
  skand:["Dub bielený / škandinávsky",[213,200,181],[177,162,143],[231,221,206],[140,123,104]],greige:["Dub piesočný (greige)",[187,174,158],[147,134,119],[209,198,184],[108,97,84]],
  jasen:["Jaseň svetlý",[222,211,192],[190,176,154],[237,230,217],[150,134,112]]};
let woodSel="dub",plinthSel="tmava";
const PLINTHS={kasmir:["Kašmír (ako kuchynské skrinky)",0xcdc5bb],tmava:["Tmavý (hnedočierny)",0x2a2420],antracit:["Antracit",0x3a3d42],hlinik:["Hliník (strieborný)",0xb4b9be],biela:["Biela ako dvierka",0xf4f2ee],dub:["Dub ako korpus",null],podlaha:["Ako podlaha",null]};
function plinthMat(){const k=plinthSel;let key="pl:"+k+(k==="podlaha"?floorSel:"");if(k==="dub")return texMat("wood");if(MCACHE[key])return MCACHE[key];
  if(k==="podlaha"){const F=(FLOORS[floorSel]||FLOORS.skand)[1]||[200,190,175];return MCACHE[key]=new THREE.MeshStandardMaterial({color:new THREE.Color(`rgb(${F[0]},${F[1]},${F[2]})`),roughness:0.7});}
  const P=PLINTHS[k]||PLINTHS.tmava;return MCACHE[key]=new THREE.MeshStandardMaterial({color:P[1],roughness:k==="hlinik"?0.35:0.7,metalness:k==="hlinik"?0.6:0});}
function woodTex(key){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');let sd=21;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  const[,WB,WD,WL,WG]=WOODS[key||woodSel]||WOODX[key]||WOODS.dub;
  x.fillStyle=`rgb(${WB})`;x.fillRect(0,0,1024,1024);for(let i=0;i<14;i++){x.fillStyle=`rgba(${rnd()<0.5?WD:WL},${0.10+rnd()*0.12})`;x.fillRect(rnd()*1024,0,20+rnd()*120,1024);}
  for(let i=0;i<520;i++){const x0=rnd()*1024,w=0.6+rnd()*2.2;x.strokeStyle=`rgba(${rnd()<0.6?WG:WL},${0.08+rnd()*0.22})`;x.lineWidth=w;x.beginPath();x.moveTo(x0,0);
    let px=x0;for(let y=0;y<=1024;y+=64){px+=(rnd()-0.5)*5;x.lineTo(px,y);}x.stroke();}
  return c;}
function setWood(){if(!window.THREE)return;const m=MCACHE.wood;if(m&&m.map){m.map.image=woodTex();m.map.needsUpdate=true;}}
function rattanTex(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');let sd=77;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  x.fillStyle="#2a2b2d";x.fillRect(0,0,512,512);const S=32,W=24;
  for(let i=0;i<16;i++)for(let j=0;j<16;j++){const hor=(i+j)%2===0,cx=i*S,cy=j*S,v=0.85+rnd()*0.3;
    const g=hor?x.createLinearGradient(cx,cy+4,cx,cy+4+W):x.createLinearGradient(cx+4,cy,cx+4+W,cy);g.addColorStop(0,`rgb(${60*v|0},${62*v|0},${66*v|0})`);g.addColorStop(0.5,`rgb(${98*v|0},${100*v|0},${104*v|0})`);g.addColorStop(1,`rgb(${55*v|0},${57*v|0},${60*v|0})`);
    x.fillStyle=g;if(hor)x.fillRect(cx,cy+4,S,W);else x.fillRect(cx+4,cy,W,S);
    x.strokeStyle="rgba(20,20,22,0.5)";x.lineWidth=1;for(let k=1;k<3;k++){x.beginPath();if(hor){x.moveTo(cx,cy+4+k*W/3);x.lineTo(cx+S,cy+4+k*W/3);}else{x.moveTo(cx+4+k*W/3,cy);x.lineTo(cx+4+k*W/3,cy+S);}x.stroke();}}
  return c;}
function texMat(kind){if(MCACHE[kind])return MCACHE[kind];const T=THREE;let c,rx,ry;
  if(kind==="wood"){c=woodTex();rx=1/1000;ry=1/1000;}else if(kind.startsWith("wood:")){c=woodTex(kind.slice(5));rx=1/1000;ry=1/1000;}else if(kind==="rattan"){c=rattanTex();rx=1/400;ry=1/400;}else if(kind==="floral"){c=floralTex();rx=1/1200;ry=1/600;}else if(kind.startsWith("wet:")){c=tileCanvas("marble",kind.slice(4),11);rx=1/TILE_W;ry=1/TILE_H;}else{c=tileCanvas("marble","kuchyna",31,true);rx=1/2600;ry=1/1300;} // veľkoformátová doska – bez opakovania švu na výške ostrovčeka/obkladu
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=T.sRGBEncoding;t.anisotropy=8;
  return MCACHE[kind]=new T.MeshStandardMaterial({map:t,roughness:/^wood/.test(kind)?0.58:kind==="rattan"?0.85:kind==="marble"?0.48:wetRough(kind.slice(4)),bumpMap:/^wood/.test(kind)?t:null,bumpScale:0.25});}
// obklad: matný / prírodný kameň je drsnejší, leštený mramor odráža
// čierny dekor s bielymi kvetmi (niky nad vaňou) – 2 dlaždice 60×30 na textúru
function floralTex(){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle="#1e1a19";x.fillRect(0,0,1024,512);
  x.strokeStyle="rgba(240,234,224,0.92)";x.fillStyle="rgba(236,230,220,0.9)";x.lineWidth=4;x.lineCap="round";
  x.beginPath();x.moveTo(-20,330);for(let i=0;i<=8;i++)x.quadraticCurveTo(i*130+40,i%2?250:400,i*130+105,320);x.stroke();
  const fl=(cx,cy,R,rot)=>{for(let k=0;k<5;k++){const a=rot+k*Math.PI*2/5,ax=cx+Math.cos(a)*R,ay=cy+Math.sin(a)*R,b1=a-0.45,b2=a+0.45;
      x.beginPath();x.moveTo(cx,cy);x.quadraticCurveTo(cx+Math.cos(b1)*R*0.9,cy+Math.sin(b1)*R*0.9,ax,ay);x.quadraticCurveTo(cx+Math.cos(b2)*R*0.9,cy+Math.sin(b2)*R*0.9,cx,cy);x.stroke();
      if(k%2===0){x.beginPath();x.ellipse(cx+Math.cos(a)*R*0.55,cy+Math.sin(a)*R*0.55,R*0.16,R*0.05,a,0,7);x.fill();}}};
  fl(170,230,120,0.3);fl(520,180,95,1.1);fl(840,260,130,2.0);fl(360,420,70,0.7);fl(690,430,60,1.6);
  x.strokeStyle="rgba(120,118,112,0.75)";x.lineWidth=3;x.strokeRect(1.5,1.5,509,509);x.strokeRect(513.5,1.5,509,509);return c;}
function wetRough(k){return /mat|trav|bez|kamen|svsiva|beton|antracit/.test(k||"")?0.5:0.16;}
function mat(col,glass,emis){if(col==="plinth")return plinthMat();if(typeof col==="string"&&col.startsWith("wood:"))return col==="wood:"?texMat("wood"):texMat(col);if(col==="rattan")return texMat("rattan");if(col==="wet")return texMat("wet:"+bathSel);if(col==="floral")return texMat("floral");if(!glass&&!emis){if(col===0xdfc195)return texMat("wood");if(col===0xf3f0ea||col===0xe7ddcd)return texMat("marble");}
  return mat0(col,glass,emis);}
const FABRIC_COLS=new Set([0xc4b192,0xb39f80,0xeee8de,0xfbf9f5,0xe2d7c4,0x6b6157,0x3a3f47]);
// povrchové úpravy = reálne odrážanie svetla: [drsnosť 0 (zrkadlový lesk) … 1 (úplne matné), kovovosť 0 (lak, plast, keramika) / 1 (kov)]
const FIN={def:[0.8,0],paint:[0.9,0],supermatt:[0.84,0],matt:[0.7,0],satin:[0.45,0],gloss:[0.2,0],ceramic:[0.07,0],glassblk:[0.05,0],plastic:[0.42,0],rubber:[0.9,0],fabric:[0.97,0],
  chrome:[0.1,1],steel:[0.3,1],alu:[0.36,1],brass:[0.3,1],blackmetal:[0.48,0.8],powder:[0.62,0],leaf:[0.6,0],terracotta:[0.88,0],concrete:[0.95,0],stone:[0.42,0],screen:[0.3,0]};
const COLFIN=new Map([[0xcdc5bb,"supermatt"],[0xf4f2ee,"supermatt"],[0x1d1e20,"supermatt"],[0x3a3d42,"supermatt"],[0xe4d9c6,"matt"],[0xf1e8d6,"supermatt"],[0xb4a090,"supermatt"],
  [0xb9c0c7,"steel"],[0xb9bec3,"chrome"],[0xd2d6da,"chrome"],[0xbfc4c9,"steel"],[0x9aa0a6,"steel"],[0xb5bbc1,"steel"],[0xd4d7da,"steel"],[0x8a8f94,"steel"],[0x8f969c,"steel"],
  [0x9ca2a8,"plastic"],[0x8d939a,"plastic"],[0xbfc3c7,"alu"],[0x8d969b,"alu"],[0xb8bcc0,"alu"],[0x3a3c40,"alu"],[0xb4b9be,"alu"],
  [0x2a3036,"glassblk"],[0x22262b,"glassblk"],[0x2e3238,"glassblk"],[0x101113,"glassblk"],[0x0d0d0f,"glassblk"],[0x3b3f45,"glassblk"],[0x15171a,"glassblk"],[0x4a4d52,"glassblk"],
  [0x161617,"blackmetal"],[0x050505,"blackmetal"],[0x111111,"blackmetal"],[0x1c1c1d,"powder"],[0x2b2b2b,"powder"],[0x0e0f11,"powder"],[0x33363b,"powder"],[0x2b2d30,"powder"],[0x111214,"powder"],[0x2a2c2f,"powder"],[0x383b40,"powder"],
  [0x2b2c2e,"matt"],[0x232426,"matt"],[0xe9ecee,"ceramic"],[0xdfe3e6,"ceramic"],[0xf7f7f5,"ceramic"],[0xfafafa,"ceramic"],
  [0xf6f6f4,"plastic"],[0xe9e9e7,"plastic"],[0xdedede,"plastic"],[0x3a3d40,"plastic"],[0x55585c,"plastic"],[0xf2f4f5,"plastic"],[0xd9dde0,"plastic"],[0xc9d2d8,"plastic"],[0xcfd8de,"plastic"],[0xcfd6db,"plastic"],
  [0xf1f1f0,"plastic"],[0xdcdcdc,"plastic"],[0x2c2d30,"plastic"],[0x1d1e21,"glassblk"],[0x1a1b1d,"satin"],[0x16171a,"satin"],[0x101112,"plastic"],[0x0d0d0e,"plastic"],[0x777777,"plastic"],[0x555555,"plastic"],[0x1b1b1c,"plastic"],
  [0xf2f2f0,"satin"],[0xe6e4e0,"satin"],[0xd8d2c8,"satin"],[0xece8e1,"satin"],[0xb59b6a,"brass"],[0xefe7da,"fabric"],[0xf1ebe0,"fabric"],[0xe9e3d8,"fabric"],
  [0xb5653b,"terracotta"],[0x2f3134,"matt"],[0x3a2a1c,"rubber"],[0x222326,"rubber"],[0xc2c1bc,"concrete"],[0xa7a196,"concrete"],[0x6e6a64,"matt"],[0x2a2420,"matt"],[0xc49a6c,"matt"],[0x2b2f36,"plastic"],[0x6f6a62,"matt"]]);
function setFin(m,f){const F=FIN[f];if(!F||!m||!m.isMeshStandardMaterial)return m;m.roughness=F[0];m.metalness=F[1];m.userData.fin=f;return m;}
function finFor(col){return COLFIN.get(col)||"def";}
function fabricTex(){if(MCACHE._fab)return MCACHE._fab;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');let sd=9;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  x.fillStyle="#808080";x.fillRect(0,0,256,256);for(let i=0;i<64;i++){x.fillStyle=`rgba(255,255,255,${0.12+rnd()*0.12})`;x.fillRect(0,i*4,256,2);x.fillStyle=`rgba(0,0,0,${0.10+rnd()*0.1})`;x.fillRect(i*4,0,2,256);}
  for(let i=0;i<3000;i++){x.fillStyle=`rgba(${rnd()<0.5?0:255},${rnd()<0.5?0:255},${rnd()<0.5?0:255},0.06)`;x.fillRect(rnd()*256,rnd()*256,1.5,1.5);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/90,1/90);return MCACHE._fab=t;}
function fabricMap(){if(MCACHE._fabm)return MCACHE._fabm;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');let sd=5;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  x.fillStyle="#f6f6f6";x.fillRect(0,0,256,256);for(let i=0;i<64;i++){x.fillStyle=`rgba(0,0,0,${0.03+rnd()*0.05})`;x.fillRect(0,i*4+2,256,2);x.fillStyle=`rgba(0,0,0,${0.02+rnd()*0.04})`;x.fillRect(i*4+2,0,2,256);}
  for(let i=0;i<1400;i++){x.fillStyle=`rgba(0,0,0,${rnd()*0.07})`;x.fillRect(rnd()*256,rnd()*256,2+rnd()*5,1.5);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/90,1/90);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return MCACHE._fabm=t;}
function mat0(col,glass,emis){if(!glass&&!emis&&FABRIC_COLS.has(col)){const k="fab"+col;return MCACHE[k]||(MCACHE[k]=new THREE.MeshStandardMaterial({color:col,roughness:0.97,map:fabricMap(),bumpMap:fabricTex(),bumpScale:1.3}));}if(emis)return new THREE.MeshBasicMaterial({color:col});if(glass){const g=new THREE.MeshStandardMaterial({color:0xeef3f4,transparent:true,opacity:0.12,roughness:0.03,metalness:0,depthWrite:false,side:THREE.DoubleSide});g.userData.glass=true;return g;}return setFin(new THREE.MeshStandardMaterial({color:col}),finFor(col));}
function prism(P,z,h,bev,holes){const s=new THREE.Shape(P.map(([x,y])=>new THREE.Vector2(x,y)));if(holes)for(const H of holes)s.holes.push(new THREE.Path(H.map(([x,y])=>new THREE.Vector2(x,y))));let b=bev?Math.min(bev,h/2.2,...P.map((p,i)=>Math.hypot(p[0]-P[(i+1)%P.length][0],p[1]-P[(i+1)%P.length][1])/2.2)):0;
  const g=b>1?new THREE.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3}):new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(Math.PI/2);g.translate(0,z+h-b,0);return g;}
function init3d(){
  const T=THREE, cv=document.getElementById('c3');
  T.MeshStandardMaterial.prototype.onBeforeCompile=function(sh){roomInject(sh);};
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=0.92;R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;R.shadowMap.type=T.PCFSoftShadowMap;
  const S=new T.Scene();S.background=new T.Color(0xcfe2f0);
  const cam=new T.PerspectiveCamera(55,1,30,200000);cam.layers.enable(1);cam.layers.enable(2);
  // reálna obloha so slnkom (len v realistickom režime) – guľa okolo kamery
  const sky=new T.Mesh(new T.SphereGeometry(150000,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{sd:{value:new T.Vector3(0,1,0)},tw:{value:1},wb:{value:new T.Vector3(1,1,1)},outK:RU.outK,cap:{value:0}},
    vertexShader:"varying vec3 vD;void main(){vD=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position=p.xyww;}",
    fragmentShader:`uniform vec3 sd;uniform float tw;uniform vec3 wb;uniform float outK;uniform float cap;varying vec3 vD;
${INV_TONE}
void main(){vec3 d=normalize(vD),s=normalize(sd);float h=max(d.y,0.),se=s.y,cs=dot(d,s),warm=1.-smoothstep(0.,.28,se);
 vec3 zen=mix(vec3(.025,.035,.08),vec3(.20,.42,.82),tw),hor=mix(vec3(.05,.07,.13),vec3(.80,.87,.95),tw);
 hor=mix(hor,vec3(1.,.60,.33),warm*tw*(.25+.75*pow(cs*.5+.5,3.)));zen=mix(zen,vec3(.32,.40,.62),warm*tw*.35);
 vec3 c=mix(hor,zen,pow(h,.5));if(d.y<0.)c=hor*.8;
 vec3 sc=mix(vec3(1.,.97,.90),vec3(1.,.58,.28),warm);float up=step(-.03,se);
 c+=sc*up*(pow(max(cs,0.),900.)*.9+pow(max(cs,0.),60.)*.35+pow(max(cs,0.),6.)*.10*tw);
 c=mix(c,sc*1.4,smoothstep(.99993,.99996,cs)*up);
 vec3 L=invTone(sRGBToLinear(vec4(min(c,vec3(.97)),1.)).rgb)*.6316*mix(.015,1.,tw*tw);
 if(cap>.5)L=mix(vec3(dot(L,vec3(.2126,.7152,.0722))),L,.2); // ako svetlo je obloha menej sýta než jej farba na obrazovke (reálne ~6500–9000 K)
 gl_FragColor=vec4(L*wb*outK,1.); // v noci je obloha naozaj tmavá (oproti svietiacej izbe ~1000×) // jas oblohy ako svetlo (rovnaký vzhľad pri expozícii 0,95)
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`}));
  sky.frustumCulled=false;sky.renderOrder=-10;sky.visible=false;sky.onBeforeRender=(r,sc,c)=>{sky.position.setFromMatrixPosition(c.matrixWorld);sky.updateMatrixWorld();};S.add(sky);
  const hemi=new T.HemisphereLight(0xfdfbf7,0xa59d8e,0.62);S.add(hemi);const sun=new T.DirectionalLight(0xfff3e2,1.25);sun.position.set(HX.center[0]+4000,12000,HX.center[1]+10000);sun.target.position.set(HX.center[0],0,HX.center[1]);S.add(sun.target);
  sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-16000,right:16000,top:16000,bottom:-16000,near:2000,far:50000});sun.shadow.bias=-0.0004;sun.shadow.normalBias=12;sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true;S.add(sun);
  const fill=new T.DirectionalLight(0xe8eef5,0.35);fill.position.set(HX.center[0]-12000,9000,HX.center[1]-10000);S.add(fill);const lampG=new T.Group();S.add(lampG);
  const floorMat=new T.MeshStandardMaterial({color:0xffffff,roughness:0.82});{const im=new Image(),mk=new Image(),wk=Object.keys(WETMASK),wi=wk.map(()=>new Image());let n=0;const N=2+wk.length,done=()=>{if(++n===N&&v3){v3.gimg=im;v3.fmask=mk;v3.wmasks=Object.fromEntries(wk.map((k,i)=>[k,wi[i]]));applyFloor();buildGarden();}};for(const i of[im,mk,...wi])i.onload=done;im.src=GROUND;mk.src=FLOORMASK;wk.forEach((k,i)=>wi[i].src=WETMASK[k]);}
  const fl=new T.Mesh(new T.PlaneGeometry(W_MM,H_MM),floorMat);fl.rotation.x=-Math.PI/2;fl.position.set(W_MM/2,0,H_MM/2);fl.receiveShadow=true;S.add(fl);
  const gr=new T.Mesh(new T.PlaneGeometry(200000,200000),new T.MeshStandardMaterial({color:0xa7a196,roughness:1}));gr.receiveShadow=true;gr.rotation.x=-Math.PI/2;gr.position.set(W_MM/2,-5,H_MM/2);S.add(gr);
  // steny + nadpražia + parapety jedným InstancedMesh (obvodové steny až po odkvap, vnútorné po strop)
  const EXTH=HX.roof.eave,WH=i=>WALLX.includes(i)?EXTH:CEIL,wallAt=(x,y,w,h)=>{for(const i of WALLX){const q=WALLS[i];if(x>=q[0]-1&&y>=q[1]-1&&x+w<=q[0]+q[2]+1&&y+h<=q[1]+q[3]+1)return EXTH;}return CEIL;};
  const boxes=WALLS.map(([x,y,w,h],i)=>[x,y,w,h,0,WH(i)]);const glass=[],block=WALLS.slice();
  OPEN.forEach(([x,y,w,h,t,sill,top,fl],oi)=>{const Hw=wallAt(x,y,w,h),L=Math.max(w,h),V=h>w,a0=V?y:x;
    if(t==="d")boxes.push([x,y,w,h,(top||1970)+80,Hw]);
    const one=fl&&fl.split===0; // jedno krídlo / pevné sklo
    if(t==="w"){boxes.push([x,y,w,h,0,sill],[x,y,w,h,top,Hw]);glass.push([x,y,w,h,sill,top,L>=1400&&!one?[Math.round(a0+L/2)]:[],0,fl,oi]);block.push([x,y,w,h]);}
    if(t==="g"){boxes.push([x,y,w,h,top,Hw]);glass.push([x,y,w,h,0,top,one?[]:[Math.round(a0+L/2)],0,fl,oi]);if(one)block.push([x,y,w,h]);}});
  const wallMat=new T.MeshStandardMaterial({color:0xfcfcfa,roughness:0.9,emissive:0x1c1c1b});
  const gm=mat(C3.glass,true),fm=new T.MeshStandardMaterial({color:0x6b4428,roughness:0.55,metalness:0}),sw=new T.MeshStandardMaterial({color:0xfafaf8,roughness:0.35});
  const bx=(x0,x1,y0,y1,z0,z1,m)=>{const o=new T.Mesh(new T.BoxGeometry(x1-x0,z1-z0,y1-y0),m);o.position.set((x0+x1)/2,(z0+z1)/2,(y0+y1)/2);o.receiveShadow=true;o.castShadow=!m.transparent;S.add(o);};
  const fw=fm,winMov={},sillOut=new T.MeshStandardMaterial({color:0x5a3a22,roughness:0.5,metalness:0.2});
  for(const[gx,gy,gw,gh,z0,z1,sp,fixd,fl,oi]of glass){ // okno: hnedý rám (zlatý dub / orech) v strede steny; sklo; biely vnútorný a hnedý vonkajší parapet
    const V=gh>gw,x=V?gy:gx,y=V?gx:gy,w=V?gh:gw,h=V?gw:gh,b=(a0,a1,c0,c1,za,zb,m)=>V?bx(c0,c1,a0,a1,za,zb,m):bx(a0,a1,c0,c1,za,zb,m);
    const F=70,fy=y+h/2,f0=fy-35,f1=fy+35,cuts=[x,...sp,x+w],inLo=(fl&&fl.in||-1)<0; // inLo: interiér na strane menšej súradnice
    const fr=(a0,a1,za,zb)=>{b(a0,a1,f0,f1,za,zb,fm);};
    fr(x,x+F,z0,z1);fr(x+w-F,x+w,z0,z1);fr(x,x+w,z1-F,z1);fr(x,x+w,z0,z0+F);
    for(const cx of sp)fr(cx-40,cx+40,z0,z1);
    const sm=fm,isTer=!V&&z0===0&&sp.length&&!fixd,key="ter"+oi; // terasové dvere: ľavé krídlo sa otvára dovnútra (pánty vľavo)
    const sy=inLo?-1:1,ip=inLo?fy-28:fy+28; // krídla na strane interiéru
    let tb=b;if(isTer){const piv=[x+F/2+5,0,ip],grp=new T.Group();grp.position.set(...piv);const mv={t:"door",piv,ax:[0,1,0],far:[sp[0],0,ip],n:[0,sy],ang:85};
      winMov[key]={mv,grp,t:0,A:new T.Vector3(0,1,0),s:new T.Vector3().crossVectors(new T.Vector3(0,1,0),new T.Vector3(sp[0]-piv[0],0,0)).dot(new T.Vector3(0,0,sy))>=0?1:-1,off:piv};
      tb=(x0,x1,y0,y1,za,zb,m)=>{const o=new T.Mesh(new T.BoxGeometry(x1-x0,zb-za,y1-y0),m);o.position.set((x0+x1)/2-piv[0],(za+zb)/2,(y0+y1)/2-piv[2]);o.userData.mv=key;o.receiveShadow=true;o.castShadow=!m.transparent;grp.add(o);};}
    const S0=inLo?fy-28:fy+18,S1=inLo?fy-18:fy+28;
    if(!fixd)for(let i=0;i<cuts.length-1;i++){const a0=cuts[i],a1=cuts[i+1],q=50,B=(isTer&&i===0)?tb:b;B(a0+F/2+5,a1-F/2-5,S0,S1,z0+F,z0+F+q,sm);B(a0+F/2+5,a1-F/2-5,S0,S1,z1-F-q,z1-F,sm);
      B(a0+F/2+5,a0+F/2+5+q,S0,S1,z0+F,z1-F,sm);B(a1-F/2-5-q,a1-F/2-5,S0,S1,z0+F,z1-F,sm);}
    if(isTer){tb(x+F,sp[0]-40,inLo?fy-23:fy+15,inLo?fy-15:fy+23,z0+F,z1-F,gm);b(sp[0]+40,x+w-F,fy-5,fy+5,z0+F,z1-F,gm);}else b(x+F,x+w-F,fy-5,fy+5,z0+F,z1-F,gm);
    if(sp.length){const km=new T.MeshStandardMaterial({color:0xb8b8b4,metalness:0.6,roughness:0.35}),zh=z0>0?Math.round((z0+z1)/2):1000,fi=inLo?f0:f1,dd=inLo?-1:1,
      hd=(hx,dir,B)=>{B(hx-15,hx+15,Math.min(fi,fi+dd*12),Math.max(fi,fi+dd*12),zh-45,zh+65,km);B(hx-12,hx+12,Math.min(fi+dd*12,fi+dd*40),Math.max(fi+dd*12,fi+dd*40),zh,zh+20,km);
        const e0=fi+dd*40,e1=fi+dd*62;if(dir<0)B(hx-160,hx+12,Math.min(e0,e1),Math.max(e0,e1),zh,zh+20,km);else B(hx-12,hx+160,Math.min(e0,e1),Math.max(e0,e1),zh,zh+20,km);};
      hd(sp[0]-40-90,-1,isTer?tb:b);if(z0>0)hd(sp[0]+40+90,1,b);}
    if(z0>0){if(inLo){b(x+2,x+w-2,y-45,f0,z0,z0+25,sw);b(x+2,x+w-2,f1,y+h+50,z0-30,z0-12,sillOut);}else{b(x+2,x+w-2,f1,y+h+45,z0,z0+25,sw);b(x+2,x+w-2,y-50,f0,z0-30,z0-12,sillOut);}}}
  // plot: vylievaný okrasný betón 0–1000, antracitové pletivo 1000–2000
  const fc=document.createElement('canvas');fc.width=fc.height=64;const fx=fc.getContext('2d');fx.strokeStyle='#33363b';fx.lineWidth=3;
  for(let i=0;i<4;i++){fx.beginPath();fx.moveTo(i*16+8,0);fx.lineTo(i*16+8,64);fx.stroke();}fx.lineWidth=4;fx.beginPath();fx.moveTo(0,4);fx.lineTo(64,4);fx.stroke();
  const conc=new T.MeshStandardMaterial({color:0xc2c1bc}),anth=new T.MeshStandardMaterial({color:0x33363b});
  for(const[x,y,w,h]of FENCE){block.push([x,y,w,h]);const hor=w>h,Lf=hor?w:h;
    const c=new T.Mesh(new T.BoxGeometry(w,1000,h),conc);c.position.set(x+w/2,500,y+h/2);c.castShadow=c.receiveShadow=true;S.add(c);
    const t=new T.CanvasTexture(fc);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Lf/200,5);
    const pm=new T.Mesh(new T.PlaneGeometry(Lf,1000),new T.MeshStandardMaterial({map:t,transparent:true,alphaTest:0.3,side:T.DoubleSide,roughness:0.6,metalness:0})); // pletivo je osvetlené (v noci nesvieti)
    pm.position.set(x+w/2,1500,y+h/2);if(!hor)pm.rotation.y=Math.PI/2;S.add(pm);
        const np=Math.max(1,Math.round(Lf/2500));for(let i=0;i<=np;i++){const a=i*Lf/np,px=hor?x+Math.min(Math.max(a,30),w-30):x+w/2,pz=hor?y+h/2:y+Math.min(Math.max(a,30),h-30);
      const po=new T.Mesh(new T.BoxGeometry(50,1000,50),anth);po.position.set(px,1500,pz);po.castShadow=true;S.add(po);}}
  // strop (iba pri prechádzke)
  const ceil=new T.Group();for(const[x,y,w,h]of HX.ceil){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({color:0xf8f6f2,roughness:0.95,emissive:0x3a3936,side:T.DoubleSide}));m.rotation.x=Math.PI/2;m.position.set(x+w/2,CEIL+2,y+h/2);m.castShadow=true;ceil.add(m);}
  S.add(ceil);
  try{S.add(skirting());}catch(e){console.warn(e);}
  const dm={},doorG=new T.Group(),rdoors=Object.assign({},winMov);S.add(doorG);for(const k in winMov)doorG.add(winMov[k].grp);for(const[x,y,w,h,z0,z1,c,di,ds,px,py]of doorParts()){const m=new T.Mesh(new T.BoxGeometry(w,z1-z0,h),dm[c]||(dm[c]=typeof c==="string"&&c.startsWith("wood:")?(()=>{const t=new T.CanvasTexture(woodTex(c.slice(5)));t.encoding=T.sRGBEncoding;return new T.MeshStandardMaterial({map:t,roughness:0.55});})():c===DOORW?new T.MeshStandardMaterial({color:c,roughness:0.42}):setFin(new T.MeshStandardMaterial({color:c}),finFor(c))));m.position.set(x+w/2,(z0+z1)/2,y+h/2);m.castShadow=m.receiveShadow=true;
    if(di==null){S.add(m);continue;}const k="door"+di;let mo=rdoors[k];if(!mo){mo=rdoors[k]={mv:{t:"door",ang:90},grp:new T.Group(),t:1,inv:true,A:new T.Vector3(0,1,0),s:ds,off:[px,0,py]};mo.grp.position.set(px,0,py);doorG.add(mo.grp);}
    m.position.x-=mo.off[0];m.position.z-=mo.off[2];m.userData.mv=k;mo.grp.add(m);}
  const furn=new T.Group();S.add(furn);const wel=new T.Group();S.add(wel);
  v3={openSt:Object.fromEntries(Object.keys(rdoors).filter(k=>!winMov[k]).map(k=>[k,k!=="door0"])),doorG,rdoors,sky,expo:0.92,on:false,R,S,cam,furn,wel,ceil,hemi,sun,fill,lampG,dm,floorMat,baseBoxes:boxes,wallMat,fixBlock:FENCE.map(f=>f.slice(0,4)),block,mode:"orbit",tgt:new T.Vector3(HX.center[0],0,HX.center[1]+1000),th:0.55,ph:0.95,dist:30000,pos:new T.Vector3(HX.entry[0],EYE,HX.entry[1]),yaw:Math.PI,pitch:-0.05,keys:new Set(),last:0,pending:false};
buildWalls();v3.wsig=wallSig();try{buildExterior(S);}catch(e){console.warn("exteriér",e);}try{buildPaint(S);}catch(e){console.warn("maľovanie",e);}buildWet();wetSelects();bindWallView();
  const ro=new ResizeObserver(()=>size3d());ro.observe(document.getElementById('v3'));size3d();
  bind3d(cv);lightUI();
}
function size3d(){if(!v3)return;const el=document.getElementById('v3'),w=el.clientWidth||1,h=el.clientHeight||1;v3.R.setSize(w,h,false);v3.cam.aspect=w/h;v3.cam.updateProjectionMatrix();if(v3.mode==="wall")setWallCam();}
function build3d(){
  XWALLS=items.filter(i=>i.kind==="predstena").map(i=>{const P=footP(i),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);return[Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)];});
  if(v3.wsig!==wallSig()){buildWalls();v3.wsig=wallSig();}
  {const G=v3.wel;while(G.children.length){const c=G.children.pop();c.geometry&&c.geometry.dispose();}for(const p of wallElParts()){const m=new THREE.Mesh(prism(p.P,p.z,p.h),mat(p.col,false,p.emis));G.add(m);}}
  if(v3.mode==="wall")setWallCam();
  if(!v3)return;const T=THREE,g=v3.furn;
  while(g.children.length){const c=g.children.pop();c.geometry&&c.geometry.dispose();if(c.userData.rt)c.userData.rt.dispose();}
  const eM=new T.LineBasicMaterial({color:0x3a3530,transparent:true,opacity:0.3});
  v3.obst=[];v3.lampEm=[];v3.curLeds=[];v3.movers={};v3.openSt=v3.openSt||{};const MCV=new Set(Object.values(MCACHE));
  for(const it of items){if(it.type==="line")continue;if(z3(it)<1200&&h3(it)>40&&it.kind!=="decor"&&it.kind!=="mirror"&&it.kind!=="curtain"&&!(it.kind==="curtain2"&&curPart(it,"zv").open&&curPart(it,"zc").open))try{v3.obst.push(footP(it));}catch(e){}let ps;try{ps=parts3(it);}catch(e){continue;}
    if(it.kind==="mirror"&&it.type==="rect"){const cand=it.w<it.h?[2,3]:[0,1],s=cand.find(i=>{const S=[[it.w/2,-80],[it.w/2,it.h+80],[-80,it.h/2],[it.w+80,it.h/2]][i];const[[px,py]]=rot2(it,[[it.x+S[0],it.y+S[1]]]);return nearWall(px,py,80);})??cand[0],L=lenOf(it,s),D=depOf(it,s),zz=z3(it),hh=h3(it),A=mid(sideR(it,s,D,D+1,L/2-1,L/2+1)),B=mid(sideR(it,s,0,1,L/2-1,L/2+1)),nx=A[0]-B[0],ny=A[1]-B[1],nl=Math.hypot(nx,ny)||1;
      const mm=makeMirror(L-20,hh-20);mm.position.set(A[0]+nx/nl*2,zz+hh/2,A[1]+ny/nl*2);mm.rotation.y=Math.atan2(nx/nl,ny/nl);mm.userData.id=it.id;g.add(mm);}
    for(const p of ps){let geo;
      if(p.wcbowl){const[bx,by,th,zz,LL,DD]=p.wcbowl,sw=LL/2,sh=new T.Shape();sh.moveTo(-sw,0);sh.lineTo(sw,0);sh.lineTo(sw,DD-sw);sh.absarc(0,DD-sw,sw,0,Math.PI,false);sh.lineTo(-sw,0);
        for(const[z0,hh,sc,col,r]of[[zz,120,0.82,0xf7f7f5,0.07],[zz+120,25,0.97,0xfafafa,0.12],[zz+145,14,0.95,0xf2f2f0,0.25]]){const gg=new T.ExtrudeGeometry(sh,{depth:hh,bevelEnabled:true,bevelThickness:Math.min(18,hh/3),bevelSize:14,bevelSegments:4});
          gg.scale(sc,sc,1);gg.translate(0,(1-sc)*20,0);gg.rotateX(Math.PI/2);gg.rotateY(th);gg.translate(bx,z0+hh,by);const mm=new T.Mesh(gg,new T.MeshStandardMaterial({color:col,roughness:r}));mm.castShadow=mm.receiveShadow=true;mm.userData.id=it.id;g.add(mm);}continue;}
      if(p.mirq){const[mx,my,nx,ny,mw,mh,mz]=p.mirq;const mm=makeMirror(mw,mh);mm.position.set(mx,mz,my);mm.rotation.y=Math.atan2(nx,ny);mm.userData.id=it.id;
        if(p.mv){const mo=v3.movers[p.mv.k]||(v3.movers[p.mv.k]=makeMover(p.mv,false));if(mo.off)mm.position.sub(new T.Vector3(...mo.off));mm.userData.mv=p.mv.k;mo.grp.add(mm);if(!mo.grp.parent)g.add(mo.grp);}else g.add(mm);continue;}
      if(it.kind==="lamp")p.part="lamp";
      if(p.spa){spaMeshes(g,it.id,...p.spa);continue;}
      if(p.eggchair){eggChair(g,it.id,...p.eggchair);continue;}
      if(p.surf){const R=p.surf,nr=R.length,nc=R[0].length,pos=[],idx=[];for(const r of R)for(const v of r)pos.push(v[0],v[1],v[2]);
        for(let i=0;i<nr-1;i++)for(let j=0;j<nc-1;j++){const a=i*nc+j,b=a+1,c=a+nc,d=c+1;idx.push(a,b,c,b,d,c);}
        const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setIndex(idx);gg.computeVertexNormals();
        const mm=new T.Mesh(gg,new T.MeshStandardMaterial(p.sheer?{color:p.col,roughness:0.9,transparent:true,opacity:0.42,depthWrite:false,side:T.DoubleSide}:{color:p.col,roughness:0.92,side:T.DoubleSide}));
        mm.castShadow=!p.sheer;mm.receiveShadow=true;mm.userData.id=it.id;if(p.part)mm.userData.part=p.part;g.add(mm);continue;}
      if(p.plight){v3.curLeds.push({id:it.id,x:p.plight[0],y:p.plight[1],z:p.plight[2]});continue;}
      if(p.ell){const[ex,ey,ez,rx,ry,rz,ry2,tl]=p.ell;geo=new T.SphereGeometry(1,14,10);geo.scale(rx,ry,rz);geo.rotateZ(tl||0);geo.rotateY(ry2||0);geo.translate(ex,ez,ey);}
      else if(p.hring){const[x,y,zc,ro,ri,len,th]=p.hring,sh=new T.Shape();sh.absarc(0,0,ro,0,Math.PI*2,false);const hp=new T.Path();hp.absarc(0,0,ri,0,Math.PI*2,true);sh.holes.push(hp);
        geo=new T.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false,curveSegments:48});geo.translate(0,0,-len/2);geo.rotateY(th);geo.translate(x,zc,y);}
      else if(p.hcyl){const[x,y,zc,r,len,th]=p.hcyl;geo=new T.CylinderGeometry(r,r,len,40);geo.rotateX(Math.PI/2);geo.rotateY(th);geo.translate(x,zc,y);}
      else if(p.cyl){const[cx,cy,r,z,h]=p.cyl;if(!(h>0))continue;geo=new T.CylinderGeometry(r,r,h,40);geo.translate(cx,z+h/2,cy);}
      else if(p.cone){const[cx,cy,rb,rt,z,h]=p.cone;if(!(h>0))continue;geo=new T.CylinderGeometry(rt,rb,h,48);geo.translate(cx,z+h/2,cy);}
      else if(p.egg){const[cx,cy,r,yc,hh]=p.egg;geo=new T.SphereGeometry(1,32,24);geo.scale(r,hh*0.62,r);geo.translate(cx,yc,cy);p.col=C3.egg;}
      else{if(!(p.h>0))continue;geo=prism(p.P,p.z,p.h,p.bev,p.holes);}
      if(p.part)geo.userData.part=p.part;if(p.col==="wet"){const xs=p.P.map(q=>q[0]),ys=p.P.map(q=>q[1]);worldUV(geo,(Math.min(...xs)+Math.max(...xs))/2-TILE_W/2,(Math.min(...ys)+Math.max(...ys))/2-TILE_W/2);}const m=new T.Mesh(geo,p.sheer?new T.MeshStandardMaterial({color:p.col,roughness:0.9,transparent:true,opacity:0.42,depthWrite:false,side:T.DoubleSide}):p.metal?new T.MeshStandardMaterial({color:p.col,roughness:0.38,metalness:0.3}):p.gloss?new T.MeshStandardMaterial({color:p.col,roughness:0.3,metalness:0}):p.noEdge?new T.MeshStandardMaterial({color:p.col,roughness:0.95,bumpMap:fabricTex(),bumpScale:0.7}):mat(p.col,p.glass,p.emis));if(p.sheer)p.glass=true;if(p.part)m.userData.part=p.part;if((p.part==="lamp"||p.part==="led")&&(p.emis||p.shade)){m.material=new T.MeshStandardMaterial({color:p.shade?p.col:0xf3f1ec,roughness:p.shade?0.95:0.5,metalness:0});m.userData.shade=!!p.shade;if(!p.shade)m.layers.set(2);v3.lampEm.push(m);}
      else if((p.fin||p.gloss2)&&m.material.isMeshStandardMaterial){if(MCV.has(m.material))m.material=m.material.clone();setFin(m.material,p.fin||"satin");}m.userData.id=it.id;if(!p.emis){m.receiveShadow=true;if(!p.glass)m.castShadow=true;}
      if(it.id===sel&&!p.glass&&!p.emis){m.material=m.material.clone();m.material.emissive=new T.Color(0x1d5fd6);m.material.emissiveIntensity=0.35;}
      let tg=g;if(p.mv){const mo=v3.movers[p.mv.k]||(v3.movers[p.mv.k]=makeMover(p.mv,false));tg=mo.grp;if(mo.off)m.position.set(-mo.off[0],-mo.off[1],-mo.off[2]);m.userData.mv=p.mv.k;if(!mo.grp.parent)g.add(mo.grp);}
      tg.add(m);if(!p.glass&&!p.egg&&!p.ell&&!p.noEdge&&!p.bev&&!p.emis&&!p.cyl&&!p.hcyl&&!p.hring&&!p.cone)tg.add((()=>{const e=new T.LineSegments(new T.EdgesGeometry(geo,25),eM);e.layers.set(1);e.position.copy(m.position);return e;})());}}
  doorLimits();
  for(const k in v3.movers){const mo=v3.movers[k];mo.t=v3.openSt[k]?1:0;setMover(mo);mo.grp.visible=!v3.noFronts;}
  applyLighting();
}
// ---------- otváranie: dvierka (pánty), šuflíky (výsuv), interiérové dvere ----------
function makeMover(mv,inv){const T=THREE,grp=new T.Group(),mo={mv,grp,t:0,inv};
  if(mv.t!=="drawer"){const P=mv.piv,A=new T.Vector3(...mv.ax).normalize(),v=new T.Vector3(mv.far[0]-P[0],mv.far[1]-P[1],mv.far[2]-P[2]),N=new T.Vector3(mv.n[0],0,mv.n[1]);
    mo.A=A;mo.s=mv.s!=null?mv.s:(new T.Vector3().crossVectors(A,v).dot(N)>=0?1:-1);mo.off=P;grp.position.set(P[0],P[1],P[2]);}
  return mo;}
// dvierka skriniek: najviac 90° (práčka 115°) a menej, ak by narazili do steny alebo iného nábytku
function doorLimits(){const T=THREE,O=occ(),pin=(x,y,P)=>{let ins=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)ins=!ins;}return ins;};
  const obs=items.filter(o=>o.type!=="line"&&o.kind!=="lamp"&&h3(o)>40).map(o=>({id:o.id,P:footP(o),z0:z3(o),z1:z3(o)+h3(o)}));
  for(const k in v3.movers){const mo=v3.movers[k],mv=mo.mv;if(mv.t!=="door"||!mv.ax||Math.abs(mv.ax[1])<0.9||mv.lim)continue;
    const own=k.split("|")[0],cap=k.includes("|wash|")?115:90,P=mv.piv,sa=mv.ax[1]<0?-1:1,vx=mv.far[0]-P[0],vy=mv.far[2]-P[2],r=Math.hypot(vx,vy);if(r<50){mv.ang=Math.min(mv.ang,cap);continue;}
    mo.grp.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(mo.grp),y0=bb.min.y+10,y1=bb.max.y-10,sg=mo.s*sa;let ok=8;
    const near=obs.filter(o=>o.id!==own&&o.z1>y0&&o.z0<y1);
    for(let a=8;a<=cap;a+=3){const c=Math.cos(sg*a*Math.PI/180),sn=Math.sin(sg*a*Math.PI/180);
      // os otáčania je zvislá (y); v pôdoryse (x,z) sa bod otočí o uhol a
      const ex=vx*c+vy*sn,ey=-vx*sn+vy*c;let hit=false;
      for(const f of[0.35,0.6,0.85,0.96]){const x=P[0]+ex*f,y=P[2]+ey*f,ix=(x*O.k)|0,iz=(y*O.k)|0;
        if(ix>=0&&iz>=0&&ix<O.W&&iz<O.H&&O.g[iz*O.W+ix]){hit=true;break;}
        if(near.some(o=>pin(x,y,o.P))){hit=true;break;}}
      if(hit)break;ok=a;}
    mv.ang=Math.max(10,Math.min(cap,ok));mv.lim=1;}}
function setMover(mo){const mv=mo.mv,t=mo.inv?1-mo.t:mo.t,e=t*t*(3-2*t);
  if(mv.t==="drawer")mo.grp.position.set(mv.n[0]*mv.dist*e,0,mv.n[1]*mv.dist*e);else mo.grp.quaternion.setFromAxisAngle(mo.A,mo.s*mv.ang*Math.PI/180*e);}
function animMovers(dt){let any=false;const all=Object.assign({},v3.movers||{},v3.rdoors||{});
  for(const k in all){const mo=all[k],tg=v3.openSt[k]?1:0;if(mo.t===tg)continue;mo.t=tg>mo.t?Math.min(1,mo.t+dt*1.8):Math.max(0,mo.t-dt*1.8);setMover(mo);any=true;if(v3.rdoors&&v3.rdoors[k])v3.animDoor=true;}
  if(any&&v3.R.shadowMap.enabled)shadowAll();
  if(v3.animAny&&!any){if(v3.animDoor){envReq(false);if(LS.mode==="real")updateLamps();}v3.animDoor=false;}v3.animAny=any;} // prepočet svetla len po dverách do izieb (šuflíky a dvierka skriniek nie)
function toggleMover(k){k=k.split('#')[0];const v=!v3.openSt[k];v3.openSt[k]=v;for(const q in v3.movers||{})if(q.startsWith(k+'#'))v3.openSt[q]=v;
  if(!v)for(const q in v3.movers||{})if(q.startsWith(k+'|in'))v3.openSt[q]=false; // zatvorením čela sa zasunie aj vnútorný šuflík
  if(v&&k.endsWith('|in'))v3.openSt[k.slice(0,-3)]=true;}
function setInteract(on){v3.interact=on;const b=document.getElementById('m-int');if(b)b.setAttribute('aria-pressed',on);const h=document.getElementById('h3');if(h&&on)h.textContent="Otváranie: klikni/ťukni na dvierka, šuflík alebo dvere – otvoria sa, druhým klikom zatvoria";else if(h)setMode3d(v3.mode);}
function setNoFronts(on){v3.noFronts=on;for(const k in v3.movers||{})v3.movers[k].grp.visible=!on;const b=document.getElementById('wfront');if(b)b.setAttribute('aria-pressed',on);}
// ---------- osvetlenie: deň (slnko iba cez okná) / noc (lampy), kvalita, fotka ----------
const LS={mode:"model",time:15,q:null,month:new Date().getMonth()+1};
function isDark(){return sunDir(LS.time).el<0.06;}
function lampLit(it){return LS.mode==="real"&&(it.off===undefined?isDark():!it.off);}
function curLit(it){return LS.mode==="real"&&(it.ledOff===undefined?isDark():!it.ledOff);}
function setCeil(){if(!v3)return;const w=v3.mode==="walk",r=LS.mode==="real";v3.ceil.visible=w||r;v3.ceil.children.forEach(m=>{m.material.colorWrite=w;m.material.depthWrite=w;m.material.needsUpdate=true;});}
function sunDir(hr){const now=new Date(),mo=LS.month||now.getMonth()+1,doy=Math.round((mo-1)*30.44+15),lat=48.15*Math.PI/180,dec=-23.44*Math.PI/180*Math.cos(2*Math.PI/365*(doy+10)),
    noon=12-now.getTimezoneOffset()/60-17.1/15,H=(hr-noon)*15*Math.PI/180,el=Math.asin(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(H)),
    az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(lat)-Math.tan(dec)*Math.cos(lat))+Math.PI,ph=az-90*Math.PI/180; // +y v pôdoryse = východ (ulica), záhrada (−y) na západ
  return{el,az,x:-Math.sin(ph)*Math.cos(el),y:Math.sin(el),z:Math.cos(ph)*Math.cos(el)};}
function qual(){return LS.q||(document.documentElement.dataset.dev==="mob"?"low":document.documentElement.dataset.dev==="tab"?"mid":"high");}
function envFor(day){const T=THREE,key=day?"envD":"envN";if(v3[key])return v3[key];const sc=new T.Scene(),c=document.createElement('canvas');c.width=16;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
  if(day){g.addColorStop(0,"#9fc4ea");g.addColorStop(0.48,"#e6eef5");g.addColorStop(0.52,"#cfc8bb");g.addColorStop(1,"#8f877a");}else{g.addColorStop(0,"#0b1424");g.addColorStop(0.5,"#1a2233");g.addColorStop(1,"#0a0a0c");}
  x.fillStyle=g;x.fillRect(0,0,16,256);const t=new T.CanvasTexture(c);const sp=new T.Mesh(new T.SphereGeometry(1000,32,16),new T.MeshBasicMaterial({map:t,side:T.BackSide}));sc.add(sp);
  const pm=new T.PMREMGenerator(v3.R);const rt=pm.fromScene(sc,0.02);pm.dispose();return v3[key]=rt.texture;}
function aoLayer(){const T=THREE,k=0.12,c=v3.aoC||(v3.aoC=document.createElement('canvas'));c.width=Math.round(W_MM*k);c.height=Math.round(H_MM*k);const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
  x.filter="blur(10px)";x.fillStyle="rgba(0,0,0,0.55)";for(const[a,b,w,h]of WALLS.concat(XWALLS))x.fillRect(a*k-3,b*k-3,w*k+6,h*k+6);
  x.filter="blur(7px)";x.fillStyle="rgba(0,0,0,0.42)";for(const it of items){if(it.type==="line"||it.kind==="lamp"||it.kind==="curtain2"||it.kind==="curtain"||z3(it)>300||h3(it)<=0)continue;let P;try{P=footP(it);}catch(e){continue;}
    if(it.type==="circle"){x.beginPath();x.arc((it.x+it.w/2)*k,(it.y+it.h/2)*k,it.w/2*k,0,7);x.fill();continue;}x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a*k,b*k):x.moveTo(a*k,b*k));x.closePath();x.fill();}
  x.filter="none";if(!v3.ao){const t=new T.CanvasTexture(c);const m=new T.Mesh(new T.PlaneGeometry(W_MM,H_MM),new T.MeshBasicMaterial({color:0x000000,alphaMap:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));
    m.rotation.x=-Math.PI/2;m.position.set(W_MM/2,1.2,H_MM/2);m.renderOrder=2;v3.S.add(m);v3.ao=m;}
  v3.ao.material.alphaMap.needsUpdate=true;v3.ao.visible=LS.mode==="real";v3.ao.material.opacity=isDark()?0.6:0.85;}
/* ---------- farba svetla podľa teploty (K) ---------- */
function kRGB(K){const t=K/100;let r=255,g,b;if(t<=66){g=99.4708025861*Math.log(t)-161.1195681661;b=t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;}else{r=329.698727446*Math.pow(t-60,-0.1332047592);g=288.1221695283*Math.pow(t-60,-0.0755148492);b=255;}
  const c=v=>Math.max(0,Math.min(255,v))/255;return[c(r),c(g),c(b)].map(v=>v+(1-v)*0.3);} // oko sa farbe svetla čiastočne prispôsobí → trochu k bielej
function lampK(it){return it.k||(it.variant==="desk"?4000:3000);}
/* ---------- svietidlá → zdroje svetla (kužeľ = smerované, bod = do všetkých strán) ---------- */
// [svietivosť v strede kužeľa (cd), dosah (mm), uhol kužeľa, mäkkosť okraja] – podľa lúmenov a uhla vyžarovania bežných LED svietidiel;
// svetlo slabne so štvorcom vzdialenosti ako v skutočnosti (LUX prevádza kandely na jednotky scény, kde slnko ≈ 2,2)
const LEM={ceil:[800,6500,1.45,0.85],pend:[500,4500,1.0,0.55],lin:[650,5000,1.2,0.65],spotp:[1000,4500,0.5,0.45],spot:[1000,4500,0.5,0.45],track:[1400,5000,0.42,0.4],
  plin:[380,5500,1.35,0.85],wall:[260,3000,0.55,0.55],read:[300,2800,0.55,0.5],desk:[280,2500,0.9,0.55],strip:[190,2500,1.3,0.9],stripup:[170,2500,1.3,0.9],ring:[160,1800],bollard:[45,3500],floor:[120,5000],table:[40,3200]},LUX=1/12000;
const SHV=new Set(["ceil","pend","lin","spotp","spot","track"]);
function trackAim(it,s0,L,D){const c=mid(sideR(it,s0,D/2-1,D/2+1,L/2-1,L/2+1)),a=mid(sideR(it,s0,0,1,L/2-1,L/2+1)),nx=a[0]-c[0],ny=a[1]-c[1],nl=Math.hypot(nx,ny)||1,ux=nx/nl,uy=ny/nl;
  const d0=wallDist(c[0],c[1],ux,uy),d1=wallDist(c[0],c[1],-ux,-uy),sg=d0<=d1?1:-1;return[sg*ux*0.36,sg*uy*0.36];} // reflektory mierne natočené k bližšej stene (linka, skriňa)
function lampEmit(it){const v=it.variant||"pend",z=z3(it),h=h3(it),cx=it.x+it.w/2,cy=it.y+it.h/2,P=LEM[v]||LEM.pend,out=[];
  const S=(x,y,zz,dx,dy,dz,k=1,ga)=>{const l=Math.hypot(dx,dy,dz)||1;out.push({s:1,x,y,z:zz,dx:dx/l,dy:dy/l,dz:dz/l,I:P[0]*k*LUX,D:P[1],ang:ga||P[2],pen:P[3],sh:SHV.has(v)});};
  const Pt=(x,y,zz,k=1)=>out.push({s:0,x,y,z:zz,I:P[0]*k*LUX,D:P[1]});
  const at=(s,d,a)=>mid(sideR(it,s,d-1,d+1,a-1,a+1));
  if(v==="bollard"){Pt(cx,cy,z+h-50);return out;}
  if(v==="floor"){Pt(cx,cy,z+h-170);return out;}
  if(v==="table"){Pt(cx,cy,z+h*0.75);return out;}
  if(v==="ceil"){S(cx,cy,CEIL-h-8,0,-1,0);return out;}
  if(v==="pend"){S(cx,cy,z-8,0,-1,0);return out;}
  if(v==="spot"){S(cx,cy,CEIL-16,0,-1,0);return out;}
  if(v==="spotp"){S(cx,cy,CEIL-h-8,0,-1,0);return out;}
  if(v==="desk"){const R=Math.min(it.w,it.h)/2;S(cx+R*0.35,cy,z+h-128,0,-1,0);return out;}
  if(v==="wall"||v==="read"){const sb=backSide(it,80),s=sb<0?0:sb,L=lenOf(it,s),D=depOf(it,s);
    if(v==="wall"){const q=at(s,D/2+7,L/2);S(q[0],q[1],z+h+8,0,1,0);S(q[0],q[1],z-8,0,-1,0);return out;}
    const q=at(s,D-70,L/2),b=at(s,0,L/2),nx=q[0]-b[0],ny=q[1]-b[1],nl=Math.hypot(nx,ny)||1;S(q[0],q[1],z+h-158,nx/nl*0.5,-1,ny/nl*0.5);return out;}
  const s0=it.w>=it.h?0:2,L=lenOf(it,s0),D=depOf(it,s0);
  if(v==="lin"){const q=at(s0,D/2,L/2);S(q[0],q[1],z-8,0,-1,0);return out;}
  if(v==="stripup"){const sb=backSide(it,80),s=(sb===s0||sb===(s0^1))?sb:s0,n=L>1300?2:1;for(let i=0;i<n;i++){const a=L*(i+0.5)/n,q=at(s,650,a),w=at(s,0,a),wx=w[0]-q[0],wy=w[1]-q[1],wl=Math.hypot(wx,wy)||1;
      S(q[0],q[1],z+h+30,wx/wl*0.75,0.65,wy/wl*0.75,L/1000/n*1.6,1.15);}return out;} // pás pri stene svieti hore po stene (zdroj kúsok od steny = plynulý prechod)
  if(v==="ring"){const sb=backSide(it,80),cx0=it.x+it.w/2,cy0=it.y+it.h/2;for(let s=0;s<4;s++){if(s===sb)continue;const Ls=lenOf(it,s),n=Ls>1300?2:1,b=at(s,0,Ls/2),nx=b[0]-cx0,ny=b[1]-cy0,nl=Math.hypot(nx,ny)||1;
      const q=at(s,120,Ls/2);Pt(q[0],q[1],z+120,Ls/1000);}return out;} // skrytý LED pod rámom postele: žiari na podlahu okolo postele
  if(v==="strip"){const n=L>1300?2:1;for(let i=0;i<n;i++){const q=at(s0,D/2,L*(i+0.5)/n);S(q[0],q[1],z-6,0,-1,0,L/1000/n);}return out;} // ~600 lm na meter
  if(v==="plin"){const n=L>1800?2:1;for(let i=0;i<n;i++){const q=at(s0,D/2,L*(i+0.5)/n);S(q[0],q[1],CEIL-h-8,0,-1,0,L/1000/n);}return out;} // ~1200 lm na meter
  if(v==="track"){const n=Math.max(2,Math.round(L/650)),aim=trackAim(it,s0,L,D),m=Math.min(2,n);
    for(let i=0;i<m;i++){const q=at(s0,D/2,L*(i+0.5)/m),a2=it.aim===2?(i%2?-1:1):1;S(q[0]+aim[0]*330*a2,q[1]+aim[1]*330*a2,CEIL-268,aim[0]*a2,-1,aim[1]*a2,n/m);}return out;}
  Pt(cx,cy,z);return out;}
/* ---------- steny nepúšťajú svetlo lámp ďalej: 2D mapa stien + pre každé svetlo vzdialenosť po prvú stenu v 1024 smeroch ---------- */
const OCC_MM=25,VIS_N=1024,VIS_ROWS=16;
function occ(){const sig=JSON.stringify(XWALLS)+"|"+DOORS.map(([i])=>v3.openSt["door"+i]===false?0:1).join("");if(v3.occ&&v3.occ.sig===sig)return v3.occ;
  const k=1/OCC_MM,W=Math.ceil(W_MM*k),H=Math.ceil(H_MM*k),g=new Uint8Array(W*H);
  const fill=(x,y,w,h)=>{const x0=Math.max(0,Math.floor(x*k)),y0=Math.max(0,Math.floor(y*k)),x1=Math.min(W,Math.ceil((x+w)*k)),y1=Math.min(H,Math.ceil((y+h)*k));for(let j=y0;j<y1;j++)g.fill(1,j*W+x0,j*W+x1);};
  for(const w of WALLS.concat(XWALLS))fill(w[0],w[1],w[2],w[3]);
  for(const[i]of DOORS)if(v3.openSt["door"+i]===false){const o=OPEN[i];fill(o[0],o[1],o[2],o[3]);}
  return v3.occ={sig,ver:(v3.occ?v3.occ.ver:0)+1,g,W,H,k};}
function wallDist(x,y,dx,dy){const O=occ();for(let t=40;t<5000;t+=25){const ix=((x+dx*t)*O.k)|0,iz=((y+dy*t)*O.k)|0;if(ix<0||iz<0||ix>=O.W||iz>=O.H)return 5000;if(O.g[iz*O.W+ix])return t;}return 5000;}
function visCompute(O,x,y){const{g,W,H,k}=O,r=new Uint8Array(VIS_N);let cx=x*k,cz=y*k;
  if(g[(cz|0)*W+(cx|0)]){let best=null;for(let d=1;d<=6&&!best;d++)for(const[a,b]of[[d,0],[-d,0],[0,d],[0,-d],[d,d],[-d,d],[d,-d],[-d,-d]])if(!best&&!g[((cz+b)|0)*W+((cx+a)|0)])best=[a,b];if(best){cx+=best[0];cz+=best[1];}}
  for(let a=0;a<VIS_N;a++){const an=(a+0.5)/VIS_N*2*Math.PI-Math.PI,dx=Math.cos(an),dz=Math.sin(an);let t=0.5;
    for(;t<255;t+=0.6){const ix=(cx+dx*t)|0,iz=(cz+dz*t)|0;if(ix<0||iz<0||ix>=W||iz>=H){t=255;break;}if(g[iz*W+ix])break;}
    r[a]=Math.min(255,Math.round(t));}
  return r;}
function visTex(){if(v3.vis)return v3.vis;const T=THREE,d=new Uint8Array(VIS_N*VIS_ROWS*4).fill(255),t=new T.DataTexture(d,VIS_N,VIS_ROWS,T.RGBAFormat);
  t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.flipY=false;t.needsUpdate=true;RU.lvisMap.value=t;return v3.vis={t,d,cache:new Map(),rows:[]};}
function visRow(row,x,y){const V=visTex(),O=occ(),key=Math.round(x)+","+Math.round(y)+","+O.ver;if(V.rows[row]===key)return;V.rows[row]=key;
  let r=V.cache.get(key);if(!r){r=visCompute(O,x,y);V.cache.set(key,r);if(V.cache.size>160)V.cache.delete(V.cache.keys().next().value);}
  for(let a=0;a<VIS_N;a++)V.d[(row*VIS_N+a)*4]=r[a];V.t.needsUpdate=true;}
// mapa „vnútri bytu / vonku": vonkajšie plochy berú odrazy a nepriame svetlo zo snímky vonku, vnútorné zo snímky miestnosti
function planTex(){if(RU.planMap.value)return;const T=THREE,k=1/50,c=document.createElement('canvas');c.width=Math.ceil(W_MM*k);c.height=Math.ceil(H_MM*k);const x=c.getContext('2d');
  x.fillStyle="#000";x.fillRect(0,0,c.width,c.height);x.fillStyle="#fff";const f=(a,b,w,h)=>x.fillRect(a*k,b*k,w*k,h*k);
  for(const[,x0,x1,y0,y1]of ROOMS)f(x0-40,y0-40,x1-x0+80,y1-y0+80);for(const w of WALLS.concat(XWALLS))f(w[0],w[1],w[2],w[3]);for(const o of OPEN)f(o[0],o[1],o[2],o[3]);
  for(const[,x0,x1,y0,y1]of XROOMS)f(x0-40,y0-40,x1-x0+80,y1-y0+80);
  const t=new T.CanvasTexture(c);t.flipY=false;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;RU.planMap.value=t;RU.planSz.value=new T.Vector2(W_MM,H_MM);}
function roomId(x,z){for(const[n,x0,x1,y0,y1]of ROOMS.concat(XROOMS))if(x>=x0-30&&x<=x1+30&&z>=y0-30&&z<=y1+30)return RID[n]||0;return 0;}
/* ---------- úprava shaderov všetkých povrchov: zatienenie lámp stenami + výber odrazov (miestnosť / vonku) ---------- */
const RU={rmBMin:{value:null},rmBMax:{value:null},rmPc:{value:null},lvisMap:{value:null},planMap:{value:null},planSz:{value:null},envOut:{value:null},envInK:{value:1},envOutK:{value:1},inK:{value:1},outK:{value:1}};
const RM_PARS=`
uniform sampler2D lvisMap;
uniform sampler2D planMap;
uniform vec2 planSz;
uniform sampler2D envOut;
uniform float envInK;
uniform float envOutK;
uniform float inK;
uniform float outK;
uniform vec3 rmBMin;
uniform vec3 rmBMax;
uniform vec3 rmPc;
float rmOut = 0.0;
vec3 rmP = vec3( 0.0 );
vec3 rmBox( const in vec3 r ) {
	if ( rmOut > 0.5 || rmBMax.x <= rmBMin.x ) return r;
	if ( any( lessThan( rmP, rmBMin - 30.0 ) ) || any( greaterThan( rmP, rmBMax + 30.0 ) ) ) return r;
	vec3 t1 = ( rmBMax - rmP ) / r, t2 = ( rmBMin - rmP ) / r, tf = max( t1, t2 );
	float t = min( min( tf.x, tf.y ), tf.z );
	return t > 0.0 ? normalize( rmP + r * t - rmPc ) : r;
}
vec2 rmF = vec2( 0.0 );
vec2 rmW( const in vec3 v ) { vec3 d = v - viewMatrix[ 3 ].xyz; return vec2( dot( viewMatrix[ 0 ].xyz, d ), dot( viewMatrix[ 2 ].xyz, d ) ); }
float lvis( const in float row, const in vec3 lpos ) {
	vec2 dd = rmF - rmW( lpos );
	float wd = texture2D( lvisMap, vec2( atan( dd.y, dd.x ) * 0.15915494 + 0.5, ( row + 0.5 ) * 0.0625 ) ).r * 6375.0;
	return wd > 6300.0 ? 1.0 : 1.0 - smoothstep( wd + 20.0, wd + 110.0, length( dd ) );
}
`;
function rmChunks(){if(rmChunks.c)return rmChunks.c;const C=THREE.ShaderChunk;
  const bs=C.bsdfs.replace("return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );","float rmR = max( lightDistance, 250.0 ) * 0.001;\n\t\treturn pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) ) / ( rmR * rmR );");
  let lb=C.lights_fragment_begin;
  lb=lb.replace("geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );",
    "geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\n{ vec3 rmN = vec3( dot( viewMatrix[ 0 ].xyz, geometry.normal ), dot( viewMatrix[ 1 ].xyz, geometry.normal ), dot( viewMatrix[ 2 ].xyz, geometry.normal ) );\n  rmF = rmW( geometry.position ) + rmN.xz * 40.0;\n  { vec3 d = geometry.position - viewMatrix[ 3 ].xyz; rmP = vec3( dot( viewMatrix[ 0 ].xyz, d ), dot( viewMatrix[ 1 ].xyz, d ), dot( viewMatrix[ 2 ].xyz, d ) ); }\n  rmOut = texture2D( planMap, rmF / planSz ).r < 0.5 ? 1.0 : 0.0; }");
  lb=lb.replace("getPointDirectLightIrradiance( pointLight, geometry, directLight );","getPointDirectLightIrradiance( pointLight, geometry, directLight );\n\t\tdirectLight.color *= lvis( float( UNROLLED_LOOP_INDEX ), pointLight.position );");
  lb=lb.replace("getSpotDirectLightIrradiance( spotLight, geometry, directLight );","getSpotDirectLightIrradiance( spotLight, geometry, directLight );\n\t\t#if !( defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS ) ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHTS - 4 )\n\t\tdirectLight.color *= lvis( float( UNROLLED_LOOP_INDEX ) + 8.0, spotLight.position );\n\t\t#endif");
  let ep=C.envmap_physical_pars_fragment;
  ep=ep.replace("vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );","worldNormal = normalize( mix( worldNormal, rmBox( worldNormal ), 0.6 ) );\n\tvec4 envMapColor = rmOut > 0.5 ? textureCubeUV( envOut, worldNormal, 1.0 ) * envOutK : textureCubeUV( envMap, worldNormal, 1.0 ) * envInK;");
  ep=ep.replace("vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );","reflectVec = rmBox( reflectVec );\n\t\tvec4 envMapColor = rmOut > 0.5 ? textureCubeUV( envOut, reflectVec, roughness ) * envOutK : textureCubeUV( envMap, reflectVec, roughness ) * envInK;");
  return rmChunks.c={lb,ep,bs};}
function roomInject(sh){const c=rmChunks();if(!RU.rmBMin.value)boxSet(null);Object.assign(sh.uniforms,RU);
  sh.fragmentShader=sh.fragmentShader.replace("#include <tonemapping_fragment>","gl_FragColor.rgb *= rmOut > 0.5 ? outK : inK;\n\t#include <tonemapping_fragment>").replace("#include <bsdfs>",c.bs).replace("#include <envmap_physical_pars_fragment>",RM_PARS+c.ep).replace("#include <lights_fragment_begin>",c.lb);}
/* ---------- zásoba svetiel (pevný počet → žiadne prekompilovanie shaderov pri zapínaní lámp) ---------- */
function lightPool(){const T=THREE,q=qual(),G=v3.lampG;if(v3.poolQ===q)return;v3.poolQ=q;
  while(G.children.length){const l=G.children.pop();if(l.shadow&&l.shadow.map)l.shadow.map.dispose();}
  const nP=q==="low"?4:q==="mid"?6:8,nS=q==="low"?4:q==="mid"?5:6,nSS=q==="high"?2:q==="mid"?1:0,sm=q==="high"?1024:512;v3.pP=[];v3.pS=[];v3.pSS=[];v3.ssKey=[];
  for(let i=0;i<nP;i++){const l=new T.PointLight(0xffffff,0,4000,2);l.position.set(0,-9999,0);G.add(l);v3.pP.push(l);}
  for(let i=0;i<nSS;i++){const l=new T.SpotLight(0xffffff,0,6000,1.2,0.8,2);l.castShadow=true;l.shadow.mapSize.set(sm,sm);l.shadow.bias=-0.0006;l.shadow.normalBias=10;l.shadow.camera.near=60;l.shadow.camera.far=7000;l.shadow.focus=0.9;
    l.shadow.autoUpdate=false;l.shadow.needsUpdate=true;l.position.set(0,-9999,0);G.add(l);G.add(l.target);v3.pSS.push(l);}
  for(let i=0;i<nS;i++){const l=new T.SpotLight(0xffffff,0,6000,1.2,0.8,2);l.position.set(0,-9999,0);G.add(l);G.add(l.target);v3.pS.push(l);}
  v3.pW=[];for(let i=0;i<WINS.length;i++){const l=new T.SpotLight(0xffffff,0,9000,1.25,1,2);l.position.set(0,-9999,0);G.add(l);G.add(l.target);v3.pW.push(l);}
  v3.S.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>m.needsUpdate=true);});}
// tieň slnka: výrez mapy tieňov sleduje kameru (pri prechádzke ±8 m) → ostré, nezubaté hrany
function sunFit(force){const L=v3.sun;if(!L||!L.visible||!v3.R.shadowMap.enabled)return;const T=THREE,w=v3.mode==="walk";
  const c=w?v3.pos:v3.mode==="orbit"?v3.tgt:{x:HX.center[0],z:HX.center[1]},Hh=w?8000:v3.mode==="orbit"?Math.min(11000,Math.max(7000,Math.round(v3.dist*0.9/1000)*1000)):11000,g=Hh*(w?0.35:0.15);
  let cx=Math.round(c.x/g)*g,cz=Math.round(c.z/g)*g;if(w){cx=Math.round((c.x+Math.sin(v3.yaw)*3500)/g)*g;cz=Math.round((c.z+Math.cos(v3.yaw)*3500)/g)*g;}
  const k=cx+","+cz+","+Hh;if(!force&&L.userData.fit===k)return;L.userData.fit=k;
  const d=L.position.clone().sub(L.target.position).normalize();L.target.position.set(cx,0,cz);L.position.set(cx+d.x*20000,d.y*20000,cz+d.z*20000);L.target.updateMatrixWorld();
  Object.assign(L.shadow.camera,{left:-Hh,right:Hh,top:Hh,bottom:-Hh});L.shadow.camera.updateProjectionMatrix();L.shadow.needsUpdate=true;v3.R.shadowMap.needsUpdate=true;}
function shadowAll(){const R=v3.R;R.shadowMap.needsUpdate=true;v3.sun.shadow.needsUpdate=true;for(const l of v3.pSS||[])l.shadow.needsUpdate=true;}
function updateLamps(keep){if(!v3)return;const real=LS.mode==="real";v3.lampG.visible=real;if(real)lightPool();
  for(const m of(v3.lampEm||[])){const it=byId(m.userData.id),on=real&&it&&(it.kind==="lamp"?lampLit(it):curLit(it)),c=kRGB(it&&it.kind==="lamp"?lampK(it):3000),f=on?(m.userData.shade?0.05:1.2):0;m.userData.c=c.map(v=>v*f);}
  if(!keep)envReq(false);wbApply();if(!real)return;
  const cp=v3.mode==="walk"?v3.pos:v3.tgt;v3.lampCp={x:cp.x,z:cp.z,m:v3.mode};const P=v3.pP,SS=v3.pSS,SP=v3.pS,nxm=poolAssign(cp,v3.mode==="walk",false);
  // svetlo sa priradí hneď (prvé zobrazenie, zmena svetiel) alebo plynulo: staré zhasne za 0,25 s a nové nabehne za 0,4 s (prechod medzi izbami)
  for(const l of P.concat(SS,SP)){const n=nxm.get(l)||null,ek=n?n.ek:null,same=l.userData.ek===ek;l.userData.next=undefined;
    if(same&&n){applyL(l,n,keep?Math.max(l.intensity,0):null);continue;}
    if(keep&&l.intensity>0.0005){l.userData.next=n;l.userData.tI=0;l.userData.fo=l.intensity/0.25;continue;} // najprv plynulo zhasni
    if(n)applyL(l,n,keep?0:null);else{l.intensity=0;l.userData.tI=0;l.userData.ek=null;l.position.set(0,-9999,0);}}
  ssCheck();
  winSpill();wbApply();}
// výber svetiel pre miesto cp: najdôležitejšie podľa svietivosti a vzdialenosti; svetlo, ktoré už svieti, ostane v tom istom slote (žiadne preblikávanie)
function lampEmitters(){const E=[];for(const it of items)if(it.kind==="lamp"&&lampLit(it)){const c=kRGB(lampK(it));for(const e of lampEmit(it)){e.c=c;E.push(e);}}
  const by={};for(const L of v3.curLeds||[])(by[L.id]=by[L.id]||[]).push(L);
  for(const id in by){const it=byId(id);if(!it||!curLit(it))continue;const A=by[id],m=Math.min(2,A.length),c=kRGB(3000);
    for(let i=0;i<m;i++){const L=A[Math.floor((i+0.5)*A.length/m)];E.push({s:1,x:L.x,y:L.y,z:L.z,dx:0,dy:-1,dz:0,I:110*A.length/m*LUX,D:3200,ang:0.95,pen:0.85,sh:false,c});}}
  return E;}
function poolAssign(cp,walk,noSS){const cr=roomId(cp.x,cp.z),E=lampEmitters(),P=v3.pP,SS=noSS?[]:v3.pSS,SP=v3.pS;
  for(const e of E){e.room=roomId(e.x,e.y);const d=Math.hypot(e.x-cp.x,e.y-cp.z);e.imp=e.I/Math.pow(Math.max(1.2,d/1000),2)*(cr&&e.room&&e.room!==cr?(walk?0.04:0.4):1);}
  E.sort((a,b)=>b.imp-a.imp);let ip=0,iss=0,isp=0;const want=[];
  for(const e of E){let cat=null,mode=0;
    if(e.s){if(e.sh&&iss<SS.length){cat="SS";iss++;}else if(isp<SP.length){cat="SP";isp++;}else if(ip<P.length){cat="P";ip++;mode=1;}}
    else{if(ip<P.length){cat="P";ip++;}else if(isp<SP.length){cat="SP";isp++;mode=2;}}
    if(cat)want.push({e,cat,mode,ek:[e.x,e.y,e.z].map(Math.round).join(",")+"|"+mode});}
  const LS_={P,SS,SP},row=(cat,i)=>cat==="P"?i:cat==="SS"?8+i:8+v3.pSS.length+i,used=new Set(),out=new Map();
  for(const w of want){const L=LS_[w.cat],i=L.findIndex(l=>!used.has(l)&&l.userData.ek===w.ek);if(i>=0){used.add(L[i]);out.set(L[i],{e:w.e,row:row(w.cat,i),mode:w.mode,ek:w.ek});w.ok=1;}}
  for(const w of want)if(!w.ok){const L=LS_[w.cat],i=L.findIndex(l=>!used.has(l));if(i<0)continue;used.add(L[i]);out.set(L[i],{e:w.e,row:row(w.cat,i),mode:w.mode,ek:w.ek});}
  return out;}
function applyL(l,n,start){const{e,row,mode,ek}=n,tI=mode===1?e.I*0.45:e.I;l.userData.c=e.c;l.userData.n=n;l.userData.tI=tI;l.userData.ek=ek;l.intensity=start==null?tI:Math.min(start,tI);
  l.distance=e.D;l.decay=2;l.position.set(e.x,e.z,e.y);
  if(l.isSpotLight){if(mode===2){l.angle=1.5;l.penumbra=1;l.target.position.set(e.x,e.z-1000,e.y);}else{l.angle=e.ang;l.penumbra=e.pen;l.target.position.set(e.x+e.dx*1000,e.z+e.dy*1000,e.y+e.dz*1000);}l.target.updateMatrixWorld();}
  if(!l.castShadow)visRow(row,e.x,e.y);const c=l.userData.c,w=LS.mode==="real"?WB:[1,1,1];if(c)l.color.setRGB(c[0]*w[0],c[1]*w[1],c[2]*w[2]);}
/* svetlo z izby von cez okná: okno svieti ako plocha s jasom miestnosti (jas = výsledok výpočtu odrazeného svetla pre izbu) */
function winSpill(){const W=v3.pW,E=v3.env;if(!W)return;const real=LS.mode==="real";
  WINS.forEach(([oi,nx,nz,h,A,ip],i)=>{const l=W[i],o=OPEN[oi];if(!l)return;const q=PROBES.find(q=>ip[0]>=q.x0&&ip[0]<=q.x1&&ip[1]>=q.y0&&ip[1]<=q.y1),c=E&&q&&(q.k===E.pk?{lum:E.pubLum,lumC:E.lumC}:E.cache[q.k]);
    if(!real||!c||!(c.lum>0)){l.intensity=0;return;}
    const cx=nx?(nx<0?o[0]:o[0]+o[2]):o[0]+o[2]/2,cz=nz?(nz<0?o[1]:o[1]+o[3]):o[1]+o[3]/2,a=0.6;
    l.position.set(cx+nx*25,h,cz+nz*25);l.target.position.set(cx+nx*(25+Math.cos(a)*1000),h-Math.sin(a)*1000,cz+nz*(25+Math.cos(a)*1000));l.target.updateMatrixWorld();
    let col=[1,0.85,0.68];if(c.lumC){const s=c.lumC.reduce((a,v)=>[a[0]+v[0],a[1]+v[1],a[2]+v[2]],[0,0,0]),y=0.2126*s[0]+0.7152*s[1]+0.0722*s[2];if(y>0)col=s.map(v=>v/y);}
    l.color.setRGB(col[0],col[1],col[2]);l.intensity=WIN_K*c.lum*A;});}
function lampSave(){return(v3.pP||[]).concat(v3.pS||[],v3.pSS||[]).map(l=>({l,u:Object.assign({},l.userData),i:l.intensity,p:l.position.clone(),t:l.target&&l.target.position.clone(),a:l.angle,pe:l.penumbra,d:l.distance,c:l.color.clone()}));}
function lampLoad(S){for(const o of S){const l=o.l,ch=l.userData.n!==o.u.n;Object.assign(l.userData,o.u);l.intensity=o.i;l.position.copy(o.p);if(o.t){l.target.position.copy(o.t);l.target.updateMatrixWorld();}if(o.a!=null)l.angle=o.a;if(o.pe!=null)l.penumbra=o.pe;l.distance=o.d;l.color.copy(o.c);
  if(ch&&!l.castShadow&&o.u.n)visRow(o.u.n.row,o.u.n.e.x,o.u.n.e.y);}}
function ssCheck(){(v3.pSS||[]).forEach((l,i)=>{const k=l.userData.ek?[l.position.x,l.position.y,l.position.z,l.angle,l.target.position.x,l.target.position.z].map(Math.round).join(","):"off";if(v3.ssKey[i]!==k){v3.ssKey[i]=k;if(l.userData.ek){l.shadow.needsUpdate=true;v3.R.shadowMap.needsUpdate=true;}}});}
// plynulé zhasínanie / rozsvecovanie pri zmene priradenia svetiel
function lampFade(dt){if(!v3.pP)return false;let busy=false,ap=false;for(const l of v3.pP.concat(v3.pS,v3.pSS)){const t=l.userData.tI||0;
    if(l.userData.next!==undefined){busy=true;l.intensity=Math.max(0,l.intensity-(l.userData.fo||1)*dt);if(l.intensity<=0){const n=l.userData.next;l.userData.next=undefined;if(n)applyL(l,n,0);else{l.userData.ek=null;l.userData.tI=0;l.position.set(0,-9999,0);}ap=true;}}
    else if(l.intensity<t){busy=true;l.intensity=Math.min(t,l.intensity+t*dt/0.4);}}
  if(ap)ssCheck();v3.lampBusy=busy;return busy;}
/* ---------- prispôsobenie oka farbe svetla (biele vyváženie): teplé svetlo lámp aj modrastá obloha vyzerajú „bielejšie", ale nie úplne ---------- */
const WB=[1,1,1];
function wbApply(){if(!v3)return;const w=LS.mode==="real"?WB:[1,1,1],b=v3.sunBase||[1,0.953,0.886],h=v3.hemiBase||[[0.992,0.984,0.969],[0.647,0.616,0.557]];
  v3.sun.color.setRGB(b[0]*w[0],b[1]*w[1],b[2]*w[2]);v3.hemi.color.setRGB(h[0][0]*w[0],h[0][1]*w[1],h[0][2]*w[2]);v3.hemi.groundColor.setRGB(h[1][0]*w[0],h[1][1]*w[1],h[1][2]*w[2]);
  if(v3.sky.material.uniforms.wb)v3.sky.material.uniforms.wb.value.set(w[0],w[1],w[2]);
  for(const l of(v3.pP||[]).concat(v3.pS||[],v3.pSS||[])){const c=l.userData.c;if(c)l.color.setRGB(c[0]*w[0],c[1]*w[1],c[2]*w[2]);}
  for(const m of v3.lampEm||[]){const c=m.userData.c||[0,0,0];m.material.emissive.setRGB(c[0]*w[0],c[1]*w[1],c[2]*w[2]);}}
function wbUpdate(E){if(LS.mode!=="real"||!E.lumC)return false;let r=0,g=0,b=0;for(const c of E.lumC){r+=c[0];g+=c[1];b+=c[2];}
  r/=WB[0];g/=WB[1];b/=WB[2];const y=0.2126*r+0.7152*g+0.0722*b;if(!(y>1e-5))return false;const ex=v3.mode==="walk"?0.35:0;
  const t=[r,g,b].map(c=>Math.pow(y/Math.max(c,1e-6),ex)),m=0.2126*t[0]+0.7152*t[1]+0.0722*t[2],nw=t.map(v=>Math.min(1.08,Math.max(0.92,v/m))); // oko sa prispôsobí len trochu – teplé drevo a béžová ostanú teplé
  const ch=Math.max(...nw.map((v,i)=>Math.abs(v/WB[i]-1)));for(let i=0;i<3;i++)WB[i]=nw[i];wbApply();return ch>0.04;}
/* ---------- reálne odrazy a odrazené (nepriame) svetlo: snímka okolia z miestnosti, kde stojíš ---------- */
// Každý snímok sa nakreslí len jedna stena kocky (128 px) → nič sa nezasekne. Potom PMREM = rozmazané odrazy pre každú drsnosť povrchu
// a difúzne svetlo z okolia (steny, okná, slnečné škvrny, lampy). Druhý prechod už vidí svetlo z prvého → svetlo sa odrazí 2×.
const INV_TONE=`
vec3 invFitACES( vec3 y ) { y = clamp( y, vec3( 0.0 ), vec3( 0.995 ) ); vec3 A = 1.0 - 0.983729 * y, B = 0.0245786 - 0.4329510 * y, C = - ( 0.000090537 + 0.238081 * y ); return ( - B + sqrt( max( B * B - 4.0 * A * C, vec3( 0.0 ) ) ) ) / ( 2.0 * A ); }
vec3 invTone( vec3 c ) {
	const mat3 iOut = mat3( vec3( 0.643038, 0.059269, 0.005962 ), vec3( 0.311187, 0.931436, 0.063929 ), vec3( 0.045775, 0.009295, 0.930118 ) );
	const mat3 iIn = mat3( vec3( 1.764741, -0.147028, -0.036337 ), vec3( -0.675778, 1.160252, -0.162436 ), vec3( -0.088963, -0.013224, 1.198773 ) );
	return max( iIn * invFitACES( max( iOut * c, vec3( 0.0 ) ) ), vec3( 0.0 ) );
}
`;
const PROBES=(()=>{const P=[];for(const[n,x0,x1,y0,y1]of ROOMS){if(y1-y0>5200){const m=(y0+y1)/2;P.push({k:n+"1",x0,x1,y0,y1:m},{k:n+"2",x0,x1,y0:m,y1});}else P.push({k:n,x0,x1,y0,y1});}
  for(const p of P){p.x=(p.x0+p.x1)/2;p.z=(p.y0+p.y1)/2;p.y=1350;const r=ROOMS.find(q=>p.k.startsWith(q[0]));p.rb=r?[r[1],r[2],r[3],r[4]]:[p.x0,p.x1,p.y0,p.y1];}return P;})();
function boxSet(p){const T=THREE;if(!RU.rmBMin.value){RU.rmBMin.value=new T.Vector3();RU.rmBMax.value=new T.Vector3();RU.rmPc.value=new T.Vector3();}
  if(!p||!p.rb||LS.mode!=="real"){RU.rmBMin.value.set(0,0,0);RU.rmBMax.value.set(0,0,0);return;}RU.rmBMin.value.set(p.rb[0],0,p.rb[2]);RU.rmBMax.value.set(p.rb[1],CEIL,p.rb[3]);RU.rmPc.value.set(p.x,p.y,p.z);}
const OUTP={k:"out",x:HX.entry[0],y:1700,z:HX.entry[1]};
function probeFor(){const p=v3.mode==="walk"?v3.pos:v3.tgt,x=p.x,z=p.z,E=v3.env,cur=E&&E.pk;
  if(v3.mode!=="walk"&&!(v3.mode==="orbit"&&v3.dist<5000)){const q=PROBES.find(q=>q.k===cur);return q||PROBES.find(q=>q.k.startsWith("Kuchy"))||OUTP;} // pohľad zhora na celý byt: odrazy sa nepreberajú pri každom posune
  const ins=(q,m)=>x>q.x0-m&&x<q.x1+m&&z>q.y0-m&&z<q.y1+m;
  if(cur&&cur!=="out"){const q=PROBES.find(q=>q.k===cur);if(q&&ins(q,150))return q;}
  for(const q of PROBES)if(ins(q,-120))return q;
  if(cur&&RU.planMap.value&&inFlat(x,z))return PROBES.find(q=>q.k===cur)||OUTP;
  return OUTP;}
function inFlat(x,z){for(const[,x0,x1,y0,y1]of ROOMS)if(x>x0-300&&x<x1+300&&z>y0-300&&z<y1+300)return true;return false;}
function envInit(){if(v3.env)return v3.env;const T=THREE,R=v3.R;planTex();visTex();
  const rt=new T.WebGLCubeRenderTarget(128,{generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,encoding:T.sRGBEncoding});
  const cc=new T.CubeCamera(30,200000,rt),pm=new T.PMREMGenerator(R);{const oa=pm._allocateTargets,oc=pm._cleanup;pm._allocateTargets=function(t){if(!this.__o){this.__o=oa.call(this,t);this.__pp=this._pingPongRenderTarget;}this._pingPongRenderTarget=this.__pp;return this.__o;};pm._cleanup=function(o){const pp=this._pingPongRenderTarget;this._pingPongRenderTarget={dispose(){}};oc.call(this,o);this._pingPongRenderTarget=pp;};} /* stále tie isté pomocné textúry → žiadne alokácie pri prepočte */ cc.children.forEach(c=>c.layers.enable(3));pm.compileCubemapShader();
  // three r128: PMREM zrkadlí kocku z render targetu (os X) a nevie, že snímka je tónovaná → vlastný prevod späť na lineárne svetlo
  const cs=pm._cubemapShader;let ok=false;
  if(cs){const src=cs.fragmentShader,f2=src.replace("precision mediump float;","precision highp float;").replace("uniform samplerCube envMap;","uniform samplerCube envMap;\nuniform float invExpo;\n"+INV_TONE)
      .replace("gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;","gl_FragColor.rgb = invTone( sRGBToLinear( textureCube( envMap, vOutputDirection ) ).rgb ) * invExpo;");
    if(f2.includes("invTone( sRGBToLinear")){cs.fragmentShader=f2;cs.uniforms.invExpo={value:0.6/0.95};cs.needsUpdate=true;try{pm._compileMaterial(cs);}catch(e){}ok=true;}}
  // stále tie isté textúry odrazov (nové snímky sa do nich len skopírujú) → materiálom sa nemení program = žiadne zaseknutie
  const mk=()=>{const t=new T.WebGLRenderTarget(768,768,{magFilter:T.NearestFilter,minFilter:T.NearestFilter,generateMipmaps:false,type:T.UnsignedByteType,format:T.RGBAFormat,encoding:T.RGBEEncoding,depthBuffer:false});t.texture.mapping=T.CubeUVReflectionMapping;t.texture.name="PMREM.cubeUv";return t;};
  const roomRT=mk(),outRT=mk(),workRT=mk(),dispRT=mk(),cq=new T.Mesh(new T.PlaneGeometry(2,2),new T.RawShaderMaterial({uniforms:{src:{value:null}},depthTest:false,depthWrite:false,
    vertexShader:"attribute vec3 position;attribute vec2 uv;varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader:"precision highp float;uniform sampler2D src;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);}"}));
  cq.frustumCulled=false;const cS=new T.Scene();cS.add(cq);
  const bq=new T.Mesh(new T.PlaneGeometry(2,2),new T.RawShaderMaterial({uniforms:{a:{value:null},b:{value:null},ka:{value:1},t:{value:0}},depthTest:false,depthWrite:false,
    vertexShader:"attribute vec3 position;attribute vec2 uv;varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader:"precision highp float;uniform sampler2D a;uniform sampler2D b;uniform float ka;uniform float t;varying vec2 vUv;vec3 dec(vec4 v){return v.rgb*exp2(v.a*255.0-128.0);}\nvoid main(){vec3 c=mix(dec(texture2D(a,vUv))*ka,dec(texture2D(b,vUv)),t);float m=max(max(c.r,c.g),max(c.b,1e-6));float e=clamp(ceil(log2(m)),-128.0,127.0);gl_FragColor=vec4(c/exp2(e),(e+128.0)/255.0);}"}));
  bq.frustumCulled=false;const bS=new T.Scene();bS.add(bq);const cC=new T.OrthographicCamera(-1,1,1,-1,0,1);
  // meranie jasu okolia (pre prispôsobenie oka): 6 štvorčekov s normálou ±X ±Y ±Z, len odrazené svetlo z okolia
  const ls=new T.Scene(),lm=new T.MeshStandardMaterial({color:0x404040,roughness:1,metalness:0,toneMapped:false});lm.onBeforeCompile=function(){};
  [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach((n,i)=>{const g=new T.PlaneGeometry(1,1),na=g.attributes.normal;for(let j=0;j<na.count;j++)na.setXYZ(j,n[0],n[1],n[2]);const m=new T.Mesh(g,lm);m.position.set(i+0.5,0.5,0);ls.add(m);});
  const lc=new T.OrthographicCamera(0,6,1,0,-10,10);lc.position.z=1;lc.updateMatrixWorld();
  const lrt=new T.WebGLRenderTarget(6,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false,depthBuffer:false,encoding:T.sRGBEncoding});
  const E=v3.env={rt,cc,pm,cs,ok,roomRT,outRT,workRT,dispRT,mk,bq,bS,fadeT:1,cache:{},gen:0,pubK:1,pubLum:0.03,pubP:null,cq,cS,cC,ls,lm,lc,lrt,face:-1,seq:[],oseq:[],pk:null,probe:null,lum:0.03,lumK:1,pt:9,K2:2.3,capK:1,dispK:1,job:null};
  const ph=envFor(true);envCopy(E,ph,roomRT);envCopy(E,ph,outRT);envCopy(E,ph,workRT);envCopy(E,ph,dispRT);v3.S.environment=roomRT.texture;RU.envOut.value=outRT.texture;RU.envInK.value=1;ls.environment=roomRT.texture;
  try{const cur=R.getRenderTarget();R.setRenderTarget(lrt);R.compile(ls,lc);R.setRenderTarget(cur);}catch(e){}
  return E;}
function envCopy(E,src,dst){const R=v3.R,cur=R.getRenderTarget();E.cq.material.uniforms.src.value=src.isTexture?src:src.texture;R.setRenderTarget(dst);R.render(E.cS,E.cC);R.setRenderTarget(cur);}
// po zmene: 1. prechod bez odrazeného svetla (len priame), 2. so zosilneným odhadom (rad 1+r+r²… ≈ 1/(1-r)), 3. spresnenie
function envSeq(E){E.seq=LS.mode==="real"?["A","B","C"]:["A"];E.wbN=0;E.lumRaw={};} // biely model: len odrazy (bez násobenia odrazeného svetla)
function envReq(out){const E=v3&&v3.env;if(!E)return;E.gen++;E.batch=true;E.preSeq=null;E.preDone=true;if(out)E.oseq=["O0","O1"];envSeq(E);}
function envFace(E,i){const R=v3.R,S=v3.S,cur=R.getRenderTarget(),sc=R.getScissorTest(),ex=R.toneMappingExposure,mk=v3.mark&&v3.mark.visible,cv=v3.ceil.visible,w=v3.mode==="walk";
  window.__mirBusy=true;if(v3.mark)v3.mark.visible=false;v3.ceil.visible=true;v3.ceil.children.forEach(m=>{m.material.colorWrite=true;m.material.depthWrite=true;});
  const ik=RU.inK.value,ok=RU.outK.value;RU.inK.value=1;RU.outK.value=1;RU.envInK.value=E.job==="room"?E.capK:E.pubK;const wk=E.job==="room",LL=(v3.pP||[]).concat(v3.pS||[],v3.pSS||[]),li=LL.map(l=>l.intensity),sv=E.pre&&LS.mode==="real"?lampSave():null;if(sv){const m=poolAssign({x:E.cp.x,z:E.cp.z},true,true);for(const l of LL){const n=m.get(l);if(n)applyL(l,n,null);else l.intensity=0;}}LL.forEach(l=>{if(l.userData.tI>l.intensity)l.intensity=l.userData.tI;});if(wk){envCopy(E,E.workRT,E.roomRT);boxSet(E.cp);}RU.envOutK.value=E.job==="out"&&E.tag==="O0"?0:1;v3.sky.material.uniforms.cap.value=1;R.toneMappingExposure=E.ex;R.setScissorTest(false);R.setRenderTarget(E.rt,i);R.render(S,E.cc.children[i]);
  R.setRenderTarget(cur);R.setScissorTest(sc);R.toneMappingExposure=ex;v3.sky.material.uniforms.cap.value=0;if(wk){envCopy(E,E.dispRT,E.roomRT);boxSet(E.pubP);}if(sv)lampLoad(sv);LL.forEach((l,i)=>l.intensity=li[i]);RU.envInK.value=E.pubK;RU.envOutK.value=1;RU.inK.value=ik;RU.outK.value=ok;window.__mirBusy=false;if(v3.mark)v3.mark.visible=mk;
  v3.ceil.visible=cv;v3.ceil.children.forEach(m=>{m.material.colorWrite=w;m.material.depthWrite=w;});}
function envFinish(E){const T=THREE,tex=E.rt.texture;if(!E.ok)return;
  E.cs.uniforms.invExpo.value=0.6/E.ex;tex.encoding=T.RGBEEncoding;let out=null;try{out=E.pm.fromCubemap(tex);}catch(e){}tex.encoding=T.sRGBEncoding;if(!out)return;
  envCopy(E,out,E.job==="out"?E.outRT:E.workRT);
  if(E.job==="room"){if(E.pre){const dk=E.dispK;E.dispK=E.tag==="A"?(LS.mode==="real"?E.K2:0.3):E.tag==="B"?1:1;lumMeasure(E,E.tag);E.dispK=dk;}else{E.dispK=E.tag==="A"?(LS.mode==="real"?E.K2:0.3):1;lumMeasure(E,E.tag);}}else if(E.pk==="out")lumMeasure(E,"O");}
function envStart(E){if(v3.lampBusy&&[...(v3.pP||[]),...(v3.pS||[]),...(v3.pSS||[])].some(l=>l.userData.next!==undefined))return false;if(E.oseq&&E.oseq.length){E.job="out";E.tag=E.oseq.shift();}
  else if(E.seq.length&&E.pk!=="out"&&E.probe){const t=E.seq[0];if(t==="C"&&!(E.lumRaw.B>=0))return false; // čaká na zmeranie po 2. prechode
    E.seq.shift();E.job="room";E.tag=t;E.cp=E.probe;E.capK=t==="A"?0:t==="B"?E.K2:t==="C"?E.cK:1;}
  else{if(E.pk==="out")E.seq=[];
    // nečinný → predpočítaj ďalšiu izbu (najbližšiu), aby bol prechod do nej okamžitý
    if(!E.batch||E.sync||E.preSeq&&E.preSeq.length===0&&E.preP&&!E.preDone)return false;
    if(!E.preSeq||!E.preSeq.length){const c=v3.mode==="walk"?v3.pos:v3.tgt,q=PROBES.filter(q=>q.k!==E.pk&&!(E.cache[q.k]&&E.cache[q.k].gen===E.gen)).sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)-Math.hypot(b.x-c.x,b.z-c.z))[0];
      if(!q)return false;E.preP=q;E.preGen=E.gen;E.preDone=false;E.preSeq=LS.mode==="real"?["A","B","C"]:["A"];E.preRaw={};}
    const t=E.preSeq[0];if(t==="C"&&!(E.preRaw.B>=0))return false;E.preSeq.shift();E.job="room";E.pre=true;E.tag=t;E.cp=E.preP;E.capK=t==="A"?0:t==="B"?E.K2:E.preCK||1;
    const p=E.preP;E.cc.position.set(p.x,p.y,p.z);E.cc.updateMatrixWorld(true);E.ex=3;E.face=0;return true;}
  E.pre=false;const p=E.job==="out"?OUTP:E.probe;E.cc.position.set(p.x,p.y,p.z);E.cc.updateMatrixWorld(true);E.ex=E.job==="out"?1:3;E.face=0;return true;} // pevná expozícia snímky: okná ani slnečné škvrny sa neorežú
function envProbe(E){const p=probeFor();if(p.k!==E.pk){const was=E.pk;E.pk=p.k;if(was!==null&&LS.mode==="real")updateLamps(true);
    if(p.k!=="out"){E.probe=p;if(E.face>=0&&E.job==="room")E.face=-1;E.pre=false;E.preSeq=null;E.preDone=true;const c=E.cache[p.k];
      if(c&&c.gen===E.gen){envShow(E,c.rt,c.K);envCopy(E,c.rt,E.workRT);E.cp=p;E.pubP=p;boxSet(p);E.dispK=c.K;E.pubLum=E.lum=c.lum;E.lumD=c.lumD;E.lumC=c.lumC;E.seq=[];}
      else envSeq(E);}return true;}return false;}
function envTick(dt){const E=v3.env;if(!E)return;envBlend(E,dt);lumPoll(E);
  if((E.pt+=dt)>0.25){E.pt=0;const ch=envProbe(E),c=v3.mode==="walk"?v3.pos:v3.tgt,L=v3.lampCp;
    if(!ch&&LS.mode==="real"&&L&&(L.m!==v3.mode||Math.hypot(c.x-L.x,c.z-L.z)>1500))updateLamps(true);} // svetlá sa prerozdelia aj pri presune o 1,5 m
  if(E.batch){envBatch(E);return;}
  if(E.face<0&&!envStart(E))return;envFace(E,E.face++);if(E.face===6){E.face=-1;envFinish(E);}}
// prepočet všetkých izieb naraz (pri štarte a po zmene svetla): ~30 ms práce na snímku, ukazuje priebeh; potom už nič nepočíta počas pohybu
function envBatch(E){const t0=performance.now();lampSnap();
  while(performance.now()-t0<30){if(E.face<0&&!envStart(E)){lumPoll(E,true);if(E.face<0&&!envStart(E)){if(envAllDone(E)){E.batch=false;winSpill();}break;}}
    envFace(E,E.face++);if(E.face===6){E.face=-1;envFinish(E);}}
  envProg(E);}
function envAllDone(E){return!E.sync&&!(E.seq&&E.seq.length)&&!(E.oseq&&E.oseq.length)&&E.face<0&&PROBES.every(q=>q.k===E.pk||(E.cache[q.k]&&E.cache[q.k].gen===E.gen));}
function envProg(E){let el=document.getElementById('lprog');const on=E.batch&&LS.mode==="real";
  if(!el){el=document.createElement('div');el.id='lprog';el.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;background:rgba(255,255,255,.94);color:#1b2430;border-radius:12px;padding:10px 16px;font:500 14px system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.18);min-width:190px;text-align:center;pointer-events:none';
    el.innerHTML='<div>Pripravujem svetlo…</div><div style="height:4px;background:#e3e7ec;border-radius:2px;margin-top:8px;overflow:hidden"><div id="lprogb" style="height:100%;width:0;background:#1d5fd6;transition:width .2s"></div></div>';const h=document.getElementById('v3');if(h)h.appendChild(el);}
  el.style.display=on?'block':'none';if(!on)return;const n=PROBES.filter(q=>q.k===E.pk?!(E.seq&&E.seq.length):E.cache[q.k]&&E.cache[q.k].gen===E.gen).length,b=document.getElementById('lprogb');if(b)b.style.width=Math.round(100*n/PROBES.length)+'%';}
function lampSnap(){if(v3.pP)for(const l of v3.pP.concat(v3.pS,v3.pSS)){if(l.userData.next!==undefined){const n=l.userData.next;l.userData.next=undefined;if(n)applyL(l,n,null);else{l.intensity=0;l.userData.ek=null;l.userData.tI=0;l.position.set(0,-9999,0);}}else if(l.userData.tI>l.intensity)l.intensity=l.userData.tI;}ssCheck();}
function envFlush(){const E=v3&&v3.env;if(!E)return;if(E.fadeT<1)envBlend(E,9);envProbe(E);lampSnap();let g=0;
  while(g++<10){if(E.face<0&&!envStart(E)){lumPoll(E,true);if(E.face<0&&!envStart(E))break;}while(E.face>=0&&E.face<6)envFace(E,E.face++);E.face=-1;envFinish(E);lumPoll(E,true);}
  lumPoll(E,true);if(E.fadeT<1)envBlend(E,9);lampSnap();}
// jas okolia → prispôsobenie oka (expozícia); čítanie z GPU bez čakania (WebGL2), inak priamo
function lumMeasure(E,tag){const R=v3.R,gl=R.getContext(),cur=R.getRenderTarget(),out=tag==="O";if(E.sync)lumPoll(E,true);E.pendTag=tag;E.pendPre=!!E.pre;E.pendK=E.dispK;E.pendCp=E.cp;E.pendGen=E.pre?E.preGen:E.gen;E.ls.environment=(out?E.outRT:E.roomRT).texture;if(!out)envCopy(E,E.workRT,E.roomRT);R.setRenderTarget(E.lrt);R.render(E.ls,E.lc);if(!out)envCopy(E,E.dispRT,E.roomRT);
  if(R.capabilities.isWebGL2&&gl.fenceSync){if(!E.pbo){E.pbo=gl.createBuffer();gl.bindBuffer(gl.PIXEL_PACK_BUFFER,E.pbo);gl.bufferData(gl.PIXEL_PACK_BUFFER,24,gl.STREAM_READ);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,E.pbo);gl.readPixels(0,0,6,1,gl.RGBA,gl.UNSIGNED_BYTE,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);E.sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();}
  else{const a=new Uint8Array(24);R.readRenderTargetPixels(E.lrt,0,0,6,1,a);lumApply(E,a);}
  R.setRenderTarget(cur);}
function lumPoll(E,force){if(!E.sync)return;const gl=v3.R.getContext(),st=gl.clientWaitSync(E.sync,0,0);if(!force&&st!==gl.ALREADY_SIGNALED&&st!==gl.CONDITION_SATISFIED)return;
  gl.deleteSync(E.sync);E.sync=null;const a=new Uint8Array(24);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,E.pbo);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,a);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);lumApply(E,a);}
function lumApply(E,a){const lin=v=>{v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);},C=[],L=[],t=E.pendTag;
  for(let i=0;i<6;i++){const r=lin(a[i*4])/0.251,g=lin(a[i*4+1])/0.251,b=lin(a[i*4+2])/0.251;C.push([r,g,b]);L.push(0.2126*r+0.7152*g+0.0722*b);}
  const raw=(L[0]+L[1]+L[4]+L[5]+0.6*(L[2]+L[3]))/5.2;let f=1;
  if(E.pendPre){const R=E.preRaw||(E.preRaw={});R[t]=raw;if(t==="B"){const LA=R.A;let r=0.6;if(LA>1e-6)r=Math.max(0.2,Math.min(0.93,(raw/LA-1)/E.K2));E.preCK=LA>1e-6?Math.max(0.6,Math.min(6,LA/(1-r)/Math.max(raw,1e-6))):1;}
    const fin=t==="C"||(t==="A"&&LS.mode!=="real");
    if(fin&&E.pendCp&&E.pendGen===E.gen){const K=t==="A"?0.3:1,p=E.pendCp;let c=E.cache[p.k];if(!c)c=E.cache[p.k]={rt:E.mk()};envCopy(E,E.workRT,c.rt);
      const LL=L.map(v=>v*(t==="A"?0.3:1)),CC=C.map(c=>c.map(v=>v*(t==="A"?0.3:1)));Object.assign(c,{gen:E.gen,K,lum:raw*(t==="A"?0.3:1),lumD:LL,lumC:CC});}
    if(fin){E.preDone=true;E.preSeq=null;}return;}
  E.lumRaw[t]=raw;
  if(t==="A")f=E.K2;
  if(t==="A"&&LS.mode!=="real")f=0.3;
  else if(t==="B"){const LA=E.lumRaw.A;let r=0.6;if(LA>1e-6)r=Math.max(0.2,Math.min(0.93,(raw/LA-1)/E.K2)); // koľko svetla sa v miestnosti odrazí (r) → súčet všetkých odrazov ≈ priame/(1-r)
    E.r=r;E.cK=LA>1e-6?Math.max(0.6,Math.min(6,LA/(1-r)/Math.max(raw,1e-6))):1;f=E.cK;E.dispK=E.cK;}
  E.lumD=L.map(v=>v*f);E.lumC=C.map(c=>c.map(v=>v*f));const prev=t==="C"?E.lum:E.lumW;E.lum=raw*f;
  // po 3. prechode ešte dorovnaj: kým sa jas mení o viac ako 2,5 % (alebo sa zmenilo vyváženie bielej), pridaj ďalší prechod (max. 5)
  if(t==="C"||t==="W"){E.lumW=E.lum;const wb=wbUpdate(E),moved=prev>0&&Math.abs(E.lum/prev-1)>0.025;if((wb||moved)&&!E.seq.length&&(E.wbN=(E.wbN||0)+1)<=3)E.seq.push("W");}
  if(t!=="O"&&(t==="C"||(!E.seq.length&&(t==="W"||LS.mode!=="real"))))envPublish(E);}
// hotový výpočet sa ukáže naraz (bez blikania medzikrokov) a uloží sa pre miestnosť – pri návrate je hneď k dispozícii
// prelínanie odrazov (0,5 s) namiesto skoku: stará snímka → nová
function envShow(E,src,K){if(!E.prevRT){E.prevRT=E.mk();E.nextRT=E.mk();}envCopy(E,E.dispRT,E.prevRT);envCopy(E,src,E.nextRT);E.bq.material.uniforms.ka.value=E.pubK/Math.max(K,1e-4);
  E.pubK=K;RU.envInK.value=K;E.fadeT=0;envBlend(E,0);}
function envBlend(E,dt){if(E.fadeT>=1)return;E.fadeT=Math.min(1,E.fadeT+dt/0.5);const t=E.fadeT,u=E.bq.material.uniforms;u.a.value=E.prevRT.texture;u.b.value=E.nextRT.texture;u.t.value=t*t*(3-2*t);
  const R=v3.R,cur=R.getRenderTarget();R.setRenderTarget(E.dispRT);R.render(E.bS,E.cC);R.setRenderTarget(cur);envCopy(E,E.dispRT,E.roomRT);}
function envPublish(E){setTimeout(winSpill,0);const p=E.pendCp||E.cp;envShow(E,E.workRT,E.pendK!=null?E.pendK:E.dispK);E.pubLum=E.lum;E.pubP=p;boxSet(p);
  if(p){let c=E.cache[p.k];if(!c)c=E.cache[p.k]={rt:E.mk()};envCopy(E,E.workRT,c.rt);Object.assign(c,{gen:E.pendGen!=null?E.pendGen:E.gen,K:E.pubK,lum:E.lum,lumD:E.lumD,lumC:E.lumC});}}
function expoIn(){const E=v3.env,L=E&&E.pubLum;return L>0?Math.max(0.8,Math.min(40,0.66/Math.pow(Math.max(L,2e-4),0.85))):(isDark()?1.2:0.95);}
function expoOut(){return isDark()?(v3.mode==="walk"?4:4.5):0.95;} // v noci zhora oko trochu prispôsobené tme (vidno obrysy záhrady)
function expoTarget(){if(LS.mode!=="real")return 0.92;return v3.mode==="walk"&&!(v3.env&&v3.env.pk==="out")?expoIn():expoOut();}
// miestne prispôsobenie oka: vnútro a vonku majú každé svoju „expozíciu" (pri pohľade von oknom nie je záhrada len biela, zhora je vidno aj do izieb)
const MODEL_L={hemi:0.75,sun:0.45,fill:0.15,envOut:0,envIn:0,inK:1}; // režim „3D model“: neutrálne svetlo, aby odtiene farieb sedeli so vzorkou
function localK(){if(LS.mode!=="real"){RU.inK.value=MODEL_L.inK;RU.outK.value=1;RU.envOutK.value=MODEL_L.envOut;RU.envInK.value=MODEL_L.envIn;return;} // model: farby stien a fasády majú vyzerať ako vzorka (lineárne, bez prepalu)
  RU.envOutK.value=1;const Eo=expoOut(),Ei=expoIn(),Ec=v3.expo||Eo;
  RU.inK.value=Math.max(1,Math.min(8,Math.pow(Ei/Ec,0.65)));RU.outK.value=Math.min(1,Math.pow(Eo/Ec,0.45));}
function applyLighting(){if(!v3)return;const T=THREE,real=LS.mode==="real",q=qual(),S=v3.S,R=v3.R;envInit();
  const pr=Math.min(window.devicePixelRatio||1,real?(q==="high"?1.5:q==="mid"?1.25:1):(document.documentElement.dataset.dev==="mob"?1.5:2));if(R.getPixelRatio()!==pr){R.setPixelRatio(pr);size3d();}
  {const tm=real?T.ACESFilmicToneMapping:T.LinearToneMapping;if(R.toneMapping!==tm){R.toneMapping=tm;S.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>m.needsUpdate=true);});}}
  if(R.shadowMap.enabled!==real){R.shadowMap.enabled=real;S.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>m.needsUpdate=true);});}
  setCeil();
  if(!real){v3.sun.visible=true;v3.sun.position.set(HX.center[0]+4000,12000,HX.center[1]+10000);v3.sun.target.position.set(HX.center[0],0,HX.center[1]);v3.sun.intensity=MODEL_L.sun;v3.sunBase=[1,0.953,0.886];v3.fill.visible=true;v3.fill.intensity=MODEL_L.fill;
    v3.hemi.intensity=MODEL_L.hemi;v3.hemiBase=[[0.992,0.984,0.969],[0.647,0.616,0.557]];S.background=new T.Color(0xcfe2f0);
    v3.wallMat.emissive.set(0x1a1a19);v3.ceil.children.forEach(m=>m.material.emissive.set(0x353432));for(const k in v3.dm){const m=v3.dm[k];if(m.emissive)m.emissive.set(+k===DOORW?0x181818:0);}
    if(v3.ao)v3.ao.visible=false;v3.sky.visible=false;boxSet(null);updateLamps();envReq(true);wbApply();precompile();return;}
  const sz=q==="high"?4096:2048;if(v3.sun.shadow.mapSize.x!==sz){v3.sun.shadow.mapSize.set(sz,sz);if(v3.sun.shadow.map){v3.sun.shadow.map.dispose();v3.sun.shadow.map=null;}}
  const sd=sunDir(LS.time),up=Math.max(0,sd.y),C=new T.Vector3(HX.center[0],0,HX.center[1]),tw=Math.max(0,Math.min(1,(sd.el+0.1)/0.2));
  if(sd.el<0.02){v3.sun.visible=false;}else{v3.sun.visible=true;v3.sun.position.set(C.x+sd.x*20000,sd.y*20000,C.z+sd.z*20000);v3.sun.target.position.copy(C);v3.sun.userData.fit=null;
    v3.sun.intensity=2.2*Math.min(1,up*3.2);const warm=Math.min(1,up*4);v3.sunBase=[1,0.78+0.2*warm,0.58+0.36*warm];}
  v3.fill.visible=false;
  // obloha a okolie svietia cez snímky okolia (vnútri aj vonku) – tu len slabučké svetlo, aby noc nebola úplne čierna
  v3.hemi.intensity=0.012;v3.hemiBase=[[0.533,0.6,0.733],[0.133,0.133,0.133]];
  S.background=new T.Color().lerpColors(new T.Color(0x0b1220),new T.Color(sd.el<0.08?0xf0c8a0:0xcfe2f0),tw);
  v3.wallMat.emissive.set(0);v3.ceil.children.forEach(m=>m.material.emissive.set(0));for(const k in v3.dm){const m=v3.dm[k];if(m.emissive)m.emissive.set(0);}
  v3.sky.visible=true;v3.sky.material.uniforms.sd.value.set(sd.x,sd.y,sd.z);v3.sky.material.uniforms.tw.value=tw;
  aoLayer();updateLamps();shadowAll();envReq(true);wbApply();precompile();}
// skompiluj shadery všetkých objektov naraz (inak sa kompilujú až keď prídu do záberu = zasekávanie pri chôdzi)
function precompile(){clearTimeout(v3.pcT);v3.pcT=setTimeout(()=>{try{const f=[];v3.S.traverse(o=>{if(!o.visible&&!o.isLight&&o!==v3.lampG){o.visible=true;f.push(o);}});v3.R.compile(v3.S,v3.cam);f.forEach(o=>o.visible=false);}catch(e){}},30);}
function syncLightUI(){const ls=document.getElementById('lmode'),tm=document.getElementById('ltime'),tl=document.getElementById('ltlab'),qs=document.getElementById('qsel'),la=document.getElementById('m-lall'),ph=document.getElementById('m-photo');if(!ls)return;
  const real=LS.mode==="real";ls.value=LS.mode;tm.parentNode.hidden=!real;qs.hidden=!real;la.hidden=!real;ph.hidden=false;tm.value=LS.time;const hh=Math.floor(LS.time),mm=Math.round((LS.time-hh)*60);tl.textContent=`${hh}:${String(mm).padStart(2,"0")}`;qs.value=LS.q||"auto";
  const sb=document.getElementById('m-sh');if(sb)sb.hidden=true;}
function lightUI(){try{const o=JSON.parse(localStorage.getItem('domr-light')||"{}");if(o.mode==="real"||o.mode==="model")LS.mode=o.mode;if(o.time)LS.time=o.time;if(o.month>=1&&o.month<=12)LS.month=o.month;if(o.q!==undefined)LS.q=o.q;}catch(e){}
  const keep=()=>{try{localStorage.setItem('domr-light',JSON.stringify({mode:LS.mode,time:LS.time,q:LS.q,month:LS.month}));}catch(e){}};
  const ls=document.getElementById('lmode'),tm=document.getElementById('ltime'),qs=document.getElementById('qsel');
  ls.onchange=()=>{LS.mode=ls.value;keep();syncLightUI();applyLighting();};
  let tq=0;tm.oninput=()=>{LS.time=+tm.value;syncLightUI();cancelAnimationFrame(tq);tq=requestAnimationFrame(applyLighting);};tm.onchange=keep;
  {const ms=document.getElementById('lmonth');ms.innerHTML="január,február,marec,apríl,máj,jún,júl,august,september,október,november,december".split(",").map((n,i)=>`<option value="${i+1}">${n}</option>`).join("");ms.value=LS.month;ms.onchange=()=>{LS.month=+ms.value;keep();applyLighting();};}
  qs.onchange=()=>{LS.q=qs.value==="auto"?null:qs.value;keep();applyLighting();};
  document.getElementById('m-lall').onclick=()=>{const L=items.filter(i=>i.kind==="lamp"),C=items.filter(i=>i.led);if(!L.length&&!C.length)return;push();const anyOn=L.some(lampLit)||C.some(curLit);L.forEach(i=>i.off=anyOn);C.forEach(i=>i.ledOff=anyOn);updateLamps();render();save();};
  document.getElementById('m-photo').onclick=photoMenu;syncLightUI();}
// výber formátu fotky: na výšku (3:4, ako telefón) alebo na šírku (4:3); pri pohľade na stenu fotí priamo výrez steny
function photoMenu(e){const b=document.getElementById('m-photo');if(v3.mode==="wall")return photo3d();let m=document.getElementById('pmenu');
  if(m){m.remove();return;}m=document.createElement('div');m.id='pmenu';const r=b.getBoundingClientRect(),hv=document.getElementById('v3').getBoundingClientRect();
  m.style.cssText=`position:absolute;z-index:5;left:${Math.max(4,Math.min(r.left-hv.left,hv.width-200))}px;top:${r.bottom-hv.top+4}px;background:#fff;border:1px solid #c9cfd6;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.18);padding:6px;display:flex;flex-direction:column;gap:4px;min-width:180px`;
  for(const[f,t]of[["p","▯  Na výšku (3:4)"],["l","▭  Na šírku (4:3)"],["ai","✨  Pre Gemini (realistická fotka)"]]){const x=document.createElement('button');x.textContent=t;x.style.cssText="text-align:left;background:#fff;color:#1b2430;border:1px solid #e1e5ea;border-radius:8px;padding:9px 10px;min-height:40px;font:inherit";
    x.onclick=ev=>{ev.stopPropagation();m.remove();photo3d(f);};m.appendChild(x);}
  document.getElementById('v3').appendChild(m);e&&e.stopPropagation();
  setTimeout(()=>document.addEventListener('pointerdown',function h(ev){if(!m.contains(ev.target)&&ev.target!==b){m.remove();document.removeEventListener('pointerdown',h);}}),0);}
// fotka pre Gemini: obrázok + pripravený pokyn; zdieľanie/kopírovanie až po ťuknutí (telefón to inak nedovolí)
function aiPrompt(){const real=LS.mode==="real",h=Math.floor(LS.time),m=Math.round((LS.time-h)*60),MES=["januári","februári","marci","apríli","máji","júni","júli","auguste","septembri","októbri","novembri","decembri"];
  return "Toto je 3D vizualizácia rodinného domu mojich rodičov (bungalov z roku 2008, Bratislava – Záhorská Bystrica). Vytvor z nej fotorealistickú fotografiu z presne rovnakého uhla pohľadu. "+
    "Zachovaj rozmiestnenie a rozmery nábytku, tvary, farby, materiály a svietidlá – nič nepridávaj ani neodstraňuj, nemeň dispozíciu. "+
    (real?`Osvetlenie zodpovedá ${h}:${String(m).padStart(2,"0")} v ${MES[(LS.month||6)-1]}${isDark()?" (večer, svietia lampy)":""}. `:"")+
    "Zvýš len realizmus: skutočné textúry dreva, látok a omietky, jemné odrazy, mäkké tiene, prirodzené svetlo, fotoaparát s objektívom 24 mm, ostrá fotka bez ľudí a bez textu.";}
function aiReady(blob){let el=document.getElementById('aibox');if(el)el.remove();const t=aiPrompt(),f=new File([blob],"byt-pre-gemini.jpg",{type:"image/jpeg"}),url=URL.createObjectURL(blob);
  el=document.createElement('div');el.id='aibox';el.style.cssText='position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:6;width:min(560px,calc(100% - 32px));background:#fff;color:#1b2430;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.25);padding:12px;font:14px system-ui,sans-serif';
  const can=navigator.canShare&&navigator.canShare({files:[f]});
  el.innerHTML=`<div style="display:flex;gap:10px;align-items:flex-start"><img src="${url}" style="width:96px;height:72px;object-fit:cover;border-radius:8px;flex:none"><div style="flex:1;min-width:0"><b>Fotka pre Gemini je pripravená</b><div style="color:#5b6573;font-size:12.5px;margin-top:2px">${can?"Ťukni Zdieľať → vyber Gemini. Pokyn sa skopíruje – v Gemini ho vlož do správy.":"Stiahni fotku, otvor Gemini, nahraj fotku a vlož pokyn (skopíruje sa sám)."}</div></div><button data-a="x" aria-label="Zavrieť" style="border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#5b6573">×</button></div>
    <textarea readonly style="width:100%;box-sizing:border-box;margin-top:8px;height:74px;font:12.5px system-ui,sans-serif;border:1px solid #d6dbe1;border-radius:8px;padding:6px;resize:vertical">${t}</textarea>
    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">${can?'<button data-a="s" style="flex:1;min-height:40px;border:0;border-radius:9px;background:#1d5fd6;color:#fff;font:600 14px system-ui">Zdieľať do Gemini</button>':''}<button data-a="c" style="flex:1;min-height:40px;border:1px solid #c9cfd6;border-radius:9px;background:#fff;font:600 14px system-ui">Kopírovať pokyn</button><button data-a="d" style="flex:1;min-height:40px;border:1px solid #c9cfd6;border-radius:9px;background:#fff;font:600 14px system-ui">Stiahnuť fotku</button><button data-a="w" style="flex:1;min-height:40px;border:1px solid #c9cfd6;border-radius:9px;background:#fff;font:600 14px system-ui">Otvoriť Gemini (web)</button></div>`;
  const copy=async()=>{try{await navigator.clipboard.writeText(t);return true;}catch(e){const ta=el.querySelector('textarea');ta.select();try{return document.execCommand('copy');}catch(e2){return false;}}};
  el.onclick=async e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
    if(k==="x"){el.remove();URL.revokeObjectURL(url);}
    if(k==="c"){a.textContent=await copy()?"Skopírované ✓":"Označ a skopíruj";}
    if(k==="d")await saveImg(blob,"byt-pre-gemini.jpg");
    if(k==="w"){await copy();window.open("https://gemini.google.com/app","_blank");}
    if(k==="s"){await copy();try{await navigator.share({files:[f],text:t});}catch(e){}}};
  document.getElementById('v3').appendChild(el);}
async function saveImg(blob,name){let ok=false;try{const dl=await window.claude.use("downloads");if(dl){await dl.save({filename:name,data:blob});ok=true;}}catch(e){}
  if(!ok){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}}
// fotka 3D: aktuálny pohľad (prechádzka, otáčanie zvonka aj pohľad na stenu) vo vysokom rozlíšení; v realistickom svetle s najvyššou kvalitou tieňov
async function photo3d(fmt){const b=document.getElementById('m-photo'),R=v3.R,pr=R.getPixelRatio(),q0=LS.q;b.disabled=true;b.textContent="Počítam…";
  try{LS.q="high";applyLighting();R.setPixelRatio(Math.min(3,Math.max(2.5,pr)));size3d();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));shadowAll();envFlush();v3.expo=expoTarget();R.toneMappingExposure=v3.expo;localK();
    if(fmt&&v3.mode!=="wall"){const P=fmt==="p",AI=fmt==="ai",W=P?3000:AI?2048:4000,H=P?4000:AI?1536:3000,c=v3.cam;R.setPixelRatio(1);R.setSize(W,H,false);c.aspect=W/H;c.fov=P?70:55;c.updateProjectionMatrix();cam3d();R.setScissorTest(false);R.setViewport(0,0,W,H);R.render(v3.S,c);}else renderNow();
    let cv=R.domElement;if(v3.mode==="wall"&&v3.wf){const f=v3.wf,k=R.getPixelRatio(),c=document.createElement('canvas');c.width=Math.round(f.pw*k);c.height=Math.round(f.ph*k);c.getContext('2d').drawImage(cv,f.px*k,f.py*k,f.pw*k,f.ph*k,0,0,c.width,c.height);cv=c;}
    if(fmt==="ai"){const jb=await new Promise(r=>cv.toBlob(r,"image/jpeg",0.92));aiReady(jb);return;}
    const blob=await new Promise(r=>cv.toBlob(r,"image/png"));
    const nm=(v3.mode==="walk"?"prechadzka":v3.mode==="wall"?"stena":"3d")+(fmt&&v3.mode!=="wall"?(fmt==="p"?"-na-vysku":"-na-sirku"):"");
    await saveImg(blob,`byt-${nm}${LS.mode==="real"?"-"+String(Math.floor(LS.time)).padStart(2,"0")+"h":""}.png`);}
  finally{LS.q=q0;v3.cam.fov=55;R.setPixelRatio(pr);size3d();applyLighting();b.disabled=false;b.textContent="Fotka";}}
// tlačidlo Fotka v hlavičke: v 3D fotí aktuálny 3D pohľad, v pôdoryse presne výrez, ktorý je priblížený
async function snapAny(){if(v3&&v3.on)return photo3d();
  const el=document.getElementById('plan'),pxW=Math.min(5000,Math.max(2400,Math.round((el.clientWidth||1200)*3))),c=await renderCanvas({x:vb.x,y:vb.y,w:vb.w,h:vb.h},pxW);
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));await saveImg(blob,"podorys-vyrez.png");}
function cam3d(){const c=v3.cam;
  if(v3.mode==="orbit"){const{tgt,th,ph,dist}=v3;c.position.set(tgt.x+dist*Math.sin(ph)*Math.sin(th),tgt.y+dist*Math.cos(ph),tgt.z+dist*Math.sin(ph)*Math.cos(th));c.up.set(0,1,0);c.lookAt(tgt);}
  else{const p=v3.pos;c.position.copy(p);c.lookAt(p.x+Math.sin(v3.yaw)*Math.cos(v3.pitch),p.y+Math.sin(v3.pitch),p.z+Math.cos(v3.yaw)*Math.cos(v3.pitch));}}
function inPoly(x,z,P,r){let ins=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];
    if((yi>z)!==(yj>z)&&x<(xj-xi)*(z-yi)/(yj-yi)+xi)ins=!ins;
    const dx=xj-xi,dy=yj-yi,l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-xi)*dx+(z-yi)*dy)/l));if(Math.hypot(x-xi-t*dx,z-yi-t*dy)<r)return true;}return ins;}
function hits(x,z){const r=180,B=v3.block.slice();for(const[i]of DOORS)if(v3.openSt["door"+i]===false)B.push(OPEN[i].slice(0,4));
  OPEN.forEach(([gx,gy,gw,gh,t,,,fl],oi)=>{if(t!=="g")return;if(fl&&fl.split===0){B.push([gx,gy,gw,gh]);return;}const m=gx+gw/2;B.push([m,gy,gx+gw-m,gh]);if(!v3.openSt["ter"+oi])B.push([gx,gy,m-gx,gh]);});
  for(const[wx,wy,ww,wh]of B){if(x+r>wx&&x-r<wx+ww&&z+r>wy&&z-r<wy+wh)return true;}
  for(const P of v3.obst||[])if(inPoly(x,z,P,150))return true;return false;}
function loop3d(t){
  if(!v3||!v3.on)return;const dt=Math.min(0.05,(t-(v3.last||t))/1000);v3.last=t;
  if(v3.mode==="walk"&&v3.keys.size){const K=v3.keys,sp=(K.has("shift")?3200:1750)*dt;
    let f=(K.has("w")||K.has("arrowup")?1:0)-(K.has("s")||K.has("arrowdown")?1:0),s=(K.has("d")?1:0)-(K.has("a")?1:0),tr=(K.has("arrowright")?1:0)-(K.has("arrowleft")?1:0);
    if(K.has("q"))tr=-1;if(K.has("e"))tr=1;
    v3.yaw-=tr*1.6*dt;const sy=Math.sin(v3.yaw),cy=Math.cos(v3.yaw);
    const dx=(f*sy-s*cy)*sp,dz=(f*cy+s*sy)*sp,p=v3.pos;
    const stuck=hits(p.x,p.z);if(stuck||!hits(p.x+dx,p.z))p.x+=dx;if(stuck||!hits(p.x,p.z+dz))p.z+=dz;}
  if(v3.mode==="walk"&&v3.go){const p=v3.pos,dx=v3.go.x-p.x,dz=v3.go.z-p.z,L=Math.hypot(dx,dz),sp=Math.min(L,Math.max(600,Math.min(2600,L*2.2))*dt);
    if(L<25||v3.keys.size){v3.go=null;}else{const ux=dx/L*sp,uz=dz/L*sp,stuck=hits(p.x,p.z);let mv=false;if(stuck||!hits(p.x+ux,p.z)){p.x+=ux;mv=true;}if(stuck||!hits(p.x,p.z+uz)){p.z+=uz;mv=true;}if(!mv)v3.go=null;}}
  window.__moving=v3.mode==="walk"&&(v3.keys.size>0||!!v3.go);
  if(v3.mark&&v3.mark.visible){const a=(performance.now()-(v3.markT||0))/1000;if(!v3.go&&a>0.6){v3.mark.material.opacity=Math.max(0,0.85-(a-0.6)*2);if(a>1.1&&!v3.hov)v3.mark.visible=false;}}
  animMovers(dt);
  lampFade(dt);
  if(v3.env){envTick(dt);const et=expoTarget();v3.expo+=(et-v3.expo)*(1-Math.exp(-dt/0.45));v3.R.toneMappingExposure=v3.expo;localK();}
  sunFit();
  // kreslí sa len keď sa niečo mení (pohyb, animácia, výpočet svetla) – inak 3× za sekundu; telefón sa menej hreje a neseká
  {const E=v3.env,c=v3.mode==="walk"?v3.pos:v3.tgt,el=v3.R.domElement,sig=[v3.mode,c.x|0,c.y|0,c.z|0,v3.yaw,v3.pitch,v3.th,v3.ph,v3.dist,el.clientWidth,el.clientHeight,v3.furn&&v3.furn.children.length].join(","),now=performance.now();
    if(!v3.wakeOn){v3.wakeOn=1;const w=()=>{if(v3)v3.wake=performance.now();};for(const ev of["pointerdown","pointermove","pointerup","wheel","keydown","keyup","touchstart","touchmove","input","change","click"])document.addEventListener(ev,w,{passive:true,capture:true});}
    const busy=sig!==v3.sig||v3.animAny||v3.lampBusy||v3.keys.size||v3.go||(v3.mark&&v3.mark.visible)||(E&&(E.batch||E.face>=0||E.fadeT<1||Math.abs(expoTarget()-v3.expo)>0.004*v3.expo))||now-(v3.wake||0)<700||now-(v3.lastR||0)>330;
    if(busy){v3.sig=sig;v3.lastR=now;renderNow();}}
  requestAnimationFrame(loop3d);}
/* soklové lišty: pozdĺž vnútorných stien obytných miestností (60×14 mm, biele), jedna spoločná geometria */
function skirting(){const T=THREE,c=25,W=Math.ceil(W_MM/c),H=Math.ceil(H_MM/c),g=new Uint8Array(W*H),hh=60,t=14,pos=[],nor=[];
  for(const[x,y,w,h]of WALLS.concat(XWALLS))for(let j=Math.max(0,Math.floor(y/c));j<Math.min(H,Math.ceil((y+h)/c));j++)g.fill(1,j*W+Math.max(0,Math.floor(x/c)),j*W+Math.min(W,Math.ceil((x+w)/c)));
  const wl=(i,j)=>i>=0&&j>=0&&i<W&&j<H&&g[j*W+i]===1,ok=(i,j)=>{if(wl(i,j))return false;const r=roomId(i*c+c/2,j*c+c/2);return!!r&&!/k[uú]pe|wc/i.test(r);};
  const quad=(a,b,d,e,n)=>{for(const p of[a,b,d,a,d,e]){pos.push(p[0],p[1],p[2]);nor.push(n[0],n[1],n[2]);}};
  const box=(x0,y0,x1,y1)=>{quad([x0,hh,y0],[x0,hh,y1],[x1,hh,y1],[x1,hh,y0],[0,1,0]);quad([x0,0,y1],[x1,0,y1],[x1,hh,y1],[x0,hh,y1],[0,0,1]);quad([x1,0,y0],[x0,0,y0],[x0,hh,y0],[x1,hh,y0],[0,0,-1]);
    quad([x1,0,y1],[x1,0,y0],[x1,hh,y0],[x1,hh,y1],[1,0,0]);quad([x0,0,y0],[x0,0,y1],[x0,hh,y1],[x0,hh,y0],[-1,0,0]);};
  for(const[di,dj]of[[0,-1],[0,1],[-1,0],[1,0]]){const hor=di===0;for(let a=0;a<(hor?H:W);a++){let st=-1;for(let b=0;b<=(hor?W:H);b++){const i=hor?b:a,j=hor?a:b,on=b<(hor?W:H)&&ok(i,j)&&wl(i+di,j+dj);
      if(on&&st<0)st=b;if(!on&&st>=0){if(b-st>=4){if(hor){const y=dj<0?a*c:(a+1)*c-t;box(st*c,y,b*c,y+t);}else{const x=di<0?a*c:(a+1)*c-t;box(x,st*c,x+t,b*c);}}st=-1;}}}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xf3f1ec,roughness:0.55}));m.receiveShadow=true;return m;}
function renderNow(){const R=v3.R,el=document.getElementById('v3'),cw=el.clientWidth||1,ch=el.clientHeight||1;
  if(v3.mode==="wall"&&v3.wf){const f=v3.wf;R.setScissorTest(false);R.setViewport(0,0,cw,ch);R.setClearColor(0xe9edf1,1);R.clear();
    R.setScissorTest(true);R.setScissor(f.px,ch-f.py-f.ph,f.pw,f.ph);R.setViewport(f.px,ch-f.py-f.ph,f.pw,f.ph);R.render(v3.S,v3.ocam);R.setScissorTest(false);}
  else{R.setScissorTest(false);R.setViewport(0,0,cw,ch);cam3d();R.render(v3.S,v3.cam);}}
function setMode3d(m){const was=v3.mode;v3.mode=m;if(was==="wall"&&m!=="wall"&&v3.noFronts)setNoFronts(false);setCeil();const isW=m==="wall";document.getElementById('wbar').hidden=!isW;document.getElementById('wov').toggleAttribute('hidden',!isW);document.getElementById('m-wall').setAttribute('aria-pressed',isW);
  if(isW){v3.furn.visible=document.getElementById('wfurn').checked;setWallCam();}else{v3.furn.visible=true;if(was==="wall"){selW=null;fsel=null;}}if(isW||was==="wall")renderPanel();
  document.getElementById('m-orbit').setAttribute('aria-pressed',m==="orbit");document.getElementById('m-walk').setAttribute('aria-pressed',m==="walk");
  document.getElementById('pad').hidden=m!=="walk";
  document.getElementById('h3').textContent=isW?"Klikni na políčko skrinky · uprav ho v paneli vpravo · modré deliace čiary ťaháš · rozmery v mm":m==="orbit"?"Ťahaj = otáčanie · pravé tlačidlo, Shift alebo 2 prsty = posun · koliesko = zoom · klik = výber predmetu · dvojklik na podlahu = prechádzka odtiaľ":(document.documentElement.dataset.dev==="pc"?"W A S D alebo šípky = chôdza · ťahaj myšou = rozhliadanie · Shift = rýchlejšie":"Ťukni na miesto = prejdeš tam · ťahaj = rozhliadanie");}
// prechádzka ako Street View: ťuk / klik na miesto = presun tam
function walkHit(e){const rc=floorAt(e),hs=rc.intersectObjects(v3.S.children,true);
  for(const h of hs){const o=h.object,m=o.material;if(!o.visible||o===v3.mark||o.isLineSegments||o.isPoints)continue;if(m&&(m.transparent&&m.opacity<0.6))continue;if(o.userData.rt)continue;
    const dir=rc.ray.direction,hz=Math.hypot(dir.x,dir.z)||1;let x=h.point.x,z=h.point.z;
    if(h.point.y>80){x-=dir.x/hz*350;z-=dir.z/hz*350;}return{x,z,far:h.distance};}
  const o=rc.ray.origin,d=rc.ray.direction;if(d.y<0){const t=-o.y/d.y;return{x:o.x+d.x*t,z:o.z+d.z*t};}return null;}
function walkMark(x,z,show){const T=THREE;if(!v3.mark){const g=new T.RingGeometry(140,180,40);g.rotateX(-Math.PI/2);v3.mark=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.85,depthWrite:false}));
    const d=new T.CircleGeometry(60,24);d.rotateX(-Math.PI/2);v3.mark.add(new T.Mesh(d,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.6,depthWrite:false})));v3.S.add(v3.mark);}
  v3.mark.position.set(x,6,z);v3.mark.visible=!!show;v3.mark.material.opacity=0.85;}
function walkTo(e){const h=walkHit(e);if(!h)return;const p=v3.pos,dx=h.x-p.x,dz=h.z-p.z,L=Math.hypot(dx,dz);if(L<120)return;
  v3.go={x:h.x,z:h.z};walkMark(h.x,h.z,true);v3.markT=performance.now();}
function floorAt(e){const r=e.target.getBoundingClientRect(),T=THREE,v=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new T.Raycaster();rc.layers.enable(2);rc.setFromCamera(v,v3.cam);return rc;}
function bind3d(cv){
  const P=new Map();let st=null;
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    st={x:e.clientX,y:e.clientY,moved:false,pan:e.button===2||e.shiftKey,th:v3.th,ph:v3.ph,yaw:v3.yaw,pitch:v3.pitch,tgt:v3.tgt.clone(),dist:v3.dist,
      pinch:P.size===2?(()=>{const[a,b]=[...P.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y),dist:v3.dist,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,tgt:v3.tgt.clone()};})():null};});
  cv.addEventListener('pointermove',e=>{if(false){const h=walkHit(e);v3.hov=!!h;if(h){walkMark(h.x,h.z,true);v3.markT=performance.now();}}
    if(!P.has(e.pointerId)||!st)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const dx=e.clientX-st.x,dy=e.clientY-st.y;if(Math.abs(dx)+Math.abs(dy)>4)st.moved=true;
    if(v3.mode==="walk"){v3.yaw=st.yaw-dx*0.0045;v3.pitch=Math.max(-1.3,Math.min(1.3,st.pitch-dy*0.0045));return;}
    if(st.pinch&&P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y);v3.dist=Math.max(1500,Math.min(60000,st.pinch.dist*st.pinch.d/Math.max(d,1)));
      panBy((a.x+b.x)/2-st.pinch.cx,(a.y+b.y)/2-st.pinch.cy,st.pinch.tgt);return;}
    if(P.size>1)return;
    if(st.pan)panBy(dx,dy,st.tgt);else{v3.th=st.th-dx*0.006;v3.ph=Math.max(0.05,Math.min(1.5,st.ph-dy*0.006));}});
  const up=e=>{P.delete(e.pointerId);if(!st)return;
    if(!st.moved&&P.size===0&&v3.paintOn&&(v3.mode==="orbit"||v3.mode==="walk")&&paintPick(e)){st=null;return;}
    if(!st.moved&&P.size===0&&v3.interact&&(v3.mode==="orbit"||v3.mode==="walk")){const hh=floorAt(e).intersectObjects([v3.furn,v3.doorG],true).filter(x=>x.object.isMesh&&x.object.visible&&!x.object.userData.rt),k=hh.length&&hh[0].object.userData.mv;if(k){toggleMover(k);st=null;return;}}
    if(!st.moved&&P.size===0&&(v3.mode==="orbit"||v3.mode==="walk")){const rc=floorAt(e),h=rc.intersectObjects(v3.furn.children,true).filter(x=>x.object.isMesh);
      const o=h.length?h[0].object:null,id=o?o.userData.id:null,pk=o&&o.userData.part,ci=pk&&byId(id);
      if(ci&&ci.kind==="lamp"&&LS.mode==="real"){push();ci.off=lampLit(ci);updateLamps();save();}
      else if(ci&&ci.kind==="lamp"&&v3.mode==="orbit"&&id!==sel){sel=id;renderPanel();render();}
      else if(ci&&ci.kind==="curtain2"&&pk==="led"){if(LS.mode==="real"){push();ci.ledOff=curLit(ci);updateLamps();save();}}
      else if(ci&&ci.kind==="curtain2"){push();ci[pk]=Object.assign(curPart(ci,pk),{open:!curPart(ci,pk).open});if(v3.mode==="orbit")sel=id;changed();renderPanel();}
      else if(v3.mode==="walk"&&document.documentElement.dataset.dev!=="pc")walkTo(e);
      else if(v3.mode==="orbit"&&id!==sel){sel=id;renderPanel();render();}}
    if(P.size===0)st=null;};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('dblclick',e=>{if(v3.mode!=="orbit")return;const rc=floorAt(e),o=rc.ray.origin,d=rc.ray.direction;if(d.y>=0)return;const t=-o.y/d.y,x=o.x+d.x*t,z=o.z+d.z*t;
    if(hits(x,z))return;v3.pos.set(x,EYE,z);v3.yaw=Math.atan2(x-v3.cam.position.x,z-v3.cam.position.z);v3.pitch=-0.05;setMode3d("walk");});
  cv.addEventListener('wheel',e=>{e.preventDefault();if(v3.mode==="orbit")v3.dist=Math.max(1500,Math.min(60000,v3.dist*(e.deltaY>0?1.12:1/1.12)));
    else{const s=e.deltaY>0?-250:250,dx=Math.sin(v3.yaw)*s,dz=Math.cos(v3.yaw)*s,p=v3.pos;if(!hits(p.x+dx,p.z+dz)){p.x+=dx;p.z+=dz;}}},{passive:false});
  const KC={KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"shift",ShiftRight:"shift",ArrowUp:"arrowup",ArrowDown:"arrowdown",ArrowLeft:"arrowleft",ArrowRight:"arrowright"};
  const kOf=e=>KC[e.code]||(e.key&&e.key.length===1?e.key.toLowerCase():e.key&&e.key.toLowerCase());
  window.addEventListener('keydown',e=>{if(!v3||!v3.on||v3.mode!=="walk"||/INPUT|TEXTAREA/.test(e.target.tagName))return;
    if(e.metaKey||e.ctrlKey||e.altKey){v3.keys.clear();return;}const k=kOf(e),t=performance.now();
    if(v3.kt)for(const q in v3.kt)v3.kt[q]=t; // akýkoľvek stlačený kláves = stále držím aj ostatné
    if(e.shiftKey)v3.keys.add("shift");else v3.keys.delete("shift");
    if(["w","a","s","d","q","e","shift","arrowup","arrowdown","arrowleft","arrowright"].includes(k)){v3.keys.add(k);(v3.kt||(v3.kt={}))[k]=t;e.preventDefault();e.stopImmediatePropagation();}},true);
  window.addEventListener('keyup',e=>{if(!v3)return;const k=kOf(e);v3.keys.delete(k);if(v3.kt)delete v3.kt[k];if(!e.shiftKey)v3.keys.delete("shift");if(e.key==="Meta")v3.keys.clear();},true);
  window.addEventListener('blur',()=>v3&&v3.keys.clear());document.addEventListener('visibilitychange',()=>v3&&v3.keys.clear());
  setInterval(()=>{if(!v3||!v3.kt)return;const t=performance.now();for(const k in v3.kt)if(k!=="shift"&&t-v3.kt[k]>3000&&!v3.btnK?.has(k)){v3.keys.delete(k);delete v3.kt[k];}},200);
  document.querySelectorAll('#pad [data-k]').forEach(b=>{const k=b.dataset.k;
    b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);v3.keys.add(k);(v3.btnK||(v3.btnK=new Set())).add(k);});
    const off=()=>{v3.keys.delete(k);v3.btnK&&v3.btnK.delete(k);};b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off);});
  document.getElementById('m-orbit').onclick=()=>setMode3d("orbit");
  document.getElementById('m-walk').onclick=()=>setMode3d("walk");
  document.getElementById('m-wall').onclick=()=>setMode3d("wall");
  {const b=document.getElementById('m-int');if(b)b.onclick=()=>setInteract(!v3.interact);const wf=document.getElementById('wfront');if(wf)wf.onclick=()=>setNoFronts(!v3.noFronts);}
  {const b=document.getElementById('m-roof');if(b){b.onclick=()=>setRoof(!roofOn);setRoof(roofOn);}}
  {const b=document.getElementById('m-paint');if(b)b.onclick=()=>setPaintMode(!v3.paintOn);}
  {const b=document.getElementById('m-sh');let on=true;try{on=localStorage.getItem('domr-sh')!=="0";}catch(e){}
    const set=v=>{on=v;v3.R.shadowMap.enabled=v;v3.S.traverse(o=>{if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.needsUpdate=true);}});b.textContent="Tiene: "+(v?"zap.":"vyp.");b.setAttribute('aria-pressed',v);try{localStorage.setItem('domr-sh',v?"1":"0");}catch(e){}};
    b.hidden=true;}
  {const ps=document.getElementById('psel');if(ps){ps.innerHTML=Object.entries(PLINTHS).map(([k,v])=>`<option value="${k}">Sokel: ${v[0]}</option>`).join("");ps.value=plinthSel;ps.onchange=()=>{plinthSel=ps.value;sched3d();save();};}}
  {const ds=document.getElementById('dsel');if(ds){ds.innerHTML=Object.entries(WOODS).map(([k,v])=>`<option value="${k}">Drevo (kuchyňa + kúpeľňa): ${v[0]}</option>`).join("");ds.value=woodSel;ds.onchange=()=>{woodSel=ds.value;setWood();save();};}}
  {const fs=document.getElementById('fsel');fs.innerHTML=Object.entries(FLOORS).map(([k,v])=>`<option value="${k}">Podlaha: ${v[0]}</option>`).join("");fs.value=floorSel;fs.onchange=()=>{floorSel=fs.value;applyFloor();save();};}
  document.getElementById('m-entry').onclick=()=>{v3.pos.set(HX.entry[0],EYE,HX.entry[1]);v3.yaw=Math.PI;v3.pitch=-0.05;setMode3d("walk");};
}
function panBy(dx,dy,from){const el=document.getElementById('v3'),k=v3.dist*1.1/(el.clientHeight||600);const th=v3.th;
  const rx=Math.cos(th),rz=-Math.sin(th),fx=-Math.sin(th),fz=-Math.cos(th);
  v3.tgt.set(from.x-(dx*rx-dy*fx)*k,0,from.z-(dx*rz-dy*fz)*k);}
async function toggle3d(){
  const btn=document.getElementById('v-3d'),box=document.getElementById('v3');
  if(v3&&v3.on){if(v3.mode==="wall")setMode3d("orbit");v3.on=false;box.hidden=true;btn.setAttribute('aria-pressed',false);hint.hidden=false;document.querySelector('.zoom').hidden=false;v3.keys.clear();render();return;}
  btn.disabled=true;const t=btn.textContent;btn.textContent="Načítava sa…";
  try{await loadThree();}catch(e){statusEl.textContent="3D knižnica sa nenačítala, skús znova";btn.disabled=false;btn.textContent=t;return;}
  btn.disabled=false;btn.textContent=t;box.hidden=false;hint.hidden=true;document.querySelector('.zoom').hidden=true;btn.setAttribute('aria-pressed',true);
  if(!v3)init3d();v3.on=true;size3d();setMode3d(v3.mode);build3d();v3.last=0;requestAnimationFrame(loop3d);}
document.getElementById('v-3d').onclick=toggle3d;









{const b=document.getElementById('png');if(b){b.hidden=false;b.onclick=()=>busy(b,snapAny);}}




