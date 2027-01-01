// Brick Blitz: the rules. Everything here is numbers and events; draw.js turns it into pictures.
const W=360;let H=780,F=690,TOP=84,INSET=0;
const PX=15; // left edge of the wall
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,R=Math.random,rr=(a,b)=>a+R()*(b-a);
const G={mode:'home',t:0,mt:0,ts:1,slow:0,stop:0,shake:0,flash:0,zoom:0,balls:[],fall:[],bits:[],sparks:[],rings:[],loot:[],coins:[],lobs:[],beams:[],shots:[],bugs:[],pops:[],waves:[],guests:[],banners:[],ink:[],cut:0,wipe:0,auto:false};
const hero={x:180,tx:180,vx:0,w:CFG.shield,stun:0,cold:0,bend:0,hot:0,wide:0,blast:0,mech:0,jump:0,yay:0,oh:0,f:0,ft:0,dir:'down'};
let run=null,wall=null,me=null,save={v:1,top:0,skin:0,boss:[],runs:0,mute:false,help:false},homeW=0;
const shieldY=()=>F-84-(hero.mech>0?16:0)-hero.jump;
const wf=()=>1+run.w*.3+run.loop*1.2;
const pile={h:new Float32Array(64),c:null};
// ---- building a wall
function buildWall(map,boss){const rows=readMap(map),grid=rows.map(()=>Array(COLS).fill(null)),bricks=[];
  rows.forEach((row,r)=>{for(const m of row.matchAll(/([^.])\1*/g)){let a=m.index,n=m[0].length,ch=m[1],first=1;const K=/[A-Z]/.test(ch)?ch:'';while(n>0){let k=K&&K!='S'&&K!='G'?Math.min(2,n):Math.min(n,first&&r%2&&n>4?2:n==5?3:4);first=0;
    const hp=K=='B'?(boss?3:2)+(run?Math.min(1,run.loop):0):K=='S'?2:1+(run&&run.loop>1&&!K?1:0),b={c:a,r,n:k,k:K,col:K?KC[K]:PAL[ch],hp,max:hp,fl:0,dx:0,dy:0,hurt:0,d:0};for(let i=0;i<k;i++)grid[r][a+i]=b;bricks.push(b);a+=k;n-=k}}});
  // only a few bolts hold a picture up (the lower ones, so there is plenty left to fall); bosses keep them all
  if(!boss){const B=bricks.filter(b=>b.k=='B').sort((a,b)=>b.r-a.r||Math.abs(a.c-10)-Math.abs(b.c-10));for(const b of B.slice(CFG.bolts[run?run.w:0])){const o=grid[b.r][b.c-1]||grid[b.r][b.c+2]||grid[b.r+1]?.[b.c];b.k='';b.col=o&&!o.k?o.col:PAL.s;b.hp=b.max=1}}
  const w={grid,bricks,rows:rows.length,ox:PX,oy:TOP,boss:null,left:bricks.length,total:bricks.length};
  bricks.sort((a,b)=>b.r-a.r||a.c-b.c);
  // bits that float free of every bolt hold themselves up
  const held=supported(w);for(const b of bricks)if(!held.has(b))b.free=true;
  edges(w);return w}
function near(w,b,fn){for(let i=0;i<b.n;i++){const u=w.grid[b.r-1]?.[b.c+i],d=w.grid[b.r+1]?.[b.c+i];u&&fn(u);d&&fn(d)}const l=w.grid[b.r][b.c-1],q=w.grid[b.r][b.c+b.n];l&&fn(l);q&&fn(q)}
function supported(w){const S=new Set,q=[];for(const b of w.bricks)if(!b.gone&&(b.k=='B'||b.free)){S.add(b);q.push(b)}while(q.length)near(w,q.pop(),o=>{if(!S.has(o)){S.add(o);q.push(o)}});return S}
function edges(w){for(const b of w.bricks){let e=b.c==0||b.c+b.n==COLS||b.r==0||b.r==w.rows-1;if(!e){e=!w.grid[b.r][b.c-1]||!w.grid[b.r][b.c+b.n];for(let i=-1;i<=b.n&&!e;i++)e=!w.grid[b.r-1][b.c+i]||!w.grid[b.r+1][b.c+i]}b.edge=e}}
// ---- run flow
function startRun(w){run={score:0,shown:0,hearts:CFG.hearts,w,start:w,i:0,loop:0,combo:0,best:0,smash:0,walls:0,time:0,bricks:0,collapse:0,passed:false};G.pops.length=0;clearPile();Object.assign(hero,{wide:0,blast:0,mech:0,stun:0,cold:0});nextWall(true);if(!save.help){G.help=1}}
function clearAir(){for(const k of['balls','loot','lobs','beams','shots','bugs','waves','ink'])G[k].length=0}
function nextWall(fresh){clearAir();G.hold=0;G.banners.length=G.guests.length=0;const W0=WORLDS[run.w],boss=run.i==3,L=boss?[W0.boss,W0.map]:W0.walls[run.i];wall=buildWall(L[1],boss);wall.t=0;wall.quiet=0;
  if(boss){const cs=wall.bricks.flatMap(b=>[b.c,b.c+b.n]),lo=Math.min(...cs),hi=Math.max(...cs);wall.boss={t:0,next:3.4,n:0,mouth:0,blink:0,hit:0,amp:Math.min(lo,COLS-hi)*U+9,lo,hi,dead:0,bolts:wall.bricks.filter(b=>b.k=='B').length}}
  const mid=wall.rows/2;for(const b of wall.bricks){b.d=(wall.rows-b.r)*.045+Math.abs(b.c-11)*.012+R()*.06;b.dx0=(b.c+b.n/2-11)*rr(6,16)+rr(-40,40);b.dy0=boss?-rr(260,460):(b.r<mid?-1:1)*rr(120,420);b.in=0}
  mode('build');SND.play(run.w,boss?2:1);if(boss){G.banners.push({k:'boss',t:0,d:2.6,a:L[0],b:W0.bsub,c:W0.body});sfx.warn();setTimeout(()=>G.mode=='build'&&sfx.roar(),900)}else G.banners.push({k:'name',t:0,d:1.9,a:L[0],b:`${W0.name}, wall ${run.i+1}`,c:W0.body});
  G.buildT=crewBuild();hero.yay=0}
