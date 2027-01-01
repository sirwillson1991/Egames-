// Bold-outline cartoon kit and the cast. E and Nate Daddy keep their approved faces; the soccer bodies are jointed so they can kick, dive and dance.
const INK='#231a3a';
const shade=(h,k)=>{if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1,7),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))).toString(16).padStart(2,'0')).join('')};
const rnd=(x,y=0)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function Kit(g,ow=2.6){
  const el=(x,y,a,b,r=0)=>{const p=new Path2D;p.ellipse(x,y,a,b,r,0,7);return p};
  const solid=(p,c,s=3)=>{g.save();g.clip(p);g.fillStyle=shade(c,-.26);g.fill(p);g.translate(-s*.55,-s);g.fillStyle=c;g.fill(p);g.restore();g.strokeStyle=INK;g.lineWidth=ow;g.lineJoin=g.lineCap='round';g.stroke(p)};
  return{g,
    e(x,y,a,b,c,r,s){solid(el(x,y,a,b,r),c,s??Math.min(a,b)*.3)},
    p(d,c,s){solid(new Path2D(d),c,s)},
    o(x,y,a,b,c,r){g.fillStyle=c;g.fill(el(x,y,a,b,r))},
    f(d,c){g.fillStyle=c;g.fill(new Path2D(d))},
    l(d,w,c){const p=new Path2D(d);g.lineCap=g.lineJoin='round';if(w>ow){g.strokeStyle=INK;g.lineWidth=w+ow*2;g.stroke(p)}g.strokeStyle=c;g.lineWidth=w;g.stroke(p);if(w>7){g.save();g.translate(w*.16,w*.1);g.globalAlpha=.0;g.restore()}},
    s(d,w=ow,c=INK){const p=new Path2D(d);g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke(p)},
    eye(x,y,r,c='#3a2a66'){this.o(x,y,r*.82,r*1.15,INK);this.o(x,y+r*.35,r*.56,r*.62,c);this.o(x-r*.22,y-r*.42,r*.36,r*.42,'#fff');this.o(x+r*.28,y+r*.45,r*.17,r*.2,'#ffffffcc')}}}

const WHO={
 e:{skin:'#ffd9bd',coat:'#2b4fa8',hair:'#4a2e22',curls:1,beanie:'#a9adb8',freckles:1,stripe:1,shorts:'#f4f6ff',sock:'#e3424a',boot:'#ff9a1f',num:'10'},
 nate:{skin:'#f8c9a6',coat:'#39405e',hair:'#5a3424',cap:'#262631',glasses:1,ears:1,full:'#b4562b',shorts:'#262a40',sock:'#3fbf6a',boot:'#3fbf6a',num:'1',big:1},
 tilly:{skin:'#c98a5c',coat:'#ffd23f',hair:'#3a2030',pony:1,band:'#ff5f8a',shorts:'#2a2f55',sock:'#ffd23f',boot:'#ff5f8a',num:'1',glove:'#ff5f8a'},
 blaze:{skin:'#8f5a3c',coat:'#2a2138',hair:'#ff7a1f',mohawk:1,ears:1,shorts:'#1c1628',sock:'#ff7a1f',boot:'#ffd23f',num:'1',glove:'#ffb01f',brow:1},
 knight:{skin:'#f2cda8',coat:'#8060d8',hair:'#8a5a30',helm:1,shorts:'#4b3a8a',sock:'#cfd6ea',boot:'#8f97b5',num:'1',glove:'#cfd6ea'},
 yeti:{skin:'#8fd0f0',coat:'#1f9fb0',hair:'#f2f8ff',yeti:1,fur:'#eef6ff',shorts:'#177a8a',sock:'#eef6ff',boot:'#eef6ff',num:'1',glove:'#eef6ff',big:1},
 robo:{skin:'#c9d2ea',coat:'#ff4f9a',hair:'#8a94b8',robo:1,metal:'#aab4d6',shorts:'#3c2f78',sock:'#aab4d6',boot:'#59e0ff',num:'9',glove:'#59e0ff'}};

