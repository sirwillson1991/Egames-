// The opening battle: E against Nate Daddy, a movie drawn live in code. It plays in full the first time each player signs in
// on a phone, then as a two second VS flash each time the arcade is opened. Nobody wins: the real stars settle it.
// Every picture depends only on the time t, so a scene can be looked at or retimed without playing the whole thing.
const EGBattle=(()=>{
const{TAU,lerp,clamp,al,art,wipe,face,fighter,bust,ball,paddle,glow,ray,cloud,tint,rider,cartSp,troll,breed,drawDragon}=BattleArt;
// when each scene starts, in seconds. One bar of music is 1.6 s: keep scenes on whole bars (score.js follows these times)
const CUT={storm:0,paddle:6.4,corner:11.2,mine:16,fall:20.8,ride:22.4,pass:27.2,beam:28.8,vs:33.6,chuck:36.2};
const LINE='You two done?',NAME={e:'E',nate:'Nate Daddy'},COL={e:'#e2303a',nate:'#2f8f5a'},KEY='egames-battle';
const seg=(t,a,b)=>clamp((t-a)/(b-a)),out=t=>1-(1-t)**3,inn=t=>t*t*t,io=t=>t*t*(3-2*t),back=t=>1+2.7*(t-1)**3+1.7*(t-1)**2,sin=Math.sin,cos=Math.cos,abs=Math.abs;
let g,cv,W,H,U,D,hw,hh,P,Q,T=0; // U = screen px per drawing unit, hw and hh = half the screen in units, P = tall screen, Q = sprite sharpness
function size(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2)*soft;cv.width=Math.round(W*D);cv.height=Math.round(H*D);U=Math.sqrt(W*H)/600;hw=W/2/U;hh=H/2/U;P=H>W;Q=Math.max(1,Math.min(3.5,U*D));if(Q!=size.q){wipe();size.q=Q}}let soft=1;
// ---------- drawing helpers. Everything is centred on (0,0)
const at=(x,y,z,r,f)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(z!=1)g.scale(z,z);f();g.restore()};
const fill=(c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.fillRect(-hw*2,-hh*2,hw*4,hh*4);g.globalAlpha=1};
const grad=(stops,y0=-hh,y1=hh)=>{const G=g.createLinearGradient(0,y0,0,y1);stops.forEach(([p,c])=>G.addColorStop(p,c));g.fillStyle=G;g.fillRect(-hw*2,-hh*2,hw*4,hh*4)};
const light=(x,y,r,c,a=1)=>{if(a<=0||r<=0)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a);g.drawImage(glow(c),x-r,y-r,r*2,r*2);g.restore()};
const ring=(x,y,r,a)=>{if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a);g.drawImage(ray(),x-r,y-r,r*2,r*2);g.restore()};
const invert=()=>{g.save();g.globalCompositeOperation='difference';fill('#fff');g.restore()};
const poly=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach(p=>g.lineTo(p[0],p[1]));g.fill()};
// lines rushing to a point
function zoom(x,y,inner,n,seed,c,a){const R=Math.hypot(hw,hh)*1.6;g.save();g.globalAlpha=a;g.fillStyle=c;g.beginPath();for(let i=0;i<n;i++){const t=(i+rnd(i,seed))/n*TAU,w=.006+rnd(seed,i)*.03,r=inner*(1+rnd(i+9,seed)*.7);g.moveTo(x+cos(t)*r,y+sin(t)*r);g.lineTo(x+cos(t-w)*R,y+sin(t-w)*R);g.lineTo(x+cos(t+w)*R,y+sin(t+w)*R)}g.fill();g.restore()}
// streaks flying past at an angle
function streaks(t,ang,speed,n,c,a,len=160,w=2.4){const R=Math.hypot(hw,hh)+len;g.save();g.rotate(ang);g.globalAlpha=a;g.fillStyle=c;for(let i=0;i<n;i++){const v=speed*(.6+rnd(i,4)*.8),x=R-((t*v+rnd(i,1)*9999)%(R*2)),y=(rnd(i,2)*2-1)*R,l=len*(.4+rnd(i,3));g.fillRect(x-l/2,y,l,w*(.4+rnd(i,5)))}g.restore()}
function bolt(x0,y0,x1,y1,seed,w,c,a=1){if(a<=0)return;const L=[[x0,y0]],n=12,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1;for(let i=1;i<n;i++){const j=(rnd(i,seed)-.5)*l*.14;L.push([x0+dx*i/n-dy/l*j,y0+dy*i/n+dx/l*j])}L.push([x1,y1]);
  g.save();g.globalCompositeOperation='lighter';g.lineJoin=g.lineCap='round';const go=(W,C,A)=>{g.globalAlpha=A*a;g.strokeStyle=C;g.lineWidth=W;g.beginPath();L.forEach(p=>g.lineTo(...p));for(const i of[3,6,8]){const[x,y]=L[i],q=(rnd(i,seed+3)-.5)*2;g.moveTo(x,y);g.lineTo(x+dy/l*q*l*.1+dx*.06,y-dx/l*q*l*.1+dy*.06);g.lineTo(x+dy/l*q*l*.17+dx*.13,y-dx/l*q*l*.13+dy*.14)}g.stroke()};go(w*6,c,.18);go(w*2.6,c,.5);go(w,'#fff',1);g.restore()}
// sparks that burst from a point: age in seconds
function burst(x,y,age,n,seed,cols,v=320,life=.6,grav=260,sz=4){if(age<0||age>life)return;const k=1-age/life;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=rnd(i,seed)*TAU,s=v*(.25+rnd(seed,i)*.9),d=s*age*(1-age*.5),px=x+cos(a)*d,py=y+sin(a)*d+grav*age*age;g.globalAlpha=k;g.strokeStyle=cols[i%cols.length];g.lineWidth=sz*k*(.5+rnd(i,8));g.lineCap='round';g.beginPath();g.moveTo(px,py);g.lineTo(px-cos(a)*s*.05,py-sin(a)*s*.05-grav*age*.05);g.stroke()}g.restore()}
// chunky brick confetti
function chunks(x,y,age,n,seed,v=300,life=1.1){if(age<0||age>life)return;const C=['#e2303a','#ffc62e','#43b649','#2f8ff0','#ff8f1f'];for(let i=0;i<n;i++){const a=rnd(i,seed)*TAU,s=v*(.3+rnd(seed,i)),px=x+cos(a)*s*age,py=y+sin(a)*s*age+380*age*age,z=(5+rnd(i,7)*8)*(1-age/life*.5);at(px,py,1,age*8*(rnd(i,6)-.5)*2,()=>{g.fillStyle=INK;g.fillRect(-z-1.5,-z*.6-1.5,z*2+3,z*1.2+3);g.fillStyle=C[i%5];g.fillRect(-z,-z*.6,z*2,z*1.2);g.fillRect(-z*.7,-z*.95,z*.5,z*.4);g.fillRect(z*.2,-z*.95,z*.5,z*.4)})}}
const FONT='"Lilita One","Arial Black",sans-serif';
function words(s,x,y,z,o={}){g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.skew)g.transform(1,0,o.skew,1,0,0);g.font=`${z}px ${FONT}`;g.textAlign=o.align||'center';g.textBaseline='middle';const w=g.measureText(s).width;if(o.max&&w>o.max)g.scale(o.max/w,o.max/w);g.lineJoin='round';if(o.drop){g.strokeStyle=g.fillStyle=o.drop;g.lineWidth=z*.24;g.strokeText(s,0,z*.09);}g.strokeStyle=o.line||INK;g.lineWidth=z*(o.lw??.2);g.strokeText(s,0,0);if(o.top){const G=g.createLinearGradient(0,-z*.4,0,z*.4);G.addColorStop(0,o.top);G.addColorStop(.5,o.mid||o.top);G.addColorStop(.52,o.low);G.addColorStop(1,o.end||o.low);g.fillStyle=G}else g.fillStyle=o.c||'#fff';g.fillText(s,0,0);g.restore();return o.max?Math.min(w,o.max):w}
// the name of each game slams across
function title(s,t,c,y=hh*.66){if(!P)y=hh*.7;if(t<0||t>1.25)return;const i=out(seg(t,0,.16)),o=inn(seg(t,1,1.25)),x=lerp(-hw*2.4,0,i)+t*14+o*hw*2.6,z=P?50:42;g.save();g.translate(0,y);g.rotate(-.07);const h=z*.72*Math.min(1,seg(t,0,.1)*1.2)*(1-o);poly([[-hw*1.5,-h],[hw*1.5,-h*.8],[hw*1.5,h*.8],[-hw*1.5,h]],INK);poly([[-hw*1.5,-h*.8],[hw*1.5,-h*.62],[hw*1.5,h*.62],[-hw*1.5,h*.8]],c);g.save();g.beginPath();g.rect(-hw*1.5,-h*.7,hw*3,h*1.4);g.clip();g.globalAlpha=.25;for(let k=0;k<9;k++)poly([[((k*.27+t*1.1)%2.4-1.2)*hw*1.3,-h],[((k*.27+t*1.1)%2.4-1.2)*hw*1.3+22,-h],[((k*.27+t*1.1)%2.4-1.2)*hw*1.3-16,h],[((k*.27+t*1.1)%2.4-1.2)*hw*1.3-38,h]],'#fff');g.restore();words(s,x,0,z,{skew:-.18,max:hw*1.72});g.restore()}
const who=(id,x,y,z,p)=>at(x,y,z,0,()=>fighter(g,id=='e'?'hero':'nate',p,Q*z));
const clouds=(t,y,n,a,b,z,v,op=1,sd=0)=>{g.globalAlpha=op;const span=hw*2+260*z;for(let i=0;i<n;i++){const x=((i+rnd(i,sd))/n*span+t*v)%span;g.drawImage(cloud(i%4,a,b),(x<0?x+span:x)-hw-240*z,y+(rnd(i,sd+5)-.5)*60*z-65*z,220*z,130*z)}g.globalAlpha=1};
const noise=(t,i)=>(rnd(Math.floor(t*30),i)-.5)*2;
// ---------- the storm and the two islands
const sky=(t,hot=0)=>{grad([[0,'#070718'],[.45,'#1c1a4a'],[.75,'#4a2a6e'],[1,'#8a3a62']]);light(0,hh*.55,hw*1.5+120,'#c0508a',.35);clouds(t,-hh*.82,6,'#2c2a5c','#131233',1.9,9,.95,1);clouds(t,-hh*.5,5,'#3a3272','#1b1944',1.5,15,.8,2);if(hot){g.globalCompositeOperation='lighter';fill('#7f8cff',hot*.35);g.globalCompositeOperation='source-over'}clouds(t,hh*.95,6,'#6a3f86','#2b1d52',1.8,-12,.95,3)};
const rain=(t,a=.35)=>streaks(t,1.9,1500,44,'#b9c8ff',a,46,1.5);
const isle=c=>art('isle'+c,240,210,Q,c2=>{const k=Kit(c2,2.6);k.p('M14 62L226 62L196 112L168 124L150 168L122 200L96 166L70 128L42 112Z','#7a4c36',9);k.s('M52 84h40M110 92h44M168 82h30M78 108h40M128 118h28M98 138h34M112 160h18',3,'#54301f');for(let i=0;i<10;i++)k.p(`M${20+i*20.5} 42h14v10h-14z`,i%3==1?c:'#4fb84e',2);k.p('M10 48h220v17h-220z','#4fb84e',5);for(const[x,y,h]of[[18,0,46],[30,14,32]])k.p(`M${x} ${y}h16v${h}h-16z`,x==18?c:'#ffc62e',3);k.p('M192 20h26v26h-26z',c,3);k.p('M186 8h38l-6 13h-26z','#ffc62e',3)});
function twoIsles(t,gap=1,lit=0){const A=P?[-hw*.5*gap,hh*.34]:[-hw*.56*gap,hh*.28],B=P?[hw*.5*gap,-hh*.06]:[hw*.56*gap,hh*.16];[[A,'e','#e2303a',1],[B,'nate','#2f8f5a',-1]].forEach(([p,id,c,d],i)=>{const y=p[1]+sin(t*1.3+i*2)*6,z=P?1:1.05;light(p[0],y-40,150,i?'#5affb0':'#ff6a6a',.3);at(p[0],y,z,0,()=>{const dark=(im,x,y2,w,h)=>{g.drawImage(tint(im,i?'#7dffc8':'#ff9a8a','r'+i),x-1.6*d,y2-2.4,w,h);g.drawImage(im,x,y2,w,h);g.globalAlpha=.86*(1-lit);g.drawImage(tint(im,'#120f2e','d'+i),x,y2,w,h);g.globalAlpha=1};
    const f=art('stand'+id,140,140,Q*z,c2=>{const s=g;g=c2;g.translate(70,92);fighter(g,id=='e'?'hero':'nate',{dir:d,mad:1,armF:id=='e'?[22,-12]:[20,-2],armB:id=='e'?[-22,-4]:[-20,2],legB:[-16,26],legF:[15,26],glove:0},Q*z);g=s});dark(f,-70,-93,140,140);dark(isle(c),-120,-22,240,210)})})}
