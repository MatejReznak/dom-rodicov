/* ---------- maľovanie stien: každá stena v každej miestnosti zvlášť, odtiene Primalex Inspiro a Dulux EasyCare ---------- */
// Primalex Inspiro: HEX kódy z primalex.eu (detail odtieňa, „Hex color code“), 12/2026
// Dulux EasyCare: priemerná farba oficiálnych vzoriek z duluxmaliar.sk (obrázok odtieňa), 12/2026 – na obrazovke orientačne
const PAINTS={
  primalex:["Primalex Inspiro",[["konvalinka","#FCFBF5"],["jemná vanilka","#FAE9D0"],["mandlový sorbet","#FDF7C2"],["světlá champagne","#FADEB6"],["sluneční paprsek","#F5E08D"],
    ["meruňkový krém","#EFB4A4"],["přírodní bavlna","#E5D8CD"],["nadýchaný kašmír","#E3C9B3"],["mocca cafe","#DACAB0"],["písečná duna","#D4BD98"],["oblázková pláž","#C5AD98"],["kakaová pěna","#BAA596"],
    ["holubí pírko","#DDDEDF"],["měsíční svit","#CAC8C5"],["kouřová šeď","#B2AFA8"],["pařížská šeď","#B1B2B3"],["granitová šeď","#8C8E8E"],["himalájská šalvěj","#C0C194"],["mořská pěna","#B3CCCA"],["arktický led","#A6B6B9"]]],
  dulux:["Dulux EasyCare",[["1 Biely mrak","#f2f7f3"],["2 Platina","#d9dfdf"],["3 Strieborná baňa","#c0ced1"],["4 Stmievanie","#cfdce5"],["5 Anglická hmla","#a8b1b6"],["6 Alabaster","#ebeae8"],
    ["7 Smotanová zmrzlina","#f1ede2"],["8 Prevažne zamračené","#ebe4da"],["9 Majstrovské plátno","#d2cabf"],["10 Súmrak","#b8b5ae"],["11 Dotyk zimy","#dee2e1"],["12 Popolavá sivá","#d9d9d7"],
    ["13 Sivá holubica","#cfccc3"],["14 Kovovo šedivá","#bcbcba"],["15 Grafit","#9f9f9f"],["16 Piesočná búrka","#eaded0"],["17 Béžový kabát","#e0cfbd"],["18 Kávová sušienka","#bdaa9c"],
    ["19 Tvrdý orech","#a09591"],["20 Čokoládová torta","#a08d7f"],["21 Lahodný likér","#f1e4db"],["22 Pohár šampanského","#e7d5c1"],["23 Lahodná krémová","#f6e5d1"],["24 Piškótová torta","#f1e0c6"],
    ["25 Matný púder","#f7cea2"],["26 Sladký med","#fedea1"],["27 Slnečná žiara","#fee088"],["28 Zlatá medaila","#fed56b"],["29 Marhuľový kompót","#febb90"],["30 Mechanický pomaranč","#fda365"],
    ["31 Koralový útes","#f9ae97"],["32 Vodný melón","#d86165"],["33 Červená Karkulka","#c64740"],["34 Ruženka","#f2dee7"],["35 Kytica ruží","#d97a98"],["36 Vôňa vresu","#b8bcd5"],
    ["37 Orgován","#7f7a9a"],["38 Záhon fialiek","#b793c3"],["39 Granátové jablko","#314965"],["40 Priezračný oceán","#76aab8"],["41 Nebeská modrá","#c1dde1"],["42 Tyrkysová","#5a8f95"],
    ["43 Kaki","#e1dfc8"],["44 Pistáciový oriešok","#d6e0a1"],["45 Kúzlo prírody","#c1c378"]]]};