// the approved head, in a 100x100 box centred on (50,40)
function head(k,o,up,face){const g=k.g;
  const C=(L,r,n=1)=>{for(const[x,y]of L)k.o(x,y,r+2.4,r+2.4,INK);for(const[x,y]of L)k.o(x,y,r,r,o.hair);if(n)for(const[x,y]of L)k.s(`M${x-r*.5} ${y+r*.1}q${r*.3} ${-r*.9} ${r} ${-r*.3}`,1.7,shade(o.hair,.3))};
  if(o.robo){k.l('M50 16v-12',3,o.hair);k.e(50,3,5,5,'#ff4f9a');k.p('M22 24q0 -8 8 -8h40q8 0 8 8v32q0 9 -9 9h-38q-9 0 -9 -9z',o.skin,7);k.e(20,42,5,9,'#ff4f9a');k.e(80,42,5,9,'#ff4f9a');
    if(up){k.s('M36 30h28M36 38h28M36 46h28',3,o.hair)}else{k.p('M29 27h42q4 0 4 4v20q0 5 -5 5h-40q-5 0 -5 -5v-20q0 -4 4 -4z','#1b1838',0);const c='#59f0ff';if(face=='sad')k.s('M36 42l8 -4M64 42l-8 -4M42 51q8 -5 16 0',3,c);else if(face=='yell')k.s('M35 40q4 -7 8 0M57 40q4 -7 8 0',3,c),k.o(50,49,6,4,c);else{k.o(40,39,4,5,c);k.o(60,39,4,5,c);k.s('M42 49h16',2.6,c)}}return}
  if(o.yeti){k.p('M24 26q-16 -4 -14 -20q8 8 20 10z','#ffe3a8',2);k.p('M76 26q16 -4 14 -20q-8 8 -20 10z','#ffe3a8',2);
    k.p('M50 8l8 5l9 -2l2 9l9 4l-3 9l6 8l-6 7l1 10l-10 2l-6 8l-10 -3l-10 3l-6 -8l-10 -2l1 -10l-6 -7l6 -8l-3 -9l9 -4l2 -9l9 2z',o.fur,6);
    if(!up)k.p('M50 27q20 -6 21 12q0 20 -21 20q-21 0 -21 -20q1 -18 21 -12z',o.skin,3)}
  else{
   if(o.pony)k.p(up?'M44 34q-6 34 6 40q12 -6 6 -40z':'M72 30q22 4 16 32q-10 -2 -18 -20z',o.hair,3);
   if(o.curls)C(up?[[33,57],[42,61],[50,62],[58,61],[67,57]]:[[33.5,58],[66.5,58]],4,0);
   k.e(50,40,o.curls?25:27,o.curls?23:25,o.hair);
   if(o.curls&&up)for(const[x,y]of[[36,44],[47,41],[58,44],[42,52],[54,53],[66,50]])k.s(`M${x-3} ${y}q2 -6 7 -2`,1.8,shade(o.hair,.3));
   if(o.curls&&!up){k.e(26.5,46,4.5,5,o.skin,0,1);k.e(73.5,46,4.5,5,o.skin,0,1)}
   if(!up){k.e(50,44,22,19,o.skin,0,3);if(o.ears){k.e(25,46,4.5,5,o.skin,0,1);k.e(75,46,4.5,5,o.skin,0,1)}}}
  if(!up){
    if(face=='joy'||face=='yell'&&!o.glasses){k.s('M36 46q5 -7 10 0M54 46q5 -7 10 0',3)}
    else if(face=='sad'){k.eye(41,46,4);k.eye(59,46,4);k.s('M34 39l9 -3M66 39l-9 -3',2.4)}
    else{k.eye(41,45,4.6);k.eye(59,45,4.6);if(face=='focus'||o.brow)k.s('M34 37l11 3M66 37l-11 3',3)}
    if(o.full){k.p('M28.500 50q-2 13 6 19q15 9 31 0q8 -6 6 -19q-4 7 -12 6q-9 -4 -19 0q-8 1 -12 -6z',o.full,5);
      if(face=='sad')k.s('M44 62q6 -4 12 0',2.4);else if(face=='yell'||face=='joy')k.p('M41 57q9 3 18 0q-1 12 -9 12q-8 0 -9 -12z','#7a2030',0),k.f('M43 58.500q7 2 14 0l-.5 2.500q-6.500 1.500 -13 0z','#fff');else k.p('M43 58q7 3 14 0q-1 6 -7 6q-6 0 -7 -6z','#fff',0);
      for(const x of[37,63])k.s(`M${x} 65q1 3 0 5`,1.6,shade(o.full,-.25))}
    if(o.glasses){for(const x of[40.5,59.5]){k.o(x,45,8,7.4,'#dff3ff55');g.strokeStyle=INK;g.lineWidth=2.8;g.beginPath();g.ellipse(x,45,8.4,7.8,0,0,7);g.stroke()}k.s('M48.500 44q1.500 -1.500 3 0M32 43l-5 -1M68 43l5 -1',2.4)}
    if(!o.full){if(face=='yell'||face=='joy')k.p('M41 51q9 2 18 0q-1 11 -9 11q-8 0 -9 -11z','#7a2030',0),k.o(50,59.5,4,2.2,'#ff7a8a');else if(face=='sad')k.s('M44 57q6 -5 12 0',2.4);else if(face=='ooh')k.o(50,56,3.6,4.4,'#7a2030');else k.s('M44 54q6 6 12 0',2.2)}
    if(o.yeti&&face!='ooh')k.p('M43 54.500l2 5l2.500 -4.500zM57 54.500l-2 5l-2.500 -4.500z','#fff',0);
    if(o.freckles)for(const[x,y]of[[33,53],[37,55.5],[38,51.5],[62,51.5],[63,55.5],[67,53]])k.o(x,y,1.15,1.15,'#c98a62');
    if(o.curls&&o.beanie)C([[33,33],[41,35],[49,33],[58,34]],4.6);
    else if(!o.curls&&!o.cap&&!o.yeti&&!o.helm&&!o.mohawk&&!o.bald)k.p('M28 36q4 -16 22 -16q20 0 22 16q-10 -8 -18 -4q-12 -4 -26 4z',o.hair,2)}
  if(o.mohawk)k.p('M34 24q-6 -10 2 -18q2 6 6 6q-2 -12 8 -18q0 9 6 12q2 -6 8 -6q6 12 0 24q-15 -7 -30 0z',o.hair,4),k.f('M44 20q0 -10 6 -14q2 8 8 12q-2 4 -14 2z','#ffd23f');
  if(o.band)k.p('M23.500 31q26 -9 53 0v7q-27 -8 -53 0z',o.band,2);
  if(o.helm){k.p('M50 8q-4 -14 12 -18q16 -2 22 12q-14 -4 -22 8z','#ff4f6a',3);if(up)k.p('M22 62q-4 -56 28 -56q32 0 28 56q-28 8 -56 0z','#cfd6ea',8);else{k.p('M22 62q-4 -56 28 -56q32 0 28 56l-9 3q3 -14 1 -28l-18 -2l-2 10l-2 -10l-18 2q-2 14 1 28z','#cfd6ea',6);k.s('M50 8v22',3,'#9aa4c4')}for(const x of[30,70])k.o(x,24,1.8,1.8,'#7a84a8')}
  if(o.beanie){k.p('M25 30q0 -26 25 -26q25 0 25 26z',o.beanie,6);k.s('M38 9q-4 9 -4 16M50 6v19M62 9q4 9 4 16',2,shade(o.beanie,-.22));k.p('M23 25q27 -7 54 0q3 5 0 10q-27 -7 -54 0q-3 -5 0 -10z',shade(o.beanie,.14),2);k.s('M31 25v6M39 23.500v6M50 23v6M61 23.500v6M69 25v6',1.8,shade(o.beanie,-.18))}
  if(o.cap){k.p('M25 33q-1 -27 25 -28q26 1 25 28q-25 -6 -50 0z',o.cap,6);k.s('M50 6v22M37 10q-5 8 -5 18M63 10q5 8 5 18',1.6,shade(o.cap,.22));k.e(50,5,3,2,o.cap,0,0);if(!up)k.p('M25 30q25 -10 50 0q5 5 1 8q-26 -8 -52 0q-4 -3 1 -8z',shade(o.cap,.1),2);else k.p('M40 28q10 -6 20 0l-1 5q-9 -3 -18 0z',o.skin,0)}}