function wait(t){const p=t%4.8,f=p>2.2&&p<2.5?1-seg(p,2.2,2.5):0;sky(t,f);if(f)bolt(hw*(rnd(t/4.8|0,2)-.5)*1.4,-hh,hw*(rnd(t/4.8|0,3)-.5)*.7,hh*.1,t/4.8|0,3,'#9ab0ff',f);twoIsles(t,1,f*.5);rain(t);const z=P?92:100;words('E GAMES',0,-hh*.62,z,{top:'#fff3b0',mid:'#ffc62e',low:'#ff9a1f',end:'#ffd75e',drop:'#0c0a22',max:hw*1.7});words('TAP TO BEGIN',0,hh*.78,P?36:34,{c:'#fff',max:hw*1.6,rot:0});light(0,hh*.78,170,'#7f8cff',.18+.14*sin(t*4))}
function closeup(id,s){const d=id=='e'?1:-1,wk=id=='e'?.55:.5,open=s>wk;const fl=seg(s,wk,wk+.5),hot=s>wk?(1-fl):0;sky(s+20,hot);zoom(0,-10,Math.min(hw,hh)*.9,46,(s*12|0)+3,id=='e'?'#ff8a8a':'#8affc0',open?.13+.25*hot:.05);
  const z=(P?hw/56:hh/56)*(1+s*.07),dx=d*(s-.8)*-12,sh=open?0:1,f=bust(id=='e'?'hero':'nate',Math.ceil(Q*z*.58*2)/2,sh);
  at(dx,P?-20:10,z,d*.03,()=>{const r=id=='e'?'#ffb0a0':'#9dffd0';g.drawImage(tint(f,r,'rim'+id+sh),-69.8-1.3*d,-45.6,139.5,116.3);g.drawImage(tint(f,'#a8c4ff','rim2'+id+sh),-69.8+1.1*d,-45,139.5,116.3);g.drawImage(f,-69.8,-44.2,139.5,116.3);g.globalAlpha=open?.4*(1-hot)+.04:.84;g.drawImage(tint(f,'#15113a','dk'+id+sh),-69.8,-44.2,139.5,116.3);g.globalAlpha=1;
    // the glint
    const u=seg(s,wk,wk+.42);if(u>0&&u<1){const a=sin(u*3.14);for(const x of id=='e'?[9]:[-9.5,9.5]){const X=x+(id=='e'?0:3),Y=id=='e'?-1:-2;light(X,Y,20*a,'#dff0ff',1);poly([[X-26*a,Y],[X,Y-1.1],[X+26*a,Y],[X,Y+1.1]],'#fff');poly([[X,Y-20*a],[X+1.1,Y],[X,Y+20*a],[X-1.1,Y]],'#fff')}}
    if(id=='nate'&&open){g.save();g.beginPath();for(const x of[-9.5,9.5]){g.moveTo(x+7.6,-1);g.ellipse(x,-1,7.6,7,0,0,TAU)}g.clip();const q=lerp(-30,34,seg(s,wk,wk+.55));poly([[q,-12],[q+7,-12],[q-1,10],[q-8,10]],'#ffffffd0');poly([[q+10,-12],[q+12,-12],[q+4,10],[q+2,10]],'#ffffffb0');g.restore()}});
  {const y=(P?-20:10)+66*z;clouds(s+5,y,5,'#4a3f86','#211d52',2.1,26,1,11);clouds(s+9,y+90,5,'#5a3f86','#2b1d52',2.3,-18,1,12);const G=g.createLinearGradient(0,y+60,0,y+200);G.addColorStop(0,'#2b1d5200');G.addColorStop(1,'#2b1d52');g.fillStyle=G;g.fillRect(-hw*1.2,y+60,hw*2.4,hh*2)}
  rain(s,.4);if(open){const a=out(seg(s,wk,wk+.18)),n=NAME[id],z2=id=='e'?(P?210:170):(P?74:80);words(n,lerp(d*-hw*2,id=='e'?(P?-hw*.45:-hw*.66):0,a)+s*8*d,P?hh*.6:id=='e'?hh*.42:hh*.7,z2,{skew:-.16,c:id=='e'?'#ff3d48':'#3fc878',max:hw*1.8,lw:.14,drop:'#0c0a22'})}}
function leap(s){const k=io(seg(s,0,1.25)),near=seg(s,.2,1.3);sky(s+30,near*.4);zoom(0,0,Math.min(hw,hh)*.55,60,(s*14|0),'#cfd6ff',.1+.25*near);const z=(P?1.5:1.7)+near*.5,sp0=(1-out(k))*.85+.12,ay=-sin(k*3)*70*(1-k*.3);
  const pz=s<.28?{legF:[13,20],legB:[-13,22],armF:[10,4],armB:[-18,4],y:6}:{legF:[20,8],legB:[-22,18],armB:[-20,-30],armF:[24,-34],foot:.5};
  for(const[id,d]of[['e',-1],['nate',1]]){const x=d*hw*1.15*sp0+d*(P?46:60),y=(P?-d*hh*.42*sp0:0)+ay+30;for(let i=3;i>0;i--){g.globalAlpha=.16;const u=Math.max(0,k-i*.05),q=(1-out(u))*.85+.12;who(id,d*hw*1.15*q+d*(P?46:60),(P?-d*hh*.42*q:0)-sin(u*3)*70*(1-u*.3)+30,z,{...pz,dir:-d,mad:1,yell:1,rot:.28})}g.globalAlpha=1;light(x,y-20,130,d<0?'#ff5a4a':'#3fe08a',.5);who(id,x,y,z,{...pz,dir:-d,mad:1,yell:1,rot:.28,tilt:-.2})}
  rain(s*.4,.4);const c=seg(s,1.25,1.6);if(c>0){light(0,-20,lerp(60,hw+hh,c),'#ffffff',1);ring(0,-20,(hw+hh)*c*1.2,1-c);bolt(-hw,-hh*.9,0,-20,(s*20|0),4,'#9ab0ff');bolt(hw,hh*.9,0,-20,(s*20|0)+5,4,'#9ab0ff');fill('#fff',c*c)}}
