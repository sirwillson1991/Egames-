// Creatures and bosses.
// kinds: 1 Gloop, 2 Nutguard, 3 Grumblecap, 4 Teacrab, 5 Shiver, 6 angry chicken
const mkFoe=(k,x,y,small)=>({k,x,y,vx:0,vy:0,a:Math.random()*6.28,hit:0,stun:0,tip:0,small,hp:[0,small?1:2,3,2,2,2,1][k],sh:k==2?4:0,d:'down',hid:k==3?1:0,cy:Math.random()*200|0});
const FOEC=['','#b452e0','#d9873a','#e8394a','#f4693c','#a9d8ff','#ffffff'];
function hitFoe(s,f,vx,vy){const h=s.h;if(f.hit)return;
  if(f.k==2&&f.sh&&!f.stun){/* burns at once, or cracks after a few hits */const[fx,fy]=DIR[f.d];if(fx*vx+fy*vy<-.5){if(h.fire){f.sh=0;bits(s,f.x,f.y-8,'#ffae1f',12);say(s,'The shield burned up!')}else if(--f.sh<1)bits(s,f.x,f.y-8,'#4fae55',12);HOOK.sfx('clink');f.push=[vx*2,vy*2,6];return}}
  if(f.k==4&&!f.tip&&!f.open){HOOK.sfx('clink');f.push=[vx*2,vy*2,7];if(!s.nt)say(s,'Clink! Wait until it peeks.');return}
  f.hid=0;f.hp-=power();f.hit=16;HOOK.sfx('hit');bits(s,f.x,f.y-6,FOEC[f.k]);f.push=[vx*2.2,vy*2.2,7]}
