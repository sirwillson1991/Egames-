// Everything you see on the track: carts, goblins, traps, treasure and Mogg the troll. All drawn in code.
const CARTS=[
 {id:'brick',name:'Brick Cart',need:0,c:'#e3424a',t:'#ffcf3f'},
 {id:'moss',name:'Moss Cart',need:0,c:'#3fae5c',t:'#8a5a38'},
 {id:'gem',name:'Crystal Cart',need:6,c:'#49c6ee',t:'#b48cff'},
 {id:'kick',name:'Goal Kicker',need:15,c:'#f4f4fa',t:'#2f9a5c'},
 {id:'ember',name:'Dragon Cart',need:30,c:'#7a2fb8',t:'#ff8a24'},
 {id:'gold',name:'King’s Cart',need:60,c:'#ffc62e',t:'#e3424a'}];
function cartBody(k,c){const g=k.g;
  k.p('M8 34h84l-9 42h-66z',c.c,8);
  if(c.id=='brick'){for(const x of[18,35,52,69])k.p(`M${x} 27h12v8h-12z`,c.c,2);k.s('M14 55h72M32 36v19M58 36v19M44 56v19M68 56v19',2.2,shade(c.c,-.3))}
  if(c.id=='moss'){k.s('M28 38l3 36M50 38v36M72 38l-3 36',2.4,shade(c.c,-.3));k.f('M12 36q8 14 14 2q8 18 16 2q10 12 18 0q8 16 14 0q8 10 14 -2z','#8be06a')}
  if(c.id=='gem'){k.p('M30 70l-6 -14l8 -14l9 14l-5 14z','#b48cff',3);k.p('M58 72l-8 -18l10 -14l10 16l-5 16z','#dff8ff',3)}
  if(c.id=='kick'){k.f('M50 42l10 8l-4 12h-12l-4 -12z',INK);k.f('M12 40l12 2l-4 12l-6 2zM88 40l-12 2l4 12l6 2z',INK);k.s('M40 50l-18 2M60 50l18 2M44 62l-6 12M56 62l6 12',2.2)}
  if(c.id=='ember'){for(const[x,y]of[[24,46],[38,46],[52,46],[66,46],[80,46],[31,58],[45,58],[59,58],[73,58]])k.s(`M${x-7} ${y}q7 10 14 0`,2.2,shade(c.c,.35));k.p('M88 40q14 -6 12 -20q-10 2 -16 14z',c.t,3)}
  if(c.id=='gold'){k.e(50,56,9,9,c.t,0,3);k.e(26,55,5,5,'#49c6ee',0,2);k.e(74,55,5,5,'#49c6ee',0,2);for(const x of[10,32,54,76])k.p(`M${x} 34l7 -12l7 12z`,c.c,2)}
  k.p('M4 30h92v10h-92z',c.t,3);k.p('M16 74h68v7h-68z','#5d5670',2)}
const cartSp=(id,px)=>sprite('C'+id,k=>cartBody(k,CARTS.find(c=>c.id==id)||CARTS[0]),px);
const ppl=(w,px,dir='right',f=0)=>sprite('P'+w+dir+f,k=>{k.g.translate(6,9);k.g.scale(.88,.9);person(k,WHO[w],dir,f)},px);
const wheel=px=>sprite('wheel',k=>{k.e(50,50,42,42,'#6e6a86',0,10);k.e(50,50,14,14,'#c9c6da',0,4);for(let i=0;i<5;i++){const a=i*1.257;k.s(`M${50+Math.cos(a)*16} ${50+Math.sin(a)*16}L${50+Math.cos(a)*32} ${50+Math.sin(a)*32}`,7)}},px);
const GSK=['#7cc24a','#9ccc3a','#56b07a'];
function goblin(k,v){const c=GSK[v];
  k.p('M30 66h40l6 30h-52z',['#a5572e','#5b4a9a','#b8862f'][v],4);
  k.p('M30 44L-2 30q4 24 30 28z',c,4);k.p('M70 44l32 -14q-4 24 -30 28z',c,4);k.f('M24 47l-17 -9q6 11 18 13zM76 47l17 -9q-6 11 -18 13z','#e58a8a');
  k.e(50,46,27,23,c);
  if(v==0)k.p('M24 36q2 -26 26 -26q24 0 26 26q-26 -9 -52 0z','#8f8aa0',5);else if(v==1)k.p('M26 32q20 -10 48 0l-12 -28l-8 12l-8 -14l-6 14z','#e3424a',4);else{k.p('M22 36q28 -14 56 0l-4 -12q-4 -14 -24 -14q-20 0 -24 14z','#ffcf3f',4);k.e(50,20,7,7,'#fff8c8',0,1)}
  k.o(39,45,7.5,8.5,INK);k.o(61,45,7.5,8.5,INK);k.o(39,45,5.6,6.6,'#fff6a0');k.o(61,45,5.6,6.6,'#fff6a0');k.o(37,46,2.4,3.6,INK);k.o(59,46,2.4,3.6,INK);
  k.s('M29 35l15 5M71 35l-15 5',3.6);k.p('M46 50q-10 8 -2 10q8 1 9 -5z',shade(c,-.08),1);
  k.p('M34 60q16 8 32 -1q-4 10 -16 10q-12 0 -16 -9z','#5a1f2e',0);k.f('M39 62l3 5l3 -4zM55 63l3 4l3 -5z','#fff')}