function storm(s){if(s<1.6){const f=Math.max(1-seg(s,0,.5),s>.75?(1-seg(s,.75,1.1))*.7:0),z=1+io(seg(s,0,1.6))*.28;at(0,0,z,0,()=>{sky(s+10,f);bolt(hw*.1,-hh*1.1,-hw*.42,hh*.02,7,5,'#9ab0ff',1-seg(s,.05,.45));bolt(-hw*.2,-hh*1.1,hw*.45,-hh*.3,12,4,'#9ab0ff',s>.75?1-seg(s,.8,1.15):0);twoIsles(s+10,1,f*.8)});rain(s);if(s<.07)fill('#fff',.9)}
  else if(s<3.2)closeup('e',s-1.6);else if(s<4.8)closeup('nate',s-3.2);else leap(s-4.8)}
// ---------- Thunder Paddle
const HITS=[0,.8,1.6,2,2.4,2.8,3,3.2,3.4,3.6,3.8]; // E hits the even ones
function pong(s){const fast=seg(s,1.4,3.6),last=s>=3.8,A=P?[-hw*.48,hh*.4]:[-hw*.66,hh*.3],B=P?[hw*.5,-hh*.2]:[hw*.66,hh*.3],z=P?1.9:1.7;
  const mx=s<3?0:sin(s*9)*10,zz=1+fast*.12;g.save();g.scale(zz,zz);g.rotate((P?0:.0)+noise(s,1)*.004*fast);g.translate(mx,0);
  grad([[0,'#12062e'],[.5,'#3a1270'],[.62,'#7a22a8'],[1,'#1c0a44']]);const hz=P?-hh*.34:-hh*.16;light(0,hz,hw*1.3,'#ff5ad0',.5+.2*fast);
  // crowd, then the neon floor
  for(let r=0;r<3;r++)for(let i=-16;i<17;i++){const x=i*hw/12+(r%2)*hw/24,j=abs(sin(s*8+i*1.7+r))*9*(.4+fast);g.fillStyle=['#2b0f5c','#22094c','#1a063c'][r];g.beginPath();g.arc(x,hz-26+r*15-j,10+r*1.5,0,TAU);g.fill();if((i+r)%3==0)g.fillRect(x-14,hz-44+r*15-j,4,22)}
  g.fillStyle='#1a0840';g.fillRect(-hw*2,hz+12,hw*4,hh*3);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#c04aff';for(let i=-14;i<=14;i++){g.globalAlpha=.5;g.lineWidth=1.6;g.beginPath();g.moveTo(i*hw*.12,hz+12);g.lineTo(i*hw*.75,hh*1.3);g.stroke()}for(let i=0;i<12;i++){const u=((i+s*(1+fast*2))%12)/12,y=hz+12+(hh*1.3-hz)*u*u;g.globalAlpha=.15+.5*u;g.lineWidth=1+u*2.5;g.beginPath();g.moveTo(-hw*1.4,y);g.lineTo(hw*1.4,y);g.stroke()}g.globalAlpha=.9;g.strokeStyle='#5af0ff';g.lineWidth=4;g.beginPath();g.moveTo(P?-hw*1.3:0,P?hh*.25:hz+12);g.lineTo(P?hw*1.3:0,P?-hh*.12:hh*1.4);g.stroke();g.restore();
  let i=0;while(i<HITS.length-1&&s>=HITS[i+1])i++;const t0=HITS[i],t1=HITS[i+1]??4.3,u=clamp((s-t0)/(t1-t0)),a=i%2?B:A,b=i%2?A:B,dA=i%2?-1:1;
  const pos=u=>[lerp(a[0]+dA*46,b[0]-dA*46,u),lerp(a[1],b[1],u)-30-sin(u*3.14)*lerp(110,10,fast)];
  if(fast>.2)zoom(0,0,Math.min(hw,hh)*.8,50,s*16|0,'#ffd0ff',fast*.3);
  const pose=(id,n)=>{const mine=HITS.map((h,k)=>k%2==n?h:null).filter(h=>h!==null),prev=Math.max(...mine.filter(h=>h<=s+1e-6),-9),next=Math.min(...mine.filter(h=>h>s),9),since=s-prev,to=next-s,sw=since<.28?1-since/.28:0,ready=seg(.3-to,0,.3);const hx=since<.2?lerp(6,36,out(since/.2)):lerp(24,-8,ready),hy=since<.2?lerp(-42,-16,out(since/.2)):lerp(-16,-44,ready);return{dir:n?-1:1,mad:1,yell:sw>.2||s>3,armF:[hx,hy],armB:[-22,-10+sin(s*9)*3],legF:[18+sw*6,26],legB:[-18,26],rot:sw*.16-ready*.1,y:-abs(sin(s*10))*2-sw*6,prop:paddle(n?'#37b46c':'#e8404a')}};
  for(const[id,p,n]of[['nate',B,1],['e',A,0]]){g.fillStyle='#0006';g.beginPath();g.ellipse(p[0],p[1]+30*z,42*z,8*z,0,0,TAU);g.fill();light(p[0],p[1]-20,120,n?'#3fe08a':'#ff5a5a',.35);who(id,p[0],p[1],z,pose(id,n))}
  const fc=fast<.3?'#8af0ff':fast<.65?'#ffd23a':'#ff7a1f';
  if(!last){for(let j=14;j>0;j--){const v=u-j*.028*(1+fast*1.5);if(v<0)continue;const[x,y]=pos(v);light(x,y,(24-j)*(1.1+fast*1.5),fc,.6*(1-j/15))}const[x,y]=pos(u);light(x,y,46+fast*50,fc,1);g.fillStyle='#fff';g.beginPath();g.arc(x,y,9+fast*5,0,TAU);g.fill();
    const[hx,hy]=pos(0);burst(hx,hy,s-t0,16+fast*20|0,i,['#fff',fc,'#ff8ad8'],260+fast*260,.45,120,5);ring(hx,hy,(s-t0)*420,.8-(s-t0)*2.5)}
  g.restore();
  if(last){const v=s-3.8,e=inn(seg(v,0,.95)),r=lerp(14,(hw+hh)*.95,e),x=lerp(A[0]+40,0,out(seg(v,0,.7))),y=lerp(A[1]-30,0,out(seg(v,0,.7)));if(v<.06){invert();return}zoom(x,y,r*1.05,70,s*18|0,'#ffe0a0',.5);flames(x,y,r,s)}
  title('Thunder Paddle',s-.15,'#a030e0')}
const flames=(x,y,r,t)=>{for(let i=0;i<16;i++){const a=i/16*TAU+t*2.4,q=r*(1.15+.22*sin(t*13+i*2.3));light(x+cos(a)*r*.55,y+sin(a)*r*.55,q,i%2?'#ff5a14':'#ff9a1f',.5)}light(x,y,r*1.9,'#ff8a24',.9);g.fillStyle='#fff6d0';g.beginPath();g.arc(x,y,r*.82,0,TAU);g.fill();light(x,y,r*1.3,'#ffe45c',.8)};
// ---------- Top Corner
const night=(t,hz)=>{grad([[0,'#061430'],[.5,'#12386a'],[1,'#1d5a8a']],-hh,hz);g.fillStyle='#0b1c3c';g.fillRect(-hw*2,hz-86,hw*4,90);for(let r=0;r<5;r++)for(let i=-22;i<23;i++){const x=i*hw/17+(r%2)*hw/34,y=hz-78+r*15-abs(sin(t*7+i*2.1+r*1.3))*6;g.fillStyle=['#e2303a','#2f8f5a','#ffc62e','#dfe6ff','#4a76c0'][(i*7+r*3+900)%5];g.globalAlpha=.5;g.beginPath();g.arc(x,y,5.5,0,TAU);g.fill()}g.globalAlpha=1;
  for(let i=0;i<7;i++){const a=rnd(Math.floor(t*6),i);if(a>.5)light((rnd(i,Math.floor(t*6))*2-1)*hw,hz-60-rnd(i,3)*30,22,'#ffffff',.9)}for(const x of[-.74,.74])for(const j of[-1,0,1]){light(x*hw+j*18,-hh*.72,P?80:70,'#dff0ff',.7)}for(const x of[-.86,.86]){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.07;poly([[x*hw,-hh*.8],[-x*hw*.9,hh],[-x*hw*.1,hh]],'#dff0ff');g.restore()}};