function mode(m){G.mode=m;G.mt=0}
function serve(){G.balls=[{x:hero.x,y:shieldY()-12,vx:0,vy:0,r:8,tr:[],stuck:1,hot:0,mega:0,rot:0}];run.combo=0;mode('serve')}
function launch(){if(G.mode!='serve')return;G.banners=G.banners.filter(q=>q.k!='name'&&q.k!='boss');for(const q of G.guests)q.t=Math.max(q.t,q.d-.4);const b=G.balls[0],a=aim(),v=speed();b.stuck=0;b.vx=Math.sin(a)*v;b.vy=-Math.cos(a)*v;hero.bend=6;sfx.bounce(1);burst(b.x,b.y,8,BALLC[save.skin]);mode('play');G.help=0;if(!save.help){save.help=true;keep()}}
const aim=()=>Math.sin(G.mt*1.9)*.8;
const speed=()=>Math.min(CFG.ballMax,CFG.ballSpeed+run.w*CFG.speedPerWorld+run.loop*CFG.speedPerLoop+Math.min(60,(wall?.t||0)*.8));
function keep(){window.EG&&EG.save(save)}
// ---- hitting bricks
const bx=b=>wall.ox+(b.c+b.n/2)*U+b.dx,by=b=>wall.oy+(b.r+.5)*BH+b.dy;
function points(n,x,y,big,c){const p=Math.round(n*wf());run.score+=p;if(big)pop(x,y,'+'+p.toLocaleString(),c||'#fff',big)}
function pop(x,y,t,c='#fff',s=14){if(G.pops.length>22)G.pops.shift();G.pops.push({x:clamp(x,30,W-30),y,t:0,label:t,c,s})}
function unhook(b){b.gone=1;for(let i=0;i<b.n;i++)wall.grid[b.r][b.c+i]=null;wall.left--;wall.dirty=1}
function damage(b,d,src){if(b.gone||G.mode!='play')return false;b.hp-=d;b.fl=1;wall.quiet=0;const x=bx(b),y=by(b);
  if(b.hp>0){b.hurt++;b.sh=.25;sfx.clank();spark(x,y,5,'#fff2a0');if(b.k=='B'){G.shake=Math.max(G.shake,3);if(wall.boss){wall.boss.hit=.5}}return false}
  unhook(b);run.combo++;run.bricks++;run.best=Math.max(run.best,run.combo);if(run.smash<1&&src!='wave')run.smash=Math.min(1,run.smash+1/CFG.smashNeed);if(run.smash>=1&&!run.ready){run.ready=1;sfx.loot()}
  const m=mult();points(CFG.brick*m,x,y,run.combo%4==0?13+Math.min(9,m):0,m>3?'#ffdf4a':'#fff');shatter(b,x,y,1);sfx.click(run.combo);
  if(run.combo==12||run.combo==24||run.combo==40||run.combo==60)shout({k:'call',t:0,d:1,a:{12:'Brick-tastic!',24:'Unstoppable!',40:'Brick storm!',60:'Legendary!'}[run.combo]});
  if(b.k=='B'){points(CFG.bolt,x,y-10,20,'#ffcf2a');sfx.bolt();G.shake=Math.max(G.shake,7);G.stop=.05;ring(x,y,'#ffcf2a',70);spark(x,y,18,'#ffcf2a');G.bits.push({x,y,vx:rr(-60,60),vy:-260,r:0,vr:12,c:'#ffcf2a',k:2,l:4});if(wall.boss&&!wall.bricks.some(o=>!o.gone&&o.k=='B'))killBoss()}
  if(b.k=='T')blast(x,y,54);if(b.k=='Q')drop(x,y);else if(b.k=='G')coins(x,y,2);else if(R()<CFG.dropChance&&!wall.boss)drop(x,y);else if(R()<.08)coins(x,y,1);
  return true}