// poses: joint angles in radians, 0 hangs straight down, + swings to the right of the picture. [upper, lower]
const POSE={
 idle:{la:[-.35,-.15],ra:[.35,.15],ll:[-.12,0],rl:[.12,0]},
 hips:{la:[-.9,.9],ra:[.9,-.9],ll:[-.25,-.05],rl:[.25,.05],face:'focus'},
 wind:{la:[-1.5,-1.9],ra:[1.1,.6],ll:[-.1,.12],rl:[.75,1.9],lean:-.13,face:'focus'},
 strike:{la:[-1.9,-2.2],ra:[.7,.2],ll:[-.2,.05],rl:[.35,.1],lean:-.06,face:'focus'},
 follow:{la:[-1.2,-.7],ra:[1.7,2.1],ll:[-.12,0],rl:[-.5,-1.05],lean:.1,y:5,as:1.05,face:'yell'},
 watch:{la:[-.9,-2.4],ra:[.9,2.4],ll:[-.2,0],rl:[.2,0],face:'ooh'},
 joy1:{la:[-2.5,-2.8],ra:[2.5,2.8],ll:[-.5,.5],rl:[.5,-.5],y:16,as:1.25,face:'joy'},
 joy2:{la:[-2.3,-3.0],ra:[2.3,3.0],ll:[-.25,0],rl:[.25,0],as:1.25,face:'joy'},
 dance1:{la:[-2.6,-3.3],ra:[1,-.8],ll:[-.5,-.2],rl:[.15,.1],lean:-.14,as:1.15,face:'joy'},
 dance2:{la:[-1,.8],ra:[2.6,3.3],ll:[-.15,-.1],rl:[.5,.2],lean:.14,as:1.15,face:'joy'},
 sad:{la:[-2.0,2.5],ra:[2.0,-2.5],ll:[-.15,0],rl:[.15,0],hy:3,as:1.15,face:'sad'},
 ready:{la:[-1.1,-1.7],ra:[1.1,1.7],ll:[-.55,.15],rl:[.55,-.15],y:-5,as:1.25,face:'focus'},
 ready2:{la:[-1.25,-1.9],ra:[1.25,1.9],ll:[-.5,.1],rl:[.5,-.1],y:-2,as:1.25,face:'focus'},
 dive:{la:[-2.75,-3.05],ra:[2.75,3.05],ll:[-.25,-.55],rl:[.3,.0],as:1.95,y:4,face:'yell'},
 up:{la:[-2.85,-3.1],ra:[2.85,3.1],ll:[-.2,.25],rl:[.2,-.25],as:1.95,y:10,face:'yell'},
 hug:{la:[-.5,1.9],ra:[.5,-1.9],ll:[-.3,.1],rl:[.3,-.1],as:1.1,face:'joy'},
 guard:{la:[-.25,.95],ra:[.25,-.95],ll:[-.1,0],rl:[.1,0],face:'focus'},
 jump:{la:[-.25,.95],ra:[.25,-.95],ll:[-.25,.5],rl:[.25,-.5],face:'ooh'},
 ouch:{la:[-1.9,-2.5],ra:[1.9,2.5],ll:[-.3,.2],rl:[.3,-.2],lean:.12,face:'sad'}};
