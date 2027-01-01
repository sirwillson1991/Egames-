// Top Corner: one run = three balls. Score to move on, miss and lose a ball.
const $=s=>document.querySelector(s),rand=(a,b)=>a+Math.random()*(b-a),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G={st:'title',n:0,score:0,balls:3,streak:0,t:0,scale:1,stats:null,shake:0,paused:false},save={goals:0,ball:0,seen:0,tops:0,fast:0,fire:0};
let me,hero,rival,keeper,wall=[],K={},cam={p:V3(0,2.6,26),l:V3(0,1.2,0)},rec=[],ink=$('#ink').getContext('2d'),sw=null,hint=0,replay=null,after=null;
const isBoss=()=>G.n%CFG.perVenue==CFG.perVenue-1,venueI=()=>((G.start||0)+Math.floor(G.n/CFG.perVenue))%5,lap=()=>Math.floor(G.n/(CFG.perVenue*5));

// Chuck and Blaze stand in the middle, the home team fills in around them
const slot=(i,n)=>{const m=Math.floor((n-1)/2);return i<2?m+i:i-2<m?i-2:i};
// ---------- set up one free kick
function setupKick(same){const n=G.n,boss=isBoss(),v=VENUES[venueI()],hard=Math.min(1,n/26);
  const side=n==0?-1:Math.random()<.5?-1:1,D=n==0?17:lerp(16,19.5,hard)+rand(0,3.5),X=n==0?.01:side*rand(0,lerp(3,7.5,hard));
  K={n,boss,t:0,bx:X,bz:Math.sqrt(Math.max(150,D*D-X*X)),state:'aim',kt:0};ball.p.set(K.bx,BR,K.bz);ball.v.set(0,0,0);ball.spin.set(0,0,0);ball.mesh.quaternion.set(0,0,0,1);RB.pts=[];ball.glow.material.opacity=0;
  K.fwd=V3(-X,0,-K.bz).normalize();K.right=V3(-K.fwd.z,0,K.fwd.x);
  // hero stands behind and left of the ball
  hero.on=true;hero.roll=0;hero.y=0;hero.sq=1;hero.face=-1;K.hp=ball.p.clone().addScaledVector(K.right,-.98).addScaledVector(K.fwd,-.35);hero.x=K.hp.x;hero.z=K.hp.z;hero.set('idle');
  // wall covers one side, keeper the other
  const ws=n==0?-1:X>1?1:X<-1?-1:side,cnt=clamp(n==0?2:2+Math.floor(n/4),2,5),aim=V3(ws*GOAL.w*.27,0,0),wp=ball.p.clone().setY(0).lerp(aim,7.6/Math.hypot(aim.x-X,K.bz));
  K.ws=ws;K.wx=wp.x;K.wz=wp.z;K.wjump=n>1?Math.min(.8,.25+n*.035):0;K.wslide=n>9?Math.min(1.3,(n-9)*.1):0;K.jumps=Math.random()<K.wjump;
  wall.forEach((w,i)=>{w.on=i<cnt;w.hit=0;w.off=(slot(i,cnt)-(cnt-1)/2)*.8;w.y=0;w.roll=0;w.face=1;w.z=K.wz;w.x=K.wx+w.off});
  keeper.on=!boss;rival.on=boss;K.gk=boss?rival:keeper;const s=CFG.keeper(n);K.sk=boss?{react:s.react*.92,speed:s.speed*1.06,fool:s.fool}:s;K.gx0=-ws*(n==0?.9:rand(.35,1));Object.assign(K,{hx:K.gx0,hy:1.15,gx:K.gx0,dive:0,roll:0});K.gk.face=1;K.gk.z=.4;K.gk.x=K.gx0;
  RING.on=n>0&&(boss||Math.random()<.5);if(RING.on){const sx=Math.random()<.5?-1:1;RING.bx=RING.x=sx*(GOAL.w/2-.72);RING.y=Math.random()<.72?GOAL.h-.68:.72;RING.mv=boss&&n>5?.5:0}
  W.tuft.position.set(K.bx,0,K.bz);G.st='aim';G.scale=1;rec=[];replay=null;hero.fade=1;$('#say').className='';$('#rep').className='';
  camAim(!same);hud();
  if(boss&&!same)say(rival.name,me.id=='e'?pick(['Think you can beat your old man?','Nothing gets past the beard!','Bring it, E!']):pick(['No way, Dad!','Try me, Nate Daddy!','My net. My rules.']),2.2);
  if(!save.seen&&n==0){hint=1;tip('Swipe to the corner. Curve it to bend!')}else if(n==1&&!save.seen)tip('Gold ring = bonus points!',2.5)}
const pick=a=>a[Math.floor(Math.random()*a.length)];

// ---------- family: four fans in viewing boxes beside the goal. Chuck and Blaze are in every wall (see cast()). Names come from CastKit.
const FANS=[['sparky',-5.68,0],['juniper',-4.5,-.06],['pixie',4.52,0],['maple',5.64,-.06]];let pals=[];
function gatherFamily(){pals=FANS.map(([id,x,z])=>{const p=new Pal(id,1.16);p.x=x;p.z=-5.4+z;p.base=p.y=.98;return p});
  // bright little viewing boxes so they stand out from the crowd
  const t=mkTex(canvas2(256,232,g=>{g.fillStyle=INK;g.beginPath();g.roundRect(2,2,252,240,34);g.fill();g.fillStyle=LG(g,0,0,0,232,'#fff3c4','#ffd76a');g.beginPath();g.roundRect(11,11,234,230,26);g.fill();g.fillStyle='#ffffff88';for(let i=0;i<7;i++){g.beginPath();g.moveTo(128,250);g.arc(128,250,300,-3.14+i*.46,-3.14+i*.46+.22);g.fill()}}));
  for(const x of[-5.1,5.1]){const b=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.27),new THREE.MeshBasicMaterial({map:t,transparent:true}));b.position.set(x,2.0,-5.75);W.scene.add(b)}}
function familyStep(){const hot=W.hype>.52||replay&&replay.net,miss=K.done&&K.res!='goal'&&G.st=='fly',t=W.t;
  pals.forEach((p,i)=>{const u=t*(5.4+i*.35)+i*1.7;p.y=p.base+(hot&&!still?Math.abs(Math.sin(u))*.22:0);p.mood=hot?i==2&&t%2<.9?'laugh':'cheer':p.id=='sparky'?'cheer':miss||(t+i*2.1)%7<1.3?'wave':(t+i*1.3)%4.1<.13?'blink':''})}
const nm=i=>CastKit.CAST[i].name;
function wallTalk(r){const w=K.hitter&&K.hitter.id?K.hitter:wall[Math.random()<.5?0:1],o=w==wall[0]?wall[1]:wall[0];if(r=='wall')say(nm(w.id),pick(['Blocked it!','Not through us!','Nothing gets by this wall!',`High five, ${nm(o.id)}!`,'Right where I wanted it!']),1.6);else if(r=='goal'&&!K.boss&&!K.top&&Math.random()<.5){K.wallCut=1;say(nm(w.id),pick([`Whoa! Nice one, ${me.name}!`,'How did it get past us?!',`Uh, ${nm(o.id)}? Where did it go?`,'Okay, that was awesome.']),2.1,'low')}if(r=='wall')K.wallCut=1}