const mult=()=>1+Math.min(7,Math.floor(run.combo/5));
function blast(x,y,r){sfx.boom();G.shake=Math.max(G.shake,11);G.flash=Math.max(G.flash,.25);ring(x,y,'#ff8a1f',r*1.7);ring(x,y,'#fff2a0',r);for(let i=0;i<16;i++)G.sparks.push({x,y,vx:rr(-1,1)*220,vy:rr(-1,1)*220,l:rr(.3,.7),m:.7,c:R()<.5?'#ff8a1f':'#ffdf5a',s:rr(5,12),puff:1});const hit=wall.bricks.filter(b=>!b.gone&&Math.hypot(bx(b)-x,(by(b)-y)*1.1)<r);later(.05,()=>hit.forEach(b=>damage(b,2,'blast')))}
const timers=[];const later=(d,f)=>timers.push({d,f});
function settle(){wall.dirty=0;if(wall.boss?.dead){edges(wall);return}const S=supported(wall),down=wall.bricks.filter(b=>!b.gone&&!S.has(b));if(down.length){const big=down.length>=8,low=Math.max(...down.map(b=>b.r));let sum=0;
    for(const b of down){unhook(b);run.bricks++;sum+=Math.round(CFG.brick*2*mult()*wf());toFall(b,(low-b.r)*.028+R()*.12,0);if(b.k=='Q')drop(bx(b),by(b));if(b.k=='G')coins(bx(b),by(b),1)}
    run.score+=sum;run.smash=Math.min(1,run.smash+down.length/CFG.smashNeed*.5);if(run.smash>=1)run.ready=1;run.collapse=Math.max(run.collapse,down.length);
    const cx=down.reduce((s,b)=>s+bx(b),0)/down.length,cy=down.reduce((s,b)=>s+by(b),0)/down.length;if(big){pop(cx,cy,`Collapse! +${sum.toLocaleString()}`,'#ffdf4a',Math.min(30,19+down.length*.12));sfx.rumble();G.shake=Math.max(G.shake,Math.min(16,6+down.length*.14));G.slow=Math.max(G.slow,Math.min(.55,down.length*.01))}else pop(cx,cy,'+'+sum.toLocaleString(),'#ffdf4a',15)}
  wall.dirty=0;edges(wall)}
function toFall(b,d,boom){const x=bx(b),y=by(b),f={x,y,vx:rr(-14,14),vy:0,r:0,vr:rr(-2.4,2.4),d,n:b.n,c:b.col,k:b.k,cau:0};if(boom){const a=Math.atan2(y-boom.y,x-boom.x),v=rr(120,420);f.vx=Math.cos(a)*v;f.vy=Math.sin(a)*v-160;f.vr=rr(-9,9)}G.fall.push(f)}
function killBoss(){const B=wall.boss;if(B.dead)return;B.dead=.001;B.blink=1;G.lobs.length=0;G.beams.length=0;G.slow=1.5;sfx.roar();G.stop=.12;G.flash=.7}
function bossBoom(){const c={x:wall.ox+11*U,y:wall.oy+wall.rows*BH/2};for(const b of wall.bricks)if(!b.gone){unhook(b);run.bricks++;run.score+=Math.round(CFG.brick*2*wf());toFall(b,0,c)}wall.dirty=0;wall.boss.dead=9;coins(c.x,c.y,26);blastFx(c.x,c.y);G.shake=22;G.flash=1;G.slow=.9;sfx.boom();sfx.rumble()}
function blastFx(x,y){for(let i=0;i<4;i++)later(i*.09,()=>ring(x+rr(-40,40),y+rr(-40,40),['#fff','#ffcf2a','#ff8a1f','#fff2a0'][i],190));for(let i=0;i<40;i++)G.sparks.push({x,y,vx:rr(-1,1)*420,vy:rr(-1,1)*420,l:rr(.5,1.2),m:1.2,c:['#ff8a1f','#ffdf5a','#fff'][i%3],s:rr(6,18),puff:1})}
// ---- bits and sparkle
function shatter(b,x,y){const n=Math.min(G.bits.length>170?1:b.n+1,5);for(let i=0;i<n;i++)G.bits.push({x:x+rr(-.5,.5)*b.n*U,y:y+rr(-5,5),vx:rr(-110,110),vy:rr(-210,-30),r:R()*6,vr:rr(-9,9),c:b.col,k:i%3,l:5});spark(x,y,3,shade(b.col,.4))}
const spark=(x,y,n,c)=>{if(G.sparks.length>260)return;for(let i=0;i<n;i++)G.sparks.push({x,y,vx:rr(-1,1)*190,vy:rr(-1,1)*190-30,l:rr(.2,.55),m:.55,c,s:rr(1.5,4)})};
const burst=(x,y,n,c)=>{spark(x,y,n,c);ring(x,y,c,26)};const ring=(x,y,c,r)=>G.rings.push({x,y,c,r,t:0});
function clearPile(){pile.h.fill(0);if(pile.c)pile.c.getContext('2d').clearRect(0,0,9999,9999);pile.n=0}
function bake(x,c,k,r){if(!window.drawBake)return;const i=clamp(x/6|0,0,59);if(pile.h[i]>11)return;pile.h[i]+=k==2?.5:.9;drawBake(x,F+rr(2,17)-pile.h[i],c,k,r);if(pile.h[i-1]<pile.h[i]-3)pile.h[i-1]+=1;if(pile.h[i+1]<pile.h[i]-3)pile.h[i+1]+=1}
// ---- loot
const ODDS=[['multi',26],['mega',15],['wide',17],['blast',16],['seek',13],['net',14],['heart',5],['mech',7]];
function drop(x,y,id){if(!id){let s=ODDS.reduce((a,o)=>a+o[1],0)*R();for(const o of ODDS){s-=o[1];if(s<=0){id=o[0];break}}if(id=='heart'&&run.hearts>=CFG.maxHearts)id='multi'}G.loot.push({x:clamp(x,24,W-24),y,vy:-90,id,t:0})}
function coins(x,y,n){for(let i=0;i<n;i++)G.coins.push({x,y,vx:rr(-1,1)*(40+n*6),vy:rr(-210,-60)-n*4,t:R()*6,c:['#ffcf2a','#dfe6f5','#ffcf2a','#ff74b8'][R()*4|0]})}
function take(l){const c=LOOT[l.id];pop(l.x,shieldY()-26,c[1]+'!',shade(c[0],.35),19);burst(l.x,l.y,14,c[0]);sfx.loot();points(50,0,0,0);hero.yay=.9;
  if(l.id=='multi'){if(G.mode=='serve')launch();const src=G.balls.filter(b=>!b.stuck).slice(0,4);if(!src.length&&G.balls[0])src.push(G.balls[0]);for(const b of src)for(const a of[-.42,.42]){if(G.balls.length>=12)break;const q=b.stuck?-Math.PI/2:Math.atan2(b.vy,b.vx),v=speed();G.balls.push({...b,tr:[],stuck:0,vx:Math.cos(q+a)*v,vy:-Math.abs(Math.sin(q+a)*v)})}}
  if(l.id=='mega')G.balls.forEach(b=>b.mega=9);if(l.id=='seek')G.balls.forEach(b=>b.seek=10);if(l.id=='wide')hero.wide=16;if(l.id=='blast')hero.blast=10;if(l.id=='net')run.net=Math.min(2,(run.net||0)+1);if(l.id=='heart'){run.hearts=Math.min(CFG.maxHearts,run.hearts+1);crewHeart()}
  if(l.id=='mech'){hero.mech=12;G.shake=8;G.flash=.4;sfx.smash();shout({k:'call',t:0,d:1.1,a:'Titan suit!'})}}
