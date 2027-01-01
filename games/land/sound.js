'use strict';
// Small sounds made by the browser.
const SND={ctx:null,on:1};
function audio(){try{SND.ctx=SND.ctx||new(window.AudioContext||window.webkitAudioContext)();SND.ctx.resume();if(!SND.nz){const b=SND.nz=SND.ctx.createBuffer(1,SND.ctx.sampleRate*.5,SND.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}}catch{}}
function tone(f,t=0,d=.12,v=.14,ty='triangle',f2){const A=SND.ctx;if(!A||!SND.on||A.state!='running')return;const o=A.createOscillator(),g=A.createGain(),s=A.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g);g.connect(A.destination);o.start(s);o.stop(s+d)}
function nois(t=0,d=.06,v=.16,f=2400,q=1){const A=SND.ctx;if(!A||!SND.on||A.state!='running')return;const o=A.createBufferSource(),g=A.createGain(),b=A.createBiquadFilter(),s=A.currentTime+t;o.buffer=SND.nz;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(b);b.connect(g);g.connect(A.destination);o.start(s,Math.random()*.3,d+.02)}
const SCALE=[0,2,4,7,9],pitchOf=n=>262*2**((SCALE[n%5]+12*(n/5|0))/12);
let lastSnap=0;const sfx={
 snap(y=0){const n=performance.now();if(n-lastSnap<34)return;lastSnap=n;nois(0,.03,.26,3600,2);nois(.022,.04,.18,1700,2);tone(pitchOf(Math.max(0,y-3)%15),.01,.2,.08)},
 smash(){nois(0,.16,.34,900,.7);nois(.03,.1,.2,2600);tone(170,0,.14,.16,'square',60)},door(){tone(240,0,.1,.09,'square',330);nois(.1,.05,.2,700)},pick(){tone(620,0,.06,.07)},
 win(){[0,2,4,5,7,9].forEach((n,i)=>tone(pitchOf(n+5),i*.08,.34,.1))},hop(){tone(420,0,.14,.1,'sine',860)},pet(t){t==0?tone(310,0,.3,.07,'sawtooth',270):t==1?(tone(330,0,.09,.12,'square',190),tone(330,.14,.09,.12,'square',190)):t==2?tone(150,0,.18,.1,'sawtooth',210):t==3?(tone(1500,0,.07,.07,'sine',1900),tone(1500,.1,.07,.07,'sine',1900)):tone(500,0,.3,.07,'sawtooth',900)},shutter(){nois(0,.03,.3,4200);nois(.08,.05,.3,2200)}};
