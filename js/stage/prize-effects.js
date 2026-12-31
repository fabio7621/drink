/* 獎品：一杯飲料 */
const prize=new THREE.Group(); rig.add(prize); prize.visible=false;
{ const t=tex(768,256,(x,w,h)=>{x.fillStyle='#1450e6';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(0,h-74,w,74);x.clip();waves(x,w,h,32,'#1450e6','#ffffff','#6cc9ff');x.restore();[0,1,2].forEach(i=>{const X=128+i*256;x.fillStyle='#ffcb45';x.beginPath();x.arc(X,96,66,0,7);x.fill();lettering(x,'獎',78,X,99,'#1450e6');});});
  const w=toon(C.white); add(prize,cyl(.4,.3,.92,36),[toon(C.white,t),w,w],0,0,0,.035); add(prize,cyl(.44,.44,.09,36),w,0,.49,0,.03); const s=add(prize,cyl(.045,.045,.62,12),toon(C.yolk),.1,.78,0,.026); s.rotation.z=-.22; }
const halo=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(512,512,(x)=>{x.translate(256,256);for(let i=0;i<16;i++){x.fillStyle=i%2?'#ffffff':'#ffc02b';x.beginPath();x.moveTo(0,0);x.arc(0,0,256,i*Math.PI/8,(i+1)*Math.PI/8);x.fill();}x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(0,0,90,0,0,254);g.addColorStop(0,'#000');g.addColorStop(.62,'#000');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(-256,-256,512,512);})})); halo.position.set(0,1.7,-1.2); halo.renderOrder=-1; root.add(halo);
/* 隱形的杯子：只寫深度，讓放射光和部分紙花看起來在真杯子後面 */
const mask=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide})); mask.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(18),3)); mask.geometry.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]); mask.frustumCulled=false; mask.renderOrder=-3; mask.visible=false; scene.add(mask);
function hide(p){ const a=mask.geometry.attributes.position,X=v=>v-W/2,Y=v=>H/2-v,q=p.w0*.09,dx=(p.x1-p.x0)/(p.y1-p.y0),yb=p.y1+p.w1*.07;
  [[p.x0-p.w0*.535,p.y0],[p.x0-p.w0*.5,p.y0-q],[p.x0+p.w0*.5,p.y0-q],[p.x0+p.w0*.535,p.y0],[p.x1+p.w1*.5,yb],[p.x1-p.w1*.5,yb]].forEach((v,i)=>a.setXYZ(i,X(v[0]),Y(v[1]),-6)); a.needsUpdate=true; mask.visible=true; }
/* 擬聲字 ガラガラ */
const gara=[[-1.05,3.2,-.22],[1.08,3.12,.2],[-1.05,.95,.16],[1.08,.85,-.18]].map(([x,y,r],i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.6),new THREE.MeshBasicMaterial({transparent:true,depthTest:false,map:tex(320,184,(c,w,h)=>{lettering(c,'ガラ',112,w/2,h/2,i%2?'#ffcb45':'#ffffff','#0b1f66',34);})}));m.position.set(x,y,.9);m.rotation.z=r;m.renderOrder=5;m.visible=false;root.add(m);return m;});
/* 紙花 */
const NC=REDUCE?40:170, conf=new THREE.InstancedMesh(new THREE.PlaneGeometry(.1,.17),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),NC), cp=[], dum=new THREE.Object3D(); conf.frustumCulled=false; conf.visible=false; root.add(conf);
for(let i=0;i<NC;i++){conf.setColorAt(i,new THREE.Color([C.yolk,C.yolk2,C.blue,C.sky,C.white,C.yolk,C.blue,C.red][i%8]));cp.push({});}
function burst(){ cp.forEach((p,i)=>{const s=i%2?1:-1,a=.45+Math.random()*.95; const v=3.2+Math.random()*4.6; Object.assign(p,{x:s*.9,y:1.9+Math.random()*.6,z:.3+Math.random()*.6,vx:s*Math.cos(a)*v*(Math.random()<.4?-.55:.62),vy:Math.sin(a)*v,vz:(Math.random()-.35)*1.6,r:Math.random()*6,s:3+Math.random()*7,w:Math.random()*6,dly:i%2?0:.12});}); }
function flutter(dt,t){ cp.forEach((p,i)=>{ if(t>p.dly){ p.vy-=5.2*dt; p.vy=Math.max(p.vy,-1.25-(i%5)*.12); p.vx*=1-1.1*dt; p.x+=(p.vx+Math.sin(t*3+p.w)*.35)*dt; p.y+=p.vy*dt; p.z+=p.vz*dt*.6; if(p.y<-4.5){p.y=4.2;p.x=(Math.random()-.5)*4.5;p.vy=-1;} }
  dum.position.set(p.x,p.y,p.z); dum.rotation.set(p.r+t*p.s,p.w+t*2,p.r); dum.updateMatrix(); conf.setMatrixAt(i,dum.matrix); }); conf.instanceMatrix.needsUpdate=true; }

