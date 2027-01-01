// Game rules. No drawing and no page code in here, so the whole game can be played by a script for testing.
// World units: 16 per tile, room is 192 x 144, 60 steps a second. Hero position is the point between the feet.
const DIR={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},OPP={up:'down',down:'up',left:'right',right:'left'};
const HOOK={sfx(){},tune(){},say(lines,cb){cb&&cb()},save(){},room(){},result(){},ending(cb){cb&&cb()},shop(){},music(){},rival(S){return[S.who=='nate'?'Go get them, Dad! I will guard the hearth.':'Go get them, E! I will guard the hearth.']}}; // replaced by the page
const G={S:null,s:null,K:{},talk:0,slide:null,warp:null};
const newSave=who=>({v:1,who,room:'w:2,2',ex:96,ey:104,flags:{},items:[],cur:null,hp:5,max:5,gems:0,keys:{},pots:0,hats:[],hat:null,embers:0,met:{},time:0,deaths:0,lost:0,dares:0,run:null,look:'ds',cape:'#2f6fe0'});
const has=f=>!!G.S.flags[f],set=(f,v=1)=>{G.S.flags[f]=v};
const lanternCount=S=>Object.keys(S.flags).filter(k=>k.includes('|L:')).length;
const dun=id=>id[0]=='d'?id.slice(0,2):null;
const bladeBricks=()=>Math.min(4,G.S.embers);
const power=()=>(G.s.h.fire?2:1)+(bladeBricks()>=2?1:0);

// ---- rooms
function load(id,x,y,d){const S=G.S,R=ROOMS[id];
  const s=G.s={id,R,th:R.th,m:R.m.map(r=>[...r]),t:0,h:{x,y,d,sw:0,inv:0,da:0,cool:0,fire:G.s?.h.fire||0,mv:0,push:0,vx:0,vy:0,blow:0,tongue:null,shield:0,turn:0,fall:0},foes:[],shots:[],roots:[],bits:[],drops:[],burn:{},melt:{},fly:[],lit:{},lever:{},mill:0,millT:0,solved:0,title:100,note:'',nt:0,over:0,won:0,shake:0,beams:[],ex:x,ey:y,ed:d,blocks:[],plates:[]};
  const done=has(id+'|s'),foesOff=done&&R.open?.includes('foes');
  s.m.forEach((r,Y)=>r.forEach((k,X)=>{
    if('12345'.includes(k)){if(!foesOff)s.foes.push(mkFoe(+k,X*16+8,Y*16+12));r[X]=k=='5'&&R.m[Y][X-1]=='_'?'_':'.'}
    if(k=='B'){s.blocks.push({x:X,y:Y,px:X*16,py:Y*16});r[X]='.'}
    if(k=='o')s.plates.push([X,Y]);
    if(k=='L'&&has(id+`|L:${X},${Y}`))r[X]='.';
    if(k=='C'&&has(id+'|c'))r[X]='c0';
    if(k=='K'||k=='O'){if(has(id+'|'+sideOf(X,Y)))r[X]=':'}
    
  }));
  if(done)applySolved(s,1);
  if(R.boss&&!has(dun(id)+'|done'))startBoss(s,R.boss);else if(R.boss)winPad(s);
  S.room=id;S.ex=x;S.ey=y;
  if(S.run&&dun(id)!=S.run.d)S.run.out=1;else if(S.run)S.run.out=0;
  HOOK.room(s);return s}
const sideOf=(x,y)=>y==0?'top':y==8?'bottom':x==0?'left':'right';
function applySolved(s,quiet){s.solved=1;s.m.forEach((r,Y)=>r.forEach((k,X)=>{if(k=='D')r[X]=':';if(k=='q')r[X]='=';if(k=='Q')r[X]=has(s.id+'|c')?'c0':'C';if(k=='u')r[X]='t';if(k=='c')s.lit[X+','+Y]=1;if(k=='l')s.lever[X+','+Y]=1;if(!quiet&&(r[X]=='='||r[X]=='C'&&k=='Q'))bits(s,X*16+8,Y*16+8,'#fff3b0',8)}));s.mill=1;
  if(s.R.open?.includes('plates')&&quiet&&s.blocks[0]){[s.blocks[0].x,s.blocks[0].y]=s.plates[0];s.blocks[0].px=s.blocks[0].x*16;s.blocks[0].py=s.blocks[0].y*16}}
// a chest just appeared where the hero stands: step aside
function unstick(s){const h=s.h,c=h.x>>4,r=h.y-3>>4,at=(a,b)=>!solid(s,a*16+8,b*16+8)&&T(s,a,b)!='p';if(![[-5,-7],[5,-7],[-5,0],[5,0]].some(([a,b])=>solid(s,h.x+a,h.y+b)))return;for(const[i,j]of[[0,1],[-1,0],[1,0],[0,-1],[1,1],[-1,1]])if(at(c+i,r+j)){h.x=(c+i)*16+8;h.y=(r+j)*16+11;return}}
function checkSolved(s){const o=s.R.open;if(!o||s.solved)return;const any=k=>s.m.some(r=>r.includes(k));
  const ok={torches:()=>!any('u'),plates:()=>s.plates.every(([x,y])=>s.blocks.some(b=>b.x==x&&b.y==y)),foes:()=>!s.foes.length,levers:()=>s.R.m.every((r,y)=>[...r].every((k,x)=>k!='l'||s.lever[x+','+y])),crystals:()=>s.R.m.every((r,y)=>[...r].every((k,x)=>k!='c'||s.lit[x+','+y])),mills:()=>s.mill};
  if(o.every(k=>ok[k]())){set(s.id+'|s');applySolved(s);unstick(s);HOOK.tune('solve');say(s,s.m.some(r=>r.includes('='))?'A bridge!':s.m.some(r=>r.includes('C'))?'A chest appeared!':'Something opened!');HOOK.save()}}
