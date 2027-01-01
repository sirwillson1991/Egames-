// Battles: turns, damage, catching, levels, growing up, and how it all looks.
let BT=null;
const side=()=>({b:{atk:0,def:0,spd:0},an:{x:0,y:0,flash:0,show:0,pop:0,faint:0,lunge:0,shakeT:0}});
const bsay=(t,ms)=>{if(!BT)return say(t);BT.say={t,at:now};$('#say').textContent=t;return wait(ms??(420+t.length*26),1)};
const ms=(m,s,k)=>{const v=clamp(s.b[k],-3,3);return stat(m)[k]*(v>=0?1+.4*v:1/(1-.4*v))};
const spotOf=(mine,H=HT-30)=>mine?[W*.25,H*.84-H*.24]:[W*.73,H*.53-H*.2];
async function wildBattle(o={}){const M=MAPS[R.map];let id,lv;const pool=M.wild;
  if(o.id){id=o.id;lv=o.lv}else if(F('end')&&Math.random()<.067){id='sixseven';lv=67}
  else{let s=pool.reduce((p,w)=>p+w[1],0)*Math.random();for(const w of pool){s-=w[1];if(s<=0){id=w[0];break}}id=id||pool[0][0];lv=M.lv[0]+Math.floor(Math.random()*(M.lv[1]-M.lv[0]+1));if(F('end'))lv=Math.max(lv,Math.min(60,lead().lv-4))}
  const r=await battle({foes:[makeMon(id,lv,{mine:0})],song:id=='sixseven'?'boss':'battle'});
  if(r=='lose'){await say('Everybody is asleep! You carry your whole team back to the Lantern House. They snore the entire way.');await toInn()}}
async function fight(name,who,team,o={}){const r=await battle({name,who,foes:team.map(([id,lv])=>makeMon(id,lv,{tr:1})),song:o.song||'battle',vs:o.vs,keeper:o.keeper,who2:o.who2});
  if(r=='win')G.st.wins=(G.st.wins||0)+1;else{healAll();if(!o.quiet)await say('Your team needs a breather. Everybody shares a snack and feels good as new.')}return r=='win'}
// ---------- the big loop
async function battle(o){if(!G.party.length)return o.who?'lose':'run';const prev=songName;if(!G.party.some(m=>m.hp>0))healAll();
  tune([57,69,57,69,57,69,76],.055,.06);play('');R.wipe={t:now,k:o.who?'bars':'swirl',c:o.who?'#231a3a':'#fff'};await wait(520);
  if(o.vs||o.keeper){R.vs={t:now,who:o.who,who2:o.who2,name:o.name,c:o.vs||'#ff7a2f'};tune([45,0,45,48,0,51,50,48,57],.1,.07);await wait(1900,1);R.vs=null}
  const th=MAPS[R.map].th;BT={...o,th:o.th||th,t:now,fi:0,foe:o.foes[0],me:G.party.find(m=>m.hp>0),F:side(),M:side(),cam:{z:1,x:0,y:0},pops:[],balls:0,got:0,used:new Set};BT.used.add(BT.me);R.wipe={t:now-.42,k:R.wipe?.k||'bars',c:'#231a3a'};play(o.song);
  for(const m of[...o.foes,...G.party]){m.stn=0;m.st=''}
  let out;try{out=await turns()}finally{}
  const ev=out=='win'||out=='caught';BT.over=1;await wait(150);
  for(const m of G.party){m.st='';m.stn=0;if(m.hp<=0)m.hp=ev?Math.ceil(stat(m).hp*.25):0}
  R.wipe={t:now,k:'iris'};await wait(330);BT=null;R.menus=[];R.pal&&setPal(R.pal.x,R.pal.y);
  if(ev)await afterBattle();play(prev||MAPS[R.map].song);save();return out}