// ---- the big move: E swings his brick sword, Nate Daddy throws the dad hammer
function smash(){if(G.mode!='play'||run.smash<1||hero.stun>0)return;run.smash=0;run.ready=0;G.cut=.0001;sfx.smash()}
function smashGo(){hero.jump=.01;hero.jv=250;hero.yay=.8;G.waves.push({x:hero.x,y:shieldY()-20,w:me.id=='nate'?112:112,hit:new Set,t:0});G.shake=14;G.flash=.35;ring(hero.x,F-10,'#fff',150);for(let i=0;i<14;i++)G.sparks.push({x:hero.x+rr(-30,30),y:F,vx:rr(-1,1)*200,vy:rr(-90,-10),l:.6,m:.6,c:'#fff',s:rr(5,10),puff:1})}
// ---- bosses
function bossTurn(dt){const B=wall.boss,D=WORLDS[run.w];B.t+=dt;B.hit=Math.max(0,B.hit-dt);if(B.dead){if(B.dead<9){B.dead+=dt;G.shake=Math.max(G.shake,6);if(R()<dt*26){const a=wall.bricks.filter(b=>!b.gone),b=a[R()*a.length|0];if(b){b.fl=1;spark(bx(b),by(b),8,'#ffdf5a');ring(bx(b),by(b),'#fff2a0',34);sfx.land()}}if(B.dead>.75)bossBoom()}return}
  const ang=1-wall.bricks.filter(b=>!b.gone&&b.k=='B').length/B.bolts;B.ang=ang;const sp=.55+ang*.5;B.ph=(B.ph||0)+dt*sp;wall.ox=PX+Math.sin(B.ph)*B.amp;wall.oy=TOP+6+Math.sin(B.t*1.7)*5;
  B.blink=B.hit>0||(B.t%4.2)<.12?1:0;B.mouth=lerp(B.mouth,B.open>0?1:0,dt*12);B.open=Math.max(0,(B.open||0)-dt);
  B.next-=dt;if(B.next<=0){B.n++;B.next=3.3-ang*1.2-run.loop*.2;const M=mouthAt();
    if(D.beam&&B.n%3==0){const xs=[clamp(hero.x,30,W-30)];if(ang>.5)xs.push(clamp(hero.x+(hero.x<180?110:-110),30,W-30));for(const x of xs)G.beams.push({x,t:0,c:D.beam,w:44});sfx.warn();B.open=1.6}
    else{const n=ang>.6?3:ang>.3?2:1;B.open=.5;for(let i=0;i<n;i++)later(i*.28,()=>{if(wall?.boss!=B||B.dead)return;sfx.shoot();const T=rr(1.5,1.8),x=clamp(hero.x+(i?rr(-80,80):0),16,W-16);G.lobs.push({x:M.x,y:M.y,vx:(x-M.x)/T,vy:(F-34-M.y-.5*210*T*T)/T,id:D.lob,r:0})})}}}