const tideLow=()=>has('d2|low');
const T=(s,c,r)=>s.m[r]?.[c];
function solid(s,x,y,foe){let c=x>>4,r=y>>4,k=T(s,c,r);if(k===undefined){if(foe)return 1;c=Math.max(0,Math.min(11,c));r=Math.max(0,Math.min(8,r));k=T(s,c,r)}
  if(s.blocks.some(b=>b.x==c&&b.y==r))return 1;if(s.R.npc?.some(n=>n.x==c&&n.y==r))return 1;
  if(k=='~')return !tideLow();if(k=='-')return tideLow();
  if(foe&&(k=='p'||k==':'||k=='e'||k=='E'||c<1||c>10||r<1||r>7))return 1;
  if(k==':'&&s.boss&&!foe&&s.h.y<127.5)return 1;
  return'#XwtujChPlmWiSyzcvKDOqb'.includes(k)||k=='c0'}
const walk=(s,o,dx,dy,foe)=>{const f=(x,y)=>[[-5,-7],[5,-7],[-5,0],[5,0]].filter(([a,b])=>solid(s,x+a,y+b,foe)).length,z=f(o.x,o.y);let b=0;/* z: if a chest or door landed on top of us, let us step back out */
  if(f(o.x+dx,o.y)<=(dx?z:9))o.x+=dx;else b=1;if(f(o.x,o.y+dy)<=(dy?z:9))o.y+=dy;else b=1;return b};
const bits=(s,x,y,c,n=9)=>{for(let i=0;i<n&&s.bits.length<120;i++)s.bits.push({x,y,vx:(Math.random()-.5)*2.6,vy:(Math.random()-.8)*2.4,c,l:26})};
const say=(s,m)=>{s.note=m;s.nt=110};
const drop=(s,x,y,k)=>s.drops.push({x,y,k,l:900});
const loot=(s,x,y,p=.7)=>{if(Math.random()<p)drop(s,x,y,G.S.hp<3&&Math.random()<.6||Math.random()<.22?'heart':'gem')};
const addGems=n=>{G.S.gems+=n;G.S.got=(G.S.got||0)+n;if(G.S.run&&!G.S.run.out)G.S.run.gems+=n};

// ---- damage to the hero
function hurt(s,x,y,n=1){const h=s.h;if(h.inv||h.da||s.over||s.won||G.talk||h.tongue?.pull)return 0;
  const S=G.S;if(S.hard)n=2;if(S.dare?.rule=='nohit')n=99;S.hp-=n;S.lost+=n>9?1:n;if(S.run&&!S.run.out)S.run.lost+=n>9?1:n;h.inv=80;s.shake=10;HOOK.sfx('hurt');h.tongue=null;
  const q=Math.hypot(h.x-x,h.y-y)||1,kx=(h.x-x)/q*2,ky=(h.y-y)/q*2;for(let i=0;i<7;i++)walk(s,h,kx,ky);
  if(S.hp<1){if(S.pots>0){S.pots--;S.hp=Math.min(S.max,5);say(s,'A potion saved you!');HOOK.tune('heal')}else{S.hp=0;s.over=1;S.deaths++;if(S.run)S.run.deaths++;HOOK.tune('down')}}return 1}
function revive(){const s=G.s,S=G.S;S.hp=S.max;const fire=0;load(s.id,s.ex,s.ey,s.ed);G.s.h.fire=fire;G.s.h.inv=60;HOOK.save()}

// ---- giving things
const GIFT={key:['A small key!','It opens a locked door in this temple.'],bkey:['The boss key!','It opens the big door. Deep breath.'],lantern:['A Lost Lantern!','A window in the village will light up tonight.'],heart:['A Heart of Hearthmoor!','You can take one more hit.'],lens:['The Old Green Lens!','The whole world looks like an old handheld game. Switch it on or off in the menu.'],
 horn:['The Gust Horn!','Press B to blow. It pushes flames across gaps, spins windmills and clears fog.'],frog:['Lickety the Hop Frog!','Press B to shoot his tongue. He grabs posts, levers, lanterns and crab ships. He says you taste like boots.'],plate:['The Sunplate!','Hold B to raise it. It bounces light and steam the way you face. On ice, it is a sled.']};
function give(k){const S=G.S,s=G.s,d=dun(s.id);let m=/^gems/.test(k)?[k.slice(4)+' gems!','Cha-ching.']:GIFT[k];
  if(/^gems/.test(k))addGems(+k.slice(4));
  if(k=='key')S.keys[d]=(S.keys[d]||0)+1;if(k=='bkey')set(d+'|bkey');if(k=='lantern')set(s.id+'|L:chest');if(k=='lens')set('lens');
  if(k=='heart'){S.max++;S.hp=S.max}
  if(['horn','frog','plate'].includes(k)){if(!S.items.includes(k))S.items.push(k);S.cur=k}
  s.get={k,t:0};HOOK.tune('item');HOOK.say([{w:'get',t:m[0]+' '+m[1],k}],()=>{s.get=null});HOOK.save()}
