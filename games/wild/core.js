// Game state, clock, input, walking and puzzles.
let G={who:'hero',flags:{},got:{},seen:{},party:[],box:[],bag:{},st:{},open:{},beat:{}},me=null,AUTO=window.AUTO||null,sound0=true;
WHO.x=WHO.kid;WHO.cactus=WHO.kid;
let RUN=0;
const R={map:null,E:[],k:1,fx:0,fy:0,spd:6.4,dir:'down',menus:[],msg:null,busy:0,parts:[],wipe:null,pal:null,st:{stairs:1,flash:0},grass:4,shake:0,cut:null,toast:[],hop:0,safe:null,mode:'title'};
const V4={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},OPP={up:'down',down:'up',left:'right',right:'left'};
// ---- clock
let TM=[];
const wait=(ms,skip)=>new Promise(r=>TM.push({at:now+ms/1000*(AUTO?.004:1),r,skip})),hurry=()=>{for(const t of TM)if(t.skip)t.at=0};
const runTimers=()=>{const d=TM.filter(t=>t.at<=now);if(d.length){TM=TM.filter(t=>t.at>now);d.forEach(t=>t.r())}};
// ---- talking
const SPEAK={bram:'Old Bram',doug:'Doug',murk:'Ms. Murk',baron:'Baron Dim',tess:'Tess',clover:'Clover',ash:'Ash',finn:'Captain Finn',coral:'Coral',gale:'Gale',lunk:'Sir Lunk',hoot:'Headmaster Hoot',hero:'E',nate:'Nate Daddy',grunt:'Dimmer',kid:'Kid',girl:'Camper',farmer:'Farmer',lady:'Neighbor',granny:'Granny',hiker:'Hiker',sailor:'Sailor',student:'Student',skier:'Skier'};
for(const id in CastKit.CAST)SPEAK[id]=CastKit.CAST[id].name;
const say=(text,who,o={})=>new Promise(res=>{if(AUTO){AUTO.said?.(text,who);return res()}R.msg={text,who:who=='x'?0:who,t:now,...o,res:()=>{R.msg=null;res()}};$('#say').textContent=(who&&SPEAK[who]?SPEAK[who]+': ':'')+text});
const note=text=>say(text);
const open=(kind,x={})=>new Promise(res=>{if(AUTO&&AUTO[kind]){return res(AUTO[kind](x))}const m={kind,t:now,cur:0,...x};m.res=v=>{const i=R.menus.indexOf(m);if(i<0)return;R.menus.splice(i,1);res(v)};R.menus.push(m)});
const ask=(q,opts,o={})=>open('ask',{q,opts,...o});
const toast=(t,c='#ffcf3f')=>{if(!AUTO)R.toast.push({t,c,at:now})};
const script=async fn=>{if(R.busy>20)return;const n=RUN;R.busy++;held=null;pad=null;try{await fn()}catch(e){console.error(e);window.ERR=(window.ERR||'')+e.stack}finally{if(n==RUN)R.busy=Math.max(0,R.busy-1)}};
const give=(it,n=1)=>{if(it=='studs')G.studs+=n;else G.bag[it]=(G.bag[it]||0)+n};
const ITEM={snack:{n:'Trail Snack',d:'Gives one friend 40 health.',c:60},bigsnack:{n:'Big Snack',d:'Gives one friend 110 health.',c:180},soup:{n:'Hot Soup',d:'Wakes up a napping friend, good as new.',c:300},bell:{n:'Cow Bell',d:'Wakes, cools and steadies a friend. CLANG.',c:90},goldball:{n:'Gold Ball',d:'Makes the gold zone a lot bigger for one kick.',c:400},studs:{n:'studs'}};
const healAll=()=>G.party.forEach(m=>{m.hp=stat(m).hp;m.st='';m.stn=0});
const lead=()=>G.party[0];
const heroXY=()=>{const M=MAPS[R.map];if(!M||BT)return[W/2,HT/2];const c=camera(M);return[X()*16+8-c[0],Y()*16+8-c[1]]};
const camera=M=>[M.w*16<W?(M.w*16-W)/2:clamp(X()*16+8-W/2,0,M.w*16-W),M.h*16<HT?(M.h*16-HT)/2:clamp(Y()*16+4-HT/2,0,M.h*16-HT)];
// ---- moving between places
const refresh=async()=>{const M=MAPS[R.map];const keep=new Map(R.E.filter(e=>e.k=='hedge'||e.k=='ball').map((e,i)=>[i,e]));const same=R.emap==R.map;R.E=M.ents().filter(e=>!e.show||e.show()||e.k=='npc'||e.k=='zone'||e.k=='gate');R.emap=R.map;
  if(same){let i=0;R.E=R.E.map(e=>e.k=='hedge'||e.k=='ball'?keep.get(i++)||e:e)}
  R.E.forEach((e,i)=>{if(e.show)e.hide=!e.show();if(e.k=='chest'){e.id=R.map+e.x+'_'+e.y;e.open=!!G.open[e.id]}if(e.k=='tr'){e.id=R.map+e.x+'_'+e.y;e.done=!!G.beat[e.id]}if(e.k=='lantern')e.lit=F('L'+e.i)});R.st.lit=M.lan?F('L'+M.lan):1};