const mouthAt=()=>{const m=WORLDS[run.w].mouth;return{x:wall.ox+m[0]*U,y:wall.oy+m[1]*BH}};
function bonk(id){if(hero.stun>0||hero.safe>0)return;if(hero.mech>0){hero.mech=Math.max(.01,hero.mech-3);burst(hero.x,F-60,12,'#fff');sfx.clank();return}hero.stun=.85;hero.safe=2;hero.oh=1;run.smash=Math.max(0,run.smash-.3);run.ready=0;G.shake=10;sfx.hurt();burst(hero.x,F-50,14,'#fff');if(id=='snow')hero.cold=2.6;if(id=='ink')for(let i=0;i<5;i++)G.ink.push({x:rr(40,W-40),y:rr(TOP+150,F-60),r:rr(26,48),t:0,s:R()*9})}
// ---- losing
function dropHeart(){run.hearts--;run.combo=0;G.shake=12;sfx.lose();hero.oh=1.3;Object.assign(hero,{wide:0,blast:0,mech:0});pop(180,F-150,run.hearts>0?'Ouch!':'Smashed out!','#ff8a9a',26);if(run.hearts<=0){mode('over');G.slow=1;later(1.3,()=>finish())}else{mode('lost')}}
let finished=false;
function finish(){if(!run||finished||run.over)return;finished=true;run.over=true;timers.length=0;G.wipe=0;G.cut=0;G.hold=0;const r=run;mode('done');SND.stop();onFinish(r).finally(()=>finished=false)}
function wallDown(){mode('clear');run.walls++;const boss=run.i==3,tb=Math.max(0,Math.round((90-wall.t)*8)),b=(boss?CFG.bossBonus:CFG.wallBonus);points(b+tb,0,0,0);hero.yay=3;sfx.win();G.banners=G.banners.filter(q=>q.k!='call');G.banners.push({k:'down',t:0,d:boss?2.6:1.8,a:boss?`${WORLDS[run.w].boss} smashed!`:'Wall down!',b:`+${Math.round((b+tb)*wf()).toLocaleString()}`});for(const q of G.balls)burst(q.x,q.y,10,BALLC[save.skin]);G.balls.length=0;crewClear(boss,!save.boss.includes(run.w));
  if(boss){if(!save.boss.includes(run.w)){save.boss.push(run.w);G.banners.push({k:'tip',t:-2.7,d:2.6,a:'New ball: '+BALLS[run.w+1][0]})}if(run.hearts<CFG.maxHearts){run.hearts++;pop(60,60,'+1 heart','#ff9ab0',16)}save.top=Math.max(save.top,Math.min(5,run.w+1));keep()}}
function advance(){if(run.i<3){run.i++;nextWall()}else{G.wipe=.001;G.wiped=0}}
function wiped(){run.i=0;run.w++;if(run.w>5){run.w=0;run.loop++}clearPile();G.fall.length=G.coins.length=G.bits.length=0;nextWall()}
// ---- one tick
const shout=b=>{G.banners=G.banners.filter(q=>q.k!='call');G.banners.push(b)};
function tick(raw){G.t+=raw;if(G.hold>0){G.hold-=raw;return}
  if(G.wipe){G.wipe+=raw/1.5;if(G.wipe>=.5&&!G.wiped){G.wiped=1;wiped()}if(G.wipe>=1)G.wipe=0}
  if(G.cut){G.cut+=raw;if(G.cut>.72){G.cut=0;smashGo()}fxTick(raw*.1);return}
  if(G.stop>0){G.stop-=raw;return}
  if(G.slow>0)G.slow-=raw;G.ts=lerp(G.ts,G.slow>0?.34:1,Math.min(1,raw*12));const dt=raw*G.ts;G.mt+=dt;
  for(let i=timers.length;i--;){timers[i].d-=dt;if(timers[i].d<=0)timers.splice(i,1)[0].f()}
  heroTick(dt);if(run&&wall)wallTick(dt);fxTick(dt);
  if(!run)return;run.shown=lerp(run.shown,run.score,Math.min(1,raw*9));if(G.mode=='play')run.time+=dt;
  const rb=me?.rival?.best||0;if(rb&&!run.passed&&run.score>rb){run.passed=true;G.banners.push({k:'pass',t:0,d:2.4,a:`You passed ${me.rival.name}!`});sfx.win()}
  if(G.mode=='build'&&G.mt>G.buildT){for(const b of wall.bricks){b.dx=b.dy=0;b.in=1}serve()}
  if(G.mode=='lost'&&G.mt>1)serve();if(G.mode=='clear'&&G.mt>(run.i==3?4.5:2.9)&&!G.wipe)advance()}