// ---------- shot: a real arc with side spin that ends where you swiped
function shoot(T,tf,bend){if(G.st!='aim')return;hint=0;tip('');const p=ball.p.clone(),g=CFG.gravity,n=K.right,c=T.clone().sub(p);K.T=T.clone();K.tf=tf;K.bend=bend;
  K.a=V3(-8*bend/(tf*tf)*n.x,-g,-8*bend/(tf*tf)*n.z);K.v0=V3(c.x/tf+4*bend/tf*n.x,c.y/tf+.5*g*tf,c.z/tf+4*bend/tf*n.z);
  K.mph=Math.round(c.length()/tf*2.237*1.6);K.state='wind';K.kt=0;G.st='fly';K.free=0;K.done=0;K.last=p.clone();RB.mode=G.streak>=CFG.maxStreak-1?2:G.streak>=2?1:0;SFX.hush()}
function launch(){K.state='live';K.ft=0;ball.v.copy(K.v0);ball.spin.set(-K.v0.z*-1.2,K.bend*-9,0);SFX.kick(1);if(RB.mode)SFX.fire();G.shake=.12;for(let i=0;i<14;i++)puff(V3(K.bx,.05,K.bz),V3(rand(-1.6,1.6),rand(.6,2.4),rand(-1,1.6)),rand(.05,.11),pick([W.venue.grass[0],W.venue.grass[1],shade(W.venue.grass[1],-.2)]),.5,{g:7})}
// one physics slice
function step(dt){K.t+=dt;
  const gk=K.gk;K.wa=K.wslide&&K.state!='live'?Math.sin(K.t*1.5)*K.wslide:K.wa||0;
  if(RING.on&&RING.mv)RING.x=RING.bx-Math.sign(RING.bx)*(.5-Math.cos(K.t*1.6)*.5)*1.6*RING.mv*2;
  if(K.state=='wind'){K.kt+=dt;const a=K.kt/.1,b=(K.kt-.1)/.08;if(K.kt<.1)hero.set('idle','wind',a);else hero.set('wind','strike',b);const q=clamp(K.kt/.18,0,1);hero.x=K.hp.x+(K.right.x*.5+K.fwd.x*.1)*q;hero.z=K.hp.z+(K.right.z*.5+K.fwd.z*.1)*q;if(K.kt>=.18)launch()}
  else if(K.state=='live'||K.state=='after'){K.ft+=dt;const u=K.ft/.16;if(u<1)hero.set('strike','follow',u);else if(K.ft<.55)hero.set('follow');else if(!K.react)hero.set('follow','watch',(K.ft-.55)/.15);
    wallStep(dt);keeperStep(dt);ballStep(dt)}
  else if(!K.done)gk.set(Math.sin(K.t*5)>0?'ready':'ready2'),gk.x=K.gx0+Math.sin(K.t*1.9)*.28,K.hx=K.gx=gk.x;
  if(K.state!='live'&&K.state!='after')wall.forEach((w,i)=>{if(w.on){w.x=K.wx+w.off+K.wa;w.sq=1+Math.sin(K.t*3+i)*.012;w.set('guard')}})}
function wallStep(){const t=K.ft-.1;wall.forEach((w,i)=>{if(!w.on)return;if(w.hit){const u=K.ft-w.hit;w.set('ouch');w.roll=Math.sin(u*16)*.16*Math.exp(-u*3);w.y=Math.max(0,w.y-.03);return}if(K.jumps){const u=clamp(t/.62,0,1);w.y=Math.sin(u*Math.PI)*(w.hop||.52);w.set(u>0&&u<1?'jump':'guard')}else w.set(K.ft<.9?'guard':'watch');if(K.ft>.9&&!K.react)w.face=-1})}
function keeperStep(dt){const gk=K.gk,s=K.sk,tl=K.tf-K.ft;if(K.caught){gk.set(K.ft-K.caught>.5?'hug':'dive')}else if(!K.react){if(K.ft>s.react&&K.ft<K.tf+.25){const L=Math.max(0,tl),px=ball.p.x+ball.v.x*L,py=Math.max(.25,ball.p.y+ball.v.y*L-.5*CFG.gravity*L*L),f=K.free?0:s.fool,ax=clamp(lerp(K.T.x,px,f),-GOAL.w/2-.2,GOAL.w/2+.2),ay=clamp(py,.25,2.75),dx=ax-K.hx,dy=ay-K.hy,d=Math.hypot(dx,dy),m=s.speed*dt*Math.min(1,(K.ft-s.react)/.1);if(d>.01){K.hx+=dx/d*Math.min(m,d);K.hy+=dy/d*Math.min(m,d)}}
    const off=K.hx-K.gx0;K.dive=clamp(Math.max(Math.abs(off)-.45,(K.hy-1.5)*.9,0)/.5,0,1);K.gx=K.gx0+off*.5}
  const px=K.gx,py=lerp(0,.35,K.dive),dx=K.hx-px,dy=Math.max(.05,K.hy-py),a=Math.atan2(dx,dy),L=1.36*gk.s;
  if(K.dive>.02){K.roll=-a*Math.min(1,K.dive*1.2);if(!K.caught&&!K.react)gk.set(K.dive<.45?'ready':'dive')}
  else if(!K.react&&!K.caught)gk.set('ready');
  let cx=lerp(K.gx,K.hx-Math.sin(a)*L,K.dive),cy=lerp(90*U*gk.s,Math.max(.42,K.hy-Math.cos(a)*L),K.dive);
  if(K.ft>K.tf+.1&&K.dive>0){K.fall=(K.fall||0)+dt;cy=cy-K.fall*K.fall*6;if(Math.abs(K.roll)>.25)K.roll=lerp(K.roll,Math.sign(K.roll)*1.42,clamp(K.fall*5,0,1))}
  cy=Math.max(cy,Math.abs(Math.cos(K.roll))*90*U*gk.s+Math.abs(Math.sin(K.roll))*.28);
  if(K.react&&K.ft-K.react>.75){const u=clamp((K.ft-K.react-.75)/.25,0,1);K.roll*=1-u;cy=lerp(cy,90*U*gk.s,u)}
  gk.x=cx;gk.y=cy-90*U*gk.s;gk.roll=K.roll}
