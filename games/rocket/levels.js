'use strict';
// Every flight is a list of set pieces. Words in quotes after who: are radio lines.
const at=(S,t,f)=>S.push([t,f]),sgn=()=>Math.random()<.5?-1:1;
const CH={ // each returns how many seconds it takes
 rings(S,t){const a=sgn(),b=rr(0,3);for(let i=0;i<4;i++)at(S,t+i*1.25,()=>{const x=Math.sin(b+i*.9)*8*a,y=1+Math.sin(b+i*1.4)*4;rg(x,y);bits(x,y,4)});return 5.6},
 vee(S,t){at(S,t,()=>WV.vee(F.w.foes[0],4+Math.min(3,F.L/5|0),rr(-3,3),rr(2,5)));return 5.5},
 vee2(S,t){at(S,t,()=>WV.vee(F.w.foes[1],3,-6,2));at(S,t+2,()=>WV.vee(F.w.foes[0],3,6,5));return 7},
 snake(S,t){const d=sgn();at(S,t,()=>WV.snake(F.w.foes[0],7,d));return 7},
 flank(S,t){at(S,t,()=>{WV.flank(F.w.foes[1],3+Math.min(3,F.L/5|0));if(!F.fk){F.fk=1;say('mate','Behind you! Coming over the top!')}});return 7},
 wall(S,t){at(S,t,()=>WV.wall(F.w.foes[0]));return 7.5},
 dive(S,t){at(S,t,()=>{WV.dive(F.w.foes[1],3+Math.min(3,F.L/6|0))});return 6.5},
 drift(S,t){at(S,t,()=>WV.drift(F.w.foes[1],6));return 7},
 bag(S,t){at(S,t,()=>WV.bag(rr(-4,4),3));return 7.5},
 tur(S,t){at(S,t,()=>{if(F.w.gr)for(const x of[-9,0,9])WV.tur(x);else WV.drift(F.w.foes[1],4)});at(S,t+2,()=>{if(F.w.gr){WV.tur(-5);WV.tur(5)}});return 6},
 slalom(S,t){let s=sgn();for(let i=0;i<5;i++)at(S,t+i*1.35,()=>{s=-s;sol(F.w.col[0],s*6);sol(F.w.col[0],s*13);bits(-s*6,rr(-2,3),3)});return 7.5},
 gates(S,t){for(let i=0;i<3;i++)at(S,t+i*2,()=>{const x=[0,7,-6][i];arch(x);rg(x,1,-214);bits(x,1,4)});return 7},
 field(S,t){for(let i=0;i<13;i++)at(S,t+i*.5,()=>{const x=rr(-15,15),y=rr(-5,8);if(F.w.gr)sol(pick([F.w.low[0],F.w.col[0]]),x);else sol(i%3?F.w.col[0]:F.w.low[0],x,{y})});return 7.5},
 low(S,t){for(let i=0;i<3;i++)at(S,t+i*1.8,()=>{for(const x of[-11,0,11])sol(F.w.low[0],x+rr(-2,2));bits(0,4,4)});return 6.5},
 tunnel(S,t){for(let i=0;i<22;i++)at(S,t+i*.42,()=>{const q=F.dist*.011;solids.push({m:'hoop',kind:'hoop',x:Math.sin(q)*7,y:2+Math.cos(q*.8)*4,z:-215,s:1,rz:i*.2});if(i%5==2)rg(Math.sin(q)*7,2+Math.cos(q*.8)*4,-216);if(i%4==3)sponge(Math.sin(q)*7+rr(-6,6),2+rr(-5,5))});return 11},
 mines(S,t){for(let i=0;i<10;i++)at(S,t+i*.55,()=>sponge(rr(-13,13),rr(-5,8)));return 7},
 lava(S,t){at(S,t,()=>{if(!F.lv){F.lv=1;say('clutch','Lava spouts! They go off on the beat. Wait for it, then go.')}});for(let i=0;i<6;i++)at(S,t+i*1.1,()=>{for(const x of i%2?[-10,0,10]:[-5,5])spoutAt(x,i)});return 8},
 bubs(S,t){at(S,t,()=>{if(!F.bb){F.bb=1;say('clutch','Bubbles will trap the ship. ROLL pops you right out!')}});for(let i=0;i<9;i++)at(S,t+i*.6,()=>solids.push({m:'bubble',kind:'bub',x:rr(-12,12),y:rr(-4,8),z:-200,s:1.7,v:36,r:2,hp:3}));return 7},
 wind(S,t){const s=sgn();at(S,t,()=>{F.wind=s*13;F.windT=3.2;cue(s>0?'Suction! Steer left!':'Suction! Steer right!');play(SFX,'roll')});at(S,t+.3,()=>{sol(F.w.col[0],s*13);});at(S,t+2.2,()=>{sol(F.w.col[0],s*9);bits(-s*6,1,6)});return 6.5},
 rush(S,t){at(S,t,()=>{F.rush=1.55;cue('Full throttle!')});for(let i=0;i<7;i++)at(S,t+i*.9,()=>{const x=Math.sin(i*1.3)*9,y=Math.cos(i*1.7)*4+2;rg(x,y);sol(F.w.col[0],x>0?x-13:x+13)});at(S,t+7.5,()=>F.rush=1);return 9},
 fork(S,t){at(S,t,()=>{F.hold=1;say('juniper','Two paths! Blue is calmer. Red is rough, but I smell gold.');const A=()=>{F.path=F.x>0?1:0;F.hold=0;cue(F.path?'Rough road!':'Easy does it!');play(SFX,'ring');return 1};rings.push({x:-8,y:2,z:-215,big:1,c:'#45b8ff',on:A});rings.push({x:8,y:2,z:-215,big:1,c:'#ff3b4e',on:()=>1})});
  at(S,t+.1,()=>{const q=[];let u=F.et+.2;if(F.path){for(const k of['flank','bag'])u+=CH[k](q,u)*.55;q.push([u-3,()=>goldAt(2,rr(-9,9),rr(-2,7))])}else{u+=CH.rings(q,u);q.push([u-2,()=>pk.push({m:'fix',x:0,y:2,z:-200})])}F.ev.push(...q);F.ev.sort((a,b)=>a[0]-b[0])});return 10},
 g0(S,t){at(S,t,()=>{if(F.w.arch){const x=sgn()*5;sol(F.w.arch,x);goldAt(0,x,5.4,-214)}else goldAt(0,sgn()*13,8)});return 2},
 g1(S,t){at(S,t,()=>{const x=rr(-8,8),y=rr(0,6);foes.push({m:'bubble',t:0,x,y,z:-190,hp:9,r:2.8,s:1.1,sh:1e9,pts:300,drop:0,f(e,dt){e.z+=33*dt;pk.length<99&&draw('goldb',e.x,e.y,e.z+2.6,0,e.t*2,0,.9);glow(e.x,e.y,e.z+3,4,'#ffd23f',.5)},onDie(e){goldAt(1,e.x,e.y,e.z)}})});return 3},
 fix(S,t){at(S,t,()=>pk.push({m:'fix',x:rr(-7,7),y:rr(-1,5),z:-200}));return 1}};