const grass=(hz,t=0)=>{const n=12;for(let i=0;i<n;i++){const a=(i/n)**1.7,b=((i+1)/n)**1.7;g.fillStyle=i%2?'#2f9a46':'#38ab50';g.fillRect(-hw*2,lerp(hz,hh*1.25,a),hw*4,lerp(hz,hh*1.25,b)-lerp(hz,hh*1.25,a)+1)}};
function corner(s){
  if(s<1.6){const hz=P?-hh*.02:-hh*.1,by=P?hh*.42:hh*.46,bx=P?hw*.24:hw*.16,kick=1.2,k=s-kick,r0=P?34:32,zz=1+seg(s,0,1.6)*.08;at(0,0,zz,0,()=>{night(s,hz);grass(hz);
    const run=seg(s,.1,kick),x=lerp(-hw*1.4,bx-62,1-(1-run)**1.4),z=P?2:1.9,st=s*19,air=run<1;const y=by-26*z+12;g.fillStyle='#0004';g.beginPath();g.ellipse(x,by+12,50,9,0,0,TAU);g.fill();
    let p;if(s<kick-.18)p={legF:[sin(st)*20,24-Math.max(0,cos(st))*12],legB:[-sin(st)*20,24-Math.max(0,-cos(st))*12],armF:[-sin(st)*20+4,-4],armB:[sin(st)*20-4,-4],rot:.18,y:-abs(sin(st))*4};
    else if(s<kick)p={legF:[-28,12],legB:[4,26],armF:[-10,-26],armB:[14,-16],rot:-.16,foot:-.6};else{const q=out(seg(k,0,.14));p={legF:[lerp(-20,36,q),lerp(22,2,q)],legB:[-4,26],armF:[-20,-26],armB:[18,-30],rot:-.22*q,foot:-.7,yell:1}}
    for(let i=4;i>0&&k<0;i--){g.globalAlpha=.1;who('e',x-i*16,y,z,{...p,mad:1})}g.globalAlpha=1;who('e',x,y,z,{...p,mad:1});
    if(s<.5&&air){light(bx,by,120*(1-s*2),'#ff8a24',1-s*2)}// still glowing from the paddle
    if(k<0){g.fillStyle='#0004';g.beginPath();g.ellipse(bx,by+14,r0*.9,7,0,0,TAU);g.fill();const r=lerp((hw+hh)*.9,r0,out(seg(s,0,.3)));ball(g,lerp(0,bx,out(seg(s,0,.3))),lerp(0,by-r0+12,out(seg(s,0,.3))),r,s*3*(1-seg(s,0,.5)));if(s<.3)flames(lerp(0,bx,out(s/.3)),lerp(0,by-20,out(s/.3)),r*.9*(1-s/.3),s)}
    else{const q=out(seg(k,0,.35)),X=bx+q*hw*1.6,Y=by-22-q*hh*.9;for(let i=8;i>0;i--)light(lerp(X,bx,i*.08),lerp(Y,by-22,i*.08),40-i*3,'#8ae0ff',.5);ball(g,X,Y,r0*(1+q),k*20);for(let i=0;i<22;i++){const a=-rnd(i,3)*2.2-.4,v=(120+rnd(i,4)*260)*k;g.fillStyle=i%3?'#58cf68':'#7a4c2c';at(bx+cos(a)*v,by+sin(a)*v+700*k*k,1,i+k*9,()=>g.fillRect(-4,-2,9,4))}ring(bx,by-20,k*900,1-k*2.6);zoom(bx,by-20,90,50,s*18|0,'#fff',.5*(1-k*2))}});
    if(k>=0&&k<.06)invert()}
  else{const slow=seg(s,2.5,4.8),q=s<2.5?seg(s,1.6,2.5)*.5:.5+out(slow)*.47,hz=P?-hh*.06:hh*.02;
    // goal straight ahead, keeper flying, ball bending for the corner. We never see if it goes in
    const gw=P?hw*.86:hw*.52,gh=P?hh*.4:hh*.95,gy=P?hh*.16:hh*.5,zz=1+io(slow)*.3;at(io(slow)*(P?-hw*.18:-hw*.1),io(slow)*(P?hh*.1:hh*.14),zz,-.05*io(slow),()=>{night(s*(s>2.5?.35:1),hz);grass(hz);
      g.save();g.strokeStyle='#ffffff55';g.lineWidth=1.3;g.beginPath();const sag=q>.9?(q-.9)*40:0;for(let i=0;i<=16;i++){const x=lerp(-gw,gw,i/16);g.moveTo(x,gy-gh);g.quadraticCurveTo(x*.96,gy-gh*.5,x*.9,gy-8)}for(let i=0;i<=9;i++){const y=lerp(gy-gh,gy-8,i/9);g.moveTo(-gw*(1-i*.011),y);g.quadraticCurveTo(0,y+6,gw*(1-i*.011),y)}g.stroke();g.lineCap='round';for(const[w,c]of[[13,INK],[8,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-gw,gy);g.lineTo(-gw,gy-gh);g.lineTo(gw,gy-gh);g.lineTo(gw,gy);g.stroke()}g.restore();
      const end=[gw*.8,gy-gh*.83],dive=io(seg(q,.36,1)),kx=lerp(-gw*.4,P?-gw*.03:gw*.2,dive),ky=lerp(gy-30,gy-gh*(P?.5:.56),out(dive)),kz=P?1.55:1.45,rt=lerp(0,1.02,dive);
      g.fillStyle='#0004';g.beginPath();g.ellipse(kx,gy+12,54,8,0,0,TAU);g.fill();for(let i=3;i>0&&slow>0;i--){g.globalAlpha=.1;at(kx-i*20,ky+i*13,kz,rt,()=>fighter(g,'nate',KEEP(dive),Q*kz))}g.globalAlpha=1;at(kx,ky,kz,rt,()=>fighter(g,'nate',KEEP(dive),Q*kz));
      // the wall: Chuck and Blaze jump as it sails over
      const w=seg(s,1.6,2.5);if(w<1){const y=hh*.5+w*w*hh*.9,x=-hw*.3+w*hw*-.5,j=sin(seg(w,0,.9)*3.14)*50,z=(P?150:140)*(1+w*.8);g.drawImage(CastKit.sprite('blaze',Math.round(150*Q),'up',0,'jump'),x-z*.95,y-z*.5-j,z*.92,z*.92);g.drawImage(CastKit.sprite('chris',Math.round(150*Q),'up',0,'jump'),x-z*.15,y-z*.6-j*.8,z,z)}
      const bp=v=>{const bx=lerp(-hw*.05,end[0],v)+sin(v*3.14)*hw*.24,by=lerp(hh*.9,end[1],out(v))-sin(v*3.14)*hh*.16;return[bx,by,lerp(P?120:100,19,out(v))]};for(let j=16;j>0;j--){const v=q-j*.022;if(v<0)continue;const[x,y,r]=bp(v);light(x,y,r*1.5*(1-j/20),'#8ae0ff',.42*(1-j/17))}const[x,y,r]=bp(q);light(x,y,r*2.4,'#bff0ff',.7);ball(g,x,y,r,s*(s<2.5?14:2.2))});
    if(s<1.68)fill('#fff',1-seg(s,1.6,1.68));if(slow>0){g.save();g.globalCompositeOperation='saturation';fill('#888',Math.min(.55,slow*2));g.restore();const pulse=(s*1.25%1);light(0,0,(hw+hh)*.9,'#ffffff',.14*(1-pulse));zoom(0,0,Math.min(hw,hh)*1.05,36,s*7|0,'#000',.35)}const f=seg(s,4.62,4.8);if(f)fill('#fff',f)}
  title('Top Corner',s-.45>1.2?9:s-.25,'#1f8fe0',P?-hh*.52:-hh*.55)}
const KEEP=d=>({mad:1,yell:d>.3,glove:'#ffc62e',armF:[lerp(18,26,d),lerp(-8,-52,d)],armB:[lerp(-20,2,d),lerp(-8,-54,d)],legF:[lerp(12,10,d),lerp(26,32,d)],legB:[lerp(-14,-16,d),lerp(24,36,d)],bend:3,nopack:1,y:d?0:-abs(sin(d*9))*3,look:d>.25?'right':'down',tilt:d*-.45});
// ---------- Goblin Mine Run
const wall2=(n,c,b,hgt)=>art('rock'+n+(P?1:0),640,hgt,1.4,c2=>{c2.fillStyle=c;c2.beginPath();c2.moveTo(0,hgt);for(let i=0;i<=16;i++){const h=(i%16==0?.4:.15+rnd(i,n)*.7)*hgt*.6;c2.lineTo(i*40,hgt*.55-h)}c2.lineTo(640,hgt);c2.fill();const cols=['#49e0ff','#b48cff','#ff7ad0'];for(let i=0;i<9;i++){const x=40+rnd(i,n+5)*560,y=hgt*(.45+rnd(n,i)*.4),s=12+rnd(i,2)*20,q=cols[i%3];for(const[a,l]of[[-.5,.8],[0,1.3],[.55,.9]]){c2.save();c2.translate(x,y);c2.rotate(a);c2.fillStyle=q;c2.beginPath();c2.moveTo(-s*.28,0);c2.lineTo(-s*.28,-s*l);c2.lineTo(0,-s*l*1.4);c2.lineTo(s*.28,-s*l);c2.lineTo(s*.28,0);c2.fill();c2.fillStyle='#ffffff88';c2.fillRect(-s*.14,-s*l,s*.12,s*l*.9);c2.restore()}}});
const scroll=(im,x,y,w,h)=>{x=-((x%w)+w)%w;for(;x<hw*2.4;x+=w)g.drawImage(im,x-hw*1.2,y,w,h)};
function rails(y,x,z,end,c='#8a5a38'){const L=-hw*1.4,Rr=Math.min(hw*1.5,end);if(Rr<L)return;const st=46*z;for(let i=Math.floor((L+x)/st);i*st-x<Rr;i++){const X=i*st-x;g.fillStyle=INK;g.fillRect(X-7*z,y+3*z,14*z,10*z);g.fillStyle=c;g.fillRect(X-5*z,y+4*z,10*z,7*z);if(i%4==0){g.fillStyle=INK;g.fillRect(X-6*z,y+12*z,12*z,hh*2);g.fillStyle=shade(c,-.3);g.fillRect(X-4*z,y+12*z,8*z,hh*2)}}g.fillStyle=INK;g.fillRect(L,y-3*z,Rr-L,8*z);g.fillStyle='#c9d2ea';g.fillRect(L,y-1.5*z,Rr-L,4*z);if(end<hw*1.5){g.fillStyle=INK;for(const d of[0,7])g.fillRect(Rr-3,y-3*z+d-4,14*z,5*z)}}
function mine(s){const v=P?900:1150,x=s*v,jump=3.35,j=s-jump,air=j>0,slow=air?j*.55:0;const gw=seg(s,2.6,4.8);g.save();if(air){g.scale(1+j*.12,1+j*.12)}
  grad([[0,'#160c34'],[.5,'#2c1a5e'],[1,'#0c0722']]);light(hw*.2,-hh*.1,hw*1.2,'#4a6aff',.35);const hg=P?hh*1.5:hh*1.9;scroll(wall2(1,'#2a1c58','#1a',500),x*.16,-hh*.9,640*(P?.9:1),hg);scroll(wall2(2,'#20144a','#1a',500),x*.4,-hh*.45,640*(P?1.1:1.2),hg);
  // daylight at the end of the tunnel
  if(gw>0){const X=lerp(hw*1.6,hw*.35,io(gw)),r=lerp(40,(hw+hh)*1.3,inn(gw));light(X,-hh*.2,r*1.7,'#ffd98a',1);light(X,-hh*.2,r,'#ffffff',1)}
  const yb=P?-hh*.06:-hh*.08,yf=P?hh*.3:hh*.5,zb=P?1.5:1.35,zf=P?2:1.9,near=sin(s*3.3)*.5+.5,xb=(P?hw*.22:hw*.16)+near*26-20,xf=(P?-hw*.08:-hw*.06)+(1-near)*30;
  const lift=(k)=>air?-(sin(Math.min(1,j/1.5*1)*1.57)*hh*.42)-k*10:0,edge=(j)=>air?-v*j*.8:9e9;
  // Mogg is right behind them
  const tx=-hw*(P?1.05:.78)+sin(s*2)*16-(air?j*j*120:0)+lerp(-hw,0,out(seg(s,.5,1.2)));
  rails(yb,x*.9,zb,hw*.5+(air?edge(j):s>2.9?(jump-s)*v*.95:9e9),'#7a4c36');
  for(let i=0;i<7;i++){const X=((i*190-x*.9)%1330+1330)%1330-hw*1.5;if(X<hw*1.3){light(X,yb-118*zb,54,'#ffd24a',.55)}}
  const cart=(id,c,X,Y,z,d)=>{const r=air?-.34+j*.1:noise(s,d)*.02+sin(s*5+d)*.03;at(X,Y+lift(d)+(air?0:-abs(noise(s,d+4))*3),z,r,()=>{rider(g,Q*z,{who:id,cart:c,t:s,vx:air?80:400,air})});if(!air){for(let k=0;k<16;k++){const a=((s*2.6+k/16+d*.3)%1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-a;g.strokeStyle=k%2?'#ffe45c':'#ff8a24';g.lineWidth=3*z*(1-a);g.beginPath();const X1=X-18*z-a*190*(.5+rnd(k,d)),Y1=Y-4-a*(rnd(k,2)*90)+a*a*70;g.moveTo(X1,Y1);g.lineTo(X1+18,Y1-3);g.stroke();g.restore()}light(X-18*z,Y-4,40*z,'#ffb02e',.7)}};
  cart('nate','moss',xb+(air?j*60:0),yb,zb,1);
  rails(yf,x*1.15,zf,hw*.45+(air?edge(j)*1.2:s>2.9?(jump-s)*v*1.15:9e9));
  if(tx>-hw*2.2)at(tx,yf+6,P?1.12:1,0,()=>troll(g,{t:s*1.15,mouth:.55+.45*sin(s*11),grab:seg(s,2.7,3.3)*.8}));
  cart('hero','brick',xf+(air?j*30:0),yf,zf,0);
  // they bump
  for(const b of[.8,1.6,2.4]){const q=s-b;if(q>0&&q<.5){const X=(xb+xf)/2+20,Y=(yb+yf)/2-20;burst(X,Y,q,18,b*10,['#fff','#ffe45c','#ff8a24'],300,.5,300,5);ring(X,Y,q*300,.7-q*2)}}
  streaks(s,0,air?700:2600,26,'#bfe6ff',air?.12:.34,260,3);g.restore();
  if(air){zoom(hw*.3,-hh*.2,Math.min(hw,hh)*.7,40,s*14|0,'#fff',.25);chunks(hw*.3,yf,j,22,5,340,1.2)}const f=seg(s,4.35,4.8);if(f)fill('#fff',f);title('Goblin Mine Run',s-.15,'#e08a1f')}
// ---------- the dragon ride
const DR={e:breed('cinder'),nate:breed('bristle')};
function dragon(id,x,y,z,o){at(x,y,z,o.rot||0,()=>{if(o.flip)g.scale(-1,1);if(o.roll!==undefined)g.scale(1,cos(o.roll));drawDragon(g,DR[id],{t:o.t,wing:o.wing??sin(o.t*(o.beat||7)),mouth:o.mouth||0,pitch:o.pitch||0,rider:o.alone?null:id=='e'?'hero':'nate',cheer:o.cheer,q:Q*z,blink:0})})}
function fall(s){grad([[0,'#3a7ae0'],[.6,'#8ac8ff'],[1,'#e8f6ff']]);light(hw*.5,-hh*.7,hw,'#fff4c0',.8);for(let i=0;i<9;i++){const u=((i/9+s*1.5)%1),z=.9+rnd(i,2)*1.6;g.globalAlpha=.85;g.drawImage(cloud(i%4,'#ffffff','#b9d6f4'),(rnd(i,1)*2.2-1.4)*hw,hh*1.3-u*hh*3,220*z,130*z)}g.globalAlpha=1;streaks(s,1.5708,2600,40,'#ffffff',.6,200,3);
  const c=out(seg(s,.75,1.5)),rise=1-c;const spots={e:P?[-hw*.34,hh*.12]:[-hw*.4,hh*.04],nate:P?[hw*.34,-hh*.2]:[hw*.4,-hh*.06]};
  for(const[c,X,v]of[['brick',-.05,5],['moss',.1,-4]])at(hw*X,hh*(.5-s*1.7)+(v<0?-90:0),1.5,s*v,()=>g.drawImage(cartSp(c,90*Q),-29,-29,58,58));
  for(const[id,i]of[['nate',1],['e',0]]){const[x,y]=spots[id],r=s*(i?-5.5:6.5)*(1-seg(s,.8,1.2)),z=P?1.35:1.3,caught=s>1.12+i*.1;const fy=y-lerp(hh*1.1,0,out(seg(s,0,.45)))+sin(s*6+i)*8;
    const dz=P?1.25:1.3,dy=lerp(hh*1.7,y,out(seg(s,.62+i*.1,1.18+i*.1)))-(s>1.2+i*.1?inn(seg(s,1.2+i*.1,1.75))*hh*1.5:0);
    if(!caught)at(x,fy,z,r,()=>fighter(g,i?'nate':'hero',{yell:1,look:'down',armF:[30,-30+sin(s*30)*6],armB:[-30,-30-sin(s*30)*6],legF:[18,24+sin(s*26)*4],legB:[-18,24-sin(s*26)*4],bend:0},Q*z));
    if(s>.6)dragon(id,x,dy,dz,{t:s*1.6+i,alone:!caught,cheer:caught,flip:i,mouth:caught?.9:.2,rot:(i?1:-1)*.5*(1-0),beat:11});if(caught){burst(x,y,s-1.12-i*.1,26,i+3,['#fff','#ffe45c',i?'#5affa0':'#ff7a5a'],420,.5,0,5);ring(x,y,(s-1.12-i*.1)*700,1-(s-1.12-i*.1)*2.4)}}
  if(s<.25)fill('#fff',1-s*4);const f=seg(s,1.45,1.6);if(f)fill('#fff6d8',f)}
const castle=()=>art('castle',300,260,1.6,c=>{const k=Kit(c,0),q='#8a4f86',w='#ffd98a';const t=(x,y,w0,h)=>{k.f(`M${x} ${y}h${w0}v${h}h${-w0}z`,q);k.f(`M${x-5} ${y}L${x+w0/2} ${y-w0*1.5}L${x+w0+5} ${y}z`,'#a3506e')};k.f('M20 200L280 200L230 232L190 240L150 260L110 240L70 232Z','#6d4078');t(70,120,26,84);t(204,110,28,94);t(106,84,30,120);t(164,70,32,134);t(134,46,32,158);k.f('M50 160h200v42h-200z',q);for(const[x,y]of[[80,136],[118,104],[146,70],[146,100],[176,92],[214,128],[90,176],[130,176],[170,176],[210,176]])k.f(`M${x} ${y}h7v12h-7z`,w)});
function ride(s){const sun=[hw*.12,P?-hh*.12:-hh*.1],cam=s*1,roll=seg(s,2.3,3.3),bank=sin(s*1.3)*.09;
  g.save();g.rotate(-bank*.7);const zz=1.12-out(seg(s,0,1.4))*.1+seg(s,3.6,4.8)*.1;g.scale(zz,zz);
  grad([[0,'#3b2a8a'],[.28,'#a8468e'],[.5,'#ff7e6a'],[.64,'#ffc46a'],[1,'#ff9a7a']]);light(...sun,hw*.9+190,'#ffe08a',.9);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const a=i/12*TAU+s*.07;g.globalAlpha=.1;poly([[sun[0],sun[1]],[sun[0]+cos(a)*1200,sun[1]+sin(a)*1200],[sun[0]+cos(a+.16)*1200,sun[1]+sin(a+.16)*1200]],'#fff0b0')}g.restore();g.fillStyle='#fffbe2';g.beginPath();g.arc(...sun,P?84:66,0,TAU);g.fill();light(...sun,P?190:150,'#fff2b0',.9);
  clouds(-s*10,P?-hh*.5:-hh*.66,5,'#ffb0a8','#b4568e',1.1,-10,.8,4);g.globalAlpha=.9;g.drawImage(castle(),-hw*.95-s*9,(P?hh*.1:hh*.02)-140,210,182);g.drawImage(castle(),hw*.5-s*12,(P?hh*.18:hh*.14)-90,130,113);g.globalAlpha=1;
  for(let i=0;i<7;i++){const x=((i*77-s*26)%(hw*2)+hw*2)%(hw*2)-hw,y=-hh*.36+rnd(i,3)*hh*.2+sin(s*2+i)*4,w=5+sin(s*9+i)*3;g.strokeStyle='#5a2a5e';g.lineWidth=1.8;g.beginPath();g.moveTo(x-8,y-w+4);g.quadraticCurveTo(x-3,y-3,x,y+2);g.quadraticCurveTo(x+3,y-3,x+8,y-w+4);g.stroke()}
  const sea=(y,z,v,a,b,sd)=>clouds(s,y,P?6:8,a,b,z,-v,1,sd);sea(hh*.42,1.1,60,'#ffc0a0','#c8607e',5);sea(hh*.62,1.5,130,'#ffd2b0','#d87a88',6);
  const a=out(seg(s,0,.9)),zb=P?1.32:1.2,zf=P?1.75:1.45,bx=lerp(-hw*2,P?hw*.26:hw*.42,a)+sin(s*1.7)*14,by=(P?-hh*.24:-hh*.2)+sin(s*2.1+1)*12,fx=lerp(-hw*2.6,P?-hw*.1:-hw*.34,out(seg(s,.15,1.2)))+sin(s*1.4+2)*16+inn(seg(s,4,4.8))*hw*2.2,fy=(P?hh*.2:hh*.2)+sin(s*2)*14+sin(roll*3.14)*14;
  const trail=(x,y,c,z)=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const u=i/14;g.globalAlpha=.2*(1-u);g.fillStyle=c;g.beginPath();g.arc(x-40*z-i*22*z,y+sin(s*3-i*.5)*7*z,(9-u*6)*z,0,TAU);g.fill()}g.restore()};
  trail(bx,by,'#a8ff9a',zb);dragon('nate',bx+inn(seg(s,4,4.8))*hw*1.8,by,zb,{t:s*1.15+1,rot:-.08+sin(s*2.1+2)*.07,cheer:1,mouth:s>1.4&&s<2.2?.9:.15,beat:6});
  sea(hh*.84,1.9,260,'#ffe6c8','#e8948c',7);
  const roar=seg(s,1.25,1.5)*(1-seg(s,2,2.3));trail(fx,fy,'#ffb070',zf);at(fx,fy,1,0,()=>{g.rotate(-.1+sin(s*2)*.06-roll*TAU);dragon('e',0,0,zf,{t:s*1.1,cheer:1,mouth:.15+roar*.85,pitch:-roar*.3,beat:roll>0&&roll<1?0:5.6,wing:roll>0&&roll<1?.5:undefined})});
  if(roar>0){const a0=-.35;for(let i=0;i<18;i++){const u=((i/18+s*2.2)%1),d=u*(P?150:230)*roar;light(fx+78*zf*.92+cos(a0)*d,fy-62*zf+sin(a0)*d+sin(i*3+s*20)*u*16,(12+u*46)*roar,u<.3?'#fff0a0':i%2?'#ff8a24':'#ff5a14',.75*(1-u))}}
  sea(hh*1.06,2.6,520,'#fff4e2','#f2b09a',8);streaks(s,0,1500,18,'#fff6e0',.35,220,2.4);g.restore();if(s<.4)fill('#fff6d8',1-s*2.5);title('Dragon Dash',s-.5,'#e0503a',P?-hh*.66:-hh*.7)}