const enter=async(mine,m)=>{const s=mine?BT.M:BT.F;s.b={atk:0,def:0,spd:0};s.an={...side().an};const[x,y]=spotOf(mine);s.ball=now;tone(700,.3,.04,'sine',300);await wait(mine?300:260);s.ball=0;s.an.show=1;s.an.pop=now;burst(x,y+10,['#ffe45c','#fff',TYPES[D[m.id].t]],26,{k:'star',v:110});ring(x,y+10,'#fff',60);tone(260,.14,.06,'square',620);if(m.glow){await wait(250);glowShow(x,y)}cry(m);await wait(380)};
const glowShow=(x,y)=>{tune([88,91,95,100],.06,.05);for(let i=0;i<3;i++)burst(x,y,['#fff','#ffe45c','#8fffe0','#ff9ad8'],16,{k:'star',g:0,v:60+i*40})};
const cry=m=>{const n=D[m.id].no,f=160+rnd(n)*520,w=['square','sawtooth','triangle'][n%3];tone(f,.12,.05,w,f*(1.2+rnd(n,2)*.6));setTimeout(()=>tone(f*1.3,.18,.05,w,f*(.5+rnd(n,3)*.5)),110)};
const sees=m=>{if(!G.seen[m.id])G.seen[m.id]=1};
async function turns(){const B_=BT,nm=m=>D[m.id].n;
  if(B_.who){B_.trShow=now;await bsay(`${B_.name} wants to battle!`,900);B_.trHide=now;await wait(260)}
  sees(B_.foe);await enter(0,B_.foe);await bsay(B_.who?`${B_.name} sends out ${nm(B_.foe)}!`:B_.foe.id=='sixseven'?'...It is just standing there. SIX SEVEN!':B_.intro||`A wild ${nm(B_.foe)} popped out!`,1000);if(B_.foe.glow)await bsay('It is GLOWING! That is super rare!',1100);
  await enter(1,B_.me);await bsay(`Go, ${nm(B_.me)}!`,500);
  for(;;){const me=B_.me,foe=B_.foe;let mine=null;
    while(!mine){const c=await open('fight',{me,foe});
      if(c.k=='move')mine=c;
      else if(c.k=='run'){if(B_.who||B_.boss)await bsay(B_.who?'You can\'t walk away from a trainer battle!':'There is nowhere to run!');else{tone(500,.25,.05,'square',200);await bsay('You tiptoed away.',600);return'run'}}
      else if(c.k=='team'){const i=await open('team',{pick:1,cur:G.party.indexOf(me)});if(i!=null){if(G.party[i]==me)await bsay(`${nm(me)} is already out here!`);else mine={k:'swap',i}}}
      else if(c.k=='bag'){const u=await open('bag',{bt:1});if(u&&u.it=='goldball'){if(B_.who)await bsay('You can\'t kick a glowball at somebody\'s partner!');else if(B_.nocatch)await bsay('She is too wild with fear right now. Wake her up first!');else mine={k:'kick',gold:1}}else if(u)mine={k:'item',...u}}
      else if(c.k=='kick'){if(B_.who)await bsay('You can\'t kick a glowball at somebody\'s partner!');else if(B_.nocatch)await bsay('She is too wild with fear right now. Wake her up first!');else mine={k:'kick',gold:c.gold}}}
    const fm=aiPick(foe,me);
    if(mine.k=='swap'){await swapTo(G.party[mine.i])}
    if(mine.k=='item'){await useItem(mine.it,mine.m)}
    if(mine.k=='kick'){const r=await kickTry(mine.gold);if(r)return'caught'}
    const acts=[];if(mine.k=='move')acts.push([ms(me,B_.M,'spd')*(1+Math.random()*.1),1,mine.m]);acts.push([ms(foe,B_.F,'spd'),0,fm]);acts.sort((p,q)=>q[0]-p[0]);
    for(const[,own,k]of acts){if(B_.me.hp<=0||B_.foe.hp<=0)break;await doMove(own,k);
      if(B_.foe.hp<=0||B_.me.hp<=0)break}
    for(const own of[1,0]){const m=own?B_.me:B_.foe;if(m.hp>0&&B_.me.hp>0&&B_.foe.hp>0&&m.st=='burn'){const n=Math.max(1,stat(m).hp/14|0);const[x,y]=spotOf(own);burst(x,y+20,['#ff7a2f','#ffe45c'],14,{k:'flame',g:-60});await bsay(`${nm(m)}'s tail is still on fire!`,600);await hurt(own,n)}}
    if(B_.foe.hp<=0){await nap(0);await gainXp(B_.foe);B_.fi++;if(B_.fi>=B_.foes.length){if(B_.who){B_.trHide=0;B_.trShow=now;jingle('win');await bsay(`You beat ${B_.name}!`,1300)}return'win'}
      if(B_.me.hp>0||G.party.some(m=>m.hp>0)){B_.foe=B_.foes[B_.fi];B_.healed=0;sees(B_.foe);await enter(0,B_.foe);await bsay(`${B_.name} sends out ${nm(B_.foe)}!`,800)}}
    if(B_.me.hp<=0){await nap(1);if(!G.party.some(m=>m.hp>0))return'lose';const i=await open('team',{pick:1,must:1,cur:G.party.findIndex(m=>m.hp>0)});await swapTo(G.party[i],1)}}}
