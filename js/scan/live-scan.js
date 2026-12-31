/* 即時掃描 */
let heat=0,scanT=0,seen=0,lastV=-1,cand=null,frame=0;
const HINT={aim:'把整個杯身放進框裡',near:'再靠近一點',cut:'退後一點，讓整個杯子入鏡',turn:'轉一下杯子，讓黑馬圖案朝前',hold:'找到了，拿穩一下',lost:'杯子跑出畫面了，抽獎照樣進行'};
function hint(k){ const h=$('hint'); if(!k){h.hidden=true;h.k='';return;} if(h.k!==k){h.k=k;h.textContent=HINT[k];} h.hidden=false; }
function scan(now){
  const v=$('cam'); if(v.readyState<2||v.currentTime===lastV) return; lastV=v.currentTime; frame++;
  if(v.videoWidth!==v.lw||v.videoHeight!==v.lh){v.lw=v.videoWidth;v.lh=v.videoHeight;layout();}
  const near=mode==='play'&&cand?{x:(cand.x0+cand.x1)/2,y:(cand.y0+cand.y1)/2}:null, {cup,k}=look(v,v.videoWidth,v.videoHeight,near), ok=cup&&cup.shape>.35;
  if(mode==='play'){ if(ok&&(!cand||now-seen>.8||Math.hypot(cup.x0-cand.x0,cup.y0-cand.y0)<cand.w0*.9)&&(!cand||now-seen>.8||Math.abs(cup.w0/cand.w0-1)<.35)){cand=cup;seen=now;aim=toScreen(cup,k);} hint(!won&&now-seen>1.2?'lost':null); return; }
  if(!scanT) scanT=now;
  if(ok){ cand=cup; seen=now; aim=toScreen(cup,k); if(!pose) pose={...aim};
    if(frame%2===0||heat>0){ const m=matchTex(cup.tex,REFS,2).score, need=now-scanT>7?.54:.6; heat=m>need?heat+.2:Math.max(0,heat-.12); cup.m=m; cand.m=m; } }
  else { heat=Math.max(0,heat-.1); if(now-seen>.4){cand=null;pose=null;aim=null;} }
  hint(heat>.1?'hold':!cand?'aim':cand.cut?'cut':cand.w0*k*view.s<W*.17?'near':now-scanT>3?'turn':'aim');
  if(heat>=1){ mark(aim,1); draw(); hint(null); setTimeout(()=>show('mark',false),350); }
}
