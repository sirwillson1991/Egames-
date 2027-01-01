// Bricks, ball, loot, boss faces. Sizes are in logical pixels (the screen is 360 wide); SC is the device scale.
let SC=2;
const U=15,BH=16,DX=4,DY=-4; // one stud wide, one brick high, and how far a brick goes back
const ART={};const clearArt=()=>{for(const k in ART)delete ART[k];for(const k in cache)delete cache[k]};
const mk=(key,w,h,fn)=>{if(ART[key])return ART[key];const c=document.createElement('canvas');c.width=Math.ceil(w*SC);c.height=Math.ceil(h*SC);const g=c.getContext('2d');g.scale(SC,SC);g.lineJoin=g.lineCap='round';fn(g);c.w=c.width/SC;c.h=c.height/SC;return ART[key]=c};
const path=(g,pts,c,st,lw=.8)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}};
const ell=(g,x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
const BOX=12,BOY=12; // padding around a brick sprite
// one toy brick: studs, top, side, moulded front
function brickArt(g,x,y,c,n,kind='',hurt=0,u=U,h=BH){const w=n*u,ln=shade(c,-.52),dx=DX*u/U,dy=DY*u/U;
  path(g,[[x,y],[x+dx,y+dy],[x+w+dx,y+dy],[x+w,y]],shade(c,.24),ln);
  path(g,[[x+w,y],[x+w+dx,y+dy],[x+w+dx,y+h+dy],[x+w,y+h]],shade(c,-.36),ln);
  for(let i=0;i<n;i++){const X=x+u*(i+.5)+dx/2,Y=y+dy/2+.2,rx=u*.31,ry=u*.12,hh=u*.24;
    g.fillStyle=shade(c,-.2);g.strokeStyle=ln;g.lineWidth=.8;g.beginPath();g.ellipse(X,Y,rx,ry,0,0,Math.PI);g.lineTo(X-rx,Y-hh);g.ellipse(X,Y-hh,rx,ry,0,Math.PI,0);g.closePath();g.fill();g.stroke();
    g.fillStyle=shade(c,.1);g.fillRect(X-rx+.6,Y-hh,rx*.7,hh);ell(g,X,Y-hh,rx,ry,shade(c,.42));g.beginPath();g.ellipse(X,Y-hh,rx,ry,0,0,7);g.stroke()}
  let G=g.createLinearGradient(0,y,0,y+h);G.addColorStop(0,shade(c,.1));G.addColorStop(.55,c);G.addColorStop(1,shade(c,-.16));
  g.fillStyle=G;g.fillRect(x,y,w,h);
  g.fillStyle=shade(c,.5);g.fillRect(x+1,y+.9,w-2,1.3);g.fillStyle=shade(c,.3);g.fillRect(x+.9,y+1,1.4,h-3);
  g.fillStyle=shade(c,-.3);g.fillRect(x+1,y+h-2.6,w-2,2);g.fillStyle=shade(c,-.2);g.fillRect(x+w-2,y+2,1.3,h-4);
  g.fillStyle='#ffffff55';g.beginPath();g.roundRect(x+3.2,y+3.4,Math.min(6,w*.3),2,1);g.fill();
  if(kind=='S'){g.fillStyle='#ffffff50';path(g,[[x+w*.3,y+1],[x+w*.45,y+1],[x+w*.3,y+h-2],[x+w*.15,y+h-2]],'#ffffff60');for(const[a,b]of[[3.5,4],[w-4,4],[3.5,h-5],[w-4,h-5]]){ell(g,x+a,y+b,1.5,1.5,ln);ell(g,x+a-.3,y+b-.4,.9,.9,'#fff')}}
  if(kind=='G'){for(const[a,b,r]of[[w*.3,h*.55,3.2],[w*.72,h*.42,2.2]])star(g,x+a,y+b,r,'#fff')}
  if(kind=='Q'){g.font='900 '+h*.86+'px "Lilita One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='#2b1560';g.strokeText('?',x+w/2,y+h*.55);g.fillStyle='#fff';g.fillText('?',x+w/2,y+h*.55)}
  if(kind=='T'){g.fillStyle='#231a3a';g.fillRect(x+1,y+4,w-2,h-8);for(let i=0;i<w/5;i++){g.save();g.beginPath();g.rect(x+1,y+4,w-2,h-8);g.clip();path(g,[[x+i*10,y+h-4],[x+i*10+4,y+4],[x+i*10+9,y+4],[x+i*10+5,y+h-4]],'#ffcf2a');g.restore()}ell(g,x+w/2,y+h/2,5.4,5.4,'#231a3a');ell(g,x+w/2,y+h/2,4,4,'#ff5a2a');ell(g,x+w/2-1,y+h/2-1,1.7,1.7,'#fff2a0')}
  if(kind=='B'){const X=x+w/2,Y=y+h/2;const hex=(r,c,o)=>{const p=[];for(let i=0;i<6;i++)p.push([X+Math.cos(i*1.0472+hurt*.5)*r,Y+Math.sin(i*1.0472+hurt*.5)*r]);path(g,p,c,o,1.2)};
    hex(7.6,'#a8590a',INK);g.translate(-.5,-1);hex(6.6,'#ffc21f','#a8590a');hex(4.4,'#ffe98a');g.translate(.5,1);g.save();g.translate(X-.5,Y-1);g.rotate(hurt*.5+.5);g.fillStyle='#8a4a08';g.fillRect(-3.4,-.9,6.8,1.8);g.fillRect(-.9,-3.4,1.8,6.8);g.restore()}
  if(hurt&&kind!='B'){g.strokeStyle=INK;g.lineWidth=1.2;g.beginPath();g.moveTo(x+w*.5,y+1);g.lineTo(x+w*.42,y+h*.4);g.lineTo(x+w*.58,y+h*.6);g.lineTo(x+w*.48,y+h-2);g.moveTo(x+w*.42,y+h*.4);g.lineTo(x+w*.2,y+h*.55);g.moveTo(x+w*.58,y+h*.6);g.lineTo(x+w*.82,y+h*.45);g.stroke()}}
const KC={S:'#8fa0bd',G:'#ffc61f',Q:'#b04af0',T:'#e23b2b',B:'#6d7696'};
const brickSpr=(c,n,kind='',hurt=0)=>mk('b'+c+n+kind+hurt,n*U+BOX*2,BH+BOY*2,g=>brickArt(g,BOX,BOY,c,n,kind,hurt));
const inkSpr=n=>mk('ink'+n,n*U+BOX*2,BH+BOY*2,g=>{g.fillStyle=INK;g.strokeStyle=INK;g.lineWidth=4.4;g.beginPath();g.moveTo(BOX,BOY);g.lineTo(BOX+DX,BOY+DY-3);g.lineTo(BOX+n*U+DX,BOY+DY-3);g.lineTo(BOX+n*U+DX,BOY+DY+BH);g.lineTo(BOX+n*U,BOY+BH);g.lineTo(BOX,BOY+BH);g.closePath();g.fill();g.stroke()});
const whiteSpr=n=>mk('wh'+n,n*U+BOX*2,BH+BOY*2,g=>{g.fillStyle='#fff';g.fillRect(BOX,BOY,n*U,BH)});
function star(g,x,y,r,c,rot=0){g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+rot,q=i%2?r*.34:r*1.3;g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}g.fill()}
function star5(g,x,y,r,c,o,lw=3,rot=0){g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5+rot,q=i%2?r*.5:r;g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}g.closePath();g.lineJoin='round';if(o){g.strokeStyle=o;g.lineWidth=lw;g.stroke()}g.fillStyle=c;g.fill()}
const glow=(c,r=40)=>mk('gl'+c+r,r*2,r*2,g=>{const G=g.createRadialGradient(r,r,0,r,r,r);G.addColorStop(0,c);G.addColorStop(.35,c+'88');G.addColorStop(1,c+'00');g.fillStyle=G;g.fillRect(0,0,r*2,r*2)});
// little broken pieces: 1x1 brick, plate, stud
const bitSpr=(c,k)=>mk('bit'+c+k,24,24,g=>{if(k==0){g.fillStyle=INK;g.fillRect(4.5,5,13.5,13.5);brickArt(g,6,8,c,1,'',0,10,9)}else if(k==1){g.fillStyle=INK;g.fillRect(3,8,17,8);brickArt(g,4.5,10.5,c,2,'',0,7,4)}else{ell(g,12,13,5.4,4.4,INK);ell(g,12,13,4.2,3.2,shade(c,-.25));ell(g,12,11.4,4.2,2.6,shade(c,.3))}});
// ---- balls
const BALLS=[['Ruby','Ready from the start'],['Soccer ball','Beat Grumblegate'],['Dragon eye','Beat Scorchstack'],['Sea pearl','Beat Krakablock'],['Snow globe','Beat Yetiblock'],['Ringed planet','Beat Megabolt'],['King ball','Beat King Topple']];
const BALLC=['#ff5a4a','#ffffff','#ffb02a','#ffc4ee','#a9ecff','#ffa84a','#ffd84a'];
const ballSpr=(i,r=8)=>mk('ball'+i+r,r*2+10,r*2+10,g=>{const m=r+5;g.translate(m,m);g.scale(r/20,r/20);const k=Kit(g,3.6);
  if(i==1){k.e(0,0,19,19,'#f7f8ff',0,6);g.save();g.beginPath();g.arc(0,0,17.4,0,7);g.clip();k.f('M0 -8l8 6l-3 9h-10l-3 -9z',INK);k.f('M-20 -14l9 1l2 -8l-8 -6zM20 -14l-9 1l-2 -8l8 -6zM-20 8l7 3l0 9h-9zM20 8l-7 3l0 9h9z',INK);k.s('M0 -8v-10M8 -2l11 -6M5 7l7 8M-5 7l-7 8M-8 -2l-11 -6',2.4);g.restore()}
  else if(i==2){k.e(0,0,19,19,'#ffa51f',0,6);k.o(0,0,13,13,'#ffdf4a');k.f('M0 -16q8 16 0 32q-8 -16 0 -32z',INK);k.o(-7,-7,4,4,'#fff')}
  else if(i==3){k.e(0,0,19,19,'#ffd9f2',0,6);k.o(3,4,11,10,'#e9d4ff');k.o(5,6,6,5,'#c9f2ff');k.o(-7,-8,5,4,'#fff')}
  else if(i==4){k.e(0,0,19,19,'#9fe4ff',0,5);g.save();g.beginPath();g.arc(0,0,17.4,0,7);g.clip();k.f('M-20 6q20 -8 40 0v20h-40z','#fff');k.f('M0 -10l7 9h-4l6 9h-18l6 -9h-4z','#1f8068');for(const[a,b]of[[-11,-6],[10,-8],[-6,-13],[12,2],[-12,3]])k.o(a,b,1.8,1.8,'#fff');g.restore();k.o(-8,-10,4,3,'#ffffffcc')}
  else if(i==5){k.e(0,0,15,15,'#ff9a3a',0,5);g.save();g.beginPath();g.arc(0,0,13.6,0,7);g.clip();k.s('M-16 -5q16 6 32 -2M-16 4q16 6 32 -2',3.5,'#ffd08a');g.restore();k.s('M-14 4q-12 8 -4 8q16 0 34 -14q6 -8 -6 -5',4.5,INK);k.s('M-14 4q-12 8 -4 8q16 0 34 -14q6 -8 -6 -5',2.2,'#a9ecff')}
  else if(i==6){k.e(0,0,19,19,'#ffcf2a',0,6);k.p('M-11 7v-14l6 6l5 -9l5 9l6 -6v14z','#fff2a0',2);k.o(0,2,2.6,2.6,'#f0382f')}
  else{k.e(0,0,19,19,'#ff4a3d',0,7);k.o(-7,-8,6,4.5,'#ffd0c8',-.6);k.o(-9,-3,1.8,1.8,'#fff')}});