async function swapTo(m,quiet){const nm=D[BT.me.id].n;if(!quiet){await bsay(`Take a break, ${nm}!`,450);BT.M.an.show=0;const[x,y]=spotOf(1);burst(x,y,'#fff',14)}BT.me=m;BT.used.add(m);await enter(1,m);await bsay(`Your turn, ${D[m.id].n}!`,500)}
async function nap(own){const s=own?BT.M:BT.F,m=own?BT.me:BT.foe;s.an.faint=now;tone(480,.6,.06,'square',70);await wait(420);const[x,y]=spotOf(own);burst(x,y+24,['#fff','#c8d0e8'],16,{k:'smoke',g:-10,v:40});await bsay(`${D[m.id].n} needs a nap!`,800);s.an.show=0}
function aiPick(m,foe){if(BT.keeper&&!BT.healed&&BT.fi==BT.foes.length-1&&m.hp<stat(m).hp*.3){BT.healed=1;return'KEEP'}
  const K=m.mv.map(k=>{const v=MOVES[k],f=BT.F.b;let s=v.p*eff(v.t,D[foe.id].t)*(v.t==D[m.id].t?1.25:1)*v.a/100;if(!v.p)s=v.fx=='heal'?(m.hp<stat(m).hp*.45?90:0):v.fx=='sleep'?(foe.st?0:46):v.fx=='atkdown'?(BT.M.b.atk>-2?34:0):(f[v.fx.slice(0,3)]<2?38:0);return[k,s*(.7+Math.random()*.5)]}).sort((p,q)=>q[1]-p[1]);
  return Math.random()<(BT.who?.82:.5)||K.length<2?K[0][0]:K[Math.random()*K.length|0][0]}
const hurt=async(own,n)=>{const m=own?BT.me:BT.foe,s=own?BT.M:BT.F;m.hp=Math.max(0,m.hp-n);s.an.flash=now;const[x,y]=spotOf(own);BT.pops.push({x,y:y-18,t:now,s:'-'+n,c:'#fff6c0',z:19});await wait(430)};
async function doMove(own,k){const me=own?BT.me:BT.foe,foe=own?BT.foe:BT.me,S=own?BT.M:BT.F,O=own?BT.F:BT.M,nm=D[me.id].n,[x,y]=spotOf(own),[ex,ey]=spotOf(!own);
  if(k=='KEEP'){const n=stat(me).hp/2|0;await bsay(`${BT.name} slurps some soup. Wait, that was for ${nm}!`,1100);me.hp=Math.min(stat(me).hp,me.hp+n);jingle('heal');burst(x,y,['#8fe05a','#fff'],22,{k:'star',g:-70});await wait(500);return}
  if(me.st=='sleep'){if(--me.stn>0){tone(140,.5,.04,'sine',100);await bsay(`${nm} is snoozing. Zzz.`,800);return}me.st='';await bsay(`${nm} woke up!`,600)}
  if(me.st=='dizzy'){if(--me.stn<=0){me.st='';await bsay(`${nm} isn't dizzy anymore.`,600)}else if(Math.random()<.34){tone(300,.5,.05,'triangle',600);S.an.spin=now;await bsay(`${nm} is too dizzy to move!`,850);return}}
  const v=MOVES[k],L=v.sig||v.p>=90?3:v.p>=55?2:1;
  if(v.sig){BT.banner={t:now,s:v.n,c:TYPES[v.t],own,id:me.id};tune([76,79,84],.07,.06);BT.say={t:`${nm} used ${v.n}!`,at:now};await wait(760,1)}else await bsay(`${nm} used ${v.n}!`,480);
  if(!v.p){BT.say={t:`${nm} used ${v.n}!`,at:now};
    if(v.fx=='heal'){const n=stat(me).hp*.45|0;me.hp=Math.min(stat(me).hp,me.hp+n);jingle('heal');burst(x,y,['#8fe05a','#fff','#ffe45c'],26,{k:'star',g:-80});BT.pops.push({x,y:y-18,t:now,s:'+'+n,c:'#8fe05a',z:19});await wait(600);return}
    const foeward=v.fx=='sleep'||v.fx=='atkdown';
    if(foeward&&Math.random()*100>v.a){tone(200,.2,.04);await bsay('It missed!',600);return}
    if(v.fx=='sleep'){for(let i=0;i<24;i++)part({x:lerp(x,ex,Math.random()),y:ey-40+Math.random()*30,vx:(ex-x)*.6,vy:20,l:.8,c:['#ffe45c','#8fdc5a','#fff'][i%3],r:2.5});await wait(500);if(foe.st)await bsay('Nothing happened.',600);else{foe.st='sleep';foe.stn=2+(Math.random()*2|0);await bsay(`${D[foe.id].n} got very, very sleepy.`,800)}return}
    const key=v.fx.slice(0,3),up=!v.fx.endsWith('down'),T_=foeward?O:S,q=foeward?[ex,ey]:[x,y],who=foeward?D[foe.id].n:nm;if(T_.b[key]>=3&&up||T_.b[key]<=-3&&!up){await bsay('It can\'t go any further!',600);return}
    T_.b[key]+=up?1:-1;for(let i=0;i<16;i++)part({x:q[0]+(Math.random()-.5)*60,y:q[1]+(up?34:-34),vy:up?-90:90,l:.7,c:up?(key=='atk'?'#ff7a5c':key=='def'?'#7ab8ff':'#ffe45c'):'#a86aff',r:3,k:'star'});tone(up?300:600,.4,.05,'triangle',up?900:200);S.an.spin=key=='spd'?now:0;
    await bsay(`${who}'s ${{atk:'attack',def:'guard',spd:'speed'}[key]} went ${up?'up':'down'}!`,700);return}
  // a well-timed tap makes your own hits stronger
  let tap=0;if(own)tap=await open('ring',{t:now,c:TYPES[v.t]||'#8fa3ad'});
  const miss=Math.random()*100>v.a+(tap==2?20:0);
  S.an.lunge=now;S.an.big=!v.t;if(v.t){const d=[0,620,820,1180][L];BT.fx={t:v.t,L,from:[x+(own?22:-22),y],to:miss?[ex+(own?60:-60),ey-50]:[ex,ey],at:now,d:d/1000,seed:Math.random()*99|0};fxSound(v.t,L);if(L==3)BT.cam.to={z:1.12,x:ex,y:ey};await wait(d*(L==2&&v.t=='stone'?.66:.74));if(!miss)impact(ex,ey,v.t,L,0);await wait(d*.26);BT.fx=null;BT.cam.to=null}else await wait(190);
  if(miss){tone(300,.2,.04,'sine',500);O.an.dodge=now;await bsay(`${D[foe.id].n} hopped out of the way!`,700);return}
  const e=eff(v.t,D[foe.id].t),crit=Math.random()<(me.id=='sixseven'?.167:.06),base=(.4*me.lv+2)*v.p*ms(me,S,'atk')/ms(foe,O,'def')/45+2;
  let n=Math.max(1,Math.round(base*e*(v.t==D[me.id].t?1.25:1)*(.88+Math.random()*.12)*(crit?1.5:1)*[1,1.12,1.28][tap]));if(me.id=='sixseven'&&Math.random()<.5)n=67;if(!own&&!BT.who)n=Math.ceil(n*.85);
  const d=Math.min(n,foe.hp);foe.hp-=d;O.an.flash=now;if(e!=.62)R.shake=Math.max(R.shake,e>1||crit||L==3?.55:.25);impact(ex,ey,v.t,L,1,e>1||crit);
  BT.pops.push({x:ex,y:ey-20,t:now,s:'-'+n,c:e>1||crit?'#ffe45c':'#fff6c0',z:e>1||crit?28:20});if(tap==2)BT.pops.push({x:ex,y:ey-48,t:now,s:'PERFECT!',c:'#8fffe0',z:15});else if(crit)BT.pops.push({x:ex,y:ey-48,t:now,s:'LUCKY HIT!',c:'#ff9ad8',z:15});
  if(tap==2)G.st.perfect=(G.st.perfect||0)+1;
  await wait(e>1||crit?620:480);if(e!=1)await bsay(e>1?'It hit extra hard!':'It barely tickled.',650);
  if(v.fx=='drain'&&d){const h=Math.ceil(d*.45);me.hp=Math.min(stat(me).hp,me.hp+h);for(let i=0;i<14;i++)part({x:ex,y:ey,vx:(x-ex)*(1.2+Math.random()),vy:(y-ey)*(1.2+Math.random()),l:.6,c:'#8fe05a',r:3});BT.pops.push({x,y:y-18,t:now,s:'+'+h,c:'#8fe05a',z:17});await wait(480)}
  else if(v.fx&&foe.hp>0&&!foe.st&&Math.random()<v.c){foe.st=v.fx;foe.stn=v.fx=='sleep'?2:4;await bsay(`${D[foe.id].n} ${{burn:'caught on fire a little!',sleep:'fell asleep standing up!',dizzy:'is seeing stars!'}[v.fx]}`,750)}}
