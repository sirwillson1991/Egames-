// Rules and physics. No drawing here, so a whole match can be simulated quickly.
const TEAM={hero:'#2f6fe0',nate:'#3fbf6a'},NAME={hero:'E',nate:'Nate Daddy'};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,R01=()=>Math.random(),pick=a=>a[Math.floor(R01()*a.length)];
const JOKES=['What do you call a fake noodle? An impasta!','Why did the bike fall over? It was two tired!','I\'m reading a book on anti-gravity. Can\'t put it down!','What\'s brown and sticky? A stick!','Why can\'t you trust stairs? They\'re always up to something!','What do you call a bear with no teeth? A gummy bear!','I used to hate facial hair. Then it grew on me!','What do you call cheese that isn\'t yours? Nacho cheese!','Hi Hungry, I\'m Dad!','Why did the scarecrow win a prize? He was outstanding in his field!','What did zero say to eight? Nice belt!','How do you make a tissue dance? Put a little boogie in it!'];
const LV=[{n:'Rookie',sp:.82,ai:.58,err:1.85},{n:'Pro',sp:1,ai:.88,err:1.25},{n:'Legend',sp:1.16,ai:1.28,err:.6}];
let G=null;
const lead=p=>p==G.op2?G.op:p,pads=()=>G.op2?[G.me,G.op,G.op2]:[G.me,G.op],foes=p=>p==G.me&&G.op2?[G.op,G.op2]:[other(p)];
const mkPad=(side,who,cpu,skin)=>({side,who,cpu,skin,x:180,px:180,v:0,w:78,bw:78,lo:0,hi:W,y:side>0?PB:PT,charge:0,armed:0,big:0,slow:0,stun:0,small:0,shield:0,saves:0,score:0,aim:0,err:0,think:0,anim:0,mood:0,moodT:0,perfect:0,best:0,tx:180});
// mode: tour (one player v boss), vs (two players), run (endless), demo
function newGame(mode,arena,who,level,skin){const foe=mode=='tour'?(arena==6?(who=='hero'?'nate':'hero'):BEST[arena].id):mode=='run'?'run':who=='hero'?'nate':'hero';
  G={mode,arena,level,who,foe,lim:arena==6&&mode=='tour'?7:5,phase:'count',pt:0,t:0,clock:0,rally:0,bestRally:0,hits:0,serve:1,balls:[],picks:[],nextPick:5,parts:[],pops:[],rings:[],zaps:[],cut:null,bricks:[],fire:[],fireT:4,shake:0,flash:0,stop:0,slow:1,slowT:0,dark:0,darkT:9,tide:1,tideT:4,ban:null,
    me:mkPad(1,who,mode=='demo',skin||0),op:mkPad(-1,foe,mode!='vs',mode=='tour'?arena+1:0),hearts:3,pts:0,stars:[],starT:3,combo:0,ev:[],clouds:[],cloudT:5,op2:null};
  if(mode=='tour'&&arena==7){const a=G.op,b=G.op2=mkPad(-1,'sparky',true,8);a.who='pixie';a.skin=8;for(const p of[a,b]){p.w=p.bw=62}a.hi=180;b.lo=180;a.x=a.px=90;b.x=b.px=270}
  if(mode=='run'){G.op.w=W+20;G.op.x=180;G.arena=arena=0}
  setup();return G}
const emit=(k,d)=>{if(G.mode!='demo')G.ev.push([k,d])};
const say=(text,sub='',d=1.3,c='#ffe45c')=>{G.ban={text,sub,t:0,d,c}};
function setup(){const a=G.arena;G.bricks=[];G.fire=[];G.stars=[];G.picks=[];
  const row=(y,hp=1)=>{for(let i=0;i<6;i++)G.bricks.push({x:i*60+30,y,w:58,h:16,hp,c:['#e3262e','#ffcb1f','#3fbf6a','#ff8a24','#ffffff','#8260d8'][(i+(y|0))%6]})};
  if(a==0){if(G.mode=='run'){row(T+62);row(T+80)}else{row(T+9);if(G.mode!='tour')row(B-9);else G.bricks=G.bricks.filter((q,i)=>i!=0&&i!=5)}}
  G.barrels=a==2?[{x:90,y:MID-64,v:46},{x:270,y:MID+64,v:-46}]:[];
  G.portals=a==3?[{x:72,y:MID-90},{x:288,y:MID+90}]:[];
  G.op.saves=a==1&&G.mode=='tour'?1:0;G.tide=1;G.dark=0;G.clouds=[];G.cloudT=4}