// ---- loot
const LOOT={multi:['#ff8a1f','Triple ball'],mega:['#f0382f','Mega ball'],wide:['#2f74ee','Wide shield'],blast:['#37b84c','Brick blasters'],seek:['#ffcf2a','Bolt seeker'],net:['#35c8f5','Safety wall'],heart:['#ff74b8','Extra heart'],mech:['#b04af0','Titan suit']};
const lootSpr=id=>mk('loot'+id,44,44,g=>{g.translate(22,22);g.scale(.42,.42);const k=Kit(g,4);const c=LOOT[id][0];
  k.p('M-34 -20h68q8 0 8 8v30q0 8 -8 8h-68q-8 0 -8 -8v-30q0 -8 8 -8z',c,9);for(const x of[-24,0,24])k.p(`M${x-8} -21v-7q8 -4 16 0v7z`,shade(c,.15),2);
  k.p('M-30 -12h60q5 0 5 5v22q0 5 -5 5h-60q-5 0 -5 -5v-22q0 -5 5 -5z','#fff8e2',0);
  if(id=='multi')for(const[x,y]of[[-15,9],[15,9],[0,-3]])k.e(x,y,8.5,8.5,'#ff4a3d');
  if(id=='mega'){k.flame(-12,17,18);k.flame(12,17,18);k.e(0,3,14,14,'#ff4a3d')}
  if(id=='wide'){k.p('M-18 0h36v9h-36z','#2f74ee',2);k.p('M-31 4l10 -9v18zM31 4l-10 -9v18z','#ffcf2a',1)}
  if(id=='blast'){for(const x of[-13,13]){k.p(`M${x-7} 16v-16h14v16z`,'#37b84c',3);k.p(`M${x-4} 0v-9h8v9z`,'#ffcf2a',1)}}
  if(id=='seek'){k.p('M0 -9l12 7v13l-12 7l-12 -7v-13z','#ffc21f',4);k.s('M-5 4h10M0 -1v10',3.4,'#8a4a08')}
  if(id=='net'){for(const[x,y,w]of[[-28,5,18],[-9,5,18],[10,5,18],[-19,-6,18],[0,-6,18]])k.p(`M${x} ${y}h${w}v10h-${w}z`,'#35c8f5',2)}
  if(id=='heart')k.p('M0 17q-24 -15 -15 -25q9 -6 15 3q6 -9 15 -3q9 10 -15 25z','#ff3d6a',4);
  if(id=='mech'){k.p('M-15 -9h30v19h-30z','#b04af0',4);k.p('M-10 -5h20v9h-20z','#9ff0ff',0);k.p('M-25 -4h9v13h-9zM16 -4h9v13h-9z','#ffcf2a',2)}});