const fxSound=(t,L)=>{const d=.2+L*.2;({fire(){hiss(d,.07);tone(140,d,.06,'sawtooth',L==3?60:260)},water(){hiss(d,.05);tone(700,d,.05,'sine',200)},leaf(){for(let i=0;i<4*L;i++)setTimeout(()=>tone(900+Math.random()*500,.06,.03,'triangle'),i*50)},storm(){for(let i=0;i<2*L;i++)setTimeout(()=>{hiss(.1,.09);tone(1400,.09,.05,'sawtooth',90)},i*110)},stone(){for(let i=0;i<2*L;i++)setTimeout(()=>tone(120-i*6,.16,.1,'square',40),i*90)},night(){tone(220,d,.06,'sine',520);tone(226,d,.06,'sine',500)}})[t]()};
function impact(x,y,t,L,hit,strong){const c={fire:['#ff7a2f','#ffe45c','#fff'],water:['#2f9df0','#bfe9ff','#fff'],leaf:['#4fb648','#c8ff9a','#ffcf3f'],storm:['#ffe45c','#fff','#ffc91f'],stone:['#b58a62','#8f7a6a','#e8d0a8'],night:['#8260d8','#e0b8ff','#fff']}[t]||['#fff','#ffe45c','#ffcf3f'],k={leaf:'leaf',stone:'rock',storm:'bolt',fire:'flame',night:'star'}[t]||'star';
  if(hit){BT.pow={x,y,t:now,r:strong?46:30,c:c[0],q:Math.random()};tone(strong?170:230,.18,.1,'square',50);hiss(.12,.08);burst(x,y,c,strong?26:12,{k,v:strong?170:110})}else{burst(x,y,c,8+L*9,{k,v:60+L*45});ring(x,y,c[1],30+L*22);if(L==3)R.shake=.6}}