const mixPose=(a,b,t)=>{const A=POSE[a],B=POSE[b],m=(x=0,y=0)=>x+(y-x)*t,r={};for(const j of['la','ra','ll','rl'])r[j]=[m(A[j][0],B[j][0]),m(A[j][1],B[j][1])];for(const j of['lean','y','hy'])r[j]=m(A[j],B[j]);r.as=m(A.as||1,B.as||1);r.face=t<.5?A.face:B.face;return r};
// box is 220 wide, 240 tall, feet on y=232
const PW=220,PH=240;
function player(k,o,P,up){const g=k.g,S=Math.sin,C=Math.cos;g.save();g.translate(110,232-(P.y||0));const big=o.big?1.12:1;
  const hipY=-50,shY=-94,lx=up?1:-1;g.save();
  const leg=(a,s)=>{const x=s*11,kx=x+S(a[0])*21,ky=hipY+C(a[0])*21,fx=kx+S(a[1])*19,fy=ky+C(a[1])*19;
    k.l(`M${x} ${hipY}L${kx} ${ky}L${fx} ${fy}`,10,o.skin);k.l(`M${kx+(fx-kx)*.25} ${ky+(fy-ky)*.25}L${fx} ${fy}`,11.5,o.sock);k.s(`M${kx+(fx-kx)*.3-5} ${ky+(fy-ky)*.3}h10`,2.4,shade(o.sock,.5));
    g.save();g.translate(fx,fy+3);g.rotate(-a[1]*.6);k.p(up?'M-8 -5q8 -5 16 0q3 10 0 12h-16q-3 -2 0 -12z':`M-8 -5q8 -4 16 0q5 9 2 12h-20q-3 -3 2 -12z`,o.boot,3);k.s('M-6 7.500v2.500M0 7.500v2.500M6 7.500v2.500',3);if(!up)k.s('M-3 -1h6M-3 2h6',1.6,'#fff');g.restore();
    k.l(`M${x} ${hipY}L${x+S(a[0])*12} ${hipY+C(a[0])*12}`,17,o.shorts)};
  // arms attach to the leaned torso
  const arm=(a,s)=>{const w=24*big,x=s*(w-3),L=17*(P.as||1),ex=x+S(a[0])*L,ey=shY+6+C(a[0])*L,hx=ex+S(a[1])*L*.95,hy=ey+C(a[1])*L*.95;
    const fur=o.yeti?o.fur:o.robo?o.metal:null;k.l(`M${x} ${shY+6}Q${ex} ${ey} ${hx} ${hy}`,fur?12:9,fur||(o.glove?o.coat:o.skin));
    const q=(t)=>[(1-t)*(1-t)*x+2*t*(1-t)*ex+t*t*hx,(1-t)*(1-t)*(shY+6)+2*t*(1-t)*ey+t*t*hy],m=q(.45);k.l(`M${x} ${shY+6}Q${(x+ex)/2} ${(shY+6+ey)/2} ${m[0]} ${m[1]}`,14,o.coat);
    if(o.stripe){const p=q(.3),n=q(.42),an=Math.atan2(n[1]-p[1],n[0]-p[0]);g.save();g.translate(p[0],p[1]);g.rotate(an);k.s('M0 -5.500v11',4.5,'#e3424a');k.s('M4.500 -5.500v11',2.6,'#fff');g.restore()}
    if(o.glove){const an=Math.atan2(hy-ey,hx-ex);g.save();g.translate(hx,hy);g.rotate(an+1.57);k.p('M-8 7q-3 -12 -1 -17q3 -4 5 -1q1 -6 4 -5q4 -1 4 5q3 -3 4 1q2 8 -1 17q-7 4 -15 0z',o.glove,3);k.s('M-3 -10v8M2 -11v8M6 -9v7',1.5);k.p('M-8 5h15v6h-15z',shade(o.glove,-.3),0);g.restore()}else k.e(hx,hy,6.5,6.5,o.skin,0,1.5)};
  const swap=up?-1:1; // the picture's left limb is the character's right when seen from the front
  leg(P.ll,-1);leg(P.rl,1);
  g.save();g.translate(0,hipY);g.rotate(P.lean||0);g.translate(0,-hipY);
  const w=24*big,front=Math.abs(P.la[0])<1.3&&!up&&Math.abs(P.la[1])>.7;
  if(!front){arm(P.la,-1);arm(P.ra,1)}
  k.p(`M${-w} ${shY+2}Q0 ${shY-9} ${w} ${shY+2}L${w-3} ${hipY+4}Q0 ${hipY+11} ${-w+3} ${hipY+4}z`,o.coat,5);
  if(o.trim){k.s(`M${-w+5} ${shY+14}Q0 ${shY+20} ${w-5} ${shY+14}`,5,o.trim)}
  if(o.stripe){k.f(`M${-w+3} ${hipY-7}Q0 ${hipY-1} ${w-3} ${hipY-7}v5Q0 ${hipY+5} ${-w+3} ${hipY-2}z`,'#e3424a');}
  if(o.num&&!(o.full&&!up)){g.font='900 25px "Lilita One",sans-serif';g.textAlign='center';g.lineJoin='round';g.lineWidth=5;g.strokeStyle=INK;const s=up?1:.62;g.save();g.translate(up?0:11,up?-60:-70);g.scale(s,s);g.strokeText(o.num,0,0);g.fillStyle='#fff';g.fillText(o.num,0,0);g.restore();if(!up&&!o.full){k.p('M-15 -84h10v7q-5 7 -10 0z',o.trim||'#ffcf3f',1)}}
  if(front){arm(P.la,-1);arm(P.ra,1)}
  g.save();g.translate(0,-146+(P.hy||0));g.scale(1.14*(o.big?1.08:1),1.14*(o.big?1.08:1));g.rotate((P.lean||0)*-.5);g.translate(-50,-14);head(k,o,up,P.face);g.restore();
  g.restore();g.restore();g.restore()}