const other=p=>p==G.me?G.op:G.me;
const posts=()=>G.arena==1&&G.mode!='run'?58:0;
function burst(x,y,c,n=12,v=170,s=4){if(G.parts.length>170)return;for(let i=0;i<n;i++){const a=R01()*6.28,u=v*(.3+R01());G.parts.push({x,y,vx:Math.cos(a)*u,vy:Math.sin(a)*u,t:0,d:.35+R01()*.4,c:Array.isArray(c)?pick(c):c,s:s*(.5+R01())})}}
const pop=(x,y,s,c='#fff',z=20,flip=0)=>G.pops.push({x,y,s,c,z,t:0,flip:flip&&G.mode=='vs'});
const mood=(p,m,d=1)=>{p.mood=m;p.moodT=d};
function startServe(p){G.phase='serve';G.pt=0;G.rally=0;G.serve=p.side;G.fire=[];G.picks=[];G.nextPick=4+R01()*3;if(G.arena==1&&G.mode=='tour')G.op.saves=1;
  G.balls=[{x:p.x,y:p.y-p.side*19,vx:0,vy:0,r:9,sp:(G.mode=="run"?350:315)*LV[G.level].sp,mul:1,spin:0,held:p,last:p,trail:[],ghost:0,pc:0,sup:0}]}
const SPMAX=()=>[440,540,640][G.level]+(G.mode=='run'?Math.min(160,G.hits*1.2):0);
function launch(b){const p=b.held;b.held=null;const a=(R01()-.5)*1.1+clamp(p.v*.0008,-.35,.35);b.vx=Math.sin(a);b.vy=-p.side*Math.cos(a);emit('launch');p.anim=.2;p.think=0;foes(p).forEach(replan)}
function replan(p){const L=LV[G.level],t=[70,56,38,38,34,40,32,92][G.mode=='run'||G.mode=='demo'?6:G.arena];p.err=(R01()+R01()-1)*t*1.7*L.err;const e=other(p);p.aim=(e.x>180?1:-1)*(R01()<.72?-1:1)*(.15+R01()*.6)*p.w/2*.8}
// where will the ball cross this paddle's line?
function predict(b,y){if(!b.vy)return b.x;let n=Math.abs((y-b.y)/b.vy),x=b.x+b.vx*n+b.spin*n*n*26,lo=b.r,hi=W-b.r,w=hi-lo;x=(x-lo)%(2*w);if(x<0)x+=2*w;if(x>w)x=2*w-x;return x+lo}
function think(p,dt){if(G.mode=='run'&&p==G.op){p.x=180;return}
  let b=null,best=9;for(const q of G.balls){if(q.held||q.pass||q.vy*p.side<=0)continue;if(G.op2&&p!=G.me){const x=predict(q,p.y);if(x<p.lo-14||x>p.hi+14)continue}const t=(p.y-q.y)*p.side/(Math.abs(q.vy)*q.sp*q.mul+1);if(t>-.05&&t<best){best=t;b=q}}
  p.think-=dt;if(p.think<=0){p.think=.09+.06/LV[G.level].ai;const held=G.balls.find(q=>q.held==p);
    if(held)p.tx=clamp(p.x+(R01()-.5)*200,p.lo+45,p.hi-45);else if(b&&!(b.ghost>0&&R01()<.6))p.tx=clamp(predict(b,p.y)+p.err*Math.min(1,.45+best)-p.aim,p.lo+p.w/2,p.hi-p.w/2);else if(!b)p.tx=G.op2&&p!=G.me?(p.lo+p.hi)/2+Math.sin(G.t*2+p.lo)*18:180+(other(p).x-180)*.25}
  for(const f of G.fire)if(f.side==p.side&&Math.abs(f.x-p.x)<p.w/2+14&&(p.y-f.y)*p.side<130&&best>.5)p.tx=f.x+(p.x>f.x?1:-1)*(p.w/2+34);
  const sp=[170,205,262,265,300,285,325,108][G.mode=='demo'?6:G.arena]*LV[G.level].ai*(G.mode=='demo'?1.3:1);
  p.x+=clamp(p.tx-p.x,-sp*dt*mob(p),sp*dt*mob(p));
  if(p.charge>=100&&!p.armed&&b&&best<.5&&R01()<.05)arm(p)}
