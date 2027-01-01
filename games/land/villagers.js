'use strict';
// The neighbors: the shared family cast (cast.js) as brick people who wander the island and like what gets built.
// They only walk and talk. They never change a brick.
const VLINES={
 juniper:{m:['I am looking for the quietest corner for a reading spot.','A library with a tall window. That is all I ask.'],ok:[g=>more(g,v=>kind(v)==4)>24,'So many windows. Perfect light for reading.']},
 maple:{m:['Every house needs a good kitchen and a garden.','Have you tried flowers by the front door?'],ok:[g=>more(g,v=>kind(v)==12)>7,'Look at all these flowers! I could stay here all day.']},
 pixie:{m:['Could somebody build a pink house? A really pink one?','Pink walls. Pink roof. Pink door. Just an idea.'],ok:[g=>more(g,v=>kind(v)<20&&kind(v)!=12&&kind(v)!=17&&col(v)==9)>20,'It is so pink. I love it.']},
 sparky:{m:['I can see everything from up here!','Build it taller! I will climb it!'],ok:[g=>VIL.sparky.y>32,'This is the highest I have ever been!']},
 blaze:{m:['You know what this needs? A longer track. With a giant drop.','I am going to ride that cart next.'],ok:[g=>more(g,v=>kind(v)==11)>11,'That track is huge. Best one yet.']},
 chris:{m:['Want an idea? Build a bridge that the cart can cross.','Try a tower with a door at the bottom and a lantern on top.','Hide a treasure, then leave a sign with a clue.'],ok:[g=>S.E.e.size+S.E.nate.size>1500,'Look how much you two have built. This is my favorite place now.']}};