function lantern(s,x,y){const f=s.id+`|L:${x},${y}`;if(has(f))return;set(f);HOOK.tune('lantern');bits(s,x*16+8,y*16+6,'#ffae1f',14);say(s,`Lost Lantern ${lanternCount(G.S)} of ${LANTERNS}!`);HOOK.save()}

// ---- buttons
// A is the sword. B does what helps right here: it uses the item that fits what the hero is facing, otherwise it dashes.
const I_=S=>S.items[S.items.length-1]||null;
function helps(){const s=G.s,S=G.S,h=s.h,I=S.items;if(!I.length||s.over||h.fall)return null;
  const[vx,vy]=DIR[h.d],c=h.x>>4,r=h.y-5>>4,has_=k=>I.includes(k),any=k=>s.m.some(q=>q.some(t=>k.includes(t)));
  if(has_('plate')&&!s.won){if(s.shots.some(a=>a.steam&&!a.back)||s.boss?.k=='wyrm'&&s.boss.st=='steam')return'plate';
    if(s.bt?.[c+','+r]&&(s.R.open?.includes('crystals')&&!s.solved||any('iu')))return'plate';
    if(T(s,c,h.y-3>>4)=='_'&&!s.foes.length)return'plate'}
  const q=s.boss;if(has_('frog')&&q?.k=='pinch'&&q.shell&&q.st=='stuck'){const dx=q.x-h.x,dy=q.y-22-(h.y-5);if(dx*vx+dy*vy>0&&Math.abs(dx*vy-dy*vx)<30)return'frog'}
  for(const f of s.foes){const dx=f.x-h.x,dy=f.y-h.y,a=dx*vx+dy*vy,b=Math.abs(dx*vy-dy*vx);if(a<0||b>12||f.stun||f.tip)continue;if(f.k==4&&!f.open&&a<56&&(has_('horn')||has_('frog')))return has_('horn')?'horn':'frog';if(f.k==2&&f.sh&&a<60&&has_('frog'))return'frog'}
  if(has_('horn')&&!s.angry&&s.R.npc?.some(n=>n.k=='chicken'&&(n.x-c)*vx+(n.y-r)*vy>0&&Math.abs(n.x-c)+Math.abs(n.y-r)<5))return'horn';
  let carry=h.fire>0,wind=has_('horn'),reach=has_('frog');const mirrors=any('yz');
  for(let k=1;k<9&&(wind||reach);k++){const X=c+vx*k,Y=r+vy*k,t=T(s,X,Y);if(t===undefined)break;
    if(wind){if('#XKDO:'.includes(t))wind=false;if(t=='t')carry=1;if(carry&&(t=='u'||t=='b')&&k>1||t=='v'||t=='m'&&(!s.solved&&!s.mill||mirrors&&!s.solved))return'horn'}
    if(reach){if(t=='P'&&k>1||t=='L'&&k>1||t=='l'&&k>1&&!s.lever[X+','+Y]||t=='W'&&k>1)return'frog';if(k>6||'#XtujChmiSyzcKDOvbPlW'.includes(t))reach=false}}
  return null}
function press(k){const s=G.s,S=G.S;if(!s||G.talk||G.slide||G.warp)return;const h=s.h;
  if(s.over){if(s.over>40)revive();return}if(s.won&&s.won<60||h.fall||h.tongue||h.blow)return;
  if(k=='a'){const[vx,vy]=DIR[h.d],c=h.x+vx*12>>4,r=h.y-5+vy*13>>4,t=T(s,c,r),n=s.R.npc?.find(n=>n.x==c&&n.y==r);
    if(n){talkTo(n);return}
    if(t=='C'){s.m[r][c]='c0';set(s.id+'|c');give(s.R.chest);return}
    if(t=='X'&&s.R.props?.some(p=>p[0]=='hearth')&&c>4&&c<7){HOOK.say([{w:'flick',t:S.embers?`The great hearth has ${S.embers} of 4 Embers back. I can feel my eyebrows again.`:'The great hearth is stone cold. It needs four Embers. So do I.'}]);return}
    if(!h.sw&&!h.shield){h.sw=17;h.did=new Set;HOOK.sfx(h.fire?'fireswing':'swing')}}
  if(k=='b'){const u=helps()||(h.mv||s.boss&&!s.won||s.foes.length?null:S.cur||I_(S));if(u){S.cur=u;if(u=='plate')h.held=1;else if(!h.sw&&!h.shield)k='c';else return}}
  if(k=='b'&&!h.held&&!h.da&&!h.cool){if(S.dare?.rule=='nodash'){say(s,'No dashing. That was the dare!');return}h.da=20;h.cool=34;HOOK.sfx('dash')}
  if(k=='c'&&S.cur){if(S.cur=='horn')blow(s);if(S.cur=='frog'){h.tongue={d:h.d,len:4,out:1};HOOK.sfx('tongue')}}}