const segD=(px,py,ax,ay,bx,by)=>{const vx=bx-ax,vy=by-ay,t=clamp(((px-ax)*vx+(py-ay)*vy)/(vx*vx+vy*vy||1),0,1);return Math.hypot(px-ax-vx*t,py-ay-vy*t)};
function bounce(nx,ny,nz,k){const v=ball.v,d=v.x*nx+v.y*ny+v.z*nz;if(d<0){v.x-=(1+k)*d*nx;v.y-=(1+k)*d*ny;v.z-=(1+k)*d*nz}}
function ballStep(dt){const b=ball.p,v=ball.v,o=b.clone();if(K.held){const gk=K.gk;b.set(lerp(b.x,gk.x-Math.sin(gk.roll)*.12,.2),lerp(b.y,gk.y+90*U*gk.s+.05,.2),.72);return}
  const a=K.free?V3(0,-CFG.gravity,0):K.a;v.addScaledVector(a,dt*.5);b.addScaledVector(v,dt);v.addScaledVector(a,dt*.5);if(K.free)v.multiplyScalar(Math.pow(.992,dt*60));
  // wall
  if(!K.free&&!K.passed&&Math.abs(b.z-K.wz)<.45)for(const w of wall)if(w.on&&!w.hit){const d=Math.hypot(b.x-w.x,b.z-w.z),top=w.y+(w.tall||1.72);if(d<.34+BR*.7&&b.y<top&&b.y>w.y-.02){w.hit=K.ft;K.hitter=w;K.free=1;const sp=v.length();v.set((b.x-w.x)*3+rand(-1,1),rand(1.5,4),sp*.22);SFX.thud();G.shake=.2;burst(b,'#fff',10);finish('wall');break}}
  if(!K.passed&&b.z<K.wz-.5){K.passed=1;if(!K.free&&o.y<1&&wall.some(w=>w.on&&Math.abs(w.x-b.x)<.5&&w.y>.1))K.under=1}
  // goal line
  if(o.z>.0&&b.z<=.0&&!K.crossed){K.crossed=1;const x=b.x,y=b.y,R=GOAL.r+BR,hw=GOAL.w/2+GOAL.r,hh=GOAL.h+GOAL.r,dp=hw-Math.abs(x),db=hh-y,inG=Math.abs(x)<hw&&y<hh;let hit=0;
    if(y<hh+R&&Math.abs(dp)<R){hit=1;if(!(inG&&dp>.17)){post(Math.sign(x)*(dp>0?-1:1),0);return}v.x-=Math.sign(x)*3}
    else if(Math.abs(x)<hw+R&&Math.abs(db)<R){hit=1;if(!(inG&&db>.17)){post(0,db>0?-1:1);return}v.y-=3}
    if(inG){if(hit){K.post=1;SFX.post()}if(!K.free||K.posted)goal(x,y);else if(!K.done)finish('save')}else if(!K.done)finish(y>hh?'over':'wide')}
  // keeper's hands and body, just in front of the line
  if(!K.free&&!K.tested&&o.z>.38&&b.z<=.38){K.tested=1;const gk=K.gk,r=gk.roll,k=U*gk.s,cx=gk.x,cy=gk.y+90*k,hx=cx-Math.sin(r)*-0+Math.sin(-r)*(K.dive>.4?118:60)*k,hy=cy+Math.cos(r)*(K.dive>.4?118:60)*k,fx=cx-Math.sin(-r)*80*k,fy=cy-Math.cos(r)*80*k,d=segD(b.x,b.y,hx,hy,fx,fy);K.miss=d;
    if(d<.33+BR*.75){SFX.glove();burst(b,'#fff',12);G.shake=.18;K.free=1;K.crossed=1;if(d<.27&&v.length()<30&&Math.random()<.6){K.held=1;K.caught=K.ft}else{const s=Math.sign(b.x-cx)||1;v.set(s*rand(3,6),rand(2.5,5),Math.abs(v.z)*.22)}finish('save')}}
  // inside the net
  if(K.goal){const hw=GOAL.w/2-BR*.4,bk=-lerp(GOAL.d,1,clamp(b.y/GOAL.h,0,1))+BR*.3;if(b.z<bk){if(!K.net){K.net=1;netHit(b,clamp(v.length()*.05,.5,1.2));SFX.net()}b.z=bk;v.set(v.x*.25,v.y*.3,Math.abs(v.z)*.07)}if(Math.abs(b.x)>hw){b.x=Math.sign(b.x)*hw;v.x*=-.2;if(!K.net){K.net=1;netHit(b,.6);SFX.net()}}if(b.y>GOAL.h-BR){b.y=GOAL.h-BR;v.y=Math.min(0,v.y)}if(b.z>-.3&&v.z>0)v.z=0}
  else if(b.z<-4.8&&o.z>=-4.8&&b.y<1.05){b.z=-4.75;bounce(0,0,1,.35);SFX.thud()}
  else if(b.z<-6.6){const sy=1.6+(-6.6-b.z)*.65;if(b.y<sy){b.y=sy;v.set(0,Math.abs(v.y)*.3,0);b.z=Math.max(b.z,-14)}}
  else if(Math.abs(b.x)<GOAL.w/2&&b.z<-.1&&b.z>-GOAL.d&&!K.goal&&o.y>GOAL.h&&b.y<GOAL.h+BR+.1){b.y=GOAL.h+BR+.1;v.y=Math.abs(v.y)*.25;netHit(b.clone().setY(GOAL.h),.4)}
  // a missed ball can't roll into the net from outside
  if(!K.goal&&K.done&&b.z<0&&b.z>-GOAL.d-BR&&b.y<GOAL.h&&Math.abs(b.x)<GOAL.w/2+BR){if(Math.abs(o.x)>=GOAL.w/2+BR-.02){b.x=Math.sign(o.x)*(GOAL.w/2+BR);v.x*=-.3}else if(o.z<=-GOAL.d-BR+.02){b.z=-GOAL.d-BR;v.z*=-.3}}
  if(b.y<BR){b.y=BR;if(v.y<-1.2)SFX.tick();v.y=v.y<-.8?-v.y*.55:0;const f=Math.pow(.97,dt*60);v.x*=f;v.z*=f}
  const sp=v.length();ball.mesh.rotateOnWorldAxis(V3(v.z,K.free?0:K.bend*-4,-v.x).normalize(),sp*dt*1.9);
  if(K.ft-(K.lt||0)>.008){K.lt=K.ft;RB.pts.push(b.clone());if(RB.pts.length>RB.n)RB.pts.shift()}
  if(RB.mode&&!K.free&&Math.random()<.8)puff(b.clone().add(V3(rand(-.1,.1),rand(-.1,.1),rand(0,.2))),V3(rand(-.5,.5),rand(.2,1),rand(0,1)),rand(.14,.28),RB.mode==2?pick(['#ff5f8a','#ffd23f','#59e0ff','#7fe08a','#b08aff']):pick(['#ff5a1f','#ffa62f','#ffe07a']),.4,{grow:-.4})
  const h=RING;if(h.on&&!K.ringed&&!K.free&&o.z>.05&&b.z<=.06&&Math.hypot(b.x-h.x,b.y-h.y)<.6){K.ringed=1;h.on=false;SFX.ring();for(let i=0;i<22;i++){const a=i/22*6.28;puff(V3(h.x+Math.cos(a)*.5,h.y+Math.sin(a)*.5,.1),V3(Math.cos(a)*2.5,Math.sin(a)*2.5,1),.16,pick(['#ffd23f','#fff6b0']),.6,{g:3})}}}
