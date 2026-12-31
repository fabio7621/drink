/* ---------- 杯子辨識：顏色 → 錐形輪廓 → 圖案比對 ----------
   findCup(rgba, w, h, near) 回傳杯子的左右上下邊與信心值；座標是小圖像素 */
const TW=36, TH=32;                       // 攤平後的圖案取樣格數
const isCup=(r,g,b)=>{                    // 橘紅杯身
  if(r<62) return false;
  const c=r-b; if(c<r*.58) return false;
  const h=(g-b)/c; return h>.04&&h<.46;
};
function fitEdge(P,side){                 // 用 RANSAC 找杯側直線 x = a*y + c；side=-1 左、1 右
  let best=null,bs=-1e9; const n=P.length;
  for(let k=0;k<90;k++){
    const p=P[(k*37+5)%n], q=P[(k*k*13+k*71+n*(.35+.5*((k*.618)%1))|0)%n], dy=q[1]-p[1];
    if(Math.abs(dy)<n*.22) continue;
    const a=(q[0]-p[0])/dy; if(Math.abs(a)>.62) continue;
    const c=p[0]-a*p[1]; let s=0;
    for(let i=0;i<n;i++){ const d=(P[i][0]-(a*P[i][1]+c))*side; s+= d>1.6?-1.1 : d>-1.6?1 : d>-5?-.05:-.12; }
    if(s>bs){bs=s;best={a,c};}
  }
  if(best) best.q=bs/n;
  return best;
}
function findCup(D,w,h,near){
  const C=4,gw=w/C|0,gh=h/C|0,cell=new Uint8Array(gw*gh),mask=new Uint8Array(w*h);
  for(let y=0;y<h;y++)for(let x=0,i=y*w*4;x<w;x++,i+=4) if(isCup(D[i],D[i+1],D[i+2])) mask[y*w+x]=1;
  for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let s=0;
    for(let j=0;j<C;j++)for(let i=0;i<C;i++) s+=mask[(y*C+j)*w+x*C+i]; if(s>=7) cell[y*gw+x]=1;}
  const lab=new Int16Array(gw*gh),B=[],st=[];
  for(let i=0;i<cell.length;i++) if(cell[i]&&!lab[i]){
    const b={n:0,x0:gw,x1:0,y0:gh,y1:0,id:B.length+1}; st.push(i); lab[i]=b.id;
    while(st.length){const j=st.pop(),x=j%gw,y=j/gw|0; b.n++; b.x0=Math.min(b.x0,x);b.x1=Math.max(b.x1,x);b.y0=Math.min(b.y0,y);b.y1=Math.max(b.y1,y);
      for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const X=x+dx,Y=y+dy,k=Y*gw+X; if(X>=0&&Y>=0&&X<gw&&Y<gh&&cell[k]&&!lab[k]){lab[k]=b.id;st.push(k);}}}
    B.push(b);
  }
  if(!B.length) return null;
  const wt=b=>{let s=b.n; if(near){const cx=(b.x0+b.x1)/2*C,cy=(b.y0+b.y1)/2*C; s*=Math.exp(-Math.hypot(cx-near.x,cy-near.y)/(w*.5));} return s;};
  B.sort((a,b)=>wt(b)-wt(a));
  const G={...B[0]},ids=new Set([G.id]);  // 黑馬那圈會把杯身切成上下幾塊，往上下併回來
  for(let again=true;again;){again=false;
    for(const b of B) if(!ids.has(b.id)&&b.n>=2){
      const ov=Math.min(G.x1,b.x1)-Math.max(G.x0,b.x0)+1, gap=Math.max(b.y0-G.y1,G.y0-b.y1), W=G.x1-G.x0+1;
      if(ov>=(b.x1-b.x0+1)*.7&&gap<W*.45&&b.x1-b.x0<W*1.15){ids.add(b.id);G.n+=b.n;G.x0=Math.min(G.x0,b.x0);G.x1=Math.max(G.x1,b.x1);G.y0=Math.min(G.y0,b.y0);G.y1=Math.max(G.y1,b.y1);again=true;}
    }}
  if(G.n<45) return null;
  const L=[],R=[];
  for(let y=G.y0*C;y<(G.y1+1)*C;y++){let l=-1,r=-1; const gy=(y/C|0)*gw;
    for(let x=G.x0*C;x<(G.x1+1)*C-1;x++) if(mask[y*w+x]&&mask[y*w+x+1]&&(ids.has(lab[gy+(x/C|0)])||!cell[gy+(x/C|0)])){ if(l<0) l=x; r=x+1; }
    if(l>=0&&r-l>6){L.push([l,y]);R.push([r+1,y]);}}
  if(L.length<24) return null;
  const l=fitEdge(L,-1), r=fitEdge(R,1); if(!l||!r) return null;
  const XL=y=>l.a*y+l.c, XR=y=>r.a*y+r.c;
  const full=i=>{const y=L[i][1],W=XR(y)-XL(y);return W>8&&Math.min(R[i][0],XR(y))-Math.max(L[i][0],XL(y))>W*.72;};
  let i0=0,i1=L.length-1; while(i0<i1&&!full(i0)) i0++; while(i1>i0&&!full(i1)) i1--;
  const y0=L[i0][1], y1=L[i1][1]+1, w0=XR(y0)-XL(y0), w1=XR(y1)-XL(y1), H=y1-y0;
  if(H<24||w0<16||w1<8) return null;
  const c={x0:(XL(y0)+XR(y0))/2,y0,w0,x1:(XL(y1)+XR(y1))/2,y1,w1};
  // 形狀分數：上寬下窄、比例像 700ml 紙杯
  const ax=c.x1-c.x0, len=Math.hypot(ax,H), taper=w1/w0, asp=len/w0, soft=(v,a,b,m)=>v<a?Math.max(0,1-(a-v)/m):v>b?Math.max(0,1-(v-b)/m):1;
  c.taper=taper; c.asp=asp; c.edge=(l.q+r.q)/2;
  c.shape=soft(taper,.42,.95,.1)*soft(asp,1.15,2.2,.35)*soft(c.edge,.3,1,.35);
  c.cut=y1>h-4||y0<3;
  // 攤平圓柱取圖案（紅色通道越暗越接近 1），曝光不同也比得起來
  const reds=[]; for(let y=y0|0;y<y1;y+=3)for(let x=XL(y)|0;x<XR(y);x+=3){const i=y*w+x; if(x>=0&&x<w&&mask[i]) reds.push(D[i*4]);}
  reds.sort((a,b)=>a-b); const med=reds[reds.length*.55|0]||150;
  const T=new Float32Array(TW*TH);
  for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){
    const th=((i+.5)/TW-.5)*2.25, v=.03+.94*(j+.5)/TH, W=w0+(w1-w0)*v, k=(Math.cos(th)-.75)*W*.1;
    const X=c.x0+ax*v+Math.sin(th)*W/2+ax/H*k, Y=y0+H*v+k; let s=0,n=0;
    for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const x=Math.round(X+dx*.8),y=Math.round(Y+dy*.8); if(x>=0&&y>=0&&x<w&&y<h){s+=Math.max(0,Math.min(1,1-D[(y*w+x)*4]/med));n++;}}
    T[j*TW+i]=n?s/n:0;}
  c.tex=T; return c;
}
function matchTex(T,refs,step=1){                // 左右可滑動（杯子可以轉），上下容許一點誤差
  let best=-1,who=-1;
  refs.forEach((R,ri)=>{for(let sx=-14;sx<=14;sx+=step)for(let sy=-2;sy<=2;sy++){
    let n=0,a=0,b=0,aa=0,bb=0,ab=0;
    for(let j=Math.max(0,-sy);j<Math.min(TH,TH-sy);j++)for(let i=Math.max(0,-sx);i<Math.min(TW,TW-sx);i++){
      const p=T[j*TW+i],q=R[(j+sy)*TW+i+sx];n++;a+=p;b+=q;aa+=p*p;bb+=q*q;ab+=p*q;}
    const d=Math.sqrt((aa-a*a/n)*(bb-b*b/n)); if(d>1e-6){const s=(ab-a*b/n)/d; if(s>best){best=s;who=ri;}}
  }});
  let ring=0;                             // 馬群繞滿一圈：中下段每一直欄都該有黑色，單一圖案的杯子過不了
  for(let i=0;i<TW;i++){let m=0;for(let j=14;j<25;j++) if(T[j*TW+i]>.5) m++; if(m>2) ring++;}
  return {score:best*Math.min(1,ring/TW/.72),who};
}

