/* ---------- 音效（全部即時合成） ---------- */
const snd={on:true,ac:null,
  init(){ try{ this.ac=this.ac||new (window.AudioContext||window.webkitAudioContext)(); this.ac.resume(); }catch(e){} },
  tone(f,t,d,v,type='sine',f2){ const A=this.ac; if(!A||!this.on) return; const o=A.createOscillator(),g=A.createGain(),s=A.currentTime+t; o.type=type;o.frequency.setValueAtTime(f,s); if(f2) o.frequency.exponentialRampToValueAtTime(f2,s+d); g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.004);g.gain.exponentialRampToValueAtTime(.0001,s+d); o.connect(g).connect(A.destination);o.start(s);o.stop(s+d+.02); },
  rattle(k){ const A=this.ac; if(!A||!this.on) return; if(!this.buf){this.buf=A.createBuffer(1,A.sampleRate*.08,A.sampleRate);const d=this.buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3;}
    for(let j=0;j<3;j++){const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=this.buf;s.playbackRate.value=.8+Math.random()*.7;f.type='bandpass';f.frequency.value=900+Math.random()*2200;f.Q.value=2.5;g.gain.value=.34*k;s.connect(f).connect(g).connect(A.destination);s.start(A.currentTime+j*.018*Math.random());} this.tone(210+Math.random()*50,0,.05,.12*k,'triangle'); },
  bell(){ for(let i=0;i<11;i++){const t=i*.105,v=.13*(i%2?.75:1)*(1-i/15); [2093,2637,4186,5588].forEach((f,j)=>this.tone(f*(i%2?1:1.03),t,.55-.08*j,v/(j+1)));} [523,587,784,880,1047].forEach((f,i)=>this.tone(f,.15+i*.1,i==4?.9:.2,.12,'triangle')); }
};

