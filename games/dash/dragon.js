// The dragons. One articulated rig (wings, tail, neck, jaw all move) and six breeds.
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