// ---------- bag in battle
async function useItem(it,m){G.bag[it]--;const d=D[m.id],mx=stat(m).hp;if(it=='soup')m.hp=mx;else if(it=='bell'){m.st='';m.stn=0;tone(988,.5,.06,'triangle')}else m.hp=Math.min(mx,m.hp+(it=='snack'?40:110));jingle('heal');
  if(BT){if(m==BT.me){const[x,y]=spotOf(1);burst(x,y,['#8fe05a','#fff','#ffe45c'],24,{k:'star',g:-80})}await bsay(it=='bell'?`CLANG! ${d.n} is wide awake.`:`${d.n} gobbled it up!`,700)}}
// ---------- catching
async function kickTry(gold){const B_=BT,f=B_.foe,hp=f.hp/stat(f).hp,d=D[f.id];if(gold)G.bag.goldball--;
  let w=.13+.46*(1-hp)+(f.st?.07:0);w*=d.tier==4?.62:d.tier==2?.85:1;if(gold)w=Math.min(.8,w*1.5+.14);if(!F('tipkick')){set('tipkick');await bsay('Stop the ball in the gold! A tired wildling makes the gold zone bigger.',2200)}
  B_.kicker=now;const z=w/2+.06+Math.random()*(.88-w),p=await open('kick',{z,w,t:now,gold,sp:.85+Math.min(.5,f.lv*.008)});G.st.kicks=(G.st.kicks||0)+1;
  const dd=Math.abs(p-z),good=dd<w/2,near=!good&&dd<w/2+.08,perfect=good&&dd<w*.14;B_.kicked=now;B_.orb={at:now,good:good||near,gold};tone(200,.14,.12,'square',80);hiss(.1,.08);tone(500,.5,.03,'sine',1200);await wait(600);
  const[x,y]=spotOf(0);if(good||near){B_.F.an.show=0;B_.orb.in=now;burst(x,y,['#ffe45c','#fff'],30,{k:'star',v:130});ring(x,y,'#ffe45c',70);tone(900,.25,.06,'sine',260);await wait(420);for(let i=0;i<(good?perfect?1:3:2);i++){B_.orb.wob=now;tone(330+i*90,.1,.07);await wait(560)}}
  if(good){G.st.goals=(G.st.goals||0)+1;jingle('catch');B_.orb.done=now;burst(x,y+28,['#ffcf3f','#fff','#ff7a2f'],40,{k:'star',v:150});R.big={t:now,s:perfect?'PERFECT GOAL!':'GOOOAL!'};await wait(900);B_.kicker=0;
    const m={id:f.id,lv:f.lv,xp:0,st:'',mv:f.mv,hp:Math.max(1,f.hp),glow:f.glow},fresh=!G.got[f.id];G.got[f.id]=(G.got[f.id]||0)+1;if(f.glow)G.st.glow=(G.st.glow||0)+1;
    if(G.party.length<6)G.party.push(m);else{m.hp=stat(m).hp;G.box.push(m)}await bsay(`${d.n} is your friend now!`,900);B_.caught={m,fresh,box:!G.party.includes(m)};await gainXp(f,.7);return 1}
  if(good||near){B_.orb=null;B_.F.an.show=1;B_.F.an.pop=now;burst(x,y,'#fff',20);tone(260,.15,.06,'square',620)}B_.kicker=0;await bsay(near?`SO close! ${d.n} popped back out!`:['The glowball sailed right past!','It hit a tree. The tree is fine.','Way over the top! The crowd goes "ooooh."'][Math.random()*3|0],900);B_.orb=null;return 0}
// ---------- levels
async function gainXp(f,k=1){const base=(14+f.lv*5)*(BT.who?1.6:1)*k*(f.id=='aurowyrm'||f.id=='sixseven'?2:1);let any=0;const ups=[];
  for(const m of G.party){if(m.lv>=100||m==BT.caught?.m)continue;const mult=clamp(1+(f.lv-m.lv)*.12,.2,2.6)*(BT.used.has(m)?1:.75)*(m.hp>0?1:.7);m.xp=(m.xp||0)+Math.round(base*mult);let n=0;while(m.xp>=xpFor(m.lv)&&m.lv<100){m.xp-=xpFor(m.lv);const o=stat(m).hp;m.lv++;if(m.hp>0)m.hp+=stat(m).hp-o;n++;for(const[l,mv]of learnset(D[m.id]))if(l==m.lv&&!m.mv.includes(mv))(R.learn=R.learn||[]).push([m,mv])}if(n){any++;if(m==BT.me||BT.used.has(m))ups.push(m)}}
  if(any){jingle('level');const[x,y]=spotOf(1);burst(x,y+20,['#ffe45c','#fff'],26,{k:'star',g:-60});for(const m of ups)await bsay(`${D[m.id].n} is now level ${m.lv}!`,700);if(any>ups.length)await bsay(ups.length?'The rest of the team leveled up too!':'Your team leveled up!',650)}BT.used=new Set([BT.me])}
