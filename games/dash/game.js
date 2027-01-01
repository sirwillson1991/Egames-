// Rules and physics. No drawing in here.
// ---- EASY TO ADJUST -------------------------------------------------
const TUNE={
 pts:{tower:10,gem:5,ring:10,close:5,smash:15,bat:20,hit:50,boss:300,realm:100},
 dashTime:2.5,towersPerRealm:10};
// stars: score needed for 1, 2, 3, 4 and 5 stars. mult: points multiplier. speed: [start, top], ramp: gain per tower. gap: [first, tightest], squeeze: per tower.
// haz: how often bats, lava, lightning and meteors turn up. mix: they also turn up in later worlds.
// move: 0 = towers slide only in ice and star worlds, 1 = every other tower everywhere, 2 = every tower.
const MODES={
 easy:{n:'Easy',s:'A friendly first flight',stars:[0,200,600,1400,2800],mult:1,hearts:3,gemsForDash:18,speed:[150,238],speedRamp:1.15,gap:[218,156],gapRamp:.95,spacing:272,haz:1,mix:0,move:0,bossHp:0,shot:1,rest:0},
 medium:{n:'Medium',s:'Double points. Towers slide.',stars:[0,250,800,1800,3400],mult:2,hearts:3,gemsForDash:20,speed:[176,268],speedRamp:1.4,gap:[186,138],gapRamp:1,spacing:268,haz:1.3,mix:1,move:1,bossHp:1,shot:1.14,rest:.15},
 hard:{n:'Hard',s:'Triple points. Two hearts.',stars:[0,300,900,2000,4000],mult:3,hearts:2,gemsForDash:22,speed:[200,300],speedRamp:1.7,gap:[164,124],gapRamp:1,spacing:268,haz:1.6,mix:1,move:2,bossHp:1,shot:1.4,rest:.3}};
// ----------------------------------------------------------------------
const BASE={...TUNE.pts};function setMode(m){G.diff=MODES[m]?m:'easy';Object.assign(TUNE,MODES[G.diff]);for(const k in BASE)TUNE.pts[k]=BASE[k]*TUNE.mult}
const starsFor=s=>{let n=1;TUNE.stars.forEach((v,i)=>{if(s>=v)n=Math.max(n,i+1)});return n};
const DS=.68;let VW=360; // dragon draw scale, visible width in world units
const G={mode:'menu',t:0,sx:0,y:280,vy:0,tf:9,hp:3,score:0,towers:0,gems:0,fuel:0,streak:0,inv:0,dash:0,held:0,hold:0,realm:0,lap:0,obs:[],fx:[],pop:[],yh:[],shake:0,flash:0,slow:1,off:0,boss:null,title:0,rider:'hero',dragon:'cinder',rival:null,msg:null,ev:[]};
setMode('easy');
const say=(n,x)=>G.ev.push([n,x]);                     // sounds for the front end to play
const pop=(s,x,y,c='#fff',z=20)=>G.pop.push({s,x,y,c,z,t:0});
const fx=o=>{if(G.fx.length<(still?90:280))G.fx.push({t:0,l:.6,vx:0,vy:0,g:0,r:5,a:0,va:0,...o})};
const burst=(x,y,n,c,v=160,r=6,l=.6)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,s=v*(.3+Math.random()*.7);fx({k:'glow',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:Array.isArray(c)?c[i%c.length]:c,r:r*(.5+Math.random()),l:l*(.6+Math.random()*.6)})}};
const score=n=>{G.score+=n};
const dxs=()=>VW*(VW>520?.24:.27)+G.off;                // dragon's place on screen
const note=(a,b,l=2.2,c='#ffe56a')=>G.msg={a,b,l,t:0,c};

function newRun(){Object.assign(G,{mode:'play',sx:0,y:270,vy:0,tf:9,hp:TUNE.hearts,score:0,towers:0,gems:0,fuel:0,streak:0,inv:0,dash:0,held:0,hold:0,realm:0,lap:0,obs:[],fx:[],pop:[],shake:0,flash:0,slow:1,off:0,boss:null,bossDone:-1,msg:null,started:0,dead:0,made:0,inRealm:0,nextX:VW+250,last:280,beat:0,smashed:0,portalOut:0,passedRival:0,cleared:0,bosses:0,sinceHeart:0});
  note(REALMS[0].n,G.diff=='easy'?'Tap to flap. Hold to glide.':TUNE.n+'! '+(TUNE.mult==3?'Triple':'Double')+' points',3)}
