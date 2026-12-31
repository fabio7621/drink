/* 示範：畫一張桌子和一杯飲料 */
function demo(now){
  const c=$('demo'),r=Math.min(devicePixelRatio||1,2); if(c.width!==(W*r|0)||c.height!==(H*r|0)){c.width=W*r|0;c.height=H*r|0;} const x=c.getContext('2d'); x.setTransform(r,0,0,r,0,0);
  const w=Math.min(W*.44,H*.24,230),h=w*1.5,cx=W/2+Math.sin(now*.8)*W*.025,top=H*.53+Math.sin(now*1.1)*4,tl=H*.62;
  x.fillStyle='#6cc9ff';x.fillRect(0,0,W,H);x.fillStyle='#8ed6ff';for(let i=0;i<W/60+1;i+=2)x.fillRect(i*60,0,60,tl);
  x.fillStyle='#fff';x.fillRect(0,tl,W,H-tl);x.fillStyle='#d3e6fb';x.fillRect(0,tl,W,10);
  x.fillStyle='#0b1f6626';x.beginPath();x.ellipse(cx+w*.14,top+h,w*.55,w*.13,0,0,7);x.fill();
  x.lineJoin=x.lineCap='round';x.strokeStyle='#0b1f66';const st=(l)=>{x.lineWidth=l;x.stroke();};
  x.beginPath();x.moveTo(cx+w*.06,top);x.lineTo(cx+w*.14,top-w*.6);st(w*.1);x.strokeStyle='#ffcb45';st(w*.055);x.strokeStyle='#0b1f66';
  const e=w*.07;x.beginPath();x.moveTo(cx-w/2,top);x.lineTo(cx-w*.36,top+h);x.quadraticCurveTo(cx,top+h+e*2,cx+w*.36,top+h);x.lineTo(cx+w/2,top);x.closePath();x.fillStyle='#f1552b';x.fill();x.save();x.clip();x.fillStyle='#d8431d';x.beginPath();x.moveTo(cx+w*.24,top);x.lineTo(cx+w*.14,top+h*1.1);x.lineTo(cx+w,top+h*1.1);x.lineTo(cx+w,top);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx-w*.02,top+h*.56,w*.21,0,7);x.fill();x.fillStyle='#f1552b';x.font=`400 ${w*.24}px "Dela Gothic One",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('茶',cx-w*.02,top+h*.57);x.restore();st(4);
  x.beginPath();x.roundRect(cx-w*.54,top-w*.07,w*1.08,w*.12,w*.05);x.fillStyle='#fff';x.fill();st(4);
  aim={x0:cx,y0:top,w0:w,x1:cx,y1:top+h,w1:w*.72}; if(!pose) pose={...aim};
}