const mob=p=>p.stun>0?0:p.slow>0?.35:1;
function move(p,dx){if(G.phase!='end')p.x=clamp(p.x+dx*mob(p),p.lo+p.w/2,p.hi-p.w/2)}
function arm(p){if(!p||p.charge<100||p.armed||G.phase!='play'&&G.phase!='serve')return;p.armed=1;emit('ready');burst(p.x,p.y,'#ffe45c',14)}
function superShot(p,b){p.charge=0;p.armed=0;b.sup=1;G.shake=10;G.flash=.5;const cn=G.mode!='demo';G.stop=cn?.62:.09;if(cn)G.cut={who:G.op2&&p==G.op?'duo':p.who,side:p.side,t:0,d:.62};emit('super');const e=other(p),x=p.who;burst(b.x,b.y,['#ffe45c','#ff8a24','#fff'],26,300,6);G.rings.push({x:b.x,y:b.y,t:0,c:'#ffe45c'});
  if(G.mode=='run'){b.mul=x=='hero'?1.3:.75;G.fire=[];score(100,b.x,b.y-30);say(x=='hero'?'COMET SMASH!':'DAD JOKE!',x=='hero'?'+100':pick(JOKES),x=='hero'?1.1:2.4);return}
  if(x=='hero'){b.mul=1.65;say('COMET SMASH!',G.mode=='vs'?'E':'',.9)}
  else if(x=='nate'){b.mul=1.2;for(const q of foes(p)){q.slow=1.7;mood(q,'laugh',1.7)};say('DAD JOKE!',pick(JOKES),2.6,'#7ee08a')}
  else if(x=='pixie'){b.mul=1.15;for(let i=0;i<3;i++)puff(70+i*110,MID+(R01()-.5)*150,6);say('GLITTER STORM!','Where did it go?')}
  else if(x=='studs'){b.mul=1.25;{let n=2;for(const q of G.bricks)if(q.y<MID&&q.hp<=0&&n-->0)q.hp=1}say('REBUILD!','New bricks!')}
  else if(x=='mitts'){b.mul=1.5;say('POWER PUNT!')}
  else if(x=='squawk'){b.mul=1.1;G.balls.push({...b,vx:-b.vx||.4,trail:[],mul:1,sup:0});norm(G.balls[G.balls.length-1]);say('DOUBLE SQUAWK!','Two balls!')}
  else if(x=='hoot'){b.ghost=.75;b.mul=1.15;say('NOW YOU SEE IT...')}
  else if(x=='zorbo'){b.spin=(R01()<.5?-1:1)*2.6;b.mul=1.2;say('WARP CURVE!')}
  else if(x=='fang'){b.mul=1.25;for(let i=-1;i<2;i++)G.fire.push({x:clamp(e.x+i*95,20,340),y:T+10,side:e.side,wait:.35+Math.abs(i)*.3});say('TRIPLE FLAME!')}}
