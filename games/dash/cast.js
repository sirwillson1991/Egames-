// CastKit.sprite(id, px, dir, frame, pose) -> cached canvas.   CastKit.draw(g, id, dir, frame, pose) draws in a 100x100 box.
//   dir: down | up | left | right    frame: 0 stand, 1 and 2 walk    pose: '' | cheer | wave | blink | laugh | flop (lying down, dizzy, still smiling)
//         jump (arms up, feet tucked) | block (arms folded, determined) | beaten (hands on head, oh no)
// Same box, feet line and scale as ppl() in the Wildling Trails people.js, so they stand beside E and Nate Daddy.
const CastKit=(()=>{
const CAST={
 juniper:{name:'Juniper',skin:'#f8cdb0',hair:'#33221f',style:'long',glasses:1,top:'#6f6a52',legs:'#a9c6e0',shoe:'#c9ad8c',flare:1,lips:1,size:1},
 maple:{name:'Maple',skin:'#fbd3b6',hair:'#553423',style:'curly',top:'#e0b97f',rib:1,legs:'#c8b496',check:'#7a5f4a',shoe:'#a98d74',lips:1,ring:1,size:1},
 pixie:{name:'Pixie',skin:'#f8cdac',hair:'#4a2d22',style:'pony',top:'#f79ab8',rib:1,ruffle:1,locket:1,legs:'#b3213c',shoe:'#fff',size:.84},
 sparky:{name:'Sparky',skin:'#ffdcc4',hair:'#e39a58',style:'ringlets',top:'#f7a8d4',tee:1,star:1,legs:'#f6dfd0',shoe:'#b98cf0',size:.82,joy:1},
 blaze:{name:'Blaze',skin:'#ffdcc4',hair:'#c8642c',style:'short',top:'#7ea6c4',hoodie:1,legs:'#33323f',shoe:'#2f9df0',size:.88},
 chris:{name:'Chris',skin:'#fbcfb0',hair:'#8f6040',style:'swept',beard:'#d9501f',top:'#dd4257',tee:1,legs:'#4d4b47',shoe:'#3a4356',size:1}};
const INK='#231a3a';
const shade=(h,k)=>{if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))).toString(16).padStart(2,'0')).join('')};
function pen(g,ow){
  const el=(x,y,a,b)=>{const p=new Path2D;p.ellipse(x,y,a,b,0,0,7);return p};
  const solid=(p,c,s)=>{g.save();g.clip(p);g.fillStyle=shade(c,-.24);g.fill(p);g.translate(-s*.55,-s);g.fillStyle=c;g.fill(p);g.restore();g.strokeStyle=INK;g.lineWidth=ow;g.lineJoin=g.lineCap='round';g.stroke(p)};
  const k={g,
    e(x,y,a,b,c,s){solid(el(x,y,a,b),c,s??Math.min(a,b)*.3)},
    p(d,c,s=3){solid(new Path2D(d),c,s)},
    o(x,y,a,b,c){g.fillStyle=c;g.fill(el(x,y,a,b))},
    f(d,c){g.fillStyle=c;g.fill(new Path2D(d))},
    s(d,w=ow,c=INK){g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))},
    l(d,w,c){k.s(d,w+ow*2);k.s(d,w,c)},
    // a bunch of curls sharing one outline
    c(L,c,r,hi=1){for(const[x,y,q=r]of L)k.o(x,y,q+ow*.9,q+ow*.9,INK);for(const[x,y,q=r]of L)k.o(x,y,q,q,c);if(hi)for(const[x,y,q=r]of L)k.s(`M${x-q*.5} ${y+q*.1}q${q*.3} ${-q*.9} ${q} ${-q*.3}`,1.7,shade(c,.3))}};
  return k}
