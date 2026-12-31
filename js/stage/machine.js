/* ---------- 福引抽獎機（原點在底座正下方，寬約 2.9、高約 3.2） ---------- */
const root=new THREE.Group(), rig=new THREE.Group(); root.add(rig); scene.add(root); root.visible=false;
const CY=1.6, R=.9;
const shadow=new THREE.Mesh(new THREE.PlaneGeometry(3,1.1),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(128,64,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#0b1f6699');g.addColorStop(.6,'#0b1f6640');g.addColorStop(1,'#0b1f6600');x.scale(1,.5);x.fillStyle=g;x.fillRect(0,0,128,128);})})); shadow.position.set(0,-.05,.2); root.add(shadow);
{ const f=toon(C.white,tex(512,96,(x,w,h)=>waves(x,w,h,32,'#1450e6','#ffffff','#6cc9ff'))), b=toon(C.blue);
  add(rig,box(2.2,.4,1.25),[b,b,b,b,f,b],0,.2,0,.035);
  add(rig,box(2.32,.09,1.36),toon(C.white),0,.43,0); }
const tray=new THREE.Group(); tray.position.set(0,.475,.62); rig.add(tray);
{ const y=toon(C.yolk); add(tray,box(1.15,.06,.6),toon(C.white),0,.03,.05); add(tray,box(1.25,.16,.07),y,0,.08,.38); add(tray,box(.07,.16,.62),y,-.6,.08,.05); add(tray,box(.07,.16,.62),y,.6,.08,.05); }
[-1.04,1.04].forEach(x=>{ const t=tex(16,128,(c)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#1450e6':'#fff';c.fillRect(0,i*16,16,16);}}); add(rig,cyl(.065,.065,2.05,12),toon(C.white,t),x,1.5,-.3); });
add(rig,cyl(.07,.07,.5,12),toon(C.white),0,CY,-.42).rotation.x=Math.PI/2;
add(rig,box(2.1,.13,.12),toon(C.yolk),0,CY,-.5);
const roof=new THREE.Group(); roof.position.set(0,2.56,.1); roof.rotation.x=.42; rig.add(roof);
for(let i=0;i<8;i++){ const m=toon(i%2?C.white:C.blue),x=(i-3.5)*.335; add(roof,box(.335,.06,.9),m,x,0,0,.022); const s=add(roof,cyl(.1675,.1675,.06,20),m,x,0,.45,.022); }
const sign=new THREE.Group(); sign.position.set(0,2.86,.42); rig.add(sign);
let signTx='大抽選';
{ const t=tex(512,168,(x,w,h)=>{x.fillStyle='#ffb714';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(14,14,w-28,h-28);x.fillStyle='#1450e6';x.fillRect(24,24,w-48,h-48);lettering(x,signTx,104,w/2,h/2+4,'#ffffff');}); sign.tex=t; const y=toon(C.yolk),f=toon(C.white,t); add(sign,box(1.75,.575,.12),[y,y,y,y,f,y],0,0,0,.034); }
const lamps=[-1.36,1.36].map(x=>{ const g=new THREE.Group(); g.position.set(x,2.4,.35); rig.add(g); add(g,cyl(.012,.012,.2,6),toon(C.navy),0,-.05,0,0); const t=tex(256,128,(c,w,h)=>{c.fillStyle='#ffcb45';c.fillRect(0,0,w,h);c.fillStyle='#ffb714';for(let i=0;i<7;i++)c.fillRect(0,12+i*17,w,4);[64,192].forEach(X=>lettering(c,'福',66,X,h/2+3,'#1450e6'));}); const s=add(g,ball(.23),toon(C.white,t),0,-.36,0); s.scale.y=1.12; s.rotation.y=Math.PI*1.5+Math.PI/2*3; add(g,cyl(.12,.12,.06,16),toon(C.navy),0,-.12,0,0); add(g,cyl(.12,.12,.06,16),toon(C.navy),0,-.61,0,0); return g; });
const drum=new THREE.Group(); drum.position.set(0,CY,0); rig.add(drum);
const HOLE=Math.PI*.375;                 // 出球口在鼓上的角度
{ const g=new THREE.CylinderGeometry(R,R,.72,8,1).toNonIndexed(); g.rotateX(Math.PI/2); g.computeVertexNormals(); g.clearGroups(); g.addGroup(0,48,0); g.addGroup(48,24,1); g.addGroup(72,24,2);
  const face=tex(512,512,(x,w)=>{ x.translate(256,256); const cs=['#ffb714','#1450e6','#ffffff','#1450e6','#ffb714','#1450e6','#ffffff','#1450e6'];
    for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);x.fillStyle=cs[i];x.beginPath();x.moveTo(0,0);x.lineTo(0,-300);x.lineTo(300*Math.SQRT1_2,-300*Math.SQRT1_2);x.fill();x.rotate(Math.PI/8);x.translate(0,-165);
      const ink=cs[i]=='#1450e6'?'#ffffff':'#1450e6'; if(i%4==0) lettering(x,'獎',74,0,2,ink); else if(i%4==2) lettering(x,'福',74,0,2,ink); else {x.fillStyle='#ffcb45';x.beginPath();for(let k=0;k<10;k++){const r=k%2?17:38,a=k*Math.PI/5;x.lineTo(Math.sin(a)*r,-Math.cos(a)*r);}x.fill();} x.restore();}
    x.strokeStyle='#0b1f66';x.lineWidth=7;for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);x.beginPath();x.moveTo(0,0);x.lineTo(0,-256);x.stroke();x.restore();}
    x.lineWidth=26;x.strokeStyle='#fff';x.beginPath();for(let i=0;i<8;i++)x.lineTo(Math.sin(i*Math.PI/4)*244,-Math.cos(i*Math.PI/4)*244);x.closePath();x.stroke(); });
  const side=tex(512,64,(x)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#ffb714';x.fillRect(i*64,0,64,64);}});
  const m=new THREE.Mesh(g,[toon(C.white,side),toon(C.white,face),toon(C.yolk)]); m.add(new THREE.Mesh(hull(g,.036),line)); drum.add(m);
  add(drum,cyl(.17,.17,.14),toon(C.white),0,0,.42).rotation.x=Math.PI/2;
  add(drum,box(.12,.66,.08),toon(C.white),0,-.27,.53);
  const k=add(drum,cyl(.1,.1,.3),toon(C.red),0,-.54,.72); k.rotation.x=Math.PI/2;
  const n=new THREE.Group(); n.rotation.z=HOLE-Math.PI/2; drum.add(n); add(n,cyl(.13,.15,.16),toon(C.white),0,.88,0); add(n,cyl(.09,.09,.17),toon(C.navy),0,.885,0,0); }
const gold=add(rig,ball(.15),toon(C.yolk2),0,0,0,.03); add(gold,ball(.035,10),new THREE.MeshBasicMaterial({color:0xffffff}),-.05,.06,.12,0); gold.visible=false;