function blow(s){const h=s.h,[vx,vy]=DIR[h.d];h.blow=26;HOOK.sfx('horn');const c=h.x>>4,r=h.y-5>>4;let carry=h.fire>0;
  for(let k=1;k<9;k++){const X=c+vx*k,Y=r+vy*k,t=T(s,X,Y);if(t===undefined||'#XKDO:'.includes(t))break;
    if(t=='t')carry=1;if(t=='u'&&carry){s.fly.push({x:h.x+vx*10,y:h.y-10,tx:X*16+8,ty:Y*16+4,c:X,r:Y,l:k*4,n:k*4});HOOK.sfx('whoosh')}
    if(t=='m')spin(s);if(t=='v'){const q=[[X,Y]];while(q.length){const[a,b]=q.pop();if(T(s,a,b)!='v')continue;s.m[b][a]='.';bits(s,a*16+8,b*16+8,'#dfeaf5',7);for(const[i,j]of Object.values(DIR))q.push([a+i,b+j])}}
    if(t=='b'&&carry)s.burn[X+','+Y]??=30}
  for(const n of s.R.npc||[])if(n.k=='chicken'&&Math.hypot(n.x*16+8-h.x,n.y*16+8-h.y)<80&&!s.angry){s.angry=1;say(s,'You made the chicken angry!');for(let i=0;i<6;i++)s.foes.push(mkFoe(6,(n.x+.5)*16,(n.y+1)*16))}
  for(const f of s.foes){const dx=f.x-h.x,dy=f.y-h.y,a=dx*vx+dy*vy,b=Math.abs(dx*vy-dy*vx);if(a>0&&a<100&&b<26){f.push=[vx*2.6,vy*2.6,12];if(f.k==4){f.tip=170;HOOK.sfx('clink')}if(f.k==5)f.stun=80}}
  if(s.boss?.onWind)s.boss.onWind(s,vx,vy)}
function spin(s){s.millT=90;HOOK.sfx('mill');const mir=s.m.some(r=>r.includes('y')||r.includes('z'));if(mir)s.m.forEach(r=>r.forEach((k,x)=>{if(k=='y')r[x]='z';else if(k=='z')r[x]='y'}));s.mill=1}
function wheel(s){if(s.wheelT)return;s.wheelT=50;if(tideLow())delete G.S.flags['d2|low'];else set('d2|low');HOOK.sfx('tide');say(s,tideLow()?'The water drains away.':'The water rises.');HOOK.save()}

// ---- leaving the room
function leave(s){const h=s.h,[p,c]=s.id.split(':'),[x,y]=c.split(',').map(Number);let id,nx=h.x,ny=h.y,d;
  if(h.y<8){id=`${p}:${x},${y-1}`;ny=138;d='up'}else if(h.y>143){id=`${p}:${x},${y+1}`;ny=16;d='down'}else if(h.x<5){id=`${p}:${x-1},${y}`;nx=185;d='left'}else if(h.x>187){id=`${p}:${x+1},${y}`;nx=7;d='right'}else return;
  if(!ROOMS[id]||!(G.K[d]||h.da&&h.d==d||h.vx*DIR[d][0]+h.vy*DIR[d][1]>.3)){h.x=Math.max(6,Math.min(186,h.x));h.y=Math.max(9,Math.min(142,h.y));return}
  G.slide={from:s,d,t:0};load(id,nx,ny,d);HOOK.save()}
function warpTo(id,x,y,d,then){G.warp={t:0,go:()=>{load(id,x,y,d);then&&then();HOOK.save()}};HOOK.sfx('stairs')}
function onE(s){const S=G.S,d=dun(s.id);
  if(!d){const i=TEMPLES.findIndex(t=>s.R.to.startsWith(t.id)),t=TEMPLES[i];
    if(i==3&&S.embers<3){s.h.y+=6;HOOK.say([{w:'flick',t:`The gate will not budge. It wants three Embers and we have ${S.embers}. Back to the temples.`}]);return}
    warpTo(s.R.to,96,124,'up',()=>{if(!has(t.id+'|done')&&S.run?.d!=t.id)S.run=newRun(t.id)})}
  else{const t=TEMPLES.find(t=>t.id==d);if(S.trial){s.h.y=Math.min(s.h.y,124);say(s,'The race is on. No leaving!');return}warpTo(t.at,t.ax,t.ay,'down')}}
const newRun=d=>({d,t:0,lost:0,gems:0,deaths:0,boss:0,rec:''});
function winPad(s){for(const x of[5,6])s.m[4][x]='E'}