function burst(p,c,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=rand(1,4);puff(p,V3(Math.cos(a)*s,Math.sin(a)*s,rand(0,2)),rand(.08,.2),c,.35,{grow:-.3})}}
function post(nx,ny){SFX.post();G.shake=.35;burst(ball.p,'#ffe98a',16);K.free=1;ball.p.z=.12;ball.v.set(nx?nx*rand(3,5):ball.v.x*.5,ny?ny*rand(2,4):ball.v.y*.5,Math.abs(ball.v.z)*.38);K.posted=0;finish('post')}

// ---------- results of a kick
function goal(x,y){if(K.done)return;K.goal=1;const P=CFG.pts,L=[],hi=y>GOAL.h-1.05,wd=Math.abs(x)>GOAL.w/2-1.35;let s=P.goal;K.top=hi&&wd;
  L.push(['Goal',P.goal]);if(K.top)L.push(['Top corner',P.top]);else if(wd&&y<.95)L.push(['Bottom corner',P.low]);if(Math.abs(K.bend)>1.25)L.push(['Bender',P.bend]);if(K.post)L.push(['Off the post',P.post]);if(K.ringed)L.push(['Gold ring',P.ring]);if(K.under)L.push(['Under the wall',P.post]);if(K.boss)L.push(['Beat '+rival.name,P.boss]);
  G.streak=Math.min(CFG.maxStreak,G.streak+1);s=L.reduce((a,l)=>a+l[1],0)*G.streak;K.pts=s;G.score+=s;const S=G.stats;S.goals++;if(K.top)S.tops++;S.fast=Math.max(S.fast,K.mph);S.best=Math.max(S.best,G.streak);if(K.boss)S.boss++;save.goals++;if(K.top)save.tops++;
  W.hype=1;SFX.cheer(K.top||K.boss?2:1);K.boss||K.top?SFX.big():SFX.goal(G.streak);const big=K.boss?['BEAT '+rival.name.toUpperCase()+'!','gold']:K.top?['TOP CORNER!','gold']:K.post?['OFF THE POST!','blue']:K.under?['SNEAKY!','blue']:Math.abs(K.bend)>1.9?['WHAT A BENDER!','blue']:[pick(['GOAL!','GOLAZO!','SCORE!','BOOM!']),''];
  pop(...big,L.map(l=>`${l[0]} <b>+${l[1]}</b>`).concat(G.streak>1?[`In a row <b>x${G.streak}</b>`]:[]));for(const q of[-4.6,4.6])confetti(q,1,-3,K.top||K.boss?110:45,8);
  if(K.boss){G.balls=Math.min(CFG.maxBalls,G.balls+1);say(rival.name,me.id=='e'?pick(['Okay... that was beautiful.','That\'s my boy!','How did you DO that?']):pick(['Nooo! Lucky shot!','Okay Dad, that was cool.','Again! Again!']),2.2,'low')}
  finish('goal')}
function finish(r){if(K.done)return;K.done=1;K.res=r;K.react=K.ft||.01;K.state='after';const gk=K.gk;save.seen=1;
  if(r=='goal'){gk.set('sad');hero.set('joy1')}else{G.streak=0;G.balls--;W.hype=Math.max(W.hype,.45);hero.set('sad');if(!K.caught)gk.set(r=='save'?'dive':'hug');pop({save:pick(['SAVED!','DENIED!','BLOCKED!']),wall:'OFF THE WALL!',post:'OFF THE POST!',over:'TOO HIGH!',wide:'JUST WIDE!'}[r]||'MISSED!','red',[]);r=='post'?SFX.cheer(.3):SFX.ooh();if(K.boss&&r!='wall')say(rival.name,me.id=='e'?pick(['Not today, kiddo!','The beard sees all!','Close one, E!']):pick(['Haha! Too slow, Dad!','Nope!','Nice try, Nate Daddy!']),2)}
  wallTalk(r);hud();K.endT=0;const fancy=r=='goal'&&(K.top||K.boss||K.ringed&&Math.abs(K.bend)>1);K.fancy=fancy;K.fanCut=K.top&&!K.boss&&Math.random()<.5}
function reactPose(){const u=K.ft-K.react,gk=K.gk;if(K.res=='goal'){const d=Math.floor(u*(K.boss?5:4))%2;hero.face=!K.cut&&u>.25?1:-1;hero.set(K.boss||K.top?d?'dance1':'dance2':d?'joy1':'joy2');if(u>1)gk.set('sad');wall.forEach(w=>{if(w.id&&!w.hit&&u>.25){w.face=1;w.y=0;w.set('sad')}})}else{hero.set(u>.15?'sad':'watch');if(!K.caught&&u>.9)gk.set(Math.floor(u*4)%2?'joy1':'joy2');wall.forEach((w,i)=>{if(w.on&&u>.7&&!w.hit){w.face=1;w.set(Math.floor(u*4+i)%2?'joy1':'joy2');if(w.id&&!still)w.y=Math.abs(Math.sin(u*7+i*1.5))*.2}})}}

// ---------- recording and replays
const snapA=a=>a.on?[a.x,a.y,a.z,a.roll,a.face,a.pa]:0,putA=(a,s)=>{a.on=!!s;if(s)[a.x,a.y,a.z,a.roll,a.face,a.pa]=s};
function record(){if(K.ft<K.tf+.5)rec.push({t:K.ft,b:ball.p.clone(),q:ball.mesh.quaternion.clone(),h:snapA(hero),g:snapA(K.gk),w:wall.map(snapA)})}
function startReplay(){if(rec.length<20)return next();wipe(()=>{G.st='replay';const c=Math.random()<.5?0:1;replay={t:K.tf*.28,c};RB.pts=[];NET.hits=[];$('#rep').className='on';$('#pop').innerHTML='';SFX.fire()})}
function stepReplay(dt){const r=replay,near=rec[0]&&r.t>K.tf*.8&&r.t<K.tf+.05;r.t+=dt*(near?.22:.55);let i=rec.findIndex(f=>f.t>=r.t);if(i<0){if(!r.out){r.out=1;wipe(next)}i=rec.length-1}const f=rec[i];ball.p.copy(f.b);ball.mesh.quaternion.copy(f.q);putA(hero,f.h);putA(K.gk,f.g);wall.forEach((w,j)=>putA(w,f.w[j]));if(r.li!=i){r.li=i;RB.pts.push(f.b.clone());if(RB.pts.length>RB.n)RB.pts.shift()}if(!r.net&&f.t>K.tf+.06){r.net=1;netHit(f.b,1);SFX.net()}
  const s=Math.sign(K.T.x)||1,C=W.cam;if(r.c==0){const u=clamp(r.t/K.tf,0,1.2);C.position.set(s*(GOAL.w/2+2.6-u*.8),1+u*.5,5.6-u*1.4);C.lookAt(lerp(ball.p.x,s*2.4,.35),lerp(ball.p.y,1.6,.3),Math.min(ball.p.z*.6,4))}else{C.position.set(-s*1.2,4.1-clamp(r.t/K.tf,0,1)*.6,-4.5);C.lookAt(lerp(ball.p.x,0,.3),Math.max(.6,ball.p.y*.7),ball.p.z*.75+1)}C.fov=W.w<W.h?66:54;C.updateProjectionMatrix()}
