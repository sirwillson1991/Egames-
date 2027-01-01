// Vector drawing kit + the approved cartoon E and Nate Daddy (copied from wildling-board, unchanged art).
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#231a3a';
const shade=(h,k)=>{if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))).toString(16).padStart(2,'0')).join('')};
const rnd=(x,y=0)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function Kit(g,ow=2.6,blink=0){
  const el=(x,y,a,b,r=0)=>{const p=new Path2D;p.ellipse(x,y,a,b,r,0,7);return p};
  const solid=(p,c,s=3)=>{g.save();g.clip(p);g.fillStyle=shade(c,-.24);g.fill(p);g.translate(-s*.55,-s);g.fillStyle=c;g.fill(p);g.translate(0,0);g.restore();g.strokeStyle=INK;g.lineWidth=ow;g.lineJoin=g.lineCap='round';g.stroke(p)};
  const k={g,
    e(x,y,a,b,c,r,s){solid(el(x,y,a,b,r),c,s??Math.min(a,b)*.3)},
    p(d,c,s){solid(new Path2D(d),c,s)},
    o(x,y,a,b,c,r){g.fillStyle=c;g.fill(el(x,y,a,b,r))},
    f(d,c){g.fillStyle=c;g.fill(new Path2D(d))},
    l(d,w,c){const p=new Path2D(d);g.lineCap=g.lineJoin='round';if(w>ow){g.strokeStyle=INK;g.lineWidth=w+ow*2;g.stroke(p)}g.strokeStyle=c;g.lineWidth=w;g.stroke(p)},
    s(d,w=ow,c=INK){const p=new Path2D(d);g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke(p)},
    eye(x,y,r,c='#3a2a66'){if(blink){k.s(`M${x-r} ${y}q${r} ${r*.9} ${r*2} 0`,ow*.9);return}
      k.o(x,y,r*.82,r*1.15,INK);k.o(x,y+r*.35,r*.56,r*.62,c);k.o(x-r*.22,y-r*.42,r*.36,r*.42,'#fff');k.o(x+r*.28,y+r*.45,r*.17,r*.2,'#ffffffcc')},
    flame(x,y,s){k.p(`M${x} ${y}c${-s*.7} ${-s*.1} ${-s*.6} ${-s*.9} ${-s*.15} ${-s*1.5}c0 ${s*.35} ${s*.2} ${s*.4} ${s*.3} ${s*.15}c${s*.5} ${s*.5} ${s*.5} ${s*1.2} ${-s*.15} ${s*1.35}z`,'#ff8a24',s*.1);k.f(`M${x} ${y-s*.1}c${-s*.35} ${-s*.1} ${-s*.3} ${-s*.5} 0 ${-s*.8}c${s*.3} ${s*.3} ${s*.35} ${s*.7} 0 ${s*.8}z`,'#ffe45c')}};
  return k}
const WHO={
 hero:{skin:'#ffd9bd',coat:'#2b4fa8',hair:'#4a2e22',lamp:1,curls:1,beanie:'#a9adb8',freckles:1,stripe:1,pack:'#ff9a1f'},
 heroCurls:{skin:'#ffd9bd',coat:'#2b4fa8',hair:'#4a2e22',lamp:1,curls:1,freckles:1,stripe:1,pack:'#ff9a1f'},
 nate:{skin:'#f8c9a6',coat:'#39405e',hair:'#5a3424',cap:'#262631',glasses:1,ears:1,full:'#b4562b',pack:'#3fbf6a',lamp:1,big:1}};
