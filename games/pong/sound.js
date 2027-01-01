// Sound: small synth for hits plus a music loop that gets busier as the rally grows.
let AC=null,out,muted=false,musicOn=false,song=0,heat=0,step16=0,nextT=0;
try{muted=localStorage.getItem('tp-mute')=='1'}catch{}
function wake(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C;out=AC.createGain();out.gain.value=muted?0:.5;const c=AC.createDynamicsCompressor();out.connect(c);c.connect(AC.destination);setInterval(tickMusic,50)}if(AC.state=='suspended')AC.resume()}
function setMute(m){muted=m;if(out)out.gain.value=m?0:.5;try{localStorage.setItem('tp-mute',m?'1':'0')}catch{}}
function tone(f,d,{type='square',v=.12,to=f,at=0}={}){if(!AC||muted)return;const t=at||AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to!=f)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
let nbuf;function noise(d,{v=.2,f=1200,q=.8,to=f,type='bandpass',at=0}={}){if(!AC||muted)return;if(!nbuf){nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=nbuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const t=at||AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nbuf;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(g);g.connect(out);s.start(t);s.stop(t+d+.02)}
const run=(a,gap,o)=>a.forEach((f,i)=>tone(f,o.d||.14,{...o,at:AC?AC.currentTime+i*gap:0}));
const SFX={
 hit(n){const f=300*2**(Math.min(n,24)/12);tone(f,.09,{v:.16});noise(.04,{v:.15,f:2600})},
 perfect(n){const f=450*2**(Math.min(n,24)/12);tone(f,.1,{v:.15});tone(f*1.5,.16,{v:.13,at:AC?AC.currentTime+.05:0})},
 wall(){tone(190,.05,{v:.08,type:'triangle'})},brick(){noise(.14,{v:.3,f:900,to:300});tone(240,.1,{to:120})},
 super(){noise(.5,{v:.4,f:300,to:3200});tone(110,.5,{type:'sawtooth',v:.2,to:880})},ready(){run([523,659,784,1047],.06,{v:.12})},
 goal(){noise(.5,{v:.4,f:500,to:120,type:'lowpass'});run([523,659,784,1047,1319],.07,{v:.15,d:.2})},
 lose(){noise(.4,{v:.35,f:400,to:90,type:'lowpass'});run([330,277,220,165],.1,{v:.13,d:.2,type:'triangle'})},
 pick(){run([660,880,1320],.05,{v:.13})},zap(){tone(900,.2,{type:'sawtooth',v:.12,to:200})},portal(){tone(300,.2,{type:'sine',v:.2,to:1200})},fire(){noise(.35,{v:.25,f:900,to:200})},
 count(){tone(440,.12,{v:.15})},go(){tone(880,.35,{v:.17})},bounce(){tone(150,.12,{type:'sine',v:.3,to:80})},save(){tone(700,.08);noise(.1,{v:.3,f:600})},
 giggle(){const b=880*(1+Math.random()*.2);run([1,1.25,1.12,1.5,1.33].map(x=>b*x),.055,{type:'sine',v:.13,d:.07})},
 win(){run([523,523,523,698,880,784,880,1047],.12,{v:.15,d:.24})},tap(){tone(620,.05,{v:.08})}};
const ROOT=[0,2,-3,-1,3,-2,0,5],BASS=[0,0,12,0,0,12,0,10,0,0,12,0,3,5,7,10],ARP=[0,7,12,15,12,7,15,19,12,7,0,7,12,15,19,24],PROG=[0,0,-4,-2];
function tickMusic(){if(!AC||!musicOn||muted||AC.state!='running'){nextT=0;return}if(!nextT||nextT<AC.currentTime-.3)nextT=AC.currentTime+.05;
  const bpm=124+Math.min(heat,30)*1.3+(song==6?8:0),d=60/bpm/4;
  while(nextT<AC.currentTime+.14){const s=step16%16,r=55*2**((ROOT[song]+PROG[(step16>>4)%4])/12),t=nextT;
    if(s%2==0)tone(r*2**(BASS[s]/12),d*1.5,{type:'sawtooth',v:.075,at:t});
    if(s%4==0)tone(130,.12,{type:'sine',v:.32,to:42,at:t});if(s%8==4)noise(.1,{v:.13,f:1700,at:t});
    if(heat>3&&s%2)noise(.03,{v:.06,f:7000,at:t});
    if(heat>7||s%4<2)tone(r*4*2**(ARP[s]/12),d*.9,{v:heat>12?.042:.026,at:t});
    nextT+=d;step16++}}