const SP={
 rock0(k){k.p('M4 96q-2 -26 14 -34q4 -26 28 -32q26 -2 30 22q20 6 20 44z','#8f86a4',9);k.s('M34 44l8 14l-6 12M66 60l10 8',3);k.f('M24 62q6 -12 16 -16q-2 12 -16 16z','#c3bcd4')},
 rock1(k){k.p('M4 96l8 -36l20 -2l12 -30l26 10l4 22l20 8l4 28z','#a08a78',9);k.s('M44 40l6 26l-10 14M74 62l-8 16',3);k.f('M34 54l10 -18l10 4z','#d8c6b0')},
 rock2(k){k.p('M2 96l4 -24l40 -14l46 12l6 26z','#8a5a38',7);k.p('M10 74l60 -40l14 10l-56 44z','#b57a48',6);k.p('M20 50l14 -8l46 40l-12 10z','#c98a54',5);k.e(74,42,6,5,'#e9c08a',-.5,1)},
 crystalrock(k){k.p('M4 96l10 -40l12 16l12 -52l16 30l14 -34l14 50l10 -12l4 42z','#7a6cf0',9);k.f('M38 30l8 26l-10 30zM68 24l8 40l-12 26z','#cfc6ff')},
 lavarock(k){k.p('M4 96q-2 -28 14 -34q6 -26 30 -30q26 0 28 22q20 8 20 42z','#4a3548',9);k.s('M30 44l12 16l-8 14l10 16M66 48l-6 18l14 12',5,'#ff8a24');k.s('M30 44l12 16l-8 14l10 16M66 48l-6 18l14 12',2,'#ffe45c')},
 snowrock(k){k.p('M4 96q-2 -26 14 -34q4 -26 28 -32q26 -2 30 22q20 6 20 44z','#7d8fc2',9);k.p('M10 64q6 -6 10 -4q4 -28 28 -30q24 0 28 22q10 2 14 14q-12 8 -20 0q-10 10 -20 0q-12 12 -22 0q-8 8 -18 -2z','#fff',4)},
 mine(k){for(let i=0;i<8;i++){const a=i*.785+.2;k.p(`M${50+Math.cos(a-.25)*30} ${50+Math.sin(a-.25)*30}L${50+Math.cos(a)*50} ${50+Math.sin(a)*50}L${50+Math.cos(a+.25)*30} ${50+Math.sin(a+.25)*30}z`,'#c9c6da',1)}k.e(50,50,34,34,'#4b5f86',0,10);k.e(50,50,11,11,'#ff5a4a',0,3);k.o(36,34,8,5,'#ffffff90')},
 boulder(k){k.e(50,50,46,46,'#9a8f86',0,13);k.s('M30 26l14 16l-8 14M66 58l10 14M58 20l8 8',3.4);k.o(34,68,7,5,'#7d736c');k.o(70,40,6,4,'#7d736c')},
 stal(k){k.p('M6 2h88q-10 20 -16 24q-6 40 -28 72q-20 -34 -26 -70q-12 -6 -18 -26z','#8478a8',9);k.s('M40 20q0 24 8 46M64 16q-2 14 -6 22',3)},
 stalcrystal(k){k.p('M8 2h84l-14 34l-28 62l-26 -60z','#58c8f0',9);k.f('M36 8h14l-2 66z','#d9f8ff')},
 tnt(k){k.p('M10 30h80v66h-80z','#d8402f',8);k.s('M10 44h80M10 82h80',5,'#8a2018');k.p('M16 50h68v26h-68z','#fff0c8',0);k.s('M24 57h12M30 57v14M44 71v-14l10 14v-14M62 57h12M68 57v14',4.5);k.s('M50 30q0 -14 14 -16',5,'#c98a54');k.e(67,12,6,6,'#ffe45c',0,0)},
 gem0(k){k.p('M50 6l32 26l-32 62l-32 -62z','#38d68a',9);k.f('M50 14l-22 18h22zM34 38h14v36z','#c8ffe0')},
 gem1(k){k.p('M50 6l32 26l-32 62l-32 -62z','#4aa8ff',9);k.f('M50 14l-22 18h22zM34 38h14v36z','#d4ecff')},
 gem2(k){k.p('M50 6l32 26l-32 62l-32 -62z','#ff5a7a',9);k.f('M50 14l-22 18h22zM34 38h14v36z','#ffd4dc')},
 brick(k){for(const x of[18,56])k.p(`M${x} 18h26v16h-26z`,'#ffc62e',4);k.p('M6 32h88v46h-88z','#ffc62e',10);k.f('M14 38h40v7h-40z','#fff2a8');k.s('M14 68h72',3,'#d08a10')},
 magnet(k){k.p('M12 16h24v34q0 16 14 16q14 0 14 -16v-34h24v36q0 38 -38 38q-38 0 -38 -38z','#e3424a',7);k.p('M12 14h24v16h-24zM64 14h24v16h-24z','#eef0f5',3)},
 helmet(k){k.p('M10 66q0 -50 40 -50q40 0 40 50z','#ffcf3f',9);k.p('M2 64h96q4 14 -8 14h-80q-12 0 -8 -14z','#ffb01f',4);k.e(50,42,13,13,'#eef0f5',0,3);k.e(50,42,8,8,'#fff8a0',0,1)},
 rocket(k){k.p('M4 50l22 -10v22zM14 34l16 4l-6 10zM14 68l16 -4l-6 -10z','#ff8a24',2);k.p('M26 32h40q24 4 30 19q-6 15 -30 19h-40z','#eef0f5',8);k.p('M30 32l-12 -20h22l14 20zM30 70l-12 20h22l14 -20z','#e3424a',4);k.e(66,51,9,9,'#49c6ee',0,3)},
 spring(k){k.s('M20 90L80 78L20 66L80 54L20 42L80 32',8);k.s('M20 90L80 78L20 66L80 54L20 42L80 32',4,'#dfe3f2');k.p('M4 16h92v16h-92z','#ff9a1f',5);k.f('M22 20h10l-4 8h-10zM46 20h10l-4 8h-10zM70 20h10l-4 8h-10z','#fff2a8')},
 lever0(k){k.s('M50 -4v30',5);k.p('M26 62q0 -38 24 -38q24 0 24 38l8 10h-64z','#ffc62e',7);k.e(50,78,8,8,'#e3424a',0,3)},
 lever1(k){k.s('M50 -4v30',5);k.p('M26 62q0 -38 24 -38q24 0 24 38l8 10h-64z','#5be08a',7);k.e(50,78,8,8,'#fff',0,3)},
 sign(k){k.p('M44 46h12v50h-12z','#8a5a38',2);k.p('M14 4h60l20 20l-20 20h-60z','#ffc62e',5);k.s('M26 30q14 0 20 -6q8 -8 20 -8M58 9l10 7l-9 8',5)},
 bat0(k){k.p('M40 50Q20 14 2 26Q10 34 8 50Q20 44 26 56Q34 50 42 62z','#8260d8',4);k.p('M60 50Q80 14 98 26Q90 34 92 50Q80 44 74 56Q66 50 58 62z','#8260d8',4);batHead(k,'#9a7af0')},
 bat1(k){k.p('M40 50Q20 56 4 80Q16 74 24 82Q30 70 44 68z','#8260d8',4);k.p('M60 50Q80 56 96 80Q84 74 76 82Q70 70 56 68z','#8260d8',4);batHead(k,'#9a7af0')},
 soot0(k){k.p('M40 50Q20 14 2 26Q10 34 8 50Q20 44 26 56Q34 50 42 62z','#3b3358',4);k.p('M60 50Q80 14 98 26Q90 34 92 50Q80 44 74 56Q66 50 58 62z','#3b3358',4);batHead(k,'#57507a',1)},
 soot1(k){k.p('M40 50Q20 56 4 80Q16 74 24 82Q30 70 44 68z','#3b3358',4);k.p('M60 50Q80 56 96 80Q84 74 76 82Q70 70 56 68z','#3b3358',4);batHead(k,'#57507a',1)},
 fish0(k){fish(k)},fish1(k){k.g.translate(0,4);fish(k)},
 fire(k){k.flame(50,96,56);k.o(42,60,5,7,INK);k.o(58,60,5,7,INK)},
 buffer(k){k.p('M30 20h12v76h-12zM62 20h12v76h-12z','#8a5a38',3);k.p('M8 26h84v20h-84z','#e3424a',4);k.f('M20 27h14l-9 18h-14zM48 27h14l-9 18h-14zM76 27h14l-9 18h-14z','#fff');k.p('M8 58h84v14h-84z','#b57a48',3)},
 lamp(k){k.s('M50 0v26',4);k.p('M34 26h32v8h-32z','#5d5670',1);k.p('M36 34h28l-4 34h-20z','#ffd94a',2);k.f('M42 38h9l-2 24h-5z','#fffbe0');k.p('M38 68h24v8h-24z','#5d5670',1)}};