function pass(s){const left=s<.8,u=left?s/.8:(s-.8)/.8,id=left?'e':'nate',d=left?1:-1,k=seg(s,0,1.6);grad([[0,mixc('#3b2a8a','#0a0822',k)],[.5,mixc('#ff7e6a','#3a2270',k)],[1,mixc('#ffc46a','#7a2f6a',k)]]);clouds(s,-hh*.5,5,mixc('#c86a98','#3a3272',k),mixc('#7a3a7e','#1b1944',k),2.2,-d*900,.9,9);clouds(s,hh*.6,5,mixc('#ffb0a0','#4a3a7e',k),mixc('#b4568e','#241c50',k),2.4,-d*1200,.9,10);streaks(s,left?0:Math.PI,3600,46,'#fff',.4,320,3.4);
  const z=P?3.1:2.6,x=lerp(-d*hw*2.6,d*hw*2.9,(u-.5)**3*2.6+.5+(u-.5)*.35),y=(P?0:50)-d*10;light(x,y,hw+120,left?'#ff6a3a':'#4aff8a',.45);dragon(id,x-d*20,y,z,{t:s*1.3+2,flip:!left,rot:-d*.1,mouth:.75,wing:lerp(-.3,.7,u),pitch:.05});
  for(const c of[0,.8]){const f=s-c;if(f>=0&&f<.1)fill('#fff',.8*(1-f*10))}}