function puff(x,y,d=5){if(G.clouds.length<6)G.clouds.push({x,y,v:(R01()<.5?-1:1)*(14+R01()*22),r:36+R01()*12,t:0,d,k:R01()*99|0})}
const GIG=['hee hee!','tee hee!','ha ha ha!','got it!','yours!','to you!'];
function norm(b){let m=Math.hypot(b.vx,b.vy)||1;b.vx/=m;b.vy/=m;if(Math.abs(b.vy)<.36){b.vy=(b.vy<0?-1:1)*.36;b.vx=Math.sign(b.vx)*Math.sqrt(1-.1296)}}
const score=(n,x,y)=>{G.pts+=n;pop(x,y,'+'+n,'#ffe45c',17)};
function hit(p,b){
  if(G.op2&&p!=G.me&&(b.passes||0)<3&&R01()<(b.passes?.4:.5)){const to=p==G.op?G.op2:G.op;b.passes=(b.passes||0)+1;b.y=p.y+18;b.pass={to,t:0,d:.44,x:b.x,y:b.y,h:34+R01()*26};b.last=p;b.mul=1;b.sup=0;b.spin=0;p.anim=.2;mood(p,'laugh',.5);pop(p.x,p.y-26,pick(GIG),'#ffd0ec',17);burst(b.x,b.y,['#ffe45c','#ff9ad5','#fff'],9,150,4);emit('giggle');return}
  const vol=b.passes||0;b.passes=0;const rel=clamp((b.x-p.x)/(p.w/2),-1,1),wall=G.mode=='run'&&p==G.op,perfect=!wall&&Math.abs(rel)<.2&&!p.cpu;
  let a=wall?clamp(Math.atan2(b.vx,Math.abs(b.vy))+(R01()-.5)*.7,-1,1):clamp(rel*.98+p.v*.00035,-1.06,1.06);b.vx=Math.sin(a);b.vy=-p.side*Math.cos(a);b.y=p.y-p.side*(b.r+9);
  b.spin=wall?0:clamp(p.v/420,-1,1)*1.5;b.mul=1;b.sup=0;b.ghost=0;b.last=p;b.pc=.1;b.hops=0;b.sp=Math.min(SPMAX(),b.sp*1.035+(perfect?9:0));p.anim=.2;if(vol){b.mul=1+vol*.04;if(vol>1){pop(b.x,b.y+30,vol>2?'TRIPLE PASS!':'DOUBLE PASS!','#ff9ad5',18)}}for(const q of foes(p)){replan(q);q.think=.1+.1/LV[G.level].ai}
  const c=p.cpu?'#fff':TEAM[p.who];
  if(!wall){G.rally++;G.hits++;G.bestRally=Math.max(G.bestRally,G.rally);const o=lead(p);o.charge=Math.min(100,o.charge+(perfect?24:14)*(G.arena==6?1.25:1));if(p.charge>=100&&!p.said){p.said=1;emit('full',p==G.me?1:0);if(!p.cpu)pop(p.x,p.y-p.side*40,'SUPER READY','#ffe45c',17,p.side<0)}if(p.charge<100)p.said=0;
    if(G.mode=='run'){G.combo=perfect?G.combo+1:0;score(perfect?20:10,b.x,b.y-24);if(G.hits%10==0)nextRun()}
    if(G.rally==8)say('HEATING UP!','8 hit rally',.9,'#ffb01f');if(G.rally==16)say('ON FIRE!','16 hit rally',1,'#ff8a24');if(G.rally==26)say('THUNDER RALLY!','26 hits and counting',1.3);if(G.rally==40)say('LEGENDARY!','40 hits!',1.5,'#ff6fae')}
  if(perfect){p.perfect++;pop(b.x,b.y-p.side*26,'PERFECT!','#ffe45c',19,p.side<0);burst(b.x,b.y,['#ffe45c','#fff'],12,200);emit('perfect',G.rally)}else{burst(b.x,b.y,c,7,130,3);emit(wall?'wall':'hit',G.rally)}
  if(lead(p).armed){p.said=0;superShot(lead(p),b)}}
function nextRun(){G.arena=(G.arena+1)%8;setup();G.flash=.6;score(100,180,MID+60);say(BEST[G.arena].place,'+100 bonus',1.4);emit('arena')}
function wakePick(){const ids=['big','multi','shield','freeze','bolt'];G.picks.push({id:pick(G.mode=='run'?['big','multi','shield','bolt']:ids),x:60+R01()*240,y:MID+(R01()-.5)*130,t:0})}
function take(q,p){emit('pick');burst(q.x,q.y,['#ffe45c','#fff','#45c8ff'],18,220);const e=other(p),n={big:'BIG PADDLE',multi:'MULTI BALL',shield:'SHIELD UP',freeze:'FREEZE!',bolt:'FULL POWER'}[q.id];pop(q.x,q.y,n,'#fff',19,p.side<0);
  if(q.id=='big')p.big=9;if(q.id=='shield')lead(p).shield=1;if(q.id=='freeze')for(const f of foes(p))f.slow=2.4;if(q.id=='bolt')lead(p).charge=100;
  if(q.id=="multi"&&G.balls.length<7){const b=G.balls[0];for(const k of[-.6,.6]){const c=Math.cos(k),s=Math.sin(k),n={...b,vx:b.vx*c-b.vy*s,vy:b.vx*s+b.vy*c,trail:[],mul:1,sup:0,held:null,pass:null,passes:0};norm(n);G.balls.push(n)}}}