function batHead(k,c,good){k.p('M36 40l-2 -20l14 12zM64 40l2 -20l-14 12z',c,2);k.e(50,52,18,17,c);k.o(43,50,5,6,'#fff');k.o(57,50,5,6,'#fff');k.o(43,51,2.6,3.6,INK);k.o(57,51,2.6,3.6,INK);if(good)k.s('M43 60q7 6 14 0',2.4);else{k.s('M35 42l11 4M65 42l-11 4',3);k.f('M44 60l3 7l3 -6zM51 61l3 6l3 -7z','#fff')}}
function fish(k){k.p('M70 50l28 -24q-4 24 0 48z','#2fb8a0',4);k.p('M6 54Q22 18 54 24Q84 32 82 52Q78 78 46 80Q16 80 6 54z','#35cfae',9);k.p('M40 26l10 -18l16 22z','#ff9a5a',3);k.o(28,46,8,8,'#fff8a0');k.o(26,46,3.6,5,INK);k.p('M8 58q16 2 26 12q-14 8 -24 -4z','#5a1f2e',0);k.f('M14 59l4 6l4 -4zM23 62l3 6l4 -3z','#fff');k.s('M24 20Q18 2 8 8',2.6);k.e(7,10,5,5,'#fff6a0',0,0)}
const sp=(id,px)=>sprite('S'+id,SP[id],px);
function put(g,im,x,y,w,h=w,r=0,sx=1){if(r||sx!=1){g.save();g.translate(x,y);g.rotate(r);g.scale(sx,1);g.drawImage(im,-w/2,-h/2,w,h);g.restore()}else g.drawImage(im,x-w/2,y-h/2,w,h)}

