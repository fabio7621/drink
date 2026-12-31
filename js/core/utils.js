const $=i=>document.getElementById(i), REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches;
const REFS=REFHEX.map(s=>Float32Array.from(s,c=>parseInt(c,16)/15));
const show=(id,on)=>$(id).toggleAttribute('hidden',!on);
const mix=(a,b,k)=>a+(b-a)*k, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const outBack=x=>1+2.7*(x-1)**3+1.7*(x-1)**2, outElastic=x=>x<=0?0:x>=1?1:2**(-9*x)*Math.sin((x*9-.75)*2.094)+1, inOut=x=>x*x*(3-2*x);

