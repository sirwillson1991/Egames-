// Goblin Mine Run: the rules of the game. No drawing in here, so it can be tested on its own.
// 20 units = 1 metre. The sim always steps at 120 Hz and the track depends only on the seed,
// so everyone who plays the same course gets exactly the same track.
const M=20,DT=1/120,WORLD_M=600;
const WORLDS=[
 {id:'mine',name:'Goblin Mine',line:'Hold on tight!'},
 {id:'crystal',name:'Crystal Caves',line:'Do not stop to look.'},
 {id:'lava',name:'The Lava Forge',line:'The floor is actually lava.'},
 {id:'lake',name:'The Sunless Lake',line:'Something is swimming down there.'},
 {id:'hall',name:'Hall of the Old Kings',line:'Nobody has been here for 900 years.'},
 {id:'peak',name:'Moonlit Peak',line:'Fresh air! And he is still coming.'}];
const J=530,G_HOLD=1150,G_CUT=3000,G_FALL=2000,G_LAUNCH=1250;
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const baseSpeed=x=>{const m=x/M;return 245+170*(1-Math.exp(-m/3000))+Math.min(60,m/120)};
// 0 at the start, then a slow steady climb: about .16 after one world, .33 after two, .6 after four, .78 after six
const hard=x=>1-Math.exp(-Math.pow(Math.max(0,x)/M/2600,1.2));
// how many things to dodge per 100 metres. The track keeps itself on this line: too busy and it adds
// a breather, too easy and it adds a trap. That is what makes the ride get harder little by little.
const BUSY=x=>1.5+2*hard(x);
const COUNTS={rock:1,beam:1,tnt:1,stal:1,boulder:1,gob:1,bat:.34};
// trickier set pieces only join in once the ride is hard enough
const FROM={goblin:.03,bigGap:.06,bats:.05,duckJump:.09,boulder:.11,jumpDuck:.12,stal:.05,islands:.06,batGap:.2};
function py(p,x){const t=Math.max(0,Math.min(1,(x-p.x0)/(p.x1-p.x0))),s=Math.sin(Math.PI*t);return p.y0+(p.y1-p.y0)*t*t*(3-2*t)+(p.amp||0)*s*s}
function slope(p,x){const a=Math.max(p.x0,x-2),b=Math.min(p.x1,x+2);return b>a?(py(p,b)-py(p,a))/(b-a):0}