const placeSong=()=>play(MAPS[R.map].song);
async function goTo(map,x,y,dir,o={}){const n=RUN;R.busy++;if(!o.cut){R.wipe={t:now,k:'iris'};tone(520,.12,.03,'triangle',260);await wait(330)}
  if(Object.keys(cache).length>420)for(const k in cache)delete cache[k];
  R.map=G.map=map;R.emap='';R.late=0;G.x=x;G.y=y;R.fx=x;R.fy=y;R.k=1;G.dir=dir||G.dir;R.st.stairs=1;R.safe=[x,y];R.grass=4;await refresh();setPal(x,y);placeSong();R.mode='walk';
  if(R.named!=map&&map!='home'){R.named=map;R.banner={t:now+.25,n:MAPS[map].name}}
  save();if(n==RUN)R.busy=Math.max(0,R.busy-1)}
const setPal=(x=G.x,y=G.y)=>{const m=lead();R.pal=m&&{id:m.id,glow:m.glow,x,y,fx:x,fy:y,dir:'left'}};
// ---- what blocks the way
const tile=(x,y)=>MAPS[R.map].g[y]?.[x]??'T';
const inR=(e,x,y)=>x>=e.x&&x<e.x+(e.w||1)&&y>=e.y&&y<e.y+(e.h||1);
const entAt=(x,y)=>R.E.find(e=>!e.hide&&e.k!='zone'&&e.k!='warp'&&e.k!='gull'&&inR(e,x,y));
const openTile=(x,y)=>{const c=tile(x,y);return'.pgfdacmo'.includes(c)||(c=='1'||c=='2')&&R.st.stairs==+c||(c=='w'||c=='v')&&R.map=='sea'};
const free=(x,y)=>openTile(x,y)&&!entAt(x,y);
const ahead=()=>[G.x+V4[G.dir][0],G.y+V4[G.dir][1]];
const VERB={npc:'Talk',tr:'Talk',sign:'Read',chest:'Open',lantern:'Light',ball:'Kick',bell:'Ring',lever:'Pull',bld:'Go in',gate:'Look',hedge:'Push'};
const thing=()=>{const[x,y]=ahead(),e=entAt(x,y);if(!e||e.k=='prop'||e.k=='chest'&&e.open||e.k=='lantern'&&e.lit)return null;if(e.k=='bld'&&(G.dir!='up'||x!=e.dx))return null;if(e.k=='lantern')return F('win'+e.i)?[e,'Light']:[e,'Look'];return[e,e.sign?'Read':e.mon?'Pet':VERB[e.k]]};
function act(){if(R.busy||R.k<1||R.mode!='walk')return;const t=thing();if(!t)return;const e=t[0];tone(660,.05,.03);
  script(async()=>{
    if(e.k=='npc'){const o=e.dir;if(!e.mon)e.dir=OPP[G.dir];String(e.talk)=='async()=>{}'?await zoneHere(1):await e.talk();e.dir=o;await refresh()}
    else if(e.k=='tr'){e.dir=OPP[G.dir];e.done?await say(e.post,e.who):await challenge(e)}
    else if(e.k=='sign'){e.run?await e.run():await note(e.text)}
    else if(e.k=='chest'){e.open=1;G.open[e.id]=1;give(e.it,e.n);jingle('item');const c=camera(MAPS[R.map]);burst(e.x*16+8-c[0],e.y*16-c[1],['#ffe45c','#fff','#ff9a1f'],26,{k:'star'});await note(e.it=='studs'?`You found ${e.n} studs!`:`You found ${e.n>1?e.n+' of these: ':'a '}${ITEM[e.it].n}! ${ITEM[e.it].d}`);save()}
    else if(e.k=='lantern'){F('win'+e.i)?await lightLantern(e):await note('It is cold and dark. The Keeper has to say yes before you can light it.')}
    else if(e.k=='ball')await kickBall(e);
    else if(e.k=='bell'){tone(988,.5,.05,'triangle',970);tone(1480,.4,.03,'sine');const c=camera(MAPS[R.map]);ring(e.x*16+8-c[0],e.y*16-c[1],'#ffcf3f',50);R.emap='';await refresh();await note(R.map=='keep'?'DING! The ball rolled back to where it started.':'DING! All the loose hedges shuffled back to where they started.')}
    else if(e.k=='lever'){R.st.stairs=3-R.st.stairs;R.shake=.5;tone(160,.5,.07,'sawtooth',90);hiss(.5,.04);await wait(300);if(!F('lever1')){set('lever1');await note('Somewhere, a staircase slides away. Somewhere else, a new one slides in.')}}
    else if(e.k=='bld')await e.act();
    else if(e.k=='gate')await note(e.why||'The castle gate is shut. Maybe the ball knows what to do.')})}
