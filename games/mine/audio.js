// Sound effects and original music, all made live with the Web Audio API.
const Snd=(()=>{let ac,master,mus,rail,railG,noise,on=true,timer,step=0,nextT=0,world='mine',danger=0,tempo=1,playing=0;
 const MODE={min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],phr:[0,1,4,5,7,8,10],maj:[0,2,4,5,7,9,11],mix:[0,2,4,5,7,9,10]};
 // two 4-bar phrases each, eighth notes, digits are scale steps (a-e = 10-14), '.' rests, '-' holds
 const SONG={
  mine:{bpm:152,root:45,mode:'dor',ch:[0,0,3,4,0,5,3,4],a:'0.42.457 7.6.4-2. 3.5.7553 4-.4.5.4',b:'7-.57.9. 9-7.5-4. 5.7.5.3. 4.2.1-..',wave:'square'},
  crystal:{bpm:144,root:50,mode:'maj',ch:[0,4,5,3,0,2,3,4],a:'4.7.9.b. a.8.6.8. 9.7.5.7. 5-3-4-5.',b:'b-9.7-.4 6-8.9-.. 7.5.3.5. 6-.64-..',wave:'triangle',bell:1},
  lava:{bpm:164,root:40,mode:'phr',ch:[0,0,1,0,3,3,1,0],a:'0.0.10.3 4-3.1.0. 1.1.31.4 3-1.0-..',b:'7.7.87.5 4-5.4.3. 5.4.3.1. 0-.0.1.0',wave:'sawtooth'},
  lake:{bpm:138,root:43,mode:'min',ch:[0,5,3,4,0,5,6,4],a:'2-4-7-.4 5-4-2-.. 3-5-7-.9 8-6-4-..',b:'9-..7.5. 7-..5.4. 6-..4.6. 4-3-1-..',wave:'triangle',bell:1},
  hall:{bpm:148,root:38,mode:'min',ch:[0,3,5,4,0,6,5,4],a:'0-.04-.4 7-6-5-3. 5-.57-.9 8-7-4-..',b:'7-.79-.b b-a-8-6. 9-.97-.5 6-4-1-..',wave:'square',choir:1},
  peak:{bpm:168,root:47,mode:'mix',ch:[0,6,3,0,0,6,3,4],a:'4.7.4.9. 8.6.5.6. 7.5.3.7. 9-7-4-..',b:'b.b.9.7. a-8-6-.. 9.7.5.9. 8-6.4.6.',wave:'square'}};
 for(const k in SONG){SONG[k].n=(SONG[k].a+SONG[k].b).replace(/ /g,'')}
 const hz=m=>440*2**((m-69)/12);
 function init(){if(ac){if(ac.state=='suspended')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A;master=ac.createGain();master.gain.value=on?.7:0;const cp=ac.createDynamicsCompressor();master.connect(cp);cp.connect(ac.destination);mus=ac.createGain();mus.gain.value=.34;mus.connect(master);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const n=ac.createBufferSource();n.buffer=noise;n.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.8;rail=f;railG=ac.createGain();railG.gain.value=0;n.connect(f);f.connect(railG);railG.connect(master);n.start();timer=setInterval(sched,60)}
 const tone=(f0,f1,d,v=.2,type='square',t=0,out=master)=>{if(!ac)return;const s=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,s);if(f1!=f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(out);o.start(s);o.stop(s+d+.02)};
 const hiss=(f0,f1,d,v=.3,t=0,type='lowpass',out=master)=>{if(!ac)return;const s=ac.currentTime+t,n=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();n.buffer=noise;f.type=type;f.frequency.setValueAtTime(f0,s);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);n.connect(f);f.connect(g);g.connect(out);n.start(s,Math.random()*.5);n.stop(s+d+.02)};
 function sched(){if(!playing||!ac)return;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;const S=SONG[world],sc=MODE[S.mode],nt=d=>S.root+12*Math.floor(d/7)+sc[((d%7)+7)%7];
  while(nextT<ac.currentTime+.16){const e=30/(S.bpm*tempo),t=nextT-ac.currentTime,i=step%64,bar=i>>3,b=i%8,c=S.ch[bar];
   tone(hz(nt(c)-12+(b%4==3?12:0)),hz(nt(c)-12+(b%4==3?12:0)),e*.9,.3,'triangle',t,mus);
   const ch=S.n[i];if(ch&&ch!='.'&&ch!='-'){let h=1;while(S.n[i+h]=='-')h++;const m=nt(parseInt(ch,15)||0)+24-(S.root>46?12:0);tone(hz(m),hz(m),e*h*(S.bell?1.7:1.05),S.wave=='triangle'?.24:S.wave=='square'?.1:.075,S.wave,t,mus);if(S.bell)tone(hz(m+12),hz(m+12),e*1.2,.06,'sine',t,mus)}
   if(step%128>=64||S.bell){const q=[0,2,4,2,7,4,2,4][b];tone(hz(nt(c+q)+12),hz(nt(c+q)+12),e*.5,.04,'square',t,mus)}
   if(S.choir&&b==0)for(const q of[0,2,4])tone(hz(nt(c+q)+12),hz(nt(c+q)+12),e*8,.07,'triangle',t,mus);
   if(b%4==0){tone(150,45,.13,.5,'sine',t,mus)}if(b%4==2)hiss(3000,900,.09,.22,t,'highpass',mus);hiss(8000,6000,.03,b%2?.1:.05,t,'highpass',mus);
   if(danger>.3){tone(b%2?62:78,40,.16,.5*danger,'triangle',t,mus)}
   step++;nextT+=e}}
 const roar=(v=1)=>{tone(120,48,.9,.3*v,'sawtooth');tone(95,40,1,.3*v,'square',.03);hiss(900,140,1,.5*v)};
 const F={jump(){tone(260,560,.13,.13)},land(v){tone(120,60,.1,.2,'triangle');hiss(2600,500,.1,Math.min(.35,.1+v/2600));tone(880,840,.05,.04)},duck(){hiss(1600,300,.14,.16)},
  gem(n=0){const f=hz(76+[0,2,4,7,9,12,14,16][Math.min(7,n%8)]);tone(f,f,.1,.09);tone(f*1.5,f*1.5,.16,.05,'triangle',.04)},
  brick(){[72,76,79,84,88].forEach((m,i)=>tone(hz(m),hz(m),.16,.12,'square',i*.06))},
  hit(){hiss(1800,120,.3,.5);tone(190,55,.28,.3,'sawtooth')},bonk(){tone(620,180,.14,.22);tone(300,900,.12,.12,'triangle',.07)},boom(){hiss(1400,50,.7,.8);tone(110,28,.6,.5,'sine')},
  roar,spring(){tone(180,1100,.35,.2,'triangle');tone(90,500,.3,.12)},boost(){hiss(500,5000,.4,.25);tone(200,800,.35,.1,'sawtooth')},lever(){tone(1046,1046,.5,.16,'triangle');tone(1568,1568,.6,.1,'triangle',.05)},
  bat(){for(let i=0;i<5;i++)hiss(1200,500,.07,.3,i*.11);tone(1400,2200,.1,.06,'square',.1)},pow(){[67,72,76,79].forEach((m,i)=>tone(hz(m),hz(m),.14,.12,'triangle',i*.05))},
  crash(){hiss(4000,150,.5,.55);for(let i=0;i<5;i++)tone(500+i*170,120,.12,.1,'square',i*.05)},thud(){tone(90,35,.2,.4,'sine');hiss(700,100,.18,.3)},world(){[60,64,67,72,76].forEach((m,i)=>tone(hz(m),hz(m),.5-i*.04,.12,'triangle',i*.08))},
  loop(){tone(200,900,.7,.12,'triangle')},shield(){tone(900,300,.25,.2,'triangle');hiss(5000,2000,.15,.2)},
  win(){[67,71,74,79,79,83].forEach((m,i)=>tone(hz(m),hz(m),.24,.13,'square',i*.11))},lose(){[62,58,55,50].forEach((m,i)=>tone(hz(m),hz(m),.3,.13,'triangle',i*.17))},tap(){tone(520,700,.06,.1)},star(i=0){tone(hz(79+i*2),hz(79+i*2),.2,.13,'triangle')}};
 return{init,play(k,a){if(ac&&on)F[k]?.(a)},music(w){if(w!=world){world=w;step=0}playing=1},stop(){playing=0;if(railG)railG.gain.setTargetAtTime(0,ac.currentTime,.05)},
  ride(onRail,v,dg){danger=dg;tempo=1+Math.max(0,v-300)/1400;if(!railG)return;railG.gain.setTargetAtTime(onRail?.05+.05*v/400:0,ac.currentTime,.03);rail.frequency.setTargetAtTime(240+v*.9,ac.currentTime,.1)},
  set on(v){on=v;if(master)master.gain.value=v?.7:0},get on(){return on}}})();
