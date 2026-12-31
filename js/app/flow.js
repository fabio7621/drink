/* ---------- 流程 ---------- */
function open(kind){ src=kind; mode='scan'; root.visible=false; pose=aim=cand=mk=null; heat=0;scanT=0;frame=0; show('home',false);show('msg',false);show('win',false);show('bar',true);show('cam',kind==='live');show('pic',kind==='photo');show('demo',kind==='demo');show('mark',kind==='live');show('tag',true);$('tagtx').textContent=kind==='live'?'鏡頭使用中':kind==='demo'?'示範':'辨識中'; layout(); }
function stop(){ stream?.getTracks().forEach(t=>t.stop()); stream=null; $('cam').srcObject=null; }
function home(){ stop(); src=null; mode='home'; won=false; if(signTx!=='大抽選'){signTx='大抽選';sign.tex.paint();} hint(null); ['cam','pic','demo','mark','win','bar','msg'].forEach(i=>show(i,false)); show('home',true); }
function say(h,p){ $('mh').textContent=h; $('mp').textContent=p; show('msg',true); $('mclose').focus(); }
async function live(){
  snd.init(); try{sessionStorage.setItem('want',Date.now());}catch(e){}
  try{ if(!navigator.mediaDevices?.getUserMedia) throw 0;
    stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
    const v=$('cam'); v.srcObject=stream; open('live'); await v.play(); try{sessionStorage.removeItem('want');}catch(e){}
  }catch(e){ if(src==='live') home(); stop(); say('這裡開不了鏡頭','改用拍照，一樣會跳出抽獎機。想用即時鏡頭，請用 Safari 或 Chrome 開啟這個網址，並允許使用鏡頭。'); }
}
function photo(f){
  if(!f) return; snd.init(); const p=$('pic'),u=URL.createObjectURL(f); p.cup=null;
  p.onload=()=>{ open('photo'); const {cup,k}=look(p,p.naturalWidth,p.naturalHeight), m=cup?matchTex(cup.tex,REFS,1).score:0;
    if(cup&&cup.shape>.1&&m>.5){ p.cup=cup;p.k=k; layout(); pose={...aim}; setTimeout(()=>{if(src==='photo')draw();},450); }
    else { home(); say('沒找到這杯飲料','讓整個橘紅色杯身入鏡，黑馬圖案朝前，再拍一張試試。'); } };
  p.onerror=()=>{home();say('這張照片打不開','換一張 JPG 或 PNG 照片再試一次。');}; p.src=u;
}
$('go').onclick=live; $('back').onclick=home; $('mclose').onclick=()=>show('msg',false);
$('again').onclick=()=>{snd.init();if(src==='live'&&performance.now()/1000-seen>3){pose=null;mode='scan';root.visible=false;cand=aim=mk=null;heat=0;scanT=0;show('win',false);show('mark',true);$('tagtx').textContent='鏡頭使用中';}else draw();};
$('show').onclick=()=>{snd.init();open('demo');setTimeout(()=>{if(src==='demo')draw();},600);};
$('shot').htmlFor='file'; [$('shot'),$('mshot')].forEach(l=>l.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('file').click();}});
$('file').onchange=e=>{const f=e.target.files[0]; show('msg',false); photo(f); e.target.value='';};
$('snd').onclick=()=>{snd.on=!snd.on;$('snd').setAttribute('aria-pressed',snd.on);$('sw').setAttribute('d',snd.on?'M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11':'M17 9l5 6M22 9l-5 6');};
addEventListener('resize',resize); addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&src==='live')$('cam').play().catch(()=>{});});
try{ if(Date.now()-(+sessionStorage.getItem('want')||0)<25000){$('gotx').textContent='鏡頭好了，開始掃描';sessionStorage.removeItem('want');} }catch(e){}
document.fonts?.load('80px "Dela Gothic One"','大抽選中獎！福獎ガラ茶').then(()=>texs.forEach(t=>t.paint())).catch(()=>{});
resize(); requestAnimationFrame(tick);