function wipe(fn){const w=$('#wipe');w.className='';void w.offsetWidth;w.className='go';clearTimeout(after);after=setTimeout(fn,300)}
function next(){if(W.cam.fov!=W.fov){W.cam.fov=W.fov;W.cam.updateProjectionMatrix()}$('#rep').className='';if(G.balls<=0)return gameOver();if(K.res=='goal'){const was=venueI();G.n++;if(venueI()!=was){enterVenue();return}setupKick()}else setupKick()}

// ---------- camera
function camAim(hard){const back=6,ph=W.w<W.h?2.6:2.35,p=V3(K.bx,ph,K.bz).addScaledVector(K.fwd,-back).addScaledVector(K.right,-.12),H=W.w<W.h?.4:.22,tilt=Math.atan(Math.tan(W.fov*.00873)*(1-2*H)),l=p.clone().addScaledVector(K.fwd,30);l.y=p.y-Math.tan(tilt)*30;K.cp=p;K.cl=l;if(hard){cam.p.copy(p).add(V3(0,1.2,5));cam.l.copy(l)}}
function camStep(dt){const C=W.cam;if(G.st=='title'||G.st=='venue'||G.st=='over'||replay)return;let p=K.cp,l=K.cl,r=5;if((K.state=='live'||K.state=='after')&&G.st=='fly'){const b=ball.p,u=clamp(K.ft/K.tf,0,1);
   if(K.res=='goal'&&K.ft-K.react>.75&&(K.boss||K.top)){const a=(K.ft-K.react)*.5;p=V3(hero.x,0,hero.z).addScaledVector(K.fwd,3.3).addScaledVector(K.right,Math.sin(a)*1.3);p.y=1.35;l=V3(hero.x,1.1,hero.z);if(K.fanCut){const s=Math.sign(ball.p.x)||1;p=V3(s*5.15+Math.sin(a)*.2,2.1,1.1);l=V3(s*5.1,1.9,-5.4)}if(!K.cut){K.cut=1;cam.p.copy(p);cam.l.copy(l);K.fanCut?confetti(p.x,0,-3.6,90,8):[-1.3,1.3].forEach(q=>confetti(hero.x+K.right.x*q,.2,hero.z+K.right.z*q,60,8));SFX.star(4)}r=6}
   else if(K.wallCut&&K.ft-K.react>(K.res=='wall'?.3:.8)){const a=wall[0],b=wall[1];l=V3((a.x+b.x)/2,.95,K.wz);p=l.clone().addScaledVector(K.fwd,-4.9).addScaledVector(K.right,.3);p.y=1.45;if(!K.cut&&K.res=='goal'){K.cut=1;cam.p.copy(p);cam.l.copy(l)}r=4}
   else{const e=ease(K.res=='wall'?Math.min(u,K.react/K.tf):u);p=K.cp.clone().addScaledVector(K.fwd,e*(K.bz*.5)).addScaledVector(K.right,K.bend*e*.25+e*.5);p.y=lerp(K.cp.y,3.5,e);l=K.cl.clone().lerp(V3(clamp(b.x,-5,5)*.55,lerp(1.5,b.y,.3),0),e*.75);r=7}}
  const fd=K.state=='live'||K.state=='after'?clamp((Math.hypot(cam.p.x-hero.x,cam.p.z-hero.z)-3.2)/1.9,0,1):1;hero.fade=K.cut?1:fd;const q=1-Math.exp(-dt*r);cam.p.lerp(p,q);cam.l.lerp(l,q);C.position.copy(cam.p);C.position.x+=Math.sin(W.t*.7)*.025;C.position.y+=Math.sin(W.t*.9)*.02;if(G.shake>0&&!still){C.position.x+=rand(-1,1)*G.shake*.3;C.position.y+=rand(-1,1)*G.shake*.3;G.shake=Math.max(0,G.shake-dt*.9)}C.lookAt(cam.l)}
function flyCam(dt){const C=W.cam,t=G.t;if(G.st=='title'){const a=Math.sin(t*.16)*.5;const d=W.w<W.h?6.1:5,y=W.w<W.h?1.75:1.15;C.position.set(Math.sin(a*.7)*d,1.3+Math.sin(t*.4)*.12,hero.z+Math.cos(a*.7)*d);C.lookAt(W.w<W.h?.06:-1.1,y,hero.z-.2)}else{const u=ease(clamp(t/2.7,0,1)),a=lerp(1.15,0,u);C.position.set(Math.sin(a)*34,lerp(13,2.7,u),lerp(16,28,u)*Math.cos(a*.6)+4);C.lookAt(0,lerp(3,1.4,u),lerp(6,0,u))}}

// ---------- flow
function useVenue(i){setVenue(i);dropTex('w');const v=W.venue;wall.forEach((w,k)=>{if(k>1)w.who=teammate(v.kit,k)});dropTex('k');keeper.who=WHO[v.keeper];SFX.music(2,v.key)}
function enterVenue(){const go=()=>{useVenue(venueI());const v=W.venue;G.st='venue';G.t=0;setupKick(1);G.st='venue';$('#ui').className='';$('#vn').textContent=lap()?'Legend round '+(Math.floor(G.n/CFG.perVenue)+1):'Round '+(Math.floor(G.n/CFG.perVenue)+1);$('#vt').textContent=v.name;$('#vk').textContent=`${v.kname}: “${v.line}”`;$('#vf').textContent=`In the wall: ${nm('chris')} and ${nm('blaze')} · Front row: ${nm('juniper')}, ${nm('sparky')}, ${nm('pixie')} and ${nm('maple')}`;$('#venue').className='on';W.hype=.7;SFX.cheer(1);SFX.whistle();keeper.set('ready')};G.n?wipe(go):go()}
function startPlay(){$('#venue').className='';$('#ui').className='on';G.st='aim';camAim();cam.p.copy(W.cam.position);cam.l.set(0,1.4,0);hud();if(hint)tip('Swipe to the corner. Curve it to bend!')}
function newRun(){G.start=(save.runs||0)%5;save.runs=(save.runs||0)+1; // each run opens in the next stadium
  Object.assign(G,{n:G.from||0,score:0,balls:CFG.balls,streak:0,banked:false,stats:{goals:0,tops:0,fast:0,best:0,boss:0}});$('#title').className='gone';$('#over').hidden=true;skinBall(save.ball);enterVenue()}