class Course{
  constructor(seed,startWorld=0){this.r=rng(seed);this.pieces=[];this.things=[];this.x=startWorld*WORLD_M*M-400;this.y=0;this.world=startWorld;this.n=0;this.last='';this.bag=[];this.foot=0;this.set=0;this.start=startWorld;this.acts=0;this.goal=0;this.gx=this.x;
    this.track(900);if(!startWorld)this.intro();else this.things.push({k:'door',x:startWorld*WORLD_M*M+60,y:this.y,world:startWorld})}
  get s(){return baseSpeed(Math.max(0,this.x))*(this.foot?.84:1)}
  get d(){return hard(Math.max(0,this.x))}
  kind(){return this.foot?'ground':this.water?'water':'rail'}
  track(len,dy=0,amp=0,k){const p={x0:this.x,x1:this.x+len,y0:this.y,y1:this.y+dy,amp,k:k||this.kind(),w:this.world};this.pieces.push(p);this.x+=len;this.y+=dy;return p}
  gap(sec,dy=0){this.acts++;const w=this.s*sec;this.gems(this.x-20,this.y-62,this.x+w+20,this.y+dy-62,5,46);if(this.world%6==2)this.add('fire',this.x+w/2,this.y+30,{w:22,h:22});this.x+=w;this.y+=dy;return w}
  add(k,x,y,o={}){this.acts+=COUNTS[k]||0;const t={k,x,y,...o};this.things.push(t);return t}
  gems(x0,y0,x1,y1,n,arc=0){for(let i=0;i<n;i++){const t=n>1?i/(n-1):.5;this.add('gem',x0+(x1-x0)*t,y0+(y1-y0)*t-Math.sin(Math.PI*t)*arc)}}
  rail(n,len,off=24){for(let i=0;i<n;i++)this.add('gem',this.x+len*(i+.5)/n,this.y-off)}
  rest(k=1){const l=this.s*Math.max(.55,1.3-.9*this.d)*k;this.track(l)}
  hill(){ // small drift back towards height 0, so the mine never wanders off
    const up=this.y>60?1:this.y<-200?0:this.r()<.5;return(up?-1:1)*(40+this.r()*70)}
  intro(){const s=this.s;this.track(s*1.1);this.add('tip',this.x,this.y,{tip:'jump'});this.rock();this.track(s*1.5);
    this.add('tip',this.x+30,this.y,{tip:'jump'});this.gap(.3);this.track(s*1.5,40);
    this.add('tip',this.x+40,this.y-20,{tip:'hold'});this.gap(.48);this.track(s*1.7);
    this.add('tip',this.x-s*.5,this.y,{tip:'duck'});this.beam();this.track(s*1.3);this.P_drop()}
  rock(){this.add('rock',this.x,this.y,{w:30,h:25,v:this.r()*3|0})}
  beam(){this.add('beam',this.x,this.y,{w:34})}
  // ---- patterns -------------------------------------------------------------
  P_rocks(){const n=1+(this.r()<.1+this.d*.8)+(this.r()<this.d*.6);for(let i=0;i<n;i++){this.rock();this.gems(this.x-50,this.y-58,this.x+50,this.y-58,3,26);this.track(this.s*(.95-.15*this.d))}}
  P_gap(){this.gap(.28+this.r()*.1+this.d*.22,this.r()<.5?0:this.hill()*.5);this.track(this.s*.5)}
  P_bigGap(){this.gap(.44+this.d*.19,this.r()*30);this.track(this.s*.6)}
  P_islands(){const n=2+(this.r()<this.d)+(this.d>.5);for(let i=0;i<n;i++){this.gap(.27+this.r()*.08+this.d*.12,(this.r()-.45)*44);this.track(this.s*(.74-.3*this.d))}}
  P_calm(){const l=this.s*1.1,p=this.track(l,0,(this.r()-.5)*90);for(let i=0;i<4;i++){const x=p.x0+l*(i+.5)/4;this.add('gem',x,py(p,x)-24)}}
  P_hills(){const n=2+(this.r()*2|0);for(let i=0;i<n;i++){const l=this.s*(.8+this.r()*.5);this.rail(4,l);const a=(i%2?-1:1)*(50+this.r()*60);const t=this.things.slice(-4),p=this.track(l,0,a);t.forEach(g=>g.y=py(p,g.x)-24);if(this.r()<this.d*.8-.15){this.track(this.s*.3);this.r()<.6?this.rock():this.beam();this.track(this.s*.55)}}}
  P_drop(){const l=this.s*1.5,h=230+this.r()*120;let p=this.track(l,h);for(let i=0;i<7;i++){const x=p.x0+l*(i+.5)/7;this.add('gem',x,py(p,x)-24)}this.track(this.s*.3);this.add('boost',this.x-this.s*.15,this.y,{w:60});
    p=this.track(this.s*1.3,-h*.85);this.track(this.s*.2);if(this.r()<.15+this.d*.9){this.gap(.34+.12*this.d,40)}this.track(this.s*.6);if(this.r()<this.d-.25){this.rock();this.track(this.s*.6)}}
  P_beams(){const n=1+(this.r()<.1+this.d*.8);for(let i=0;i<n;i++){this.beam();this.rail(3,this.s*.45,16);this.track(this.s*(1-.15*this.d))}}
  P_duckJump(){this.beam();this.track(this.s*(.74-.1*this.d));this.r()<.5?this.rock():this.gap(.34+this.d*.08);this.track(this.s*.7)}
  P_jumpDuck(){this.r()<.5?this.rock():this.gap(.34);this.track(this.s*(1.02-.12*this.d));this.beam();this.track(this.s*.6)}
  P_bats(){const l=this.s*1.6;for(let i=0;i<3;i++)this.add('bat',this.x+l*(.25+i*.28),this.y-96,{w:30,h:24,ph:this.r()*6});this.rail(7,l);this.track(l);this.track(this.s*.3)}
  P_batGap(){this.gap(.3);const l=this.s*1.1;this.add('bat',this.x+l*.62,this.y-98,{w:30,h:24,ph:1});this.track(l);this.rock();this.track(this.s*.6)}
  P_goblin(){const n=1+(this.r()<this.d*.8);for(let i=0;i<n;i++){const l=this.s*2.6;this.add('gob',this.x+this.s*(.75+.1*i),this.y,{w:42,h:44,vx:0,on:1,dir:this.r()<.4?-1:1,v:this.r()*3|0});this.gems(this.x+this.s*1.2,this.y-90,this.x+this.s*1.8,this.y-90,4,20);this.track(l)}}
  P_tnt(){const n=1+(this.r()<this.d*1.2);for(let i=0;i<n;i++){this.add('tnt',this.x,this.y,{w:28,h:32});this.track(this.s*(.95-.12*this.d))}}
  P_stal(){const n=1+(this.r()<.3+this.d*.5);for(let i=0;i<n;i++){this.track(this.s*.15);this.add('stal',this.x,this.y,{w:26,h:30,fy:-290,vy:0});this.track(this.s*(.95-.1*this.d))}}
  P_boulder(){this.track(this.s*.7);this.add('boulder',this.x,this.y,{w:38,h:36,t:-1});this.track(this.s*1.2)}
  P_bridge(){const l=this.s*(1.7+this.r()*.6),p=this.track(l,0,34,'bridge');for(let i=0;i<8;i++){const x=p.x0+l*(i+.5)/8;this.add('gem',x,py(p,x)-(i%4>1?70:26))}if(this.d>.15){this.gap(.34);this.track(this.s*.9,0,22,'bridge')}this.track(this.s*.4)}
  P_spring(){this.add('spring',this.x+20,this.y,{w:46});this.track(44);const w=this.s*1.16,y=this.y;for(let i=0;i<9;i++){const t=.1+i*.13,h=900*t-.5*G_LAUNCH*t*t;this.add('gem',this.x-20+this.s*t,y-h-24)}if(this.r()<.45)this.add('brick',this.x-20+this.s*.7,y-395+60);this.x+=w;this.y+=30;this.track(this.s*1.25);if(this.r()<this.d*1.1-.2){this.r()<.5?this.beam():this.gap(.4);this.track(this.s*.7)}}
  P_fork(){const s=this.s;this.add('sign',this.x+10,this.y,{});this.track(s*.55);const br={k:'rail',branch:1,armed:0,w:this.world,amp:0};const lv=this.add('lever',this.x,this.y-112,{w:36,h:52,br});this.track(s*.55);
    const x=this.x,y=this.y;let bx=x+s*.9;br.x0=x;br.x1=bx;br.y0=y;br.y1=y-165;this.pieces.push(br);const up=(l)=>{this.pieces.push({x0:bx,x1:bx+l,y0:y-165,y1:y-165,amp:0,k:'rail',w:this.world,high:1});this.gems(bx+20,y-189,bx+l-20,y-189,4);bx+=l};
    up(s*.7);this.gems(bx,y-225,bx+s*.36,y-225,4,36);bx+=s*.36;up(s*.8);this.gems(bx,y-225,bx+s*.36,y-225,4,36);bx+=s*.36;this.add('brick',bx+s*.3,y-200);up(s*.6);
    this.track(s*1.3);this.rock();this.track(s*.95);this.beam();this.track(bx-this.x+s*.9)}
  P_power(){const k=['magnet','helmet','rocket'][this.r()*3|0];this.add('pow',this.x+this.s*.5,this.y-84,{w:30,h:30,p:k});this.track(this.s*.9)}
  P_brick(){if(this.r()<.5){this.gap(.5);const g=this.things.filter(t=>t.k=='gem').pop();this.add('brick',this.x-this.s*.25,this.y-128)}else{this.track(this.s*.5);this.add('brick',this.x,this.y-118);this.add('rock',this.x+6,this.y,{w:30,h:25,v:0})}this.track(this.s*.8)}
  P_loop(){this.track(this.s*.5);this.add('boost',this.x-this.s*.3,this.y,{w:60});const R=105;this.add('loop',this.x,this.y,{R});for(let i=1;i<12;i++){const a=i/12*Math.PI*2;this.add('gem',this.x+Math.sin(a)*(R-26),this.y-R+Math.cos(a)*(R-26),{lp:1})}this.track(this.s*1.1);if(this.d>.3){this.rock();this.track(this.s*.8)}}
  P_foot(){this.track(this.s*.5);this.add('wreck',this.x-20,this.y,{w:30});this.foot=1;this.track(this.s*1.1);
    const n=2+(this.r()<.2+this.d)+(this.d>.3)+(this.d>.6);let last=-1;for(let i=0;i<n;i++){let q;do q=this.r()*4|0;while(q==last);last=q;
      if(q==0){this.rock();this.track(this.s*.9)}else if(q==1){this.gap(.36+this.d*.08,(this.r()-.5)*40);this.track(this.s*.75)}else if(q==2){this.beam();this.track(this.s*.85)}else{this.gap(.3,-34);this.track(this.s*.5);this.gap(.3,34);this.track(this.s*.7)}}
    this.rail(4,this.s*.5);this.track(this.s*.5);this.foot=0;this.add('newcart',this.x+30,this.y,{w:30});this.track(this.s*1.3)}
  P_lake(){this.track(this.s*.3,50);this.water=1;this.track(this.s*1);const n=2+(this.r()<.4)+(this.d>.4)+(this.d>.7);for(let i=0;i<n;i++){const q=this.r()*3|0;
      if(q==0){this.add('rock',this.x,this.y,{w:32,h:26,v:1,mine:1});this.track(this.s*.95)}else if(q==1){this.add('bat',this.x,this.y-94,{w:34,h:26,ph:0});this.rail(4,this.s*.5);this.track(this.s*.8)}else{this.beam();this.track(this.s*.9)}}
    this.water=0;this.track(this.s*.6,-50);this.track(this.s*.3)}
  next(){const w=this.world%6;this.goal+=(this.x-this.gx)/2000*BUSY(this.x);this.gx=this.x;this.goal=Math.max(this.acts-4,Math.min(this.acts+4,this.goal));
    if(this.x>(this.world+1)*WORLD_M*M-this.s*1.2){this.world++;this.set=0;this.bag=[];this.track(this.s*.7);this.add('door',this.x,this.y,{world:this.world});this.track(this.s*.9);if(this.world%6==5){this.P_spring()}return}
    const m=this.x/M-this.world*WORLD_M;
    const SETS=[['P_foot','P_spring'],['P_fork','P_spring'],['P_spring','P_foot'],['P_lake','P_lake'],['P_fork','P_foot'],['P_loop','P_foot']][w];
    if(this.set<2&&m>[190,410][this.set]){this[SETS[this.set++]]();this.rest(.7);return}
    const over=this.acts-this.goal;
    if(over>1.2){this.r()<.5?this.P_calm():this.rail(4,this.s*.9);this.track(this.s);return}
    if(over<-1.6&&this.d>.1){const q=this.r()*3|0;q==0?this.rock():q==1?this.beam():this.gap(.3+.16*this.d);this.track(this.s*(1.1-.4*this.d));return}
    if(!this.bag.length){const A={mine:['rocks','gap','hills','beams','goblin','bigGap','bridge','duckJump','boulder','power','brick','drop'],
      crystal:['gap','islands','stal','hills','bats','jumpDuck','spring','power','brick','rocks','goblin','drop'],
      lava:['gap','bigGap','islands','tnt','duckJump','drop','goblin','stal','power','brick','bridge','hills'],
      lake:['gap','bats','hills','batGap','bigGap','lake','stal','jumpDuck','power','brick','goblin'],
      hall:['beams','stal','bridge','goblin','fork','duckJump','jumpDuck','islands','power','brick','boulder','tnt'],
      peak:['drop','hills','islands','bigGap','bats','loop','spring','boulder','power','brick','goblin','batGap']}[WORLDS[w].id].slice();
      for(let i=A.length-1;i>=0;i--)if((FROM[A[i]]||0)>this.d)A.splice(i,1);for(let i=A.length-1;i>0;i--){const j=this.r()*(i+1)|0;[A[i],A[j]]=[A[j],A[i]]}if(A[0]==this.last)A.push(A.shift());this.bag=A}
    const k=this.bag.shift();this.last=k;this['P_'+k]();this.rest()}
  ensure(x){while(this.x<x)this.next()}
  prune(x){while(this.pieces.length&&this.pieces[0].x1<x)this.pieces.shift();if(this.things.length>40&&this.things[30].x<x)this.things=this.things.filter(t=>t.x>x)}
}