const coinSpr=c=>mk('coin'+c,16,18,g=>{g.translate(8,10);const k=Kit(g,1.5);k.p('M-5.500 -3v4q5.500 4.500 11 0v-4z',c,1);k.e(0,-3,5.5,2.7,shade(c,.3),0,.2);k.o(-1.5,-3.6,1.8,.7,'#fff')});
const heartSpr=(on)=>mk('heart'+on,24,22,g=>{g.translate(12,11);g.scale(.85,.85);const k=Kit(g,2.4);k.p('M0 9.500q-15 -9 -9.500 -16q6 -5 9.500 2q3.500 -7 9.500 -2q5.500 7 -9.500 16z',on?'#ff3d55':'#5a5280',3);if(on)k.o(-5,-4,2.2,1.5,'#fff',-.5)});
// ---- the shield plate the hero holds up
function shieldArt(g,w,me,bend,hot){const c=me=='nate'?'#e8742a':'#2f74ee',t=me=='nate'?'#3fbf6a':'#f0382f',n=Math.round(w/12),u=w/n;g.save();
  const curve=x=>bend*Math.cos(x/w*Math.PI);
  g.fillStyle=INK;g.beginPath();g.roundRect(-w/2-4,-9,w+11,21,5);g.fill();
  for(let i=0;i<n;i++){const x=-w/2+i*u,e=i<1||i>=n-1;brickArt(g,x,-2+curve(x+u/2),e?'#ffcf2a':i==(n>>1)||i==((n-1)>>1)?'#f7f8ff':i%2?c:shade(c,.12),1,'',0,u,11)}
  if(hot){g.globalAlpha=hot;g.fillStyle='#fff';g.fillRect(-w/2,-4,w,13);g.globalAlpha=1}
  path(g,[[-w/2-1,2],[-w/2-13,-9],[-w/2-9,9]],t,INK,2);path(g,[[w/2+3,2],[w/2+15,-9],[w/2+11,9]],t,INK,2);g.restore()}