const level=()=>G.lap*60+G.realm*10+G.inRealm;
const speed=()=>Math.min(TUNE.speed[1],TUNE.speed[0]+G.towers*TUNE.speedRamp)*(G.dash>0?2.7*Math.min(1,G.dash/.35+.35):1)*(G.boss?.8:1);
const gems=(x0,y0,x1,y1,n,arc=0)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;G.obs.push({k:'gem',x:lerp(x0,x1,t),y:lerp(y0,y1,ease(t))-Math.sin(t*Math.PI)*arc,ph:i})}};
function spawn(){const R=REALMS[G.realm],n=G.inRealm,L=G.made,S=TUNE.spacing,x=G.nextX,hard=G.lap>0,has=i=>hard||G.realm==i||(TUNE.mix&&i<G.realm);
  if(n>=TUNE.towersPerRealm){ // end of the realm: a boss every second realm, then the gate
    if(G.realm%2==1&&G.bossDone!=G.lap*6+G.realm){if(!G.obs.some(o=>o.k=='tower'&&o.x>G.sx-40)){G.bossDone=G.lap*6+G.realm;const hp=Math.min(4,Math.min(3,1+(G.realm>>1)+G.lap)+TUNE.bossHp);G.boss={t:0,x:VW+190,y:280,hp,max:hp,st:'in',w:0,vol:0,shots:[],hurt:0,mouth:0,wing:0};note('Vexwing!','Grab gems, then dash right through him',3,'#ff6a8a');say('roar');G.nextX=G.sx+VW+60;if(G.hp<TUNE.hearts)G.obs.push({k:'heart',x:G.sx+VW+30,y:300})}return}
    G.obs.push({k:'portal',x:x+40,y:285});gems(x-S*.62,G.last,x-10,285,4);G.nextX=1e9;return}
  const gap=Math.max(TUNE.gap[1],TUNE.gap[0]-L*TUNE.gapRamp),lo=gap/2+74,hi=GY-gap/2-92;let c=clamp(G.last+(Math.random()*2-1)*(120+Math.min(70,L*3)),lo,hi);if(L==0)c=285;if(Math.abs(c-G.last)<26&&L>1)c=clamp(c+(c>(lo+hi)/2?-60:60),lo,hi);
  const mv=(has(3)||has(5)||TUNE.move)&&n>1&&(TUNE.move==2||n%2==0)?30+Math.min(16,L*.3):0;
  const T={k:'tower',short:GY-c-gap/2-mv<128,x,c,gap,v:n%3,mv,ph:Math.random()*6,pass:0,near:99,top:c-gap/2,bot:c+gap/2};G.obs.push(T);
  if(G.rival&&G.rival.t>2&&L==G.rival.t)G.obs.push({k:'mark',x:x-S/2,y:clamp((G.last+c)/2-20,120,420)});
  if(L>0){const px=x-S;if(n%2||L<3)gems(px+46,G.last,x-46,c,4,Math.random()<.5?24:-10);else gems(px+70,G.last,x-70,c,3)}
  if(n%3==2)G.obs.push({k:'ring',x,y:c,T,r:36});else G.obs.push({k:'gem',x,y:c,T,ph:0});
  const mid=x-S/2,my=(G.last+c)/2,pool=[1,2,4,5].filter(has),kind=n>1&&pool.length&&Math.random()<.57*TUNE.haz?pool[Math.random()*pool.length|0]:0;
  if(kind==1)G.obs.push({k:'bat',x:mid+30,y0:my+(Math.random()<.5?-95:95),y:my,a:26,ph:Math.random()*6});
  else if(kind==2)G.obs.push({k:'lava',x:mid,y:GY+30,h:120+Math.random()*130,t:-Math.random()*.7,per:2.3});
  else if(kind==4)G.obs.push({k:'cloud',x:mid,y:46,len:90+Math.random()*90,t:Math.random()*1.2});
  else if(kind==5)G.obs.push({k:'meteor',x:mid+190,y:-40,vx:-95,vy:190,on:0});
  G.sinceHeart++;if(G.sinceHeart>11&&G.hp<TUNE.hearts){G.sinceHeart=0;G.obs.push({k:'heart',x:mid,y:clamp(my+(my>280?-60:60),70,480)})}
  G.last=c;G.nextX+=S;G.inRealm++;G.made++}