function toTitle(){G.st='title';G.t=0;useVenue((save.runs||0)%5);SFX.music(1,0);RING.on=false;RB.pts=[];wall.forEach(w=>w.on=false);keeper.on=false;hero.on=rival.on=true;for(const a of[hero,rival]){a.roll=a.y=0;a.face=1;a.fade=1}hero.x=-.72;hero.z=9;rival.x=.85;rival.z=8.6;ball.p.set(.05,BR,9.7);W.tuft.position.set(0,0,10);$('#title').className='';$('#ui').className='';$('#over').hidden=true;
  $('#best').innerHTML=[me.best?`Your best ${me.best.toLocaleString()}`:'',me.rival.best?`${esc(me.rival.name)} ${me.rival.best.toLocaleString()}`:''].filter(Boolean).map(s=>`<span>${s}</span>`).join('')}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const starsFor=s=>CFG.stars.reduce((a,v,i)=>s>=v?i+1:a,1);
// report a run once, whether it ended or the player left partway
async function bank(){if(G.banked)return{earned:0,bonus:[]};G.banked=true;const S=G.stats,n=starsFor(G.score),sc=G.score,prev=me.best||0;save.fast=Math.max(save.fast,S.fast);persist();const r=await EG.score(sc,n,sc.toLocaleString()+' pts').catch(()=>null)||{earned:n,bonus:[],newBest:sc>prev};me.best=Math.max(prev,r.best||sc);
  EG.stat('tops',save.tops,{name:'Top corners (all time)'});EG.stat('goals',save.goals,{name:'Goals (all time)'});if(S.fast)EG.stat('fast',S.fast,{name:'Fastest shot',label:S.fast+' mph'});EG.stat('run',S.goals,{name:'Most goals in a run'});return r}
async function leaveRun(){clearTimeout(after);if(G.stats&&G.score>0&&G.st!='over'&&G.st!='title')await bank();if(!me.solo)return EG.exit();$('#rep').className=$('#venue').className=$('#say').className=$('#tip').className='';$('#pop').innerHTML='';replay=null;sw=null;W.cam.fov=W.fov;W.cam.updateProjectionMatrix();toTitle()}
async function gameOver(){G.st='over';G.t=0;$('#ui').className='';SFX.music(1,W.venue.key);const S=G.stats,n=starsFor(G.score),sc=G.score;hero.on=true;const r=await bank();if(G.st!='over')return;
  $('#ot').textContent=r.beatRival?`You beat ${me.rival.name}!`:r.newBest&&sc?'New best!':sc>=CFG.stars[3]?'What a run!':sc>=CFG.stars[1]?'Nice kicking!':'Good try!';$('#os').textContent='0';
  const bs=(r.bonus||[]).reduce((a,b)=>a+b.n,0);$('#od').innerHTML=`<b>+${r.earned} star${r.earned==1?'':'s'}</b>`+(r.bonus||[]).map(b=>` · +${b.n} ${esc(b.why)}`).join('');$('#st').innerHTML=[[S.goals,S.goals==1?'goal':'goals'],[S.tops,S.tops==1?'top corner':'top corners'],[S.fast?S.fast+' mph':'–','fastest']].map(a=>`<div><b>${a[0]}</b>${a[1]}</div>`).join('');
  const rb=me.rival.best||0,nx=CFG.stars[n];$('#duel').textContent=rb?(sc>rb?`You're ${(sc-rb).toLocaleString()} ahead of ${me.rival.name}!`:`${(rb-sc+1).toLocaleString()} more to beat ${me.rival.name}`):nx?`${(nx-sc).toLocaleString()} more for ${n+1} stars`:'';
  const un=CFG.balls3.find(b=>b[1]&&b[1]>save.goals-S.goals&&b[1]<=save.goals);if(un)$('#duel').textContent=`New ball unlocked: ${un[0]}!`;
  const star='<svg viewBox="0 0 24 24"><path d="M12 2l3 6.500l7 .9l-5.200 4.800l1.400 7l-6.200 -3.500l-6.200 3.500l1.400 -7l-5.200 -4.800l7 -.9z"/></svg>';$('#stars').innerHTML=star.repeat(5);$('#over').hidden=false;
  const t0=performance.now();(function c(){const u=clamp((performance.now()-t0)/900,0,1);$('#os').textContent=Math.round(sc*ease(u)).toLocaleString();if(u<1)requestAnimationFrame(c)})();for(let i=0;i<n;i++)setTimeout(()=>{const s=$('#stars').children[i];s&&s.classList.add('on');SFX.star(i);if(i==4||r.newBest&&i==n-1)confetti(W.cam.position.x,W.cam.position.y-1,W.cam.position.z-6,160,8)},350+i*260)}
const persist=()=>EG.save({...save});

// ---------- HUD
function hud(){const s=$('#score'),t=G.score.toLocaleString();if(s.textContent!=t){s.textContent=t;s.className='';void s.offsetWidth;s.className='b'}
  const rb=me.rival.best||0,mb=me.best||0,tg=rb>G.score?[me.rival.name,rb]:mb>G.score?['Your best',mb]:null,be=$('#beat');be.textContent=tg?`${tg[0]} ${tg[1].toLocaleString()}`:G.score&&(rb||mb)?'New high score!':`Kick ${G.n+1}`;be.className=!tg&&G.score&&(rb||mb)?'w':'';
  const m=Math.max(CFG.balls,G.balls);$('#balls').innerHTML=Array.from({length:m},(_,i)=>`<i class="${i<G.balls?'':'x'+(i==G.balls&&K.done&&K.res!='goal'?' pop':'')}"></i>`).join('');
  const c=G.n%CFG.perVenue;$('#pips').innerHTML=Array.from({length:CFG.perVenue},(_,i)=>{const b=i==CFG.perVenue-1;return`<i class="${b?'r ':''}${i<c||i==c&&K.res=='goal'?'d':i==c?'c':''}"${b?` style="background-image:url(${G.face})"`:''}></i>`}).join('');
  const u=$('#mult'),x=G.streak>1?'x'+G.streak:'';if(u.textContent!=x){u.textContent=x;u.className='';void u.offsetWidth;u.className='b'}}
function pop(t,c,L){$('#pop').innerHTML=`<div class="${c}">${esc(t)}</div><ul>${L.map((l,i)=>`<li style="animation-delay:${.15+i*.09}s">${l}</li>`).join('')}</ul>`}
let sayT,tipT;function say(n,t,s,c=''){const e=$('#say');e.innerHTML='<b></b>';e.firstChild.textContent=n;e.append(t);e.className='on '+c;clearTimeout(sayT);sayT=setTimeout(()=>e.className='',s*1000)}
function tip(t,s){const e=$('#tip');if(t)e.textContent=t;e.className=t?'on':'';clearTimeout(tipT);if(s)tipT=setTimeout(()=>e.className='',s*1000)}

