// The six bosses, drawn in a 100x100 box facing the player, plus paddles and pick-up icons.
const BOSS={
studs(k){ // brick knight
  k.p('M32 86h14v11h-14zM54 86h14v11h-14z','#3b4157',2);k.p('M29 56h42v32h-42z','#e3262e',5);
  k.p('M14 58h14v22h-14z','#ffcb1f',3);k.p('M72 58h13v20h-13z','#ffcb1f',3);
  k.p('M76 24h8v36h-8z','#dfe5f2',2);k.p('M70 56h20v7h-20z','#2f6fe0',1);
  k.p('M4 54h26v20q-4 14 -13 18q-9 -4 -13 -18z','#2f6fe0',5);k.p('M13 58h8v8h7v7h-7v11h-8v-11h-7v-7h7z','#ffcb1f',0);
  k.p('M36 8h10v9h-10zM54 8h10v9h-10z','#aab2c6',2);k.p('M27 16h46v40h-46z','#c8cfde',6);
  k.p('M32 30h36v12h-36z','#231a3a',0);for(const x of[41,59]){k.o(x,36,4.4,4.6,'#ffe45c');k.o(x,36,1.9,2.6,'#e3262e')}
  k.s('M40 47v6M46 47v6M54 47v6M60 47v6',2.4);k.p('M46 9q-2 -14 16 -9q-6 3 -6 9z','#e3262e',2);k.s('M40 64h20M40 72h20',3,'#ffcb1f')},
mitts(k){ // octopus goalkeeper
  const arm=(d,x,y,r)=>{k.l(d,8,'#ff8a3c');k.e(x,y,9,8.500,'#fff');k.s(`M${x-3} ${y-5}v5M${x+2} ${y-6}v6`,1.8);k.l(`M${x-5} ${y+6}h10`,3,'#2f9df0')};
  arm('M34 60q-20 2 -24 -18',9,32);arm('M66 60q20 2 24 -18',91,32);arm('M34 68q-16 12 -25 2',8,64);arm('M66 68q16 12 25 2',92,64);
  k.l('M40 72q-4 20 -18 18',8,'#ff8a3c');k.l('M60 72q4 20 18 18',8,'#ff8a3c');k.l('M47 74q0 16 -7 20',8,'#ff8a3c');k.l('M53 74q0 16 7 20',8,'#ff8a3c');
  k.e(50,42,29,33,'#ff8a3c');k.p('M22 30q28 -12 56 0l1 9q-29 -11 -58 0z','#e3262e',2);k.s('M26 33q24 -9 48 0',2.4,'#fff');
  k.eye(39,49,7);k.eye(61,49,7);k.s('M30 38l12 4M70 38l-12 4',3.2);k.p('M41 61q9 5 18 0q-1 9 -9 9q-8 0 -9 -9z','#8c1f3a',0);k.f('M43 62.500q7 3 14 0v3q-7 2 -14 0z','#fff');
  k.o(33,20,5,3.4,'#ffc08a');k.o(66,18,3.500,2.500,'#ffc08a')},
squawk(k){ // pirate parrot
  k.p('M40 84l-8 13h14zM60 84l-6 13h16z','#ff9a1f',1);k.p('M40 80l10 18l10 -18z','#2f6fe0',2);
  k.p('M30 46q-28 4 -26 36q14 2 28 -12z','#2f9df0',5);k.p('M70 46q28 4 26 36q-14 2 -28 -12z','#2f9df0',5);k.s('M10 76q10 -4 18 -14M90 76q-10 -4 -18 -14',2);
  k.e(50,63,24,26,'#35b85a');k.e(50,69,14,18,'#ffe08a',0,3);k.p('M28 52q22 12 44 0l-2 9q-20 9 -40 0z','#e3262e',2);
  k.e(50,37,25,22,'#35b85a');k.e(39,38,10,10,'#fff',0,1);k.e(61,38,10,10,'#fff',0,1);k.eye(39,39,5.500);
  k.o(61,38,9.500,9.500,'#231a3a');k.s('M52 32l-22 -6M70 34l6 -4',2.600);
  k.p('M40 45q10 -6 20 0q0 9 -10 17q-10 -8 -10 -17z','#ffcb1f',4);k.s('M42 51q8 3 16 0',2);
  k.p('M12 27q10 -2 16 -13q22 -18 44 0q6 11 16 13q-10 9 -38 7q-28 2 -38 -7z','#2a2440',5);k.s('M17 27q33 9 66 0',2.600,'#ffcb1f');
  k.e(50,15,6,5.500,'#fff',0,1);k.o(47.800,14.500,1.500,1.700,INK);k.o(52.200,14.500,1.500,1.700,INK);k.s('M43 23l14 -3M43 20l14 3',2.400,'#fff')},
hoot(k){ // owl professor
  k.l('M88 46l-7 44',4,'#8a5c38');k.p('M88 30l4 8l9 1l-7 6l2 9l-8 -5l-8 5l2 -9l-7 -6l9 -1z','#ffe45c',2);
  k.p('M36 88h10v8h-12zM54 88h10l2 8h-12z','#ff9a1f',1);k.p('M26 50q-12 40 4 42h40q16 -2 4 -42z','#5b3fb8',6);k.p('M38 58h24l4 32h-32z','#e8c9a0',3);
  k.s('M43 66q3 4 6 0M52 66q3 4 6 0M41 75q3 4 6 0M51 75q3 4 6 0',2,'#a87a50');k.p('M74 56q16 6 10 22q-10 0 -14 -10z','#5b3fb8',3);
  k.p('M22 28l4 -16l14 12zM78 28l-4 -16l-14 12z','#8a5f3c',2);k.e(50,40,30,24,'#a8764a');
  for(const x of[37,63]){k.e(x,41,13,13,'#fff6dc',0,1);k.eye(x,42,7.500,'#e88a1f');k.g.strokeStyle='#ffcb1f';k.g.lineWidth=3;k.g.beginPath();k.g.arc(x,41,13.500,0,7);k.g.stroke()}
  k.p('M45 50h10l-5 10z','#ff9a1f',1);k.p('M18 26q32 -12 64 0q3 6 -3 7q-29 -9 -58 0q-6 -1 -3 -7z','#3b2a7c',1);k.p('M30 24q12 -8 18 -26q14 4 22 26q-20 -7 -40 0z','#3b2a7c',5);k.p('M50 8l2 4l5 1l-4 3l1 5l-4 -3l-4 3l1 -5l-4 -3l5 -1z','#ffe45c',0)},
zorbo(k){ // alien in a saucer
  k.p('M30 78l-8 18M70 78l8 18','#aab',0);k.l('M34 78l-10 16',4,'#9aa3c0');k.l('M66 78l10 16',4,'#9aa3c0');
  k.l('M38 24q-4 -14 -14 -18',3.4,'#5fd35a');k.l('M62 24q4 -14 14 -18',3.4,'#5fd35a');k.e(24,7,5,5,'#ff5fa8',0,1);k.e(76,7,5,5,'#ff5fa8',0,1);
  k.e(50,44,25,26,'#6fe05f');k.eye(50,32,8,'#c2361f');k.eye(36,44,6.500,'#c2361f');k.eye(64,44,6.500,'#c2361f');
  k.p('M38 54q12 7 24 0q-2 10 -12 10q-10 0 -12 -10z','#3a1a4a',0);k.f('M41 55.500l4 5l3 -4zM53 57l4 4l3 -5z','#fff');
  k.g.save();k.g.globalAlpha=.35;k.o(50,42,34,36,'#bfeaff');k.g.restore();k.s('M17 62q-6 -52 33 -56q39 4 33 56',2.600);k.s('M26 40q3 -18 14 -25',4,'#ffffffcc');
  k.p('M4 68q46 -18 92 0q2 16 -46 18q-48 -2 -46 -18z','#b9c2dc',6);for(let i=0;i<5;i++)k.e(18+i*16,73+(2-Math.abs(i-2))*2.500,4.500,4,['#ffe45c','#ff5fa8','#45e0ff'][i%3],0,1)},
fang(k){ // volcano dragon
  k.p('M34 52q-20 -34 -34 -26q8 10 4 20q8 0 9 11q8 -3 11 9z','#8c1f2c',5);k.p('M66 52q20 -34 34 -26q-8 10 -4 20q-8 0 -9 11q-8 -3 -11 9z','#8c1f2c',5);
  k.p('M30 84l-4 13h18v-12zM70 84l4 13h-18v-12z','#d8362a',2);k.e(50,70,25,23,'#e8452e');k.e(50,74,15,17,'#ffc34a',0,2);k.s('M38 68q12 4 24 0M37 76q13 4 26 0M40 84q10 3 20 0',2,'#c97a1f');
  k.p('M34 24q-16 -6 -14 -22q12 4 22 16zM66 24q16 -6 14 -22q-12 4 -22 16z','#f6e3c0',3);k.p('M44 14l6 -13l6 13z','#ff9a1f',1);
  k.e(50,34,26,21,'#e8452e');k.e(50,46,21,12,'#f5683e',0,3);k.eye(38,30,6.500,'#ffb01f');k.eye(62,30,6.500,'#ffb01f');k.s('M29 20l14 6M71 20l-14 6',3.600);
  k.o(44,41,2,1.600,INK);k.o(56,41,2,1.600,INK);k.p('M34 48q16 7 32 0q-3 11 -16 11q-13 0 -16 -11z','#5a1020',0);k.f('M36 49l3 6l4 -4zM64 49l-3 6l-4 -4z','#fff');k.flame(50,60,7)}
};
const DUO={pixie:1,sparky:1};
// the family cast comes from cast.js (shared with every E Games game, never edited here)
const pal=(id,px,dir='down',f=0,pose='')=>CastKit.sprite(id,px,dir,f,pose);
const duo=(px,a,b)=>{const K='duo|'+(px|0)+a+b;if(!cache[K]){const c=cache[K]=document.createElement('canvas');c.width=c.height=Math.max(8,px|0);const g=c.getContext('2d');for(const[id,x,p]of[['pixie',-.14,a],['sparky',.3,b]])g.drawImage(pal(id,px*.8,'down',0,p),x*px-.04*px,.16*px)}return cache[K]};
const face=(id,px,dir='down',f=0,hurt=0,pose)=>id=='duo'?duo(px,hurt?'flop':pose||'wave',hurt?'flop':pose||'cheer'):DUO[id]||CastKit.CAST[id]?pal(id,px,dir,f,hurt?'flop':pose||''):BOSS[id]?sprite('B'+id,BOSS[id],px,hurt):ppl(id,px,dir,f);
// paddles: centred on 0,0. Each boss win unlocks one.
const PADS=[
 {n:'Starter',c:'#2f6fe0'},{n:'Brick',c:'#e3262e'},{n:'Goalie',c:'#f4f6fb'},{n:'Pirate plank',c:'#b57a48'},
 {n:'Star wand',c:'#7b4fe0'},{n:'Saucer',c:'#b9c2dc'},{n:'Dragon',c:'#e8452e'},{n:'Champion',c:'#ffcb1f'},{n:'Glitter',c:'#ff7fc4'}];