function flap(){if(G.mode!='play'||G.dead)return;G.started=1;G.vy=-335;G.tf=0;G.held=1;G.hold=0;say('flap');for(let i=0;i<3;i++)fx({k:'puff',x:G.sx+dxs()-12-i*6,y:G.y+10,vx:-20,vy:70+i*20,r:6,l:.35,c:'#ffffff'})}
function tryDash(){if(G.mode!='play'||G.dead||G.dash>0||G.fuel<TUNE.gemsForDash)return false;if(G.boss&&!/rest|fire/.test(G.boss.st))return false; // keep the fire until Vexwing can be hit
  G.started=1;G.fuel=0;G.dash=TUNE.dashTime;G.smashed=0;G.shake=.5;G.flash=.22;G.red=0;G.vy=Math.min(G.vy,-60);say('dash');note('DRAGON DASH!','',.9,'#ffb02e');return true}
function hurt(why){if(G.inv>0||G.dash>0||G.dead)return;G.hp--;G.inv=1.7;G.streak=0;G.shake=.45;G.flash=.2;G.red=1;say('hit');const x=G.sx+dxs();burst(x,G.y,18,['#fff','#ffd23a','#ff6a4a'],230,7);G.vy=-230;G.tf=0;if(G.hp<=0){G.dead=.001;G.vy=-330;G.slow=.35;say('over')}else pop('Ouch!',x,G.y-50,'#ff9a9a',24)}
function smash(o,pts){const R=REALMS[G.realm];o.gone=1;G.smashed++;score(pts*Math.min(5,G.smashed));pop('+'+pts*Math.min(5,G.smashed),o.x+30,G.y-78,'#ffe56a',28);G.shake=Math.max(G.shake,.4);say('smash');
  // the tower flies apart in chunks of its own picture, plus loose bricks
  for(const hang of[0,1]){const len=hang?o.top:GY-o.bot;for(let y=0;y<len;y+=46)for(let j=0;j<2;j++)fx({k:'chunk',hang,v:o.v,sx:j*62,sy:hang?TH-TP-o.top+y:TP+y,x:o.x-31+j*62,y:hang?y+23:o.bot+y+23,vx:180+Math.random()*330,vy:-260+Math.random()*330,g:700,va:(Math.random()-.5)*11,l:1.1+Math.random()*.4})}
  for(let i=0;i<14;i++)fx({k:'brick',x:o.x+(Math.random()-.5)*50,y:G.y+(Math.random()-.5)*170,vx:120+Math.random()*420,vy:-330+Math.random()*420,g:800,va:(Math.random()-.5)*16,c:[R.st[0],R.st[1],R.roof,R.trim][i%4],r:7+Math.random()*5,l:1+Math.random()*.5});
  burst(o.x+20,G.y,7,breed(G.dragon).fire[2],330,11,.4)}
// does a circle touch the tower?
function hitsTower(o,x,y,r){for(let i=0;i<8;i++){const a=i*TAU/8,px=Math.abs(x+Math.cos(a)*r-o.x),py=y+Math.sin(a)*r,s=REALMS[G.realm].shape;if(px<towerHW(s,py-o.bot)||px<towerHW(s,o.top-py))return true}return false}
const HOT=()=>['#ff8a2e','#ff8a2e','#ff7a1f','#1f6fd8','#2f9ad8','#c04ad0'][G.realm]; // what leaps up from below in each world
const near=(o,x,y,r)=>(o.x-x)**2+(o.y-y)**2<r*r;