const goldAt=(g,x,y,z=-205)=>pk.push({m:'goldb',g,x,y,z});
const sponge=(x,y)=>{foe('sponge',{hp:3,x,y,z:-212,r:1.9,sh:1e8+1,f(e,dt){e.z+=spd()*dt;e.rz=Math.sin(e.t*2)*.2}})};
function spoutAt(x,i){solids.push({m:'spout',x,y:GY,z:-215,s:1.1,f(s){const k=(F.t*.75+i*.5)%1,on=k<.45,h=on?ss(0,.12,k)*(1-ss(.36,.45,k)):0;s.bx=h>.5?[[0,6.5,1.5,7]]:null;if(h>.03){draw('lavaj',s.x,GY+1,s.z,0,0,0,[1.1,h*1.5,1.1]);glow(s.x,GY+9*h,s.z+1,5,'#ff8a24',.5*h)}else if(k>.8)glow(s.x,GY+2,s.z,3,'#ffcb2e',.8)}})}
function makeScript(c){const S=[];let t=.6;for(const q of c.skip?[]:c.s||[]){const m=/^(\w+): ?(.+)$/.exec(q);if(m){at(S,t,()=>{say(m[1],m[2]);if(m[1]=='blaze'){setRook();F.rookie=1}if(m[1]=='sparky'&&/Snack/.test(m[2]))pk.push({m:'fix',x:F.x*.5,y:2,z:-120})});continue}t+=CH[q](S,t)*(q=='say'?1:1-Math.min(.15,(c.L||0)*.007))}if(c.L>2&&!c.deep&&!c.boss){const P=['dive1','mine3','vee3','tur1'],gap=Math.max(7,13-c.L*.38);for(let u=9;u<t-6;u+=gap*rr(.8,1.2))at(S,u,()=>{const k=pick(P),n=F.L>9?1:0;if(k=='dive1')WV.dive(F.w.foes[1],2+n);else if(k=='mine3')for(let i=0;i<3+n;i++)sponge(rr(-12,12),rr(-4,7));else if(k=='vee3')WV.vee(F.w.foes[0],3+n,rr(-7,7),rr(0,5));else F.w.gr?WV.tur(rr(-10,10)):WV.drift(F.w.foes[1],2+n)})}
 if(c.boss){at(S,t+(c.s?.length?2.5:1.5),()=>startBoss(c.boss))}else if(!c.deep)at(S,t+1,()=>{rings.push({x:0,y:2,z:-215,big:1,c:'#ffcb2e',on(){winFlight();return 1}});bits(0,2,8)});return S.sort((a,b)=>a[0]-b[0])}
