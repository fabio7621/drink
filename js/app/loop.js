/* ---------- 每幀 ---------- */
let prev=0;
function tick(ms){
  requestAnimationFrame(tick); const now=ms/1000,dt=Math.min(.1,now-prev); prev=now;
  if(src==='live') scan(now); if(src==='demo') demo(now);
  if(mode==='scan'){ mark(cand?aim:null); }
  if(mode==='home'){ const r=$('slot').getBoundingClientRect(),s=Math.min(r.height/3.5,W/3.5,170); root.visible=r.height>80; mask.visible=false; place(r.left+r.width/2,r.bottom+16,s,0); }
  else if(mode==='play'&&aim){
    pose=pose||{...aim}; const far=Math.hypot(aim.x0-pose.x0,aim.y0-pose.y0)/(aim.w0||1), k=1-Math.exp(-dt*(src==='photo'?30:9+far*70)); for(const q in aim) pose[q]=mix(pose[q],aim[q],k);
    const top=Math.max(70,H*.1), fit=Math.min(W*.95/3.2,H*.52/3.2), s=clamp(Math.min(pose.w0*.56,(pose.y0-top)/3.2),Math.min(W*.21,H*.13,fit),fit), roll=clamp(Math.atan2(pose.x1-pose.x0,pose.y1-pose.y0),-.45,.45);
    let y=Math.max(pose.y0+pose.w0*.03,top+3.2*s); y=Math.min(y,H*.86); hide(pose); place(clamp(pose.x0,s*1.63,W-s*1.63),y,s,roll);
  }
  if(root.visible){ pose3d(mode==='home'?0:now-t0,dt,now); renderer.render(scene,cam); drawn=true; } else if(drawn){renderer.clear();drawn=false;}
}
let drawn=false;
function place(x,y,s,roll){ root.position.set(x-W/2,H/2-y,0); root.scale.setScalar(s); root.rotation.set(.17,(x/W-.5)*-.25,roll); }