// ---- one step of the world
function step(){const s=G.s,S=G.S,K=G.K;if(!s)return;
  if(G.warp){G.warp.t++;if(G.warp.t==20)G.warp.go();if(G.warp.t>40)G.warp=null;return}
  if(G.slide){if(++G.slide.t>=22)G.slide=null;return}
  s.t++;if(s.nt)s.nt--;if(s.shake)s.shake--;if(s.millT)s.millT--;if(s.wheelT)s.wheelT--;
  s.bits=s.bits.filter(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=.09;return--b.l>0});
  if(G.talk){s.h.mv=0;return}
  if(s.title)s.title--;S.time++;
  if(s.over){s.over++;return}
  const h=s.h,run=S.run;
  if(run&&!run.out&&!s.won){run.t++;if(s.boss)run.boss++;if(run.t%12==1&&run.rec.length<11000)run.rec+=recChar(s.id)+ch(h.x)+ch(h.y)+'udlr'[['up','down','left','right'].indexOf(h.d)]}
  if(h.inv)h.inv--;if(h.fire&&!has('crown'))h.fire--;if(h.cool)h.cool--;if(h.da)h.da--;if(h.blow)h.blow--;
  if(h.fall){if(++h.fall>34){h.fall=0;h.x=s.ex;h.y=s.ey;h.vx=h.vy=0;h.inv=0;h.da=0;hurt(s,h.x-DIR[s.ed][0],h.y-DIR[s.ed][1])}return}
  const tile=T(s,h.x>>4,h.y-3>>4);
  if(h.tongue){lick(s);finish(s);return}
  // moving
  let dx=(K.right?1:0)-(K.left?1:0),dy=(K.down?1:0)-(K.up?1:0);h.mv=dx||dy?1:0;if(!K.b)h.held=0;h.shield=(K.c||h.held)&&S.cur=='plate'&&!h.sw&&!h.da?1:0;
  const ice=tile=='_',old=h.d;
  if(h.mv&&!h.sw&&!h.blow){if(!(dx&&dy)||!(DIR[h.d][0]==dx||DIR[h.d][1]==dy))h.d=dx&&!(dy&&h.shield)?(dx>0?'right':'left'):dy?(dy>0?'down':'up'):h.d}
  if(h.d!=old)h.turn=10;if(h.turn)h.turn--;
  const n=dx&&dy?.72:1,sp=h.sw?.35:h.blow?0:h.shield?(ice?2.1:h.turn?0:.5):1.2;let wall=0;
  if(h.da>7){wall=walk(s,h,DIR[h.d][0]*3,DIR[h.d][1]*3);h.vx=DIR[h.d][0]*(ice?1.6:0);h.vy=DIR[h.d][1]*(ice?1.6:0);if(s.t%2)s.bits.push({x:h.x,y:h.y-4,vx:0,vy:0,c:'#ffffff',l:9})}
  else if(ice){h.vx+=(dx*sp*n*1.15-h.vx)*.05;h.vy+=(dy*sp*n*1.15-h.vy)*.05;const ox=h.x,oy=h.y;wall=walk(s,h,h.vx,h.vy);if(h.x==ox)h.vx=0;if(h.y==oy)h.vy=0}
  else{h.vx=dx*sp*n;h.vy=dy*sp*n;if(h.mv)wall=walk(s,h,h.vx,h.vy);
    // slide around corners so doorways are easy to hit
    if(wall&&h.mv&&!(dx&&dy)&&!h.sw){const g=dx?((h.y-4)%16+16)%16-8:((h.x)%16+16)%16-8;if(Math.abs(g)>1){const c=(h.x>>4)+dx,r=(h.y-4>>4)+dy;if(!solid(s,c*16+8,r*16+8))walk(s,h,dx?0:-Math.sign(g)*.7,dx?-Math.sign(g)*.7:0)}}}
  if(tile=='p'&&!h.fall&&T(s,h.x>>4,h.y-1>>4)=='p'){h.fall=1;HOOK.sfx('fall');return}
  if(tile=='L'){const x=h.x>>4,y=h.y-3>>4;s.m[y][x]='.';lantern(s,x,y)}
  if(tile=='e'){onE(s);if(G.warp||G.talk)return}
  if(tile=='E'){const t=TEMPLES.find(t=>t.id==dun(s.id));if(!S.trial)warpTo(t.at,t.ax,t.ay,'down');return}
  // pushing stones and opening locks
  if(h.mv&&wall&&!h.da){const[vx,vy]=DIR[h.d],c=h.x+vx*9>>4,r=h.y-4+vy*9>>4,b=s.blocks.find(b=>b.x==c&&b.y==r),k=T(s,c,r);
    if(b){if(++h.push>10){h.push=0;const X=b.x+vx,Y=b.y+vy;if(X>1&&X<10&&Y>1&&Y<7&&'.o_'.includes(T(s,X,Y))&&!s.foes.some(f=>f.x>>4==X&&f.y-3>>4==Y)){b.x=X;b.y=Y;HOOK.sfx('push')}}}
    else if(k=='K'||k=='O'){if(++h.push==8){const d=dun(s.id);if(k=='K'?S.keys[d]>0:has(d+'|bkey')){if(k=='K')S.keys[d]--;const sd=sideOf(c,r);set(s.id+'|'+sd);s.m.forEach((q,y)=>q.forEach((v,x)=>{if(v==k&&sideOf(x,y)==sd)q[x]=':'}));HOOK.sfx('unlock');HOOK.save()}else say(s,k=='K'?'Locked. Find a key.':'This needs the boss key.')}}else h.push=0}else h.push=0;
  for(const b of s.blocks){b.px+=(b.x*16-b.px)*.2;b.py+=(b.y*16-b.py)*.2}
  if(h.sw)swing(s);
  burnAndMelt(s);beams(s);
  s.fly=s.fly.filter(f=>{f.l--;if(f.l<=0){light(s,f.c,f.r);return 0}return 1});
  foesStep(s);if(s.boss)s.boss.step(s);
  s.drops=s.drops.filter(d=>{if(--d.l<1)return 0;if(Math.hypot(d.x-h.x,d.y-h.y)>12)return 1;take(s,d);return 0});
  finish(s)}