function update(dt){G.t+=dt;const P=TUNE.pts;
  G.shake=Math.max(0,G.shake-dt);G.flash=Math.max(0,G.flash-dt);if(G.msg&&(G.msg.t+=dt)>G.msg.l)G.msg=null;
  for(const p of G.fx){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt}G.fx=G.fx.filter(p=>p.t<p.l);
  for(const p of G.pop)p.t+=dt;G.pop=G.pop.filter(p=>p.t<.9);G.tf+=dt;
  G.yh.unshift(G.y);if(G.yh.length>60)G.yh.pop();
  if(G.mode!='play'){G.sx+=70*dt;G.y=285+Math.sin(G.t*1.7)*14;if(G.tf>.95)G.tf=0;return}
  if(!G.started){G.sx+=90*dt;G.y=270+Math.sin(G.t*3)*8;if(G.tf>.6)G.tf=0;G.nextX=G.sx+VW+190;return}
  G.slow=G.dead?.55:1;const D=dt*G.slow,sp=speed();
  if(G.dead){G.dead+=D;G.vy=Math.min(330,G.vy+900*D);G.y+=G.vy*D;G.sx+=70*D;if(Math.random()<.5)fx({k:'puff',x:G.sx+dxs()-10,y:G.y,vy:-30,r:9,l:.6,c:'#6a5a80'});if(G.y>GH+110)G.mode='over';return}
  G.sx+=sp*D;G.inv=Math.max(0,G.inv-D);
  // flight
  if(G.held)G.hold+=D;const glide=G.held&&G.hold>.16&&G.vy>0;G.glide=glide;G.vy=Math.min(glide?75:430,G.vy+(glide?520:1120)*D);if(G.dash>0)G.vy*=1-1.2*D;G.y+=G.vy*D;
  if(G.y<34){G.y=34;G.vy=Math.max(0,G.vy)}
  const want=G.boss?-VW*.07:0;if(!G.ram)G.off+=(want-G.off)*Math.min(1,D*4);
  const x=G.sx+dxs(),y=G.y,hx=x+27,hy=y-18+G.vy*.02;
  if(y>GY-20){G.y=GY-20;G.vy=-400;G.tf=0;if(G.dash<=0){hurt('ground');burst(x,GY,8,REALMS[G.realm].gr[0],150,5)}}
  if(G.dash>0){const F=breed(G.dragon).fire;G.dash-=D;if(G.t*60%3<1)fx({k:'glow',x:hx+16,y:hy+4+(Math.random()-.5)*12,vx:sp+330+Math.random()*260,vy:(Math.random()-.5)*190,c:F[1+(Math.random()<.5?1:0)],r:10+Math.random()*16,l:.26+Math.random()*.16});if(G.t*60%2<1)fx({k:'glow',x:x-60,y:y+(Math.random()-.5)*40,vx:sp*.25,c:F[1+(G.t*60&1)],r:14+Math.random()*14,l:.4});
    if(G.dash<=0){G.dash=0;G.inv=1.3;G.ram=0; // land safely: clear whatever is right in front
      for(const o of G.obs)if(o.k=='tower'&&!o.gone&&o.x>x-50&&o.x<x+150)smash(o,P.smash);if(G.smashed>1)note(G.smashed+' towers smashed!','',1.4)}}
  while(!G.boss&&G.nextX<G.sx+VW+260){const b=G.nextX;spawn();if(G.nextX==b||G.nextX>1e8)break}
  for(const o of G.obs){const v=o.T;if(v){o.y=v.c+(v.sh||0);if(v.gone&&o.k=='ring')o.gone=1}
    switch(o.k){
    case'tower':{if(o.mv)o.sh=Math.sin(G.t*1.5+o.ph)*o.mv;o.top=o.c+(o.sh||0)-o.gap/2;o.bot=o.c+(o.sh||0)+o.gap/2;if(Math.abs(o.x-x)<95&&!o.gone){if(G.dash>0){if(o.x<x+50)smash(o,P.smash)}else if(hitsTower(o,x+3,y-3,13)||hitsTower(o,hx,hy,7)){o.bump=1;hurt('tower')}
        if(Math.abs(o.x-x)<16)o.near=Math.min(o.near,y-o.top,o.bot-y)}
      if(!o.pass&&o.x<x-30){o.pass=1;G.towers++;if(!o.gone){score(P.tower);say('pass');if(!o.bump&&o.near<36){score(P.close);pop('Close one! +'+P.close,x,y-54,'#9af0ff',20);say('close')}}}break}
    case'gem':{const d=G.dash>0?130:36;if(d>100&&near(o,x,y,d)){o.x+=(x-o.x)*D*12;o.y+=(y-o.y)*D*12}if(near(o,x+12,y-8,36)){o.gone=1;G.gems++;score(P.gem);const was=G.fuel;if(G.dash<=0)G.fuel=Math.min(TUNE.gemsForDash,G.fuel+1);burst(o.x,o.y,5,['#fff','#ffb02e'],110,4,.35);say('gem',G.fuel);if(G.fuel==TUNE.gemsForDash&&was<G.fuel){say('ready');if(!G.boss)note('Fire ready!','Hit DASH to smash through',1.6,'#ffb02e')}}break}
    case'heart':if(near(o,x+10,y-6,42)){o.gone=1;G.hp=Math.min(TUNE.hearts,G.hp+1);burst(o.x,o.y,14,['#ff6a8a','#fff'],150);pop('+1 heart',o.x,o.y-30,'#ff9ab0',24);say('heart')}break;
    case'ring':if(!o.done&&o.x<x+14){o.done=1;if(Math.abs(o.y-(y-6))<o.r){o.hit=.001;G.streak++;const m=Math.min(5,G.streak);score(P.ring*m);pop(m>1?`Ring x${m}  +${P.ring*m}`:'+'+P.ring,o.x,o.y-52,'#ffe56a',22+m*2);burst(o.x,o.y,16,['#ffe56a','#fff','#ffb02e'],190);say('ring',m)}else G.streak=0}if(o.hit)o.hit+=D;break;
    case'bat':o.y=o.y0+Math.sin(G.t*3+o.ph)*o.a;o.x-=34*D;if(near(o,x+6,y-6,25)){if(G.dash>0){o.gone=1;score(P.bat);pop('+'+P.bat,o.x,o.y-20);burst(o.x,o.y,12,['#b07aff','#fff'],200);say('smash')}else{if(G.inv<=0)o.gone=1;hurt('bat')}}break;
    case'lava':{o.t+=D;if(o.t>o.per)o.t-=o.per;const u=(o.t-.8)/(o.per-.8);o.up=u;o.y=u<0?GY+30:GY+20-Math.sin(u*Math.PI)*(o.h+20);if(o.t<.8&&o.t>.1&&Math.random()<.25)fx({k:'glow',x:o.x+(Math.random()-.5)*22,y:GY,vy:-70,c:HOT(),r:5,l:.4});if(u>0){if(Math.random()<.5)fx({k:'glow',x:o.x,y:o.y+14,c:HOT(),r:9,l:.4});if(near(o,x+4,y-4,26)&&G.dash<=0)hurt('lava')}break}
    case'cloud':{o.t+=D;const c=o.t%2.4;o.zap=c>1.9;o.warn=c>1.05&&c<1.9;if(c>1.9&&!o.z){o.z=1;if(o.x>G.sx&&o.x<G.sx+VW){say('zap');G.flash=Math.max(G.flash,.07)}}if(c<1)o.z=0;if(o.zap&&G.dash<=0&&Math.abs(o.x-x-6)<24&&y-16<o.y+24+o.len)hurt('zap');break}
    case'meteor':if(!o.on&&o.x<G.sx+VW+30)o.on=1;if(o.on){o.x+=o.vx*D;o.y+=o.vy*D;if(Math.random()<.7)fx({k:'glow',x:o.x+6,y:o.y-10,c:Math.random()<.5?'#ffb0f0':'#8adfff',r:9,l:.5});if(near(o,x+6,y-6,26)){if(G.dash<=0){if(G.inv<=0)o.gone=1;hurt('meteor')}else{o.gone=1;score(P.bat)}burst(o.x,o.y,12,['#fff','#ffb0f0'],200)}}break;
    case'mark':if(!G.passedRival&&o.x<x){G.passedRival=1;G.streak++;note('You passed '+G.rival.name+'!','Farther than their best flight',2.4,'#9affb0');say('win');for(let i=0;i<50;i++)fx({k:'brick',x:x+(Math.random()-.3)*200,y:y-40-Math.random()*120,vx:sp+(Math.random()-.5)*300,vy:-200-Math.random()*200,g:500,va:8,r:5,l:1.5,c:['#ff5a5a','#ffd23a','#4fb0ff','#6fdc6a'][i%4]})}break;
    case'portal':if(o.x<x+8&&!o.done){o.done=1;score(P.realm);say('portal');G.flash=still?0:.5;G.red=0;const nr=(G.realm+1)%6;if(!nr){G.lap++;G.cleared=1}G.realm=nr;G.inRealm=0;G.obs=[];G.nextX=G.sx+VW+300;G.last=285;if(nr)note(REALMS[nr].n,REALMS[nr].s,3);else{note('All worlds cleared!','Now it gets faster. How far can you go?',3.4,'#9affb0');say('win')}say('realm',nr);burst(x,y,40,['#fff','#8affea','#ffe56a'],380,10,.9);return}break}}
  if(G.boss)bossStep(D,x,y,hx,hy,sp);
  G.obs=G.obs.filter(o=>!(o.gone&&o.k!='tower')&&o.x>G.sx-110&&!(o.y>GH+120))}