function person(k,o,dir,f,pose){const g=k.g,side=dir=='left'||dir=='right',up=dir=='up',H=o.hair,hi=shade(H,.28);
  g.save();if(dir=='right'){g.translate(100,0);g.scale(-1,1)}
  g.translate(50,94);g.scale(o.size,o.size);g.translate(-50,-96);
  const flop=pose=='flop',laugh=pose=='laugh';if(flop){g.translate(52,57);g.rotate(-1.48);g.translate(-50,-55)}
  const jump=pose=='jump',block=pose=='block',beat=pose=='beaten';
  const a=jump?-4:f==1?-5:0,b=jump?-6:f==2?-5:0,cheer=pose=='cheer'||pose=='flop'||jump,wave=pose=='wave';
  // hair that hangs behind the body
  if(!up){
    if(o.style=='long')k.p(side?'M50 24q26 0 27 24q-1 14 3 27q-4 7 -12 5q-12 2 -14 -8z':'M26 34q-4 18 -2 32q3 8 12 7h28q9 1 12 -7q2 -14 -2 -32z',H,4);
    if(o.style=='curly')k.c(side?[[70,40],[73,50],[72,60],[66,67],[60,60]]:[[25,42],[22,52],[24,62],[29,69],[75,42],[78,52],[76,62],[71,69]],H,7);
    if(o.style=='ringlets')k.c(side?[[70,36],[74,46],[71,56],[63,61]]:[[25,38],[21,47],[25,57],[75,38],[79,47],[75,57]],H,7);
    if(o.style=='pony')k.p(side?'M70 28q20 2 17 22q-1 12 -8 18q-1 -10 -6 -16q-6 -8 -7 -16z':'M70 24q20 0 18 22q-1 14 -8 20q-2 -10 -6 -16q-6 -10 -8 -18z',H,3)}
  // legs and shoes
  for(const[x,d]of[[33,a],[53,b]]){const w=o.flare?15:13,x0=x-(o.flare?1:0);
    k.p(`M${x0} ${76+d}h${w}v17h-${w}z`,o.legs,2);
    if(o.check)for(let i=1;i<3;i++){k.s(`M${x0+i*4.4} ${80+d}v12`,1.3,o.check);k.s(`M${x0+1.5} ${80+d+i*4}h${w-3}`,1.3,o.check)}
    k.p(side?`M${x0-3} ${96+d}q0 -6 6 -6h${w-3}v6z`:`M${x0-1} ${96.5+d}q0 -6.500 ${w/2+1} -6.500q${w/2+1} 0 ${w/2+1} 6.500z`,o.shoe,1.5)}
  // top
  const arm=(x,y,s)=>{if(o.tee){k.e(x,y+3,4.6,8,o.skin,1);k.e(x+(x<50?1:-1)*(side?0:1),y-4.500,6.200,5.500,o.top,1.5)}else{k.e(x,y+8.500,4,3.600,o.skin,1);k.e(x,y,6.300,8.500,o.top,2)}};
  const lift=s=>{const X=x=>50+s*x; // raised arm, s = -1 or 1
    k.l(`M${X(19)} 68Q${X(31)} 62 ${X(35)} 42`,7,o.tee?o.skin:o.top);k.e(X(35.5),36,5,5,o.skin,1);
    if(o.tee)k.l(`M${X(18)} 68L${X(26.500)} 62.500`,9,o.top)};
  if(!side){if(cheer){lift(-1);lift(1)}else if(wave)lift(1)}
  k.p('M31 62h38l4 20q-23 6 -46 0z',o.top,4);
  if(!side){const hold=laugh||block||beat;if(!cheer&&!hold)arm(26,72+b*.5);if(!cheer&&!wave&&!hold)arm(74,72+a*.5)}
  if(o.rib)k.s(side?'M30 80.500q20 4.500 41 0':'M29.500 80.500q20.500 5 41 0',1.5,shade(o.top,-.28));
  if(o.hoodie&&up)k.p('M34 60h32q2 14 -16 16q-18 -2 -16 -16z',shade(o.top,-.06),3);
  if(!up&&!side){
    if(o.hoodie){k.p('M39 74h22l3 8q-14 2.500 -28 0z',shade(o.top,.08),1);k.s('M44 65v8M56 65v7',2,'#f4f7fb')}
    if(o.locket){k.s('M42 64q8 14 16 0',1.5,'#ffe08a');k.e(50,72.500,2.600,3,'#ffcf3f',.5)}
    if(o.star)k.f('M50 66.500l2.300 4.600l5 .7l-3.600 3.600l.9 5l-4.600 -2.400l-4.600 2.400l.9 -5l-3.600 -3.600l5 -.7z','#fff4b8')}
  // laughing: both hands on the tummy
  if((laugh||block)&&!side&&!up)for(const q of[-1,1]){const X=x=>50+q*x;k.l(`M${X(19)} 67Q${X(29)} 75 ${X(11)} 77`,7,o.tee?o.skin:o.top);k.e(X(8),77,4.400,4,o.skin,1);if(o.tee)k.l(`M${X(18)} 67L${X(23)} 71`,8,o.top)}
  if(side)arm(52+(f==1?6:f==2?-6:0),72);
  if(side&&cheer){k.l('M50 68Q66 60 72 44',7,o.tee?o.skin:o.top);k.e(73,38,5,5,o.skin,1)}
  if(o.ruffle)for(const x of side?[52]:cheer?[]:[26,74])k.c([[x-4,64.500],[x,63.500],[x+4,64.500]],shade(o.top,.18),2.600,0);
  // head
  if(laugh){g.translate(50,62);g.rotate(side?.14:-.1);g.translate(-50,-63.500)}
  k.e(50,40,27,25,H);
  if(up){
    if(o.style=='long'){k.p('M24 36q-5 22 -3 38q8 7 29 5q21 2 29 -5q2 -16 -3 -38q-26 -18 -52 0z',H,4);k.f('M26 42q24 -22 48 0q-6 -20 -24 -20t-24 20z',H);k.s('M34 44q-4 16 -2 28M46 46q-2 14 0 28M60 45q3 14 1 28M70 46q2 12 0 22',1.9,hi)}
    if(o.style=='curly')k.c([[28,46],[25,57],[30,67],[40,64],[50,68],[60,64],[70,67],[75,57],[72,46],[36,54],[50,55],[64,54],[43,44],[57,44],[32,34],[46,32],[60,32],[69,35]],H,7.500);
    if(o.style=='ringlets')k.c([[27,42],[24,52],[32,60],[43,62],[55,62],[67,60],[76,52],[73,42],[37,50],[50,52],[63,50],[43,40],[57,40],[34,31],[48,28],[62,30]],H,7.500);
    if(o.style=='pony'){k.p('M43 32q7 -5 14 0q9 22 -4 40q-3 2 -6 0q-13 -18 -4 -40z',H,3);k.e(50,31,7,3.600,'#ff6f9f',1);k.s('M32 34q6 -10 14 -8M68 34q-6 -10 -14 -8M47 42q-3 12 1 24',1.9,hi)}
    if(o.style=='short'||o.style=='swept')k.s('M36 30q-3 12 1 24M46 26q-2 14 0 32M56 26q2 14 0 32M65 31q3 12 -1 22',1.9,hi);
    g.restore();return}
  const m=side?33:50;
  k.e(side?43:50,44,side?20:22,19,o.skin,3);
  if(o.style!='long'&&o.style!='curly'&&o.style!='ringlets')for(const x of side?[62]:[26,74])k.e(x,46,4.400,5.200,o.skin,1);
  const M=beat?`M${m-3.500} 58a3.500 4 0 1 0 7 0a3.500 4 0 1 0 -7 0z`:'';
  // soft cheeks
  for(const x of side?[38]:[34,66])k.o(x,53,4.200,2.700,'#ff8f8a55');
  if(o.beard){k.p(side?'M58 43q4 17 -4 26q-12 11 -25 3q-8 -6 -6 -18q10 -7 18 -2q11 2 17 -9z':'M28 47q-3 17 6 25q16 12 32 0q9 -8 6 -25q-4 8 -12 6q-10 -4 -20 0q-8 2 -12 -6z',o.beard,5);if(beat)k.p(M,'#a8324a',0);else k.p(`M${m-8} 57q8 3 16 0q-1 7.500 -8 7.500q-7 0 -8 -7.500z`,'#fff',0);for(const x of side?[30,38,47]:[36,45,55,64])k.s(`M${x} ${x%2?69:67}q1 2.500 0 4.500`,1.600,shade(o.beard,-.25))}
  const joy=pose=='cheer'||laugh||flop||(o.joy&&wave);
  for(const x of side?[33]:[41,59]){
    if(flop)k.s(`M${x} 45q2 -2 2.500 .8q-.5 3.500 -3.500 2.800q-3.500 -1.500 -2.500 -4.500q1.500 -3.500 5.500 -2.800q4 1.500 3.500 5.500`,1.900);
    else if(joy)k.s(`M${x-5} 46.500q5 -6.500 10 0`,2.700);
    else if(pose=='blink')k.s(`M${x-4.500} 45q4.500 4 9 0`,2.300);
    else{k.o(x,45,3.800,5.300,INK);k.o(x,46.700,2.600,2.900,'#4a3070');k.o(x-1,43,1.700,2,'#fff');k.o(x+1.300,47,.8,.95,'#ffffffcc');
      if(o.lips)k.s(side?`M${x-3} 40.500l-3 -1.800`:x<50?`M${x-3} 40.500l-3 -1.800`:`M${x+3} 40.500l3 -1.800`,1.900)}}
  if(beat&&!o.beard)k.p(M,'#a8324a',0);
  else if((joy||o.joy)&&!o.beard){k.p(`M${m-8} 53q8 3 16 0q-1 9 -8 9q-7 0 -8 -9z`,'#a8324a',0);k.f(`M${m-6} 54.300q6 1.800 12 0l-.8 2.700q-5.200 1.300 -10.400 0z`,'#fff')}
  else if(o.beard);
  else if(o.lips){k.p(`M${m-7} 54q7 2.500 14 0q-1.500 6 -7 6q-5.500 0 -7 -6z`,'#fff',0);}
  else k.s(`M${m-6} 54q6 6 12 0`,2.200);
  if(o.glasses){const R=x=>{k.o(x,45,8,7,'#dff3ff44');g.strokeStyle=INK;g.lineWidth=2.300;g.beginPath();g.ellipse(x,45,8.400,7.300,0,0,7);g.stroke()};
    if(side){R(33);k.s('M41 44h17',2.200)}else{R(40.500);R(59.500);k.s('M48.800 44q1.200 -1.300 2.400 0M32 43l-4 -1M68 43l4 -1',2.200)}}
  // hair in front
  if(o.style=='long'){
    if(side){k.p('M24 37q2 -20 26 -21q24 1 27 24q1 16 -2 30q-6 6 -11 2q3 -14 -3 -26q-5 -8 -6 -14q-16 -3 -31 5z',H,3);k.s('M58 24q10 8 10 24q1 10 -1 18',1.900,hi)}
    else{k.p('M56 19q-13 2 -20 13q-6 7 -7 15q0 9 4 15q2 8 -2 13q-8 -2 -9 -10q-2 -14 0 -29q5 -21 28 -21z',H,3);k.p('M54 16q21 1 24 20q2 15 0 29q-1 8 -9 10q-4 -5 -2 -13q4 -6 4 -15q-2 -9 -8 -15q-5 -6 -9 -13z',H,3);k.s('M45 20q-13 6 -17 18M63 22q8 6 10 16M25.5 50q0 9 2 16M74.5 50q0 9 -2 16',1.900,hi)}}
  if(o.style=='curly')k.c(side?[[29,32],[37,26],[47,24],[57,28],[63,36],[67,46],[69,56],[70,33],[64,22],[53,17],[41,18]]:[[28,40],[31,31],[38,25],[46,22],[72,40],[70,31],[63,25],[55,20],[47,17],[37,20],[64,19]],H,6.300);
  if(o.style=='ringlets')k.c(side?[[28,31],[36,29],[45,31],[54,32],[61,38],[66,47],[70,34],[65,23],[54,17],[42,17],[33,22],[49,24]]:[[27,38],[31,30],[40,29],[49,31],[58,29],[67,30],[73,38],[71,24],[62,17],[51,14],[40,16],[30,22],[46,22],[58,22]],H,6.300);
  if(o.style=='pony'){if(side){k.p('M24 37q2 -21 26 -22q22 1 26 22q-3 8 -10 8q-3 -11 -12 -15q-14 0 -30 7z',H,3);k.e(72,29,3.600,5,'#ff6f9f',1)}
    else{k.p('M26 42q-1 -26 24 -27q25 1 24 27q-4 -12 -16 -18q-8 8 -21 9q-7 2 -11 9z',H,3);k.e(72,24,4.600,4.600,'#ff6f9f',1);k.s('M36 24q8 -6 18 -4',1.900,hi);k.s('M28 44q-1 6 1 11M72 44q1 6 -1 11',2,H)}}
  if(o.style=='short'){if(side){k.p('M24 36q0 -20 26 -21q24 1 27 23q-2 8 -8 9l-4 -7q-3 -4 -5 -7l-5 4l-4 -4l-6 4l-5 -4l-6 4l-4 -4z',H,3);k.s('M36 22q8 -4 18 -1M62 26q6 5 8 12',1.900,hi)}
    else{k.p('M25 42q-3 -26 25 -27q28 1 25 27l-4 -7l-5 -3l-5 4l-5 -5l-6 5l-6 -5l-6 5l-5 -4l-4 3z',H,3);k.s('M35 24q8 -6 18 -4M62 22q5 2 7 7',1.900,hi)}}
  if(o.style=='swept'){if(side){k.p('M26 33q-3 -10 4 -17q-1 -3 1 -6q9 2 20 2q24 1 25 26q-2 9 -9 9q-1 -11 -8 -17q-14 3 -33 3z',H,3);k.s('M33 17q9 4 20 2M40 25q10 0 17 -3',1.900,hi)}
    else{k.p('M26 42q-3 -18 5 -26q3 -6 9 -5q5 -6 14 -3q9 -1 13 6q9 9 7 28q-4 -5 -5 -12q-9 -3 -19 -3q-11 0 -19 3q-1 7 -5 12z',H,3);k.s('M37 23q1 -6 6 -8M48 22q1 -7 7 -9M60 23q2 -5 0 -9',1.900,hi)}}
  if(jump||block||beat)for(const x of side?[33]:[41,59]){const q=side||x<50?1:-1;k.s(beat?`M${x-4.500*q} 38.500l${8*q} -3.500`:`M${x-4.500*q} 35.500l${8.500*q} 3`,2.400)}
  if(beat&&!side)for(const q of[-1,1]){const X=x=>50+q*x;k.l(`M${X(20)} 68Q${X(38)} 58 ${X(28)} 36`,7,o.tee?o.skin:o.top);k.e(X(25.500),31,5,4.600,o.skin,1);if(o.tee)k.l(`M${X(19)} 68L${X(26.500)} 62.500`,9,o.top)}
  if(laugh){const T='#7fd4ff';if(side)k.o(22,47,2,3,T);else{k.o(26,49,2.200,3.200,T);k.o(74,49,2.200,3.200,T)}}
  if(o.ring&&!side)for(const x of[30,70]){k.o(x,58.500,1.900,1.900,'#ffcf3f')}
  g.restore()}
function draw(g,id,dir='down',f=0,pose='',ow=2.5){g.save();g.translate(6,9);g.scale(.88,.9);person(pen(g,ow),CAST[id],dir,f,pose);g.restore()}
const cache={};
function sprite(id,px,dir='down',f=0,pose=''){px=Math.max(8,px|0);const K=[id,px,dir,f,pose].join('|');if(!cache[K]){const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d');g.scale(px/100,px/100);draw(g,id,dir,f,pose,px<80?3.1:2.5);cache[K]=c}return cache[K]}
return{CAST,draw,sprite}})();