// titan suit, drawn behind and in front of the hero
const mechSpr=(f,me)=>mk('mech'+f+me,120,130,g=>{g.translate(10,15);const k=Kit(g,2.8),c=me=='nate'?'#e8742a':'#b04af0';const a=f==1?-5:0,b=f==2?-5:0;
  k.p(`M18 ${84+a}h22v24h-26v-8z`,'#6d7696',5);k.p(`M60 ${84+b}h22l4 16v8h-26z`,'#6d7696',5);
  k.l('M12 58Q-4 30 6 2',13,c);k.l('M88 58Q104 30 94 2',13,c);k.e(6,0,9,9,'#ffcf2a');k.e(94,0,9,9,'#ffcf2a');k.e(12,58,12,12,'#ffcf2a');k.e(88,58,12,12,'#ffcf2a');
  k.p('M16 44q34 -12 68 0l-4 44q-30 9 -60 0z',c,8);for(const x of[28,50,72])k.p(`M${x-6} 90v-5h12v5z`,'#ffcf2a',1);k.e(50,72,9,9,'#35f0ff');k.o(47,69,3,3,'#fff');k.p('M22 62h12v5h-12zM66 62h12v5h-12z','#fff2a0',0)});
// flying brick critter that carries loot
const bugSpr=(c,f)=>mk('bug'+c+f,52,44,g=>{g.translate(26,24);g.scale(.5,.5);const k=Kit(g,4);const w=f?-22:8;k.p(`M-16 -4L-46 ${w}L-38 ${w+22}L-14 10z`,shade(c,.45),5);k.p(`M16 -4L46 ${w}L38 ${w+22}L14 10z`,shade(c,.45),5);
  k.p('M-20 -18h40v38h-40z',c,8);for(const x of[-10,10])k.p(`M${x-7} -19v-7q7 -3 14 0v7z`,shade(c,.2),2);k.e(-9,-3,8,9,'#fff',0,0);k.e(9,-3,8,9,'#fff',0,0);k.o(-7,-1,4,5,INK);k.o(7,-1,4,5,INK);k.p('M-8 10h16l-3 5h-10z','#fff',0)});
