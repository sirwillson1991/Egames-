// Art for the opening battle. The faces, carts, troll and dragons are the same drawings the games use, gathered here so the
// lobby can show them without opening a game. Uses Kit, sprite, WHO, person, ppl and shade from people.js.
const BattleArt=(()=>{
const TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const hx=h=>{const n=parseInt(h.slice(1,7),16);return[n>>16,n>>8&255,n&255]},al=(h,a)=>{const c=hx(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
const SPR={};
function art(id,w,h,q,fn){const K=id+'@'+q.toFixed(1);if(!SPR[K]){const c=document.createElement('canvas');c.width=Math.ceil(w*q);c.height=Math.ceil(h*q);const g=c.getContext('2d');g.scale(q,q);fn(g,c);SPR[K]=c}return SPR[K]}
const wipe=()=>{for(const k in SPR)delete SPR[k]};
// ---------- heads, with battle faces
const lids=(k,o,side)=>{if(side)k.f('M25 34H42V38.500L25 43.500z',o.skin);else{k.f('M31 34H49V44.500L31 39.500z',o.skin);k.f('M69 34H51V44.500L69 39.500z',o.skin)}};
const brow=o=>o.full?'#7a3a1e':'#33201a';
function headOf(k,o,dir,ex){const g=k.g;g.save();if(dir=='right'){g.translate(100,0);g.scale(-1,1)}const side=dir!='down'&&dir!='up',up=dir=='up';
  const C=(L,r,n=1)=>{for(const[x,y]of L)k.o(x,y,r+2.4,r+2.4,INK);for(const[x,y]of L)k.o(x,y,r,r,o.hair);if(n)for(const[x,y]of L)k.s(`M${x-r*.5} ${y+r*.1}q${r*.3} ${-r*.9} ${r} ${-r*.3}`,1.7,shade(o.hair,.3))};
  if(o.curls)C(side?[[70,57],[74,50],[64,61]]:up?[[33,57],[42,61],[50,62],[58,61],[67,57]]:[[33.5,58],[66.5,58]],4,0);
  k.e(50,40,o.curls?25:27,o.curls?23:25,o.hood||o.hair);if(o.curls&&up)for(const[x,y]of[[36,44],[47,41],[58,44],[42,52],[54,53],[66,50]])k.s(`M${x-3} ${y}q2 -6 7 -2`,1.8,shade(o.hair,.3));if(o.curls&&!up&&!side){k.e(26.5,46,4.5,5,o.skin,0,1);k.e(73.5,46,4.5,5,o.skin,0,1)}
  if(!up){k.e(side?43:50,44,side?20:22,19,o.skin,0,3);
    if(side)k.eye(33,45,4.6);else{k.eye(41,45,4.6);k.eye(59,45,4.6)}
    if(o.curls&&side)k.e(60,46,4.5,5.5,o.skin,0,1);
    if(o.ears){if(side)k.e(61,46,4.5,5.5,o.skin,0,1);else{k.e(25,46,4.5,5,o.skin,0,1);k.e(75,46,4.5,5,o.skin,0,1)}}
    if(ex.mad)lids(k,o,side);
    const m=side?33:50;
    if(o.full){k.p(side?'M57 44q3 14 -4 22q-12 10 -25 3q-7 -5 -5 -15q10 -6 18 -1q10 2 16 -9z':'M28.500 50q-2 13 6 19q15 9 31 0q8 -6 6 -19q-4 7 -12 6q-9 -4 -19 0q-8 1 -12 -6z',o.full,5);k.p(`M${m-7} 58q7 3 14 0q-1 6 -7 6q-6 0 -7 -6z`,'#fff',0);for(const x of side?[36,46]:[37,50,63])k.s(`M${x} 65q1 3 0 5`,1.6,shade(o.full,-.25))}
    if(o.glasses){const R=(x)=>{k.o(x,45,8,7.4,'#dff3ff55');k.g.strokeStyle=INK;k.g.lineWidth=2.8;k.g.beginPath();k.g.ellipse(x,45,8.4,7.8,0,0,7);k.g.stroke()};if(side){R(33);k.s('M41 44h18',2.6)}else{R(40.500);R(59.500);k.s('M48.500 44q1.500 -1.500 3 0M32 43l-5 -1M68 43l5 -1',2.4)}}
    if(o.beard)k.p(`M${m-18} 50q18 8 36 0q4 20 -18 34q-20 -12 -18 -34z`,o.beard,4);
    if(o.full);else if(o.stache)k.p(`M${m} 54q-12 -6 -18 4q10 4 18 0q10 4 18 0q-6 -10 -18 -4z`,o.hair,0);
    else if(o.goof){k.s(`M${m-6} 55q6 4 12 0`,2.2);k.p(`M${m-3} 57h6v5h-6z`,'#fff',0)}else if(!o.beard)k.s(`M${m-6} 54q6 6 12 0`,2.2);if(o.freckles){for(const[x,y]of side?[[36,52],[40,54],[41,50.5]]:[[33,53],[37,55.5],[38,51.5],[62,51.5],[63,55.5],[67,53]])k.o(x,y,1.15,1.15,'#c98a62')}
    if(o.curls){if(!o.beanie)0;else C(side?[[29,33],[37,34],[45,33]]:[[33,33],[41,35],[49,33],[58,34]],4.6)}else if(!o.hat&&!o.cone&&!o.cap)k.p(side?'M24 36q4 -16 24 -14q12 2 14 12q-20 -4 -38 2z':'M28 36q4 -16 22 -16q20 0 22 16q-10 -8 -18 -4q-12 -4 -26 4z',o.hair,2);else if(o.goof)k.p('M32 32q18 -8 36 0l-6 6l-6 -4l-6 5l-6 -5l-6 4z',o.hair,0)}
  if(o.curls&&!o.beanie)C(side?[[30,28],[38,31],[47,30],[56,33],[66,38],[72,36],[71,26],[63,18],[53,15],[42,16],[33,21],[46,22],[57,24]]:[[29,33],[37,30],[46,32],[55,30],[64,31],[71,34],[72,25],[65,18],[56,14],[46,13],[36,17],[29,24],[42,22],[54,22]],6.5);
  if(o.beanie){k.p('M25 30q0 -26 25 -26q25 0 25 26z',o.beanie,6);k.s('M38 9q-4 9 -4 16M50 6v19M62 9q4 9 4 16',2,shade(o.beanie,-.22));k.p('M23 25q27 -7 54 0q3 5 0 10q-27 -7 -54 0q-3 -5 0 -10z',shade(o.beanie,.14),2);k.s('M31 25v6M39 23.500v6M50 23v6M61 23.500v6M69 25v6',1.8,shade(o.beanie,-.18))}
  if(o.cap){k.p('M25 33q-1 -27 25 -28q26 1 25 28q-25 -6 -50 0z',o.cap,6);k.s('M50 6v22M37 10q-5 8 -5 18M63 10q5 8 5 18',1.6,shade(o.cap,.22));k.e(50,5,3,2,o.cap,0,0);if(side)k.p('M44 27q-20 -3 -34 7q-1 4 4 4q14 -6 32 -4z',shade(o.cap,.1),2);else if(!up)k.p('M25 30q25 -10 50 0q5 5 1 8q-26 -8 -52 0q-4 -3 1 -8z',shade(o.cap,.1),2);else k.p('M40 28q10 -6 20 0l-1 5q-9 -3 -18 0z',o.skin,0)}
  if(o.hat){k.p('M10 34q40 -14 80 0q2 7 -8 6q-32 -8 -64 0q-10 1 -8 -6z',o.hat,2);k.p('M28 30q2 -26 24 -26q20 2 20 26q-22 -7 -44 0z',o.hat,4)}
  if(o.cone){k.p('M24 30q26 10 52 0l-22 -36q-4 -4 -8 0z',o.cone,5);k.l('M50 -3v-4',3,'#ffcf3f')}

  const m=side?33:50;
  if(ex.mad&&!up){const c=brow(o),w=o.full?4.6:3.9;if(side)k.s('M25.500 43L40 37.500',w,c);else{k.s('M32 38L47.500 43.500',w,c);k.s('M68 38L52.500 43.500',w,c)}}
  if(ex.yell&&!up){const y=o.full?57:52;k.p(`M${m-8} ${y}q8 3 16 0q1 13 -8 13q-9 0 -8 -13z`,'#6e1526',0);k.f(`M${m-6.500} ${y+1.400}q6.500 2 13 0l-.8 3q-5.700 1.400 -11.400 0z`,'#fff');k.o(m,y+10.200,4,2,'#ff7d86')}
  g.restore()}
// q = sharpness. box is 100 wide, 90 tall, face centre about (50,42)
const face=(who,dir,ex,q)=>art('hd'+who+dir+(ex.mad?1:0)+(ex.yell?1:0)+(ex.shut?1:0),110,90,Math.max(1,Math.ceil(q*2)/2),g=>{g.translate(5,6);headOf(Kit(g,2.5,ex.shut?1:0),WHO[who],dir,ex)});
// ---------- a whole fighter whose arms and legs can go anywhere. Origin = hips, faces right, about 92 tall. Hands and feet are [x,y] from the hips
function fighter(g,who,p,q){const o=WHO[who],k=Kit(g,2.6),d=p.dir||1,S=p.ow?0:1;g.save();g.scale(d,1);g.rotate(p.rot||0);g.translate(0,p.y||0);
  const limb=(a,b,w,c,bend)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;k.l(`M${a[0]} ${a[1]}Q${mx-dy/L*bend} ${my+dx/L*bend} ${b[0]} ${b[1]}`,w,c)};
  const arm=(a,b,f)=>{const c=f?o.coat:shade(o.coat,-.22);limb(a,b,10.5,c,p.bend??6);const t=[lerp(a[0],b[0],.56),lerp(a[1],b[1],.56)],n=Math.atan2(b[1]-a[1],b[0]-a[0]);if(o.stripe){g.save();g.translate(...t);g.rotate(n);k.s('M-2 -4.500v9',3.6,'#e3424a');k.s('M1.500 -4.500v9',2.2,'#fff');g.restore()}k.e(b[0],b[1],p.glove?8.5:6.2,p.glove?8.5:6.2,p.glove||o.skin,0,2)};
  const leg=(a,b,f)=>{limb(a,b,11,f?'#3a4468':'#2c3452',-(p.knee??5));const r=p.foot||0;g.save();g.translate(b[0],b[1]);g.rotate(f?r:r*.6);k.p('M-6 -5h8q9 1 9 8h-17z',f?'#6a4632':'#50331f',2);g.restore()};
  const A=p.armB||[-16,2],B=p.armF||[16,2],lB=p.legB||[-9,26],lF=p.legF||[9,26];
  arm([-9,-20],A,0);leg([-5,0],lB,0);if(!p.nopack)k.p('M-15 -24q-15 1 -14 22q4 5 14 3z',o.pack,4);
  leg([5,0],lF,1);k.p('M-16 -25Q0 -30 15 -25L18 1Q0 9 -19 1z',o.coat,5);if(!p.nopack)k.s('M-9 -26q-5 12 -1 26',4.5,o.pack);
  const z=p.headZ||1;g.save();g.translate(1,-28);g.rotate(p.tilt||0);g.scale(z,z);g.drawImage(face(who,p.look||'right',p,q*z),-55,-71,110,90);g.restore();
  if(p.prop){g.save();g.translate(B[0],B[1]);p.prop(k);g.restore()}arm([9,-20],B,1);if(p.prop2){g.save();g.translate(B[0],B[1]);p.prop2(k);g.restore()}
  g.restore()}
// ---------- the big portrait for the VS frame. 200 wide, 190 tall
const bust=(who,q,shut)=>art('bust'+who+(shut?1:0),240,200,q,g=>{const o=WHO[who],k=Kit(g,3.4),N=who=='nate';g.translate(20,0);
  const sh=shade(o.coat,-.12);
  k.p('M58 118q-34 8 -36 84h156q-2 -76 -36 -84q-42 -14 -84 0z',o.coat,11);
  k.p('M64 120q-16 30 -8 84h14q-8 -46 8 -86zM136 120q16 30 8 84h-14q8 -46 -8 -86z',o.pack,3);
  if(N){k.p('M84 116l16 20l16 -20l10 6l-20 26h-12l-20 -26z',shade(o.coat,.16),2);
    // arms folded, like a wall
    k.p('M26 166q40 -14 92 4l34 10q10 10 -2 20h-130z',sh,7);k.p('M176 158q-44 -4 -92 18l-32 6q-10 10 2 20h124z',o.coat,7);k.e(54,186,15,13,o.skin,-.2,4);k.s('M46 181l12 -3M45 187l13 -2',2.2,shade(o.skin,-.3))}
  else{k.s('M88 116q12 12 24 0',4,shade(o.coat,-.3));
    k.s('M24 164q16 6 32 2',9,'#e3424a');k.s('M24 173q16 6 31 2',5,'#fff')}
  g.save();g.translate(100,76);g.scale(1.72,1.72);g.translate(-50,-46);headOf(Kit(g,2.3,shut?1:0),o,'down',shut?{}:{mad:1});
  g.restore();
  if(!N){ // fist up, ready
    k.l('M176 204L168 142',29,o.coat);k.s('M156 164l30 -5',8,'#e3424a');k.s('M157 172l30 -5',5,'#fff');k.e(163,124,19,18,o.skin,0,5);k.s('M152 117q3 -8 8 -9M160 115q3 -7 8 -8M168 117q3 -5 7 -5',2.6,shade(o.skin,-.32));k.p('M149 126q12 -4 21 2q3 8 -5 9q-12 1 -18 -3z',o.skin,2)}
});
// ---------- things
const ball=(g,x,y,r,a)=>{g.save();g.translate(x,y);g.drawImage(art('ball',100,100,Math.max(1,Math.ceil(r/25)),c=>{const k=Kit(c,4);k.e(50,50,46,46,'#fff',0,9)}),-r*1.08,-r*1.08,r*2.16,r*2.16);g.save();g.beginPath();g.arc(0,0,r*.95,0,TAU);g.clip();g.rotate(a);g.fillStyle=INK;const pent=(x,y,s,t)=>{g.beginPath();for(let i=0;i<5;i++)g.lineTo(x+Math.cos(t+i*TAU/5)*s,y+Math.sin(t+i*TAU/5)*s);g.fill()};pent(0,0,r*.34,0);g.strokeStyle=INK;g.lineWidth=r*.07;for(let i=0;i<5;i++){const t=i*TAU/5,c=Math.cos(t),s=Math.sin(t);g.beginPath();g.moveTo(c*r*.3,s*r*.3);g.lineTo(c*r*.68,s*r*.68);g.stroke();pent(c*r*.95,s*r*.95,r*.34,t+Math.PI)}g.restore();g.restore()};
const paddle=c=>k=>{k.g.rotate(.5);k.p('M-3.500 2h7v-16h-7z','#a8693a',1);k.e(0,-28,16,18,c,0,5);k.s('M-10 -33q3 -8 10 -9',2.4,shade(c,.45))};
// soft light
const glow=c=>art('glow'+c,64,64,1,g=>{const G=g.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,al(c,1));G.addColorStop(.25,al(c,.55));G.addColorStop(1,al(c,0));g.fillStyle=G;g.fillRect(0,0,64,64)});
const ray=()=>art('ray',64,64,1,g=>{const G=g.createRadialGradient(32,32,10,32,32,32);G.addColorStop(0,'#fff0');G.addColorStop(.7,'#fff8');G.addColorStop(.86,'#fff');G.addColorStop(1,'#fff0');g.fillStyle=G;g.fillRect(0,0,64,64)});
// a puffy cloud, 200 x 100. top colour, shade colour
const cloud=(n,a,b)=>art('cl'+n+a+b,220,130,2,(g,c)=>{const P=[];for(let i=0;i<11;i++){const u=i/10;P.push([24+u*172,84-Math.sin(u*3.14)*(20+rnd(i,n)*26),13+Math.sin(u*3.14)*(15+rnd(n,i)*11)])}
  g.fillStyle=b;for(const[x,y,r]of P){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}g.beginPath();g.ellipse(110,92,90,17,0,0,TAU);g.fill();g.save();g.globalCompositeOperation='source-atop';g.fillStyle=a;for(const[x,y,r]of P){g.beginPath();g.arc(x-3,y-r*.3,r*.9,0,TAU);g.fill()}g.fillStyle=al('#ffffff',.16);g.beginPath();for(const[x,y,r]of P){g.moveTo(x,y);g.arc(x-6,y-r*.55,r*.62,0,TAU)}g.fill();const G=g.createLinearGradient(0,60,0,112);G.addColorStop(0,al(b,0));G.addColorStop(1,b);g.fillStyle=G;g.fillRect(0,60,220,60);g.restore()});
// one flat colour version of a picture, for silhouettes and rim light
const tint=(im,c,id)=>{const K='T'+id+c+im.width;if(!SPR[K]){const q=document.createElement('canvas');q.width=im.width;q.height=im.height;const g=q.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,q.width,q.height);SPR[K]=q}return SPR[K]};
// ---------- from Goblin Mine Run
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
const wheel=px=>sprite('wheel',k=>{k.e(50,50,42,42,'#6e6a86',0,10);k.e(50,50,14,14,'#c9c6da',0,4);for(let i=0;i<5;i++){const a=i*1.257;k.s(`M${50+Math.cos(a)*16} ${50+Math.sin(a)*16}L${50+Math.cos(a)*32} ${50+Math.sin(a)*32}`,7)}},px);
function put(g,im,x,y,w,h=w,r=0,sx=1){if(r||sx!=1){g.save();g.translate(x,y);g.rotate(r);g.scale(sx,1);g.drawImage(im,-w/2,-h/2,w,h);g.restore()}else g.drawImage(im,x-w/2,y-h/2,w,h)}

// Rider + cart. Origin is the top of the rail.
function rider(g,S,o){ // {who,cart,duck,foot,t,vx,air,rot,hurt,shield,jump}
  g.save();if(o.alpha)g.globalAlpha=o.alpha;g.rotate(o.rot||0);const nate=o.who=='nate',Z=nate?84:76;
  if(o.foot){const f=o.air?1:1+(Math.floor(o.t*11)&1),im=ppl(o.who,Z*S,'right',f);
    if(o.duck){g.translate(4,-15);g.rotate(-1.15);g.drawImage(im,-Z/2,-Z*.55,Z,Z)}else{g.rotate(o.air?.12:.07);g.drawImage(im,-Z/2,-Z*.96-(o.air?0:Math.abs(Math.sin(o.t*17))*3),Z,Z)}
    g.restore();return}
  const bob=o.air?-3:Math.sin(o.t*31)*.8,hy=-Z*.96-10+bob+(o.duck?20:0),im=ppl(o.who,Z*S,'right',o.air?1:0);
  g.save();g.beginPath();g.rect(-60,-140,120,112);g.clip();if(o.duck){g.translate(0,-20);g.scale(1.04,.82);g.translate(0,20)}g.drawImage(im,-Z/2-1,hy,Z,Z);
  if(o.shield){}g.restore();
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

// ---------- from Dragon Dash
const BREEDS=[
 {id:'cinder',n:'Cinder',d:'Hot head. Bigger heart.',c:'#e8402f',belly:'#ffd58a',wing:'#ff9a2e',bone:'#b32636',spike:'#ffd23a',horn:'#fff0c8',eye:'#2f8a3c',fire:['#fff6b0','#ffc42e','#ff6a1f'],tail:'spade',need:0},
 {id:'bristle',n:'Bristle',d:'The first bearded dragon ever.',c:'#46a84e',belly:'#f0eea6',wing:'#a5d84a',bone:'#2c7a46',spike:'#e88a2e',horn:'#e9dcc0',eye:'#a8561f',fire:['#f8ffb8','#b6f03c','#3fc04a'],tail:'club',beard:'#b4562b',need:0},
 {id:'icicle',n:'Icicle',d:'Breathes the coldest fire there is.',c:'#35b6e8',belly:'#eafcff',wing:'#a6f0ff',bone:'#1f78c0',spike:'#f2fdff',horn:'#d8f6ff',eye:'#3a4fc0',fire:['#ffffff','#9af0ff','#38a8ff'],tail:'crystal',need:60},
 {id:'volt',n:'Voltwing',d:'Tail made of real lightning.',c:'#4a48b8',belly:'#ffe98a',wing:'#ffd02a',bone:'#2f2c86',spike:'#ffe23f',horn:'#fff3a8',eye:'#d88a00',fire:['#ffffff','#fff04a','#ffb400'],tail:'bolt',need:180},
 {id:'gloom',n:'Gloomfang',d:'Painted with the night sky.',c:'#6a35b0',belly:'#f2a8e0',wing:'#e0529e',bone:'#43207c',spike:'#ff8ad0',horn:'#f6dcff',eye:'#c02a6a',fire:['#ffe6ff','#ff7ae0','#a03cff'],tail:'flame',stars:1,need:400},
 {id:'aure',n:'Goldhorn',d:'King of every sky.',c:'#f2ae1e',belly:'#fff6cc',wing:'#ff6a3c',bone:'#b8701a',spike:'#ffffff',horn:'#fff8dc',eye:'#b02a3a',fire:['#ffffff','#ffe66a','#ff9a1f'],tail:'spade',crown:1,need:800}];
const VEX={id:'vex',n:'Vexwing',c:'#3c3354',belly:'#8a7aa8',wing:'#7a2a5c',bone:'#241c38',spike:'#ff4a6a',horn:'#d8cfe6',eye:'#ff2a4a',fire:['#ffe6f0','#ff5a9a','#c01f6a'],tail:'club',evil:1};
const breed=id=>BREEDS.find(b=>b.id==id)||BREEDS[0];
// wing shape key poses: [elbow, wrist, tip1, tip2, tip3, root]
const WING={up:[[-8,-26],[2,-56],[-40,-84],[-60,-62],[-52,-34],[-26,2]],mid:[[-14,-16],[-18,-34],[-82,-40],[-84,-16],[-62,-2],[-28,6]],dn:[[-10,14],[-4,36],[-44,62],[-62,42],[-54,20],[-28,6]]};
const wingAt=p=>{const A=p>0?WING.up:WING.dn,t=Math.abs(p);return WING.mid.map((m,i)=>[lerp(m[0],A[i][0],t),lerp(m[1],A[i][1],t)])};
function drawWing(k,D,x,y,p,far){const g=k.g,w=wingAt(p),[E,W,A,B,C,R]=w,pt=a=>`${(a[0]).toFixed(1)} ${(a[1]).toFixed(1)}`,
  sc=(a,b)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];return`Q${lerp(m[0],W[0],.3).toFixed(1)} ${lerp(m[1],W[1],.3).toFixed(1)} ${pt(b)}`};
  g.save();g.translate(x,y);const c=far?shade(D.wing,-.32):D.wing,bone=far?shade(D.bone,-.25):D.bone;
  const d=`M0 0L${pt(E)}L${pt(W)}Q${lerp(W[0],A[0],.5)} ${lerp(W[1],A[1],.5)-7} ${pt(A)}${sc(A,B)}${sc(B,C)}${sc(C,R)}Z`;
  k.p(d,c,5);
  // light through the skin
  g.save();g.clip(new Path2D(d));const G=g.createLinearGradient(W[0],W[1],B[0],B[1]);G.addColorStop(0,al(shade(D.wing,.5),far?.15:.55));G.addColorStop(.6,al(D.wing,0));G.addColorStop(1,al(D.bone,.35));g.fillStyle=G;g.fill(new Path2D(d));
  if(D.stars&&!far)for(let i=0;i<9;i++){const u=rnd(i,3),v=rnd(i,5);k.o(lerp(W[0],lerp(A[0],C[0],u),.25+v*.65),lerp(W[1],lerp(A[1],C[1],u),.25+v*.65),1.3,1.3,'#fff')}
  g.restore();
  k.s(`M${pt(W)}L${pt(B)}M${pt(W)}L${pt(C)}`,2,al(bone,.8));
  k.l(`M0 0L${pt(E)}L${pt(W)}Q${lerp(W[0],A[0],.5)} ${lerp(W[1],A[1],.5)-7} ${pt(A)}`,5,bone);
  k.p(`M${W[0]-3} ${W[1]}l5 -11l4 11z`,D.horn,1);g.restore()}
