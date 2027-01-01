// Music and sound, all made in code. One heroic theme, re-voiced for each realm.
const SND=(()=>{let A,out,mus,nb,on=true,timer,next=0,step=0,realm=0,mode='menu',boss=0;
const MODES={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],phr:[0,1,4,5,7,8,10],lyd:[0,2,4,6,7,9,11]};
const SET=[{k:60,m:'maj',b:136,w:'square'},{k:57,m:'dor',b:126,w:'triangle'},{k:55,m:'phr',b:144,w:'sawtooth'},{k:62,m:'lyd',b:128,w:'triangle'},{k:57,m:'min',b:150,w:'square'},{k:65,m:'lyd',b:140,w:'square'}];
const _=null,LEAD=[[0,_,_,2,4,_,_,2],[5,_,4,_,2,_,1,_],[3,_,_,4,5,_,_,7],[4,_,_,_,_,_,2,3],[4,_,_,5,7,_,_,8],[9,_,8,_,7,_,5,_],[6,_,5,_,4,_,3,_],[4,_,_,_,1,2,3,4],
 [7,_,7,_,9,_,7,_],[5,_,_,_,4,5,_,_],[3,_,3,_,5,_,3,_],[4,_,_,_,2,_,_,_],[7,_,9,_,11,_,9,_],[8,_,7,_,5,_,_,_],[3,_,4,_,5,_,6,_],[7,_,_,_,_,_,_,_]],
 CH=[0,5,3,4,0,5,1,4,0,5,3,0,0,5,3,4];
const nt=(d,s=SET[realm])=>s.k+MODES[s.m][((d%7)+7)%7]+12*Math.floor(d/7),hz=m=>440*2**((m-69)/12);
function tone(f,t,d,v,w='square',to,dst=out){const o=A.createOscillator(),g=A.createGain();o.type=w;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(dst);o.start(t);o.stop(t+d+.03)}
function hiss(t,d,v,f,to,q=.8,type='bandpass',dst=out){const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(g).connect(dst);s.start(t,Math.random());s.stop(t+d+.02)}
function tick(){if(!A||A.state!='running')return;const S=SET[realm],e=60/(S.b+(boss?16:0))/2;if(next<A.currentTime)next=A.currentTime+.05;while(next<A.currentTime+.2){const bar=(step>>3)%16,i=step&7,c=CH[bar],t=next;
  const L=LEAD[bar][i];if(L!=_&&mode!='calm'){tone(hz(nt(L)+(boss?-12:0)),t,e*2.1,S.w=='sawtooth'?.05:S.w=='triangle'?.13:.055,S.w,0,mus);tone(hz(nt(L)+12),t,e*1.2,.025,'triangle',0,mus)}
  tone(hz(nt(c)-24+(i%4==3?12:0)),t,e*.9,i%4==1?.05:.14,'triangle',0,mus);
  tone(hz(nt(c+[0,2,4,7,4,2,4,2][i])),t,e*.8,.02,'square',0,mus);
  if(mode!='calm'){if(i%4==0)tone(130,t,.13,.2,'sine',42,mus);if(i%4==2)hiss(t,.11,.09,1900,900,.6,'bandpass',mus);hiss(t,.035,i%2?.018:.035,8500,0,.7,'highpass',mus);if(boss&&i%2)tone(90,t,.1,.14,'sine',40,mus)}
  step++;next+=e}}
const F={
 flap(){const t=A.currentTime;hiss(t,.16,.22,420,1300,.9)},
 gem(n=0){const t=A.currentTime,b=hz(nt(7+n%8));tone(b,t,.09,.07);tone(b*1.5,t+.05,.14,.06)},
 ring(n=1){const t=A.currentTime;[0,2,4,7].forEach((d,i)=>tone(hz(nt(d+7+n)),t+i*.045,.26,.07,'triangle'))},
 pass(){const t=A.currentTime;tone(880,t,.05,.035,'triangle');tone(1320,t+.045,.07,.03,'triangle')},
 close(){const t=A.currentTime;hiss(t,.22,.14,2600,700,2);tone(1180,t,.1,.05,'square',1700)},
 hit(){const t=A.currentTime;tone(260,t,.3,.2,'sawtooth',60);hiss(t,.25,.35,700,120,.5,'lowpass')},
 smash(){const t=A.currentTime;hiss(t,.42,.5,1500,90,.5,'lowpass');tone(120,t,.28,.28,'sine',34);for(let i=0;i<4;i++)tone(500+Math.random()*900,t+.05+i*.05,.05,.03)},
 ready(){const t=A.currentTime;[0,4,7,11,14].forEach((d,i)=>tone(hz(nt(d)),t+i*.06,.22,.07,'sawtooth'))},
 dash(){const t=A.currentTime;tone(70,t,.9,.3,'sawtooth',190);tone(104,t,.9,.2,'sawtooth',60);hiss(t,2.2,.4,500,2600,.7);tone(45,t,1.2,.3,'sine',80)},
 zap(){const t=A.currentTime;hiss(t,.3,.4,5000,300,.5);tone(1700,t,.2,.08,'sawtooth',90)},
 shot(){const t=A.currentTime;tone(420,t,.26,.12,'sawtooth',110);hiss(t,.3,.16,900,300)},
 roar(){const t=A.currentTime;tone(150,t,1.1,.28,'sawtooth',52);tone(163,t,1.1,.22,'square',46);hiss(t,1.1,.35,700,180,.8)},
 heart(){const t=A.currentTime;[0,4,7].forEach((d,i)=>tone(hz(nt(d)),t+i*.09,.3,.1,'triangle'))},
 portal(){const t=A.currentTime;tone(200,t,.9,.12,'triangle',1600);hiss(t,.9,.2,300,5000,1.2);[0,2,4,7,9,11].forEach((d,i)=>tone(hz(nt(d)),t+.25+i*.07,.5,.06,'triangle'))},
 star(i=0){const t=A.currentTime;tone(hz(nt(i*2+4)),t,.4,.12);tone(hz(nt(i*2+4)+12),t+.03,.5,.08,'triangle');hiss(t,.2,.06,6000)},
 over(){const t=A.currentTime;[7,5,3,0].forEach((d,i)=>tone(hz(nt(d)-12),t+i*.17,.34,.12,'triangle'))},
 tap(){tone(620,A.currentTime,.06,.06,'triangle',880)},
 win(){const t=A.currentTime;[0,0,0,2,4,2,4,7].forEach((d,i)=>tone(hz(nt(d)),t+i*.09,.26,.09))}};
return{get on(){return on},
 wake(){if(!A){A=new(window.AudioContext||window.webkitAudioContext)();const c=A.createDynamicsCompressor();out=A.createGain();out.gain.value=on?.8:0;mus=A.createGain();mus.gain.value=.62;mus.connect(out);out.connect(c).connect(A.destination);nb=A.createBuffer(1,A.sampleRate,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;timer=setInterval(tick,60)}if(A.state!='running')A.resume()},
 mute(v){on=!v;if(out)out.gain.value=on?.8:0},sleep(){A&&A.suspend()},
 realm(r){realm=r%6},mode(m,b=0){if(m!=mode)step=0;mode=m;boss=b},
 duck(v){if(mus)mus.gain.setTargetAtTime(v?.22:.62,A.currentTime,.05)},
 play(n,x){if(A&&on&&A.state=='running')F[n](x)}}})();