// ---- walking
let held=null,pad=null;
async function walkBack(dir){G.dir=dir;for(let i=0;i<2;i++){const[x,y]=ahead();if(!free(x,y))break;step(x,y);while(R.k<1)await wait(16)}R.late=0}
const step=(x,y)=>{if(R.pal){R.pal.fx=R.pal.x;R.pal.fy=R.pal.y;R.pal.x=G.x;R.pal.y=G.y;if(R.pal.x!=R.pal.fx)R.pal.dir=R.pal.x>R.pal.fx?'right':'left'}R.fx=G.x;R.fy=G.y;R.tx=x;R.ty=y;R.k=0};
const isHot=(x,y)=>'ac'.includes(tile(x,y))&&hotPhase(tile(x,y),now)==1;
const sendBack=(why,c)=>script(async()=>{R.shake=.4;R.hurt=now;const[x,y]=heroXY();burst(x,y,c,22);tone(300,.3,.07,'square',90);await wait(260);G.x=R.fx=R.safe[0];G.y=R.fy=R.safe[1];R.k=1;setPal();if(!F('tip'+why[0])){set('tip'+why[0]);await note(why[1])}});
// ---------- tap the map to walk there (and talk, open, read or go in when you arrive)
function route(goal,noGrass){const K=(x,y)=>x+y*99,P=new Map([[K(G.x,G.y),null]]),q=[[G.x,G.y]];let best=null,bd=1e9;
  for(let i=0;i<q.length;i++){const[x,y]=q[i],d=goal(x,y);if(d<bd){bd=d;best=[x,y];if(!d)break}for(const k in V4){const a=x+V4[k][0],b=y+V4[k][1];if(P.has(K(a,b))||!free(a,b)||'acm'.includes(tile(a,b))||noGrass&&tile(a,b)=='g')continue;P.set(K(a,b),[x,y]);q.push([a,b])}}
  const L=[];for(let c=best;c&&(c[0]!=G.x||c[1]!=G.y);c=P.get(K(...c)))L.unshift(c);return{L,d:bd}}