function bossStep(D,x,y,hx,hy,sp){const B=G.boss,P=TUNE.pts,bx=Math.min(VW-26,dxs()+430);B.t+=D;B.w+=D*(B.st=='rest'?1+TUNE.rest:1);B.hurt=Math.max(0,B.hurt-D);B.wing+=D;const face=()=>[G.sx+B.x-98,B.y-36];
  const shot=(vx,vy,yy)=>{const[fx0,fy]=face();B.shots.push({x:fx0,y:yy??fy,vx,vy});say('shot')},aim=(s,a=0)=>{const[fx0,fy]=face(),q=Math.atan2(y-fy,x-fx0)+a;shot(Math.cos(q)*s+sp,Math.sin(q)*s)};
  if(B.st=='die'){B.y+=120*D;B.x+=50*D;if(Math.random()<.6)burst(G.sx+B.x-40+Math.random()*80-40,B.y+Math.random()*80-40,3,['#ffe56a','#ff6a4a','#fff'],200,12,.5);if(B.t>1.6){G.boss=null;G.nextX=G.sx+VW+120;G.last=285}return}
  if(B.st=='in'){B.x+=(bx-B.x)*D*2.2;if(B.t>1.7){B.st='rest';B.w=0}}
  B.y+=((B.st=='flee'?-200:clamp(lerp(285+Math.sin(B.t*1.1)*110,y+20,.35),120,430))-B.y)*D*1.6;if(B.st!='in'&&B.st!='flee'&&B.st!='hit')B.x+=(bx-B.x)*D*3;
  B.mouth=Math.max(0,B.mouth-D*1.6);
  if(B.st=='rest'&&B.w>.9){B.st='fire';B.w=0;B.n=0;B.pat=B.vol%3;B.vol++;
    const gy=clamp(140+Math.random()*280,120,440);for(let i=0;i<10;i++)G.obs.push({k:'gem',x:G.sx+VW+50+i*32,y:gy+Math.sin(i*.8)*55,ph:i})}
  if(B.st=='fire'){const first=B.max==1,v=(132+B.max*12+G.lap*12)*TUNE.shot;B.mouth=Math.max(B.mouth,B.w<.55?B.w*1.6:.25);
    if(B.w>.6){if(B.pat==0){aim(v);B.n++;B.mouth=1;B.w=.05;if(B.n>(first?1:2)){B.st='rest';B.w=first?-1:-.5}else if(first)B.w=-.25}
      else if(B.pat==1){for(const a of[-.42,0,.42])aim(v*.92,a);B.mouth=1;B.n++;B.w=-.6;if(B.n>(first?0:1)){B.st='rest';B.w=first?-1.1:-.6}}
      else{const gapAt=clamp(y+(Math.random()-.5)*190,120,440);for(let i=0;i<8;i++){const yy=50+i*66;if(Math.abs(yy-gapAt)>(first?100:84))shot(sp-v*.8,0,yy)}B.mouth=1;B.st='rest';B.w=-1.3}}
    if(B.vol>11){B.st='flee';B.t=0;note('Vexwing flew off!','Dash into him next time',2.2)}}
  if(B.st=='flee'&&B.t>2){G.boss=null;G.nextX=G.sx+VW+120;G.last=285;return}
  if(B.st=='hit'&&B.w>.9){B.st='rest';B.w=-.4}
  // dashing at the boss: charge across the screen and hit him
  if(G.dash>0&&B.st!='hit'&&B.st!='in'&&B.st!='flee'){G.ram=1;G.off+=620*D;G.y+=(B.y-20-G.y)*D*7;if(dxs()>B.x-95){B.hp--;G.dash=0;G.inv=1.6;G.ram=0;B.hurt=.9;B.st='hit';B.w=0;B.x+=70;B.shots=[];G.shake=.7;G.flash=.3;G.red=0;say('smash');say('roar');burst(G.sx+B.x-80,B.y-20,26,['#ffc42e','#ff6a4a','#ff5a9a'],460,11,.8);
      if(B.hp<=0){B.st='die';B.t=0;score(P.boss);G.bosses++;note('Vexwing defeated!','+'+P.boss,2.4);say('win')}else{score(P.hit);pop('Hit! +'+P.hit,G.sx+B.x-90,B.y-90,'#ffe56a',28)}}}
  else if(G.ram&&G.dash<=0)G.ram=0;
  for(const s of B.shots){s.x+=s.vx*D;s.y+=s.vy*D;if(Math.random()<.35)fx({k:'puff',x:s.x+4,y:s.y,vx:sp,c:Math.random()<.5?'#e0246a':'#ff9a4a',r:7,l:.35});if(near(s,x+4,y-4,23)){if(G.dash>0||G.inv>0){if(G.dash>0)s.gone=1}else{s.gone=1;hurt('fire')}}}
  B.shots=B.shots.filter(s=>!s.gone&&s.x>G.sx-40&&s.y>-60&&s.y<GH+40&&s.x<G.sx+VW+80)}