// things bosses throw
const lobSpr=id=>mk('lob'+id,44,44,g=>{g.translate(22,22);const k=Kit(g,2.4);
  if(id=='rock'){k.p('M-13 -6l9 -8l13 3l5 11l-8 12l-14 0l-7 -9z','#8d94ab',6);k.p('M-5 -14l1 -4h7l1 5z','#aab2c8',1);k.s('M-4 0l5 4l-2 5',1.6)}
  if(id=='fire'){k.p('M0 15q-15 -2 -13 -15q5 4 6 -3q0 -10 9 -16q-1 9 6 12q5 3 4 9q-1 12 -12 13z','#ff6a1f',5);k.f('M0 12q-8 -2 -6 -9q5 1 6 -7q7 7 6 11q-1 5 -6 5z','#ffe45c')}
  if(id=='ink'){k.p('M0 -16q16 14 13 23q-4 9 -13 9q-9 0 -13 -9q-3 -9 13 -23z','#3b2a6c',6);k.o(-5,5,3,4,'#a58aff')}
  if(id=='snow'){k.e(0,0,14,14,'#eaf8ff',0,5);k.o(-5,-5,4,3,'#fff');k.s('M3 -3l4 2M-2 6l5 1',1.6,'#8fc4e8')}
  if(id=='bolt'){k.p('M4 -17l-15 19h9l-4 15l17 -20h-10z','#4affd8',3)}
  if(id=='skull'){k.p('M-12 -2q0 -13 12 -13q12 0 12 13q0 6 -5 8v7h-14v-7q-5 -2 -5 -8z','#f7f8ff',4);k.o(-5,-1,3.4,4,INK);k.o(5,-1,3.4,4,INK);k.s('M-3 8v5M1 8v5',1.5);k.o(-5,0,1.3,1.5,'#ff4ad0');k.o(5,0,1.3,1.5,'#ff4ad0')}});