function heroTick(dt){const h=hero;h.stun=Math.max(0,h.stun-dt);h.safe=Math.max(0,(h.safe||0)-dt);h.cold=Math.max(0,h.cold-dt);for(const k of['wide','blast','mech','yay','oh'])h[k]=Math.max(0,h[k]-dt);
  const tw=h.mech>0?CFG.wide+8:h.wide>0?CFG.wide:CFG.shield;h.w=lerp(h.w,tw,dt*10);const half=h.w/2+4;h.tx=clamp(h.tx,half,W-half);const old=h.x;if(!h.stun)h.x=lerp(h.x,h.tx,1-Math.exp(-dt*(h.cold>0?3.5:26)));h.x=clamp(h.x,half,W-half);h.vx=lerp(h.vx,(h.x-old)/Math.max(dt,.001),Math.min(1,dt*14));
  if(h.jump>0){h.jump+=h.jv*dt;h.jv-=900*dt;if(h.jump<=0)h.jump=0}else if(h.yay>1&&G.mode=='clear'){h.jump=.01;h.jv=210}
  const sp=Math.abs(h.vx);if(sp>24){h.ft+=dt*Math.min(16,5+sp*.03);h.f=1+(h.ft|0)%2;if(sp>90&&R()<dt*18)G.sparks.push({x:h.x-Math.sign(h.vx)*14,y:F-2,vx:-h.vx*.15,vy:rr(-40,-10),l:.4,m:.4,c:'#fff',s:rr(3,6),puff:1})}else h.f=0;h.dir=sp>150?(h.vx<0?'left':'right'):'down';
  h.bv=(h.bv||0)+(-h.bend*260-(h.bv||0)*12)*dt;h.bend+=h.bv*dt;h.hot=Math.max(0,h.hot-dt*4)
}
function wallTick(dt){const w=wall;if(G.mode=='play')w.t+=dt;w.quiet+=dt;
  if(G.mode=='build')for(const b of w.bricks){const p=clamp((G.mt-b.d-(w.boss?.7:0))/.42,0,1),e=1-(1-p)**3;b.dx=b.dx0*(1-e);b.dy=b.dy0*(1-e);b.a=p;if(p>=1&&!b.in){b.in=1;b.fl=.6;sfx.snap(b.r)}}
  for(const b of w.bricks)if(b.fl||b.sh){b.fl=Math.max(0,b.fl-dt*6);b.sh=Math.max(0,(b.sh||0)-dt)}
  if(w.boss&&(G.mode=='play'||w.boss.dead))bossTurn(dt);else if(w.boss&&G.mode!='build'){w.boss.t+=dt;w.oy=lerp(w.oy,TOP+6,dt*3)}
  if(G.mode=='play'||G.mode=='serve'){for(const b of G.balls)ballTick(b,dt);if(G.mode=='play'&&w.dirty)settle();
    const lost=G.balls.filter(b=>b.y>F+40);if(lost.length){G.balls=G.balls.filter(b=>b.y<=F+40);if(!G.balls.length&&G.mode=='play'&&w.left>0&&!w.boss?.dead){if(!w.saved&&G.mt<7){w.saved=1;pop(W/2,F-150,'Free save!','#a9ffb8',26);sfx.loot();serve()}else dropHeart()}}
  }
  if(G.mode=='play'){if(w.dirty)settle();
    if(w.left<=0&&(!w.boss||w.boss.dead>=9))wallDown();
    if(hero.blast>0||hero.mech>0){w.gun=(w.gun||0)-dt;if(w.gun<=0){w.gun=hero.mech>0?.17:.26;const y=shieldY()-8;for(const s of[-1,1])G.shots.push({x:hero.x+s*(hero.w/2-8),y,c:hero.mech>0?'#4af0ff':'#8fff6a'});sfx.shoot()}}
    w.bug=(w.bug??rr(9,14))-dt;if(w.bug<=0){w.bug=rr(13,20);const d=R()<.5?1:-1;G.bugs.push({x:d>0?-26:W+26,y:rr(TOP+w.rows*BH+34,Math.max(TOP+w.rows*BH+40,F-170)),d,t:0})}}
  for(const s of G.shots){s.y-=560*dt;const c=(s.x-w.ox)/U|0,r=Math.floor((s.y-w.oy)/BH),b=w.grid[r]?.[c];if(b){s.dead=1;damage(b,1,'shot');spark(s.x,s.y,3,s.c)}if(s.y<TOP-40)s.dead=1}G.shots=G.shots.filter(s=>!s.dead);
  for(const v of G.waves){v.y-=640*dt;v.t+=dt;for(const b of w.bricks)if(!b.gone&&!v.hit.has(b)&&Math.abs(bx(b)-v.x)<v.w/2+b.n*4&&by(b)>v.y-16){v.hit.add(b);damage(b,b.k=='B'?(w.boss?2:3):3,'wave')}for(const l of G.lobs)if(Math.abs(l.x-v.x)<v.w/2&&Math.abs(l.y-v.y)<40){l.dead=1;burst(l.x,l.y,8,'#fff')}if(R()<.8)spark(v.x+rr(-.5,.5)*v.w,v.y+20,2,'#fff2a0')}G.waves=G.waves.filter(v=>v.y>-60);
  const hitX=(x,p=0)=>Math.abs(x-hero.x)<hero.w/2+p;
  for(const l of G.loot){l.t+=dt;l.vy=Math.min(118,l.vy+320*dt);l.y+=l.vy*dt;if(l.y>shieldY()-10&&l.y<F&&hitX(l.x,16)){l.dead=1;if(G.mode!='over'&&G.mode!='done')take(l)}if(l.y>F+50)l.dead=1}G.loot=G.loot.filter(l=>!l.dead);
  for(const c of G.coins){c.t+=dt*8;c.vy=Math.min(260,c.vy+420*dt);c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.x<8||c.x>W-8){c.vx*=-1;c.x=clamp(c.x,8,W-8)}if(c.y>shieldY()-8&&c.y<F&&hitX(c.x,8)){c.dead=1;points(CFG.stud,0,0,0);sfx.coin();spark(c.x,c.y,3,'#ffdf5a')}if(c.y>F+6){c.dead=1;bake(c.x,c.c,2,0)}}G.coins=G.coins.filter(c=>!c.dead);
  for(const l of G.lobs){l.vy+=210*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.r+=dt*5;if(l.x<10||l.x>W-10)l.vx*=-1;if(l.y>shieldY()+4&&l.y<F-8&&Math.abs(l.x-hero.x)<30){l.dead=1;bonk(l.id)}else if(l.y>F-6){l.dead=1;burst(l.x,F-6,10,'#fff');sfx.land();G.shake=Math.max(G.shake,3)}}G.lobs=G.lobs.filter(l=>!l.dead);
  for(const b of G.beams){const o=b.t;b.t+=dt;if(o<1.05&&b.t>=1.05){sfx.beam();G.shake=Math.max(G.shake,8)}if(b.t>1.05&&b.t<1.6&&Math.abs(hero.x-b.x)<b.w/2+14)bonk('beam')}G.beams=G.beams.filter(b=>b.t<1.8);
  for(const b of G.bugs){b.t+=dt;b.x+=b.d*46*dt;b.y+=Math.sin(b.t*3)*26*dt;if(b.x<-40||b.x>W+40)b.dead=1}G.bugs=G.bugs.filter(b=>!b.dead);
  for(const f of G.fall){if(f.d>0){f.d-=dt;if(f.d<=.12)f.r=Math.sin(G.t*60)*.03;continue}f.vy+=760*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.vr*dt;if(f.x<6||f.x>W-6){f.vx*=-.6;f.x=clamp(f.x,6,W-6)}
    if(!f.cau&&f.vy>0&&f.y>shieldY()-10&&f.y<shieldY()+16&&hitX(f.x,f.n*5)&&run.hearts>0){f.cau=1;f.vy=-f.vy*.5;f.vx=(f.x-hero.x)*3.4;f.vr*=2;hero.bend=Math.min(8,hero.bend+3);run.score+=Math.round(CFG.catch*wf());if(R()<.3)pop(f.x,shieldY()-16,'Catch!','#a9ffb8',13);sfx.bounce(0)}
    if(f.y>F){f.dead=1;sfx.land();G.shake=Math.max(G.shake,2.5);for(let i=0;i<Math.min(3,f.n);i++)G.bits.push({x:f.x+(i-1)*9,y:F-4,vx:rr(-90,90),vy:rr(-190,-60),r:R()*6,vr:rr(-9,9),c:f.c,k:i%2,l:3});if(G.sparks.length<200)G.sparks.push({x:f.x,y:F,vx:rr(-30,30),vy:-20,l:.5,m:.5,c:'#fff',s:rr(7,13),puff:1})}}G.fall=G.fall.filter(f=>!f.dead)}