// st: wing -1..1, tail fn(i)->dy, mouth 0..1, pitch, blink, rider 'hero'|'nate'|null, cheer (weapon up), q sprite sharpness
function drawDragon(g,D,st){const k=Kit(g,2.5,st.blink),t=st.t||0,tl=st.tail||(i=>Math.sin(t*3-i*.55)*i*1.5);
  // tail
  const P=[];for(let i=0;i<9;i++)P.push([-30-i*8.6,4-i*.4+tl(i)]);const wd=i=>12*(1-i/9)+1.8;
  let a='',b='';P.forEach((p,i)=>{a+=(i?'L':'M')+p[0].toFixed(1)+' '+(p[1]-wd(i)).toFixed(1);b='L'+p[0].toFixed(1)+' '+(p[1]+wd(i)*.8).toFixed(1)+b});
  const T=P[8],an=Math.atan2(T[1]-P[6][1],T[0]-P[6][0]);
  drawWing(k,D,-4,-13,clamp(st.wing*1.05+.05,-1,1),1);
  g.save();g.translate(T[0],T[1]);g.rotate(an);
  if(D.tail=='spade')k.p('M-2 0Q6 -15 24 0Q6 15 -2 0Z',D.wing,3);
  if(D.tail=='club'){k.p('M4 -8l3 -9l6 7zM4 8l3 9l6 -7zM16 -5l10 5l-10 5z',D.spike,1);k.e(8,0,10,9,D.c)}
  if(D.tail=='crystal'){k.p('M-2 0L4 -14L12 -3L28 0L12 3L4 14Z',D.spike,3);k.s('M4 0h16',1.5,'#8fe4ff')}
  if(D.tail=='bolt')k.p('M-2 -3L10 -12L9 -3L24 -5L8 12L10 3L-2 4Z',D.spike,2);
  if(D.tail=='flame'){const f=Math.sin(t*14)*3;k.p(`M-2 0Q4 -14 16 -10Q12 -4 28 ${f}Q12 4 16 10Q4 14 -2 0Z`,D.spike,2);k.f(`M2 0Q8 -6 18 ${f*.5}Q8 6 2 0Z`,'#ffe9fb')}
  g.restore();
  for(let i=1;i<8;i++){const p=P[i],h=9*(1-i/11);k.p(`M${p[0]-4} ${p[1]-wd(i)+2}l${-h*.5} ${-h}l${h+2} ${h-.5}z`,D.spike,1)}
  k.p(a+b+'Z',D.c,5);
  // far legs
  k.p('M22 12q10 4 6 16l-9 1q2 -8 -6 -12z',shade(D.c,-.25),2);k.p('M-24 16q0 10 -10 16l-8 -3q6 -6 6 -14z',shade(D.c,-.25),2);
  // rider sits behind the shoulder; legs hide behind the body
  if(st.rider){const z=70,q=st.q||2,im=art('ride-'+st.rider+(st.cheer?1:0),150,130,q*z/100,G=>{const K=Kit(G,3.1);G.translate(40,26);
      if(st.cheer){G.save();G.translate(20,62);G.rotate(-.34);
        if(st.rider=='nate'){K.p('M-4 -46h8v54h-8z','#8a5c38',2);K.p('M-15 -62h30v19h-30z','#b9bfd0',5);K.s('M-9 -53h18',2.5,'#8a90a8')}
        else{K.p('M-5 -60l5 -8l5 8v46h-10z','#d7dbe4',3);for(let i=0;i<5;i++)K.s(`M-4 ${-22-i*8}h8`,1.4,'#9aa1b4');K.p('M-18 -20q6 5 13 3h10q7 2 13 -3l-3 12h-30z','#2f6be0',3);K.p('M-4 -8h8v15h-8z',INK,1)}G.restore()}
      person(K,WHO[st.rider],'right',0);
      if(st.cheer)K.e(22,62,7,7,WHO[st.rider].skin,0,2)});
    g.drawImage(im,-24-28,-79-18+(st.bob||0),150*z/100,130*z/100)}
  // body
  const body='M-44 4C-40 -17 -14 -25 12 -22C34 -20 42 -4 34 11C22 29 -24 29 -44 4Z';k.p(body,D.c,7);
  g.save();g.clip(new Path2D(body));k.f('M40 -6C32 8 4 15 -30 9Q-10 34 20 28Q44 18 40 -6Z',D.belly);k.s('M34 2l6 8M24 8l6 12M12 11l4 14M0 12l2 14M-12 11v13',1.8,al(shade(D.belly,-.4),.8));
  k.o(0,-18,26,3.5,al('#ffffff',.3));if(D.stars)for(let i=0;i<7;i++)k.o(-34+i*9,-6+rnd(i)*9,1.2,1.2,'#fff');g.restore();k.s(body);
  for(const[x,y]of[[-22,-4],[-12,-9],[-30,1]])k.s(`M${x} ${y}q4 4 8 0`,1.6,al(shade(D.c,-.45),.8));
  if(st.rider){k.p('M-20 -23q17 7 34 1l2 9q-19 6 -37 -1z','#8a3b2c',2);k.s('M-6 -12q-3 14 -1 30',3.4,'#5b2a22');k.e(-6,2,3.5,3.5,'#ffd23a',0,1);
    k.p('M-2 -20q9 -2 11 6l-2 13l7 3q1 5 -5 5h-9q-4 -1 -3 -6z',st.rider=='nate'?'#2e3348':'#33406e',2);k.p('M5 -1h9q5 3 4 8h-13z','#5b3a2a',2)}
  // neck and head, tilted with flight
  g.save();g.translate(22,-8);g.rotate(st.pitch||0);
  for(let i=0;i<4;i++){const x=4+i*7.5,y=-14-i*6.5;k.p(`M${x-5} ${y+4}l-5 -11l12 5z`,D.spike,1)}
  k.p('M-8 -10C8 -14 14 -26 26 -36L46 -22C38 -8 24 10 6 14Z',D.c,5);k.f('M44 -19C36 -6 24 8 10 12Q24 -2 33 -17Z',D.belly);k.s('M33 -15l4 3M27 -6l4 3M19 2l3 3',1.6,al(shade(D.belly,-.4),.8));
  k.f('M-12 -7L-3 -9.300L9 1L7 11L0 11Z',D.c);k.f('M-3 11L7 9L11 11L5 13Z',D.belly);
  const m=st.mouth||0;g.translate(38,-34);
  // far horn, jaw, head
  k.p('M-8 -12Q-16 -24 -32 -24Q-24 -14 -14 -4Z',shade(D.horn,-.2),2);
  g.save();g.translate(0,7);g.rotate(m*.5);k.p('M-6 -2Q14 2 33 0Q32 9 20 10Q2 12 -8 6Z',shade(D.c,-.08),3);k.f('M-2 1Q14 4 29 2Q20 7 4 5Z',m>.15?'#8a1f3c':D.belly);if(m>.2){k.p('M25 1l2 -5l3 5zM16 2l2 -5l3 5z','#fff',0);k.f('M2 3Q12 -1 20 4Q10 6 2 3Z','#ff7a8a')}
  if(D.beard){for(const[x,y,l]of[[-4,8,18],[4,10,22],[12,9,18],[19,8,12]])k.p(`M${x-5} ${y-3}q-4 ${l*.6} ${-1-m*3} ${l}q9 ${-l*.3} 9 ${-l+1}z`,D.beard,2)}
  g.restore();
  k.p('M-14 -2C-16 -20 2 -24 12 -17C18 -12 24 -11 32 -10C40 -8 40 4 34 7C20 10 6 8 -4 10C-12 10 -14 4 -14 -2Z',D.c,6);
  k.f('M14 1Q26 -1 37 1Q36 6 33 6Q22 8 12 7Z',al(D.belly,.75));
  k.s('M-4 9Q14 6 34 6',2.2);k.p('M12 7l2 5l3 -5zM29 6l2 5l3 -5z','#fff',0);k.o(33,-5,1.8,1.4,INK);k.e(30,-9.500,4,2.4,D.c,0,1);
  if(D.evil){k.o(6,-5,7,6,INK);k.o(6.5,-4.5,5.4,4.4,D.eye);k.o(8,-4.5,1.6,4,INK);k.p('M-4 -14L16 -8L14 -4L-4 -9Z',D.bone,1)}
  else{k.o(6,-5,7.4,8.4,'#fff');k.s('M6 -13.400A7.400 8.400 0 1 0 6.1 -13.400',2);if(st.blink)k.p('M-1.400 -5A7.400 8.400 0 0 1 13.400 -5Q6 -1 -1.400 -5Z',shade(D.c,-.12),1),0;else k.eye(8,-4.5,5.2,D.eye);k.s('M-3 -15Q5 -19 14 -12',3.4,D.bone)}
  k.p('M-10 -14Q-16 -30 -34 -34Q-28 -20 -20 -6Z',D.horn,3);k.s('M-20 -17.500l4.500 -4.500M-25 -23.500l4 -4',1.5,al(shade(D.horn,-.45),.9));
  k.p('M-12 2Q-24 -6 -30 2Q-26 4 -28 9Q-22 8 -20 13Q-14 10 -10 8Z',D.wing,2);
  k.o(0,4,3.4,2,al('#ff8a8a',D.evil?0:.5));
  if(D.crown){k.p('M-12 -19L-15 -34L-7 -27L-1 -38L5 -27L13 -33L10 -18Q-1 -23 -12 -19Z','#ffe04a',3);k.o(-1,-25,2.4,2.8,'#e0325a')}
  g.restore();
  // near legs
  k.p('M-32 8Q-16 2 -12 16Q-14 26 -26 27Q-24 33 -34 34Q-46 34 -44 29Q-34 27 -36 20Z',D.c,4);k.p('M-44 29l-6 3l6 3zM-39 32l-4 5l7 -2z',D.horn,0);
  k.p('M14 12Q26 8 28 18Q30 26 24 32Q16 34 15 29Q20 24 14 20Z',D.c,3);k.p('M16 31l-2 5l6 -3zM22 32l0 5l5 -5z',D.horn,0);
  drawWing(k,D,-16,-11,st.wing,0)}

return{TAU,lerp,clamp,al,art,wipe,face,fighter,bust,ball,paddle,glow,ray,cloud,tint,rider,cartSp,troll,breed,drawDragon}})();