// ---------- swipe
const scr=p=>{const q=p.clone().project(W.cam);return[(q.x+1)/2*W.w,(1-q.y)/2*W.h]};
function toGoal(x,y){const r=V3(x/W.w*2-1,1-y/W.h*2,.5).unproject(W.cam).sub(W.cam.position).normalize();if(r.z>-.01)return null;return W.cam.position.clone().addScaledVector(r,-W.cam.position.z/r.z)}
function readSwipe(P){const[bx,by]=scr(ball.p),e=P[P.length-1],s=P[0],ox=bx-s.x,oy=by-s.y;let ex=e.x+ox*.0,ey=e.y;const dx=ex-bx,dy=ey-by,len=Math.hypot(e.x-s.x,e.y-s.y);if(len<W.h*.09||dy>-W.h*.06)return null;
  let i0=0;while(i0<P.length-2&&Math.hypot(P[i0+1].x-s.x,P[i0+1].y-s.y)<8)i0++;const dur=Math.max(40,e.t-P[i0].t),sp=len/W.h/(dur/1000);
  // how far the swipe bows away from a straight line
  let dev=0;const cx=e.x-s.x,cy=e.y-s.y;for(const q of P){const d=((q.x-s.x)*-cy+(q.y-s.y)*cx)/len;if(Math.abs(d)>Math.abs(dev))dev=d}
  const D=Math.hypot(K.bx,K.bz);let bend=clamp(dev/len*D*.62,-3.6,3.6);if(Math.abs(bend)<.22)bend=0;
  const tf=clamp(1.22-(sp-.6)*.22,.66,1.22)*(D/20)**.5;
  const base=scr(V3(0,0,0))[1];let T=ey<base?toGoal(ex,ey):null;
  if(!T){ // short flick: carry the line on to the goal, faster flicks fly higher
    const gy=scr(V3(0,clamp(.5+(sp-.5)*.85,.4,2.5),0))[1],k=(gy-by)/dy;T=toGoal(bx+dx*k,gy)}
  if(!T)return null;T.set(clamp(T.x,-GOAL.w/2-3,GOAL.w/2+3),clamp(T.y,BR,5.5),0);return{T,tf,bend}}
const cv=$('#gl');
cv.addEventListener('pointerdown',e=>{SFX.init();if(G.st=='replay'&&!replay.out){replay.out=1;wipe(next);return}if(G.st=='venue'&&G.t>.5){G.t=9;return}if(G.st=='fly'&&K.done&&K.endT>.7){K.endT=99;return}if(G.st!='aim'||sw&&!sw.done&&!e.isPrimary)return;if(e.clientY<W.h*.3)return;sw={id:e.pointerId,P:[{x:e.clientX,y:e.clientY,t:e.timeStamp}]};try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(!sw||e.pointerId!=sw.id||sw.done)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])sw.P.push({x:q.clientX,y:q.clientY,t:q.timeStamp});const l=sw.P[sw.P.length-1];if(l.y<W.h*.1)endSwipe()});
function endSwipe(){if(!sw||sw.done)return;sw.done=W.t;const s=G.st=='aim'&&sw.P.length>2&&readSwipe(sw.P);if(s)shoot(s.T,s.tf,s.bend);else if(G.st=='aim'&&sw.P.length>2)tip('Swipe up toward the goal!',1.5)}
cv.addEventListener('pointerup',e=>{if(sw&&e.pointerId==sw.id){const l=sw.P[sw.P.length-1];if(e.timeStamp-l.t<120)endSwipe();else{l.t=Math.max(l.t,e.timeStamp-120);endSwipe()}if(!sw.done)sw=null}});cv.addEventListener('pointercancel',()=>sw=null);
function drawInk(){const c=ink,d=W.gl.getPixelRatio();c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W.w,W.h);
  const line=(P,a)=>{if(P.length<2)return;c.lineCap=c.lineJoin='round';const n=P.length;for(const[w,col]of[[20,'#231a3a'],[13,'#ffd23f'],[5,'#fff']]){c.strokeStyle=col;for(let i=1;i<n;i++){c.globalAlpha=a;c.lineWidth=w*(.25+.75*i/n);c.beginPath();c.moveTo(P[i-1].x,P[i-1].y);c.lineTo(P[i].x,P[i].y);c.stroke()}}c.globalAlpha=1};
  if(sw){const a=sw.done?1-(W.t-sw.done)*4:1;if(a<=0)sw=null;else line(sw.P.slice(-60),a)}
  if(hint&&G.st=='aim'&&!sw){const u=(K.t%2.2)/1.5,[bx,by]=scr(ball.p),[gx,gy]=scr(V3(-2.9,2.3,0)),P=[];for(let i=0;i<=24;i++){const s=i/24*ease(clamp(u,0,1));P.push({x:lerp(bx,gx,s)-Math.sin(s*Math.PI)*W.w*.15,y:lerp(by,gy,s)})}line(P,u>1?clamp(1-(u-1)*3,0,1)*.8:.8);const h=P[24];c.globalAlpha=u>1?clamp(1-(u-1)*3,0,1):1;c.save();c.translate(h.x-10,h.y-4);c.scale(.62,.62);Kit(c,3.4).p('M10 4q7 -6 12 1l8 34q5 -6 11 -2q4 -4 10 0q6 -3 10 3q8 26 -2 44h-34q-16 -18 -22 -30q0 -8 9 -4l8 8z','#fff',5);c.restore();c.globalAlpha=1}}

// ---------- main loop
let last=0;
function tickGame(dt){G.t+=dt;W.hype=Math.max(G.st=='title'||G.st=='venue'?.45:.12,W.hype-dt*.28);
  if(G.st=='title'){const u=Math.floor(G.t*3)%16;hero.set(u<2?'joy1':u==8?'dance1':u==9?'dance2':'hips');rival.set(u==5||u==7?'dance2':u==6?'dance1':u>11&&u<14?'joy2':'hips');hero.sq=1+Math.sin(G.t*4)*.012;rival.sq=1+Math.sin(G.t*4+1)*.012;flyCam(dt)}
  else if(G.st=='venue'){K.t+=dt;keeper.set(Math.sin(G.t*6)>0?'ready':'ready2');wall.forEach(w=>w.set('guard'));flyCam(dt);if(G.t>3.3)startPlay()}
  else if(G.st=='aim'||G.st=='fly'){
    if(K.state=='live'&&!K.done){const r=K.tf-K.ft;K.slow=r<.2&&Math.abs(K.T.x)<GOAL.w/2+.4&&K.T.y<GOAL.h+.5;G.scale=K.slow?.42:1}else G.scale=lerp(G.scale,1,1-Math.exp(-dt*5));
    let s=dt*G.scale;while(s>0){const h=Math.min(s,1/120);step(h);s-=h;if(K.state=='live'||K.state=='after')record()}
    if(K.done){reactPose();K.endT+=dt;const w=K.res=='goal'?K.fancy?K.boss||K.top?2.9:1.5:K.wallCut?2.3:1.45:K.wallCut?1.9:1.5;if(K.endT>w){K.endT=-99;K.fancy&&!K.noRep?startReplay():fast(next)}}}
  else if(G.st=='replay')stepReplay(dt);else if(G.st=='over'){const a=G.t*.07;W.cam.position.set(Math.sin(a)*15,8.5,20+Math.cos(a)*13);W.cam.lookAt(0,2.5,4);hero.fade=1}
  camStep(dt)}
