// The six sky realms: sky, parallax layers, ground and castle towers. All painted once into tiles, then scrolled.
const GH=600,GY=556; // world height, ground line
const REALMS=[
 {id:'sun',n:'Sunspire Keep',s:'Morning over the old kingdom',sky:['#2373dc','#63b9f7','#bfe9ff','#fff0c4'],haze:'#d8f0ff',mt:['#8fb0e6','#6c8cd0'],cap:'#ffffff',hill:['#7fd08a','#4fb06a','#2f8a58'],cas:['#fbf3e2','#cdbfd6','#3f7fe0','#2a56ae'],lit:'#ffe9a0',
  st:['#f4e6cc','#cfb6a6'],roof:'#2f74e0',trim:'#ffcf4a',win:'#ffe58a',ban:'#e0413e',shape:'cone',gr:['#7fd35c','#58b04a','#b07a4a','#8a5a38'],part:'petal',sun:1},
 {id:'moon',n:'Moonspell Academy',s:'Where wizards study past bedtime',sky:['#0d0a34','#2c2078','#6a3fae','#d884c6'],haze:'#8a5cc0',mt:['#4a3a92','#352a78'],cap:'#b9a4ee',hill:['#3a2c7e','#2b2066','#1d164c'],cas:['#6d5bb4','#43357f','#2b1f63','#1e154a'],lit:'#ffd45e',
  st:['#8f7cc8','#57468f'],roof:'#3a2a86',trim:'#ffd45e',win:'#ffe070',ban:'#3fb8a8',shape:'witch',gr:['#4a8f8a','#2f6a78','#3a2c66','#281e4c'],part:'candle',moon:1,stars:1},
 {id:'forge',n:'Emberforge',s:'Keep your tail out of the lava',sky:['#1d0618','#5a1026','#c6321f','#ffa03a'],haze:'#e0562a',mt:['#5c1a2e','#3c1024'],cap:'#ff8a2a',hill:['#4a1526','#330e1e','#210916'],cas:['#4a2436','#2a1222','#8a2a26','#5a1a1e'],lit:'#ffb02e',
  st:['#6a4a58','#3a2434'],roof:'#a8302a',trim:'#ff9a2e',win:'#ffc23e',ban:'#ff6a1f',shape:'crown',gr:['#ff9a2a','#ff5a1a','#4a2230','#2a1220'],part:'ember',lava:1,volcano:1},
 {id:'frost',n:'Frostfang Palace',s:'Lights dance over the ice',sky:['#0a2a62','#1f6aa8','#5fc4dc','#dcfff4'],haze:'#b4f0f4',mt:['#8fd0ea','#5a9cd0'],cap:'#ffffff',hill:['#c4ecf8','#98d2ec','#6cb0dc'],cas:['#e6fbff','#9ccdec','#58b6ea','#2f7cc4'],lit:'#fff6c0',
  st:['#d6f2fc','#8cbfe2'],roof:'#58c2f0',trim:'#ffffff',win:'#fff2a8',ban:'#8a5ae0',shape:'ice',gr:['#ffffff','#d2eefa','#9cc8e6','#74a4d0'],part:'snow',aurora:1,stars:1},
 {id:'storm',n:'Stormcrown Citadel',s:'Count the seconds after the flash',sky:['#080d24','#1c2850','#3f5580','#8fa8b4'],haze:'#5a7090',mt:['#33456c','#243254'],cap:'#7f97b8',hill:['#22345a','#182646','#101a34'],cas:['#4a5c80','#2c3a5c','#1f8a90','#14585e'],lit:'#7affea',
  st:['#7c8ca8','#45536f'],roof:'#1f8a90',trim:'#7affea',win:'#8affee',ban:'#e0b02a',shape:'rod',gr:['#3f7f9a','#2a5c7c','#1f3c5c','#14283f'],part:'rain',storm:1},
 {id:'star',n:'Starfall Palace',s:'The very top of the sky',sky:['#0c0636','#48178a','#c23aa6','#ffb08a'],haze:'#e070b8',mt:['#7a3ab0','#562690'],cap:'#ffd0f0',hill:['#f49ad0','#d870bc','#a84aa4'],cas:['#fff0d8','#e0a0c8','#ffc23a','#d8862a'],lit:'#fffbe0',
  st:['#fff2e0','#dba6c6'],roof:'#ffbf2e',trim:'#ffffff',win:'#a8f4ff',ban:'#7a3ae0',shape:'dome',gr:['#ffe0f2','#ffb4dc','#e07cc0','#b0509e'],part:'star',planet:1,stars:1,cloudsea:1}];

const vgrad=(g,y0,y1,cs)=>{const G=g.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>G.addColorStop(i/(cs.length-1),c));return G};
const poly=(g,c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()};
const disc=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
// seamless hill line: whole numbers of waves per tile
const wave=(x,T,o)=>o.reduce((s,[n,a,p])=>s+Math.sin(x/T*TAU*n+p)*a,0);

