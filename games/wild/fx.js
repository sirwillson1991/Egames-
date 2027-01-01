// Screens, drawing helpers, battle backdrops and the big attack effects.
const W=256;let HT=220,HB=240,Q=3,now=0,lens=false;
const A=$('#top'),B=$('#bot'),a=A.getContext('2d'),b=B.getContext('2d');
const low=document.createElement('canvas'),lg=low.getContext('2d',{willReadFrequently:true});
const F_='"Nunito",system-ui,sans-serif',FT='"Lilita One","Nunito",sans-serif',DK='#1c2b4a',CREAM='#fff8e2';
const clamp=(v,p,q)=>Math.max(p,Math.min(q,v)),lerp=(p,q,u)=>p+(q-p)*u,ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},back=u=>{u=clamp(u,0,1);return 1+2.7*(u-1)**3+1.7*(u-1)**2},cap=s=>s[0].toUpperCase()+s.slice(1);
const col=(g,c)=>{if(!lens||g!==a||c[0]!='#')return c;if(c.length==4)c='#'+[...c.slice(1)].map(x=>x+x).join('');const n=parseInt(c.slice(1,7),16);return GB[lvl((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)]};
const T=(g,s,x,y,z,c=DK,al='left',f=F_,w=900)=>{g.font=`${f==FT?400:w} ${z}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col(g,c);g.fillText(s,x,y)};
const fitT=(g,s,x,y,z,mw,c,al,f=F_)=>{g.font=`${f==FT?400:900} ${z}px ${f}`;while(g.measureText(s).width>mw&&z>6)g.font=`${f==FT?400:900} ${z-=.5}px ${f}`;T(g,s,x,y,z,c,al,f);return z};
const big=(g,s,x,y,z,c='#fff',al='center',mw=1e9,o=INK)=>{g.font=`400 ${z}px ${FT}`;while(g.measureText(s).width>mw&&z>7)g.font=`400 ${z-=.5}px ${FT}`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.27;g.strokeStyle=col(g,o);g.strokeText(s,x,y);g.fillStyle=c.addColorStop?c:col(g,c);g.fillText(s,x,y)};
const lines=(g,s,w,z,wt=800)=>{g.font=`${wt} ${z}px ${F_}`;const O=[];let L='';for(const q of String(s).split(' ')){if(g.measureText(L+q).width>w&&L){O.push(L);L=''}L+=q+' '}O.push(L);return O};
const wrap=(g,s,x,y,w,z,lh,c,n=1e9,al='left')=>{const O=lines(g,s,w,z);g.textAlign=al;g.textBaseline='middle';g.fillStyle=col(g,c);let sh=0;O.forEach((L,i)=>{const k=clamp(n-sh,0,L.length);if(k)g.fillText(al=='center'?L.trim():L.slice(0,k),x,y+i*lh);sh+=L.length});return O.length};
const box=(g,x,y,w,h,r,c,l=DK,lw=2)=>{g.beginPath();g.roundRect(x,y,Math.max(.1,w),h,r);g.fillStyle=c.addColorStop?c:col(g,c);g.fill();if(l){g.strokeStyle=col(g,l);g.lineWidth=lw;g.stroke()}};
const grad=(g,x0,y0,x1,y1,...c)=>{const G=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>G.addColorStop(i/(c.length-1),k));return G};
const glowAt=(g,x,y,r,c,al='cc')=>{if(!(r>0))return;const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,c+al);G.addColorStop(1,c+'00');g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2)};
// white version of a creature for flashes and growing up
const white=(id,px,c='#fffbe0')=>{const K='W'+id+(px|0)+c;if(cache[K])return cache[K];const o=document.createElement('canvas');o.width=o.height=px|0;const g=o.getContext('2d');g.drawImage(mon(id,px),0,0,o.width,o.height);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,px,px);return cache[K]=o};
// ---------- particles
let PT=[];
const part=o=>{if(PT.length<420)PT.push({vx:0,vy:0,g:0,l:.6,r:3,k:'dot',a:0,va:0,...o,m:o.l||.6})};
const burst=(x,y,c,n=14,o={})=>{for(let i=0;i<n;i++){const q=i/n*6.283+Math.random()*.3,v=(o.v||80)*(.4+Math.random()*.9);part({x,y,vx:Math.cos(q)*v,vy:Math.sin(q)*v-20,g:o.g??110,l:.45+Math.random()*.5,c:Array.isArray(c)?c[i%c.length]:c,r:(o.r||3)*(.6+Math.random()*.8),k:o.k||'dot',va:6-Math.random()*12})}};
const ring=(x,y,c,r=40,l=.45,w=5)=>part({x,y,c,r,l,k:'ring',w});
const sparkle=(c='#ffe45c')=>{const[x,y]=heroXY();burst(x,y-10,[c,'#fff'],30,{k:'star'});ring(x,y-10,c,46)};
const tickParts=dt=>{PT=PT.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.a+=p.va*dt;return(p.l-=dt)>0})};
const starP=(g,r,n=5,k=.45)=>{g.beginPath();for(let j=0;j<n*2;j++){const q=j/n*Math.PI-Math.PI/2,R=j%2?r*k:r;g.lineTo(Math.cos(q)*R,Math.sin(q)*R)}g.closePath()};
function drawParts(g){for(const p of PT){const u=p.l/p.m;g.save();g.globalAlpha=Math.min(1,u*2.5);g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;
  if(p.k=='ring'){g.strokeStyle=p.c;g.lineWidth=p.w*u;g.beginPath();g.arc(0,0,p.r*(1-u*u),0,7);g.stroke()}
  else if(p.k=='star'){starP(g,p.r*1.7);g.fill()}
  else if(p.k=='leaf'){g.beginPath();g.ellipse(0,0,p.r*1.8,p.r*.8,0,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=.8;g.stroke()}
  else if(p.k=='rock'){g.beginPath();for(let j=0;j<6;j++)g.lineTo(Math.cos(j)*p.r*(j%2?1.5:1.1),Math.sin(j)*p.r*1.4);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=1;g.stroke()}
  else if(p.k=='bolt'){g.beginPath();g.moveTo(-p.r,-p.r*2);g.lineTo(p.r*1.3,-p.r*.3);g.lineTo(0,0);g.lineTo(p.r,p.r*2);g.lineTo(-p.r*1.3,p.r*.3);g.lineTo(0,0);g.closePath();g.fill()}
  else if(p.k=='smoke'){g.globalAlpha=Math.min(.5,u*.6);g.beginPath();g.arc(0,0,p.r*(2-u),0,7);g.fill()}
  else if(p.k=='flame'){g.beginPath();g.ellipse(0,0,p.r*u+.3,p.r*1.5*u+.3,0,0,7);g.fill()}
  else if(p.k=='brick'){g.fillRect(-p.r*1.5,-p.r,p.r*3,p.r*2);g.fillStyle='#ffffff70';g.fillRect(-p.r,-p.r*1.6,p.r*.8,p.r*.6);g.fillRect(p.r*.3,-p.r*1.6,p.r*.8,p.r*.6)}
  else{g.beginPath();g.arc(0,0,p.r*Math.min(1,u*1.6),0,7);g.fill()}
  g.restore()}}
// ---------- battle backdrop: still layers are painted once, clouds and weather move on top
const BG={};
const ridge=(g,y,amp,n,seed,c,H)=>{g.fillStyle=c;g.beginPath();g.moveTo(-5,H);for(let i=0;i<=n;i++){const x=i/n*(W+10)-5;g.lineTo(x,y-(i%2?amp*(.55+rnd(i,seed)*.6):amp*.1*rnd(i,seed)))}g.lineTo(W+5,H);g.fill()};
const hills=(g,y,am,f,p,c,H)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,y-Math.sin(x*f+p)*am-Math.sin(x*f*2.3+p*2)*am*.4);g.lineTo(W,H);g.fill()};
function backdrop(H,th,s){const K=th+H+'|'+s;if(BG[K])return BG[K];for(const k in BG)delete BG[k];const c=BG[K]=document.createElement('canvas');c.width=W*s;c.height=H*s;const g=c.getContext('2d');g.scale(s,s);const t=TH[th],h=H*.5,im=(id,x,y,z)=>g.drawImage(prop(id,z*s),x-z/2,y-z,z,z);
  g.fillStyle=grad(g,0,0,0,h,...t.sky);g.fillRect(0,0,W,H);
  if(t.night)for(let i=0;i<60;i++){g.fillStyle=`rgba(255,250,220,${.3+rnd(i,4)*.7})`;g.beginPath();g.arc(rnd(i)*W,rnd(i,2)*h*.8,.4+rnd(i,3)*.9,0,7);g.fill()}
  if(th=='wood'||th=='snow'){glowAt(g,196,h*.28,52,'#fff3c8','88');g.fillStyle='#fff6d8';g.beginPath();g.arc(196,h*.28,17,0,7);g.fill();g.fillStyle='#e8d8b0';for(const[x,y,r]of[[190,h*.25,3],[202,h*.33,4],[199,h*.2,2]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
  else if(!t.wall||th=='keep'){glowAt(g,52,h*.3,70,'#fffbe0','dd');g.fillStyle='#fffdf0';g.beginPath();g.arc(52,h*.3,13,0,7);g.fill()}
  if(th=='hall'){for(let i=0;i<4;i++){const x=22+i*70;g.fillStyle='#ffe08a';g.beginPath();g.roundRect(x-13,h*.16,26,h*.55,[13,13,0,0]);g.fill();g.fillStyle=grad(g,0,h*.16,0,h*.7,'#8fb4ff','#ffb5d8');g.beginPath();g.roundRect(x-10,h*.2,20,h*.49,[10,10,0,0]);g.fill();g.strokeStyle='#ffe08a';g.lineWidth=2;g.beginPath();g.moveTo(x,h*.2);g.lineTo(x,h*.69);g.moveTo(x-10,h*.45);g.lineTo(x+10,h*.45);g.stroke()}
    for(let i=0;i<5;i++){const x=-13+i*70;g.fillStyle=grad(g,x-9,0,x+9,0,'#8a7ac0','#5a4a90');g.fillRect(x-9,0,18,h);g.fillStyle='#ffcf3f';g.fillRect(x-11,h-7,22,7);g.fillRect(x-11,0,22,5)}for(let i=0;i<4;i++){const x=22+i*70;g.fillStyle='#c93f4a';g.beginPath();g.moveTo(x-27,6);g.lineTo(x-17,6);g.lineTo(x-17,h*.5);g.lineTo(x-22,h*.42);g.lineTo(x-27,h*.5);g.fill()}}
  else if(th=='inside'){for(const x of[56,200]){g.fillStyle='#fff';g.fillRect(x-22,h*.25,44,h*.42);g.fillStyle='#8fd8ff';g.fillRect(x-19,h*.29,17,h*.34);g.fillRect(x+2,h*.29,17,h*.34)}for(const x of[14,128,242])im('shelf',x,h+4,52);g.fillStyle='#b57a44';g.fillRect(0,h-5,W,6)}
  else if(th=='cave'){ridge(g,h*.9,h*.5,11,3,'#6a3028',H);for(let i=0;i<12;i++){const x=i*23+rnd(i)*10;g.fillStyle=i%2?'#5a2a28':'#3a1a1c';g.beginPath();g.moveTo(x-12,0);g.lineTo(x+12,0);g.lineTo(x,h*(.18+rnd(i,2)*.3));g.fill()}glowAt(g,128,h,130,'#ff7a2a','99');for(let i=0;i<8;i++)im('stalag',i*36+6,h+5,30+rnd(i,7)*26)}
  else{
    if(th=='steps'||th=='snow'){ridge(g,h*.86,h*.72,9,5,shade(t.hill[0],.1),H);if(th=='snow'){g.save();g.translate(118,h*.42);g.drawImage(prop('skylamp',46*s),-23,-34,46,46);g.restore()}ridge(g,h*.98,h*.5,13,8,t.hill[0],H)}
    else if(th=='bay'){g.fillStyle=grad(g,0,h*.62,0,h,'#2f8fd0','#7fe0f0');g.fillRect(0,h*.62,W,h*.4);g.strokeStyle='#ffffff90';g.lineWidth=1;for(let i=0;i<26;i++){const x=rnd(i)*W,y=h*.64+rnd(i,2)*h*.32;g.beginPath();g.moveTo(x,y);g.lineTo(x+5+rnd(i,3)*9,y);g.stroke()}hills(g,h*.66,5,.05,2,'#3fae8a',h*.7);im('inn',206,h*.68,40)}
    else if(th=='gulch'){hills(g,h*.9,8,.03,1,t.hill[0],H);for(let i=0;i<6;i++)im('mesa',i*52+10,h*1.0,46+rnd(i,6)*34)}
    else{hills(g,h*.78,10,.03,1,t.hill[0],H);if(th=='keep')im('castle',92,h*.96,74)}
    hills(g,h*.95,5,.045,3,t.hill[1],H);
    for(let i=0;i<15;i++){const z=26+rnd(i,9)*20;im(t.tree[i%t.tree.length],i*W/14,h*1.05+rnd(i)*3,z)}}
  g.fillStyle=grad(g,0,h,0,H,...t.gr);g.fillRect(0,h,W,H);
  for(let i=0;i<6;i++){g.fillStyle='#ffffff1c';g.fillRect(0,h+i*i*4+2,W,i*2+1.5)}
  if(th=='hall'){g.fillStyle='#c93f4a';g.beginPath();g.moveTo(108,h);g.lineTo(148,h);g.lineTo(206,H);g.lineTo(50,H);g.fill();g.strokeStyle='#ffcf3f';g.lineWidth=2;g.stroke()}
  else if(th!='inside'&&th!='cave')for(let i=0;i<26;i++){const y=h+8+rnd(i,11)*(H-h-10),x=rnd(i,12)*W,z=.5+(y-h)/(H-h);g.strokeStyle=shade(t.gr[1],-.18);g.lineWidth=1.4*z;g.lineCap='round';g.beginPath();g.moveTo(x-3*z,y-4*z);g.lineTo(x,y);g.lineTo(x+1,y-6*z);g.moveTo(x,y);g.lineTo(x+4*z,y-4*z);g.stroke()}
  const pad=(x,y,p,q)=>{for(const[c,d,k]of[[shade(t.gr[1],-.3),4,1],[shade(t.p,-.08),0,1],[shade(t.p,.35),-.6,.82]]){g.fillStyle=c;g.beginPath();g.ellipse(x,y+d,p*k,q*k,0,0,7);g.fill()}};
  pad(W*.73,H*.53,W*.21,H*.062);pad(W*.25,H*.84,W*.235,H*.074);
  return c}
function weather(g,H,th,t){const k=TH[th];
  if(!k.night&&!k.wall||th=='keep')for(const[x,y,r,v]of[[.1,.06,1,3],[.55,.03,.75,5],[.85,.13,.6,4]]){const X=(x*W+t*v)%(W+70)-45;g.fillStyle='#ffffffd8';g.beginPath();for(const[p,q,c]of[[0,0,9],[10,-4,12],[22,0,9],[32,2,6]]){g.moveTo(X+p*r+c*r,H*y+q*r+10);g.arc(X+p*r,H*y+q*r+10,c*r,0,7)}g.fill()}
  if(th=='snow'){g.save();g.globalCompositeOperation='lighter';for(let j=0;j<3;j++){g.fillStyle=['#5cffb033','#7ab8ff2e','#d88aff2a'][j];g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=8)g.lineTo(x,18+j*12+Math.sin(x*.03+t*.5+j*2)*11);for(let x=W;x>=0;x-=8)g.lineTo(x,46+j*12+Math.sin(x*.03+t*.5+j*2)*14);g.fill()}g.restore()}
  if(k.rain){g.strokeStyle='#dfe8ff80';g.lineWidth=1;g.beginPath();for(let i=0;i<44;i++){const x=(rnd(i)*300+t*40)%280-10,y=(rnd(i,2)*H+t*340)%(H+20)-10;g.moveTo(x,y);g.lineTo(x-3,y+10)}g.stroke();if((t*.37%1)<.02){g.fillStyle='#ffffff66';g.fillRect(0,0,W,H)}}
  if(k.snow)for(let i=0;i<46;i++){g.fillStyle='#ffffffd8';g.beginPath();g.arc((rnd(i)*280+Math.sin(t+i)*9+t*9)%270-6,(rnd(i,2)*H+t*(20+i%5*6))%(H+8)-4,.8+rnd(i,3)*1.5,0,7);g.fill()}
  if(k.ember||th=='gulch')for(let i=0;i<20;i++){g.fillStyle=i%2?'#ffcf3fbb':'#ff7a2fbb';g.beginPath();g.arc((rnd(i)*280+Math.sin(t*1.3+i)*10)%262,H-(rnd(i,2)*H+t*(14+i%5*5))%H,.8+rnd(i,3)*1.2,0,7);g.fill()}
  if(th=='wood')for(let i=0;i<20;i++){g.fillStyle=`rgba(200,255,170,${.4+.4*Math.sin(t*2+i*2)})`;g.beginPath();g.arc((rnd(i)*270+Math.sin(t*.5+i)*16),H*.25+(rnd(i,2)*H*.7+Math.cos(t*.6+i)*12),1.4,0,7);g.fill()}
  if(th=='hall')for(let i=0;i<14;i++){g.fillStyle='#ffe9a080';g.beginPath();g.arc(rnd(i)*W,(rnd(i,2)*H+t*5)%H,.9,0,7);g.fill()}
  if(th=='meadow'||th=='keep')for(let i=0;i<9;i++){g.fillStyle=['#fff','#ffb5d8','#ffe45c'][i%3];g.beginPath();g.ellipse((rnd(i)*300+t*14)%280-10,(rnd(i,2)*H+Math.sin(t+i)*8+t*7)%H,1.8,1,t+i,0,7);g.fill()}}
// ---------- attack effects. L: 1 small, 2 medium, 3 giant. u runs 0..1
const bolt=(g,x0,y0,x1,y1,seed,w=3)=>{const P=[[x0,y0]];for(let i=1;i<8;i++)P.push([lerp(x0,x1,i/8)+(rnd(i,seed)-.5)*26,lerp(y0,y1,i/8)+(rnd(i,seed+3)-.5)*8]);P.push([x1,y1]);g.lineJoin=g.lineCap='round';for(const[c,k]of[['#ffc91f88',w*3.4],['#ffe45c',w*1.7],['#fff',w*.8]]){g.strokeStyle=c;g.lineWidth=k;g.beginPath();P.forEach(p=>g.lineTo(...p));g.stroke()}
  for(const j of[3,5]){g.strokeStyle='#ffe45c';g.lineWidth=w*.6;g.beginPath();g.moveTo(...P[j]);g.lineTo(P[j][0]+(rnd(j,seed+5)-.5)*50,P[j][1]+16);g.lineTo(P[j][0]+(rnd(j,seed+6)-.5)*70,P[j][1]+30);g.stroke()}};
const flameAt=(g,x,y,z,w=1.5)=>{g.save();g.translate(x,y);Kit(g,w).flame(0,0,z);g.restore()};
const leafAt=(g,x,y,r,q,c='#4fb648')=>{g.save();g.translate(x,y);g.rotate(q);g.fillStyle=c;g.strokeStyle=INK;g.lineWidth=1.2;g.beginPath();g.moveTo(-r*1.3,0);g.quadraticCurveTo(0,-r,r*1.3,0);g.quadraticCurveTo(0,r,-r*1.3,0);g.fill();g.stroke();g.strokeStyle='#c8ff9a';g.lineWidth=.9;g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.stroke();g.restore()};
const rockAt=(g,x,y,r,q,c='#b58a62')=>{g.save();g.translate(x,y);g.rotate(q);const P=new Path2D;for(let j=0;j<7;j++)P.lineTo(Math.cos(j*.9)*r*(.8+rnd(j,r|0)*.35),Math.sin(j*.9)*r*(.8+rnd(j,r|0)*.35));P.closePath();g.fillStyle=shade(c,-.25);g.fill(P);g.save();g.clip(P);g.translate(-r*.2,-r*.25);g.fillStyle=c;g.fill(P);g.restore();g.strokeStyle=INK;g.lineWidth=1.6;g.stroke(P);g.restore()};
const dropAt=(g,x,y,r)=>{g.fillStyle='#2f9df0dd';g.strokeStyle=INK;g.lineWidth=1.2;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x-r*.3,y-r*.35,r*.28,0,7);g.fill()};
function attackFx(g,H,t,L,from,to,u,seed){const[x0,y0]=from,[x1,y1]=to,dir=x1>x0?1:-1,N=L==1?8:14,fade=Math.min(1,u*6,(1-u)*6);
  const along=(i,n,sp=.05)=>clamp(u*1.35-i*sp,0,1);
  if(L==3){g.fillStyle=`rgba(${{fire:'60,8,0',water:'0,20,70',leaf:'6,40,20',storm:'16,12,50',stone:'46,28,14',night:'18,4,48'}[t]},${.55*fade})`;g.fillRect(0,0,W,H)}
  if(t=='fire'){
    if(L==1)for(let i=0;i<N;i++){const v=along(i,N);if(v>0&&v<1)flameAt(g,lerp(x0,x1,v)+Math.sin(i*2+u*20)*6,lerp(y0,y1,v)-Math.sin(v*3.14)*16+8,11-i*.6)}
    if(L==2){const v=clamp(u*1.4,0,1),x=lerp(x0,x1,v),y=lerp(y0,y1,v)-Math.sin(v*3.14)*40;if(v<1){glowAt(g,x,y,44,'#ff8a24');for(let i=0;i<9;i++){const q=i*.7+u*24;flameAt(g,x+Math.cos(q)*13,y+Math.sin(q)*13+8,13)}flameAt(g,x,y+16,24)}}
    if(L==3){glowAt(g,x1,y1,110,'#ff7a2a');for(let i=0;i<26;i++){const q=(u*2.6+rnd(i))%1,X=x1+(rnd(i,2)-.5)*76*(1-q*.5)+Math.sin(u*18+i)*5;if(u>.12)flameAt(g,X,y1+44-q*130*ease(u*2),(26-q*16)*fade,2)}g.globalCompositeOperation='lighter';const w=58*ease(u*3)+1,PG=g.createLinearGradient(x1-w,0,x1+w,0);PG.addColorStop(0,'rgba(255,150,40,0)');PG.addColorStop(.5,`rgba(255,200,90,${.6*fade})`);PG.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=PG;g.fillRect(x1-w,0,w*2,y1+44);g.globalCompositeOperation='source-over'}}
  if(t=='water'){
    if(L==1)for(let i=0;i<N;i++){const v=along(i,N);if(v>0&&v<1)dropAt(g,lerp(x0,x1,v)+Math.sin(i*3)*5,lerp(y0,y1,v)-Math.sin(v*3.14)*22+Math.cos(i*3)*6,7-i*.4)}
    if(L==2){const v=clamp(u*1.3,0,1),x=lerp(x0-dir*20,x1+dir*40,v),y=lerp(y0,y1,v)+22;g.save();g.translate(x,y);g.scale(dir,1);g.globalAlpha=fade;g.fillStyle='#2f9df0';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(-60,20);g.quadraticCurveTo(-30,-10,-12,-52);g.quadraticCurveTo(26,-70,38,-34);g.quadraticCurveTo(14,-46,12,-18);g.quadraticCurveTo(10,8,40,20);g.closePath();g.fill();g.stroke();g.strokeStyle='#bfe9ff';g.lineWidth=4;g.beginPath();g.moveTo(-34,10);g.quadraticCurveTo(-10,-14,0,-48);g.stroke();g.fillStyle='#fff';for(let i=0;i<7;i++){g.beginPath();g.arc(-8+i*8,-54+Math.abs(i-3)*3+Math.sin(u*30+i)*2,6,0,7);g.fill()}g.restore();for(let i=0;i<6;i++)dropAt(g,x-dir*rnd(i,seed)*50,y-50*rnd(i,3),3+rnd(i)*3)}
    if(L==3){const v=ease(u*1.15),x=dir>0?-120+v*470:W+120-v*470;g.save();g.translate(x,0);g.scale(dir,1);for(const[k,c,o]of[[0,'#1f6fc0',-26],[1,'#2f9df0',0],[2,'#7fd0ff',16]]){g.fillStyle=c;g.globalAlpha=.9;g.beginPath();g.moveTo(-340,H);g.lineTo(-340,H*.34+k*16);for(let i=-340;i<=0;i+=12)g.lineTo(i+o,H*(.16+k*.1)+Math.sin(i*.05+u*14+k)*8+Math.max(0,-i-180)*.3);g.quadraticCurveTo(74+o,H*.1+k*16,82+o,H*.44+k*12);g.quadraticCurveTo(48+o,H*.3+k*12,34+o,H*.58);g.quadraticCurveTo(30+o,H*.86,76+o,H);g.fill()}g.globalAlpha=1;g.fillStyle='#fff';for(let i=0;i<22;i++){g.beginPath();g.arc(-120+i*9.5,H*.17-Math.sin(i*.16)*12+Math.sin(u*40+i)*3,7+rnd(i)*6,0,7);g.fill()}g.restore()}}
  if(t=='leaf'){
    if(L==1)for(let i=0;i<N;i++){const v=along(i,N);if(v>0&&v<1)leafAt(g,lerp(x0,x1,v)+Math.sin(i*2+u*12)*8,lerp(y0,y1,v)-Math.sin(v*3.14)*20+Math.cos(i*3)*8,8,u*26+i,i%2?'#4fb648':'#8fdc5a')}
    if(L==2){const n=7,k=ease(u*2)*(u>.75?(1-u)*4:1);for(let i=0;i<n;i++){const X=x1+(i-3)*13,h=(40+rnd(i,seed)*34)*clamp(k*1.6-Math.abs(i-3)*.12,0,1);g.fillStyle='#8a5a38';g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.moveTo(X-6,y1+36);g.quadraticCurveTo(X+(i-3)*3,y1+36-h*.5,X+(i-3)*5,y1+36-h);g.quadraticCurveTo(X+(i-3)*3+6,y1+36-h*.4,X+7,y1+36);g.fill();g.stroke();if(h>20)leafAt(g,X+(i-3)*4,y1+30-h*.7,7,i,'#8fdc5a')}}
    if(L==3)for(let i=0;i<54;i++){const q=(rnd(i)+u*1.3)%1,rr=(10+q*56)*ease(u*3)*fade,z=u*22+i*2.4;leafAt(g,x1+Math.cos(z)*rr,y1+44-q*130+Math.sin(z)*rr*.28,7+rnd(i,2)*5,z*2,['#4fb648','#8fdc5a','#2f8f4a','#ffcf3f'][i%4])}}
  if(t=='storm'){
    if(L==1)for(let i=0;i<5;i++){const v=along(i,N,.07);if(v>0&&v<1){const x=lerp(x0,x1,v),y=lerp(y0,y1,v);g.save();g.translate(x,y+Math.sin(u*40+i*2)*9);g.rotate(u*20+i);g.fillStyle='#ffe45c';g.strokeStyle=INK;g.lineWidth=1.3;g.beginPath();g.moveTo(-3,-12);g.lineTo(8,-2);g.lineTo(1,0);g.lineTo(4,12);g.lineTo(-8,1);g.lineTo(0,-1);g.closePath();g.fill();g.stroke();g.restore()}}
    if(L==2&&u>.15&&(u*22|0)%3){bolt(g,x1-12,-5,x1,y1+30,seed+(u*22|0),3.4);glowAt(g,x1,y1+24,46,'#ffe45c')}
    if(L==3){for(let i=0;i<9;i++){g.fillStyle=i%2?'#3a3560':'#544d80';g.beginPath();g.arc(i*32,6+Math.sin(u*6+i)*4-26*(1-ease(u*4)),26+rnd(i)*10,0,7);g.fill()}const q=u*26|0;if(u>.18&&u<.95){for(let i=0;i<3;i++)if((q+i)%3)bolt(g,x1-50+i*50,18,x1+(i-1)*16,y1+36,seed+q*3+i,3.6+i%2*2.5);glowAt(g,x1,y1+20,80,'#ffe45c');if(q%5==0){g.fillStyle='#ffffffaa';g.fillRect(0,0,W,H)}}}}
  if(t=='stone'){
    if(L==1)for(let i=0;i<7;i++){const v=along(i,N,.06);if(v>0&&v<1)rockAt(g,lerp(x0,x1,v)+Math.sin(i*4)*8,lerp(y0,y1,v)-Math.sin(v*3.14)*30,5+i%3*1.6,u*18+i)}
    if(L==2){const v=clamp(u*1.5,0,1);if(v<1)rockAt(g,lerp(x0,x1,v),lerp(y0,y1,v)-Math.sin(v*3.14)*70,24,u*9)}
    if(L==3)for(let i=0;i<22;i++){const q=clamp(u*2.1-rnd(i,seed)*1.1,0,1);if(q>0&&q<1)rockAt(g,x1+(rnd(i,3)-.5)*100-dir*(1-q)*60,-24+q*q*(y1+50),9+rnd(i,4)*17,u*8+i,['#b58a62','#8f7a6a','#c9a27a'][i%3])}}
  if(t=='night'){
    const orb=(x,y,r)=>{glowAt(g,x,y,r*2.4,'#a86aff');g.fillStyle='#3a1f78';g.strokeStyle='#e0b8ff';g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()};
    if(L==1)for(let i=0;i<4;i++){const v=along(i,N,.09);if(v>0&&v<1)orb(lerp(x0,x1,v)+Math.sin(u*16+i*2)*10,lerp(y0,y1,v)-Math.sin(v*3.14)*18,9-i*1.4)}
    if(L==2){g.save();g.translate(x1,y1);g.rotate((-1.9+u*3.6)*dir);g.globalAlpha=fade;glowAt(g,0,0,60,'#a86aff');g.fillStyle='#fff3b0';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.arc(0,0,44,-1.2,1.2);g.quadraticCurveTo(34,0,44*Math.cos(1.2),-44*Math.sin(1.2));g.fill();g.stroke();g.restore()}
    if(L==3){const r=54*ease(u*2.5)*fade;g.save();g.translate(x1,y1);for(let j=0;j<4;j++){g.rotate(u*5*(j%2?1:-1)+j);g.fillStyle=['#1a0a3a','#3a1f78','#6a3fc0','#0a0420'][j];starP(g,r*(1.5-j*.27),9,.72);g.fill()}g.restore();for(let i=0;i<5;i++){const q=i*1.3+.4,X=x1+Math.cos(q)*r*.6,Y=y1+Math.sin(q)*r*.5;if((u*7+i)%2<1.4){g.fillStyle='#ffe45c';g.beginPath();g.ellipse(X-4,Y,3,4.4*fade,.3,0,7);g.ellipse(X+5,Y,3,4.4*fade,-.3,0,7);g.fill()}}for(let i=0;i<24;i++){const q=(rnd(i)+u*1.5)%1,z=i*2.2+u*6;g.fillStyle='#e8d0ff';g.save();g.translate(x1+Math.cos(z)*120*(1-q),y1+Math.sin(z)*90*(1-q));starP(g,3.4);g.fill();g.restore()}}}}
// comic-book impact shape
const pow=(g,x,y,r,q,c)=>{g.save();g.translate(x,y);g.rotate(q);g.lineJoin='round';for(const[k,f]of[[1,INK],[.9,c],[.55,'#fff']]){g.fillStyle=f;starP(g,r*k,9,.62);g.fill()}g.restore()};
// ---------- big painted moments
function valley(g,H,t,lit,o={}){const night=!o.day;g.fillStyle=night?grad(g,0,0,0,H,'#0d0a30','#2c2266','#7a4f9a'):grad(g,0,0,0,H,'#4fb0f4','#bfe9ff','#ffe9c0');g.fillRect(0,0,W,H);
  if(night)for(let i=0;i<90;i++){g.fillStyle=`rgba(255,250,225,${.35+.35*Math.sin(t*1.5+i*3)+rnd(i)*.3})`;g.beginPath();g.arc(rnd(i,5)*W,rnd(i,6)*H*.6,.4+rnd(i,7)*.9,0,7);g.fill()}
  const mx=54,my=H*.2;glowAt(g,mx,my,60,'#fff3c8','70');g.fillStyle=night?'#fff3d0':'#fffbe8';g.beginPath();g.arc(mx,my,18,0,7);g.fill();
  ridge(g,H*.62,H*.42,9,6,night?'#3f3584':'#8fa8dc',H);
  g.save();g.translate(182,H*.34);if(lit>=7)glowAt(g,0,0,90+Math.sin(t*3)*5,'#ffc04a');g.drawImage(prop(lit>=7?'skylit':'skylamp',66*Q),-33,-44,66,66);g.restore();
  hills(g,H*.66,12,.028,1,night?'#2f2a72':'#6fb890',H);hills(g,H*.78,10,.035,4,night?'#231f5c':'#4f9f70',H);
  const L=[[40,.64],[98,.69],[150,.66],[216,.7],[70,.78],[132,.8]];L.forEach(([x,y],i)=>{const on=lit>i,z=17+i*1.4;if(on)glowAt(g,x,H*y-z*.55,34+Math.sin(t*3+i)*3,'#ffb040');g.drawImage(prop(on?'greatlit':'great',z*Q),x-z/2,H*y-z,z,z)});
  hills(g,H*.93,7,.04,2,night?'#15123e':'#2f7a4a',H);for(let i=0;i<9;i++){const z=34+rnd(i,3)*26;g.drawImage(prop(night?'gloom':'tree',z*Q),i*34-20,H*.97-z*.62,z,z)}}
const dragon=(g,x,y,z,t,o={})=>{g.save();g.translate(x,y+Math.sin(t*1.6)*5);g.rotate(Math.sin(t*.9)*.06+(o.r||0));if(o.flip)g.scale(-1,1);if(o.glow)glowAt(g,0,0,z*.8,'#b48aff','88');g.drawImage(o.sil?white('aurowyrm',z*Q,o.sil):mon('aurowyrm',z*Q),-z/2,-z/2,z,z);g.restore()};
const rays=(g,x,y,t,c='#ffffff26',n=12,R=300)=>{g.save();g.translate(x,y);g.rotate(still?0:t*.25);g.fillStyle=c;for(let i=0;i<n;i++){g.rotate(6.283/n);g.beginPath();g.moveTo(0,0);g.lineTo(-R*.1,-R);g.lineTo(R*.1,-R);g.fill()}g.restore()};