// ---------- the whole story, world by world
const STORY=[
 {w:'moon',n:'Studmoon',boss:'sweeps',piece:'the foundation',f:[
  ['First Flight',['clutch: Left thumb steers. Right thumb fires. You have got this!','rings','mate: I am right on your wing. Let us go get that Beacon back.','vee','slalom','clutch: Shots coming! ROLL bounces them back.','tur','g1','gates','snake','g0','vee','fork','rings']],
  ['Lighthouse Lane',['juniper: Mission control here. The lighthouses are lit, and all of us are rooting for you.','gates','vee','slalom','g0','flank','low','juniper: STORM clears the whole sky. You get two a flight.','wall','g1','fork','snake']],
  ['The Broom Patrol',['tidy: Who left all these bricks on my nice clean moon?','dive','gates','flank','g1','tur','bag','slalom','g0','fork','vee2','rings']]],
  b:['tidy: This moon is a MESS. Sir Sweeps-a-Lot, tidy them up!','vee','gates']},
 {w:'crumb',n:'The Crumb Belt',boss:'fluff',piece:'the red ring',f:[
  ['Breakfast Time',['juniper: Asteroids made of toast. You can blast them, but please do not eat them.','field','vee','rings','g0','field','snake','g1','fork','vee2']],
  ['Cereal Storm',['mate: I skipped breakfast for this. Worth it.','drift','field','g1','flank','field','bag','g0','fork','wall']],
  ['Crust and Dust',['tidy: Crumbs! Crumbs everywhere! Release the bunnies!','wall','dive','field','g0','snake','bag','g1','fork','field','flank']]],
  b:['mate: Why is that asteroid... breathing?','field','snake']},
 {w:'ice',n:'Frostbrick',boss:'foot',piece:'the yellow ring',f:[
  ['Slippery When Brick',['juniper: The air is icy. The ship keeps sliding, so steer early.','rings','slalom','vee','g0','gates','drift','g1','fork','flank']],
  ['Ice Cream Canyon',['mate: If we crash, please crash into the strawberry one.','low','vee2','sparky: Hee hee hee!','mate: Did our snack box just giggle?','gates','pixie: Shhh! They will hear us!','g1','slalom','bag','g0','rush','fork','wall']],
  ['The Big Freeze',['tidy: Frozen solid and perfectly still. Just how I like it.','dive','slalom','tur','g0','flank','gates','bag','g1','fork','rush']]],
  b:['juniper: I am picking up huge footprints. Only left ones.','slalom','vee2']},
 {w:'hot',n:'Scorchplate',boss:'crisp',piece:'the green ring',f:[
  ['Hot Plate',['mate: Somebody left the stove on. For a thousand years.','vee','lava','sparky: Snack crew to the rescue! Catch!','rings','g0','tur','lava','g1','fork','snake']],
  ['Toast Towers',['clutch: Toaster drones ahead. They are crumby shots.','gates','dive','lava','g1','bag','slalom','g0','fork','wall','lava']],
  ['Too Hot to Handle',['tidy: I will iron you FLAT!','blaze: Rookie reporting for duty! Coming in on your other side!','flank','lava','rush','g0','wall','lava','bag','g1','fork','dive','lava']]],
  b:['mate: I smell something burning. It is not us. I checked.','lava','vee2']},
 {w:'sock',n:'Lost Sock Nebula',boss:'spin',piece:'the blue ring',f:[
  ['Where Socks Go',['lefty: Oh! Visitors! I am Lefty. Have you seen Righty? We got split up in the wash.','bubs','drift','rings','g0','vee','bubs','g1','fork','field']],
  ['Spin and Rinse',['lefty: Righty has the same stripes as me. You really cannot miss him.','wall','bubs','sparky: Snack time! One juice box of fixing!','mines','g1','flank','field','g0','fork','bag','bubs']],
  ['The Dryer Side',['tidy: Singles! Mismatched! It makes me SICK!','dive','bubs','rush','g0','wall','mines','bag','g1','fork','drift','bubs']]],
  b:['lefty: That machine has him! That is where I saw Righty last!','bubs','drift']},
 {w:'vac',n:'Inside the Big Vac',boss:'vac',piece:'the great lamp',f:[
  ['Up the Hose',['clutch: We are going up the hose. Hold on to your bricks!','wind','tunnel','vee','g0','tunnel','flank','g1','fork','wind']],
  ['The Dust Bag',['mate: Forty years of dust in here. I think I see my old keys.','wind','wall','pixie: We packed extra bricks. And a cookie.','sparky: Snacks away!','tur','g1','bag','tunnel','g0','wind','fork','dive']],
  ['The Motor Room',['vac: TINY. NOISY. BRICKS.','blaze: You are not doing this one without me!','rush','wind','flank','g0','tunnel','wall','bag','wind','g1','fork','dive','vee2']]],
  b:['vac: EVERYTHING GOES IN THE BAG.','blaze: All wings together! Let us unplug this thing!','sparky: Snacks away! Go go go!','wind','vee2']},
 {w:'couch',n:'Under the Couch',boss:'cat',secret:1,f:[
  ['The Land of Lost Things',['juniper: This is not on any of my maps. Is that... popcorn?','rings','low','vee','g0','slalom','mines','g1','gates','fork','rush']]],
  b:['mate: Something big is purring in here. Fly casual.','low','rings']}];