function finish(s){if(s.t%5==0)checkSolved(s);if(s.won)s.won++;if(!G.warp&&!G.talk)leave(s)}
function take(s,d){if(d.k=='heart'){G.S.hp=Math.min(G.S.max,G.S.hp+1);HOOK.sfx('heart')}else{addGems(5);HOOK.sfx('gem')}}
const recIds=Object.keys(ROOMS),recChar=id=>String.fromCharCode(36+recIds.indexOf(id)),ch=v=>String.fromCharCode(36+Math.max(0,Math.min(90,v/2|0)));
function light(s,x,y){if(T(s,x,y)!='u')return;s.m[y][x]='t';HOOK.sfx('light');bits(s,x*16+8,y*16,'#ffae1f',14)}
function swing(s){const h=s.h;h.sw--;const[vx,vy]=DIR[h.d],sx=h.x+vx*13,sy=h.y-6+vy*13;if(h.sw<=3)return;
  for(let y=Math.max(0,(sy>>4)-1);y<=Math.min(8,(sy>>4)+1);y++)for(let x=Math.max(0,(sx>>4)-1);x<=Math.min(11,(sx>>4)+1);x++){const k=T(s,x,y);if(!'tubjhiyzWl'.includes(k)||Math.hypot(x*16+8-sx,y*16+8-sy)>15)continue;const id=x+','+y;
    if(k=='t'){if(h.fire<560){if(!h.fire)HOOK.tune('ignite');h.fire=600}}
    else if(k=='u'){if(h.fire){light(s,x,y);h.fire=Math.max(h.fire,600)}else if(!s.nt)say(s,'It needs a flame.')}
    else if(k=='b'){if(h.fire)s.burn[id]??=30;else if(!s.nt)say(s,'Too thorny. Burn it!')}
    else if(k=='i'){if(h.fire)s.melt[id]??=40;else if(!h.did.has(id)){h.did.add(id);HOOK.sfx('clink');if(!s.nt)say(s,'Solid ice. It needs heat.')}}
    else if(h.did.has(id))continue;
    else if(k=='y'||k=='z'){h.did.add(id);s.m[y][x]=k=='y'?'z':'y';HOOK.sfx('clink')}
    else if(k=='W'){h.did.add(id);wheel(s)}
    else if(k=='l'){h.did.add(id);lever(s,x,y)}
    else{h.did.add(id);s.m[y][x]='.';HOOK.sfx(k=='j'?'jar':'cut');bits(s,x*16+8,y*16+8,k=='j'?'#e08a4a':'#6fd05a');if(s.R.hide?.[id]&&!has(s.id+'|L:'+id)){s.m[y][x]='L';HOOK.sfx('secret')}else loot(s,x*16+8,y*16+12)}}
  for(const f of s.foes)if(!h.did.has(f)&&Math.hypot(f.x-sx,f.y-6-sy)<(f.k==5?17:15)){h.did.add(f);hitFoe(s,f,vx,vy)}
  for(const a of s.shots)if(!a.back&&!a.steam&&Math.hypot(a.x-sx,a.y-sy)<17){if(a.orb){a.dead=1;bits(s,a.x,a.y,'#8a6ab8',6)}else a.back=1;HOOK.sfx('deflect');bits(s,a.x,a.y,'#ffffff',6)}
  bossSword(s,sx,sy)}
function lever(s,x,y){const id=x+','+y;s.lever[id]=!s.lever[id];HOOK.sfx('unlock')}
function lick(s){const h=s.h,g=h.tongue,[vx,vy]=DIR[g.d];
  if(g.pull){const dx=g.pull[0]-h.x,dy=g.pull[1]-h.y,n=Math.hypot(dx,dy);if(n<5){h.x=g.pull[0];h.y=g.pull[1];h.tongue=null;h.vx=h.vy=0;return}h.x+=dx/n*4;h.y+=dy/n*4;g.len=Math.max(0,g.len-4);return}
  if(!g.out){g.len-=7;if(g.carry){g.carry.x=h.x+vx*g.len;g.carry.y=h.y+vy*g.len+(vy?0:-2)}if(g.len<6)h.tongue=null;return}
  g.len+=6;const x=h.x+vx*g.len,y=h.y-5+vy*g.len,c=x>>4,r=y>>4,k=T(s,c,r);
  for(const d of s.drops)if(Math.hypot(d.x-x,d.y-5-y)<11){g.carry=d;g.out=0}
  for(const f of s.foes)if(!f.stun&&!f.tip&&Math.hypot(f.x-x,f.y-6-y)<11){f.stun=90;if(f.k==2&&f.sh){f.sh=0;say(s,'Lickety ate the shield!')}if(f.k==4)f.tip=170;bits(s,x,y,'#ff7a96',5);HOOK.sfx('clink');g.out=0}
  if(s.boss?.lick?.(s,x,y))g.out=0;
  if(k=='P'){const X=c-vx,Y=r-vy;if(Math.hypot(X*16+8-h.x,Y*16+12-h.y)<10){g.out=0;return}g.pull=[vx?X*16+8:h.x=X*16+8,vy?Y*16+12:h.y=Y*16+12];HOOK.sfx('pull');return}
  if(k=='L'){s.m[r][c]='.';lantern(s,c,r);g.out=0}
  if(k=='l'){lever(s,c,r);g.out=0}if(k=='W'){wheel(s);g.out=0}
  if(g.len>108||k===undefined||'#XtujChmiSyzcKDOvb'.includes(k))g.out=0}
function burnAndMelt(s){
  for(const id in s.burn){const[x,y]=id.split(',').map(Number);if(s.t%4==0)s.bits.push({x:x*16+4+Math.random()*8,y:y*16+6,vx:0,vy:-.9,c:'#ffae1f',l:18});if(--s.burn[id]==16)for(const[a,c]of Object.values(DIR))if(T(s,x+a,y+c)=='b')s.burn[(x+a)+','+(y+c)]??=30;if(s.burn[id]<1){delete s.burn[id];s.m[y][x]='.';HOOK.sfx('burn')}}
  for(const id in s.melt){const[x,y]=id.split(',').map(Number);if(s.t%4==0)s.bits.push({x:x*16+2+Math.random()*12,y:y*16+10,vx:0,vy:.2,c:'#bfe8ff',l:14});if(--s.melt[id]==20)for(const[a,c]of Object.values(DIR))if(T(s,x+a,y+c)=='i')s.melt[(x+a)+','+(y+c)]??=40;if(s.melt[id]<1){delete s.melt[id];s.m[y][x]='.';HOOK.sfx('melt')}}}