// how many bricks like this the two of them have added themselves
const more=(g,f)=>{let n=0;for(const M of[S.E.e,S.E.nate])for(const[i,[q]]of M)if(q&&g.a[i]==q&&f(q,i))n++;return n};
const VIL={};
function villager3(id){const c=CastKit.CAST[id],M=mk(),G=new T.Group,h=hex,SK=h(c.skin),HA=h(c.hair),TP=h(c.top),body=new T.Group,bare=!!c.tee;G.mat=M;
 const leg=x=>part(m=>{m.box(0,-.25,0,c.flare?.3:.26,.44,.3,h(c.legs),0);if(c.check)m.box(0,-.18,0,.27,.05,.31,h(c.check),0).box(0,-.34,0,.27,.05,.31,h(c.check),0);m.box(0,-.5,.04,.29,.14,.4,h(c.shoe),0)},M,x,.57),arm=x=>part(m=>{m.box(0,bare?-.08:-.2,0,.21,bare?.2:.46,.25,TP,0);if(c.ruffle)m.ball(0,-.02,0,.16,.1,.17,TP,8,5);if(bare)m.box(0,-.3,0,.16,.26,.19,SK,0);m.ball(0,-.47,0,.12,.12,.13,SK,8,6)},M,x,1.06);
 G.L=leg(-.16);G.R=leg(.16);G.A=arm(-.43);G.B=arm(.43);
 const t=part(m=>{m.box(0,.81,0,.64,.58,.4,TP,0);if(c.rib)for(const x of[-.2,0,.2])m.box(x,.8,.203,.03,.54,.01,h('#ffffff').map((v,i)=>v*.35+TP[i]*.65),0);if(c.star)m.box(0,.84,.21,.2,.2,.02,h('#ffe04a'),0).box(0,.84,.212,.3,.08,.02,h('#ffe04a'),0);if(c.locket)m.ball(0,.94,.22,.05,.06,.03,h('#ffc928'),7,5);if(c.hoodie)m.box(0,.68,.21,.36,.2,.03,TP.map(v=>v*.82),0).ball(0,1.08,-.14,.3,.12,.18,TP,9,5);for(const s of c.hoodie?[-1,1]:[])m.box(s*.08,.96,.21,.03,.2,.02,[255,255,255],0)},M);
 const hd=part(m=>{const y=.3;m.ball(0,y,0,.4,.37,.37,SK,16,11);for(const s of[-1,1]){if(c.glasses){m.ball(s*.155,y+.02,.325,.128,.125,.05,h('#1d1a28'),14,9);m.ball(s*.155,y+.02,.346,.104,.101,.05,SK,14,9)}{m.ball(s*.15,y+.02,c.glasses?.365:.34,.06,.085,.05,h('#231a3a'),8,6);m.ball(s*.15-.02,y+.05,c.glasses?.41:.385,.02,.025,.015,[255,255,255],6,4)}m.ball(s*.4,y,.02,.07,.09,.08,SK,8,6);if(c.ring)m.ball(s*.42,y-.11,.06,.035,.035,.035,h('#ffc928'),6,4);m.ball(s*.25,y-.09,.29,.06,.035,.03,SK.map((v,i)=>i?v*.82:v),7,4)}
  if(c.beard){const B=h(c.beard);m.ball(0,y-.2,.08,.41,.3,.35,B,16,10).ball(0,y-.38,.15,.25,.18,.2,B,12,8).box(0,y-.13,.415,.18,.05,.03,[255,255,255],0).ball(0,y-.065,.4,.16,.045,.05,B.map(v=>v*.88),9,5)}
  else for(const[a,b]of[[-.1,-.13],[-.055,-.162],[0,-.174],[.055,-.162],[.1,-.13]])m.ball(a,y+b,.352-Math.abs(a)*.1,.046,.022,.03,h(c.lips?'#c8404e':'#8a3a38'),7,5);
  const cap=(a,b,d,z)=>m.ball(0,y+.17,z,a,b,d,HA,16,9);
  if(c.style=='long'){cap(.44,.31,.42,-.06);m.ball(0,y-.12,-.17,.43,.52,.27,HA,14,9);for(const s of[-1,1])m.ball(s*.37,y-.14,.04,.11,.46,.17,HA,9,8).ball(s*.2,y+.28,.2,.2,.1,.16,HA,9,5)}
  if(c.style=='curly'||c.style=='ringlets'){cap(.42,.3,.4,-.05);const r=c.style=='curly'?.165:.14,lo=c.style=='curly'?-.34:-.2;for(let i=0;i<30;i++){const a=i*2.4,q=i/30,yy=lerp(.44,lo,q),R=yy>.25?Math.sqrt(Math.max(0,1-((yy-.1)/.42)**2))*.42:.42,x=Math.cos(a)*R,z=Math.sin(a)*R-.05;if(z>.1&&yy<.2)continue;m.ball(x,y+yy,z,r,r,r,HA.map(v=>v*(i%3?1:1.14)>255?255:v*(i%3?1:1.14)),8,6)}for(const x of[-.26,-.1,.08,.25])m.ball(x,y+.24,.29-Math.abs(x)*.25,.11,.09,.09,HA,8,6);for(const s of[-1,1])for(const q of[0,1])m.ball(s*.4,y-.02-q*.17,.06,r*.8,r*.8,r*.8,HA,8,6)}
  if(c.style=='pony'){cap(.43,.3,.41,-.05);m.ball(0,y+.03,-.14,.41,.34,.29,HA,12,8).ball(.14,y+.26,.25,.24,.09,.13,HA,9,5).ball(.44,y+.16,-.12,.09,.09,.09,h('#ff6fa8'),8,6).ball(.54,y-.08,-.16,.12,.3,.13,HA,9,7)}
  if(c.style=='short'){cap(.43,.29,.41,-.05);m.ball(0,y+.04,-.13,.41,.3,.29,HA,12,8);for(const x of[-.25,-.09,.08,.24])m.ball(x,y+.23,.28-Math.abs(x)*.25,.1,.09,.09,HA,7,5)}
  if(c.style=='swept'){cap(.43,.3,.41,-.05);m.ball(0,y+.05,-.13,.42,.3,.29,HA,12,8).ball(-.05,y+.37,.14,.34,.17,.25,HA,12,7).ball(.14,y+.43,.14,.2,.13,.2,HA.map(v=>Math.min(255,v*1.1)),9,6)}},M,0,1.08);
 G.head=hd;body.add(t,hd,G.A,G.B);G.add(body,G.L,G.R);G.scale.setScalar(c.size*(id=='chris'?1.14:1.04));G.blob=shadowBlob(.5);G.add(G.blob);G.t=Math.random()*9;
 G.anim=(dt,mv,cheer)=>{G.t+=dt*(mv?10:2.2);const s=mv?Math.sin(G.t)*.7:0;G.L.rotation.x=s;G.R.rotation.x=-s;G.A.rotation.x=cheer?0:-s*.9;G.B.rotation.x=cheer?0:s*.9;const w=Math.sin(G.t*4)*.14;G.A.rotation.z=cheer?-2.7+w:0;G.B.rotation.z=cheer?2.7-w:0;hd.rotation.y=mv||cheer?0:Math.sin(G.t*.4)*.3};return G}
