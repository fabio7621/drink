/* ---------- 抽獎時間軸 ---------- */
const SPIN=REDUCE?1.6:4.1, T0=1.05, TS=T0+SPIN, TB=TS+.4, TW0=TB+.95;   // 出場 → 轉 → 掉球 → 中獎
const TURN=Math.PI*2*(REDUCE?1:6)+HOLE+Math.PI/2;                       // 轉完時出球口剛好朝下
let t0=0, won=false, lastTick=0, dropped=0;
const spinE=x=>{const a=.16,b=.5,v=1/(a/2+(b-a)+(1-b)/3); return x<a?v*x*x/2/a : x<b?v*(a/2+x-a) : v*(a/2+b-a)+v*(1-b)/3*(1-(1-(x-b)/(1-b))**3);};
function pose3d(t,dt,now){
  const idle=mode==='home', pop=idle?1:outElastic(seg(t,0,.95));
  rig.scale.setScalar(Math.max(.001,pop)); rig.position.y=idle?0:(1-inOut(seg(t,0,.32)))*1.4;
  if(!idle){ const sq=seg(t,.3,.62); rig.scale.y*=1-.14*Math.sin(sq*Math.PI); }
  let ang;
  if(idle) ang=-now*.55; else { const w=.38*Math.sin(seg(t,T0-.35,T0)*Math.PI/2); ang=t<T0?w:w-(TURN+.38)*spinE(seg(t,T0,TS)); if(t>TS) ang=-TURN+.07*Math.exp(-(t-TS)*7)*Math.sin((t-TS)*26); }
  const sp=dt>0?Math.abs(ang-(drum.last??ang))/dt:0; drum.last=ang; drum.rotation.z=ang;
  if(!idle&&t>T0&&t<TS&&Math.abs(ang-lastTick)>Math.PI/7){lastTick=ang;snd.rattle(clamp(sp/11,.25,1));}
  const sh=idle||REDUCE?0:clamp(sp/13,0,1); rig.rotation.z=Math.sin(now*41)*.022*sh; rig.position.x=Math.sin(now*53)*.02*sh;
  rig.rotation.y=REDUCE?0:Math.sin(now*.9)*(idle?.3:.13);
  lamps.forEach((l,i)=>{l.rotation.z=Math.sin(now*2.2+i)*.09+Math.sin(now*19+i*2)*.2*sh;});
  gara.forEach((g,i)=>{ const on=!idle&&t>T0+.25&&t<TS-.7&&!REDUCE, p=((now*2.3+i*.5)%2)/1; g.visible=on&&p<1.15; if(g.visible){const k=outBack(seg(p,0,.35))*(1-seg(p,.9,1.15)*.5); g.scale.setScalar(Math.max(.01,k)); g.material.opacity=1-seg(p,.85,1.15);} });
  // 金球：跳出、落盤、彈三下
  const b=t-TB; gold.visible=!idle&&b>0&&t<TW0+.12;
  if(gold.visible){ const y1=.68, z=mix(.05,.7,seg(b,0,.34)); let y; if(b<.36) y=mix(.62,y1,b/.36)+4*.62*(b/.36)*(1-b/.36); else if(b<.6) y=y1+4*.3*seg(b,.36,.6)*(1-seg(b,.36,.6)); else y=y1+4*.1*seg(b,.6,.76)*(1-seg(b,.6,.76));
    gold.position.set(.16*seg(b,.36,.8),y,z); gold.rotation.z=-b*7; gold.scale.setScalar(1+.35*seg(t,TW0-.12,TW0+.12));
    [.36,.6,.76].forEach((h,i)=>{if(dropped===i&&b>=h){dropped++;snd.tone(1250-i*90,0,.12,.2/(i+1),'triangle',700);}}); }
  if(!idle&&!won&&t>=TW0) win();
  const w=t-TW0, W1=!idle&&w>0;
  sign.rotation.x=W1?-Math.PI*2*inOut(seg(w,0,.5)):0; if(W1&&w>.25&&signTx!=='中獎！'){signTx='中獎！';sign.tex.paint();}
  prize.visible=W1; if(W1){ const k=outElastic(seg(w,0,1)); prize.scale.setScalar(Math.max(.01,k*1.12)); prize.position.set(0,mix(.75,1.62,outBack(seg(w,0,.5)))+Math.sin(now*2.4)*.05,1.15); prize.rotation.set(.1,-(1-(1-seg(w,0,1.4))**3)*Math.PI*4+Math.sin(now*1.6)*.35-Math.PI/6*0,Math.sin(now*2)*.07); }
  halo.visible=W1; if(W1){ halo.scale.setScalar(5.8*outBack(seg(w,0,.45))+.01); halo.rotation.z=now*.35; }
  conf.visible=W1; if(W1) flutter(Math.min(dt,.04),w);
  shadow.visible=!idle; shadow.material.opacity=clamp(pop,0,1);
}
function win(){ won=true; burst(); snd.bell(); try{navigator.vibrate?.([60,40,60,40,160]);}catch(e){} show('win',true); show('hint',false); if(src!=='live') show('tag',false); }
function draw(){ t0=performance.now()/1000; won=false; lastTick=0; dropped=0; if(signTx!=='大抽選'){signTx='大抽選';sign.tex.paint();} show('win',false); mode='play'; root.visible=true; if(src!=='live'){$('tagtx').textContent='抽獎中';show('tag',true);} snd.tone(330,0,.18,.16,'triangle',880); snd.tone(660,.16,.2,.12,'triangle',1320); }

