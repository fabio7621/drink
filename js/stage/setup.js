/* ---------- three.js 舞台：z=0 平面上 1 單位 = 1 px ---------- */
const renderer=new THREE.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(30,1,10,20000);
scene.add(new THREE.HemisphereLight(0xffffff,0xffe2a0,2.1)); const sun=new THREE.DirectionalLight(0xffffff,2.1); sun.position.set(-1.2,2.2,3); scene.add(sun);
let W=1,H=1;
function resize(){ W=innerWidth;H=innerHeight; renderer.setSize(W,H,false); cam.aspect=W/H; cam.position.z=H/2/Math.tan(cam.fov*Math.PI/360); cam.far=cam.position.z*3; cam.updateProjectionMatrix(); layout(); }

const C={yolk:0xffb714,yolk2:0xffd35a,blue:0x1450e6,sky:0x6cc9ff,white:0xffffff,navy:0x0b1f66,red:0xf0432b};
const steps=new THREE.DataTexture(new Uint8Array([165,165,165,255,226,226,226,255,255,255,255,255]),3,1); steps.minFilter=steps.magFilter=THREE.NearestFilter; steps.needsUpdate=true;
const toon=(color,map)=>new THREE.MeshToonMaterial({color,map:map||null,gradientMap:steps}), line=new THREE.MeshBasicMaterial({color:C.navy,side:THREE.BackSide});
function tex(w,h,draw){ const c=document.createElement('canvas');c.width=w;c.height=h; const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4; t.paint=()=>{const x=c.getContext('2d');x.clearRect(0,0,w,h);x.save();draw(x,w,h);x.restore();t.needsUpdate=true;}; t.paint(); texs.push(t); return t; }
const texs=[];
function hull(geo,t){ // 沿平均法線外推一圈，做漫畫描邊
  const g=geo.clone(),p=g.attributes.position,n=g.attributes.normal,m={},key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();
  for(let i=0;i<p.count;i++){const k=key(i),v=m[k]||(m[k]={s:new THREE.Vector3(),q:[]}); const q=[n.getX(i),n.getY(i),n.getZ(i)], id=q.map(a=>a.toFixed(1)).join(); if(!v.q.includes(id)){v.q.push(id);v.s.add(new THREE.Vector3(...q));}}
  const ks=[];for(let i=0;i<p.count;i++)ks.push(key(i));
  ks.forEach((k,i)=>{const v=m[k].s.clone().normalize().multiplyScalar(t*(m[k].q.length>2?1.5:1.15));p.setXYZ(i,p.getX(i)+v.x,p.getY(i)+v.y,p.getZ(i)+v.z);}); return g; }
function add(par,geo,mat,x=0,y=0,z=0,o=.028){ const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); if(o) m.add(new THREE.Mesh(hull(geo,o),line)); par.add(m); return m; }
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d), cyl=(a,b,h,n=24)=>new THREE.CylinderGeometry(a,b,h,n), ball=(r,n=24)=>new THREE.SphereGeometry(r,n,n*.7|0);
const lettering=(x,s,px,cx,cy,fill,edge,wd)=>{x.font=`400 ${px}px "Dela Gothic One","PingFang TC","Noto Sans TC",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';if(edge){x.strokeStyle=edge;x.lineWidth=wd;x.strokeText(s,cx,cy);}x.fillStyle=fill;x.fillText(s,cx,cy);};
const waves=(x,w,h,r,a,b,c)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let j=-1,y=0;y<h+r*2;j++,y=j*r*.5)for(let i=-1;i<w/r/2+2;i++){const X=i*r*2+(j%2?r:0);[[1,b],[.9,a],[.66,b],[.54,a],[.32,c]].forEach(([k,f])=>{x.fillStyle=f;x.beginPath();x.arc(X,y+r*.5,r*k,0,7);x.fill();});}};