const fast=fn=>fn();
function frame(t){requestAnimationFrame(frame);if(G.paused||G.manual)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;perf(dt);tickGame(dt);render(dt)}
function render(dt){familyStep();for(const a of[hero,rival,keeper,...wall,...pals])a.draw();drawWorld(dt);drawInk()}
let pf=0,pn=0;function perf(dt){pf+=dt;if(++pn==90){if(pf/90>.027&&(W.dpr||2)>1){W.dpr=(W.dpr||2)-.35;size()}pf=pn=0}} // slow phone: soften a little to stay smooth
function size(){const w=innerWidth,h=innerHeight;sizeWorld(w,h);const c=$('#ink'),d=W.gl.getPixelRatio();c.width=w*d;c.height=h*d;if(K.fwd)camAim()}

function logo(){const L=(t,y,s,c,d)=>`<g><text x="250" y="${y}" font-size="${s}" text-anchor="middle" font-family="Lilita One" stroke="#231a3a" stroke-width="30" stroke-linejoin="round" fill="#231a3a" transform="translate(0 9)">${t}</text><text x="250" y="${y}" font-size="${s}" text-anchor="middle" font-family="Lilita One" stroke="#231a3a" stroke-width="24" stroke-linejoin="round" paint-order="stroke" fill="url(#${c})">${t}</text></g>`;
  $('#logo').innerHTML=`<svg viewBox="0 0 500 270" role="img" aria-label="Top Corner"><defs><linearGradient id="a" x2="0" y2="1"><stop offset=".5" stop-color="#fff"/><stop offset=".5" stop-color="#cfe4ff"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop offset=".52" stop-color="#ffe06a"/><stop offset=".52" stop-color="#ffb01f"/></linearGradient><pattern id="n" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0h18M0 0v18" stroke="#fff" stroke-width="2.5" fill="none" opacity=".75"/></pattern></defs>
  <g><path d="M60 250V30H448V250" fill="url(#n)" stroke="#231a3a" stroke-width="26" stroke-linejoin="round"/><path d="M60 250V30H448V250" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/></g>${L('TOP',128,118,'a')}${L('CORNER',232,118,'b')}<g><path d="M262 70Q350 12 412 52" stroke="#231a3a" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M262 70Q350 12 412 52" stroke="#ff5a1f" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M300 52Q360 22 412 52" stroke="#ffd23f" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="420" cy="58" r="33" fill="#fff" stroke="#231a3a" stroke-width="7"/><path d="M420 44l14 10l-5 16h-18l-5 -16z" fill="#231a3a"/><path d="M420 44v-17M434 54l16 -6M429 70l10 14M411 70l-10 14M406 54l-16 -6" stroke="#231a3a" stroke-width="5"/></g></svg>`}
function locker(){$('#lg').textContent=`${save.goals} goal${save.goals==1?'':'s'} scored so far`;const g=$('#grid');g.innerHTML='';CFG.balls3.forEach(([n,need],i)=>{const b=document.createElement('button'),ok=save.goals>=need;b.disabled=!ok;if(save.ball==i)b.className='sel';b.append(ballPic(i),n);const s=document.createElement('small');s.textContent=ok?save.ball==i?'Kicking':'':need+' goals';b.append(s);b.onclick=()=>{save.ball=i;skinBall(i);persist();SFX.tap();locker()};g.append(b)});$('#locker').hidden=false}
const pics={};function ballPic(i){if(!pics[i]){const c=pics[i]=canvas2(112,112,()=>{}),src=(ball.tex[i]=ball.tex[i]||ballTex(i)).image,S=src.getContext('2d').getImageData(0,0,src.width,src.height),g=c.getContext('2d'),im=g.createImageData(112,112);for(let y=0;y<112;y++)for(let x=0;x<112;x++){const a=(x-55.5)/50,b=(55.5-y)/50,r=a*a+b*b,o=(y*112+x)*4;if(r>1.1)continue;if(r>.9){im.data.set([35,26,58,255],o);continue}const z=Math.sqrt(1-r),th=Math.acos(b*.9+z*.43),ph=Math.atan2(z*.9-b*.43,-a),u=((ph/6.2832+1)%1*src.width)|0,v=(th/Math.PI*src.height)|0,q=(v*src.width+u)*4,k=a-b>.55?.78:1;im.data.set([S.data[q]*k,S.data[q+1]*k,S.data[q+2]*k,255],o)}g.putImageData(im,0,0)}return pics[i]}
function cast(){const other=me.id=='e'?'nate':'e';for(const a of[hero,rival,keeper,...wall])a&&a.kill();texCache.forEach(t=>t.dispose());texCache.clear();WHO[other]={...WHO[other],glove:'#ff9a1f'};const h={...WHO[me.id]};delete h.glove;hero=new Actor('h',h,me.id=='nate'?1.12:1,2.6);rival=new Actor('r',WHO[other],other=='nate'?1.2:1.12,2.2);rival.name=me.rival.name;keeper=new Actor('k',WHO.tilly,1.17,1.7);wall=[new Pal('chris',1.02),new Pal('blaze',1.02),...[2,3,4].map(i=>new Actor('w'+i,WHO.tilly,1.04,1.5))];Object.assign(wall[0],{tall:1.84});Object.assign(wall[1],{tall:1.52,hop:.8}); // Blaze is shorter, so he jumps higher
  wall[0].tag();wall[1].tag();
  G.face=canvas2(72,72,g=>{g.scale(.84,.84);g.translate(-7,2);head(Kit(g,3.2),WHO[other],false,'focus')}).toDataURL()}
async function boot(){me=await EG.ready();Object.assign(save,me.save||{});await Promise.all(['400 20px "Lilita One"','800 16px Nunito','900 16px Nunito'].map(f=>document.fonts.load(f))).catch(()=>{});
  try{initWorld(cv)}catch(e){$('#load').textContent='This device could not start 3D graphics.';return}
  cast();gatherFamily();logo();size();skinBall(save.ball);toTitle();addEventListener('resize',size);
  const on=(s,f)=>$(s).onclick=()=>{SFX.init();SFX.tap();f()};on('#play',newRun);on('#again',newRun);on('#quit',()=>me.solo?toTitle():EG.exit());on('#back',leaveRun);on('#lock',locker);on('#lc',()=>$('#locker').hidden=true);$('#snd').onclick=()=>{SFX.init();$('#snd').classList.toggle('off',!SFX.toggle())};
  if(me.solo){$('#quit').textContent='Main menu';const b=$('#swap');b.hidden=false;const lab=()=>b.textContent='Play as '+me.rival.name;lab();on('#swap',()=>{const a=me.id,n=me.name;me.id=me.rival.id;me.name=me.rival.name;me.rival.id=a;me.rival.name=n;cast();toTitle();lab()})}
  else{const b=$('#swap');b.hidden=false;b.textContent='Back to the island';on('#swap',()=>EG.exit())}
  EG.onPause(()=>{G.paused=true;SFX.pause(true)},()=>{G.paused=false;last=performance.now();SFX.pause(false)});
  render(0);$('#load').className='gone';requestAnimationFrame(frame)}
boot();