// Rider + cart. Origin is the top of the rail.
function rider(g,S,o){ // {who,cart,duck,foot,t,vx,air,rot,hurt,shield,jump}
  g.save();if(o.alpha)g.globalAlpha=o.alpha;g.rotate(o.rot||0);const nate=o.who=='nate',Z=nate?84:76;
  if(o.foot){const f=o.air?1:1+(Math.floor(o.t*11)&1),im=ppl(o.who,Z*S,'right',f);
    if(o.duck){g.translate(4,-15);g.rotate(-1.15);g.drawImage(im,-Z/2,-Z*.55,Z,Z)}else{g.rotate(o.air?.12:.07);g.drawImage(im,-Z/2,-Z*.96-(o.air?0:Math.abs(Math.sin(o.t*17))*3),Z,Z)}
    g.restore();return}
  const bob=o.air?-3:Math.sin(o.t*31)*.8,hy=-Z*.96-10+bob+(o.duck?20:0),im=ppl(o.who,Z*S,'right',o.air?1:0);
  g.save();g.beginPath();g.rect(-60,-140,120,112);g.clip();if(o.duck){g.translate(0,-20);g.scale(1.04,.82);g.translate(0,20)}g.drawImage(im,-Z/2-1,hy,Z,Z);
  if(o.shield){g.drawImage(sp('helmet',30*S),-Z*.29,hy+1,Z*.58,Z*.42)}g.restore();
  g.drawImage(cartSp(o.cart,60*S),-29,-51,58,58);const w=wheel(15*S);put(g,w,-15,-7,15,15,o.t*(o.vx||250)/8);put(g,w,15,-7,15,15,o.t*(o.vx||250)/8+1);
  g.restore()}

