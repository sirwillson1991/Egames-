// All sound is made live: toy-brick clicks, booms and one looping tune per world.
const SND=(()=>{let ac,out,mus,nb,on=true,timer,song=-1,step=0,next=0,inten=0;
const hz=m=>440*2**((m-69)/12);
function boot(){if(ac){if(ac.state=='suspended')ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)}catch{return}
  out=ac.createDynamicsCompressor();out.threshold.value=-16;out.connect(ac.destination);mus=ac.createGain();mus.gain.value=.34;mus.connect(out);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;if(ac.state=='suspended')ac.resume()}
function tone(f,d,type='square',v=.12,to=0,at=0,dst){if(!ac||!on)return;const t=(at||ac.currentTime),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dst||out);o.start(t);o.stop(t+d+.03)}
function noise(d,v=.2,f=1200,q=.8,to=0,at=0,dst,type='lowpass'){if(!ac||!on)return;const t=(at||ac.currentTime),s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(dst||out);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
const PENTA=[0,2,4,7,9,12,14,16,19,21,24,26,28,31,33,36];
const last={};const thr=(k,ms)=>{const n=performance.now();if(n-(last[k]||0)<ms)return true;last[k]=n};
const fx={
 click(c=0){if(thr('c',22))return;const n=60+PENTA[Math.min(15,c>>1)];tone(hz(n),.09,'triangle',.22);noise(.035,.2,3800,2,0,0,0,'bandpass')},
 snap(i=0){if(thr('s',26))return;tone(hz(72+PENTA[i%8]),.05,'square',.04);noise(.03,.16,5200,3,0,0,0,'bandpass')},
 clank(){tone(820,.13,'square',.06,600);tone(1230,.18,'triangle',.1,1100)},
 bolt(){tone(520,.3,'square',.08,1500);tone(1040,.4,'triangle',.14,2000);noise(.25,.25,2400,1,300)},
 bounce(h){tone(h?660:400,.1,'triangle',.25,h?990:560);if(h)tone(1320,.14,'sine',.12)},
 wall(){if(thr('w',40))return;tone(240,.05,'triangle',.1)},
 boom(){noise(.6,.55,900,.7,60);tone(120,.5,'sine',.5,32)},
 rumble(){noise(1.2,.5,320,.6,60);tone(70,1,'sine',.35,30)},
 land(){if(thr('l',45))return;noise(.12,.26,700+Math.random()*900,1.2,200);tone(150+Math.random()*90,.08,'triangle',.14,70)},
 coin(){if(thr('co',35))return;tone(988,.07,'square',.05);tone(1319,.16,'square',.05,0,ac&&ac.currentTime+.06)},
 loot(){[0,4,7,12].forEach((n,i)=>tone(hz(67+n),.12,'square',.07,0,ac&&ac.currentTime+i*.055))},
 smash(){noise(.9,.5,300,.8,5000);tone(110,.9,'sawtooth',.16,880);tone(220,.9,'square',.08,1760)},
 lose(){[0,-2,-5,-9].forEach((n,i)=>tone(hz(64+n),.2,'square',.08,0,ac&&ac.currentTime+i*.11));noise(.4,.3,600,.7,80)},
 hurt(){tone(300,.3,'sawtooth',.14,70);noise(.2,.3,900,.7,150)},
 warn(){tone(520,.16,'square',.07);tone(520,.16,'square',.07,0,ac&&ac.currentTime+.24)},
 roar(){tone(95,.8,'sawtooth',.25,48);tone(143,.8,'sawtooth',.12,60);noise(.8,.28,500,1,140)},
 shoot(){tone(900,.09,'square',.035,300)},beam(){noise(.7,.35,1800,.8,500);tone(180,.7,'sawtooth',.14,120)},
 win(){[0,4,7,12,7,12,16].forEach((n,i)=>{tone(hz(60+n),.24,'square',.07,0,ac&&ac.currentTime+i*.085);tone(hz(48+n),.24,'triangle',.14,0,ac&&ac.currentTime+i*.085)})},
 star(i){tone(hz(72+PENTA[i*2]),.5,'triangle',.24);tone(hz(84+PENTA[i*2]),.4,'square',.05);noise(.2,.2,6000,1,0,0,0,'highpass')},
 tap(){tone(620,.06,'square',.05,820)}};
// key, tempo, chords (semitones from key), scale flavour, lead shape
const SONGS=[
 {k:48,b:132,c:[0,7,9,5,0,7,5,7],m:0,w:'square',l:[4,-1,2,4,-1,7,-1,4,2,-1,0,2,-1,4,2,-1]},
 {k:45,b:140,c:[0,0,8,10,0,0,5,7],m:1,w:'sawtooth',l:[0,-1,0,3,-1,0,7,-1,0,-1,6,5,-1,3,0,-1]},
 {k:50,b:112,c:[0,9,5,7,0,9,2,7],m:0,w:'triangle',l:[7,-1,-1,4,-1,-1,2,-1,4,-1,-1,7,-1,-1,9,-1]},
 {k:52,b:120,c:[0,8,3,10,0,8,5,7],m:1,w:'triangle',l:[7,-1,5,-1,3,-1,7,-1,12,-1,10,-1,7,-1,5,-1]},
 {k:43,b:136,c:[0,3,10,5,0,3,8,10],m:1,w:'square',l:[0,7,-1,12,-1,7,10,-1,0,7,-1,12,-1,15,12,-1]},
 {k:41,b:144,c:[0,8,5,7,0,8,1,7],m:1,w:'sawtooth',l:[12,-1,11,12,-1,7,-1,3,8,-1,7,8,-1,7,5,-1]}];
function sched(){if(!ac||!on||song<0||ac.state!='running')return;const S=SONGS[song];if(next<ac.currentTime-.2)next=ac.currentTime+.05;while(next<ac.currentTime+.18){const bar=(step>>4)%8,i=step%16,r=S.c[bar],maj=S.m?[0,3,7,12]:(r==9||r==2||r==4)?[0,3,7,12]:[0,4,7,12],d=60/S.b/4,t=next;
  if(i%4==0||i==10||(inten>1&&i%2==0))tone(hz(S.k+r-12),d*1.7,'triangle',.42,0,t,mus);
  tone(hz(S.k+12+r+maj[[0,2,1,3,2,1,3,2][i%8]]),d*.9,'square',.06+inten*.012,0,t,mus);
  const q=(step>>7)%2,ln=S.l[(i+bar*5*q)%16];if(ln>=0&&(bar%4!=3||i<10)){const tn=S.k+24+(ln+r>12?ln+r-12:ln+r);tone(hz(tn),d*1.9,S.w,S.w=='sawtooth'?.09:.13,0,t,mus)}
  if(i%8==0||(inten>1&&i==6))tone(130,.14,'sine',.7,42,t,mus);if(i%8==4)noise(.11,.34,2400,.7,900,t,mus,'bandpass');if(i%2==0||inten>1)noise(.03,i%4==2?.16:.08,8000,1,0,t,mus,'highpass');
  step++;next+=d}}
return{boot,fx,play(i,hot=1){if(i!=song){song=i;step=0}inten=hot;if(!timer)timer=setInterval(sched,50)},stop(){song=-1},
 set(v){on=v;if(!v&&ac)ac.suspend();else if(ac)ac.resume()},get on(){return on},hold(){ac&&ac.suspend()},go(){ac&&on&&ac.resume()}}})();
const sfx=new Proxy({},{get:(_,k)=>(...a)=>{try{SND.fx[k](...a)}catch{}}});