async function afterBattle(){const L=R.learn||[];R.learn=[];
  for(const[m,k]of L){const v=MOVES[k],n=D[m.id].n;if(m.mv.includes(k))continue;if(m.mv.length<4){m.mv.push(k);jingle('item');toast(`${n} learned ${v.n}!`,TYPES[v.t]||'#fff');continue}
    const i=await open('learn',{m,k});if(i>=0){const old=MOVES[m.mv[i]].n;m.mv[i]=k;jingle('item');toast(`${n} swapped ${old} for ${v.n}!`,TYPES[v.t]||'#fff')}}
  for(const m of G.party)while(D[m.id].to&&m.lv>=D[m.id].at)await evolve(m);
  if(R.newMon){}await dexAwards()}
async function dexAwards(){const c=count(G.got);for(const[n,s]of[[5,2],[10,3],[20,3],[30,4],[40,4],[50,5],[60,5],[67,5]])if(c>=n&&!F('dex'+n)){set('dex'+n);await award('dex'+n,s,n+' wildlings caught');if(n==67){jingle('big');await bram(['Sixty-seven. SIXTY-SEVEN! You found every single one!','I have been doing this for fifty years and I never got past forty. I am so proud I might cry. I am crying. This is what that is.'])}}}
async function evolve(m){const a0=m.id,to=D[a0].to,o=stat(m).hp;const ps=songName;play('');R.evo={a:a0,b:to,t:now,glow:m.glow};await wait(300);R.evo.say=`Whoa! ${D[a0].n} is glowing...`;cry(m);await wait(1500);R.evo.go=now;jingle('evo');await wait(2900);m.id=to;m.hp+=stat(m).hp-o;const ls=learnset(D[to]);for(const[l,k]of ls)if(l<=m.lv&&m.mv.length<4&&!m.mv.includes(k))m.mv.push(k);R.evo.done=now;R.shake=.5;burst(128,HT*.5,['#fff6c0','#ffcf3f','#fff',TYPES[D[to].t]],80,{k:'star',v:200});ring(128,HT*.5,'#fff',150,.8,10);
  G.seen[to]=1;G.got[to]=(G.got[to]||0)+1;jingle('big');cry(m);R.evo.say=`${D[a0].n} grew into ${D[to].n}!`;await wait(700);if(!AUTO)await open('next',{s:`${D[a0].n} grew into ${D[to].n}!`});R.evo=null;if(R.pal)setPal(R.pal.x,R.pal.y);play(ps)}
// ---------- drawing the battle
function drawCreature(g,m,x,y,z,flip,s,t,o={}){const an=s.an;if(!an.show)return;const id=m.id,fl=now-an.flash,hit=an.flash&&fl<.42,pop=clamp((now-an.pop)/.34,0,1),lu=an.lunge?clamp((now-an.lunge)/.36,0,1):1,dirx=flip?1:-1;
  let X=x,Yy=y,sc=.25+.75*back(pop),sq=still?1:1+Math.sin(t*3+(flip?0:1.6))*.02,rot=0;
  if(lu<1){const k=Math.sin(lu*Math.PI);X+=dirx*k*(an.big?54:16);Yy-=dirx*k*(an.big?30:6);sq*=1-k*.06}
  if(hit){X+=Math.sin(now*80)*5*(1-fl/.42)-dirx*6*(1-fl/.42)}
  if(an.spin&&now-an.spin<.6)rot=Math.sin((now-an.spin)*20)*.2;if(an.dodge&&now-an.dodge<.4)X-=dirx*Math.sin((now-an.dodge)/.4*3.14)*30;
  let fade=1;if(an.faint){const u=clamp((now-an.faint)/.5,0,1);Yy+=u*18;fade=1-u;rot=dirx*-u*.5}
  g.save();g.fillStyle='#10203a38';g.beginPath();g.ellipse(x+(X-x)*.5,y+2,z*.34*sc*fade,z*.075,0,0,7);g.fill();g.translate(X,Yy);g.rotate(rot);g.scale((flip?-1:1)*sc*(2-sq),sc*sq);g.globalAlpha=fade;if(m.glow)glowAt(g,0,-z*.45,z*.6,'#fff6a0','66');if(o.aura)glowAt(g,0,-z*.45,z*.8,o.aura,'77');
  const bl=m.st=='sleep'||(t+(flip?1:0))%3.7<.13?1:0;g.drawImage(mon(id,z*Q,bl,m.glow),-z/2,-z*.95,z,z);if(hit&&(now*22&1))g.drawImage(white(id,z*Q|0),-z/2,-z*.95,z,z);else if(pop<1){g.globalAlpha=1-pop;g.drawImage(white(id,z*Q|0),-z/2,-z*.95,z,z)}g.restore();
  if(m.st&&!an.faint){for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;if(m.st=='sleep')T(g,'z',x+z*.25+q*16,y-z*.7-q*22,8+q*6,'#fff');else if(m.st=='burn'){flameAt(g,x+(i-1)*z*.22,y-4-Math.sin(t*9+i)*2,8,1.2)}else{g.save();g.translate(x+Math.cos(t*5+i*2.1)*z*.26,y-z*.82+Math.sin(t*5+i*2.1)*5);g.fillStyle='#ffe45c';g.strokeStyle=INK;g.lineWidth=1;starP(g,5);g.fill();g.stroke();g.restore()}}}}