function paddle(g,w,id,team,up=1){const k=Kit(g,2.6),h=w/2,c=id?PADS[id].c:team,R=(x,y,W,H,r,c,s)=>k.p(`M${x+r} ${y}h${W-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${H-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(W-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(H-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}z`,c,s);
  if(id==1){const n=Math.max(2,Math.round(w/18));for(let i=0;i<n;i++)R(-h+(i+.5)*w/n-5,up>0?-12:5,10,7,2,c,1)}
  if(id==6)for(let x=-h+10;x<h-8;x+=14)k.p(up>0?`M${x-6} -5l6 -10l6 10z`:`M${x-6} 5l6 10l6 -10z`,'#ffb01f',1);
  if(id==7)for(const x of[-h*.55,0,h*.55])k.p(up>0?`M${x-8} -5l-1 -9l5 4l4 -7l4 7l5 -4l-1 9z`:`M${x-8} 5l-1 9l5 -4l4 7l4 -7l5 4l-1 -9z`,'#ffe45c',1);
  R(-h,-8,w,16,id==3||id==1?3:8,c,4);
  if(!id){R(-h,-8,13,16,6,'#fff',2);R(h-13,-8,13,16,6,'#fff',2);k.s(`M${-h+20} -3h${w-46}`,2.6,'#ffffff90')}
  if(id==2)for(const x of[-h*.6,0,h*.6])k.f(`M${x} -5l5 4l-2 6h-6l-2 -6z`,INK);
  if(id==3){k.s(`M${-h+8} -2h${w*.4}M${0} 3h${h-9}`,1.8,'#7a4a26');for(const x of[-h+6,h-6])k.o(x,0,2,2,INK)}
  if(id==4)for(let i=-1;i<2;i++)k.f(`M${i*h*.6} -6l2 4l4 1l-3 3l1 4l-4 -2l-4 2l1 -4l-3 -3l4 -1z`,'#ffe45c');
  if(id==8){k.f(`M${-h+9} -6h${w-18}v4h${-(w-18)}z`,'#ffd0ec');for(let i=-3;i<4;i++)k.o(i*h*.27,i%2?-1:3,2.4,2.4,['#ffe45c','#fff','#8fe0ff'][(i+3)%3]);}
  if(id==5)for(let i=-2;i<3;i++)k.o(i*h*.38,1,3.4,3.4,['#ffe45c','#ff5fa8','#45e0ff'][(i+3)%3]);
  if(id==6)k.s(`M${-h+10} 2q5 4 10 0t10 0t10 0t10 0`,1.8,'#8c1f2c')}
const ICON={
 big(k){k.p('M8 42h84v18h-84z','#45c8ff',5);k.p('M26 20l-22 31l22 31zM74 20l22 31l-22 31z','#fff',5)},
 multi(k){for(const[x,y,c]of[[50,26,'#ffe45c'],[27,66,'#ff6fae'],[73,66,'#6fe05f']])k.e(x,y,20,20,c)},
 shield(k){k.p('M50 6l36 12q4 54 -36 76q-40 -22 -36 -76z','#7ee08a',10);k.p('M44 28h12v14h14v12h-14v18h-12v-18h-14v-12h14z','#fff',0)},
 freeze(k){for(const a of['M50 8v84','M14 29l72 42','M14 71l72 -42','M38 14l12 12l12 -12','M38 86l12 -12l12 12'])k.l(a,8,'#c9f2ff')},
 bolt(k){k.p('M58 2l-40 54h26l-8 42l44 -58h-28z','#ffe45c',7)}};
const icon=(id,px)=>sprite('I'+id,ICON[id],px);