function tapWalk(px,py,drag){const c=camera(MAPS[R.map]),x=Math.floor((px+c[0])/16),y=Math.floor((py+c[1])/16),busy=R.k<1;if(busy&&!drag&&R.auto==null){R.tapNext=[x,y];return}aim(x,y,drag)}
function aim(x,y,drag){if(R.k<1){R.tapNext=[x,y];R.tapDrag=drag;return}
  const hit=e=>e&&e.k!='prop'&&!(e.k=='chest'&&e.open)&&!(e.k=='bld'&&e.p=='castle');let e=drag?null:entAt(x,y);if(!drag&&!hit(e)){const u=entAt(x,y+1);if(hit(u)&&u.k!='bld')e=u}if(!hit(e))e=null;
  // puzzle tiles, loose hedges and the ball: one tap is one step, push or kick
  const beside=Math.abs(x-G.x)+Math.abs(y-G.y)==1;if(beside&&!drag&&!e&&'acm'.includes(tile(x,y))&&free(x,y)){R.auto={L:[[x,y]],x,y,t:now};return}
  const near=e?e.k=='bld'?(a,b)=>Math.abs(a-e.dx)+Math.abs(b-e.y-e.h):(a,b)=>{const qx=clamp(a,e.x,e.x+(e.w||1)-1),qy=clamp(b,e.y,e.y+(e.h||1)-1);return Math.abs(a-qx)+Math.abs(b-qy)-1}:(a,b)=>Math.abs(a-x)+Math.abs(b-y);
  let r=route(near,1);const r2=route(near);if(r.d>r2.d||r.L.length>r2.L.length+8)r=r2;const ok=e?r.d==0:1;R.auto={L:r.L,e:ok?e:null,push:!r.L.length,x:e?(e.k=='bld'?e.dx:e.x):r.L.at(-1)?.[0]??G.x,y:e?(e.k=='bld'?e.y+e.h-1:e.y):r.L.at(-1)?.[1]??G.y,t:now};if(!drag){tone(ok&&r.d<4?820:300,.04,.03);G.st.taps=(G.st.taps||0)+1}}
function autoDir(){const A=R.auto;if(!A)return null;if(A.L.length){const[x,y]=A.L.shift();const d=Object.keys(V4).find(k=>G.x+V4[k][0]==x&&G.y+V4[k][1]==y);if(d&&free(x,y))return d;R.auto=null;return null}
  R.auto=null;const e=A.e;if(!e||e.hide||!R.E.includes(e))return null;if(e.k=='bld'){G.dir='up';act();return null}for(const k in V4)if(inR(e,G.x+V4[k][0],G.y+V4[k][1])){G.dir=k;if(e.k=='hedge'){if(A.push)return k}else if(e.k!='ball'||A.push)act();break}return null}
function tickWalk(dt){
  if(R.k<1){R.k=Math.min(1,R.k+dt*R.spd);if(R.k==1){G.x=R.tx;G.y=R.ty;R.fx=G.x;R.fy=G.y;G.steps=(G.steps||0)+1;R.late=1}}if(R.late&&!R.busy&&R.k==1&&R.mode=='walk'){R.late=0;arrive()}
  const M=MAPS[R.map];
  for(const e of R.E){if(e.hide)continue;
    if(e.k=='gull'){e.rx+=e.v*dt;const nx=Math.round(e.rx+Math.sign(e.v)*.5);if(!'wv'.includes(tile(nx,e.y))){e.v*=-1;e.rx+=e.v*dt*2}if(!R.busy&&Math.abs(e.rx-X())<.72&&Math.abs(e.y-Y())<.72&&'wv'.includes(tile(G.x,G.y)))sendBack(['gull','BONK! The gull knocked you back to the last beach. Watch which way they fly, then go behind them.'],['#fff','#8fd0ff'])}
    if(e.mx!=null){e.mk=Math.min(1,e.mk+dt*6);e.rx=lerp(e.mx,e.x,e.mk);e.ry=lerp(e.my,e.y,e.mk);if(e.mk==1){e.mx=null;delete e.rx;delete e.ry}}}
  if(R.map=='steps'&&!R.st.lit){const q=now%3.4;if(q<dt*1.5&&!R.busy&&G.y<24&&G.y>12){hiss(.5,.05);tone(90,.5,.05,'sawtooth',40)}R.st.flash=q<1.25?1-q/1.25:0}else R.st.flash=0;
  if(R.map=='forge'&&!R.busy&&R.k==1&&isHot(G.x,G.y))sendBack(['hot','Hot hot hot! You hopped all the way back. Step on a stone right after it cools down.'],['#ff7a2f','#ffe45c']);
  if(R.busy||pad||held)R.auto=R.tapNext=null;if(R.k==1&&R.tapNext){const[q,w]=R.tapNext;R.tapNext=null;aim(q,w,R.tapDrag);R.tapDrag=0}
  if(!R.busy&&R.mode=='walk'&&R.k==1){const d=pad||held||autoDir();if(d){if(G.dir!=d){G.dir=d}const[x,y]=ahead();
    if(free(x,y))step(x,y);else{const e=entAt(x,y);if(e?.k=='hedge'){const[dx,dy]=V4[d];if(free(x+dx,y+dy)&&e.mx==null){e.mx=x;e.my=y;e.mk=0;e.x+=dx;e.y+=dy;tone(140,.14,.05,'sawtooth',90);hiss(.12,.03);step(x,y)}}
      else if(e?.k=='bld'&&d=='up'&&x==e.dx&&!R.bumped){R.bumped=1;act()}}}else R.bumped=0}}