function drawBattle(g,s){const H=HT-30,t=now,c=BT.cam;c.to?(c.z=lerp(c.z,c.to.z,.12),c.x=lerp(c.x,c.to.x,.12),c.y=lerp(c.y,c.to.y,.12)):(c.z=lerp(c.z,1,.1));
  g.save();if(c.z>1.003){g.translate(c.x,c.y);g.scale(c.z,c.z);g.translate(-c.x,-c.y)}const inn=ease((t-BT.t)*1.6);g.translate(0,0);
  g.drawImage(backdrop(H,BT.th,s),0,0,W,H);weather(g,H,BT.th,t);if(BT.dark){g.fillStyle=`rgba(10,4,40,${BT.dark})`;g.fillRect(0,0,W,H)}
  const fz=BT.boss?H*.72:H*.47,mz=H*.54,fx=W*.73+(1-inn)*120,fy=H*.545,mx=W*.25-(1-inn)*120,my=H*.855;
  if(BT.who&&(BT.trShow||BT.trHide)){const u=BT.trHide?1-ease((t-BT.trHide)*3.4):ease((t-BT.trShow)*3.4);if(u>0){const z=WHO[BT.who].big||WHO[BT.who].tall?104:92;const ps=WHO[BT.who].cast&&BT.fi>=BT.foes.length?'cheer':'',L=BT.who2?[[BT.who2,10],[BT.who,-36]]:[[BT.who,0]];for(const[w_,dx]of L)g.drawImage(ppl(w_,z*Q,'down',0,ps),W*.73-z/2+dx+(1-u)*150,H*.56-z*.97,z,z)}}
  drawCreature(g,BT.foe,fx,fy,fz,0,BT.F,t,{aura:BT.boss?'#a86aff':0});
  const kicking=BT.kicker;if(kicking){const u=ease((t-kicking)*4),z=WHO[G.who].big?108:96,k=BT.kicked&&BT.kicked>=kicking?clamp((t-BT.kicked)/.3,0,1):0;g.save();g.globalAlpha=.999;g.translate(W*.22-(1-u)*100+Math.sin(k*3.14)*16,my-Math.sin(k*3.14)*12);g.rotate(Math.sin(k*3.14)*-.25);g.drawImage(ppl(G.who,z*Q,'right',k>0&&k<1?1:0),-z/2,-z*.95,z,z);g.restore();if(!BT.orb){const z2=22;g.drawImage(prop('ball',24*Q),W*.22+34-(1-u)*100,my-16+Math.abs(Math.sin(t*6))*-4,z2,z2)}}
  else drawCreature(g,BT.me,mx,my,mz,1,BT.M,t);
  for(const[sd,own]of[[BT.F,0],[BT.M,1]])if(sd.ball){const u=clamp((t-sd.ball)/.28,0,1),[x,y]=spotOf(own),sx=own?-20:W+20;g.save();g.translate(lerp(sx,x,u),lerp(own?H*.7:H*.3,y+12,u)-Math.sin(u*3.14)*40);g.rotate(t*16);g.drawImage(prop('ball',22*Q),-11,-11,22,22);g.restore()}
  if(BT.fx){const f=BT.fx;attackFx(g,H,f.t,f.L,f.from,f.to,clamp((t-f.at)/f.d,0,1),f.seed)}
  if(BT.orb){const o=BT.orb,u=clamp((t-o.at)/.56,0,1),[ex,ey]=spotOf(0),sx=W*.22+44,sy=my-6;let x,y,z;if(o.good){x=lerp(sx,ex,u);y=lerp(sy,ey,u)-Math.sin(u*3.14)*44;if(o.in){const q=clamp((t-o.in)/.5,0,1);y=lerp(ey,fy-10,1-Math.abs(Math.cos(q*q*4.7))*(1-q))}z=24-4*u}else{x=lerp(sx,W+30,u);y=lerp(sy,-10,u);z=24-9*u}const w=o.wob&&t-o.wob<.4?Math.sin((t-o.wob)*20)*.5:0;
    if(u<1)for(let i=1;i<6;i++){const v=Math.max(0,u-i*.045);g.fillStyle=`rgba(255,228,92,${.5-i*.08})`;g.beginPath();g.arc(lerp(sx,o.good?ex:W+30,v),lerp(sy,o.good?ey:-10,v)-(o.good?Math.sin(v*3.14)*44:0),z*.42*(1-i*.1),0,7);g.fill()}
    g.save();g.translate(x,y);glowAt(g,0,0,z*1.3,o.gold?'#ffb01f':'#ffe45c','aa');g.rotate(u<1?t*15:w);g.drawImage(prop('ball',26*Q),-z/2,-z/2,z,z);g.restore()}
  if(BT.pow&&t-BT.pow.t<.24){const p=BT.pow,u=(t-p.t)/.24;pow(g,p.x,p.y,p.r*(.6+u*.6),p.q,p.c)}
  drawParts(g);g.restore()}