// ---- a grand castle for the horizon. c:[light,dark,roof,roofdark]
function bigCastle(g,x,y,s,R,seed,style){const r=seeded(seed),[L,D,F,FD]=R.cas,lit=R.lit;g.save();g.translate(x,y);g.scale(s,s);
  const tower=(x,w,h,up)=>{g.fillStyle=L;g.fillRect(x-w,-h,w*2,h+6);g.fillStyle=D;g.fillRect(x+w*.15,-h,w*.85,h+6);g.fillStyle=mix(L,D,.5);g.fillRect(x-w*.1,-h,w*.3,h+6);
    g.fillStyle=L;g.fillRect(x-w*1.28,-h-4,w*2.56,6);g.fillStyle=D;g.fillRect(x+w*.1,-h-4,w*1.18,6);
    const t=-h-4,k=w*1.45,H=w*up;
    if(style=='dome'){g.fillStyle=F;g.beginPath();g.moveTo(x-k*.8,t);g.bezierCurveTo(x-k*1.5,t-H*.5,x-k*.2,t-H*.6,x,t-H);g.bezierCurveTo(x+k*.2,t-H*.6,x+k*1.5,t-H*.5,x+k*.8,t);g.fill();g.fillStyle=FD;g.beginPath();g.moveTo(x+k*.2,t);g.bezierCurveTo(x+k*.5,t-H*.5,x+k*.1,t-H*.6,x,t-H);g.bezierCurveTo(x+k*.2,t-H*.6,x+k*1.5,t-H*.5,x+k*.8,t);g.fill()}
    else if(style=='crown'){for(let i=-1;i<=1;i++)poly(g,i>0?FD:F,[[x+i*k*.66-k*.33,t],[x+i*k*.8,t-H*(i?.5:.95)],[x+i*k*.66+k*.33,t]])}
    else{poly(g,F,[[x-k,t],[x+(style=='witch'?w*.5:0),t-H],[x+k,t]]);poly(g,FD,[[x+k*.12,t],[x+(style=='witch'?w*.5:0),t-H],[x+k,t]]);if(style=='ice')poly(g,'#ffffffb0',[[x-k*.7,t],[x,t-H],[x-k*.35,t]])}
    if(w>5){for(let yy=-h+9;yy<-6;yy+=13)if(r()<.62){g.fillStyle=lit;g.beginPath();g.roundRect(x-w*.35,yy,2.6,5,1.3);g.fill();if(r()<.5){g.beginPath();g.roundRect(x+w*.35,yy+4,2.4,4.5,1.2);g.fill()}}
      if(style!='crown'){g.strokeStyle=FD;g.lineWidth=.9;g.beginPath();g.moveTo(x+(style=='witch'?w*.5:0),t-H);g.lineTo(x+(style=='witch'?w*.5:0),t-H-8);g.stroke();poly(g,R.ban,[[x+(style=='witch'?w*.5:0),t-H-8],[x+9+(style=='witch'?w*.5:0),t-H-5.5],[x+(style=='witch'?w*.5:0),t-H-3]])}}};
  const wall=(a,b,h)=>{g.fillStyle=mix(L,D,.35);g.fillRect(a,-h,b-a,h+6);for(let i=a;i<b-3;i+=7)g.fillRect(i,-h-4,4,5);g.fillStyle=al(D,.6);g.fillRect(a,-h*.35,b-a,h*.35+6);for(let i=a+7;i<b-5;i+=12)if(r()<.6){g.fillStyle=lit;g.beginPath();g.roundRect(i,-h*.68,2.6,5,1.3);g.fill()}};
  const up=style=='dome'?3:style=='crown'?2.4:style=='ice'?5:3.6;
  tower(-26,6,120,up);tower(22,7,134,up);tower(0,11,150,up+.4);wall(-58,60,64);tower(-44,7,92,up);tower(44,8,104,up);tower(-14,8,112,up);tower(12,6,98,up);wall(-90,92,38);tower(-72,8,66,up);tower(74,8,72,up);tower(-98,7,46,up);tower(100,7,50,up);wall(-34,34,46);tower(-30,6,58,up);tower(30,6,58,up);
  g.fillStyle=shade(D,-.4);g.beginPath();g.roundRect(-11,-28,22,34,[11,11,0,0]);g.fill();g.fillStyle=lit;g.beginPath();g.roundRect(-8,-24,16,30,[8,8,0,0]);g.fill();g.fillStyle=al(shade(D,-.4),.7);for(let i=-6;i<8;i+=4)g.fillRect(i,-22,1.2,28);
  g.restore()}

function mountains(g,T,base,n,hmin,hmax,cl,cd,cap,seed){const r=seeded(seed),M=[];for(let i=0;i<n;i++)M.push([T*(i+.15+r()*.7)/n,hmin+r()*(hmax-hmin),.62+r()*.4,r()]);M.sort((a,b)=>b[1]-a[1]);
  for(const[x0,h,w,q]of M)for(const o of[-T,0,T]){const x=x0+o,W=h*w;if(x+W<0||x-W>T)continue;const y=base-h,j=(q-.5)*W*.3;
    poly(g,cl,[[x-W,base+70],[x-W*.5,y+h*.52],[x-W*.36,y+h*.42],[x,y],[x+W*.4,y+h*.44],[x+W*.56,y+h*.6],[x+W,base+70]]);
    poly(g,cd,[[x,y],[x+W*.4,y+h*.44],[x+W*.56,y+h*.6],[x+W,base+70],[x+j,base+70],[x+W*.12,y+h*.6],[x-W*.08,y+h*.4],[x+W*.1,y+h*.22]]);
    if(cap){poly(g,cap,[[x,y],[x-W*.24,y+h*.28],[x-W*.14,y+h*.25],[x-W*.1,y+h*.35],[x,y+h*.24],[x+W*.1,y+h*.22]]);poly(g,mix(cap,cd,.42),[[x,y],[x+W*.1,y+h*.22],[x+W*.06,y+h*.34],[x+W*.16,y+h*.27],[x+W*.27,y+h*.3]])}}}
