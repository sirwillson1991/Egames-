// Vector drawing kit: every shape gets a base colour, one shadow edge and a dark outline (handheld "DS" look).
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#231a3a';
const shade=(h,k)=>{if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))).toString(16).padStart(2,'0')).join('')};
const rnd=(x,y=0)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const TYPES={fire:'#ff7a2f',water:'#2f9df0',leaf:'#4fb648',storm:'#ffc91f',stone:'#b58a62',night:'#8260d8'};
const BEATS={fire:'leaf',leaf:'water',water:'fire',stone:'storm',storm:'night',night:'stone'};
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
// cached sprites: fn draws in a 100x100 box
const cache={};
function sprite(id,fn,px,blink=0){const K=id+'|'+(px|0)+'|'+blink;if(!cache[K]){const c=document.createElement('canvas');c.width=c.height=Math.max(8,px|0);const g=c.getContext('2d');g.scale(c.width/100,c.width/100);fn(Kit(g,px<80?3.1:2.5,blink));cache[K]=c}return cache[K]}
