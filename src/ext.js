/* ---------- exteriér domu: valbová strecha (L), fasáda, podhľad, odkvapy, komín, závetrie, garáž, krytý prechod, pergola ---------- */
const FACADES={pomaranc:["Bledá oranžová (súčasná)","#e8b383"],marhula:["Marhuľová","#efc39a"],piesok:["Piesková","#e8d3ad"],slonovina:["Slonovinová","#efe6d2"],biela:["Biela","#f3f1ec"],sivobezova:["Sivobéžová","#cfc6b8"],antracit:["Antracitová","#5b5e63"],terakota:["Terakota","#c98c68"]};
let facadeSel="pomaranc",roofOn=true;
function seeded(sd){return()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};}
function roofCanvas(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),rnd=seeded(41);
  // betónová škridla (antracit): 4 rady × 2 škridle, vlna + tieň pod hranou radu
  x.fillStyle="#2f3236";x.fillRect(0,0,512,512);
  for(let r=0;r<4;r++)for(let k=0;k<2;k++){const x0=k*256+(r%2)*128,y0=r*128,v=0.88+rnd()*0.2;
    for(const dx of[0,-512,512]){const g=x.createLinearGradient(x0+dx,0,x0+dx+256,0);
      g.addColorStop(0,`rgb(${48*v|0},${51*v|0},${55*v|0})`);g.addColorStop(0.32,`rgb(${72*v|0},${75*v|0},${80*v|0})`);g.addColorStop(0.62,`rgb(${44*v|0},${47*v|0},${51*v|0})`);g.addColorStop(1,`rgb(${60*v|0},${63*v|0},${67*v|0})`);
      x.fillStyle=g;x.fillRect(x0+dx+2,y0+4,252,118);}}
  for(let r=0;r<4;r++){const y=r*128+118;const g=x.createLinearGradient(0,y,0,y+12);g.addColorStop(0,"rgba(0,0,0,0.55)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,y,512,12);}
  for(let i=0;i<2500;i++){x.fillStyle=`rgba(${rnd()<0.5?"0,0,0":"150,155,160"},${0.04+rnd()*0.06})`;x.fillRect(rnd()*512,rnd()*512,2,2);}
  return c;}
function stoneCanvas(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),rnd=seeded(7);
  // kamenný obklad stĺpov závetria (tmavá bridlica, lámané lamely)
  x.fillStyle="#1f2124";x.fillRect(0,0,512,512);let y=0;
  while(y<512){const h=14+Math.floor(rnd()*22);let px=-rnd()*80;while(px<512){const w=60+rnd()*170,v=0.75+rnd()*0.5;x.fillStyle=`rgb(${62*v|0},${64*v|0},${68*v|0})`;x.fillRect(px+2,y+2,w-4,h-4);
      x.fillStyle=`rgba(255,255,255,${0.05+rnd()*0.06})`;x.fillRect(px+2,y+2,w-4,2);px+=w;}y+=h;}
  return c;}
function gdoorCanvas(){const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');
  x.fillStyle="#2b2c30";x.fillRect(0,0,256,256);for(let i=1;i<4;i++){x.fillStyle="#1b1c1f";x.fillRect(0,i*64-3,256,4);x.fillStyle="#3a3b40";x.fillRect(0,i*64+1,256,2);}
  for(let i=0;i<256;i+=3){x.fillStyle="rgba(255,255,255,0.025)";x.fillRect(0,i,256,1);}return c;}
function canTex(c,rx,ry){const T=THREE,t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=T.sRGBEncoding;try{t.anisotropy=v3.R.capabilities.getMaxAnisotropy();}catch(e){}return t;}
// výška valbovej strechy: maximum valieb obdĺžnikov (pri L-dome vzniknú úžľabia správne)
function hipH(rects,eave,tan,x,z){let h=-1;for(const[a,b,w,d]of rects){if(x<a-0.5||x>a+w+0.5||z<b-0.5||z>b+d+0.5)continue;const m=Math.min(x-a,a+w-x,z-b,b+d-z);if(m>h)h=m;}return h<0?null:eave+tan*Math.max(0,h);}
function roofGeo(rects,eave,tan,step){const T=THREE,P=[],UV=[],xs=rects.map(r=>r[0]).concat(rects.map(r=>r[0]+r[2])),zs=rects.map(r=>r[1]).concat(rects.map(r=>r[1]+r[3]));
  const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),H=(x,z)=>hipH(rects,eave,tan,x,z),k=Math.sqrt(1+tan*tan);
  const tri=(a,b,c)=>{// UV: rady škridiel rovnobežne s odkvapom (podľa smeru spádu trojuholníka)
    const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];
    const alongX=Math.abs(n[2])>=Math.abs(n[0]);for(const p of[a,b,c]){P.push(p[0],p[1],p[2]);UV.push(alongX?p[0]/1600:p[2]/1600,(alongX?p[2]:p[0])*k/1600);}};
  for(let x=x0;x<x1-1;x+=step)for(let z=z0;z<z1-1;z+=step){const xa=x+step,za=z+step,cx=x+step/2,cz=z+step/2;const h00=H(x,z),h10=H(xa,z),h01=H(x,za),h11=H(xa,za),hc=H(cx,cz);
    if(hc==null||h00==null||h10==null||h01==null||h11==null)continue;
    const A=[x,h00,z],B=[xa,h10,z],C=[x,h01,za],D=[xa,h11,za];
    if(Math.abs((h00+h11)/2-hc)<=Math.abs((h10+h01)/2-hc)){tri(A,C,D);tri(A,D,B);}else{tri(A,C,B);tri(B,C,D);}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.computeVertexNormals();return g;}