const X=()=>R.k<1?lerp(R.fx,R.tx,R.k):G.x,Y=()=>R.k<1?lerp(R.fy,R.ty,R.k):G.y;
function arrive(){const x=G.x,y=G.y,c=tile(x,y),M=MAPS[R.map];
  if(!'wvacm'.includes(c))R.safe=[x,y];
  const w=R.E.find(e=>e.k=='warp'&&inR(e,x,y));if(w){const T2=MAPS[w.to],ox=w.w>1?x-w.x:0,oy=w.h>1?y-w.y:0,ok=T2.g[w.ty+oy]?.[w.tx+ox];script(()=>goTo(w.to,w.tx+(ok&&'.pd'.includes(ok)?ox:0),w.ty+(ok&&'.pd'.includes(ok)?oy:0),w.dir));return}
  const z=R.E.find(e=>e.k=='zone'&&e.show()&&inR(e,x,y));if(z){script(async()=>{await z.run();await refresh()});return}
  if(c=='m'&&!M.safe.has(x+','+y)&&!F('L4')){sendBack(['zap','ZAP! That tile was not safe. Watch for the flash, then follow the glowing path.'],['#ffe45c','#fff']);return}
  for(const e of R.E)if(e.k=='tr'&&!e.done&&!e.hide){const[dx,dy]=V4[e.dir];for(let i=1;i<=e.sight;i++){const px=e.x+dx*i,py=e.y+dy*i;if(px==x&&py==y){script(()=>spotted(e));return}if(!free(px,py))break}}
  if((c=='g'||c=='v')&&M.wild&&G.party.length&&--R.grass<=0&&Math.random()<.2&&!(AUTO&&AUTO.calm)){R.grass=5;script(()=>wildBattle())}}
async function spotted(e){e.bang=1;tone(990,.12,.06);tone(1320,.2,.05);await wait(620);e.bang=0;const[dx,dy]=V4[e.dir];
  while(Math.abs(e.x+dx-G.x)+Math.abs(e.y+dy-G.y)>0){e.mx=e.x;e.my=e.y;e.mk=0;e.step=1;e.x+=dx;e.y+=dy;if(AUTO)e.mx=null;while(e.mx!=null)await wait(16)}e.step=0;G.dir=OPP[e.dir];await challenge(e)}