const mixc=(a,b,t)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),B=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')};
function stream(x0,y0,x1,y1,w,c,s,seed){const n=22,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;g.save();g.globalCompositeOperation='lighter';for(const[k,C,a]of[[1.9,c[2],.35],[1.25,c[2],.65],[.85,c[1],.9],[.42,'#ffffff',1]]){g.globalAlpha=a;g.fillStyle=C;g.beginPath();for(const q of[1,-1])for(let i=0;i<=n;i++){const u=q>0?i/n:1-i/n,r=w*k*(.28+u*.72)*(1+.3*sin(u*16-s*40+seed+q)+.16*sin(u*37-s*63));g.lineTo(x0+dx*u+nx*r*q,y0+dy*u+ny*r*q)}g.fill()}g.restore();for(let i=0;i<16;i++){const u=(i/16+s*2.6)%1,o=sin(i*7+s*9)*w*1.5*u;light(x0+dx*u+nx*o,y0+dy*u+ny*o,w*(.6+u*1.3),i%2?c[1]:c[2],.55)}}
function beam(s){const on=seg(s,.55,.8),boom=seg(s,4.1,4.8),push=on*(sin(s*2.7)*.13+sin(s*7.1)*.035)*(1-seg(s,3.2,4)),pw=seg(s,.8,4.2),A=P?[-hw*.52,hh*.44]:[-hw*.66,hh*.16],B=P?[hw*.52,-hh*.44]:[hw*.66,-hh*.08],ang=P?-Math.atan2(hh*.88,hw*1.04)*.62:-.1;
  const zz=(1.1-out(seg(s,0,.5))*.1)*(1+pw*.13);g.save();g.translate(noise(s,1)*pw*5,noise(s,2)*pw*5);g.scale(zz,zz);g.rotate(sin(s*1.1)*.03);sky(s*3+40,on*.25+pw*.35);light(0,0,hw+hh*.5,'#ff9a4a',.25+.4*pw);
  const C=[lerp(0,B[0]-A[0],push),lerp(0,B[1]-A[1],push)];zoom(C[0],C[1],70+pw*60,60,s*15|0,'#fff2d0',on*(.14+.22*pw));if(on&&(s*5|0)%2==0)bolt((rnd(s*5|0,1)-.5)*hw*2,-hh*1.1,C[0],C[1],s*15|0,2.5,'#9ab0ff',.8);
  const en=out(seg(s,0,.45)),z=P?1.3:1.5,rec=on*(3+pw*7);const a=[A[0]-(1-en)*hw*1.6-rec+noise(s,3)*on*2,A[1]+(P?(1-en)*hh*.8:0)],b=[B[0]+(1-en)*hw*1.6+rec+noise(s,4)*on*2,B[1]-(P?(1-en)*hh*.8:0)],wi=on?.35+.25*sin(s*17):undefined,mo=.25+.75*seg(s,.35,.6);
  const mouth=(p,d)=>{const r=d>0?ang:ang,lx=78*z*d,ly=-38*z;return[p[0]+lx*cos(r)-ly*sin(r),p[1]+lx*sin(r)+ly*cos(r)]};
  dragon('nate',b[0],b[1],z,{t:s*1.4+1,flip:1,rot:ang,mouth:mo,wing:wi,beat:9,cheer:1,pitch:.12});dragon('e',a[0],a[1],z,{t:s*1.4,rot:ang,mouth:mo,wing:wi,beat:9,cheer:1,pitch:.12});
  const ma=mouth(a,1),mb=mouth(b,-1),X=(ma[0]+mb[0])/2+C[0],Y=(ma[1]+mb[1])/2+C[1];
  if(!on){const c=seg(s,.15,.55);for(const[m,q]of[[ma,'#ff8a24'],[mb,'#6aff5a']]){light(...m,60*c,q,c);light(...m,26*c,'#ffffff',c)}}
  else{const w=(11+pw*9)*on,e=u=>out(on);stream(...ma,lerp(ma[0],X,on),lerp(ma[1],Y,on),w,DR.e.fire,s,0);stream(...mb,lerp(mb[0],X,on),lerp(mb[1],Y,on),w,DR.nate.fire,s,5);const r=(26+pw*50+sin(s*40)*5)*on;light(X,Y,r*3.4,'#ff6a1a',.8);light(X,Y,r*1.7,'#ffd24a',.9);g.fillStyle='#fff';g.beginPath();g.arc(X,Y,r*.62,0,TAU);g.fill();for(let i=0;i<5;i++){const t=i/5*TAU+s*4,q=r*(1.5+rnd(s*18|0,i));bolt(X+cos(t)*r*.5,Y+sin(t)*r*.5,X+cos(t)*q*1.5,Y+sin(t)*q*1.5,(s*18|0)+i,1.8,'#a0c8ff',.9)}for(let i=0;i<4;i++)burst(X,Y,(s*1.7+i*.25)%1*.6,14,i+(s*1.7+i*.25|0)*9,['#fff','#ffe45c','#9aff6a','#ff8a24'],460,.6,0,4)}
  g.restore();if(boom>0){const e=inn(boom);light(0,0,(hw+hh)*(.3+e*2.4),'#ffffff',1);ring(0,0,(hw+hh)*1.6*out(boom),1-boom);if(s>4.1&&s<4.16)invert();fill('#fff',seg(s,4.35,4.75))}}