// boss eyes and mouths sit on top of the bricks. px,py = where it looks, a = anger 0..1, open = mouth 0..1
function bossEye(g,x,y,px,py,a,c,blink,side){const k=Kit(g,2.6);g.save();g.translate(x,y);ell(g,0,1,15.5,14.5,INK);
  if(blink){ell(g,0,1,12.5,11.5,shade(c,-.45));k.s('M-11 2q11 8 22 0',3)}else{ell(g,0,1,13,12,'#fff');const d=Math.hypot(px,py)||1,q=Math.min(5,d/20);ell(g,px/d*q,1+py/d*q,8,8.5,c);ell(g,px/d*q*1.25,1+py/d*q*1.25,4.2,5.4,INK);ell(g,px/d*q-3,-3+py/d*q,2.4,2.4,'#fff')}
  g.rotate(side*(.18+a*.28));k.p('M-17 -16h34v9h-34z',shade(c,-.62),2);g.restore()}
function bossMouth(g,x,y,w,open,c){const h=5+open*19;g.save();g.translate(x,y);g.fillStyle=INK;g.beginPath();g.roundRect(-w-3,-h/2-3,w*2+6,h+6,8);g.fill();g.fillStyle=open>.3?c:'#5a1a34';g.beginPath();g.roundRect(-w,-h/2,w*2,h,6);g.fill();if(open>.3){ell(g,0,h*.15,w*.6,h*.3,'#fff8d0')}
  g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=1.4;const n=Math.max(4,Math.round(w*2/11)),q=w*2/n,th=Math.min(7,h*.5);for(let i=0;i<n;i++){path(g,[[-w+i*q+1,-h/2],[-w+i*q+q-1,-h/2],[-w+i*q+q/2,-h/2+th]],'#fff',INK,1);if(open>.3)path(g,[[-w+i*q+1,h/2],[-w+i*q+q-1,h/2],[-w+i*q+q/2,h/2-th]],'#fff',INK,1)}g.restore()}
// fancy lettering
function word(g,t,x,y,size,c='#fff',o=INK,lw=size*.24,al='center'){g.font=`${size}px "Lilita One",Nunito,sans-serif`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=o;g.lineWidth=lw;g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)}
const FONT={B:'xxx.,x..x,xxx.,x..x,xxx.',R:'xxx.,x..x,xxx.,x.x.,x..x',I:'xxx,.x.,.x.,.x.,xxx',C:'.xxx,x...,x...,x...,.xxx',K:'x..x,x.x.,xx..,x.x.,x..x',L:'x..,x..,x..,x..,xxx',T:'xxx,.x.,.x.,.x.,.x.',Z:'xxxx,..x.,.x..,x...,xxxx'};
// the title as a pile of bricks: [{x,y,n,c}] in studs
function logoBricks(){const out=[];[['BRICK',0,['#f0382f','#ff8a1f','#ffcf2a','#37b84c','#2f74ee']],['BLITZ',6.3,['#9252e0','#ff74b8','#35c8f5','#ffcf2a','#f0382f']]].forEach(([w,y0,cs])=>{let x=0;const wid=[...w].reduce((s,l)=>s+FONT[l].split(',')[0].length+1,-1),off=(22.6-wid)/2;[...w].forEach((l,i)=>{const R=FONT[l].split(',');R.forEach((r,y)=>{for(const m of r.matchAll(/x+/g)){let a=m.index,n=m[0].length;while(n>0){const q=n>3?2:n;out.push({x:off+x+a,y:y0+y,n:q,c:cs[i],l:i+(y0?5:0)});a+=q;n-=q}}});x+=R[0].length+1})});return out.sort((a,b)=>b.y-a.y||a.x-b.x)}