function puff(g,x,y,s,c,sh,hl){const B=[[-46,4,18],[-26,-8,24],[2,-18,31],[30,-8,25],[50,4,17],[-8,4,26],[20,6,24]];
  g.save();g.translate(x,y);g.scale(s,s);g.beginPath();for(const[a,b,r]of B){g.moveTo(a+r,b);g.arc(a,b,r,0,7)}g.rect(-50,4,104,17);g.save();g.clip();g.fillStyle=sh;g.fillRect(-90,-70,190,110);g.fillStyle=c;for(const[a,b,r]of B)disc(g,c,a-3,b-7,r);for(const[a,b,r]of B)if(b<0)disc(g,hl,a-7,b-10,r*.62);g.restore();g.restore()}
function pineRow(g,T,base,n,hmin,hmax,c1,c2,seed,snow){const r=seeded(seed);for(let i=0;i<n;i++){const x0=T*(i+r()*.8)/n,h=hmin+r()*(hmax-hmin),w=h*.3;for(const o of[-T,0,T]){const x=x0+o;if(x<-w*2||x>T+w*2)continue;for(let j=0;j<4;j++){const y=base-h*(.1+j*.22),W=w*(1-j*.2);poly(g,c1,[[x-W,y],[x,y-h*.36],[x+W,y]]);poly(g,c2,[[x+W*.1,y],[x,y-h*.36],[x+W,y]]);if(snow)poly(g,'#ffffffd0',[[x-W*.62,y-h*.12],[x,y-h*.36],[x+W*.1,y-h*.15],[x-W*.2,y-h*.1]])}}}}
function hillBand(g,T,y,o,c,c2,H){g.beginPath();g.moveTo(0,H);for(let x=0;x<=T;x+=6)g.lineTo(x,y+wave(x,T,o));g.lineTo(T,H);g.closePath();g.fillStyle=vgrad(g,y-30,y+120,[c,c2]);g.fill();g.save();g.clip();g.strokeStyle=al(shade(c,.45),.6);g.lineWidth=5;g.beginPath();for(let x=-6;x<=T+6;x+=6){const Y=y+wave(x,T,o)+1;x<0?g.moveTo(x,Y):g.lineTo(x,Y)}g.stroke();g.restore()}

// ---- layers. each: {c:canvas tile, T:width, y:top, f:parallax, drift}
function paintSky(R,w,q){const c=canvas(w*q,GH*q),g=c.getContext('2d');g.scale(q,q);g.fillStyle=vgrad(g,0,GH*.86,R.sky);g.fillRect(0,0,w,GH);const r=seeded(7);
  if(R.stars)for(let i=0;i<130;i++){const y=r()*r()*380;g.globalAlpha=(.35+r()*.65)*(1-y/420);disc(g,r()<.2?'#ffe6b0':'#fff',r()*w,y,.5+r()*1.1)}g.globalAlpha=1;
  const cx=w*.68,cy=150;
  const halo=(c,r0,a)=>{const G=g.createRadialGradient(cx,cy,0,cx,cy,r0);G.addColorStop(0,al(c,a));G.addColorStop(1,al(c,0));g.fillStyle=G;g.fillRect(0,0,w,GH)};
  if(R.sun){halo('#fff6c8',330,.95);g.save();g.translate(cx,cy);for(let i=0;i<14;i++){g.rotate(TAU/14);const G=g.createLinearGradient(0,0,0,-420);G.addColorStop(0,'#fffbe08c');G.addColorStop(1,'#fffbe000');poly(g,G,[[-9,-44],[-34-(i%2)*20,-430],[34,-430],[9,-44]])}g.restore();disc(g,'#fff3b0',cx,cy,50);disc(g,'#fffdf0',cx,cy,42)}
  if(R.moon){halo('#f4c8ff',300,.7);disc(g,'#ffe9c4',cx,cy,84);g.save();g.beginPath();g.arc(cx,cy,84,0,7);g.clip();disc(g,'#fff8e4',cx-9,cy-9,80);for(const[a,b,s]of[[-30,-20,15],[18,-38,9],[26,16,20],[-22,34,11],[-50,10,7],[2,2,6],[50,-14,8]]){disc(g,'#ead0b4',cx+a,cy+b,s);disc(g,'#f6dfc2',cx+a+1.5,cy+b+2,s*.84)}g.restore()}
  if(R.volcano){halo('#ffb04a',380,.55)}
  if(R.storm){halo('#9fd8e8',260,.28);for(let i=0;i<16;i++)puff(g,r()*w,20+r()*120,1+r()*1.1,mix('#1a2444','#2f3f66',r()),'#111a34','#3f5480')}
  if(R.planet){halo('#ffd0f8',300,.5);g.save();g.translate(cx,cy);g.rotate(-.35);const ring=(a,b)=>{for(const[rr,cc,lw]of[[104,'#ffd9a0',9],[120,'#ff9ad0',5],[90,'#c88af0',5]]){g.strokeStyle=cc;g.lineWidth=lw;g.beginPath();g.ellipse(0,0,rr,rr*.24,0,a,b);g.stroke()}};ring(Math.PI,TAU);disc(g,'#c0509a',0,0,62);g.save();g.beginPath();g.arc(0,0,62,0,7);g.clip();disc(g,'#ff9a8a',-8,-10,60);for(const[y,h,cc]of[[-34,9,'#ffc49a'],[-12,12,'#ffe0b0'],[10,8,'#f4708a'],[26,10,'#ffb890']]){g.fillStyle=cc;g.beginPath();g.ellipse(-6,y,70,h*.6,0,0,7);g.fill()}disc(g,'#3a0f6a55',30,34,66);disc(g,'#ffffff00',0,0,1);g.restore();ring(0,Math.PI);g.restore();disc(g,'#ffe9d0',w*.2,90,13);disc(g,'#e8a8d8',w*.2+3,93,10)}
  if(R.aurora){g.globalCompositeOperation='lighter';for(let b=0;b<3;b++)for(let x=0;x<w;x+=4){const y=90+b*46+Math.sin(x*.012+b*2)*38+Math.sin(x*.031+b)*13,h=120+Math.sin(x*.05+b*3)*36,G=g.createLinearGradient(0,y-h,0,y+12),c=['#3affb0','#5ad0ff','#b07aff'][b];G.addColorStop(0,al(c,0));G.addColorStop(.8,al(c,.27));G.addColorStop(1,al(c,0));g.fillStyle=G;g.fillRect(x,y-h,4,h+12)}g.globalCompositeOperation='source-over'}
  return c}