// ---------- the VS frame
let V={e:0,nate:0,show:1};
function vs(s,quick,leave=0){const R=(hw+hh)*2,dir=P?[cos(-.2),sin(-.2)]:[cos(-1.29),sin(-1.29)],nor=P?[dir[1],-dir[0]]:[-abs(dir[1]),dir[0]*-1];if(P&&nor[1]>0){nor[0]*=-1;nor[1]*=-1}if(!P&&nor[0]>0){nor[0]*=-1;nor[1]*=-1}
  const hit=quick?.3:.12,inA=back(seg(s,0,quick?.3:.22)),go=inn(leave),sh=s>hit&&s<hit+.5?(1-(s-hit)*2)*12:0;g.save();g.translate(noise(s,1)*sh,noise(s,2)*sh);
  for(const[id,d]of[['e',1],['nate',-1]]){const off=(quick?(1-inA)*R*.5:0)+go*R*.52,ox=nor[0]*d*off,oy=nor[1]*d*off;g.save();g.translate(ox,oy);g.beginPath();g.moveTo(-dir[0]*R,-dir[1]*R);g.lineTo(dir[0]*R,dir[1]*R);g.lineTo(dir[0]*R+nor[0]*d*R,dir[1]*R+nor[1]*d*R);g.lineTo(-dir[0]*R+nor[0]*d*R,-dir[1]*R+nor[1]*d*R);g.closePath();g.clip();
    const c=COL[id];fill(c);const cx=P?d*-hw*.04:-d*hw*.5,cy=P?-d*hh*.5:10;light(cx,cy,hw*.9+120,d>0?'#ff9a5a':'#8affb0',.6);zoom(cx,cy,Math.min(hw,hh)*.55,64,(s*9|0)%7+(d>0?1:20),d>0?'#8a0f1e':'#0f4a2c',.5);zoom(cx,cy,Math.min(hw,hh)*.8,34,(s*9|0)%7+40,'#fff',.16);
    // dots that grow towards the edge, like a comic
    g.fillStyle=d>0?'#a3161f':'#1d6a40';g.globalAlpha=.75;for(let i=-13;i<14;i++)for(let j=0;j<6;j++){const t=i*26+(j%2)*13,n=(j+.4)*21,px=P?t:-d*(hw-n),py=P?-d*(hh-n):t;g.beginPath();g.arc(px,py,Math.max(0,8.5-j*1.5),0,TAU);g.fill()}g.globalAlpha=1;
    const bz=P?Math.min(1.5,hh/285):Math.min(1.75,hh*2/225),sl=out(seg(s,quick?.1:.04,quick?.42:.3)),bx=P?(d>0?-hw*.1:hw*.14)-d*(1-sl)*hw*2:-d*hw*.54-d*(1-sl)*hw*1.4,by=P?(d>0?hh*.03:hh*.985):hh*1.02,br=sin(s*2.2+d)*2.5,im=bust(id=='e'?'hero':'nate',Math.ceil(Q*bz*2)/2);
    at(bx,by,bz,0,()=>{g.drawImage(tint(im,'#fff','b'+id),-120-d*3.5,-196-br-2.5,240,200);g.drawImage(tint(im,INK,'bs'+id),-120+d*7,-196-br+5,240,200);g.drawImage(im,-120,-196-br,240,200);
      if(id=='nate'){const q=(s+1.2)%3.4/.5;if(q<1){g.save();g.beginPath();const ex=[83.7,116.3];for(const x of ex){g.moveTo(x-120+20-20+13,-196-br+74);g.ellipse(x-120+20,-196-br+73,13,12,0,0,TAU)}g.clip();const X=lerp(-50,60,q);poly([[X,-150],[X+12,-150],[X-2,-96],[X-14,-96]],'#ffffffcc');g.restore()}}});
    // name and stars
    const n=out(seg(s,quick?.34:.3,quick?.5:.48)),nx=P?(d>0?-hw+18:hw-18):-d*(hw-22),ny=P?(d>0?-hh*.43:hh*.7):hh*.62,al2=(P?d>0:d>0)?'left':'right',zz=P?(id=='e'?84:46):(id=='e'?84:50);g.save();g.translate(-d*(1-n)*hw*2,0);const w=words(NAME[id],nx,ny,zz,{align:al2,skew:-.12,c:'#fff',lw:.17,drop:INK});
    if(V.show){const t=Math.round(V[id]*(quick?1:out(seg(s,.5,1.3)))),str='★ '+t+(t==1?' star':' stars'),y=ny+(P?(id=='e'?58:44):(id=='e'?56:46));g.font=`30px ${FONT}`;const sw=g.measureText(str).width+30,x0=al2=='left'?nx-4:nx+4-sw;g.fillStyle=INK;g.beginPath();g.roundRect(x0,y-20,sw,40,9);g.fill();words(str,x0+sw/2,y+1,28,{c:'#ffd75e',lw:0});
      if(V[id]>V[id=='e'?'nate':'e']&&s>1.3){const q=back(seg(s,1.3,1.6)),X=P||id=='e'?nx+(al2=='left'?w/2:-w/2):nx-w/2;at(X,ny-zz*.78,q*(id=='e'?.9:.8),sin(s*3)*.08,()=>{const k=Kit(g,3);k.p('M-26 16L-30 -14L-13 -1L0 -22L13 -1L30 -14L26 16Z','#ffc62e',5);k.e(0,6,4,4,'#e2303a',0,1)})}}
    g.restore();
    // dark edge along the split
    g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(-dir[0]*R,-dir[1]*R);g.lineTo(dir[0]*R,dir[1]*R);g.stroke();g.restore()}
  if(go<.02||leave<.25){const k=s*16|0,a=1-leave*4;g.globalAlpha=1;bolt(-dir[0]*R*.36,-dir[1]*R*.36,0,0,k,5,'#ffe08a',a*(.75+.25*noise(s,7)));bolt(dir[0]*R*.36,dir[1]*R*.36,0,0,k+9,5,'#9ad0ff',a*(.75+.25*noise(s,8)))}
  // V and S crash together
  const c=quick?9:CUT.chuck-CUT.vs,mv=io(seg(s,c-.3,c+.5)),cz=(P?1:.95)*lerp(1,P?.72:.72,mv),vy=lerp(0,P?-40:-hh*.42,mv)-go*hh*2.4,sm=inn(seg(s,hit-.12,hit)),o=(1-sm)*hw*1.5,pul=1+.03*sin(s*7.85);if(s>hit-.12){light(0,vy,(150+30*sin(s*9))*cz,'#ffd75e',.55);at(0,vy,cz*pul*(1+(s<hit+.18?(1-(s-hit)/.18)*.5*(sm==1?1:0):0)),-.06,()=>{const st={top:'#fffbe0',mid:'#ffd23a',low:'#ff8a1f',end:'#ffe08a',skew:-.16,lw:.2,drop:'#0c0a22'};words('V',-40-o,-10,158,st);words('S',44+o,14,158,st)})}
  const q=s-hit;if(q>=0){ring(0,0,q*1500,1-q*1.8);burst(0,0,q,46,3,['#fff','#ffe45c','#ff8a24','#9ad0ff'],760,.8,200,7);chunks(0,0,q,26,8,520,1.3);if(!quick&&q<.05)invert()}
  g.restore();
  // Chuck has seen enough
  const u=s-c;if(u>0&&!quick){const k=out(seg(u,0,1.5)),z=P?128:108,x=lerp(hw*1.5,P?-54:-6,k),y=(P?64:hh*.06)+sin(s*2.3)*6-sin(k*3.14)*40-go*hh*2.6,talk=u>1.5&&u<2.5&&(u*9|0)%2==0?1:0;light(x,y,z*.9,'#ffffff',.3);at(x,y,1,(1-k)*.5+sin(s*1.6)*.06,()=>g.drawImage(hostHead(Math.round(z*Q),talk,s%3.3<.13?1:0),-z/2,-z/2,z,z));
    const b=back(seg(u,1.45,1.7));if(b>0){const t=LINE,bw=150,bh=50;at(P?x+z*.52+bw/2+8:0,P?y-14:y+z*.5+36,b,0,()=>{const tip=(o,c)=>P?poly([[-bw/2-11-o*2,13+o],[-bw/2+6,-2-o],[-bw/2+6,14+o]],c):poly([[-o,-bh/2-12-o*2],[-9-o,-bh/2+4],[9+o,-bh/2+4]],c);g.fillStyle=INK;g.beginPath();g.roundRect(-bw/2-3.5,-bh/2-3.5,bw+7,bh+7,18);g.fill();tip(3.5,INK);g.fillStyle='#fff';g.beginPath();g.roundRect(-bw/2,-bh/2,bw,bh,15);g.fill();tip(0,'#fff');words(t,0,2,22,{c:INK,lw:0,max:bw-16})})}
    if(u>2.2&&!leave){const a=.7+.3*abs(cos((u-2.2)*2.6));g.globalAlpha=a;words('TAP TO PLAY',0,hh-(P?30:22),P?34:30,{c:'#fff',max:hw*1.5});g.globalAlpha=1}}}
