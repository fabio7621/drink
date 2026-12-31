/* 掃描框：沒看到杯子時是導引框，看到後貼到杯身上 */
let mk=null;
function mark(c,done){
  const g=Math.min(W*.46,H*.25,300), y=H*.5, b=c||{x0:W/2,y0:y,w0:g,x1:W/2,y1:y+g*1.45,w1:g*.72}; mk=mk?Object.fromEntries(Object.keys(b).map(k=>[k,mix(mk[k],b[k],.3)])):b;
  const {x0,y0,w0,x1,y1,w1}=mk,p=[[x0-w0/2,y0],[x0+w0/2,y0],[x1+w1/2,y1],[x1-w1/2,y1]],q=.24; let d='';
  p.forEach((a,i)=>{const n=p[(i+1)%4],o=p[(i+3)%4],f=(e)=>[mix(a[0],e[0],q),mix(a[1],e[1],q*(e[1]!==a[1]?.7:1))].map(v=>v.toFixed(1)); d+=`M${f(o)}L${a.map(v=>v.toFixed(1))}L${f(n)}`;});
  $('m1').setAttribute('d',d); $('m2').setAttribute('d',d); $('m2').setAttribute('stroke',heat>.1||done?'#ffb714':'#fff');
}