// plates and words on top
const plate=(g,m,x,y,own)=>{const w=112,h=own?36:30,mx=stat(m).hp;box(g,x+2,y+3,w,h,9,'#10142c66',0);box(g,x,y,w,h,9,CREAM,INK,2);box(g,x,y,7,h,[9,0,0,9],TYPES[D[m.id].t],INK,2);fitT(g,D[m.id].n,x+12,y+10,11.5,62,INK);T(g,'Lv '+m.lv,x+w-6,y+10,9.5,INK,'right');if(m.glow){g.save();g.translate(x+w-38,y+9);g.fillStyle='#ffb01f';starP(g,4.5);g.fill();g.restore()}
  m.sh=m.sh==null||m.shid!=m.id?m.hp:m.sh+(m.hp-m.sh)*.12;m.shid=m.id;const r=clamp(m.sh/mx,0,1);box(g,x+12,y+17,w-19,7.5,3.7,'#3a4358',0);if(r>.01)box(g,x+13,y+18,(w-21)*r,5.5,2.7,r>.5?'#43c95a':r>.22?'#ffb01f':'#f0443e',0);
  if(own){T(g,Math.round(m.sh)+'/'+mx,x+w-7,y+30,7.5,INK,'right');box(g,x+12,y+28,58,3.4,1.7,'#3a4358',0);const q=clamp((m.xp||0)/xpFor(m.lv),0,1);if(q>.02)box(g,x+12,y+28,58*q,3.4,1.7,'#3fa4ff',0)}
  if(m.st){box(g,x+w-36,y+h-4,34,11,5.5,{burn:'#ff7a2f',sleep:'#8f86b4',dizzy:'#ffc91f'}[m.st],INK,1.5);T(g,{burn:'Burning',sleep:'Asleep',dizzy:'Dizzy'}[m.st],x+w-19,y+h+1.7,6.8,INK,'center')}};
function battleUI(g){const H=HT-30;if(BT.F.an.show&&!BT.F.an.faint)plate(g,BT.foe,8,10);if(BT.M.an.show&&!BT.M.an.faint&&!BT.kicker)plate(g,BT.me,W-120,H-46,1);
  if(BT.who)BT.foes.forEach((m,i)=>{g.fillStyle=col(g,m.hp>0?'#ffcf3f':'#5a6078');g.strokeStyle=col(g,INK);g.lineWidth=1.5;g.beginPath();g.arc(16+i*11,48,4,0,7);g.fill();g.stroke()});
  BT.pops=BT.pops.filter(p=>now-p.t<1);for(const p of BT.pops){const u=now-p.t;big(g,p.s,clamp(p.x,34,W-34),p.y-back(Math.min(1,u*4))*14-u*10,p.z*(.5+.5*back(Math.min(1,u*5))),p.c)}
  const bn=BT.banner;if(bn&&now-bn.t<.95){const u=now-bn.t,k=ease(u*5)*(1-ease((u-.75)*5));g.save();g.globalAlpha=k;g.translate(0,H*.42);g.fillStyle=col(g,'#14102c');g.fillRect(0,-26,W,52);g.fillStyle=col(g,bn.c);g.fillRect(0,-23,W,46);g.fillStyle='#ffffff40';for(let i=0;i<12;i++){const x=((i*41-u*700*(bn.own?-1:1))%(W+80)+W+80)%(W+80)-40;g.fillRect(x,-20+i*3.4,44,1.6)}const z=82,ix=bn.own?lerp(-60,46,ease(u*4)):lerp(W+60,W-46,ease(u*4));g.beginPath();g.rect(0,-44,W,67);g.clip();g.translate(ix,0);if(bn.own)g.scale(-1,1);g.drawImage(mon(bn.id,z*Q),-z/2,-z*.56,z,z);g.restore();if(k>.5)big(g,bn.s+'!',bn.own?W*.64:W*.36,H*.42,22,'#fff','center',W*.6)}
  box(g,0,HT-30,W,30,0,'#1c2347',0);box(g,4,HT-27,W-8,24,8,CREAM,INK,2);const s=BT.say?.t||'';if(s){let z=12.5;g.font=`800 ${z}px ${F_}`;const L=lines(g,s,W-26,z);if(L.length>1){const M2=lines(g,s,W-22,9.6);M2.slice(0,2).forEach((l,i)=>T(g,l,13,HT-20.5+i*10.5,9.6,INK,'left',F_,800))}else T(g,s.slice(0,Math.ceil((now-BT.say.at)*70)),13,HT-14.5,z,INK,'left',F_,800)}}