function foesStep(s){const h=s.h;s.foes=s.foes.filter(f=>{if(f.hit)f.hit--;if(f.stun)f.stun--;if(f.tip)f.tip--;f.cy++;
    if(f.push){if(f.k==5||f.k==6){f.x+=f.push[0];f.y+=f.push[1]}else walk(s,f,f.push[0],f.push[1],1);if(--f.push[2]<1)f.push=null}
    const dx=h.x-f.x,dy=h.y-f.y,n=Math.hypot(dx,dy)||1;
    if(f.hp<1){if(f.hit>8)return 1;loot(s,f.x,f.y,.6);HOOK.sfx('pop');bits(s,f.x,f.y-5,FOEC[f.k],12);if(f.k==1&&!f.small)for(const o of[-7,7]){const g=mkFoe(1,f.x,f.y,1);g.hit=14;g.push=[Math.sign(o)*1.6,0,7];s.newF=(s.newF||[]).concat(g)}return 0}
    if(!f.stun&&!f.tip&&!f.hit){
      if(f.k==1){if(n<66)f.a=Math.atan2(dy,dx);const v=f.small?.62:.42;if(walk(s,f,Math.cos(f.a)*v,Math.sin(f.a)*v,1))f.a+=1.7}
      if(f.k==2){if(f.cy%34==0)f.d=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');const v=n<90?.48:.2;walk(s,f,dx/n*v,dy/n*v,1)}
      if(f.k==3){if(f.hid){if(n<38){f.hid=0;f.cy=0;HOOK.sfx('boo')}}else{if(f.cy%50<22)walk(s,f,dx/n*1.15,dy/n*1.15,1);if(n>110)f.hid=1}}
      if(f.k==4){const q=f.cy%240;f.open=q>150;if(!f.open){if(f.cy%60==0)f.a=n<80?Math.atan2(dy,dx):Math.random()*6.28;if(walk(s,f,Math.cos(f.a)*.55,Math.sin(f.a)*.35,1))f.a+=2.1}}
      if(f.k==5){const q=f.cy%170;if(q==110){f.vx=dx/n*1.9;f.vy=dy/n*1.9}if(q>110&&q<150){f.x+=f.vx;f.y+=f.vy}else{f.a+=.03;f.x+=Math.cos(f.a)*.6+dx/n*.22;f.y+=Math.sin(f.a*1.3)*.5+dy/n*.22}f.x=Math.max(22,Math.min(170,f.x));f.y=Math.max(30,Math.min(124,f.y))}
      if(f.k==6){f.x+=dx/n*.95;f.y+=dy/n*.95}}
    if(f.k==5&&n<13&&h.fire&&!has('crown')&&!f.stun&&!h.da){h.fire=0;say(s,'It blew out your sword!');HOOK.sfx('melt')}
    if(n<(f.small?8:11)&&!f.stun&&!f.tip&&!(f.k==3&&f.hid)&&!f.hit){if(h.shield&&DIR[h.d][0]*-dx+DIR[h.d][1]*-dy>0){f.push=[-dx/n*2.4,-dy/n*2.4,9];HOOK.sfx('clink')}else hurt(s,f.x,f.y)}
    return 1});if(s.newF){s.foes.push(...s.newF);s.newF=null}
  s.roots=s.roots.filter(r=>{r.l--;if(r.l==26){HOOK.sfx('thud');s.shake=5}if(r.l<26&&r.l>8&&Math.hypot(r.x-h.x,r.y-h.y)<12)hurt(s,r.x,r.y+.1);return r.l>0});
  s.shots=s.shots.filter(a=>{if(a.dead)return 0;const q=s.boss;
    if(a.back&&q){const n=Math.hypot(q.x-a.x,q.y-22-a.y);a.vx=(q.x-a.x)/n*3.2;a.vy=(q.y-22-a.y)/n*3.2;if(n<20){bits(s,a.x,a.y,a.steam?'#ffffff':'#d9873a');q.hurtBy(s,a);return 0}}
    else if(a.orb){const n=Math.hypot(h.x-a.x,h.y-8-a.y)||1;a.vx+=(h.x-a.x)/n*.03;a.vy+=(h.y-8-a.y)/n*.03;const v=Math.hypot(a.vx,a.vy);if(v>1.15){a.vx*=1.15/v;a.vy*=1.15/v}if(--a.l<1)return 0}
    a.x+=a.vx;a.y+=a.vy;const n=Math.hypot(a.x-h.x,a.y-h.y+7);
    if(!a.back&&h.shield&&n<15&&DIR[h.d][0]*a.vx+DIR[h.d][1]*a.vy<0){HOOK.sfx('deflect');if(a.orb)return 0;a.back=1;return 1}
    if(!a.back&&n<9){hurt(s,a.x,a.y+6);return 0}
    return a.x>14&&a.x<178&&a.y>10&&a.y<132})}
const shove=(s,q,rx,ry,oy)=>{const h=s.h,dx=(h.x-q.x)/rx,dy=(h.y-4-(q.y-oy))/ry,n=dx*dx+dy*dy;if(n<1&&n>0){const k=1/Math.sqrt(n)-1,c=v=>Math.max(-3,Math.min(3,v));walk(s,h,c((h.x-q.x)*k),c((h.y-4-q.y+oy)*k))}return n<1.1};
const near=(q,sx,sy,w=30,hh=32)=>Math.abs(q.x-sx)<w&&Math.abs(q.y-22-sy)<hh;
function smack(s,q,sx,sy){const h=s.h;if(h.did.has(q))return 0;h.did.add(q);q.hp-=power();q.hit=14;s.shake=8;q.hits=(q.hits||0)+1;HOOK.sfx('bosshit');bits(s,sx,sy,h.fire?'#ffae1f':'#ffffff',16);if(q.hp<1){q.hp=0;beatBoss(s);return 2}return 1}
function startBoss(s,k){s.boss={gnash:mk_gnash,pinch:mk_pinch,wyrm:mk_wyrm,king:mk_king}[k](s);s.boss.k=k;s.boss.max=s.boss.hp;HOOK.music('boss')}
const BOSSN={gnash:'Old Gnash',pinch:'Admiral Pinch',wyrm:'Kettlewyrm',king:'King Ashmantle'};
// every boss: after it is beaten, wait, then collect the Ember
const after=s=>{if(s.won==90){s.boss.gone=1;collect(s)}};

function mk_gnash(){return{x:96,y:70,hp:16,st:'wait',tm:110,n:0,hit:0,
  step(s){const q=this,h=s.h;if(s.won)return after(s);if(q.hit)q.hit--;shove(s,q,33,17,9);const mad=q.hp<=8;
    if(--q.tm<1){if(q.st=='wait'||q.st=='dizzy'){q.hits=0;q.st=q.n++%3==2?'roots':'spit';q.tm=q.st=='spit'?40:130}else{q.st='wait';q.tm=mad?45:75}}
    if(q.st=='spit'&&q.tm==18){const a=Math.atan2(h.y-8-(q.y-12),h.x-q.x),v=mad?1.5:1.25;HOOK.sfx('spit');for(const k of mad?[-.35,0,.35]:[0,q.n%2?.55:-.55])s.shots.push({x:q.x+Math.cos(a)*22,y:q.y-12+Math.sin(a)*14,vx:Math.cos(a+k)*v,vy:Math.sin(a+k)*v})}
    if(q.st=='roots'&&q.tm%40==0)s.roots.push({x:h.x,y:h.y,l:70,k:'root'})},
  hurtBy(s){this.hit=10;if(this.st!='dizzy'){this.st='dizzy';this.tm=230;this.hits=0;HOOK.tune('dizzy');say(s,'He is dizzy. Hit him!')}}}}
function mk_pinch(){return{x:96,y:60,hp:15,shell:1,st:'wait',tm:110,hit:0,vx:0,vy:0,n:0,a:0,
  step(s){const q=this,h=s.h;if(s.won)return after(s);if(q.hit)q.hit--;const mad=q.hp<=6,touch=shove(s,q,q.shell?27:20,14,8);
    const go=(vx,vy)=>{const x=q.x+vx,y=q.y+vy;let b=0;if(x>40&&x<152)q.x=x;else b=1;if(y>46&&y<122)q.y=y;else b=1;return b};
    if(--q.tm<1){
      if(q.st=='wait'){if(q.n++%3==1){q.st='fire';q.tm=100}else{q.st='aim';q.tm=34;HOOK.sfx('spit')}}
      else if(q.st=='aim'){q.st='charge';q.tm=150;const n=Math.hypot(h.x-q.x,h.y-q.y)||1,v=mad?2.9:2.4;q.vx=(h.x-q.x)/n*v;q.vy=(h.y-q.y)/n*v}
      else{if(!q.shell){q.shell=1;HOOK.sfx('thud');say(s,'He got his ship back on!')}q.st='wait';q.tm=mad?50:80;q.y=Math.min(q.y,80)}}
    if(q.st=='wait')go(Math.sign(h.x-q.x)*.7*(Math.abs(h.x-q.x)>4),Math.sin(s.t/20)*.3);
    if(q.st=='charge'){if(go(q.vx,q.vy)){q.st='stuck';q.tm=q.shell?170:20;s.shake=12;HOOK.sfx('thud');if(q.shell)say(s,'He is stuck! Grab the ship with Lickety!')}if(touch)hurt(s,q.x,q.y)}
    if(q.st=='fire'&&q.tm%(mad?22:30)==0)s.roots.push({x:Math.max(24,Math.min(168,h.x+(Math.random()-.5)*50)),y:Math.max(28,Math.min(122,h.y+(Math.random()-.5)*36)),l:70,k:'ball'});
    if(q.st=='flee'){if(s.t%26==0||q.b)q.a=Math.atan2(q.y-h.y,q.x-h.x)+(Math.random()-.5)*2.4+(q.b?Math.PI:0);q.b=go(Math.cos(q.a)*1.05,Math.sin(q.a)*.8)}},
  lick(s,x,y){const q=this;if(!near(q,x,y,30,36))return 0;if(q.shell&&q.st=='stuck'){q.shell=0;q.st='flee';q.tm=400;q.ship={x:q.x,y:q.y,t:0};HOOK.tune('dizzy');say(s,'No ship! Get him!')}else HOOK.sfx('clink');return 1},
  hurtBy(){}}}
function mk_wyrm(){return{x:96,y:72,hp:14,st:'wait',tm:110,hit:0,n:0,
  step(s){const q=this,h=s.h;if(s.won)return after(s);if(q.hit)q.hit--;shove(s,q,36,18,9);const mad=q.hp<=7;
    if(--q.tm<1){if(q.st=='wait'||q.st=='hiccup'){q.hits=0;q.st=q.n++%3==2?'ice':'steam';q.tm=q.st=='steam'?(mad?100:70):130}else{q.st='wait';q.tm=mad?40:70}}
    if(q.st=='steam'&&q.tm%30==10){const a=Math.atan2(h.y-8-(q.y-30),h.x-q.x-8);HOOK.sfx('steam');s.shots.push({x:q.x+8+Math.cos(a)*12,y:q.y-30+Math.sin(a)*12,vx:Math.cos(a)*1.45,vy:Math.sin(a)*1.45,steam:1})}
    if(q.st=='ice'&&q.tm%(mad?18:26)==0)s.roots.push({x:Math.max(24,Math.min(168,h.x+(Math.random()-.5)*60)),y:Math.max(84,Math.min(124,h.y+(Math.random()-.5)*30)),l:70,k:'ice'})},
  hurtBy(s){if(this.st!='hiccup'){this.st='hiccup';this.tm=240;this.hits=0;HOOK.tune('dizzy');say(s,'Hic! Hit the glowing belly!');this.hit=10}}}}
function mk_king(){return{x:96,y:66,hp:3,st:'dark',tm:100,hit:0,n:0,a:0,
  step(s){const q=this,h=s.h;if(s.won){s.m.forEach(r=>r.forEach((k,x)=>{if(k=='u')r[x]='t'}));return after(s)}if(q.hit)q.hit--;const round=3-q.hp;
    const C=[[1,1],[10,1],[1,7],[10,7]];
    if(q.st=='dark'){q.a+=.014+round*.004;q.x=96+Math.sin(q.a)*44;q.y=66+Math.sin(q.a*2)*10;if(shove(s,q,18,11,6))hurt(s,q.x,q.y);
      if(--q.tm<1){q.n++;q.tm=110-round*22;if(q.n%3==0&&round){const lit=C.filter(([x,y])=>T(s,x,y)=='t');if(lit.length&&lit.length<4){const[x,y]=lit[Math.random()*lit.length|0];q.wisp={x:q.x,y:q.y-20,tx:x,ty:y}}}
        else{const a=Math.atan2(h.y-8-(q.y-24),h.x-q.x);for(const k of round>1?[-.5,.5]:[0])s.shots.push({x:q.x,y:q.y-24,vx:Math.cos(a+k),vy:Math.sin(a+k),orb:1,l:300});HOOK.sfx('orb')}}
      if(q.wisp){const w=q.wisp,dx=w.tx*16+8-w.x,dy=w.ty*16+4-w.y,n=Math.hypot(dx,dy);w.x+=dx/n*.9;w.y+=dy/n*.9;if(n<3){if(T(s,w.tx,w.ty)=='t'){s.m[w.ty][w.tx]='u';HOOK.sfx('melt');say(s,'A shadow put out a torch!')}q.wisp=null}}
      if(C.every(([x,y])=>T(s,x,y)=='t')){q.st='kneel';q.tm=540;q.wisp=null;s.shots=[];HOOK.tune('dizzy');say(s,'He is kneeling. Warm him up with your fire!')}}
    else if(q.st=='kneel'){q.x+=(96-q.x)*.06;q.y+=(70-q.y)*.06;shove(s,q,20,12,7);if(--q.tm<1)q.reset(s)}},
  reset(s){const q=this;q.st='dark';q.tm=90;q.a=0;for(const[x,y]of[[1,1],[10,1],[1,7],[10,7]])s.m[y][x]='u'},
  hurtBy(){}}}
// sword contact, one rule per boss. Kept apart from the numeric "hit" flash timer.
function bossSword(s,sx,sy){const q=s.boss,h=s.h;if(!q||s.won)return;
  if(q.k=='gnash'&&near(q,sx,sy)&&q.st=='dizzy'&&smack(s,q,sx,sy)==1&&q.hits>2){q.st='wait';q.tm=50}
  if(q.k=='wyrm'&&near(q,sx,sy,32,34)&&q.st=='hiccup'&&smack(s,q,sx,sy)==1&&q.hits>2){q.st='wait';q.tm=50}
  if(q.k=='pinch'&&near(q,sx,sy,q.shell?32:25,q.shell?36:26)){if(q.shell){if(!h.did.has(q)){h.did.add(q);HOOK.sfx('clink');if(!s.nt)say(s,'Clink! That ship has to come off.')}}else if(!q.hit&&smack(s,q,sx,sy)==1&&q.hits%5==0)q.tm=1}
  if(q.k=='king'){if(q.wisp&&Math.hypot(q.wisp.x-sx,q.wisp.y-sy)<18){bits(s,q.wisp.x,q.wisp.y,'#8a6ab8',10);q.wisp=null;HOOK.sfx('hit')}
    if(q.st=='kneel'&&near(q,sx,sy,28,38)&&!h.did.has(q)){h.did.add(q);if(!h.fire){if(!s.nt)say(s,'Not like that. He needs fire.');return}q.hp--;q.hit=20;s.shake=8;HOOK.sfx('light');bits(s,q.x,q.y-50,'#ffae1f',24);if(q.hp<1)beatBoss(s);else{say(s,['','The crown flickers! Once more!','It is catching! Again!'][q.hp]||'');q.reset(s)}}}}