function beams(s){s.beams=[];s.bt={};const h=s.h,hx=h.x>>4,hy=h.y-5>>4;s.m.forEach((q,y)=>q.forEach((k,x)=>{if(k!='S')return;let d=x==1?[1,0]:[0,1],c=x,r=y,pts=[[x*16+8,y*16+8]],used=0;
  for(let n=0;n<60;n++){c+=d[0];r+=d[1];const t=T(s,c,r);if(t===undefined)break;s.bt[c+','+r]=1;
    if(h.shield&&!used&&c==hx&&r==hy&&!h.tongue){used=1;pts.push([c*16+8,r*16+8]);d=DIR[h.d];continue}
    if(t=='y'||t=='z'){pts.push([c*16+8,r*16+8]);d=t=='y'?[-d[1],-d[0]]:[d[1],d[0]];continue}
    if(t=='c'){if(!s.lit[c+','+r]){s.lit[c+','+r]=1;HOOK.sfx('crystal');bits(s,c*16+8,r*16+6,'#fff3b0',12)}pts.push([c*16+8,r*16+8]);break}
    if(t=='i')s.melt[c+','+r]??=40;if(t=='u')light(s,c,r);
    if('#XhjtuiCbKDOmWPlS'.includes(t)||t==':'){pts.push([c*16+8-d[0]*6,r*16+8-d[1]*6]);break}
    if(used||s.R.boss)for(const f of s.foes)if(f.k==5&&f.x>>4==c&&f.y-6>>4==r){f.hp=0}}
  s.beams.push(pts)}))}

// ---- talking
// the family: names live in cast.js and nowhere else
const castName=id=>typeof CastKit!='undefined'?CastKit.CAST[id].name:id;
const lanternRooms=()=>Object.keys(ROOMS).filter(id=>{const R=ROOMS[id],f=Object.keys(R.hide||{});R.m.forEach((r,y)=>[...r].forEach((k,x)=>k=='L'&&f.push(x+','+y)));if(R.chest=='lantern')f.push('chest');return f.some(k=>!has(id+'|L:'+k))});
const NPC={
 baker:{n:'Bram the Baker',say:S=>{S.hp=S.max;HOOK.tune('heal');return[S.embers>3?`The ovens are roaring again! ${castName('maple')} says free buns until the end of time!`:`${castName('maple')} sent me up here with the bread cart. Nobody should meet a king on an empty stomach.`,'Your hearts are full.']}},
 elder:{n:'Elder Wick',say:S=>S.embers>3?['You lit the old king back up. I knew him as a boy, you know. He was always cold.','Hearthmoor is warm again because of you.']:S.embers==3?['Three Embers! Only the Crown Keep is left, due north.','The bridge up there is broken, but old stones listen to light.']:S.embers==2?['Two! The last temple is in the snow, up in the northeast.','The foothills have a gap too wide to jump. I hope you brought the frog.']:S.embers==1?['The first Ember! Look, a window lit up!','Next is Lake Lull, out east past the windmill. That horn of yours should get it turning.']:['The Ember Crown kept this kingdom warm. Then the king took it up to his keep and the fires went out.','Its four Embers are scattered. Start west, in Mossgate Woods. Burn the thorns to get through.']},
 kid:{n:'Pip',say:S=>{const n=lanternCount(S);if(n>=LANTERNS)return['You found ALL of them? You are my favorite person.'];if(n>=10&&!S.flags.pip){set('pip');S.max++;S.hp=S.max;HOOK.tune('item');return[`${n} lanterns! You have to have this. I was saving it.`,'Pip gave you a Heart of Hearthmoor!']}return[`My little lantern friends got lost. You found ${n} of ${LANTERNS}.`,n<10?'Find 10 and I will give you something good.':'They hide in bushes and jars and behind fog. Hit everything!']}},
 fisher:{n:'Old Marlow',say:S=>S.flags.lens?['So you met the chicken. We do not talk about the chicken.']:S.items.includes('frog')?['That frog could pull you right across those posts to the west.','Not that there is anything out there. Nothing at all. Stop asking.']:['There is no island out west. If there was, I would say so.','I am saying so. There is no island.']},
 chicken:{n:'A Chicken',say:S=>['...','It stares at you. It knows what you did to those jars.']},
 mabel:{n:'Mabel',shop:'cart'},
 juniper:{n:()=>castName('juniper'),shop:'maps',say:S=>['Welcome to the Map Shop! I have walked every path on this island twice, to be sure.',['Your next stop is west. Two screens left, then look for the biggest stump you have ever seen.','Go right, past the windmill, then south at the foggy shore. The temple has a blue roof.','Take the path up through the Foothills and keep climbing. You want the snowy one with the chimney.','Straight north of here, over the broken bridge. I drew that part in red ink.','My big map is finished, because of you. I put a tiny sword on it, right where we are standing.'][S.embers]]},
 maple:{n:()=>castName('maple'),shop:'bakery',say:S=>{S.hp=S.max;HOOK.tune('heal');return[S.embers>3?'The hero of Hearthmoor, in my bakery! The first slice is always free for you.':S.embers?'Warm air from the hearth, and the dough is finally rising! The first slice is free.':'Come in, come in! The first slice is always free.','Your hearts are full. Want something for the road?']}},
 pixie:{n:()=>castName('pixie'),say:S=>{const L=lanternRooms(),seen=L.filter(r=>S.seen?.[r]),q=(seen.length?seen:L);if(!L.length)return['Every lantern is home! I am going to make flower crowns for all thirty of them.'];return['I pick flowers all over, so I see things. Want to know a secret?',(r=>`I saw a little light hiding ${r[0]=='w'?'at '+ROOMS[r].n:'inside '+TEMPLES.find(t=>t.id==r.slice(0,2)).n}. Have a good look around there.`)(q[S.time%q.length])]}},
 sparky:{n:()=>castName('sparky'),say:S=>G.s.h.fire||has('crown')?['FIRE SWORD! FIRE SWORD! Do it again! Do it forever!','When I am big I will make fireworks that look just like that.']:['I make fireworks! Little ones. Big ones are for next year.','Hit that torch with your sword! Please please please! It is the best part!']},
 blaze:{n:()=>castName('blaze'),say:S=>S.embers>3?['You did it! You beat the king, and then you were nice to him. That is the best kind of knight.']:S.embers?[`${S.embers} of 4 Embers already? I am going to practice twice as hard.`,'Watch this swing. Did you see it? I learned that one from you.']:['I am a knight in training! This is my practice stick. It is a very good stick.','There is a giant grumpy stump in there. Swing at his acorns and they fly right back!']},
 chris:{n:()=>castName('chris'),say:S=>{if(S.embers&&!S.flags.smith){set('smith');S.pots=Math.min(3,S.pots+1);HOOK.tune('item');return['You brought back an Ember! Now my forge is hot again. Let me see that blade.','New bricks, and they fit perfectly. I could not have built it better myself.','Here, take a potion for the road. You earned it.']}return S.embers>1?[`${S.embers} sets of bricks on it now. That is the finest sword on this island, and I have made most of the others.`,'Keep the fire going, hero.']:[S.who=='nate'?'Now that is a proper sword. And a proper beard. We should start a club.':'Hold on. Is that a Brick Blade? You built that yourself? I have been a blacksmith for years and that is the best one I have seen.','Bring an Ember back and my forge will light up again. Then come and see me.']}},
 rival:{n:()=>G.S.who=='nate'?'E':'Nate Daddy',say:S=>HOOK.rival(S)}};
