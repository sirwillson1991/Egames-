// Puts it together: camera, drawing, controls, menus, ghost race, scores and stars.
{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- numbers that are easy to change -----------------------------------------
const STAR_AT=[0,350,800,1500,2600]; // metres needed for 1, 2, 3, 4 and 5 stars
const TRACK=2;                       // raise this whenever the track generator changes, so old ghosts are dropped
const DEEP_SEED=977;                 // the Deep Line: the same track for everyone, forever
// -------------------------------------------------------------------------------
const NAME={e:'E',nate:'Nate Daddy'},SPR={e:'hero',nate:'nate'};
const today=()=>{const d=new Date;return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
const daySeed=()=>today()*7+13;
// ghosts are packed as text: one letter for each step sideways, one for each step up or down, 10 times a second
const pack=r=>{let s='',x=r[0]||0,y=r[1]||0;for(let i=2;i<r.length;i+=2){const a=Math.max(-700,Math.min(700,r[i]-x)),b=Math.max(-700,Math.min(700,r[i+1]-y));s+=String.fromCharCode(1024+a,1024+b);x+=a;y+=b}return{x:r[0]||0,y:r[1]||0,s}};
const unpack=o=>{const r=[o.x,o.y];let x=o.x,y=o.y;for(let i=0;i<o.s.length;i+=2){x+=o.s.charCodeAt(i)-1024;y+=o.s.charCodeAt(i+1)-1024;r.push(x,y)}return r};
const blank=()=>({v:1,runs:{},bricks:0,tot:{},cart:{e:'brick',nate:'moss'},played:0,mute:0});
let me={id:'e',name:'E',best:0,rival:{id:'nate',name:'Nate Daddy',share:null,stats:{}},solo:true},S=blank(),who='e',course='deep',ghostPick='rival',ready=false;
const other=()=>who=='e'?'nate':'e';
const runOf=(id,c=course)=>{const r=id==me.id||me.solo?S.runs[id]?.[c]:me.rival.share?.[c];return r&&r.t==TRACK&&(c=='deep'||r.d==today())?r:null};
const save=()=>EG.save(S);

// ---- canvas ----
const cv=$('#game'),g=cv.getContext('2d'),mc=$('#map'),mg=mc.getContext('2d');let W=0,H=0,D=1,sc=1,vw=0,vh=0,zoom=1;
function size(){const r=$('#top').getBoundingClientRect();D=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;const m=mc.getBoundingClientRect();mc.width=m.width*D;mc.height=m.height*D;mapBase=null}
addEventListener('resize',size);
const touch=matchMedia('(pointer:coarse)').matches||'ontouchstart'in window;if(touch)document.body.classList.add('touch');

// ---- state ----
let sim,ghost,mode='title',cam={x:0,y:0,lead:62,zoom:1},parts=[],pops=[],shake=0,T=0,acc=0,bd={w:0,from:0,k:1},banner=null,end=null,wrecks=[],tx=0,ty=0,paused=false,practice=false,slow=0,flash=0,passed=0,lastTip=0;
function begin(o={}){const seed=course=='deep'||o.attract?DEEP_SEED+(o.attract?o.attract:0):daySeed();sim=new Sim(seed,{world:o.world||0});friendsReset();cam={x:sim.p.x-120,y:0,lead:76,zoom:1};parts=[];pops=[];wrecks=[];shake=0;end=null;acc=0;passed=0;bd={w:sim.p.world%6,from:sim.p.world%6,k:1};ty=0;tx=sim.p.x-300;banner=null;ghost=null;slow=0;flash=0;lastTip=0;cam.y=sim.p.y}
function pickGhost(){if(ghostPick=='off')return null;const id=ghostPick=='me'?who:other(),r=runOf(id);if(r)return{who:id,m:r.m,r:unpack(r.g),cart:r.c||'moss'};return null}
let rideDay=0,bestAt=0;function start(world){rideDay=today();document.activeElement?.blur?.();Snd.init();Snd.play('tap');practice=world!==undefined;begin({world:world||0});bestAt=practice?0:runOf(who)?.m||0;if(!practice)ghost=pickGhost();mode='play';document.body.classList.remove('t');size();paused=false;$('#title').hidden=true;$('#over').hidden=true;$('#sheet').hidden=true;$('#pause').hidden=false;sim.ensureTips=S.played<3;Snd.music(WORLDS[sim.p.world%6].id);Snd.play('roar',.6);banner={t:0,a:WORLDS[sim.p.world%6].name,b:practice?'Practice ride, no score':ghost?`Race ${NAME[ghost.who]}: ${ghost.m} m`:WORLDS[0].line}}
function title(){mode='title';document.body.classList.add('t');size();Snd.stop();begin({attract:[0,31,58][Math.floor(Math.random()*3)],world:Math.floor(Math.random()*6)});$('#title').hidden=false;$('#over').hidden=true;$('#sheet').hidden=true;$('#pause').hidden=true;menus()}

// ---- controls: tap to jump, hold to jump higher, swipe down or hold DUCK to duck ----
const P={};
const go=()=>mode=='play'&&!paused&&!sim.p.dead;
const jump=()=>{if(go()){Snd.init();sim.press()}},duck=s=>{if(go()){Snd.init();sim.duckOn(s)}};
cv.addEventListener('pointerdown',e=>{if(mode!='play')return;e.preventDefault();P[e.pointerId]={y:e.clientY,x:e.clientX,d:0};try{cv.setPointerCapture(e.pointerId)}catch{}if(e.button==2)duck();else jump()});
cv.addEventListener('pointermove',e=>{const p=P[e.pointerId];if(!p||p.d)return;const dy=e.clientY-p.y;if(dy>20&&dy>Math.abs(e.clientX-p.x)){p.d=1;duck(true)}});
const up=e=>{const p=P[e.pointerId];if(!p)return;delete P[e.pointerId];if(p.d)sim.duckOff();else sim.release()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
function key(el,dn,upf){el.addEventListener('pointerdown',e=>{e.preventDefault();el.classList.add('on');try{el.setPointerCapture(e.pointerId)}catch{}dn()});for(const k of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(k,()=>{if(el.classList.contains('on')){el.classList.remove('on');upf()}})}
key($('#kj'),jump,()=>sim.release());key($('#kd'),()=>duck(),()=>sim.duckOff());key($('#ld'),()=>duck(),()=>sim.duckOff());
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key;if([' ','ArrowUp','w','W'].includes(k)){if(mode=='play'){e.preventDefault();jump()}}else if(['ArrowDown','s','S'].includes(k)){if(mode=='play'){e.preventDefault();duck()}}else if(k=='Escape'||k=='p'){if(mode=='play'&&!end)pause(!paused)}
  else if(k=='Enter'&&document.activeElement==document.body){if(mode=='title'&&$('#sheet').hidden)start();else if(mode=='over')start(practice?sim.c.start:undefined)}});
addEventListener('keyup',e=>{if([' ','ArrowUp','w','W'].includes(e.key))sim.release();if(['ArrowDown','s','S'].includes(e.key))sim.duckOff()});

// ---- little effects ----
const puff=(x,y,n,c,o={})=>{if(parts.length>260)return;for(let i=0;i<n;i++){const a=(o.a||0)+(Math.random()-.5)*(o.sp||6.3),v=(o.v||120)*(.4+Math.random());parts.push({x,y,vx:Math.cos(a)*v+(o.vx||0),vy:Math.sin(a)*v,c:Array.isArray(c)?c[i%c.length]:c,r:(o.r||4)*(.5+Math.random()),t:0,l:(o.l||.6)*(.6+Math.random()*.6),g:o.g??500,k:o.k||0,a:Math.random()*6})}};
const pop=(s,c='#fff',x,y)=>pops.push({s,c,x:x??sim.p.x+20,y:y??sim.p.y-84,t:0});
const bump=n=>{shake=Math.max(shake,still?n*.15:n)};
function events(){const p=sim.p,L=LOOK[WORLDS[bd.w].id];for(const e of sim.ev){const q=(k,a)=>mode!='title'&&Snd.play(k,a);switch(e.k){
  case'jump':q('jump');puff(e.x,e.y,5,p.foot?'#cbbfa8':'#ffe08a',{v:90,a:-2.4,sp:1.5,r:3});break;
  case'land':q('land',e.v);puff(e.x-14,e.y,p.foot?5:9,p.foot?'#cbbfa8':e.kind=='water'?['#d8fff4','#7fe8e0']:['#ffe08a','#ff9a3a','#fff'],{v:170,a:-2.6,sp:1.6,r:3,l:.45});if(e.v>600)bump(4);break;
  case'duck':q('duck');break;
  case'gem':q('gem',p.combo);puff(e.t.x,e.t.y,4,['#fff','#c8ffe0'],{v:80,r:3,g:0,l:.3});break;
  case'brick':q('brick');puff(e.t.x,e.t.y,18,['#ffc62e','#fff2a8','#e3424a'],{v:200,k:1,r:5});pop('Golden brick!','#ffcf3f');break;
  case'hit':q('hit');q('roar',.5);bump(13);flash=.5;puff(e.x+20,e.y-20,16,['#b8a8c8','#8a5a38','#ffcf8a'],{v:240,k:1,r:6});pop({goblin:'Goblin bump!',beam:'Duck!',bat:'Bat!',tnt:'Boom!',stal:'Ouch!'}[e.why]||'Crash!','#ff9a8a');break;
  case'boom':q('boom');bump(18);puff(e.t.x,e.t.y-16,28,['#ffe45c','#ff8a24','#e3424a','#5a4a6a'],{v:330,r:9,l:.8,g:100});break;
  case'bonk':q('bonk');bump(5);pop('Bonk!','#8be06a');puff(e.t.x,e.t.y-34,10,['#ffe45c','#fff'],{v:180,r:4});wrecks.push({k:'gob',v:e.t.v,x:e.t.x,y:e.t.y-20,vx:p.vx*.7,vy:-380,r:0,t:0});break;
  case'spring':q('spring');bump(6);puff(e.x,e.y,14,['#ffc62e','#fff'],{v:220,a:-1.57,sp:1.6});break;
  case'boost':q('boost');pop('Zoom!','#7af0ff');break;case'lever':q('lever');pop('High road!','#ffe45c');puff(e.t.x,e.t.y,10,'#ffe45c',{v:120});break;
  case'loop':q('loop');pop('Loop!','#7af0ff');break;case'pow':q('pow');pop({magnet:'Gem magnet!',helmet:'Lucky helmet!',rocket:'Rocket ride!'}[e.p],'#ffcf3f');if(e.p=='rocket')q('boost');break;
  case'shield':q('shield');pop('Helmet saved you!','#ffcf3f');bump(6);break;
  case'bat':q('bat');pop('Soot to the rescue!','#c8b8ff');break;case'batback':q('pow');pop('Soot is back!','#c8b8ff');break;case'drop':q('land',200);break;
  case'wreck':q('crash');bump(14);wrecks.push({k:'cart',x:e.t.x-10,y:e.t.y-20,vx:60,vy:-260,r:0,t:0});puff(e.t.x,e.t.y-20,22,['#8a5a38','#c98a54','#c9c6da'],{v:260,k:1,r:7});pop('Run!','#ff9a8a');break;
  case'newcart':q('spring');pop('New cart!','#8be06a');puff(e.x,e.y,10,'#ffe08a',{v:140});break;
  case'thud':if(Math.abs(e.t.x-p.x)<600){q('thud');bump(5);puff(e.t.x,e.t.y,8,'#cbbfa8',{v:130,a:-1.57,sp:2.6})}break;
  case'throw':q('roar',.5);pop('Look out!','#ff9a8a');break;
  case'world':bd={w:e.w%6,from:bd.w,k:0};banner={t:0,a:WORLDS[e.w%6].name,b:e.w>=6?`Deeper than ever: lap ${1+Math.floor(e.w/6)}`:WORLDS[e.w%6].line};q('world');if(mode=='play')Snd.music(WORLDS[e.w%6].id);break;
  case'dead':if(mode!='play')break;end={t:0,why:e.why};Snd.stop();if(e.why=='troll')q('roar',1.2);else q('lose');bump(18);break}}sim.ev.length=0}

// ---- one frame of the world ----
function update(dt){T+=dt;if(!end){acc=Math.min(acc+dt,.1);while(acc>=DT){if(mode=='title')sim.auto();sim.step();acc-=DT}if(mode=='title'&&sim.p.dead)begin({attract:31,world:Math.floor(Math.random()*6)})}else{end.t+=dt;if(end.t>(end.why=='troll'?2.3:1.5)&&mode=='play')finish()}
  events();const p=sim.p;
  cam.lead+=((mode=='title'?20+Math.sin(T*.7)*9:p.lead)-cam.lead)*Math.min(1,3*dt);const danger=mode=='title'?.4:Math.max(0,Math.min(1,(58-cam.lead)/45));
  sc=Math.max(Math.min(W/405,H/320),W/860);const z=1-.1*Math.min(1,Math.max(0,(baseSpeed(p.x)-245)/190))-.05*danger;cam.zoom+=(z-cam.zoom)*Math.min(1,2*dt);const s=sc*cam.zoom;vw=W/s;vh=H/s;
  const q=sim.find(p.x+150)||sim.find(p.x+320),gy=q?py(q,Math.min(q.x1,p.x+150)):p.safeY;const wantY=p.loop?p.loop.t.y-60:p.launch?p.y*.86+gy*.14+vh*.1:(p.safeY*.5+gy*.5)*.72+p.y*.28;cam.y+=(wantY-cam.y)*Math.min(1,(p.launch?4:5)*dt);if(!end)cam.y=Math.max(cam.y,p.y-vh*.3);
  const ax=Math.max(vw*.25,Math.min(150,vw*.3))+danger*vw*.06+(p.loop?40:0);cam.ax=cam.ax?cam.ax+(ax-cam.ax)*Math.min(1,3*dt):ax;if(!end||end.why=='fall'&&end.t<.01)cam.x=(p.loop?p.loop.t.x:p.x)-cam.ax;
  tx=end&&end.why=='troll'?tx+(p.x-118-tx)*Math.min(1,6*dt):p.x-112-cam.lead*2.5;const tq=sim.find(tx+20);if(tq)ty+=(py(tq,tx+20)-ty)*Math.min(1,8*dt);if(Math.abs(ty-p.safeY)>500)ty=p.safeY;
  bd.k=Math.min(1,bd.k+dt*1.1);shake*=Math.exp(-7*dt);flash=Math.max(0,flash-dt*1.6);if(banner&&(banner.t+=dt)>2.8)banner=null;
  for(const a of parts){a.t+=dt;a.vy+=a.g*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.a+=dt*6}parts=parts.filter(a=>a.t<a.l);for(const a of pops)a.t+=dt;pops=pops.filter(a=>a.t<1);
  for(const w of wrecks){w.t+=dt;w.vy+=1400*dt;w.x+=w.vx*dt;w.y+=w.vy*dt;w.r+=dt*7}wrecks=wrecks.filter(w=>w.t<2);
  if(!end&&p.on&&!p.foot&&Math.random()<dt*(p.boost?60:14))puff(p.x-20,p.y-2,1,p.on.k=='water'?'#d8fff4':p.boost?['#7af0ff','#fff']:['#ffe08a','#ff9a3a'],{v:130,a:-2.8,sp:1,r:3,l:.35,vx:60});
  if(p.carry&&p.carry.k=='rocket')puff(p.x-34,p.y-14,2,['#ffe45c','#ff8a24','#fff'],{v:160,a:3.1,sp:.8,r:7,l:.35,g:0});
  if(danger>.25&&mode!='title'&&Math.sin(T*9)>.97)bump(3*danger);
  if(mode=='play'&&!end)Snd.ride(p.on&&!p.foot,p.vx,danger);
  if(ghost&&!end&&!passed&&p.x/M>ghost.m){passed=1;pop(`Past ${NAME[ghost.who]}’s record!`,'#8be06a');Snd.play('win')}}

let top=0;
function thing(t,S){const w=WORLDS[Math.floor(Math.max(0,t.x)/M/WORLD_M)%6].id,L=LOOK[w],x=t.x,y=t.y;switch(t.k){
  case'gem':if(t.got)return;put(g,sp('gem'+((x/300|0)%3),22*S),x,y+Math.sin(T*4+x*.03)*2,22*Math.max(.45,Math.abs(Math.cos(T*2.4+x*.012))),24);break;
  case'brick':if(t.got)return;{const r=26+Math.sin(T*5)*4;g.globalCompositeOperation='lighter';const G=g.createRadialGradient(x,y,2,x,y,r*1.5);G.addColorStop(0,'#ffcf3f90');G.addColorStop(1,'#ffcf3f00');g.fillStyle=G;g.fillRect(x-r*1.5,y-r*1.5,r*3,r*3);g.globalCompositeOperation='source-over';put(g,sp('brick',36*S),x,y+Math.sin(T*3)*3,36,36,Math.sin(T*2)*.15)}break;
  case'pow':if(t.got)return;g.fillStyle='#ffffff38';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y+Math.sin(T*3)*3,23,0,7);g.fill();g.stroke();put(g,sp(t.p,30*S),x,y+Math.sin(T*3)*3,30);break;
  case'rock':{if(t.hit)return;if(t.mine){put(g,sp('mine',40*S),x,y-12+Math.sin(T*3+x)*2,40,40,Math.sin(T*2)*.1);break}const a=L.rock,id=a[(t.v||0)%a.length];put(g,sp(id,40*S),x,y-16,42,37);break}
  case'tnt':if(t.hit)return;put(g,sp('tnt',38*S),x,y-18,35,38);break;
  case'beam':{const Y=y-46,hit=t.hit;g.save();g.translate(x,Y);if(hit)g.rotate(.25);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(-13,-44);g.lineTo(-13,-420);g.moveTo(13,-44);g.lineTo(13,-420);g.stroke();g.strokeStyle=L.tie;g.lineWidth=2;g.stroke();
     g.fillStyle=INK;g.fillRect(-25,-50,50,52);g.fillStyle='#ffc62e';g.fillRect(-22,-47,44,46);g.save();g.beginPath();g.rect(-22,-47,44,46);g.clip();g.fillStyle='#2b2140';for(let i=-3;i<4;i++){g.beginPath();g.moveTo(i*18,0);g.lineTo(i*18+9,0);g.lineTo(i*18+31,-48);g.lineTo(i*18+22,-48);g.fill()}g.fillStyle='#ffffff40';g.fillRect(-22,-47,44,6);g.restore();
     if(w=='hall'){g.drawImage(sp('stal',60*S),-26,-6,52,18)}g.restore();break}
  case'bat':if(t.hit)return;put(g,sp((w=='lake'?'fish':'bat')+(Math.floor(T*9+t.ph)&1),46*S),x,y+Math.sin(T*5+t.ph)*5,w=='lake'?50:46,w=='lake'?44:40,w=='lake'?Math.sin(T*5+t.ph)*.3:0);break;
  case'stal':{const Y=y+t.fy,j=t.shake&&t.fy<-280?Math.sin(T*70)*2.500:0;if(t.hit)return;if(t.fy<-280&&t.shake){g.fillStyle='#ff5a4a66';g.beginPath();g.ellipse(x,y-2,20,5,0,0,7);g.fill()}put(g,sp(L.stal,48*S),x+j,Y-22,36,50);break}
  case'boulder':{if(t.hit)return;if(t.t<0)return;const k=Math.min(1,t.t/.8),sx=sim.p.x-180,X=t.down?x:sx+(x-sx)*k,Y=t.down?y-18:y-18-Math.sin(k*Math.PI)*190-(1-k)*80;g.fillStyle='#ff5a4a66';if(!t.down){g.beginPath();g.ellipse(x,y-2,10+18*k,6,0,0,7);g.fill()}put(g,sp('boulder',44*S),X,Y,42,42,t.down?.4:T*9);break}
  case'fire':if(t.ft===undefined||t.ft>=1)return;put(g,sp('fire',40*S),x,y+230-Math.sin(t.ft*Math.PI)*245,36,42,t.ft>.5?Math.PI:0);break;
  case'gob':{if(t.hit)return;const q=sim.find(x),r=q?Math.atan(slope(q,x)):0;g.save();g.translate(x,y);g.rotate(r);g.drawImage(sprite('Ggob'+t.v,k=>goblin(k,t.v),48*S),-24,-66+Math.sin(T*14)*1,48,48);g.drawImage(cartSp('gob'+t.v,52*S),-26,-46,52,52);put(g,wheel(14*S),-13,-6,14,14,x*.13*1);put(g,wheel(14*S),13,-6,14,14,x*.13);g.restore();break}
  case'boost':{g.save();g.translate(x,y+3);for(let i=-1;i<2;i++){const a=.5+.5*Math.sin(T*10-i*1.3);g.fillStyle=`rgba(122,240,255,${.4+a*.6})`;g.beginPath();g.moveTo(i*20-8,-10);g.lineTo(i*20+6,-10);g.lineTo(i*20+14,-3);g.lineTo(i*20+6,4);g.lineTo(i*20-8,4);g.lineTo(i*20,-3);g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke()}g.restore();break}
  case'spring':put(g,sp('spring',46*S),x+10,y-(t.hit?24:12),52,t.hit?52:28);break;
  case'lever':put(g,sp(t.hit?'lever1':'lever0',46*S),x,y+2,46,50,t.hit?Math.sin(T*16)*.3:Math.sin(T*3)*.12);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(x,y-24);g.lineTo(x,y-400);g.stroke();break;
  case'sign':put(g,sp('sign',48*S),x,y-28,48,54);break;
  case'wreck':if(!t.hit)put(g,sp('buffer',60*S),x+14,y-24,50,54);break;
  case'newcart':if(!t.hit){g.save();g.translate(x+10,y);g.drawImage(cartSp(S_cart(),60*S),-29,-51,58,58);put(g,wheel(15*S),-15,-7,15);put(g,wheel(15*S),15,-7,15);const b=Math.abs(Math.sin(T*6))*8;g.fillStyle='#8be06a';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-12,-92-b);g.lineTo(12,-92-b);g.lineTo(0,-72-b);g.closePath();g.stroke();g.fill();g.restore()}break;
  case'loop':{const R=t.R;g.lineCap='round';for(const[c,l]of[[INK,11],[L.rail,5]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.arc(x,y-R,R,0,7);g.stroke()}g.fillStyle=L.tie;for(let i=0;i<30;i++){const a=i*.2094;g.save();g.translate(x+Math.sin(a)*(R+7),y-R+Math.cos(a)*(R+7));g.rotate(-a);g.fillStyle=INK;g.fillRect(-7,-4,14,11);g.fillStyle=L.tie;g.fillRect(-4.5,-2,9,6.5);g.restore()}break}
  case'door':{g.save();g.translate(x,y);if(vh<430)g.scale(1,.7);for(const s of[-1,1]){g.fillStyle=INK;g.fillRect(s*74-15,-210,30,216);g.fillStyle=L.post;g.fillRect(s*74-11,-206,22,212);g.fillStyle=shade(L.post,.25);g.fillRect(s*74-11,-206,7,212)}g.fillStyle=INK;g.fillRect(-104,-236,208,40);g.fillStyle=shade(L.post,.12);g.fillRect(-100,-232,200,32);g.save();g.translate(0,-216);if(vh<430)g.scale(1,1/.7);text(WORLDS[t.world%6].name,0,7,vh<430?17:19,'#ffe9b0');g.restore();put(g,sp('lamp',34*S),-50,-180,32);put(g,sp('lamp',34*S),50,-180,32);g.restore();break}
  case'tip':if(mode=='play'){const Y=Math.max(y-150,top+44+90*Math.min(1.35,Math.max(1,Math.min(W/390,H/380)))/(sc*cam.zoom));g.save();g.translate(x,Y);const s=(touch?{jump:['Tap','to jump'],hold:['Hold','for a big jump'],duck:['Duck!','swipe down']}:{jump:['Space','to jump'],hold:['Hold Space','for a big jump'],duck:['Duck!','down arrow']})[t.tip];g.fillStyle=INK;g.beginPath();g.roundRect(-82,-36,164,72,16);g.fill();g.fillStyle='#fff3cf';g.beginPath();g.roundRect(-78,-32,156,64,13);g.fill();text(s[0],0,-3,27,'#d8402f',0);text(s[1],0,20,17,'#3a2448',0);g.restore()}break}}
const S_cart=()=>mode=='title'?'brick':S.cart[who]||'brick';
for(let v=0;v<3;v++)CARTS.push({id:'gob'+v,name:'',need:1e9,c:['#8a5a38','#5b4a9a','#4f6a4a'][v],t:['#5d5670','#ffc62e','#e3424a'][v]});
function text(s,x,y,sz,c='#fff',o=4,al='center'){g.font=`400 ${sz}px "Lilita One",sans-serif`;g.textAlign=al;if(o){g.strokeStyle=INK;g.lineWidth=o+2;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
function flagAt(id,m,X0,X1){const x=m*M;if(x<X0||x>X1)return;const q=sim.find(x)||sim.find(x-60)||sim.find(x+60);if(!q)return;const y=py(q,Math.max(q.x0,Math.min(q.x1,x)));const c=id=='nate'?'#3fae5c':id=='e'?'#4a7df0':'#ffb02e';g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-116);g.stroke();g.strokeStyle='#eee';g.lineWidth=3;g.stroke();g.fillStyle=c;g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(x,y-116);const b=Math.sin(T*5)*4;g.quadraticCurveTo(x+40,y-124+b,x+92,y-112);g.lineTo(x+92,y-78);g.quadraticCurveTo(x+40,y-90+b,x,y-80);g.closePath();g.fill();g.stroke();text(NAME[id],x+46,y-97,id=='nate'?16:19,'#fff',2);text(m+' m',x+46,y-62,15,'#fff',3)}

function draw(){const p=sim.p,s=sc*cam.zoom,S=s*D;g.setTransform(S,0,0,S,0,0);const w=WORLDS[bd.w].id;
  const by=cam.y-vh*(mode=='title'?(W<H?(H/W<1.95?.4:.47):.62):.63);if(bd.k<1)backdrop(g,vw,vh,WORLDS[bd.from].id,cam.x,cam.y,S,1,T);backdrop(g,vw,vh,w,cam.x,cam.y,S,bd.k,T);
  drawBlaze(g,vw,vh,(cam.x+vw*.3)/M,T,S);
  // floor glow: lava, water, deep dark
  const L=LOOK[w],G=g.createLinearGradient(0,vh*.72,0,vh);G.addColorStop(0,L.deep+'00');G.addColorStop(1,L.deep+(w=='lava'?'e0':'c0'));g.fillStyle=G;g.fillRect(0,vh*.7,vw,vh*.3+1);
  top=by;const sx=shake*Math.sin(T*61)*.6,sy=shake*Math.sin(T*47+1)*.6;g.save();g.translate(-cam.x+sx,-by+sy);const X0=cam.x-60,X1=cam.x+vw+60,bot=by+vh+30;
  // headlamp: behind everyone, so it lights the cave and not people's faces
  if(!(end&&end.why=='troll')){if(!p.foot&&!end&&!p.loop){g.save();g.globalCompositeOperation='lighter';g.translate(p.x+22,p.y-30);g.rotate(cam.rot||0);const B=g.createLinearGradient(0,0,230,0);B.addColorStop(0,L.glow+'3a');B.addColorStop(1,L.glow+'00');g.fillStyle=B;g.beginPath();g.moveTo(0,-5);g.lineTo(230,-62);g.lineTo(230,48);g.lineTo(0,5);g.fill();g.restore()}}
  {const b=mode=='play'&&!practice&&bestAt;drawFriends(g,sim,cam.x,vw,T,S,b,other(),vh<430)}
  for(const q of sim.c.pieces){if(q.x0>X1||q.x1<X0)continue;if(q['j1']===undefined){q['j1']=sim.c.pieces.some(a=>a!=q&&Math.abs(a.x0-q.x1)<2&&Math.abs(a.y0-q.y1)<6)}if(q['j-1']===undefined)q['j-1']=sim.c.pieces.some(a=>a!=q&&Math.abs(a.x1-q.x0)<2&&Math.abs(a.y1-q.y0)<6);if(!q.high&&!q.branch)drawPiece(g,q,X0,X1,bot,T,p.x)}
  for(const q of sim.c.pieces)if((q.high||q.branch)&&q.x0<X1&&q.x1>X0){if(q.branch&&!q.armed)g.globalAlpha=.45;drawPiece(g,q,X0,X1,bot,T,p.x);g.globalAlpha=1;if(q.high){g.strokeStyle=INK;g.lineWidth=4;for(let x=q.x0+20;x<q.x1;x+=110){g.beginPath();g.moveTo(x,q.y0);g.lineTo(x,q.y0-400);g.stroke()}}}
  const late=[];for(const t of sim.c.things){if(t.x<X0-130||t.x>X1+130)continue;if(t.k=='gob'||t.k=='boulder'||t.k=='fire'||t.k=='tip')late.push(t);else thing(t,S)}
  if(mode=='play'&&!practice){for(const id of['e','nate']){const r=runOf(id);if(r)flagAt(id,r.m,X0-120,X1)}}
  // ghost cart
  let gi=null;if(ghost){const i=Math.min(ghost.r.length/2-1.001,p.t*10),k=Math.floor(i)*2,f=i-k/2,r=ghost.r;if(r.length>4){const x=r[k]+(r[k+2]-r[k])*f,y=r[k+1]+(r[k+3]-r[k+1])*f,done=p.t*10>=r.length/2-1;gi={x,y,done};if(!done&&x>X0&&x<X1){g.save();g.translate(x,y);rider(g,S,{who:SPR[ghost.who],cart:ghost.cart,t:T,alpha:.5,rot:Math.max(-1,Math.min(1,Math.atan2(r[k+3]-r[k+1],Math.max(20,r[k+2]-r[k]))))*.8});g.restore();g.globalAlpha=.9;text(NAME[ghost.who],x,y-94,15,'#dff8ff',3);g.globalAlpha=1}}}
  late.forEach(t=>thing(t,S));
  // the troll
  const th=p.x-tx,grab=end&&end.why=='troll'?Math.min(1,end.t*2.4):0;if(tx+190>X0){g.save();g.translate(tx,ty);const near=Math.max(0,1-(th-112)/170);const o={t:end&&grab>=1?0:T,mouth:end?.5+.5*Math.sin(T*8):Math.max(0,near*(.5+.5*Math.sin(T*5))),grab};if(grab>=.5)o.hold=q=>rider(q,S,{who:SPR[mode=='title'?'e':who],cart:S_cart(),t:0,rot:Math.sin(T*12)*.15,foot:p.foot,air:1});troll(g,o);g.restore()}
  else if(cam.lead>40&&!end){}
  for(const k of wrecks){if(k.k=='gob')put(g,sprite('Ggob'+k.v,q=>goblin(q,k.v),48*S),k.x,k.y,48,48,k.r);else put(g,cartSp(S_cart(),60*S),k.x,k.y,58,58,k.r*.5)}
  // the rider, with a shadow on the track below a jump
  if(!end&&!p.on&&!p.loop&&!p.carry){const q=sim.find(p.x);if(q){const y=py(q,p.x),d=y-p.y;if(d>6&&d<420){const k=1-d/420;g.save();g.translate(p.x,y-1);g.rotate(Math.atan(slope(q,p.x)));g.fillStyle=`rgba(10,4,24,${.25+.4*k})`;g.beginPath();g.ellipse(0,0,14+16*k,4+2*k,0,0,7);g.fill();g.restore()}}}
  const hide=grab>=.5;if(!hide&&!(end&&end.why=='fall'&&end.t>.9)){g.save();const fy=end&&end.why=='fall'?end.t*end.t*600:0;g.translate(p.x,p.y+fy);if(p.inv>0&&!end&&Math.floor(T*16)&1)g.globalAlpha=.55;
    const rot=p.loop?-p.loop.a:p.on?Math.atan(slope(p.on,p.x)):p.carry?Math.sin(T*6)*.08:Math.max(-.45,Math.min(.6,p.vy/1300));cam.rot=(p.loop?rot:(cam.rot||0)+(rot-(cam.rot||0))*.3);if(p.foot&&!p.loop)cam.rot*=.3;if(!p.loop&&cam.rot<-3)cam.rot=0;
    if(p.carry){const b=p.carry.k=='bat';g.save();g.rotate(Math.sin(T*6)*.08);if(!b)g.drawImage(sp('rocket',70*S),-46,-30,76,44);g.restore()}
    rider(g,S,{who:SPR[mode=='title'?'e':who],cart:S_cart(),duck:p.duck>0,foot:p.foot,t:T,vx:p.vx,air:!p.on&&!p.loop,rot:cam.rot,shield:p.shield});
    if(p.carry&&p.carry.k=='bat')for(const d of[-22,22])put(g,sp('soot'+(Math.floor(T*13+(d>0))&1),60*S),d*.6,-98+Math.sin(T*14)*4,62,54);
    if(p.mag){g.strokeStyle=`rgba(255,122,140,${.35+.25*Math.sin(T*10)})`;g.lineWidth=3;g.beginPath();g.arc(0,-28,60+(T*60)%40,0,7);g.stroke()}g.restore();}
  for(const a of parts){const k=1-a.t/a.l;g.globalAlpha=Math.min(1,k*1.6);g.fillStyle=a.c;if(a.k){g.save();g.translate(a.x,a.y);g.rotate(a.a);g.fillRect(-a.r,-a.r*.7,a.r*2,a.r*1.4);g.strokeStyle=INK;g.lineWidth=1.5;g.strokeRect(-a.r,-a.r*.7,a.r*2,a.r*1.4);g.restore()}else{g.beginPath();g.arc(a.x,a.y,a.r*(.4+k*.6),0,7);g.fill()}}g.globalAlpha=1;
  pops.forEach((a,i)=>{const k=Math.min(1,a.t*7);g.save();g.translate(Math.max(cam.x+90,Math.min(cam.x+vw-90,a.x+a.t*190)),Math.max(by+110,a.y-a.t*34));g.scale(k,k);g.globalAlpha=a.t>.75?(1-a.t)*4:1;text(a.s,0,0,24,a.c,5);g.restore()});
  g.restore();
  // things drifting close to the camera: snow, embers, drips and dust
  const n=w=='peak'?46:22;for(let i=0;i<n;i++){const sp=.6+rnd(i)*1.2,x=((rnd(i,1)*2000-cam.x*sp*.7-T*(w=='peak'?60:8))%(vw+40)+vw+40)%(vw+40)-20;let y;if(w=='lava')y=vh-((T*(40+rnd(i,2)*60)+rnd(i,3)*900)%(vh+20));else if(w=='peak'||w=='lake')y=(T*(w=='lake'?180:60)*(.5+rnd(i,2))+rnd(i,3)*900)%(vh+20);else y=rnd(i,3)*vh+Math.sin(T+i)*12;g.globalAlpha=w=='peak'?.9:.55;g.fillStyle=w=='peak'?'#fff':L.glow;g.beginPath();if(w=='lake')g.ellipse(x,y,1,5,0,0,7);else g.arc(x,y,1+sp*1.1,0,7);g.fill()}g.globalAlpha=1;
  // near silhouettes rushing past
  if(w!='peak'){g.fillStyle=INK;for(let i=Math.floor(cam.x*1.5/330)-1;i<(cam.x*1.5+vw)/330+1;i++){const x=i*330+rnd(i)*160-cam.x*1.5,h=(18+rnd(i,2)*44)*(vh<430?.6:1);g.beginPath();g.moveTo(x-50,-2);g.quadraticCurveTo(x-10,h*.4,x,h);g.quadraticCurveTo(x+12,h*.4,x+54,-2);g.fill()}}
  const V=g.createRadialGradient(vw*.45,vh*.5,Math.min(vw,vh)*.42,vw*.45,vh*.5,Math.max(vw,vh)*.75);V.addColorStop(0,'#0a061800');V.addColorStop(1,'#0a061899');g.fillStyle=V;g.fillRect(0,0,vw,vh);
  const dg=mode=='play'?Math.max(0,(40-cam.lead)/40):0;if(dg>0||flash){const R=g.createLinearGradient(0,0,vw*.45,0);R.addColorStop(0,`rgba(227,40,50,${Math.min(.6,dg*.5*(.7+.3*Math.sin(T*9))+flash*.5)})`);R.addColorStop(1,'rgba(227,40,50,0)');g.fillStyle=R;g.fillRect(0,0,vw,vh)}
  if(end&&end.why=='fall'){g.fillStyle=`rgba(10,6,24,${Math.min(.8,Math.max(0,end.t-.5))})`;g.fillRect(0,0,vw,vh);if(end.t>.7){g.save();g.translate(vw/2,vh*.45);text('Down the hole!',0,0,40,'#ffcf3f',7);g.restore()}}
  if(mode=='play'){hud(gi);if(!$('#map').hidden&&W<innerHeight)drawMap(gi)}}

function hud(gi){const p=sim.p;g.setTransform(D,0,0,D,0,0);const u=Math.min(1.35,Math.max(1,Math.min(W/390,H/380)));g.scale(u,u);const w=W/u,h=H/u;
  text((practice?sim.m-sim.startM:sim.m)+' m',w/2,44,38,'#fff',5);
  // troll chase meter
  const bw=Math.min(300,w-196),bx=w/2-bw/2,y=64,k=Math.max(0,cam.lead)/100;g.fillStyle=INK;g.beginPath();g.roundRect(bx-4,y-4,bw+8,20,10);g.fill();g.fillStyle='#4a3a78';g.beginPath();g.roundRect(bx,y,bw,12,6);g.fill();g.fillStyle=k<.3?(Math.sin(T*12)>0?'#ff5a4a':'#ffb0a0'):k<.55?'#ffb02e':'#5be08a';g.beginPath();g.roundRect(bx,y,Math.max(12,bw*k),12,6);g.fill();
  g.save();g.translate(bx-4,y+17);g.scale(.19,.19);g.translate(-84,60);g.beginPath();g.rect(0,-230,190,180);g.clip();troll(g,{t:T*.3,mouth:k<.35?.8:0});g.restore();
  g.drawImage(ppl(SPR[who],34*D*u),bx+bw*k-12,y-15,34,34);
  // gems, bricks, Soot
  {g.font='400 19px "Lilita One",sans-serif';const pill=(x,y,a,b)=>{g.fillStyle='#1a0f2ab8';g.beginPath();g.roundRect(x,y,a,b,13);g.fill()},cw=36+Math.max(g.measureText(p.gems).width,g.measureText(p.bricks).width);pill(6,66,cw,54);g.fillStyle='#b9a6f4';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.roundRect(w-71,67,64,33,14);g.fill();g.stroke()}
  put(g,sp('gem0',20*D*u),20,80,20);text(p.gems,33,87,19,'#fff',4,'left');put(g,sp('brick',20*D*u),20,106,20);text(p.bricks,33,113,19,'#fff',4,'left');
  for(let i=0;i<2;i++){const x=w-22-i*31,on=i<p.bat;g.globalAlpha=on?1:.22;put(g,sp('soot0',30*D*u),x+(i?1:-2),84,30,27)}g.globalAlpha=1;
  if(ghost&&gi){const d=Math.round((gi.x-p.x)/M);text(gi.done?`${NAME[ghost.who]} crashed at ${ghost.m} m`:Math.abs(d)<2?`Neck and neck with ${NAME[ghost.who]}`:`${NAME[ghost.who]} ${Math.abs(d)} m ${d>0?'ahead':'behind'}`,w/2,102,16,d>0&&!gi.done?'#ffcfa0':'#a8ffc8',3)}
  if(banner){const t=banner.t,a=Math.min(1,t*5,(2.8-t)*3),Y=h*.3;g.globalAlpha=Math.max(0,a);g.save();g.translate(w/2+(1-Math.min(1,t*5))*-120,Y);g.rotate(-.03);g.fillStyle='#1a0f2acc';g.fillRect(-w,-38,w*2,70);text(banner.a,0,4,Math.min(40,w/10.5),'#ffcf3f',5);text(banner.b,0,25,16,'#fff',3);g.restore();g.globalAlpha=1}}

// ---- bottom screen: cutaway map of the mountain ----
let mapBase=null;const route=m=>{const k=(m%(WORLD_M*6))/(WORLD_M*6),w=mc.width/D,h=mc.height/D,x=14+(w-28)*k;const ys=[.42,.62,.84,.8,.56,.2,.42],i=Math.min(5,Math.floor(k*6)),f=k*6-i,e=f*f*(3-2*f);return[x,h*(ys[i]+(ys[i+1]-ys[i])*e)+Math.sin(k*60)*3]};
function drawMap(gi){const w=mc.width/D,h=mc.height/D;if(!w)return;if(!mapBase){mapBase=document.createElement('canvas');mapBase.width=mc.width;mapBase.height=mc.height;const q=mapBase.getContext('2d');q.scale(D,D);const G=q.createLinearGradient(0,0,0,h);G.addColorStop(0,'#2a2368');G.addColorStop(1,'#8a5aa8');q.fillStyle=G;q.fillRect(0,0,w,h);for(let i=0;i<24;i++){q.fillStyle='#fff';q.fillRect(rnd(i)*w,rnd(i,2)*h*.5,1.6,1.6)}
    q.fillStyle='#3d2f5c';q.strokeStyle=INK;q.lineWidth=3;q.beginPath();q.moveTo(-5,h+5);q.lineTo(-5,h*.3);q.lineTo(w*.12,h*.18);q.lineTo(w*.3,h*.26);q.lineTo(w*.5,h*.12);q.lineTo(w*.68,h*.24);q.lineTo(w*.86,h*.1);q.lineTo(w+5,h*.2);q.lineTo(w+5,h+5);q.fill();q.stroke();
    WORLDS.forEach((o,i)=>{const[x,y]=route((i+.5)*WORLD_M);q.fillStyle=LOOK[o.id].map;q.globalAlpha=.55;q.beginPath();q.ellipse(x,y,w/13,h*.17,0,0,7);q.fill();q.globalAlpha=1;const z=h*.46;q.drawImage(giantArt(o.id,z*D),x-z/2,y-z*.72,z,z)});
    for(const[c,l]of[[INK,7],['#fff3cf',3]]){q.strokeStyle=c;q.lineWidth=l;q.setLineDash(l==3?[5,5]:[]);q.beginPath();for(let m=0;m<WORLD_M*6;m+=30){const[x,y]=route(m);m?q.lineTo(x,y):q.moveTo(x,y)}q.stroke()}}
  mg.setTransform(1,0,0,1,0,0);mg.drawImage(mapBase,0,0);mg.setTransform(D,0,0,D,0,0);const p=sim.p,lap=Math.floor(sim.m/3600);
  if(!practice)for(const id of['e','nate']){const r=runOf(id);if(r&&Math.floor(r.m/3600)==lap){const[x,y]=route(r.m);mg.fillStyle=id=='e'?'#4a7df0':'#3fae5c';mg.strokeStyle=INK;mg.lineWidth=2;mg.beginPath();mg.moveTo(x,y);mg.lineTo(x,y-20);mg.lineTo(x+13,y-15);mg.lineTo(x,y-9);mg.fill();mg.stroke()}}
  if(gi&&!gi.done){const[x,y]=route(Math.max(0,gi.x/M));mg.globalAlpha=.6;mg.drawImage(ppl(SPR[ghost.who],30*D),x-14,y-24,28,28);mg.globalAlpha=1}
  const[x,y]=route(Math.max(0,p.x/M));mg.fillStyle='#ffcf3f';mg.beginPath();mg.arc(x,y,5+Math.sin(T*6)*1.5,0,7);mg.fill();mg.drawImage(ppl(SPR[who],38*D),x-18,y-33,36,36)}

// ---- loop ----
let last=0;function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!paused){if(mode!='over'&&$('#sheet').hidden)update(dt);draw()}requestAnimationFrame(frame)}