// flat list of stops, in order
const STOPS=[];STORY.forEach((w,i)=>{w.f.forEach(([n,s],j)=>{STOPS.push({id:w.w+(j+1),k:'f',w:w.w,wi:i,n,s,L:w.secret?14:i*3+j});if(j==1)STOPS.push({id:w.w+'R',k:'r',w:w.w,wi:i,n:'Rebuild '+w.piece,lv:i})});STOPS.push({id:w.w+'B',k:'b',w:w.w,wi:i,n:BOSSN(w.boss),s:w.b,boss:w.boss,L:w.secret?15:i*3+2})});
function BOSSN(b){return{sweeps:'Sir Sweeps-a-Lot',fluff:'Big Fluff',foot:'The Bare Foot',crisp:'King Crisp',spin:'Spin Cycle',vac:'The Big Vac',cat:'Biscuit'}[b]}
// parts you earn, in order, one for every stop
const PRIZE={moon1:['twin'],moon2:['canard','round'],moonR:['bub'],moon3:['engL'],moonB:['star','flag'],crumb1:['mag'],crumb2:['wingL'],crumbR:['horn'],crumb3:['scat'],crumbB:['armor','teeth'],ice1:['fixb'],ice2:['ears'],iceR:['delta'],ice3:['eyes'],iceB:['seek'],hotR:['comet'],hotB:['crown'],sockB:['disco']};
const START=['b1','b2','b3','b4','slope','nose','wing','fin','eng','pop','duck'];
const NEED=24;
// ---------- Deep Space: never ends, gets harder, a boss now and then
function deepMore(){F.dl=(F.dl||0)+1;F.L=Math.min(44,2+F.dl*2);let t=F.et+.5;const S=[],P=['rings','vee','snake','flank','wall','dive','drift','bag','slalom','field','mines','bubs','vee2','rush'];for(let i=0;i<4;i++)t+=CH[pick(P)](S,t);if(F.dl%2==0)CH.fix(S,t);if(F.dl>2)for(let u=F.et+3;u<t;u+=Math.max(3.5,9-F.dl*.5))S.push([u,()=>pick([()=>WV.dive(F.w.foes[1],3),()=>{for(let i=0;i<4;i++)sponge(rr(-12,12),rr(-4,7))},()=>WV.drift(F.w.foes[0],3)])()]);if(F.dl%4==0)S.push([t+3,()=>startBoss(['sweeps','fluff','spin','crisp'][(F.dl/4-1)%4])]);F.ev=S.sort((a,b)=>a[0]-b[0]);if(F.dl>1)cue('Level '+F.dl)}