// ---------- one frame
const SHAKE=[[.02,9,.5],[6.38,10,.4],[10.2,16,.5],[12.4,14,.4],[19.35,12,.5],[21.95,8,.4],[23.7,7,.9],[32.9,22,.9]];
function draw(t,mode,leave=0){T=t;g.setTransform(1,0,0,1,0,0);if(mode=='quick'||t>=CUT.vs||leave)g.clearRect(0,0,cv.width,cv.height);let x=0,y=0;if(mode=='full')for(const[a,p,l]of SHAKE)if(t>=a&&t<a+l){const k=p*(1-(t-a)/l)**2;x+=noise(t,1)*k;y+=noise(t,2)*k}
  g.setTransform(U*D,0,0,U*D,cv.width/2+x*U*D,cv.height/2+y*U*D);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(mode=='quick')return vs(t,1,leave);if(mode=='wait')wait(t);else if(t<CUT.paddle)storm(t);else if(t<CUT.corner)pong(t-CUT.paddle);else if(t<CUT.mine)corner(t-CUT.corner);else if(t<CUT.fall)mine(t-CUT.mine);else if(t<CUT.ride)fall(t-CUT.fall);else if(t<CUT.pass)ride(t-CUT.ride);else if(t<CUT.beam)pass(t-CUT.pass);else if(t<CUT.vs)beam(t-CUT.beam);else vs(t-CUT.vs,0,leave);
  // wide screen bars and a dark edge while the movie runs
  if(mode!='wait'&&t<CUT.vs){g.setTransform(U*D,0,0,U*D,cv.width/2,cv.height/2);const b=out(seg(t,0,.5))*(1-seg(t,CUT.vs-.5,CUT.vs-.1))*(P?hh*.075:hh*.085);g.fillStyle='#000';g.fillRect(-hw-2,-hh-2,hw*2+4,b+2);g.fillRect(-hw-2,hh-b,hw*2+4,b+4)}
  g.setTransform(1,0,0,1,0,0);if(mode!='quick'&&t<CUT.vs||mode=='wait'){const G=art('vig',64,64,1,c=>{const q=c.createRadialGradient(32,32,18,32,32,46);q.addColorStop(0,'#0000');q.addColorStop(1,'#05031aa0');c.fillStyle=q;c.fillRect(0,0,64,64)});g.globalAlpha=t>CUT.fall&&t<CUT.pass?.4:1;g.drawImage(G,0,0,cv.width,cv.height);g.globalAlpha=1}}
// ---------- playing it
let on=0,mode='',ready=0,box,skip,snd,t=0,last=0,leaveAt=0,leaving=0,done,slow=0,n=0,raf;
const J={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function build(){if(box)return;box=document.createElement('section');box.id='battle';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','The big battle: E against Nate Daddy');cv=document.createElement('canvas');g=cv.getContext('2d');skip=document.createElement('button');skip.textContent='Skip';box.append(cv,skip);document.body.append(box);
  skip.onclick=e=>{e.stopPropagation();leave()};box.addEventListener('pointerup',e=>{if(e.target!=skip)tap()});addEventListener('keydown',e=>{if(!on)return;if(e.key=='Escape')leave();else if(e.key==' '||e.key=='Enter'){e.preventDefault();if(document.activeElement==skip&&mode!='vs')leave();else tap()}});addEventListener('resize',()=>on&&size());document.addEventListener('visibilitychange',()=>on&&snd&&snd.pause(document.hidden))}
function tap(){if(leaving)return;if(mode=='wait'){mode='full';t=0;snd=BattleScore(0,CUT)}else if(mode=='full'&&t>CUT.vs+1)leave();else if(mode=='quick'&&t>.5)leave()}
function leave(){if(leaving||!on)return;if(mode=='wait'||mode=='full'&&t<CUT.vs)t=CUT.vs+1.6,mode='full';leaving=1;leaveAt=0;skip.hidden=true;box.style.background='none';if(snd)snd.out();on=2}
function end(){cancelAnimationFrame(raf);on=0;box.hidden=true;snd=null;wipe();size.q=0;cv.width=cv.height=1;const f=done;done=null;if(f)f()}
function tick(ms){if(!on)return;raf=requestAnimationFrame(tick);const dt=Math.min(.1,(ms-last)/1000||.016);last=ms;if(document.hidden)return;
  // the music is the clock, so picture and sound never drift apart
  t+=dt;const a=snd&&snd.time();if(a!=null&&!leaving){const d=a-t;t=Math.abs(d)>.12?a:t+d*.08}if(snd)snd.feed();
  n++;if(dt>.03)slow++;if(n%60==0){if(slow>32&&soft>.5){soft=Math.max(.5,soft*.8);size()}slow=0}
  if(leaving){leaveAt+=dt;if(leaveAt>.5)return end()}else if(mode=='quick'&&t>1.9)leave();
  skip.hidden=leaving||mode=='quick'||mode=='full'&&t>=CUT.vs;draw(t,mode,leaving?leaveAt/.5:0)}
// m: 'full' or 'quick'. then() runs as soon as the islands show again
function play(m,then){build();if(on)return;done=then;mode=m=='quick'?'quick':'wait';t=0;leaving=0;last=0;n=slow=0;soft=1;on=1;size.q=0;box.hidden=false;box.style.background=m=='quick'?'none':'#07071a';size();look();snd=m=='quick'?BattleScore('quick',CUT):null;
  const go=()=>{if(on){last=performance.now();raf=requestAnimationFrame(tick)}};Promise.race([document.fonts?document.fonts.load('40px "Lilita One"'):0,new Promise(f=>setTimeout(f,m=='quick'?250:1200))]).then(go,go)}
function look(){const p=id=>Store.player(id).stars;V={e:p('e'),nate:p('nate'),show:!window.EG_GUEST}}
// called each time somebody arrives on the islands. true = a show is starting, so everything else waits
function arrive(id,then){if(on||Store.test)return false;const who=window.EG_GUEST?'chuck':id,seen=J.get(KEY,{});let now='';try{now=sessionStorage.getItem(KEY)}catch{}if(now==who||now=='off')return false;try{sessionStorage.setItem(KEY,who)}catch{}
  const first=!seen[who];if(calm()&&!first)return false;seen[who]=1;J.set(KEY,seen);play(first&&!calm()?'full':'quick',then);return true}
return{draw,play,arrive,look,get on(){return !!on},get cover(){return on==1&&(mode!='quick'||t>.35)},CUT,size:c=>{if(c){cv=c;g=c.getContext('2d')}size()},set V(v){V=v}}})();
