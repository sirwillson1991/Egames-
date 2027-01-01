// Music and sounds for the opening battle, all made in code. 150 beats a minute, so one bar is 1.6 s and lines up with CUT in battle.js.
// BattleScore(0) plays from the tap, BattleScore('quick') is the short VS hit. Give it a context of your own to record it.
function BattleScore(kind,CUT,own){
let C=own;if(!C)try{C=new(window.AudioContext||webkitAudioContext)();C.resume().catch(()=>{})}catch{return null}
const B=.4,S=.1,bar=1.6,ev=[],add=(t,f)=>ev.push([t,f]),hz=n=>440*2**((n-69)/12);
const master=C.createGain(),comp=C.createDynamicsCompressor();master.gain.value=.62;comp.threshold.value=-14;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.18;const level=C.createGain();level.gain.value=.6;master.connect(comp).connect(level).connect(C.destination);
const rate=C.sampleRate,noiseB=C.createBuffer(1,rate*2,rate);{const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const hall=C.createConvolver(),wet=C.createGain();{const L=rate*2.2|0,b=C.createBuffer(2,L,rate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let i=0;i<L;i++){y+=(Math.random()*2-1-y)*.45;d[i]=y*Math.pow(1-i/L,3.2)}}hall.buffer=b;wet.gain.value=.5;hall.connect(wet).connect(master)}
const env=(v,t,a,d,send)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(master);if(send){const s=C.createGain();s.gain.value=send;g.connect(s).connect(hall)}return g};
const osc=(type,f,t,d,to,det=0)=>{const o=C.createOscillator();o.type=type;o.frequency.setValueAtTime(f[0]??f,t);if(f[1])o.frequency.exponentialRampToValueAtTime(f[1],t+(f[2]||d));o.detune.value=det;o.connect(to);o.start(t);o.stop(t+d+.05)};
const hiss=(t,d,type,f,q,to)=>{const s=C.createBufferSource(),b=C.createBiquadFilter();s.buffer=noiseB;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f[0]??f,t);if(f[1])b.frequency.exponentialRampToValueAtTime(f[1],t+d);s.connect(b).connect(to);s.start(t,Math.random());s.stop(t+d+.05)};
// ---------- the band
const drum=(t,v=1,f=90)=>{osc('sine',[f*1.9,f*.5,.13],t,.5,env(.95*v,t,.002,.42,.25));hiss(t,.06,'lowpass',1400,.5,env(.4*v,t,.001,.05,.2))};
const tom=(t,f,v=.6)=>osc('sine',[f*1.5,f,.1],t,.3,env(v,t,.002,.24,.3));
const snare=(t,v=.5)=>{hiss(t,.18,'highpass',1300,.4,env(.5*v,t,.001,.15,.25));osc('triangle',[260,150,.07],t,.1,env(.5*v,t,.001,.08))};
const hat=(t,v=.1)=>hiss(t,.05,'highpass',7500,.5,env(v,t,.001,.035));
const crash=(t,v=.4,d=1.6)=>hiss(t,d,'highpass',[3600,2200],.3,env(v,t,.002,d*.9,.4));
const bass=(t,n,d=.18,v=.42)=>{const g=env(v,t,.005,d),f=C.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(240,t+d);f.Q.value=3;f.connect(g);osc('sawtooth',hz(n),t,d,f);osc('square',hz(n-12),t,d,f,4)};
const chug=(t,n,d=.16,v=.2)=>{const g=env(v,t,.004,d,.08),f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=1700;f.connect(g);for(const[i,k]of[[0,-7],[7,5],[12,8]])osc('sawtooth',hz(n+i),t,d,f,k)};
const str=(t,n,v=.09,d=.12)=>{const g=env(v,t,.008,d,.35),f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=3200;f.connect(g);osc('sawtooth',hz(n),t,d,f,-6);osc('sawtooth',hz(n),t,d,f,7)};
const horn=(t,n,d,v=.2)=>{const g=C.createGain(),f=C.createBiquadFilter();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.04);g.gain.setValueAtTime(v,t+Math.max(.05,d-.08));g.gain.linearRampToValueAtTime(.0001,t+d+.12);f.type='lowpass';f.Q.value=1.2;f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(2600,t+.09);f.frequency.linearRampToValueAtTime(1500,t+d);f.connect(g).connect(master);const s=C.createGain();s.gain.value=.45;g.connect(s).connect(hall);for(const k of[-8,0,9])osc('sawtooth',hz(n),t,d+.15,f,k);osc('square',hz(n-12),t,d+.15,f,3)};
const choir=(t,ns,d,v=.1)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.25);g.gain.setValueAtTime(v,t+d-.1);g.gain.linearRampToValueAtTime(.0001,t+d+.35);g.connect(master);const s=C.createGain();s.gain.value=.9;g.connect(s).connect(hall);for(const F of[620,1180]){const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=F;f.Q.value=2.2;f.connect(g);for(const n of ns)for(const k of[-11,10])osc('sawtooth',hz(n),t,d+.4,f,k)}};
const sub=(t,f,d,v=.6)=>osc('sine',f,t,d,env(v,t,.01,d));
const rise=(t,d,v=.25)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d);g.gain.linearRampToValueAtTime(.0001,t+d+.03);g.connect(master);hiss(t,d,'bandpass',[300,6000],1.4,g);osc('sawtooth',[110,880],t,d,g)};
// ---------- sounds
const thunder=(t,v=1)=>{hiss(t,.35,'highpass',[2500,600],.4,env(.55*v,t,.002,.22,.5));hiss(t+.05,2.2,'lowpass',[420,70],.7,env(1.1*v,t+.05,.03,2,.5));sub(t,[90,32],1.2,.6*v)};
const ting=(t,f=2100)=>{for(const k of[1,1.5,2.76])osc('sine',f*k,t,.9,env(.12/k,t,.002,.8,.8))};
const whoosh=(t,d=.4,v=.3,up=1)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.55);g.gain.linearRampToValueAtTime(.0001,t+d);g.connect(master);hiss(t,d,'bandpass',up?[400,2600]:[2600,350],1.1,g)};
const boom=(t,v=1)=>{sub(t,[120,28,.5],1.5,.95*v);hiss(t,1.3,'lowpass',[2600,90],.6,env(.95*v,t,.002,1.1,.6))};
const pock=(t,i)=>{osc('triangle',[520+i*70,300+i*50,.05],t,.1,env(.5,t,.001,.09,.25));hiss(t,.05,'bandpass',2400,1,env(.35,t,.001,.04));if(i>3)osc('sawtooth',[900+i*110,200],t,.16,env(.07,t,.002,.15,.4))};
const crowd=(t,d,v=.16)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(.0001,t+d);g.connect(master);hiss(t,d,'bandpass',[700,1100],.7,g);hiss(t,d,'bandpass',[1500,1900],1.5,g)};
const roar=(t,f=110,d=1,v=.5)=>{const g=env(v,t,.06,d,.6),l=C.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(500,t);l.frequency.linearRampToValueAtTime(1900,t+d*.3);l.frequency.linearRampToValueAtTime(300,t+d);l.connect(g);for(const k of[1,1.02,1.51])osc('sawtooth',[f*k*1.5,f*k*.55],t,d,l);hiss(t,d,'bandpass',[900,350],.9,l)};
const voice=(t,f)=>osc('square',[f,f*.86],t,.07,env(.1,t,.004,.07,.1));
// ---------- the score
const D=38;// low D
const slam=t=>{add(t,t=>{boom(t,1.1);crash(t,.5,2.6);drum(t,1,80);chug(t,D,1.6,.26);chug(t,D+12,1.6,.2);horn(t,62,1.5,.17);horn(t,69,1.5,.13);horn(t,74,1.5,.13);choir(t,[62,65,69],2,.1)})};
if(kind=='quick'){add(.06,t=>whoosh(t,.3,.4));slam(.3)}else{
 const P=CUT.paddle,K=CUT.corner,M=CUT.mine,F=CUT.fall,R=CUT.ride,Z=CUT.pass,X=CUT.beam,V=CUT.vs;
 // storm
 add(0,t=>{thunder(t);drum(t,1,70)});add(0,t=>{sub(t,hz(26),6.2,.3);str(t,D,.12,5.8);str(t,D+7,.06,5.8)});add(.75,t=>thunder(t,.6));for(const t of[1.2,1.4])add(t,t=>drum(t,.5,70));
 add(1.6,t=>{drum(t,.9,70);choir(t,[50,57],1.3,.06)});add(2.15,t=>{ting(t);horn(t,62,.9,.14)});add(3.2,t=>{drum(t,.9,70);choir(t,[46,53],1.3,.06)});add(3.7,t=>{ting(t,1750);ting(t+.07,2350);horn(t,65,.9,.14)});
 add(4.8,t=>{drum(t,1,70);rise(t,1.55,.2);whoosh(t,.5,.35)});for(let i=0;i<12;i++)add(4.8+i*(i<8?.15:.1)+(i<8?0:.4),t=>{snare(t,.15+i*.05);str(t,[62,64,65,67,69,70,72,74,76,77,79,81][i],.1)});add(6.05,t=>thunder(t,.5));
 // one bar of full band: chord root, lead notes as [sixteenth, note, length]
 const band=(t,root,min,lead=[],o={})=>{const ar=[0,7,12,12+(min?3:4),19,12+(min?3:4),12,7];for(let i=0;i<16;i++){const q=t+i*S;if(!o.soft){if(i%2==0)add(q,x=>bass(x,root-12+(i==14?7:0)));if([0,3,6,8,11,14].includes(i))add(q,x=>chug(x,root));if([0,6,8,10].includes(i))add(q,x=>drum(x,i?.7:1));if(i%8==4)add(q,x=>snare(x,.75));add(q,x=>hat(x,i%4==2?.13:.06))}add(q,x=>str(x,root+24+ar[i%8],o.soft?.05:.07))}for(const[i,n,l]of lead)add(t+i*S,x=>horn(x,n,l*S,o.v||.17))};
 // Thunder Paddle
 add(P,t=>{crash(t);boom(t,.5)});band(P,D,1,[[0,62,3],[3,65,3],[6,69,2],[8,67,4],[12,65,2],[14,64,2]]);band(P+bar,D-4,0,[[0,65,3],[3,70,3],[6,74,2],[8,72,4],[12,70,4]]);band(P+bar*2,D-2,0,[[0,67,3],[3,72,3],[6,76,2],[8,79,6]]);
 [0,.8,1.6,2,2.4,2.8,3,3.2,3.4,3.6].forEach((h,i)=>add(P+h,t=>pock(t,i)));add(P+3.8,t=>{boom(t,.7);roar(t,150,.8,.25)});add(P+3.8,t=>rise(t,1,.3));
 // Top Corner. The music drops away for the slow dive
 add(K,t=>{crash(t,.35);crowd(t,2.6,.2)});band(K,D,1,[[0,69,2],[2,69,2],[4,74,4],[8,72,2],[10,69,2]]);add(K+1.2,t=>{boom(t,.8);pock(t,0);crash(t,.35)});band(K+bar,D+3,0,[[0,77,5],[5,76,2],[7,72,3]].slice(0,2),{soft:1});
 add(K+1.3,t=>whoosh(t,1.1,.25,0));add(K+2.5,t=>{sub(t,[140,38],.9,.5);choir(t,[57,62,69],2,.07)});for(const h of[2.75,3.55,4.25])add(K+h,t=>{sub(t,[70,42],.18,.85);sub(t+.17,[60,38],.16,.55)});add(K+3.6,t=>rise(t,1.2,.24));add(K+2.6,t=>crowd(t,2.2,.07));
 // Goblin Mine Run
 add(M,t=>{crash(t,.45);boom(t,.5)});band(M,D+5,1,[[0,67,2],[2,70,2],[4,74,4],[8,72,2],[10,70,2],[12,69,4]]);band(M+bar,D-4,0,[[0,70,2],[2,74,2],[4,77,4],[8,74,4],[12,72,4]]);for(let i=0;i<32;i++)add(M+i*S+.05,t=>hiss(t,.03,'bandpass',i%2?1900:1500,4,env(.2,t,.001,.03)));
 for(const h of[.8,1.6,2.4])add(M+h,t=>{hiss(t,.2,'bandpass',[3800,1800],3,env(.35,t,.001,.18,.3));ting(t,1300)});add(M+.6,t=>roar(t,70,1,.5));add(M+2.6,t=>roar(t,80,.8,.5));add(M+3.2,t=>{rise(t,1.55,.28);crash(t,.3)});add(M+3.35,t=>{boom(t,.5);whoosh(t,1,.4)});for(let i=0;i<14;i++)add(M+3.3+i*.1,t=>str(t,[69,71,73,74,76,77,79,81,83,85,86,88,89,91][i],.1,.14));
 // falling, then caught
 add(F,t=>{whoosh(t,1.4,.3);osc('triangle',[1500,420],t,1,env(.07,t,.1,.95,.5));choir(t,[57,64,69],1.2,.06)});add(F+.6,t=>whoosh(t,.7,.4));add(F+1.12,t=>{drum(t,1);roar(t,150,.6,.3)});add(F+1.22,t=>{drum(t,1);roar(t,120,.5,.3)});for(let i=0;i<4;i++)add(F+1.2+i*.1,t=>snare(t,.3+i*.15));
 // the ride: everything opens up
 add(R,t=>{crash(t,.6,2.6);boom(t,.7)});const big=(t,root,ns,lead)=>{band(t,root,0,lead,{v:.21});add(t,x=>choir(x,ns,1.45,.13))};
 big(R,D,[62,66,69,74],[[0,74,6],[6,69,2],[8,78,6],[14,76,2]]);big(R+bar,D-4,[58,62,65,74],[[0,77,4],[4,74,4],[8,70,4],[12,74,4]]);big(R+bar*2,D-2,[60,64,67,76],[[0,76,4],[4,79,4],[8,84,8]]);add(R+1.3,t=>roar(t,130,1,.55));add(R+2.3,t=>whoosh(t,1,.4));add(R+4,t=>whoosh(t,.8,.4));
 // flying past each other
 add(Z,t=>{whoosh(t,.75,.6,0);roar(t,150,.7,.4)});add(Z+.8,t=>{whoosh(t,.75,.6,0);roar(t,115,.7,.45)});for(let i=0;i<16;i++)add(Z+i*S,t=>{if(i%4==0)drum(t,1,75);tom(t,i%2?110:150,.35);str(t,58+[0,4,7,12][i%4],.08)});
 // fire against fire: the same note climbing and climbing
 for(let b=0;b<3;b++)for(let i=0;i<16;i++){const t=X+b*bar+i*S,k=b*16+i;if(k>45)continue;add(t,x=>{bass(x,33+(k/8|0),.1,.3+k*.003);str(x,57+(k/4|0)+[0,12,7,12][i%4],.07+k*.0015);if(k>15&&(k%2==0||k>31))snare(x,.12+k*.01);if(i%4==0)drum(x,1,70)})}
 add(X+.1,t=>rise(t,.5,.15));add(X+.55,t=>{boom(t,.8);crash(t,.4)});add(X+.55,t=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.2,t+.1);g.gain.linearRampToValueAtTime(.42,t+3.5);g.gain.linearRampToValueAtTime(.0001,t+4);g.connect(master);hiss(t,4,'bandpass',[500,1700],.8,g);osc('sawtooth',[70,210],t,4,g);osc('sawtooth',[72,216],t,4,g)});[[57,0],[58,.8],[60,1.6],[61,2.4],[62,2.8],[64,3.2]].forEach(([n,h])=>add(X+.6+h,t=>horn(t,n+12,h<2.4?.7:.36,.17)));add(X+2.6,t=>rise(t,1.5,.3));add(X+4.1,t=>boom(t,1));
 // VS
 slam(V+.12);for(const h of[.9,1.3,1.7])add(V+h,t=>drum(t,.55,60));add(CUT.chuck,t=>{whoosh(t,1.2,.12);osc('sine',[300,620],t,1.2,env(.06,t,.3,.9,.4))});[190,230,170].forEach((f,i)=>add(CUT.chuck+1.55+i*.19,t=>{voice(t,f);voice(t+.08,f*1.1)}));
 // a quiet pulse while it waits for the tap
 for(let b=0;b<40;b++){const t=V+bar*3.5+b*bar;add(t,x=>{drum(x,.6,58);str(x,D,.08,1.2)});add(t+B*1.5,x=>drum(x,.25,58));add(t+B*2,x=>str(x,D+(b%2?8:7),.035,.6))}}
ev.sort((a,b)=>a[0]-b[0]);
if(own){for(const[t,f]of ev)f(t);return ev.length}
let t0=null,i=0,dead=0,held=C.state!='running',born=performance.now();
const api={time(){if(dead||C.state!='running')return null;if(t0==null){
   // sound can only start with a tap. If it comes late, join at the right moment; for the quick hit, stay silent
   const late=(performance.now()-born)/1000;if(kind=='quick'&&late>.35){api.out(1);return null}t0=C.currentTime+.03-(held&&late>.5?late:0)}return C.currentTime-t0},
 feed(){const n=api.time();if(n==null)return;while(i<ev.length&&ev[i][0]<n+.35){const[t,f]=ev[i++];if(t>n-.05)f(Math.max(C.currentTime,t0+t))}},
 pause(h){if(!dead)(h?C.suspend():C.resume()).catch(()=>{})},
 out(now){if(dead)return;dead=1;try{master.gain.setValueAtTime(master.gain.value,C.currentTime);master.gain.linearRampToValueAtTime(.0001,C.currentTime+(now?.01:.5))}catch{}setTimeout(()=>C.close().catch(()=>{}),now?50:800)}};
return api}