const VSTART={juniper:[26,43],maple:[56,59],pixie:[36,42],blaze:[42,49],chris:[43,43],sparky:[38,32]};
function villagers(){for(const id in VSTART){if(!VIL[id]){VIL[id]={id,o:villager3(id),n:0};scene.add(VIL[id].o)}const q=VIL[id];let[x,z]=VSTART[id];Object.assign(q,{x:x+.5,z:z+.5,y:S.g.top(x,z)||GY,hx:x,hz:z,w:hash(x,z)*4,yaw:hash(x)*6,go:null,joy:0,hop:0});q.ty=q.y}climb(1)}
// Sparky always wants the tallest spot on the island
function climb(now){const q=VIL.sparky;if(!q)return;let b=[0,q.hx,q.hz];for(let x=0;x<N;x++)for(let z=0;z<N;z++){const y=S.g.top(x,z);if(y>b[0]+.01)b=[y,x,z]}const cur=S.g.top(Math.floor(q.x),Math.floor(q.z));if(!now&&b[0]<=cur+.01){q.ty=cur;return}q.from=now?null:[q.x,q.y,q.z];q.u=0;q.x=b[1]+.5;q.z=b[2]+.5;q.ty=b[0];if(now)q.y=b[0];q.w=1e9;q.go=null}
function cheer(t=3){for(const k in VIL)VIL[k].joy=t+Math.random();if(S.g)climb()}
function tickVil(dt){const g=S.g;for(const k in VIL){const q=VIL[k],o=q.o;let mv=0,y=0;q.joy=Math.max(0,q.joy-dt);
 if(k=='sparky'&&q.from){q.u=Math.min(1,q.u+dt*.6);const u=q.u,e=u*u*(3-2*u);o.position.set(lerp(q.from[0],q.x,e),lerp(q.from[1],q.ty,e)+Math.sin(u*Math.PI)*7,lerp(q.from[2],q.z,e));o.anim(dt,0,1);o.blob.visible=false;q.y=q.ty;if(u>=1)q.from=null;continue}
 if(k!='sparky')mv=stroll(q,dt,4.5,1.25);else{const t=g.top(Math.floor(q.x),Math.floor(q.z));if(t!=q.ty&&!FX.fly.length)climb()}
 const in_=topOf(g.get(Math.floor(q.x),Math.floor(q.y+.1),Math.floor(q.z)));if(in_&&!FX.fly.length)q.ty=g.top(Math.floor(q.x),Math.floor(q.z))||GY;
 q.y=damp(q.y,q.ty,11,dt);if(q.joy)y=Math.abs(Math.sin((q.joy+hash(q.hx))*6))*.4;if(!mv&&(q.joy||k=='sparky')){const a=Math.atan2(cam.position.x-q.x,cam.position.z-q.z);q.yaw+=Math.atan2(Math.sin(a-q.yaw),Math.cos(a-q.yaw))*Math.min(1,dt*5)}
 o.position.set(q.x,q.y+y,q.z);o.rotation.y=q.yaw;o.blob.visible=true;o.blob.position.y=.2-y;o.anim(dt,mv,q.joy>0||k=='sparky');o.mat.uniforms.uEL.value=g.light(Math.floor(q.x),Math.floor(q.y+.8),Math.floor(q.z))/14}}
function talk(q){const L=VLINES[q.id];let t;try{if(!q.said&&L.ok[0](S.g)){t=L.ok[1];q.said=1}}catch{}t=t||L.m[q.n++%L.m.length];if(q.said&&q.n%3==0)q.said=0;q.joy=1.2;q.go=null;q.w=3;sfx.hop();say(CastKit.CAST[q.id].name+': '+t)}