const layer=(T,y0,h,q,f,fn)=>{const c=canvas(Math.round(T*q),h*q),g=c.getContext('2d');g.scale(c.width/T,q);g.translate(0,-y0);fn(g,T);return{c,T,y:y0,h,f}};
// returns a list of jobs so a realm can be painted a piece at a time without a hitch
function realmJobs(R,w,q){const O={R,L:[]},J=[];const qs=Math.min(q,1.5);
  J.push(()=>{O.sky=paintSky(R,w,qs)});
  J.push(()=>O.L.push(layer(900,60,330,qs,.06,(g,T)=>{const r=seeded(31);if(R.aurora||R.storm||R.moon||R.lava||R.planet||R.sun){const cc=R.sun?['#ffffff','#b6d6f4','#ffffff']:R.moon?['#6a4ab0','#3f2c86','#9a70d0']:R.lava?['#6a1a2a','#3f0f20','#b03a2a']:R.aurora?['#bfe8f4','#7fb8dc','#e6fbff']:R.storm?['#33456c','#1c2850','#4a608c']:['#f08ac8','#a84aa8','#ffc0dc'];
    for(let i=0;i<7;i++){const x=T*(i+.2+r()*.5)/7,y=110+r()*210,s=.5+r()*.75;for(const o of[-T,0,T])puff(g,x+o,y,s,...cc)}}})));
  J.push(()=>O.L.push(layer(1100,20,590,qs,.12,(g,T)=>{
    mountains(g,T,470,9,150,290,mix(R.mt[0],R.haze,.45),mix(R.mt[1],R.haze,.4),mix(R.cap,R.haze,.25),11);
    if(R.volcano){const x=760,y=250;poly(g,'#4a1228',[[x-210,560],[x-46,y],[x+46,y],[x+210,560]]);poly(g,'#2e0a1c',[[x+10,y],[x+46,y],[x+210,560],[x+60,560]]);for(const[a,b,z]of[[-20,-70,9],[4,20,11],[24,110,8]]){g.strokeStyle='#ff6a1a';g.lineWidth=z;g.lineCap='round';g.beginPath();g.moveTo(x+a,y+3);g.bezierCurveTo(x+a*1.5,y+90,x+b*.4,y+120,x+b,y+290);g.stroke();g.strokeStyle='#ffd84a';g.lineWidth=z*.42;g.stroke()}g.fillStyle='#ffdf6a';g.beginPath();g.ellipse(x,y,46,8,0,0,7);g.fill();g.globalCompositeOperation='lighter';g.drawImage(glow('#ff7a2a'),x-170,y-180,340,330);g.globalCompositeOperation='source-over';for(let i=0;i<7;i++)puff(g,x+i*13-20,y-26-i*13,.45+i*.12,'#7a2a34','#4a1526','#d8542e')}
    g.fillStyle=vgrad(g,360,600,[al(R.haze,0),al(R.haze,.85)]);g.fillRect(0,360,T,260)})));
  J.push(()=>O.L.push(layer(1200,0,600,q,.24,(g,T)=>{
    const o=[[2,26,1],[3,12,4],[7,4,2]],cx=330,c2=930;
    if(R.cloudsea){for(const[x,y,s]of[[cx,370,1.3],[c2,330,.8],[640,420,.5]]){g.save();g.translate(x,y);g.scale(s,s);poly(g,'#8a4ab0',[[-120,0],[-70,44],[-30,58],[0,96],[26,60],[74,46],[120,0]]);poly(g,'#5e2c8c',[[10,0],[0,96],[26,60],[74,46],[120,0]]);g.fillStyle='#ffc4e4';g.beginPath();g.ellipse(0,0,122,13,0,0,7);g.fill();g.restore()}
      bigCastle(g,cx,368,1.28,R,5,'dome');bigCastle(g,c2,328,.74,R,8,'dome');bigCastle(g,640,418,.4,R,3,'dome')}
    else{const Y=x=>446+wave(x,T,o)-118*Math.exp(-(((x-cx)/225)**4))-70*Math.exp(-(((x-c2)/150)**4));
      const c=mix(R.hill[0],R.haze,.28);
      bigCastle(g,c2,Y(c2)+12,.86,R,21,R.shape);
      bigCastle(g,cx,Y(cx)+12,1.42,R,4,R.shape);
      g.beginPath();g.moveTo(0,600);for(let x=0;x<=T;x+=5)g.lineTo(x,Y(x));g.lineTo(T,600);g.closePath();g.fillStyle=vgrad(g,320,560,[c,mix(R.hill[1],R.haze,.25)]);g.fill();
      g.strokeStyle=al(shade(c,.5),.7);g.lineWidth=3;g.beginPath();for(let x=0;x<=T;x+=5)x?g.lineTo(x,Y(x)+1):g.moveTo(x,Y(x)+1);g.stroke();
      // winding road up to the gate
      g.strokeStyle=al(mix(R.lit,c,.35),.9);g.lineCap='round';for(const[x,w0]of[[cx,1],[c2,.6]])for(let i=0;i<30;i++){const t=i/30,a=x+Math.sin(t*9)*40*t*w0,b=Y(x)+8+t*t*150*w0;g.lineWidth=(3+t*11)*w0;g.beginPath();g.moveTo(a,b);const u=(i+1)/30;g.lineTo(x+Math.sin(u*9)*40*u*w0,Y(x)+8+u*u*150*w0);g.stroke()}
      // little houses with lit windows
      const r=seeded(77);for(let i=0;i<22;i++){const x=40+r()*(T-80);if(Math.abs(x-cx)<100)continue;const y=Y(x)+14+r()*40,s=.7+r()*.5;g.fillStyle=mix(R.cas[0],R.haze,.2);g.fillRect(x-7*s,y-9*s,14*s,10*s);poly(g,mix(R.cas[2],R.ban,.5*(i%2)),[[x-10*s,y-8*s],[x,y-18*s],[x+10*s,y-8*s]]);g.fillStyle=R.lit;g.fillRect(x-4*s,y-6*s,3*s,4*s);g.fillRect(x+2*s,y-6*s,3*s,4*s)}}
    g.fillStyle=vgrad(g,440,590,[al(R.haze,0),al(R.haze,.55)]);g.fillRect(0,440,T,160)})));
  J.push(()=>O.L.push(layer(1000,330,270,qs,.48,(g,T)=>{const o=[[2,16,0],[5,7,2],[9,2,1]];
    if(R.cloudsea){for(let j=0;j<2;j++)for(let i=0;i<10;i++)for(const d of[-T,0,T])puff(g,T*i/10+j*50+d,500+j*26+Math.sin(i*2.1)*12,1.1,j?'#ffd0ea':'#f4a0d4',j?'#e07cc0':'#b85ab0',j?'#fff0fa':'#ffc6e6');return}
    if(R.lava){const r=seeded(3);for(let i=0;i<15;i++){const x=T*(i+r()*.6)/15,h=50+r()*110,w=14+r()*20;for(const d of[-T,0,T]){poly(g,R.hill[1],[[x-w+d,600],[x-w*.5+d,540-h*.6],[x-2+d,540-h],[x+w*.4+d,540-h*.5],[x+w+d,600]]);poly(g,R.hill[2],[[x+2+d,600],[x-2+d,540-h],[x+w*.4+d,540-h*.5],[x+w+d,600]])}}hillBand(g,T,536,o,R.hill[1],R.hill[2],600);return}
    hillBand(g,T,508,o,R.hill[1],R.hill[2],600);
    const c1=R.aurora?'#3f8fb8':R.hill[2],c2=shade(c1,-.22);pineRow(g,T,536,26,46,112,c1,c2,5,R.aurora);pineRow(g,T,556,20,30,70,shade(c1,-.12),shade(c1,-.32),9,R.aurora)})));
  J.push(()=>{O.ground=layer(480,GY-26,GH-GY+28,q,1,(g,T)=>{const[a,b,c,d]=R.gr,k=Kit(g,2.4),r=seeded(2);
    const top=x=>GY+wave(x,T,[[3,1.6,0],[8,1,1]]);
    if(R.cloudsea){for(let j=0;j<2;j++)for(let i=-1;i<9;i++)puff(g,i*60+j*30,GY+14+j*17,.72,j?'#ffd6ec':'#ffeaf6',j?'#e48cc8':'#d27abc',j?'#fff0f8':'#fff');return}
    g.beginPath();g.moveTo(0,GH+4);for(let x=0;x<=T;x+=4)g.lineTo(x,top(x));g.lineTo(T,GH+4);g.closePath();g.fillStyle=R.lava?vgrad(g,GY,GH,['#ffb02e','#ff4a14']):c;g.fill();
    if(R.lava){for(let i=0;i<34;i++){g.fillStyle=i%3?'#ffe36a':'#ff7a1a';g.beginPath();g.ellipse(r()*T,GY+6+r()*40,8+r()*18,1.6+r()*2,0,0,7);g.fill()}g.strokeStyle='#fff2a0';g.lineWidth=3;g.beginPath();for(let x=0;x<=T;x+=4)x?g.lineTo(x,top(x)):g.moveTo(x,top(x));g.stroke();
      for(let i=0;i<7;i++){const x=24+i*68+r()*16;k.p(`M${x-17} ${GY+5}l6 -10l11 -3l12 5l7 8q-18 7 -36 0z`,'#4a2a3a',3)}return}
    for(let i=0;i<40;i++){g.fillStyle=i%2?d:mix(c,d,.4);g.beginPath();g.roundRect(r()*T-4,GY+17+r()*26,8+r()*12,5+r()*3,3);g.fill()}
    g.fillStyle=b;g.beginPath();g.moveTo(0,GY+12);for(let x=0;x<=T;x+=8)g.lineTo(x,GY+12+((x/8)%2?5:0));g.lineTo(T,GY-9);for(let x=T;x>=0;x-=4)g.lineTo(x,top(x));g.fill();
    g.fillStyle=a;g.beginPath();for(let x=0;x<=T;x+=4)x?g.lineTo(x,top(x)):g.moveTo(x,top(x));for(let x=T;x>=0;x-=8)g.lineTo(x,GY+6+((x/8)%2?3:0));g.fill();
    g.strokeStyle=INK;g.lineWidth=2.6;g.beginPath();for(let x=-4;x<=T+4;x+=4)x<0?g.moveTo(x,top(x)):g.lineTo(x,top(x));g.stroke();
    for(let i=0;i<14;i++){const x=12+i*34+r()*10,y=top(x)+1;
      if(R.sun){k.s(`M${x} ${y}q-1 -5 -3 -8M${x+2} ${y}v-10M${x+4} ${y}q1 -5 4 -7`,2.2,'#3f9a48');if(i%2){const C=['#ff6a8a','#fff','#ffd23a'][i%3];for(let j=0;j<5;j++)k.o(x+2+Math.cos(j*1.257)*3,y-12+Math.sin(j*1.257)*3,2.1,2.1,C);k.o(x+2,y-12,1.7,1.7,'#e88a1f')}}
      if(R.moon&&i%2){const C=['#5affd8','#ff8ae0','#ffd45e'][i%3],h=9+r()*6;k.p(`M${x-2} ${y}v${-h}h4v${h}z`,'#e6d8ff',1);k.p(`M${x-8} ${y-h}q8 -12 16 0q-8 3 -16 0z`,C,2);g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.drawImage(glow(C),x-20,y-h-20,40,36);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
      if(R.aurora&&i%2)k.p(`M${x-5} ${y}l3 -12l3 4l3 -9l5 17z`,'#a8e8ff',2);
      if(R.storm)k.s(`M${x} ${y}q-3 -4 -6 -5M${x+2} ${y}q0 -7 -3 -11M${x+5} ${y}q0 -4 -4 -8`,2,'#5aa0b0')}})});
  J.push(()=>{O.tow=[0,1,2].map(v=>paintTower(R,v,0,q));O.top=[0,1].map(v=>paintTower(R,v,1,q))});
  J.push(()=>{O.base=paintBase(R,q)});
  return{O,J}}

// ---- towers you dodge. Local x is centred on TW/2. Tip at y=TP. hang=1 is the upside-down sky castle version.
const TW=124,TP=14,TH=560;
// half-width of the solid part at depth d below the tip (used for both art and hits)
const towerHW=(shape,d)=>d<0?0:shape=='crown'?(d<10?24:33):d<58?(shape=='dome'?Math.min(33,8+Math.sqrt(d/58)*27):shape=='rod'?(d<20?4:33):4+d/58*31):d<86?34:28;
function paintTower(R,v,hang,q){const c=canvas(TW*q,TH*q),g=c.getContext('2d');g.scale(q,q);g.translate(TW/2,0);if(hang){g.translate(0,TH);g.scale(1,-1)}g.translate(0,TP);
  const k=Kit(g,2.7),sg=hang?-1:1,sh=(d,c,s=4)=>k.p(d,c,s*sg),[L,D]=R.st,r=seeded(40+v*7+hang*99),H=TH-TP,X=R.shape;
  // body with round shading
  const body=(x,w,y0,y1)=>{const G=g.createLinearGradient(x-w,0,x+w,0);G.addColorStop(0,mix(L,D,.25));G.addColorStop(.22,shade(L,.25));G.addColorStop(.5,L);G.addColorStop(.8,D);G.addColorStop(1,shade(D,-.2));g.fillStyle=G;g.fillRect(x-w,y0,w*2,y1-y0);
    for(let y=y0+6;y<y1-4;y+=11)for(let j=0;j<2;j++)if(r()<.45){const bx=x-w+3+r()*(w*2-16);g.fillStyle=r()<.5?al('#ffffff',.3):al(shade(D,-.35),.28);g.beginPath();g.roundRect(bx,y,8+r()*5,6,2);g.fill()}
    g.strokeStyle=INK;g.lineWidth=2.8;g.strokeRect(x-w,y0,w*2,y1-y0)};
  const win=(x,y,s=1)=>{const a=`M${x-5.5*s} ${y+9*s*sg}v${-9*s*sg}q0 ${-7*s*sg} ${5.5*s} ${-7*s*sg}q${5.5*s} 0 ${5.5*s} ${7*s*sg}v${9*s*sg}z`;k.f(a,R.win);k.f(`M${x-5.5*s} ${y+9*s*sg}v${-9*s*sg}q0 ${-7*s*sg} ${5.5*s} ${-7*s*sg}z`,al('#ffffff',.55));k.s(a,2.4);k.s(`M${x} ${y-6*s*sg}v${15*s*sg}M${x-5*s} ${y+1}h${10*s}`,1.4);
    g.globalCompositeOperation='lighter';g.globalAlpha=R.sun?.18:.6;g.drawImage(glow(R.win),x-24*s,y-24*s,48*s,48*s);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  // side turret
  if(v!=1){const s=v?-1:1,x=s*29,y=196+v*20;sh(`M${x-13} ${y+40}h26l-${s>0?16:2} 22h-8z`,mix(L,D,.6),2);body(x,12,y,y+42);if(X=='crown')sh(`M${x-16} ${y}v-14h7v6h6v-10h7v10h6v-6h6v14z`,D,2);else if(X=='dome'){sh(`M${x-14} ${y}C${x-22} ${y-18} ${x-3} ${y-18} ${x} ${y-32}C${x+3} ${y-18} ${x+22} ${y-18} ${x+14} ${y}Z`,R.roof,4)}else sh(`M${x-17} ${y+2}L${x} ${y-34}L${x+17} ${y+2}Z`,R.roof,4);win(x,y+17,.75)}
  body(0,27,84,H+4);
  for(const y of[150,306,462]){sh(`M-30 ${y}h60v9h-60z`,mix(L,R.trim,.25),2);if(y==306)for(let i=-22;i<25;i+=11)k.o(i,y+4.500,2.2,2.2,R.trim)}
  // head of the tower
  for(let i=-28;i<=24;i+=13)sh(`M${i-3} 84h10l-3 12h-4z`,mix(L,D,.55),1);
  body(0,34,56,86);for(let i=-36;i<34;i+=12)sh(`M${i} 50h8v10h-8z`,L,2);
  if(X=='cone'||X=='witch'||X=='ice'||X=='rod'){
    const tx=X=='witch'?(hang?0:0):0,d=X=='witch'?'M-41 57C-20 44 -12 24 0 0C10 24 20 44 41 57Q0 66 -41 57Z':X=='ice'?'M-37 57L-22 30L-14 34L0 0L12 26L21 20L37 57Q0 64 -37 57Z':X=='rod'?'M-39 57L-27 24Q0 16 27 24L39 57Q0 66 -39 57Z':'M-41 57L-3 2Q0 -1 3 2L41 57Q0 67 -41 57Z';
    sh(d,R.roof,8);g.save();g.clip(new Path2D(d));
    if(X=='ice'){k.f('M0 0L-8 60L-30 60L-22 30L-14 34Z','#ffffff90');k.f('M12 26L10 60L30 60Z',al('#1f6ab0',.35));k.s('M0 2L-6 60M12 26L10 60',1.4,'#ffffffcc')}
    else for(let y=12;y<62;y+=10){let p='';for(let x=-44;x<44;x+=9)p+=`M${x+(y/10|0)%2*4.5} ${y}q4.500 ${6*sg} 9 0`;k.s(p,1.7,al(shade(R.roof,-.5),.7))}
    k.f('M-3 0L-34 60L-20 60Z',al('#ffffff',.28));g.restore();k.s(d,2.8);
    if(X=='rod'){k.s('M0 20V-2',4.5);k.s('M0 20V-1',2,R.trim);k.o(0,0,4.6,4.6,INK);k.o(0,0,3,3,'#eafffb');g.globalCompositeOperation='lighter';g.drawImage(glow('#5affea'),-22,-TP,44,38);g.globalCompositeOperation='source-over'}
    else{k.o(0,3,5,5,INK);k.o(0,3,3.2,3.2,R.trim)}
    if(X=='witch')for(const[a,b,z]of[[-12,42,4],[14,48,3.4],[2,26,2.8]]){let p='';for(let i=0;i<10;i++){const rr=i%2?z*.45:z,t=i*Math.PI/5-Math.PI/2;p+=(i?'L':'M')+(a+Math.cos(t)*rr).toFixed(1)+' '+(b+Math.sin(t)*rr).toFixed(1)}k.f(p+'Z',R.trim)}}
  if(X=='dome'){const d='M-33 57C-50 30 -22 24 -9 13C-4 9 -1 5 0 0C1 5 4 9 9 13C22 24 50 30 33 57Q0 66 -33 57Z';sh(d,R.roof,8);g.save();g.clip(new Path2D(d));k.s('M0 2Q-24 30 -16 62M0 2Q24 30 16 62M0 2V62',1.8,al('#a8561a',.6));k.f('M-4 10C-20 24 -42 30 -30 52C-26 34 -12 28 -4 10Z','#ffffffb0');g.restore();k.s(d,2.8);k.o(0,2,4,4,INK);k.o(0,2,2.5,2.5,'#fff')}
  if(X=='crown'){for(const[x,h]of[[-27,40],[-9,54],[9,54],[27,40]])sh(`M${x-9} 57L${x-5} ${57-h*.7}L${x+(x<0?-2:2)} ${57-h}L${x+6} ${57-h*.6}L${x+9} 57Z`,'#4a3040',4);k.e(0,40,15,11,'#ffb02e',0,3*sg);k.o(-3,38,8,6,'#fff2a0');g.globalCompositeOperation='lighter';g.drawImage(glow('#ff8a2a'),-46,-12,92,92);g.globalCompositeOperation='source-over';sh('M-39 50h78l-4 12h-70z',D,3);for(let i=-28;i<30;i+=14)k.o(i,56,2.4,2.4,R.trim)}
  win(-12,71,.8);win(12,71,.8);
  // banner, windows, and each realm's own dressing
  const by=104;if(hang)sh(`M-12 ${by+46}l12 -9l12 9v-42h-24z`,R.ban,0);else sh(`M-12 ${by}h24v44l-12 -9l-12 9z`,R.ban,0);k.s(`M-15 ${hang?by+47:by}h30`,4,R.trim);
  {const m=by+(hang?24:18);if(R.sun)k.p(`M0 ${m-8}l3 5l6 1l-4 4l1 6l-6 -3l-6 3l1 -6l-4 -4l6 -1z`,R.trim,0);else if(R.moon){k.o(0,m,7,7,R.trim);k.o(3.5,m-2,5.6,5.6,R.ban)}else if(R.lava)k.flame(0,m+(hang?-6:7),8);else k.p(`M0 ${m-8}l6 8l-6 8l-6 -8z`,R.trim,0)}
  for(const y of[188,252,346,410,500])win(r()<.5?-8:9,y+r()*8,1);
  if(R.sun)for(let i=0;i<16;i++){const y=330+i*13+r()*6,x=-26+r()*12*(i/8);k.o(x,y,6,5,'#2f8a48');k.o(x-1,y-1.500,4.4,3.4,'#5cc25e');if(i%4==0)k.o(x,y-1,2,2,'#ff8ab0')}
  if(R.lava){g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=-18+r()*30,y=180+i*74;k.s(`M${x} ${y}l6 12l-7 10l8 16l-4 10`,5,'#ff5a1a70');k.s(`M${x} ${y}l6 12l-7 10l8 16l-4 10`,1.8,'#ffd05a')}g.globalCompositeOperation='source-over'}
  if(R.aurora){const ic=y=>{for(let i=-27;i<27;i+=9){const h=8+r()*14;if(hang)k.p(`M${i} ${y+3}h8l-4 ${-h}z`,'#f2fdff',0);else k.p(`M${i} ${y+8}h8l-4 ${h}z`,'#f2fdff',0)}};ic(150);ic(306);ic(462);if(!hang)k.p('M-37 52q6 -6 12 0q8 -7 14 0q8 -6 14 0q8 -6 14 0q8 -5 20 0q0 9 -8 6q-8 8 -14 1q-8 7 -16 0q-10 7 -18 0q-16 6 -18 -7z','#ffffff',0)}
  if(R.storm)for(let i=0;i<4;i++){const x=-16+r()*24,y=200+i*86;k.s(`M${x} ${y}l7 9l-4 9l9 11`,2,al(INK,.55))}
  if(R.planet)for(let i=0;i<12;i++)k.o(-20+r()*40,170+r()*340,1.6,1.6,'#fff');
  return c}
function paintBase(R,q){const w=150,h=70,c=canvas(w*q,h*q),g=c.getContext('2d');g.scale(q,q);const k=Kit(g,2.6),y=h-8,D=mix(R.st[0],R.st[1],.6);k.p(`M36 ${y}l8 -30h62l8 30z`,D,6);k.s(`M42 ${y-11}h66M62 ${y-11}v11M88 ${y-22}v10M44 ${y-22}h62`,1.8,al(INK,.35));k.p(`M62 ${y}v-14q13 -15 26 0v14z`,shade(R.st[1],-.45),0);k.o(75,y-8,7,7,R.win);
  const B=(x,r)=>{if(R.cloudsea){puff(g,x,y+2,r/34,'#fff','#f0b0d8','#fff');return}if(R.lava)k.p(`M${x-r} ${y+4}l${r*.4} ${-r*.9}l${r*.7} ${-r*.3}l${r*.6} ${r*.5}l${r*.3} ${r*.7}z`,'#4a2a3a',3);else if(R.aurora)k.e(x,y+1,r,r*.6,'#ffffff',0,4);else if(R.storm)k.p(`M${x-r} ${y+4}l${r*.5} ${-r*.8}l${r*.8} 0l${r*.7} ${r*.8}z`,'#4a5c7a',3);else{k.p(`M${x-r} ${y+5}q-3 ${-r*.8} ${r*.5} ${-r*.8}q${r*.5} ${-r*.6} ${r*.9} 0q${r*.9} 0 ${r*.6} ${r*.8}z`,R.sun?'#4fb65a':'#2f7a7e',5)}};
  B(28,20);B(120,22);B(104,13);return c}
// the magic gate at the end of each realm (drawn live; spin = time)
function drawPortal(g,x,y,rad,t,c1,c2){g.save();g.translate(x,y);g.globalCompositeOperation='lighter';const G=g.createRadialGradient(0,0,10,0,0,rad*1.5);G.addColorStop(0,al(c1,.9));G.addColorStop(.5,al(c2,.45));G.addColorStop(1,al(c2,0));g.fillStyle=G;g.fillRect(-rad*1.5,-rad*1.5,rad*3,rad*3);g.globalCompositeOperation='source-over';g.scale(.62,1);
  g.save();g.beginPath();g.arc(0,0,rad,0,7);g.clip();g.fillStyle=c2;g.fillRect(-rad,-rad,rad*2,rad*2);for(let i=0;i<5;i++){g.strokeStyle=i%2?'#ffffffb0':al(c1,.9);g.lineWidth=rad*.09;g.lineCap='round';g.beginPath();for(let j=0;j<26;j++){const a=j*.22+t*2.4+i*TAU/5,r=rad*(1.02-j/27);j?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}g.globalCompositeOperation='lighter';g.drawImage(glow('#ffffff'),-rad*.7,-rad*.7,rad*1.4,rad*1.4);g.restore();
  g.strokeStyle=INK;g.lineWidth=21;g.beginPath();g.arc(0,0,rad+6,0,7);g.stroke();g.strokeStyle='#e8b23a';g.lineWidth=15;g.stroke();g.strokeStyle='#ffe48a';g.lineWidth=5;g.beginPath();g.arc(-1,-3,rad+6,0,7);g.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12+t*.5;g.save();g.translate(Math.cos(a)*(rad+6),Math.sin(a)*(rad+6));g.rotate(a);g.fillStyle=INK;g.fillRect(-6,-6,12,12);g.fillStyle=i%3?c1:'#fff';g.fillRect(-4,-4,8,8);g.restore()}
  g.restore()}