// ---- menus ----
const STAR=on=>`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.600l7.200.800l-5.400 4.900l1.500 7.100L12 17.800l-6.300 3.600l1.500-7.100L1.800 9.400L9 8.600z" fill="${on?'#ffc62e':'#43366f'}" stroke="#120b22" stroke-width="1.600" stroke-linejoin="round"/></svg>`;
function chips(el,list,cur,fn){el.innerHTML=list.map(([id,a,b])=>`<button data-v="${id}" aria-pressed="${id==cur}"><b>${esc(a)}</b>${esc(b)}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b){Snd.init();Snd.play('tap');fn(b.dataset.v);menus()}}}
function menus(){const m=id=>{const r=runOf(id);return r?r.m+' m':null};$('#riders').hidden=!me.solo||!ready;
  if(me.solo)chips($('#riders'),['e','nate'].map(i=>[i,NAME[i],runOf(i)?'Best '+m(i):'No ride yet']),who,v=>{who=v});
  chips($('#courses'),[['deep','The Deep Line','Same track every time'],['day','Daily Dig','New track every day']],course,v=>{course=v});
  const r=runOf(other()),mine=runOf(who);const ok=ghostPick=='rival'?r:ghostPick=='me'?mine:1;$('#ghosts').hidden=!r&&!mine;
  chips($('#ghosts'),[...(r?[['rival','Race '+NAME[other()],m(other())]]:[]),...(mine?[['me','Race yourself',m(who)]]:[]),['off','Ride solo','No ghost cart']],ok?ghostPick:'off',v=>{ghostPick=v})}
function sheet(h){const s=$('#sheet');s.innerHTML=`<div class="card">${h}</div>`;s.hidden=false;s.scrollTop=0;s.style.justifyContent=s.firstChild.offsetHeight>s.clientHeight-130?'flex-start':'center'}
const closeBtn='<div class="row"><button class="btn" data-x="close">Done</button></div>';
const face=(c,id)=>{const q=c.getContext('2d');c.width=c.height=160;q.drawImage(ppl(SPR[id],160,'down'),0,0)};
const OPEN={
 garage(){sheet(`<h2>Pick your cart</h2><p class="msg">You have found ${S.bricks} golden brick${S.bricks==1?'':'s'}.</p><div class="carts">${CARTS.filter(c=>c.name).map(c=>{const ok=S.bricks>=c.need;return`<button data-cart="${c.id}" class="${ok?'':'no'}" aria-pressed="${S.cart[who]==c.id}"><canvas width="168" height="132"></canvas>${ok?c.name:c.need+' bricks'}</button>`}).join('')}</div>${closeBtn}`);
  document.querySelectorAll('.carts button').forEach(b=>{const q=b.firstChild.getContext('2d');q.drawImage(cartSp(b.dataset.cart,150),9,-14,150,150);q.drawImage(wheel(40),34,86,40,40);q.drawImage(wheel(40),94,86,40,40)})},
 board(){const row=(l,f)=>`<tr><td>${l}</td><td>${f('e')}</td><td>${f('nate')}</td></tr>`,a=runOf('e','deep'),b=runOf('nate','deep'),st=(k)=>id=>{const v=id==me.id||me.solo?S.tot[id]?.[k]:me.rival.stats?.[k]?.v;return v||0},d=id=>runOf(id,'day')?.m;
  sheet(`<h2>E vs Nate Daddy</h2><div class="vs">${['e','nate'].map(i=>{const r=i=='e'?a:b,o=i=='e'?b:a;return`<div class="${r&&(!o||r.m>=o.m)?'lead':''}"><canvas data-f="${i}"></canvas><h3>${NAME[i]}</h3><strong>${r?r.m+' m':'No ride'}</strong></div>`}).join('')}</div><table><tr><th>Best of each</th><th>E</th><th>Nate</th></tr>${row('Today’s dig',i=>d(i)?d(i)+' m':'None')}${row('Gems in a ride',st('gems'))}${row('Goblins bonked',st('bonk'))}${row('Golden bricks',st('bricks'))}</table>${closeBtn}`);
  document.querySelectorAll('[data-f]').forEach(c=>face(c,c.dataset.f))},
 practice(){sheet(`<h2>Practice a world</h2><p class="msg">Jump straight to any part of the mountain. Practice rides don’t score.</p><div class="worlds">${WORLDS.map((w,i)=>`<button data-w="${i}">${w.name}</button>`).join('')}</div>${closeBtn}`);document.querySelectorAll('[data-w]').forEach((b,i)=>{const c=document.createElement('canvas');c.width=260;c.height=200;backdrop(c.getContext('2d'),260,200,WORLDS[i].id,120,0,1);b.style.backgroundImage=`linear-gradient(#0000 40%,#000a),url(${c.toDataURL('image/jpeg',.8)})`})}};
function pause(v){if(mode!='play'||end)return;paused=v;if(v){Snd.stop();sim.release();sim.duckOff();sheet(`<h2>Paused</h2><div class="row"><button class="btn" data-x="resume">Keep riding</button></div><div class="row"><button class="btn s" data-x="again">Start over</button><button class="btn s" data-x="quit">Quit ride</button></div>`)}else{$('#sheet').hidden=true;Snd.music(WORLDS[sim.p.world%6].id)}}
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;Snd.init();Snd.play('tap');const x=b.dataset.x;if(x=='close'){$('#sheet').hidden=true;menus()}else if(x=='resume')pause(false);else if(x=='again'){paused=false;start(practice?sim.c.start:undefined)}else if(x=='quit'){paused=false;title()}else if(b.dataset.w)start(+b.dataset.w);else if(b.dataset.cart){const c=CARTS.find(c=>c.id==b.dataset.cart);if(S.bricks>=c.need){S.cart[who]=c.id;save();OPEN.garage()}}});
$('#title').addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){Snd.init();Snd.play('tap');OPEN[o.dataset.open]()}});
$('#play').onclick=()=>start();$('#pause').onclick=()=>pause(!paused);
$('#back').onclick=()=>{if(mode=='title'){if(!$('#sheet').hidden)$('#sheet').hidden=true;else EG.exit()}else if(mode=='play')pause(true);else title()};
const muteUI=()=>{$('#wav').style.opacity=Snd.on?1:.15};$('#mute').onclick=()=>{Snd.init();Snd.on=!Snd.on;S.mute=Snd.on?0:1;save();muteUI()};