const PWHITE="#f4f2ee";
let paintMap={},paintSel=null,paintBrand="primalex",paintRoomAll=false;
const SIDE_N={t:"západná",b:"východná",l:"južná",r:"severná"};
function paintLabel(c){if(!c)return "biela (pôvodná)";if(c.n)return c.n;return c.c;}
// steny miestností: úseky okrajov obdĺžnikov miestnosti, pri ktorých je stena alebo otvor (nad / pod oknom, nad dverami)
function paintFaces(){if(paintFaces.c)return paintFaces.c;const F=[],tol=35,TOP=CEIL;
  const bands=[...WALLS.map(w=>({r:w,op:null})),...OPEN.map(o=>({r:o,op:o}))];
  for(const R of HROOMS){if(typeof WETFACES!=="undefined"&&WETFACES[R.id])continue; // obložené po strop – nemaľuje sa
  for(const q of R.r){const[x,y,w,h]=q;
    for(const sd of["t","b","l","r"]){const hor=sd==="t"||sd==="b",c=sd==="t"?y:sd==="b"?y+h:sd==="l"?x:x+w,a0=hor?x:y,a1=hor?x+w:y+h,n=sd==="t"?[0,1]:sd==="b"?[0,-1]:sd==="l"?[1,0]:[-1,0];
      const rects=[];let feats=new Set();
      for(const{r,op}of bands){const[bx,by,bw,bh]=r;let face,b0,b1;
        if(hor){face=sd==="t"?by+bh:by;if(Math.abs(face-c)>tol||bw<bh)continue;b0=Math.max(a0,bx);b1=Math.min(a1,bx+bw);}
        else{face=sd==="l"?bx+bw:bx;if(Math.abs(face-c)>tol||bh<bw)continue;b0=Math.max(a0,by);b1=Math.min(a1,by+bh);}
        if(b1-b0<20)continue;
        if(!op){rects.push([b0,b1,0,TOP]);continue;}
        const[ , , , ,t,sill,top]=op;if(t==="w"){if(sill>0)rects.push([b0,b1,0,sill]);if(top<TOP)rects.push([b0,b1,top,TOP]);feats.add("okno");}
        else if(t==="g"){if(top<TOP)rects.push([b0,b1,top,TOP]);feats.add(op[7]&&op[7].split===0?"veľké okno":"dvere na terasu");}else{const tt=(top||1970)+80;if(tt<TOP)rects.push([b0,b1,tt,TOP]);feats.add(op[7]&&op[7].entry?"vchodové dvere":"dvere");}}
      if(!rects.length)continue;const L=a1-a0,A=rects.reduce((s,[p,q2,z0,z1])=>s+(q2-p)*(z1-z0),0)/1e6;
      F.push({id:`${R.id}:${sd}:${Math.round(c)}`,room:R.id,rn:R.n,side:sd,name:`${R.n} – ${SIDE_N[sd]} stena`+(feats.size?` (${[...feats].join(", ")})`:"")+(L<900?" – malý úsek":""),hor,c,n,rects,area:A});}}}
  return paintFaces.c=F;}
function paintColor(id){const p=paintMap[id];return p&&p.c||PWHITE;}
function buildPaint(S){const T=THREE;if(v3.paintG){S.remove(v3.paintG);v3.paintG.traverse(o=>{if(o.geometry)o.geometry.dispose();});}
  const G=new T.Group();v3.paintM={};
  for(const f of paintFaces()){const m=new T.MeshStandardMaterial({color:paintColor(f.id),roughness:0.93,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});v3.paintM[f.id]=m;
    for(const[p,q,z0,z1]of f.rects){const g=new T.PlaneGeometry(q-p,z1-z0),me=new T.Mesh(g,m);me.receiveShadow=true;me.userData.paint=f.id;
      if(f.hor)me.position.set((p+q)/2,(z0+z1)/2,f.c+f.n[1]*5);else me.position.set(f.c+f.n[0]*5,(z0+z1)/2,(p+q)/2);me.rotation.y=Math.atan2(f.n[0],f.n[1]);G.add(me);}}
  S.add(G);v3.paintG=G;paintHi();}
function paintHi(){if(!v3||!v3.paintM)return;for(const id in v3.paintM){const m=v3.paintM[id];m.color.set(paintColor(id));m.emissive.set(v3.paintOn&&paintSel&&(id===paintSel||(paintRoomAll&&id.split(":")[0]===paintSel.split(":")[0]))?0x2a3b6b:0x000000);}
  if(v3.facM){v3.facM.emissive.set(v3.paintOn&&paintSel==="fasada"?0x2a3b6b:0);}}
function paintSet(c){if(!paintSel)return;push&&push();
  if(paintSel==="fasada"){if(c){facadeSel="vlastna";FACADES.vlastna=[c.n||c.c,c.c];}else facadeSel="pomaranc";setFacade(facadeSel);}
  else{const ids=paintRoomAll?paintFaces().filter(f=>f.room===paintSel.split(":")[0]).map(f=>f.id):[paintSel];for(const id of ids){if(c)paintMap[id]=c;else delete paintMap[id];}}
  paintHi();sched3d();renderPanel();save();}
function paintPick(e){const rc=floorAt(e),hs=rc.intersectObjects(v3.S.children,true);
  for(const h of hs){const o=h.object;if(!o.visible||!o.isMesh||o.isLineSegments)continue;const m=o.material;if(m&&m.transparent&&m.opacity<0.6)continue;if(o.userData.rt)continue;
    if(o.userData.paint){paintSel=o.userData.paint;paintHi();renderPanel();if(v3.R)sched3d();return true;}
    if(o.userData.slab)continue;break;}
  return false;}
