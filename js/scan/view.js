/* ---------- 畫面來源與座標換算 ---------- */
let mode='home', src=null, view={x:0,y:0,s:1}, stream=null, pose=null, aim=null;  // pose：平滑後的杯子（螢幕 px）
const small=document.createElement('canvas'), sx=small.getContext('2d',{willReadFrequently:true});
function layout(){
  if(src==='live'){ const v=$('cam'),w=v.videoWidth||1,h=v.videoHeight||1,s=Math.max(W/w,H/h); view={x:(W-w*s)/2,y:(H-h*s)/2,s}; }
  if(src==='photo'){ const p=$('pic'),w=p.naturalWidth||1,h=p.naturalHeight||1,s=Math.min((W-28)/w,H*.66/h),b=clamp(H*.035,14,40); view={x:(W-w*s)/2,y:H-b-h*s,s}; Object.assign(p.style,{left:view.x-7+'px',top:view.y-7+'px',width:w*s+14+'px',height:h*s+14+'px'}); if(p.cup) aim=toScreen(p.cup,p.k); }
  if(src==='demo') demo(0);
}
const toScreen=(c,k)=>{const f=(x,y)=>[view.x+x*k*view.s,view.y+y*k*view.s],a=f(c.x0,c.y0),b=f(c.x1,c.y1);return{x0:a[0],y0:a[1],w0:c.w0*k*view.s,x1:b[0],y1:b[1],w1:c.w1*k*view.s};};
function look(el,w,h,near){ // 縮小後辨識；k 是小圖到原圖的倍率
  const sw=w>h?240:180, sh=Math.round(sw*h/w); if(small.width!==sw||small.height!==sh){small.width=sw;small.height=sh;} sx.drawImage(el,0,0,sw,sh);
  return {cup:findCup(sx.getImageData(0,0,sw,sh).data,sw,sh,near),k:w/sw}; }