async function finish(){mode='over';$('#pause').hidden=true;const p=sim.p,m=sim.m,why=end.why,o=$('#over'),opts='<div class="row"><button class="btn" data-o="again">Ride again</button><button class="btn s" data-o="menu">Menu</button></div>';
  if(practice){o.innerHTML=`<div class="card"><h2>Practice over</h2><div class="big">${m-sim.startM}<small> m</small></div><p class="msg">${why=='troll'?'Mogg got your cart.':'You ran out of track.'}</p>${opts}</div>`;o.hidden=false;return}
  const stars=STAR_AT.filter(a=>m>=a).length,c=course,old=runOf(who,c),rv=runOf(other(),c),best=!old||m>old.m;S.played++;S.bricks+=p.bricks;S.runs[who]=S.runs[who]||{};
  if(best)S.runs[who][c]={m,t:TRACK,c:S.cart[who],g:pack(sim.rec),...(c=='day'?{d:rideDay}:{})};
  const t=S.tot[who]=S.tot[who]||{};t.gems=Math.max(t.gems||0,p.gems);t.bonk=Math.max(t.bonk||0,p.bonk);t.bricks=(t.bricks||0)+p.bricks;save();
  const beat=rv&&m>rv.m&&(!old||old.m<=rv.m),line=beat?`You beat ${NAME[other()]} by ${m-rv.m} m!`:best&&old?`New best! ${m-old.m} m farther than before.`:rv&&m<rv.m?`${rv.m-m} m short of ${NAME[other()]}.`:best?'That’s your first record. Now beat it.':`Your best is ${old.m} m.`;
  o.innerHTML=`<div class="card"><h2>${why=='troll'?'Mogg got your cart!':'Out of track!'}</h2><div class="big">${m}<small> m</small></div><div class="stars">${[0,1,2,3,4].map(i=>`<span class="${i<stars?'p':''}" style="animation-delay:${.15+i*.16}s">${STAR(i<stars)}</span>`).join('')}</div>${best&&old?'<canvas class="crew" width="784" height="124"></canvas>':''}<p class="msg">${esc(line)}</p><p class="msg" id="bonus" hidden></p><div class="tal"><span><b>${p.gems}</b>gems</span><span><b>${p.bricks}</b>golden bricks</span><span><b>${p.bonk}</b>goblins bonked</span><span><b>${WORLDS[p.world%6].name.split(' ').slice(-1)}</b>reached</span></div>${opts}</div>`;o.hidden=false;{const c=o.querySelector('.crew'),t0=performance.now();if(c){const tick=()=>{if(!c.isConnected||o.hidden)return;crew(c,other(),(performance.now()-t0)/1000);if(!still)setTimeout(tick,50)};tick()}}
  for(let i=0;i<stars;i++)setTimeout(()=>Snd.play('star',i),150+i*160);if(beat||best&&old)setTimeout(()=>Snd.play('win'),1000);
  const r=await EG.score(m,stars,m+' m');EG.stat('gems',t.gems,{name:'Most gems in a ride'});EG.stat('bonk',t.bonk,{name:'Most goblins bonked'});EG.stat('bricks',t.bricks,{name:'Golden bricks found'});
  if(best){const q=S.runs[who];EG.share({deep:q.deep,day:q.day})}
  if(r&&r.bonus&&r.bonus.length&&$('#bonus')){$('#bonus').textContent=r.bonus.map(b=>`+${b.n} ★ ${b.why}`).join('   ');$('#bonus').hidden=false}}