function ballTick(b,dt){b.hot=Math.max(0,b.hot-dt*.01);b.mega=Math.max(0,b.mega-dt);b.seek=Math.max(0,(b.seek||0)-dt);b.r=lerp(b.r,b.mega>0?15:8,dt*8);b.rot+=b.vx*dt*.05;
  const sy=shieldY();if(b.stuck){b.x=hero.x;b.y=sy-4-b.r;return}
  b.tr.push(b.x,b.y);if(b.tr.length>28)b.tr.splice(0,2);
  let v=speed();const cur=Math.hypot(b.vx,b.vy)||1;b.vx*=v/cur;b.vy*=v/cur;
  // steer: bolt seeker, or a gentle nudge when nothing has been hit for a while
  const lazy=wall.quiet>7;if(b.seek>0||lazy){let best,bd=1e9;for(const q of wall.bricks)if(!q.gone&&(lazy||q.k=='B'||q.free)){const d=Math.hypot(bx(q)-b.x,by(q)-b.y);if(d<bd){bd=d;best=q}}if(best&&(b.vy<0||b.y<sy-120)){let a=Math.atan2(b.vy,b.vx),t=Math.atan2(by(best)-b.y,bx(best)-b.x),d=Math.atan2(Math.sin(t-a),Math.cos(t-a));a+=clamp(d,-1,1)*dt*(lazy?2.2+(wall.quiet-7)*.6:4.4);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v}}
  if(Math.abs(b.vy)<v*.24){b.vy=(b.vy<0?-1:1)*v*.24;b.vx=Math.sign(b.vx||1)*Math.sqrt(v*v-b.vy*b.vy)}
  const n=Math.ceil(v*dt/5),h=dt/n;for(let i=0;i<n;i++){b.x+=b.vx*h;b.y+=b.vy*h;
    if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx);edge(b)}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx);edge(b)}if(b.y<TOP-30+b.r){b.y=TOP-30+b.r;b.vy=Math.abs(b.vy);edge(b)}
    if(b.vy>0&&b.y+b.r>sy-4&&b.y<sy+12&&Math.abs(b.x-hero.x)<hero.w/2+b.r){const q=clamp((b.x-hero.x)/(hero.w/2),-1,1),sweet=Math.abs(q)<.16;const a=q*1.08+(sweet?hero.vx*.0006:0);b.vx=Math.sin(a)*v;b.vy=-Math.cos(a)*v;b.y=sy-4-b.r;hero.bend=7;hero.hot=1;run.combo=0;sfx.bounce(sweet);burst(b.x,sy-4,sweet?12:5,sweet?'#ffdf4a':'#fff');if(sweet){b.hot=2;pop(b.x,sy-26,'Perfect!','#ffdf4a',16)}}
    if(run.net&&b.vy>0&&b.y+b.r>F+4){run.net--;b.vy=-Math.abs(b.vy);b.y=F+3-b.r;sfx.boom();G.shake=6;for(let x=10;x<W;x+=24)G.bits.push({x,y:F+6,vx:rr(-60,60),vy:rr(-220,-60),r:0,vr:rr(-8,8),c:'#35c8f5',k:x%2,l:2})}
    for(const g of G.bugs)if(!g.dead&&Math.hypot(g.x-b.x,g.y-b.y)<b.r+15){g.dead=1;points(200,g.x,g.y,18,'#a9ffb8');coins(g.x,g.y,3);drop(g.x,g.y);burst(g.x,g.y,16,PLACES[run.w].bug);sfx.bolt()}
    if(G.mode=='play')hitBricks(b)}}