async function challenge(e){await say(e.pre,e.who);const ok=await fight(e.n,e.who,e.team,{});if(ok){G.beat[e.id]=1;e.done=1;const s=40+e.team.at(-1)[1]*12;G.studs+=s;toast('+'+s+' studs');await say(e.post,e.who);save()}else{await say('You did great! Go get some rest and try me again.',e.who);await toInn()}}
// ---- the castle ball
async function kickBall(e){let[dx,dy]=V4[G.dir];R.hop=.3;tone(200,.12,.09,'square',90);hiss(.08,.05);let n=0;
  for(;n++<80;){const x=e.x+dx,y=e.y+dy,c=tile(x,y);if(c=='/'||c=='\\'){e.mx=e.x;e.my=e.y;e.mk=0;e.x=x;e.y=y;if(AUTO)e.mx=null;while(e.mx!=null){e.mk+=.12;await wait(12)}tone(700,.1,.05);const c2=camera(MAPS[R.map]);burst(x*16+8-c2[0],y*16+8-c2[1],['#ff7a2f','#fff'],8);[dx,dy]=c=='/'?[-dy,-dx]:[dy,dx];continue}
    if(!'.pgfo'.includes(c)||entAt(x,y)&&entAt(x,y)!=e||x==G.x&&y==G.y)break;e.mx=e.x;e.my=e.y;e.mk=0;e.x=x;e.y=y;if(AUTO)e.mx=null;while(e.mx!=null){e.mk+=.16;await wait(12)}
    if(c=='o'){set('ball');jingle('big');R.shake=.5;burst(W/2,HT/2,['#ffe45c','#e3424a','#fff','#4fb648'],70,{k:'brick',v:170});R.big={t:now,s:'GOOOOAL!'};await wait(1300);await refresh();await note('The target lights up. With a long, grumpy creak, the castle gate slides open!');award('goal',3,'Scored on the castle gate');save();return}}
  tone(120,.1,.06,'square',70)}
// ---- saving and the scoreboard numbers
const score=()=>{const c=Object.keys(G.got).length,s=Object.keys(G.seen).length,l=[1,2,3,4,5,6,7].filter(i=>F('L'+i)).length,t=[...G.party,...G.box].map(m=>m.lv).sort((p,q)=>q-p).slice(0,6).reduce((p,q)=>p+q,0);return c*100+s*20+l*500+(G.st.perfect||0)*5+(G.st.goals||0)*10+(G.st.gaunt||0)*150+t*10+(F('end')?3000:0)};
const count=o=>Object.keys(o).length,lit=()=>[1,2,3,4,5,6,7].filter(i=>F('L'+i)).length;
const slim=m=>({id:m.id,lv:m.lv,mv:m.mv,glow:m.glow?1:0});
let lastStat='';
function save(){if(!me||!G.party||!R.map||AUTO?.nosave)return;const d=JSON.parse(JSON.stringify(G));if('wvacm'.includes(tile(d.x,d.y))&&R.safe&&R.map==d.map){d.x=R.safe[0];d.y=R.safe[1]}
  if(me.solo){const all=me.save&&me.save.p?me.save:{p:{}};all.p[G.who]=d;EG.save(all)}else EG.save(d);
  const now_=[count(G.got),lit(),score(),G.st.gaunt||0,G.st.perfect||0,G.st.glow||0,G.st.goals||0].join();if(now_!=lastStat){lastStat=now_;
    if(!me.solo){EG.stat('caught',count(G.got),{name:'Wildlings caught',label:count(G.got)+' of 67'});EG.stat('lanterns',lit(),{name:'Lanterns lit',label:lit()+' of 7'});EG.stat('perfect',G.st.perfect||0,{name:'Perfect hits'});EG.stat('goals',G.st.goals||0,{name:'Goals kicked'});EG.stat('gaunt',G.st.gaunt||0,{name:'Best battle streak'});EG.stat('glow',G.st.glow||0,{name:'Rare glowing finds'});EG.stat('trail',score(),{name:'Trail score',label:score().toLocaleString()})}
    EG.share(shareOf(d))}}
const shareOf=d=>({v:1,team:d.party.map(slim),caught:count(d.got),lit:[1,2,3,4,5,6,7].filter(i=>d.flags['L'+i]).length,perfect:d.st.perfect||0,goals:d.st.goals||0,gaunt:d.st.gaunt||0,glow:d.st.glow||0,score:d==G?score():d.score0||0,end:d.flags.end?1:0});
// the other player's numbers: from the arcade, or from the other save on this device
const rivalShare=()=>{if(!me)return null;if(!me.solo)return me.rival?.share||null;const d=me.save?.p?.[RV()];if(!d)return null;const g=G;G=d;const s=score();G=g;return{...shareOf(d),score:s}};
// if somebody went back to the title while we waited, the old scene stays asleep
const same=async p=>{const n=RUN,r=await p;if(n!=RUN)await new Promise(()=>{});return r};
async function award(id,stars,why){try{const r=await same(EG.award(id,stars,why));if(r?.earned)toast('+'+r.earned+(r.earned>1?' stars: ':' star: ')+why,'#ffe45c')}catch{}}