// wall players and fans: many looks out of a few parts
const SK=['#ffd9bd','#f2c49a','#c98a5c','#8f5a3c','#e8b088'],HR=['#3a2030','#6a3a22','#e0a84a','#2a2438','#b4562b'];
function teammate(team,i){const o={skin:SK[(i*2+1)%5],coat:team.coat,trim:team.trim,hair:HR[(i*3)%5],shorts:team.shorts,sock:team.coat,boot:['#ff5f8a','#59e0ff','#ffd23f','#fff'][i%4],num:String(2+(i*3)%9),ears:1};
  if(team.kind=='knight')o.helm=1;else if(team.kind=='robo'){Object.assign(o,{robo:1,metal:'#aab4d6',skin:'#c9d2ea',hair:'#8a94b8'})}else if(team.kind=='yeti'&&i%2)Object.assign(o,{yeti:1,fur:'#eef6ff',skin:'#8fd0f0'});
  else if(i%4==1)o.pony=1;else if(i%4==2)o.band=team.trim;else if(i%4==3)o.mohawk=1;return o}
function fan(k,i,up,cols){const g=k.g,c=cols[i%cols.length],o={skin:SK[(i*3)%5],hair:HR[(i*2)%5],ears:i%3==0};
  if(i==0)Object.assign(o,WHO.e);else if(i==5)Object.assign(o,WHO.nate);else if(i%5==2)o.beanie=cols[(i+1)%cols.length];else if(i%5==3)o.pony=1;else if(i%5==4)o.cap=cols[(i+2)%cols.length];
  const A=i<1?'#2b4fa8':c;g.save();g.translate(0,26);
  if(up){k.l('M30 74Q14 50 18 22',12,A);k.l('M70 74Q86 50 82 22',12,A);k.e(18,14,7,7,o.skin);k.e(82,14,7,7,o.skin);if(i%3==1){k.p('M2 -22h96v24h-96z',cols[(i+1)%cols.length],3);k.s('M14 -10h72',5,'#fff')}}
  else{k.l('M28 76Q20 92 34 98',12,A);k.l('M72 76Q80 92 66 98',12,A)}
  k.p('M26 72q24 -12 48 0l4 40h-56z',A,4);if(i%2)k.p('M29 66q21 9 42 0l1 9q-22 9 -44 0z',cols[(i+1)%cols.length],2);
  head(k,o,false,up?'joy':i%4==1?'ooh':'');g.restore()}