const edge=b=>{sfx.wall();spark(b.x,b.y,3,'#fff')};
function hitBricks(b){const x=b.x-wall.ox,y=b.y-wall.oy,c0=Math.floor((x-b.r)/U),c1=Math.floor((x+b.r)/U),r0=Math.floor((y-b.r)/BH),r1=Math.floor((y+b.r)/BH);let hit,hd=1e9,nx,ny;const all=[];
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const q=wall.grid[r]?.[c];if(!q||all.includes(q))continue;const qx=clamp(x,q.c*U,(q.c+q.n)*U),qy=clamp(y,q.r*BH,(q.r+1)*BH),d=Math.hypot(x-qx,y-qy);if(d<b.r){all.push(q);if(d<hd){hd=d;hit=q;nx=x-qx;ny=y-qy}}}
  if(!hit)return;if(b.mega>0){for(const q of all){const was=q.hp;damage(q,2,'ball');if(!q.gone&&was>0&&!b.skip){b.vy*=-1;b.y+=b.vy*.02}}return}
  const dead=damage(hit,b.hot>=1?2:1,'ball');if(b.hot>=1&&dead){b.hot-=1;spark(b.x,b.y,6,'#ff8a1f');return}
  if(!nx&&!ny){const l=x-hit.c*U,rt=(hit.c+hit.n)*U-x,u=y-hit.r*BH,d=(hit.r+1)*BH-y,m=Math.min(l,rt,u,d);nx=m==l?-1:m==rt?1:0;ny=m==u?-1:m==d?1:0}
  if(Math.abs(nx)>Math.abs(ny)){b.vx=Math.sign(nx)*Math.abs(b.vx);b.x+=Math.sign(nx)*(b.r-hd)}else{b.vy=Math.sign(ny)*Math.abs(b.vy);b.y+=Math.sign(ny)*(b.r-hd)}}
function fxTick(dt){for(const b of G.bits){b.vy+=720*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;b.l-=dt;if(b.x<5||b.x>W-5){b.vx*=-.5;b.x=clamp(b.x,5,W-5)}if(b.y>F+4&&b.vy>0){if(b.vy>150&&!b.hop){b.hop=1;b.vy*=-.32;b.vx*=.6;b.y=F+4}else{b.l=0;bake(b.x,b.c,b.k,b.r)}}}G.bits=G.bits.filter(b=>b.l>0);
  for(const s of G.sparks){s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=1-dt*2.4;s.vy*=1-dt*2.4;if(s.puff)s.vy-=20*dt}G.sparks=G.sparks.filter(s=>s.l>0);
  for(const r of G.rings)r.t+=dt*2.6;G.rings=G.rings.filter(r=>r.t<1);for(const p of G.pops)p.t+=dt;G.pops=G.pops.filter(p=>p.t<1.1);for(const q of G.guests)q.t+=dt;G.guests=G.guests.filter(q=>q.t<q.d);for(const b of G.banners)b.t+=dt;G.banners=G.banners.filter(b=>b.t<b.d);for(const i of G.ink)i.t+=dt;G.ink=G.ink.filter(i=>i.t<3.4);
  G.shake=Math.max(0,G.shake-dt*26);G.flash=Math.max(0,G.flash-dt*2.6);
  if(G.auto&&run){const b=G.balls.filter(b=>b.vy>0||b.stuck).sort((a,b)=>b.y-a.y)[0];if(G.mode=='serve'&&G.mt>.5)launch();const l=G.beams[0];if(b&&!b.stuck)hero.tx=lerp(hero.tx,b.x+Math.sin(G.t*2.3)*hero.w*.34*(G.skill||1)+Math.sin(G.t*.7)*(G.err||0),.4);if(run.smash>=1&&R()<.02)smash()}}