function person(k,o,dir='down',f=0){const g=k.g;g.save();if(dir=='right'){g.translate(100,0);g.scale(-1,1)}
  const side=dir=='left'||dir=='right',up=dir=='up',a=f==1?-5:0,b=f==2?-5:0;g.translate(0,-2);
  if(o.staff&&!up)k.l('M88 40v56',4,'#8a5c38');
  k.p(`M34 ${84+a}h13v12h-15z`,'#5b3a2a',2);k.p(`M53 ${84+b}h13v12h-13z`,'#5b3a2a',2);
  if(o.pony)k.p(up?'M44 40q-4 30 6 34q10 -4 6 -34z':'M72 34q22 4 16 30q-10 -2 -18 -18z',o.hair,3);
  k.p(o.tall?'M28 62h44l6 28h-56z':'M31 62h38l5 26q-24 6 -48 0z',o.coat,4);
  if(!side){k.e(26,74+b*.5,6,9,o.coat);k.e(74,74+a*.5,6,9,o.coat)}else k.e(52+(f==1?6:f==2?-6:0),75,6.5,9,o.coat);
  if(o.stripe){const st=(x,y)=>{k.s(`M${x-5} ${y-2}h10`,4.4,'#e3424a');k.s(`M${x-5} ${y+1.5}h10`,2.6,'#fff')};if(!side){st(26,72+b*.5);st(74,72+a*.5)}else st(52+(f==1?6:f==2?-6:0),73)}
  if(o.pack){if(up){k.p('M35 60h30q5 14 2 28h-34q-3 -14 2 -28z',o.pack,4);k.p('M39 74h22v10h-22z','#ffb84d',1)}else if(side)k.p('M66 62q14 0 13 24h-12z',o.pack,3);else k.s('M37 62q3 10 0 20M63 62q-3 10 0 20',4.5,o.pack)}
  if(o.lamp&&!up){k.p('M12 76h12v14h-12z','#ffe45c',1);k.s('M12 76q6 -10 12 0',2.4)}
  const C=(L,r,n=1)=>{for(const[x,y]of L)k.o(x,y,r+2.4,r+2.4,INK);for(const[x,y]of L)k.o(x,y,r,r,o.hair);if(n)for(const[x,y]of L)k.s(`M${x-r*.5} ${y+r*.1}q${r*.3} ${-r*.9} ${r} ${-r*.3}`,1.7,shade(o.hair,.3))};
  if(o.curls)C(side?[[70,57],[74,50],[64,61]]:up?[[33,57],[42,61],[50,62],[58,61],[67,57]]:[[33.5,58],[66.5,58]],4,0);
  k.e(50,40,o.curls?25:27,o.curls?23:25,o.hood||o.hair);if(o.curls&&up)for(const[x,y]of[[36,44],[47,41],[58,44],[42,52],[54,53],[66,50]])k.s(`M${x-3} ${y}q2 -6 7 -2`,1.8,shade(o.hair,.3));if(o.curls&&!up&&!side){k.e(26.5,46,4.5,5,o.skin,0,1);k.e(73.5,46,4.5,5,o.skin,0,1)}
  if(!up){k.e(side?43:50,44,side?20:22,19,o.skin,0,3);
    if(side)k.eye(33,45,4.6);else{k.eye(41,45,4.6);k.eye(59,45,4.6)}
    if(o.curls&&side)k.e(60,46,4.5,5.5,o.skin,0,1);
    if(o.ears){if(side)k.e(61,46,4.5,5.5,o.skin,0,1);else{k.e(25,46,4.5,5,o.skin,0,1);k.e(75,46,4.5,5,o.skin,0,1)}}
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
  if(o.scarf)k.p(side?'M28 62q20 8 42 -1l1 8q-22 8 -43 2z':'M29 61q21 9 42 0l1 8q-22 9 -44 0z',o.scarf,2);if(0)k.p(up||side?'M64 66l10 14l-10 2l-6 -14z':'M58 66l8 15l-10 1l-4 -14z',o.scarf,2);
  g.restore()}
const TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=t=>t*t*(3-2*t);
// colour between two hexes, and a hex with alpha
const hx=h=>{const n=parseInt(h.slice(1,7),16);return[n>>16,n>>8&255,n&255]};
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')};
const al=(h,a)=>{const c=hx(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const SPR={};
// art drawn once at w x h units, scaled by q, then reused
function art(id,w,h,q,fn){const K=id+'@'+q.toFixed(2);if(!SPR[K]){const c=canvas(w*q,h*q),g=c.getContext('2d');g.scale(q,q);fn(g);c.u=w;c.v=h;SPR[K]=c}return SPR[K]}
// soft round light
const glow=c=>art('glow'+c,64,64,1,g=>{const G=g.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,al(c,1));G.addColorStop(.25,al(c,.55));G.addColorStop(1,al(c,0));g.fillStyle=G;g.fillRect(0,0,64,64)});
function seeded(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