function setPaintMode(on){if(!v3)return;v3.paintOn=on;const b=document.getElementById('m-paint');if(b)b.setAttribute('aria-pressed',on);if(!on)paintSel=null;paintHi();renderPanel();sched3d();}
function paintPanel(){if(!(v3&&v3.on&&v3.paintOn))return false;const q=s=>panel.querySelector(s);let h=`<section style="display:grid;gap:10px"><h2>Maľovanie stien</h2>`;
  const f=paintSel&&paintSel!=="fasada"?paintFaces().find(x=>x.id===paintSel):null,isF=paintSel==="fasada";
  if(!paintSel)h+=`<p class="hint2">Klikni v 3D na stenu (zvnútra izby) alebo na fasádu. Pri pohľade zhora vypni strechu.</p>`;
  else{const cur=isF?{c:FACADES[facadeSel][1],n:FACADES[facadeSel][0]}:paintMap[paintSel];
    h+=`<div><b>${isF?"Fasáda domu a garáže":esc(f?f.name:paintSel)}</b>${f?`<div style="opacity:.7;font-size:13px">plocha na maľovanie ${f.area.toFixed(1).replace(".",",")} m² (bez okien a dverí, po strop)</div>`:""}</div>
      <div style="display:flex;align-items:center;gap:8px"><span style="width:34px;height:34px;border-radius:6px;border:1px solid #0003;background:${cur&&cur.c||PWHITE}"></span><span>${esc(isF?cur.n:paintLabel(cur))}</span></div>`;
    if(!isF)h+=`<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="pa-all" ${paintRoomAll?"checked":""}> Celá miestnosť (${esc(f?f.rn:"")})</label>`;
    h+=`<div style="display:flex;gap:6px;flex-wrap:wrap">${Object.entries(PAINTS).map(([k,v])=>`<button data-pb="${k}" aria-pressed="${paintBrand===k}">${v[0]}</button>`).join("")}<button data-pb="vlastna" aria-pressed="${paintBrand==="vlastna"}">Vlastná</button></div>`;
    if(paintBrand==="vlastna")h+=`<div class="field"><label for="pa-c">Vlastná farba (napr. z miešacieho tónovania)</label><input type="color" id="pa-c" value="${cur&&cur.c||PWHITE}"></div><div class="field"><label for="pa-n">Názov / kód odtieňa</label><input type="text" id="pa-n" value="${esc(cur&&cur.n&&paintBrand==="vlastna"?cur.n:"")}"></div><button id="pa-ok">Použiť</button>`;
    else{const[bn,L]=PAINTS[paintBrand];h+=`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:6px">${L.map(([n,c],i)=>`<button data-pc="${i}" title="${bn} – ${n}" style="display:grid;gap:3px;padding:4px;justify-items:center;font-size:11px;line-height:1.15;min-height:0"><span style="width:100%;height:34px;border-radius:5px;border:1px solid #0002;background:${c}"></span>${esc(n)}</button>`).join("")}</div>`;}
    h+=`<button id="pa-w">${isF?"Pôvodná bledá oranžová":"Vrátiť bielu"}</button>`;}
  // súhrn: ktoré odtiene a koľko m²
  const sum={};for(const fc of paintFaces()){const p=paintMap[fc.id];if(!p)continue;const k=p.n||p.c;(sum[k]=sum[k]||{c:p.c,a:0,r:new Set()}).a+=fc.area;sum[k].r.add(fc.rn);}
  const ks=Object.keys(sum);h+=`<h2 style="margin-top:6px">Použité odtiene</h2>`+(ks.length?`<div style="display:grid;gap:6px">${ks.map(k=>`<div style="display:flex;gap:8px;align-items:center"><span style="flex:none;width:22px;height:22px;border-radius:4px;border:1px solid #0003;background:${sum[k].c}"></span><span>${esc(k)}: <b>${sum[k].a.toFixed(1).replace(".",",")} m²</b> <span style="opacity:.7">(${[...sum[k].r].map(esc).join(", ")})</span></span></div>`).join("")}</div>`:`<p class="hint2">Zatiaľ všetko biele.</p>`);
  h+=`<p class="hint2" style="font-size:12px;opacity:.75">Farby na obrazovke sú orientačné – pred kúpou si pozri tester na stene, vo dne aj večer.</p><button id="pa-end">Hotovo – vypnúť maľovanie</button></section>`;
  panel.innerHTML=h;
  panel.querySelectorAll('[data-pb]').forEach(b=>b.onclick=()=>{paintBrand=b.dataset.pb;renderPanel();});
  panel.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{const[bn,L]=PAINTS[paintBrand],[n,c]=L[+b.dataset.pc];paintSet({c,n:`${bn} ${n}`});});
  const all=q('#pa-all');if(all)all.onchange=()=>{paintRoomAll=all.checked;paintHi();sched3d();};
  const ok=q('#pa-ok');if(ok)ok.onclick=()=>{const c=q('#pa-c').value,n=q('#pa-n').value.trim();paintSet({c,n:n||c});};
  const w=q('#pa-w');if(w)w.onclick=()=>paintSet(null);
  q('#pa-end').onclick=()=>setPaintMode(false);
  return true;}