function goal(loser,b){const w=other(loser);b.dead=1;G.zaps.push({x:b.x,side:loser.side,t:0});burst(b.x,loser.side>0?B:T,[BEST[G.arena].hot,'#fff','#ff8a24'],34,330,6);G.rings.push({x:b.x,y:loser.side>0?B:T,t:0,c:'#fff'});G.shake=14;G.flash=.55;
  if(G.mode=='run'){if(loser==G.op)return;if(G.balls.some(q=>!q.dead))return;G.hearts--;G.combo=0;mood(G.me,'sad',1.4);emit('lose');if(G.hearts<=0)return finish(0);say(G.hearts==1?'LAST HEART!':'OUCH!','',1.1,'#ff6fae');G.phase='goal';G.pt=0;G.slow=.35;G.slowT=.5;return}
  w.score++;for(const p of pads())mood(p,p.side==w.side?'happy':'sad',1.6);emit(G.mode=='vs'||w==G.me?'goal':'lose');
  if(w.score>=G.lim){G.slow=.22;G.slowT=1.1;return finish(w)}
  if(G.arena==0&&G.mode=='vs'){const d=G.bricks.filter(q=>q.hp<=0&&(q.y<MID)==(loser==G.op));for(let i=0;i<1&&d.length;i++)d.splice(Math.floor(R01()*d.length),1)[0].hp=1}
  const mp=Math.max(w.score,loser.score)==G.lim-1;
  if(!G.balls.some(q=>!q.dead)){say(w==G.me||G.mode=='vs'?'GOAL!':'THEY SCORED',mp?'Match point!':'',1.2,w==G.me?'#ffe45c':'#ff8fa0');G.phase='goal';G.pt=0;G.loser=loser;G.slow=.35;G.slowT=.45}}
function finish(w){G.phase='end';G.pt=0;G.winner=w||null;G.balls=[];say(G.mode=='run'?'GAME OVER':G.mode=='vs'?NAME[w.who].toUpperCase()+' WINS!':w==G.me?(G.op2?'GIGGLE FIT!':'K.O.!'):'SO CLOSE!','',2,'#ffe45c');if(w)for(let i=0;i<5;i++)burst(40+i*70,MID,['#ffe45c','#ff6fae','#45c8ff','#6fe05f'],14,330,7)}
function circ(b,x,y,r){const dx=b.x-x,dy=b.y-y,d=Math.hypot(dx,dy);if(d>=r+b.r||!d)return 0;const nx=dx/d,ny=dy/d,k=b.vx*nx+b.vy*ny;b.x=x+nx*(r+b.r);b.y=y+ny*(r+b.r);if(k<0){b.vx-=2*k*nx;b.vy-=2*k*ny;norm(b)}return 1}
function ball(b,dt){if(b.held){b.x=b.held.x;b.y=b.held.y-b.held.side*19;return}
  if(b.pass){const q=b.pass,u=Math.min(1,(q.t+=dt)/q.d),a=q.to;b.x=q.x+(a.x-q.x)*u;b.y=q.y+(a.y+18-q.y)*u+Math.sin(u*Math.PI)*q.h;if(u>=1){b.pass=null;b.x=a.x+(R01()-.5)*a.w*.7;hit(a,b)}return}
  const v=b.sp*b.mul,py=b.y;b.pc-=dt;b.ghost-=dt;
  if(b.spin){b.vx+=b.spin*dt;b.spin*=Math.exp(-1.1*dt);norm(b)}
  if(G.arena==2){b.x+=G.tide*34*dt}
  if(G.arena==4){const dx=180-b.x,dy=MID-b.y,d=Math.hypot(dx,dy);if(d<150&&!b.sup){const f=(1-d/150)*3.4*dt;b.vx+=dx/d*f;b.vy+=dy/d*f*.5;norm(b)}if(circ(b,180,MID,23)){emit('bounce');burst(b.x,b.y,'#ff8fd0',6)}}
  b.x+=b.vx*v*dt;b.y+=b.vy*v*dt;
  if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx);b.spin*=-.4;emit('wall');burst(b.x-6,b.y,'#fff',4,90,3)}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx);b.spin*=-.4;emit('wall');burst(b.x+6,b.y,'#fff',4,90,3)}
  for(const q of G.bricks)if(q.hp>0&&Math.abs(b.x-q.x)<q.w/2+b.r*.7&&Math.abs(b.y-q.y)<q.h/2+b.r){q.hp=0;burst(q.x,q.y,[q.c,shade(q.c,.3)],14,190,7);emit('brick');G.shake=Math.max(G.shake,4);if(G.mode=='run')score(25,q.x,q.y);if(!b.sup){if(Math.abs(py-q.y)>=q.h/2+b.r-3||Math.abs(b.y-q.y)>q.h/2)b.vy=b.y>q.y?Math.abs(b.vy):-Math.abs(b.vy);else b.vx*=-1}break}
  for(const q of G.barrels)if(circ(b,q.x,q.y,19)){emit('bounce');burst(b.x,b.y,'#e0b070',6);q.hit=.2}
  if(G.portals.length&&b.pc<=0&&(b.hops||0)<5)for(let i=0;i<2;i++){const q=G.portals[i],o=G.portals[1-i];if(Math.hypot(b.x-q.x,b.y-q.y)<22){b.x=o.x+b.vx*6;b.y=o.y+b.vy*6;b.pc=.5;b.hops=(b.hops||0)+1;b.trail=[];emit('portal');burst(q.x,q.y,'#ff8a24',10);burst(o.x,o.y,'#45e0ff',10);break}}
  for(const q of G.picks)if(!q.got&&Math.hypot(b.x-q.x,b.y-q.y)<b.r+19){q.got=1;take(q,G.mode=='run'?G.me:b.last)}
  for(const q of G.stars)if(!q.got&&Math.hypot(b.x-q.x,b.y-q.y)<b.r+17){q.got=1;score(50,q.x,q.y);emit('pick');burst(q.x,q.y,['#ffe45c','#fff'],14)}
  for(const p of pads()){const s=p.side;if(b.vy*s>0&&(b.y-p.y)*s>-b.r-8&&(b.y-p.y)*s<11&&Math.abs(b.x-p.x)<p.w/2+b.r*.75){hit(p,b);return}}
  const P=posts();for(const p of[G.me,G.op]){const s=p.side,gy=s>0?B:T;if((gy-b.y)*s<b.r){
    if(P&&(b.x<P||b.x>W-P)){b.vy=-s*Math.abs(b.vy);b.y=gy-s*b.r;emit('bounce');G.shake=Math.max(G.shake,3)}
    else if(G.mode=='run'&&p==G.op){b.vy=Math.abs(b.vy);b.y=gy+b.r}
    else if(p.shield){p.shield=0;b.vy=-s*Math.abs(b.vy);b.y=gy-s*b.r;b.mul=1;b.sup=0;replan(other(p));emit('save');say('BLOCKED!','',.7,'#7ee08a');burst(b.x,gy,'#7ee08a',22,240)}
    else if(p.saves>0&&!b.sup){p.saves--;p.glove={x:b.x,t:.5};b.vy=-s*Math.abs(b.vy);b.y=gy-s*b.r;emit('save');say('SUPER SAVE!','No saves left',.9,'#ffb870');burst(b.x,gy,'#fff',18)}
    else if((gy-b.y)*s<-12){goal(p,b);return}}}}