function facadeMat(){const c=(FACADES[facadeSel]||FACADES.pomaranc)[1];if(!v3.facM)v3.facM=new THREE.MeshStandardMaterial({color:c,roughness:0.92,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});v3.facM.color.set(c);return v3.facM;}
function inFoot(x,z){for(const[a,b,w,d]of HX.foot)if(x>a&&x<a+w&&z>b&&z<b+d)return true;return false;}
function buildExterior(S){const T=THREE,G=new T.Group(),R=new T.Group(),fac=facadeMat(),cream=new T.MeshStandardMaterial({color:0xeadcc0,roughness:0.85}),dark=new T.MeshStandardMaterial({color:0x2a2c30,roughness:0.6,metalness:0.3});
  const roofM=new T.MeshStandardMaterial({map:canTex(roofCanvas(),1,1),roughness:0.75,metalness:0.05,side:T.DoubleSide});
  const add=(g,m,o={})=>{const me=new T.Mesh(g,m);me.castShadow=o.cs!==false;me.receiveShadow=true;if(o.ud)Object.assign(me.userData,o.ud);(o.roof?R:G).add(me);return me;};
  const box=(x0,x1,z0,z1,y0,y1,m,o)=>{const me=add(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),m,o);me.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return me;};
  const plane=(x0,z0,x1,z1,y0,y1,nx,nz,m,o)=>{const L=Math.hypot(x1-x0,z1-z0),me=add(new T.PlaneGeometry(L,y1-y0),m,Object.assign({cs:false},o));me.position.set((x0+x1)/2+nx*8,(y0+y1)/2,(z0+z1)/2+nz*8);me.rotation.y=Math.atan2(nx,nz);return me;};
  const RF=HX.roof,E=RF.eave;
  // fasáda: vonkajšie líce obvodových stien, parapetov a nadpraží
  const faces=[];for(const i of WALLX){const[x,y,w,h]=WALLS[i];faces.push([x,y,w,h,0,E,WALLXE[i]]);}
  for(const[x,y,w,h,t,sill,top,fl]of OPEN){let ext=false;for(const i of WALLX){const q=WALLS[i];if(w>=h?(Math.abs(q[1]-y)<2&&Math.abs(q[3]-h)<2):(Math.abs(q[0]-x)<2&&Math.abs(q[2]-w)<2))ext=true;}if(!ext)continue;
    const tt=t==="d"?(top||1970)+80:top;if(t==="w"&&sill>0)faces.push([x,y,w,h,0,sill]);faces.push([x,y,w,h,tt,E]);}
  for(const[x,y,w,h,y0,y1,ce]of faces){const hor=w>=h,C=300; // na vonkajšom rohu predĺžiť o hrúbku kolmej steny (čelo steny)
    if(hor){const out=!inFoot(x+w/2,y-20)?-1:1,zz=out<0?y:y+h,fz=zz+out*20,a=ce&&ce[0]&&!inFoot(x-150,fz)?C:0,b=ce&&ce[1]&&!inFoot(x+w+150,fz)?C:0;plane(x-a,zz,x+w+b,zz,y0,y1,0,out,fac,{ud:{paint:"fasada"}});}
    else{const out=!inFoot(x-20,y+h/2)?-1:1,xx=out<0?x:x+w,fx=xx+out*20,a=ce&&ce[0]&&!inFoot(fx,y-150)?C:0,b=ce&&ce[1]&&!inFoot(fx,y+h+150)?C:0;plane(xx,y-a,xx,y+h+b,y0,y1,out,0,fac,{ud:{paint:"fasada"}});}}
  // podhľad (krémový), čelná doska, odkvapový žľab
  {const P=RF.poly,s=new T.Shape(P.map(([x,z])=>new T.Vector2(x,-z)));const g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2);const m=add(g,cream,{roof:true,cs:false});m.position.y=E-1;m.material.side=T.DoubleSide;}
  const edge=(a,b,c,d,nx,nz,off,th,ext,y0,y1,m)=>{if(nz){const zc=b+nz*off;box(Math.min(a,c)-ext,Math.max(a,c)+ext,zc-th/2,zc+th/2,y0,y1,m,{roof:true});}else{const xc=a+nx*off;box(xc-th/2,xc+th/2,Math.min(b,d)-ext,Math.max(b,d)+ext,y0,y1,m,{roof:true});}};
  const eaves=P=>{for(let i=0;i<P.length;i++){const[a,b]=P[i],[c,d]=P[(i+1)%P.length],nx=Math.sign(d-b),nz=-Math.sign(c-a); // normála von (polygón v smere hodín)
    edge(a,b,c,d,nx,nz,-20,40,0,E-20,E+190,cream);edge(a,b,c,d,nx,nz,70,120,90,E+30,E+150,dark);}};             // čelná doska, žľab
  eaves(RF.poly);
  // strecha
  add(roofGeo(RF.rects,E+190,RF.tan,250),roofM,{roof:true});
  // komín nad krbom (svetlý kameň + oplechovanie)
  {const[cx,cz]=HX.chimney,ch=hipH(RF.rects,E+190,RF.tan,cx+250,cz+250)||E,top=RF.eave+190+RF.tan*3500+650,st=new T.MeshStandardMaterial({color:0xc9c6c0,roughness:0.9});
    box(cx,cx+520,cz-260,cz+260,CEIL,top,st,{roof:true});box(cx-40,cx+560,cz-300,cz+300,top,top+60,dark,{roof:true});box(cx+130,cx+390,cz-130,cz+130,top+60,top+260,st,{roof:true});}
  // závetrie: 2 stĺpy s kamenným obkladom, krémový štít a sedlová strieška
  {const stM=new T.MeshStandardMaterial({map:canTex(stoneCanvas(),1/600,1/600),roughness:0.8});stM.map.repeat.set(1,1);
    const[px,pz,pw,pd]=HX.proof,ph=2700,cx=px+pw/2,front=pz+pd,rid=E+40+Math.tan(32*Math.PI/180)*(pw/2+300);
    for(const[x,z,w,d]of HX.pcols){const g=new T.BoxGeometry(w+40,ph,d+40),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*0.45,uv.getY(i)*4.5);const m=add(g,stM);m.position.set(x+w/2,ph/2,z+d/2);}
    box(px,px+pw,pz,front+60,ph,ph+170,cream);                                                                        // nosník + podhľad
    const tri=new T.Shape([new T.Vector2(-pw/2-150,0),new T.Vector2(pw/2+150,0),new T.Vector2(0,rid-ph-200)]);const tg=new T.ExtrudeGeometry(tri,{depth:120,bevelEnabled:false});
    const tm=add(tg,cream);tm.position.set(cx,ph+170,front-60);                                                     // štít
    const w2=pw/2+300,rise=rid-(E+40),zb=pz-2700,zf=front+250,D=zf-zb,Lr=Math.hypot(w2,rise);       // sedlová strieška zasunutá do hlavnej strechy
    for(const sd of[-1,1]){const g=new T.BoxGeometry(Lr,70,D);const m=add(g,roofM,{roof:true});m.rotation.z=-sd*Math.atan2(rise,w2);m.position.set(cx+sd*w2/2,E+40+rise/2+35,zb+D/2);
      const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getY(i)*D/1600,uv.getX(i)*Lr/1600);}
    box(cx-40,cx+40,zb,zf,rid+20,rid+110,dark,{roof:true});}                                                     // hrebeňáč
  // garáž 6 × 6 m: fasáda, sekcionálna brána na strane ulice, valbová strecha
  {const[gx,gz,gw,gd]=HX.garage,t=300,[dw,dh]=HX.gdoor,wm=new T.MeshStandardMaterial({color:0xf2f0eb,roughness:0.9}),dx0=gx+(gw-dw)/2;
    box(gx,gx+gw,gz,gz+t,0,E,wm);box(gx,gx+t,gz+t,gz+gd,0,E,wm);box(gx+gw-t,gx+gw,gz+t,gz+gd,0,E,wm);
    box(gx+t,dx0,gz+gd-t,gz+gd,0,E,wm);box(dx0+dw,gx+gw-t,gz+gd-t,gz+gd,0,E,wm);box(dx0,dx0+dw,gz+gd-t,gz+gd,dh,E,wm);
    plane(gx,gz,gx+gw,gz,0,E,0,-1,fac,{ud:{paint:"fasada"}});plane(gx,gz,gx,gz+gd,0,E,-1,0,fac,{ud:{paint:"fasada"}});plane(gx+gw,gz,gx+gw,gz+gd,0,E,1,0,fac,{ud:{paint:"fasada"}});
    plane(gx,gz+gd,dx0,gz+gd,0,E,0,1,fac,{ud:{paint:"fasada"}});plane(dx0+dw,gz+gd,gx+gw,gz+gd,0,E,0,1,fac,{ud:{paint:"fasada"}});plane(dx0,gz+gd,dx0+dw,gz+gd,dh,E,0,1,fac,{ud:{paint:"fasada"}});
    const dm=new T.MeshStandardMaterial({map:canTex(gdoorCanvas(),1,1),roughness:0.5,metalness:0.35});box(dx0,dx0+dw,gz+gd-t+60,gz+gd-t+100,0,dh,dm);
    for(const lx of[dx0-450,dx0+dw+450]){box(lx-45,lx+45,gz+gd,gz+gd+90,1900,2180,new T.MeshStandardMaterial({color:0x9da1a6,metalness:0.6,roughness:0.35}));}
    const ov=500,gr=[[gx-ov,gz-ov,gw+2*ov,gd+2*ov]];add(roofGeo(gr,E+190,RF.tan,250),roofM,{roof:true});
    {const s=new T.Shape([[gx-ov,gz-ov],[gx+gw+ov,gz-ov],[gx+gw+ov,gz+gd+ov],[gx-ov,gz+gd+ov]].map(([x,z])=>new T.Vector2(x,-z)));const g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2);const m=add(g,cream,{roof:true,cs:false});m.position.y=E-1;}
    eaves([[gx-ov,gz-ov],[gx+gw+ov,gz-ov],[gx+gw+ov,gz+gd+ov],[gx-ov,gz+gd+ov]]);
    // krytý prechod medzi garážou a obývačkou (plochá strieška)
    const[lx,lz,lw,ld]=HX.link;box(lx-400,lx+lw+400,lz-200,lz+ld+200,E+60,E+140,dark,{roof:true});}
  // pergola 6 × 5 m: antracitové hliníkové stĺpy na rohoch, nosníky, krokvy a sklená strecha so spádom od domu
  {const[px,pz,pw,pd]=HX.pergola,al=new T.MeshStandardMaterial({color:0x34363a,roughness:0.45,metalness:0.5}),hi=2780,lo=2480,z1=pz+pd,yAt=z=>lo+(hi-lo)*(z-pz)/pd;
    const posts=[[px,pz],[px+pw-120,pz]];for(const[x,z]of posts)box(x,x+120,z,z+120,0,lo,al);
    box(px,px+pw,pz,pz+120,lo-160,lo,al);                                                                              // predný nosník
    const n=Math.round(pw/1000);for(let i=0;i<=n;i++){const x=px+Math.min(pw-80,i*pw/n-(i?40:0)),L=Math.hypot(pd,hi-lo),g=new T.BoxGeometry(80,120,L);const m=add(g,al);m.rotation.x=-Math.atan2(hi-lo,pd);m.position.set(x+40,(hi+lo)/2-60,pz+pd/2);}
    box(px,px+pw,z1-80,z1,hi-140,hi,al);                                                                               // nosník na stene
    const gl=new T.MeshStandardMaterial({color:0xdfe9ee,transparent:true,opacity:0.28,roughness:0.05,metalness:0.1,depthWrite:false,side:T.DoubleSide});
    const L=Math.hypot(pd,hi-lo),g=new T.PlaneGeometry(pw,L);const m=add(g,gl,{cs:false});m.rotation.x=-Math.PI/2-Math.atan2(hi-lo,pd);m.position.set(px+pw/2,(hi+lo)/2+2,pz+pd/2);}
  S.add(G);S.add(R);v3.extG=G;v3.roofG=R;R.visible=roofOn;}
function setFacade(k){if(!FACADES[k])return;facadeSel=k;if(v3&&v3.facM)v3.facM.color.set(FACADES[k][1]);}
function setRoof(on){roofOn=on;if(v3&&v3.roofG)v3.roofG.visible=on;const b=document.getElementById('m-roof');if(b){b.setAttribute('aria-pressed',on);b.textContent=on?"Strecha: zap.":"Strecha: vyp.";}if(v3)sched3d();}