class Sim{
  constructor(seed,{world=0,record=1}={}){this.seed=seed;this.c=new Course(seed,world);this.c.ensure(world*WORLD_M*M+3200);this.ev=[];this.rec=record?[]:null;this.inp={jump:0,duck:0};
    const x=world*WORLD_M*M;this.p={x,y:0,vx:230,vy:0,on:this.c.pieces[0],air:0,coy:0,buf:9,held:0,launch:0,duck:0,foot:0,inv:0,lead:76,low:0,boost:0,mag:0,shield:0,carry:null,loop:null,bat:2,batG:0,gems:0,bricks:0,bonk:0,t:0,n:0,dead:0,jumpAge:9,calm:9,combo:0,world,hits:0,safeY:0};
    this.startM=x/M}
  get m(){return Math.max(0,Math.floor(this.p.x/M))}
  emit(k,o){if(!this.dry)this.ev.push({k,x:this.p.x,y:this.p.y,...o})}
  press(){this.p.buf=0;this.p.held=1}
  release(){this.p.held=0}
  duckOn(swipe){const p=this.p;p.duck=Math.max(p.duck,.55);this.inp.duck=1;if(!p.on&&!p.carry&&!p.loop&&!p.launch){p.vy=Math.max(p.vy,620);p.held=0}if(swipe&&p.jumpAge<.25)p.grace=.2;this.emit('duck')}
  duckOff(){this.inp.duck=0}
  find(x){const a=this.c.pieces;let r=null;for(let i=0;i<a.length;i++){const q=a[i];if(q.x0>x)continue;if(x<=q.x1&&!q.branch&&!q.high)r=q}return r}
  hurt(why,t){const p=this.p;if(p.inv>0||p.carry||p.loop)return;if(p.shield){p.shield=0;p.inv=1;this.emit('shield',{t});return}
    p.hits++;p.inv=1.3;p.calm=0;p.lead-=25+hard(p.x)*15;p.vx*=.62;p.combo=0;this.emit('hit',{why});if(p.lead<=0){p.lead=0;this.die('troll')}}
  die(why){const p=this.p;if(p.dead)return;p.dead=why;this.emit('dead',{why});this.sample()}
  sample(){if(this.rec&&this.rec.length<10000)this.rec.push(Math.round(this.p.x),Math.round(this.p.y))}
  safe(x){const q=this.find(x);if(!q||q.x1-x<60||x-q.x0<20)return 0;for(const t of this.c.things)if(t.x>x-40&&t.x<x+230&&/rock|beam|tnt|gob|stal|boulder|bat|wreck/.test(t.k)&&!t.hit)return 0;return q.x1-x>150||!!this.find(q.x1+3)}
  step(){const p=this.p;if(p.dead)return;const dt=DT,px=p.x,pyy=p.y;
    if(!this.dry){if(p.n%12==0)this.sample();if(p.n%60==0){this.c.ensure(p.x+3200);this.c.prune(p.x-1100)}}
    p.n++;p.t+=dt;p.buf+=dt;p.jumpAge+=dt;p.inv=Math.max(0,p.inv-dt);p.boost=Math.max(0,p.boost-dt);p.mag=Math.max(0,p.mag-dt);p.grace=Math.max(0,(p.grace||0)-dt);p.duck=this.inp.duck?Math.max(p.duck-dt,.08):Math.max(0,p.duck-dt);
    const d=hard(p.x);p.calm+=dt;p.low=this.inp.duck?p.low+dt:0;p.lead=Math.min(100,p.lead+((p.low>1.3?-Math.min(6,p.lead):p.calm>5?4-2*d:0)+(p.boost?7:0))*dt);
    let tgt=baseSpeed(Math.max(0,p.x))*(p.foot?.84:1);if(p.on&&!p.foot)tgt*=1+Math.max(-.16,Math.min(.3,slope(p.on,p.x)*.3));if(p.boost)tgt*=1.22;
    p.vx+=(tgt-p.vx)*(p.on?2.4:.6)*dt;
    const w=Math.floor(Math.max(0,p.x)/M/WORLD_M);
    if(p.loop){const L=p.loop;L.a+=p.vx*1.25/L.t.R*dt;if(L.a>=Math.PI*2){p.loop=null;p.x=L.t.x+1;p.y=L.t.y;p.on=this.find(p.x)}else{p.x=L.t.x+Math.sin(L.a)*(L.t.R-2);p.y=L.t.y-L.t.R+Math.cos(L.a)*(L.t.R-2)}
      this.touch();return}
    p.x+=p.vx*dt;
    if(p.carry){const c=p.carry;c.t+=dt;const q=this.find(p.x+50)||this.find(p.x+160);if(q)c.ty=py(q,p.x+50);p.y+=((c.ty-c.h)-p.y)*Math.min(1,4*dt);p.vy=0;p.on=null;if(c.t>c.dur&&this.safe(p.x)){p.carry=null;p.inv=Math.max(p.inv,1);p.held=0;this.emit('drop',{w:c.k})}
      this.touch();return}
    // on the rails
    if(p.on){let q=p.on;if(p.x>q.x1){const n=this.c.pieces.find(a=>!a.branch&&Math.abs(a.x0-q.x1)<2&&Math.abs(a.y0-q.y1)<6&&a.x1>=p.x);if(n)q=p.on=n;else{p.vy=slope(q,q.x1-1)*p.vx;p.on=null;p.coy=.09;p.launch=0}}
      if(p.on&&!q.branch&&!q.high){const b=this.c.pieces.find(a=>a.branch&&a.armed&&px<=a.x0&&p.x>a.x0);if(b){q=p.on=b;this.emit('switch')}}
      if(p.on){p.y=py(q,p.x);p.safeY=p.y;if(q.k=='bridge'&&!this.dry)q.fell=p.x}}
    p.coy=Math.max(0,p.coy-dt);
    if(p.buf<.13&&(p.on||p.coy>0)&&p.jumpAge>.15){const s=p.on?slope(p.on,p.x)*p.vx:0;p.vy=-J+Math.min(0,s)*.3;p.on=null;p.coy=0;p.buf=9;p.jumpAge=0;p.launch=0;if(!this.inp.duck)p.duck=0;this.emit('jump')}
    if(!p.on){const g=p.launch?G_LAUNCH:p.vy<0?(p.held?G_HOLD:G_CUT):G_FALL;p.vy=Math.min(950,p.vy+g*dt);p.y+=p.vy*dt;
      if(p.vy>=0){let best=null,by=1e9;for(const q of this.c.pieces){if(q.x0>p.x+12)continue;if(q.x1<p.x||p.x<q.x0-12)continue;const Y=py(q,p.x),Y0=py(q,px),lip=p.x<q.x0+p.vx*.06?20:3;if(pyy<=Y0+lip&&p.y>=Y-(p.x<q.x0?0:.5)&&Y<by&&!(p.x<q.x0)){best=q;by=Y}}
        if(best){const v=p.vy;p.on=best;p.y=by;p.vy=0;p.launch=0;p.combo=0;this.emit('land',{v,kind:best.k})}}
      if(!p.on){let low=-1e9;for(const q of this.c.pieces)if(q.x1>p.x-300&&q.x0<p.x+600)low=Math.max(low,q.y0,q.y1);if(p.y>low+170){
        if(p.bat>0){p.bat--;p.calm=0;p.carry={k:'bat',t:0,dur:1,h:95,ty:p.safeY};p.lead=Math.max(6,p.lead-24);p.combo=0;p.duck=0;this.emit('bat')}else this.die('fall')}}}
    this.touch();
    if(w>p.world){p.world=w;this.emit('world',{w})}}
  touch(){const p=this.p,hw=p.foot?10:19,top=p.y-(p.duck>0?29:50),T=this.c.things;
    for(let i=0;i<T.length;i++){const t=T[i],dx=t.x-p.x;if(dx<-420||dx>1300)continue;
      const near=p.vx?dx/p.vx:9;
      switch(t.k){
      case'gem':case'brick':{if(t.got)break;if(p.mag&&t.k=='gem'&&Math.abs(dx)<170){t.x+=(p.x-t.x)*.07;t.y+=(p.y-25-t.y)*.07}const r=t.k=='gem'?15:20;if(Math.abs(t.x-p.x)<hw+r&&t.y>top-r&&t.y<p.y+r){t.got=1;if(t.k=='gem'){p.gems++;p.combo++;if(p.bat<2&&++p.batG>=25+20*hard(p.x)){p.batG=0;p.bat++;this.emit('batback')}this.emit('gem',{t})}else{p.bricks++;p.lead=Math.min(100,p.lead+8);this.emit('brick',{t})}}break}
      case'pow':if(!t.got&&Math.abs(dx)<hw+17&&p.y>t.y-17&&top<t.y+17){t.got=1;if(t.p=='magnet')p.mag=9;else if(t.p=='helmet')p.shield=1;else if(!p.carry)p.carry={k:'rocket',t:0,dur:3,h:78,ty:p.safeY},p.lead=Math.min(100,p.lead+20);this.emit('pow',{p:t.p,t})}break;
      case'boost':if(!t.hit&&p.on&&Math.abs(dx)<32){t.hit=1;p.boost=1.1;this.emit('boost')}break;
      case'spring':if(!t.hit&&p.on&&p.x>=t.x){t.hit=1;p.on=null;p.vy=-900;p.launch=1;p.jumpAge=0;p.duck=0;this.emit('spring')}break;
      case'loop':if(!t.hit&&p.x>=t.x&&p.on&&!p.carry){t.hit=1;p.loop={t,a:0};this.emit('loop')}break;
      case'lever':if(!t.hit&&Math.abs(dx)<hw+20&&top<t.y+t.h/2&&p.y>t.y-t.h/2){t.hit=1;t.br.armed=this.dry?t.br.armed:1;this.emit('lever',{t})}break;
      case'wreck':if(!t.hit&&p.x>=t.x-10){t.hit=1;p.foot=1;if(!p.carry){p.on=null;p.vy=-430;p.held=1;p.launch=0;p.jumpAge=0;p.inv=Math.max(p.inv,.5)}this.emit('wreck',{t})}break;
      case'newcart':if(!t.hit&&p.x>=t.x-8){t.hit=1;p.foot=0;this.emit('newcart',{t})}break;
      case'stal':if(t.fy<0&&near<1.0){t.shake=(t.shake||0)+DT;if(near<.78){t.vy+=1700*DT;t.fy=Math.min(0,t.fy+t.vy*DT);if(t.fy==0)this.emit('thud',{t})}}this.box(t,hw,top,t.y+t.fy,1);break;
      case'boulder':if(t.t<0&&near<1.5){t.t=0;this.emit('throw',{t})}if(t.t>=0){t.t+=DT;if(t.t>=.8&&!t.down){t.down=1;this.emit('thud',{t})}if(t.down)this.box(t,hw,top,t.y,1)}break;
      case'fire':if(near<.95&&t.ft===undefined)t.ft=0;if(t.ft!==undefined&&t.ft<1)t.ft+=DT/.62;break;
      case'gob':if(!t.hit&&near<1.7){const q=t.q||(t.q=this.find(t.x));t.vx+=(t.dir*(t.dir>0?.42:.16)*p.vx-t.vx)*.05;if(t.on){t.x+=t.vx*DT;const z=this.find(t.x);if(!z||z.k=='ground')t.vx=0,t.x-=t.dir;else t.y=py(z,t.x)}}
        if(!t.hit&&Math.abs(t.x-p.x)<hw+18&&p.y>t.y-46&&top<t.y){if(!p.on&&p.vy>40&&p.y<t.y-12){t.hit=1;p.vy=-440;p.held=1;p.jumpAge=.2;p.launch=0;p.bonk++;p.lead=Math.min(100,p.lead+7);this.emit('bonk',{t})}else if(p.inv<=0){t.hit=1;this.hurt('goblin',t)}}break;
      case'rock':this.box(t,hw,top,t.y);break;
      case'tnt':{const h=t.hit;this.box(t,hw,top,t.y);if(t.hit&&!h)this.emit('boom',{t});break}
      case'bat':if(!t.hit&&Math.abs(dx)<hw+13&&top<t.y+11&&p.y>t.y-12&&p.inv<=0&&!p.launch){t.hit=1;this.hurt('bat',t)}break;
      case'beam':if(!t.hit&&Math.abs(dx)<hw+10&&p.duck<=0&&!(p.grace>0)&&p.inv<=0&&top<t.y-37&&!p.launch){t.hit=1;this.hurt('beam',t)}break;
      }}}
  box(t,hw,top,y){const p=this.p;if(t.hit||p.inv>0)return;if(Math.abs(t.x-p.x)<hw+t.w/2-6&&p.y>y-t.h+5&&top<y-2){t.hit=1;this.hurt(t.k,t)}}
  // ---- autopilot: used for the title screen, the pace cart and for testing that every track can be beaten
  fork(){const s=Object.create(Sim.prototype);s.dry=1;s.rec=null;s.ev=[];s.inp={...this.inp};const p=this.p;s.p={...p,carry:p.carry&&{...p.carry},loop:p.loop&&{...p.loop}};s.c={pieces:this._np||this.c.pieces,things:(this._nt||this.c.things).filter(t=>t.x>p.x-60&&t.x<p.x+900&&t.k!='gem'&&t.k!='brick'&&t.k!='pow').map(t=>({...t}))};return s}
  plan(){const p=this.p;if(p.carry||p.loop)return'none';this._np=this.c.pieces.filter(q=>q.x1>p.x-320&&q.x0<p.x+1100);
    const run=(a)=>{const s=this.fork(),h0=p.hits,b0=p.bat;if(a=='tap'||a=='hold'||a=='mid')s.press();if(a=='duck'){s.duckOn()}
      let t=0;for(;t<132;t++){if(a=='tap'&&t==8)s.release();if(a=='mid'&&t==24)s.release();if(a=='duck'&&t==30)s.duckOff();s.step();if(s.p.dead||s.p.hits>h0||s.p.bat<b0)break}return t};
    const n=run('none');if(n>=132||n>46&&p.on)return'none';let best='none',bt=n;for(const a of p.on||p.coy>0?['tap','duck','mid','hold']:['duck'])  {const t=run(a);if(t>bt+4){bt=t;best=a}}return best}
  auto(){const p=this.p;this._k=(this._k||0);if(this._rel&&p.n>=this._rel){this.release();this.duckOff();this._rel=0}
    if(p.n%5==0&&!this._rel){const a=this.plan();if(a=='duck'){this.duckOn();this._rel=p.n+30}else if(a!='none'){this.press();this._rel=p.n+(a=='tap'?8:a=='mid'?24:70)}}}
}
if(typeof module!='undefined')module.exports={Sim,Course,WORLDS,py,M};