$('#over').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;if(b.dataset.o=='again')start(practice?sim.c.start:undefined);else{Snd.play('tap');title()}});

EG.onPause(()=>{if(mode=='play'&&!paused)pause(true);else Snd.stop()},()=>{last=0});
size();title();requestAnimationFrame(frame);
// paint every world ahead of time, one small job at a time, so new worlds never cause a stutter
{const c=document.createElement('canvas');c.width=c.height=8;const q=c.getContext('2d'),jobs=[];WORLDS.forEach((w,i)=>{for(const l of[0,1])jobs.push(()=>layer(w.id,l,1.6));jobs.push(()=>giant(q,vw,vh,i,(i+.56)*WORLD_M*M,0,sc*D))});const go=()=>{const j=jobs.shift();if(j){j();setTimeout(go,mode=='play'?400:60)}};setTimeout(go,300)}if(document.fonts)document.fonts.load('20px "Lilita One"').catch(()=>{});
const got=m=>{me=m;who=m.id;if(m.save&&m.save.v)S={...blank(),...m.save};Snd.on=!S.mute;muteUI();ready=true;menus()};
EG.ready().then(got);
window.GMR={get view(){const p=sim.p;return{x:(p.x-cam.x)/vw,y:(p.y-(cam.y-vh*.63))/vh,tx:(tx-cam.x)/vw}},get ghost(){return ghost},ff(cond){let n=0;while(!sim.p.dead&&n++<2e5&&!cond(sim.p,sim)){sim.auto();sim.step();sim.ev.length=0}const p=sim.p;cam.y=p.y;ty=p.safeY;tx=p.x-112-p.lead*2.5;cam.lead=p.lead;bd={w:Math.floor(p.x/M/WORLD_M)%6,from:0,k:1};banner=null;return p.x/M|0},freeze(v){paused=v},frame(n=30){for(let i=0;i<n;i++)update(1/60);draw()},get sim(){return sim},get mode(){return mode},auto(){mode='play'},start,title,set world(w){begin({world:w})},get end(){return end}};
}