function step(dt0){if(!G)return;G.clock+=dt0;
  for(const p of pads()){p.moodT-=dt0;if(p.moodT<=0)p.mood=0;p.anim=Math.max(0,p.anim-dt0);if(p.glove&&(p.glove.t-=dt0)<0)p.glove=null}
  if(G.ban&&(G.ban.t+=dt0)>G.ban.d)G.ban=null;G.shake=Math.max(0,G.shake-dt0*34);G.flash=Math.max(0,G.flash-dt0*2.4);
  for(const z of G.zaps)z.t+=dt0;G.zaps=G.zaps.filter(z=>z.t<.55);if(G.cut){if((G.cut.t+=dt0)>G.cut.d)G.cut=null;if(G.ban)G.ban.t=0}
  if(G.stop>0){G.stop-=dt0;return}if(G.slowT>0){G.slowT-=dt0;dt0*=G.slow}
  const dt=dt0;G.t+=dt;G.pt+=dt;
  for(const q of G.parts){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.96;q.vy=q.vy*.96+120*dt}G.parts=G.parts.filter(q=>q.t<q.d);
  for(const q of G.pops)q.t+=dt;G.pops=G.pops.filter(q=>q.t<.9);for(const q of G.rings)q.t+=dt;G.rings=G.rings.filter(q=>q.t<.5);
  for(const p of pads()){if(p.cpu&&G.phase!='count'&&G.phase!='end')think(p,dt);for(const k of['big','slow','stun','small'])p[k]=Math.max(0,p[k]-dt);
    if(!(G.mode=='run'&&p==G.op)){const w=p.bw*(p.big?1.5:1)*(p.small?.62:1);p.w+=(w-p.w)*Math.min(1,dt*10);p.x=clamp(p.x,p.lo+p.w/2,p.hi-p.w/2)}
    const v=(p.x-p.px)/Math.max(dt,.004);p.v+=(clamp(v,-900,900)-p.v)*Math.min(1,dt*22);p.px=p.x}
  if(G.phase=='count'){if(G.pt>=2.4||G.mode=='demo'){if(G.mode!='demo')emit('go');startServe(G.mode=='run'||G.mode=='tour'?G.me:R01()<.5?G.me:G.op)}else{const n=3-Math.floor(G.pt/.8);if(n!=G.cn){G.cn=n;emit('count')}}return}
  if(G.phase=='serve'){ball(G.balls[0],dt);if(G.pt>(G.mode=='demo'?.5:.95)){launch(G.balls[0]);G.phase='play'}return}
  if(G.phase=='goal'){if(G.pt>.75)startServe(G.mode=='run'?G.me:G.loser);return}
  if(G.phase!='play')return;
  const a=G.arena;
  if(a==2){G.tideT-=dt;if(G.tideT<0){G.tideT=5;G.tide*=-1}for(const q of G.barrels){q.x+=q.v*dt;q.hit=(q.hit||0)-dt;if(q.x<30||q.x>330)q.v*=-1,q.x=clamp(q.x,30,330)}}
  if(a==3){G.portals[0].y=MID-80+Math.sin(G.t*.7)*60;G.portals[1].y=MID+80+Math.sin(G.t*.55+2)*60;}
  if(a==7){G.cloudT-=dt;if(G.cloudT<0){G.cloudT=6+R01()*3;puff(50+R01()*260,MID+(R01()-.5)*170)}for(const q of G.clouds){q.t+=dt;q.x+=q.v*dt;if(q.x<20||q.x>340)q.v*=-1,q.x=clamp(q.x,20,340)}G.clouds=G.clouds.filter(q=>q.t<q.d)}
  if(a==5&&G.mode!='demo'){G.fireT-=dt;if(G.fireT<0){const s=G.mode=='vs'?(G.fs=-(G.fs||1)):1,p=s>0?G.me:G.op;G.fireT=(G.mode=='vs'?2.6:4.6)/LV[G.level].sp;G.fire.push({x:p.x,y:G.mode=='vs'?MID:T+10,side:s,wait:.8})}}
  for(const f of G.fire){if(f.wait>0){f.wait-=dt;if(f.wait<=0)emit('fire');continue}f.y+=f.side*250*LV[G.level].sp*dt;const p=f.side>0?G.me:G.op;if(!f.dead&&Math.abs(f.y-p.y)<16&&Math.abs(f.x-p.x)<p.w/2+9){f.dead=1;p.stun=.35;p.small=2.4;G.shake=9;mood(p,'sad',1);burst(f.x,f.y,['#ff8a24','#ffe45c'],20,240,6);emit('zap');pop(p.x,p.y-p.side*34,'OUCH!','#ff8a24',20,p.side<0)}if(f.y>B+20||f.y<T-20)f.dead=1}G.fire=G.fire.filter(f=>!f.dead);
  if(a==6&&G.mode!='demo'){G.darkT-=dt;if(G.darkT<0){G.darkOn=!G.darkOn;G.darkT=G.darkOn?6:12;if(G.darkOn)say('LIGHTS OUT!','',.9)}G.dark+=((G.darkOn?1:0)-G.dark)*Math.min(1,dt*5)}
  if(G.mode!='demo'){G.nextPick-=dt;if(G.nextPick<0){G.nextPick=(a==6?6:9)+R01()*4;if(G.picks.length<2)wakePick()}for(const q of G.picks)q.t+=dt;G.picks=G.picks.filter(q=>!q.got&&q.t<10)}
  if(G.mode=='run'){G.starT-=dt;if(G.starT<0){G.starT=3.5;if(G.stars.length<3)G.stars.push({x:40+R01()*280,y:T+60+R01()*170})}G.stars=G.stars.filter(q=>!q.got)}
  const n=Math.max(1,Math.ceil(dt*Math.max(...G.balls.map(b=>b.sp*b.mul),1)/3));
  for(const b of[...G.balls]){for(let i=0;i<n&&!b.dead&&G.phase=='play'&&G.stop<=0;i++)ball(b,dt/n);b.trail.push([b.x,b.y]);if(b.trail.length>14)b.trail.shift()}
  G.balls=G.balls.filter(b=>!b.dead)}