// Mogg, the mountain troll. Origin at the rails under his chest, facing right. About 250 units long.
function troll(g,o){ // {t,mouth 0..1,grab 0..1,hold fn}
  const k=Kit(g,3.6),T=o.t,C='#6f9a86',D='#577f78',b=Math.sin(T*9),b2=Math.sin(T*9+1.7);g.save();g.translate(0,Math.abs(b)*-9);
  const leg=(x,ph,c)=>{const a=Math.sin(T*9+ph);k.p(`M${x-30} -84Q${x-38+a*14} -40 ${x-26+a*36} ${-12-Math.max(0,a)*16}l-8 14h56l-6 -16Q${x+38+a*12} -50 ${x+34} -90z`,c,8);for(const i of[0,15,30])k.e(x-20+a*36+i,0-Math.max(0,a)*16,8,6,'#e8dcc0',0,2)};
  leg(-96,2.6,shade(D,-.14));
  const arm=(x,y,a,c,gr)=>{const hx=x+46+a*44+(gr||0)*70,hy=gr?-70*gr-8:-8-Math.max(0,a)*34,ex=(x+hx)/2+8,ey=(y+hy)/2-16;k.l(`M${x} ${y}Q${ex+22} ${ey-26} ${ex+8} ${ey+10}T${hx-6} ${hy-16}`,36,c);k.e(hx,hy-10,27,22,c,0,8);for(const i of[-15,0,15])k.e(hx+12+i*.5,hy-4+i*.55,13,8,c,.3,3);k.p(`M${hx-36} ${hy-34}l26 -8l8 18l-26 10z`,'#8a5a38',3);return[hx,hy]};
  arm(42,-118,-b,shade(D,-.14));
  k.p('M-142 -70Q-150 -170 -50 -188Q40 -196 78 -140Q84 -74 30 -52Q-60 -34 -120 -46Q-140 -52 -142 -70z',C,18);
  k.p('M-140 -96Q-150 -176 -50 -190Q20 -196 62 -158Q40 -150 24 -160Q14 -142 -8 -158Q-26 -138 -46 -158Q-66 -134 -84 -148Q-96 -118 -114 -124Q-122 -98 -140 -96z','#4f9a4a',7);
  for(const[x,y]of[[-98,-160],[-40,-186],[18,-184]]){k.p(`M${x-3} ${y}h8v-12h-8z`,'#fbe6c0',1);k.p(`M${x-13} ${y-10}q14 -22 28 0z`,'#ff7a5a',3)}
  k.s('M-60 -96q18 8 34 0M-84 -74q14 6 24 2',3.4,shade(C,-.3));k.p('M-140 -66Q-60 -36 40 -60l-6 22Q-60 -8 -126 -38z','#8a5a38',5);for(let i=0;i<5;i++)k.p(`M${-112+i*32} ${-40+Math.abs(i-2)*-2}l10 20l10 -20z`,'#c98a54',3);
  leg(-46,5.4,D);
  // head
  g.save();g.translate(84,-132+b2*4);g.rotate(-.08*(o.mouth||0)+b*.02);const m=o.mouth||0;
  k.p('M-34 -20Q-70 -52 -74 -22Q-70 4 -34 6z',C,5);k.f('M-42 -14Q-62 -32 -64 -18Q-60 -4 -42 -2z','#e58a8a');
  g.save();g.translate(0,14);g.rotate(m*.42);k.p('M-30 2Q-26 46 18 48Q62 46 66 8L-10 -6z',shade(C,-.06),7);k.p('M-14 4Q0 30 24 30Q50 28 58 8z','#5a1f2e',0);k.p('M4 22q16 -12 36 2q-16 12 -36 -2z','#e3607a',2);k.p('M42 14l6 -24l12 20z','#fff3d0',3);k.p('M0 14l4 -18l12 16z','#fff3d0',3);g.restore();
  k.p('M-44 4Q-52 -58 10 -62Q66 -60 74 -14Q80 10 66 16Q10 24 -44 4z',C,12);
  k.p('M-38 -34Q-34 -78 8 -74Q20 -90 30 -70Q48 -78 50 -54Q20 -62 8 -50Q-10 -60 -38 -34z','#3d4f5a',5);
  k.o(20,-26,11,12,INK);k.o(54,-25,9,11,INK);k.o(21,-25,8.4,9.4,'#ffe45c');k.o(55,-24,6.8,8.4,'#ffe45c');k.o(25,-24,3.4,5,INK);k.o(58,-23,3,4.6,INK);
  k.l('M4 -44L34 -33M68 -40L48 -33',6,'#3d4f5a');k.p('M30 -18Q56 -26 64 -6Q62 12 44 10Q28 8 30 -18z',shade(C,.14),6);k.o(42,3,3.4,2.6,INK);k.o(55,3,3.4,2.6,INK);k.e(62,-15,4,4,'#a8c86a',0,1);k.f('M6 12l6 9l7 -7zM24 15l6 8l7 -7z','#fff3d0');
  k.s('M-18 -6q8 6 4 14',3,shade(C,-.3));g.restore();
  const h=arm(18,-112,b,C,o.grab);if(o.hold){g.save();g.translate(h[0]+16,h[1]-26);o.hold(g);g.restore()}
  g.restore();return h}