function talkTo(n){const N=NPC[n.k];HOOK.sfx('talk');if(N.shop&&!N.say){HOOK.shop(N.shop);return}HOOK.say(N.say(G.S).map(t=>({w:n.k,n:typeof N.n=='function'?N.n():N.n,t})),()=>{HOOK.save();if(N.shop)HOOK.shop(N.shop)})}
const SHOP=[['potion','Potion','Brings you back with 5 hearts if you fall. Hold up to 3.',30,'cart'],['map','Lantern map','Shows which places still hide a Lost Lantern.',60,'maps'],['chart','Treasure chart','Shows which places still have a chest to open.',40,'maps'],['bun','Honey bun','Pack it in your bag. Eat it any time for 3 hearts. Hold up to 3.',10,'bakery'],['heart','Heart cake','A secret recipe. One more heart, forever.',150,'bakery'],['chef','Baker hat','Smells like cinnamon.',30,'bakery'],['scout','Explorer hat','For heroes who never ask for directions.',35,'maps'],['wizard','Wizard hat','Does nothing magical. Looks like it does.',40,'cart'],['pirate','Pirate hat','Admiral Pinch wants it back.',60,'cart'],['sweat','Soccer headband','For heroes who sweat.',25,'cart'],['leaf','Leaf crown','Mabel took a bite out of it.',30,'cart']];
function buy(k){const S=G.S,it=SHOP.find(i=>i[0]==k);if(owned(k)||S.gems<it[3])return 0;S.gems-=it[3];if(k=='potion')S.pots++;else if(k=='bun')S.buns=(S.buns||0)+1;else if(k=='map'||k=='chart')set(k);else if(k=='heart'){set('shopheart');S.max++;S.hp=S.max}else{S.hats.push(k);S.hat=k}HOOK.tune('heal');HOOK.save();return 1}
const owned=k=>{const S=G.S;return k=='potion'?S.pots>2:k=='bun'?(S.buns||0)>2:k=='map'||k=='chart'?has(k):k=='heart'?has('shopheart'):S.hats.includes(k)};

// ---- winning a temple
function beatBoss(s){if(s.won)return;s.won=1;s.h.inv=0;s.h.sw=0;s.shots=[];s.roots=[];s.foes=[];HOOK.music(null);HOOK.tune('win')}
function collect(s){const S=G.S,d=dun(s.id),i=TEMPLES.findIndex(t=>t.id==d),run=S.run;S.run=null;
  if(S.trial){HOOK.result(run,1);return}
  set(d+'|done');S.embers++;if(i<3)S.max++;S.hp=S.max;winPad(s);s.boss=null;
  const fin=()=>{HOOK.result(run,0);HOOK.save();HOOK.room(s)};
  if(i==3){set('crown');HOOK.ending(fin);return}
  s.get={k:'ember',t:0};HOOK.tune('item');HOOK.say([{w:'get',k:'ember',t:['You found the first Ember!','The second Ember! Flick does a little dance.','The third Ember! Only the king has the last one.'][i]},{w:'flick',t:['New bricks for your blade too. Look at that thing! Now east, to the windmill.','Your sword hits harder now. Next stop: snow. I hate snow.','Three! Up to the Crown Keep. North of the village. Bring snacks.'][i]},{w:'flick',t:'Step on the glowing tile to head outside.'}],()=>{s.get=null;fin()})}
