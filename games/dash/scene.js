// Everything you see on the two screens.
const TOPC=$1('top'),BOTC=$1('bot');function $1(i){return document.getElementById(i)}
const g=TOPC.getContext('2d'),b=BOTC.getContext('2d');let Q=2,PW=0,PH=0,BW=0,BH=0,BQ=2,cur=null,nextR=null,rainbow=0;
const FONT='"Lilita One",Nunito,sans-serif';
function text(c,s,x,y,z,f='#fff',al_='center',lw=.24,ink=INK){c.font=`400 ${z}px ${FONT}`;c.textAlign=al_;c.textBaseline='middle';c.lineJoin='round';if(lw){c.strokeStyle=ink;c.lineWidth=z*lw;c.strokeText(s,x,y+z*.05)}c.fillStyle=f;c.fillText(s,x,y)}
function resize(){const dpr=Math.min(2.5,devicePixelRatio||1),r=TOPC.parentElement.getBoundingClientRect(),s=BOTC.parentElement.getBoundingClientRect();if(r.width<10||r.height<10)return;
  PW=r.width;PH=r.height;const q=Math.min(2.2,PH*dpr/GH);TOPC.height=Math.round(GH*q);TOPC.width=Math.round(TOPC.height*PW/PH);const old=Q,ow=VW;Q=TOPC.height/GH;VW=TOPC.width/Q;
  BQ=dpr;BW=s.width;BH=s.height;BOTC.width=Math.round(BW*BQ);BOTC.height=Math.round(BH*BQ);if(!cur||Math.abs(old-Q)>.02||Math.abs(ow-VW)>2){if(cur)drop(cur);if(nextR)drop(nextR);nextR=null;cur=buildNow(G.realm)}}
const drop=o=>{for(const c of[o.sky,...(o.L||[]).map(l=>l.c),o.ground&&o.ground.c,...(o.tow||[]),...(o.top||[]),o.base])if(c)c.width=c.height=0};
function buildNow(i){const{O,J}=realmJobs(REALMS[i],VW,Q);J.forEach(j=>j());O.i=i;return O}
let frame=0;
function keepRealm(){ // paint the next realm a little at a time while flying
  if(cur.i!=G.realm){if(nextR&&nextR.O.i==G.realm){nextR.J.forEach(j=>j());drop(cur);cur=nextR.O}else{if(nextR)drop(nextR.O);drop(cur);cur=buildNow(G.realm)}nextR=null}
  if(G.mode=='play'&&G.inRealm>2&&!G.dash){const n=(G.realm+1)%6;if(!nextR){nextR=realmJobs(REALMS[n],VW,Q);nextR.O.i=n}else if(nextR.J.length&&frame%24==0)nextR.J.shift()()}}
const tile=(l,off)=>{let x=-(((off%l.T)+l.T)%l.T);for(;x<VW;x+=l.T)g.drawImage(l.c,x,l.y,l.T+.5,l.h)};
const PARTS=Array.from({length:46},(_,i)=>({x:rnd(i,1)*900,y:rnd(i,2)*GH,z:.4+rnd(i,3)*.9,p:rnd(i,4)*6}));
function weather(R,front){const t=G.t;for(let i=0;i<PARTS.length;i++){const p=PARTS[i];if((p.z>.95)!=front)continue;const W=VW+80,mod=v=>((v%W)+W)%W-40,x=v=>mod(p.x+v-G.sx*p.z*.8);
    if(R.part=='rain'){const X=x(-t*190),Y=(p.y+t*900*p.z)%GH;g.strokeStyle=`rgba(190,225,255,${.2+p.z*.25})`;g.lineWidth=1.4*p.z;g.beginPath();g.moveTo(X,Y);g.lineTo(X-7*p.z,Y+24*p.z);g.stroke()}
    else if(R.part=='snow'){g.globalAlpha=.55+p.z*.35;disc(g,'#fff',x(Math.sin(t+p.p)*16),(p.y+t*52*p.z)%GH,1.2+p.z*2.2);g.globalAlpha=1}
    else if(R.part=='petal'){if(i%2)continue;const X=x(-t*30),Y=(p.y+t*34*p.z)%GH;g.save();g.translate(X,Y);g.rotate(t*1.4+p.p);g.fillStyle=i%4==1?'#ffb0c8':'#ffffff';g.beginPath();g.ellipse(0,0,4.4*p.z,2.3*p.z*Math.abs(Math.cos(t*2+p.p))+.6,0,0,7);g.fill();g.restore()}
    else if(R.part=='ember'){const X=x(Math.sin(t*1.3+p.p)*22),Y=GH-(p.y+t*70*p.z)%GH,s=5+p.z*9;g.globalCompositeOperation='lighter';g.globalAlpha=.5+.5*Math.sin(t*6+p.p);g.drawImage(glow('#ff8a2a'),X-s/2,Y-s/2,s,s);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
    else if(R.part=='candle'){if(i%3||front)continue;const X=x(0),Y=70+p.y*.5+Math.sin(t*1.2+p.p)*9;g.globalCompositeOperation='lighter';g.drawImage(glow('#ffb84a'),X-19,Y-30,38,38);g.globalCompositeOperation='source-over';g.fillStyle='#fff4dc';g.fillRect(X-2,Y-5,4,13);g.fillStyle='#d8c0b0';g.fillRect(X+.5,Y-5,1.5,13);g.fillStyle='#ffe07a';g.beginPath();g.ellipse(X,Y-10+Math.sin(t*12+p.p)*.6,2,4.4,0,0,7);g.fill()}
    else if(R.part=='star'){const X=x(0),Y=p.y,s=(5+p.z*7)*(.6+.4*Math.sin(t*3+p.p*3));g.globalCompositeOperation='lighter';g.drawImage(glow('#ffe6ff'),X-s,Y-s,s*2,s*2);g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.fillRect(X-s*.5,Y-.4,s,.8);g.fillRect(X-.4,Y-s*.5,.8,s)}}
  if(!front&&R.part=='star'){const c=(t%2.7)/.9;if(c<1){const x=VW*(1.1-c*1.2),y=40+c*160;g.strokeStyle=`rgba(255,255,255,${1-c})`;g.lineWidth=2.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+62,y-25);g.stroke()}}}
const gemArt=()=>art('gem',40,40,Q,c=>{const k=Kit(c,2.3);c.globalCompositeOperation='lighter';c.globalAlpha=.55;c.drawImage(glow('#ff8a2a'),0,0,40,40);c.globalAlpha=1;c.globalCompositeOperation='source-over';k.p('M20 6L30 15L20 34L10 15Z','#ff7a1f',3);k.f('M20 7L24 15L20 33L16 15Z','#ffd04a');k.f('M11 15L16 15L20 7Z','#ffe9a0');k.f('M24 15L29 15L20 32Z','#e0481a');k.s('M11 15H29',1.2,'#fff6d0');k.s('M20 6L30 15L20 34L10 15Z')});
const heartArt=(on=1)=>art('heart'+on,40,40,Q,c=>{const k=Kit(c,2.8);k.p('M20 34C4 24 4 8 13 7Q18 7 20 12Q22 7 27 7C36 8 36 24 20 34Z',on?'#ff3f5e':'#3a3054',4);if(on)k.o(13.5,14,3.4,2.6,'#ffffffd0',-.6)});
const batArt=f=>art('bat'+f,70,60,Q,c=>{const k=Kit(c,2.5),y=f?-9:9;for(const s of[-1,1])k.p(`M35 30Q${35+s*14} ${30-y*.6} ${35+s*30} ${30-y}Q${35+s*26} ${34-y*.3} ${35+s*25} ${40-y*.5}Q${35+s*19} ${35} ${35+s*15} ${42-y*.2}Q${35+s*10} 36 35 40Z`,'#7a4ac0',4);k.p('M24 22l2 -12l8 8zM46 22l-2 -12l-8 8z','#4a2a86',2);k.e(35,30,13,13,'#5a36a0');k.o(30,28,4,5,'#fff');k.o(40,28,4,5,'#fff');k.o(31,29,2,3,INK);k.o(39,29,2,3,INK);k.s('M25 21l9 4M45 21l-9 4',2.6);k.p('M30 36h10l-2 5l-3 -3l-3 3z','#fff',0)});
const rockArt=id=>art('rock'+id,52,52,Q,c=>{const k=Kit(c,2.6),L=id=='lava',I=id=='ice';c.globalCompositeOperation='lighter';c.drawImage(glow(L?'#ff7a1f':I?'#5ac8ff':'#ff9af0'),-2,-2,56,56);c.globalCompositeOperation='source-over';k.p('M14 18l10 -7l13 4l5 12l-7 12l-14 3l-10 -10z',L?'#6a2a24':I?'#8fe0ff':'#8a5ac0',5);k.s(L?'M20 20l7 6l-3 8M30 18l3 8l6 2':'M20 21l6 3M31 30l5 -3M22 33l5 2',2.6,L?'#ffce4a':I?'#ffffff':'#ffd6ff')});
const cloudArt=w=>art('zap'+w,110,70,Q,c=>{puff(c,54,40,.86,w?'#8a9ac8':'#4a5a88',w?'#4a5a90':'#26325a',w?'#e8f4ff':'#6a7cb0');const k=Kit(c,2.4);k.s('M38 34l10 4M70 34l-10 4',3.4);k.o(45,42,3,4,w?'#fff27a':'#fff');k.o(63,42,3,4,w?'#fff27a':'#fff');k.s('M48 53q6 -5 12 0',2.6)});
function tower(o){const sh=o.sh||0;if(o.gone)return;const x=o.x-G.sx-TW/2,hB=GY-o.bot+TP+4,hT=o.top+TP;
  g.drawImage(cur.tow[o.v],0,0,cur.tow[0].width,hB*Q,x,o.bot-TP,TW,hB);if(!o.short)g.drawImage(cur.base,x+TW/2-75,GY-60,150,70);if(hT>0)g.drawImage(cur.top[o.v%2],0,(TH-hT)*Q,cur.top[0].width,hT*Q,x,0,TW,hT)}
function ringHalf(x,y,r,front,t,hit){const s=hit?1+hit*3:1,a=hit?Math.max(0,1-hit*2.6):1;if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(.42*s,s);const A=front?[-Math.PI/2,Math.PI/2]:[Math.PI/2,Math.PI*1.5];for(const[w,c]of[[13,INK],[8.5,front?'#ffc02e':'#d88a1a'],[2.6,'#fff3b0']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,w==2.6?-1.5:0,r,A[0],A[1]);g.stroke()}g.restore();
  if(front&&!hit)for(let i=0;i<3;i++){const q=t*2+i*2.1,px=x+Math.cos(q)*r*.42,py=y+Math.sin(q)*r,z=10+Math.sin(t*9+i)*4;g.globalCompositeOperation='lighter';g.drawImage(glow('#fff0a0'),px-z,py-z,z*2,z*2);g.globalCompositeOperation='source-over'}}
function theDragon(x,y,o={}){const tf=G.tf,w=G.dead?-.2+Math.sin(G.t*22)*.3:G.dash>0?-.1+Math.sin(G.t*34)*.35:tf<.09?lerp(.3,1,tf/.09):tf<.24?lerp(1,-1,ease((tf-.09)/.15)):tf<.5?lerp(-1,G.glide?.18:.55,ease((tf-.24)/.26)):(G.glide?.18:.55)+Math.sin(G.t*5)*.08,
  an=G.dead?G.dead*3.4:G.dash>0?clamp(G.vy/2200,-.15,.15):clamp(G.vy/1050,-.36,.5)*(G.mode=='play'?1:.3),k=(o.s||1)*DS;
  g.save();g.translate(x,y);g.rotate(an);g.scale(k,k);
  drawDragon(g,o.D||breed(G.dragon),{wing:w,t:G.t,pitch:-an*.45,mouth:G.dash>0?1:tf<.2?.4:0,blink:!G.dead&&G.t%3.4<.12,rider:o.rider||G.rider,cheer:G.dash>0||o.cheer,q:Q*DS*1.15*(o.s||1),tail:i=>clamp(((G.yh[i*4]??G.y)-G.y)/k,-16-i*6,16+i*6)*.8+Math.sin(G.t*4-i*.6)*i*.9,bob:tf<.24?-Math.sin(tf/.24*Math.PI)*3:0});
  if(G.dead){for(let i=0;i<4;i++){const a=G.t*6+i*1.57;text(g,'★',62+Math.cos(a)*26,-72+Math.sin(a)*8,18,'#ffe56a')}}
  g.restore()}
// cartoon fire: three nested tongues, outlined, licking back from x0 to x1
function tongue(x0,x1,h,seed,cols,t,n=6){const dir=Math.sign(x1-x0);cols.forEach((c,i)=>{const k=1-i*.27,L=(x1-x0)*(1-i*.17),H=h*k,P=[];for(let j=0;j<=n;j++){const u=j/n;P.push([u,H*Math.sin(Math.min(1,u*2.1+.16)*Math.PI/2)*(1-u*u*.86)])}
    let d=`M${x0-dir*4} 0`;for(const s of[-1,1]){const A=s<0?P:[...P].reverse();for(let j=0;j<A.length;j++){const[u,w]=A[j],lick=(j%2?1.24:.72)+Math.sin(t*31+j*2.3+seed+s)*.13;d+=`${s<0&&j==0?'L':'Q'}`+(s<0&&j==0?'':`${(x0+L*(u+(s<0?-1:1)*.5/n)).toFixed(1)} ${(s*w*1.15).toFixed(1)} `)+`${(x0+L*u+dir*(j%2?9:-3)*k).toFixed(1)} ${(s*w*lick).toFixed(1)}`}if(s<0)d+=`L${(x0+L*1.1+dir*Math.sin(t*40+seed)*9).toFixed(1)} ${(Math.sin(t*27+seed)*h*.12).toFixed(1)}`}
    d+='Z';if(!i){g.strokeStyle=INK;g.lineWidth=5.5;g.lineJoin='round';g.stroke(new Path2D(d))}g.fillStyle=c;g.fill(new Path2D(d))})}
const dashAng=()=>clamp(G.vy/2200,-.15,.15);
function aura(x,y){const F=breed(G.dragon).fire,t=G.t,p=Math.min(1,G.dash*4,(TUNE.dashTime-G.dash)*7);g.save();g.translate(x,y);g.rotate(dashAng());g.globalCompositeOperation='lighter';g.globalAlpha=.4*p;g.drawImage(glow(F[2]),-190,-130,390,260);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  tongue(46,-60-Math.min(VW*.5,150)*p,54*p+4,1,[F[2],F[1],F[0]],t,8);g.restore()}
function jet(x,y){const F=breed(G.dragon).fire,t=G.t,p=Math.min(1,G.dash*4,(TUNE.dashTime-G.dash)*5);g.save();g.translate(x,y);g.rotate(dashAng());g.translate(62,-22);tongue(0,(VW*.3+24)*p,23*p+2,4,[F[2],F[1],F[0]],t,6);g.restore()}
function drawFx(solid){for(const p of G.fx){if((p.k=='chunk'||p.k=='brick')!=solid)continue;const x=p.x-G.sx,u=1-p.t/p.l;if(p.k=='glow'){const r=p.r*(.5+u*.9)*1.5;g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(G.dash>0?.55:1,u*1.6);g.drawImage(glow(p.c),x-r,p.y-r,r*2,r*2);g.globalCompositeOperation='source-over'}
    else if(p.k=='puff'){g.globalAlpha=u*.6;disc(g,p.c,x,p.y,p.r*(1.6-u*.7))}
    else if(p.k=='chunk'){g.globalAlpha=Math.min(1,u*3);g.save();g.translate(x,p.y);g.rotate(p.a);const im=p.hang?cur.top[p.v%2]:cur.tow[p.v];g.drawImage(im,p.sx*Q,clamp(p.sy,0,TH-46)*Q,62*Q,46*Q,-31,-23,62,46);g.restore()}
    else{g.globalAlpha=Math.min(1,u*3);g.save();g.translate(x,p.y);g.rotate(p.a);const r=p.r;g.fillStyle=INK;g.fillRect(-r-1.5,-r*.7-4,r*2+3,r*1.4+5.5);g.fillStyle=shade(p.c,.2);g.fillRect(-r*.7,-r*.7-3,r*.5,3);g.fillRect(r*.2,-r*.7-3,r*.5,3);g.fillStyle=p.c;g.fillRect(-r,-r*.7,r*2,r*1.4);g.fillStyle=shade(p.c,-.28);g.fillRect(-r,r*.3,r*2,r*.4);g.restore()}
    g.globalAlpha=1}}
function bolt(x,y0,y1,w){const P=[[x,y0]];let y=y0,i=0;while(y<y1){y=Math.min(y1,y+18+rnd(i,G.t*30|0)*12);P.push([x+(rnd(i++,(G.t*24|0)+3)-.5)*30,y])}g.lineJoin='round';g.globalCompositeOperation='lighter';for(const[lw,c]of[[w*3.6,'#3a8affa0'],[w*1.8,'#8affffd0'],[w*.8,'#ffffff']]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}g.globalCompositeOperation='source-over'}
function boss(){const B=G.boss;if(!B)return;g.save();g.translate(B.x+(B.hurt>0?Math.sin(G.t*70)*5:0),B.y);g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(glow('#c01f6a'),-190,-180,380,360);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.scale(-1.5,1.5);if(B.st=='die')g.rotate(B.t*.7);
  drawDragon(g,VEX,{wing:Math.sin(B.wing*5),t:G.t,mouth:B.mouth,pitch:.12});
  if(B.mouth>.2){g.globalCompositeOperation='lighter';const r=22*B.mouth+Math.sin(G.t*30)*3;g.drawImage(glow('#ff5a9a'),78-r,-32-r,r*2,r*2);g.drawImage(glow('#ffffff'),78-r/2,-32-r/2,r,r)}g.restore();
  for(const s of B.shots){const x=s.x-G.sx,r=17+Math.sin(G.t*24+s.y)*2;g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.drawImage(glow('#ff2a7a'),x-r*1.9,s.y-r*1.9,r*3.8,r*3.8);g.globalAlpha=1;g.globalCompositeOperation='source-over';disc(g,INK,x,s.y,11.5);disc(g,'#e0246a',x,s.y,9.5);disc(g,'#ffb04a',x-1,s.y-1,6.5);disc(g,'#fff6d0',x-2,s.y-2,3.4)}
  if(B.st!='die'&&B.st!='flee'){const w=Math.min(190,VW*.5),x=VW/2-w/2,y=92*clamp(540/PH,1,1.2);g.fillStyle=INK;g.beginPath();g.roundRect(x-4,y-4,w+8,18,9);g.fill();for(let i=0;i<B.max;i++){g.fillStyle=i<B.hp?'#ff3f6e':'#4a3a60';g.beginPath();g.roundRect(x+i*w/B.max+1,y,w/B.max-3,10,5);g.fill()}text(g,'Vexwing',VW/2,y-11,16,'#ffc0d4')}}
let LOGO;function logo(){if(LOGO&&LOGO.q==Q)return LOGO;const c=canvas(360*Q,190*Q),G2=c.getContext('2d');G2.scale(Q,Q);const word=(s,y,z,gap,cs,arc)=>{G2.font=`400 ${z}px ${FONT}`;const w=[...s].map(ch=>G2.measureText(ch).width+gap),W=w.reduce((a,b)=>a+b,0);let x=180-W/2;const L=[...s].map((ch,i)=>{const cx=x+w[i]/2;x+=w[i];const u=(cx-180)/(W/2);return[ch,cx,y+u*u*arc,u*.1]});
    G2.textAlign='center';G2.textBaseline='middle';G2.lineJoin='round';const each=f=>L.forEach(([ch,cx,cy,a])=>{G2.save();G2.translate(cx,cy);G2.rotate(a);f(ch);G2.restore()});
    each(ch=>{G2.strokeStyle=INK;G2.lineWidth=z*.3;for(let d=0;d<10;d+=3)G2.strokeText(ch,0,d)});each(ch=>{G2.fillStyle=G2.strokeStyle=cs[3];G2.lineWidth=z*.06;for(let d=9;d>0;d-=1.5){G2.fillText(ch,0,d);G2.strokeText(ch,0,d)}});
    each(ch=>{G2.strokeStyle=cs[2];G2.lineWidth=z*.07;G2.strokeText(ch,0,0);G2.fillStyle=vgrad(G2,-z*.4,z*.42,[cs[0],cs[1],cs[2]]);G2.fillText(ch,0,0)});
    each(ch=>{G2.save();G2.beginPath();G2.ellipse(0,-z*.36,z*.6,z*.3,0,0,7);G2.clip();G2.globalAlpha=.5;G2.fillStyle='#fff';G2.fillText(ch,0,0);G2.restore()})};
  word('DRAGON',52,62,3,['#ffffff','#bfe4ff','#4f9cf4','#1d3f9a'],13);word('DASH',126,92,4,['#fff8b0','#ffc42e','#ff5a1a','#9a1420'],-9);c.q=Q;return LOGO=c}
let RES=null; // {stars, shown, score, t}
function bigStar(x,y,r,on,rot=0){let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.5:r;d+=(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}g.save();g.translate(x,y);g.rotate(rot);const k=Kit(g,r*.13);k.p(d+'Z',on?'#ffc82e':'#4a3f74',r*.16);if(on)k.f(`M${-r*.3} ${-r*.1}Q${-r*.2} ${-r*.4} 0 ${-r*.7}L${r*.1} ${-r*.3}Q${-r*.1} ${-r*.3} ${-r*.3} ${-r*.1}Z`,'#fff3b0');g.restore()}

function drawTop(){frame++;keepRealm();const R=cur.R,t=G.t,sx=G.sx;g.setTransform(Q,0,0,Q,0,0);g.imageSmoothingEnabled=true;
  const dash=G.dash>0?Math.min(1,G.dash*3,(TUNE.dashTime-G.dash)*6+.1):0;rainbow+=(dash-rainbow)*.2;
  g.drawImage(cur.sky,0,0,VW,GH);
  if(R.storm&&t%5.3<.3&&!still){g.globalAlpha=(.3-t%5.3)*1.3;g.fillStyle='#cfeaff';g.fillRect(0,0,VW,GH);g.globalAlpha=1;bolt(VW*(.3+.5*rnd(t/5.3|0)),0,250,2.4)}
  g.save();const z=1+rainbow*.05+(G.shake>0&&!still?.01:0);g.translate(VW*.3,G.y);g.scale(z,z);g.translate(-VW*.3,-G.y);if(G.shake>0&&!still)g.translate(Math.sin(t*91)*G.shake*13,Math.cos(t*77)*G.shake*11);
  cur.L.forEach((l,i)=>{tile(l,sx*l.f+(i==2?130:i==1?560:0)+(i==0?t*7:0));if(i==1)weather(R,false)});
  folks(R);
  const obs=G.mode=='play'||G.mode=='over'?G.obs:[];
  for(const o of obs)if(o.k=='lava'||o.k=='cloud'){const x=o.x-sx;if(o.k=='lava'){if(o.up>0)g.drawImage(rockArt(['lava','lava','lava','ice','ice','star'][G.realm]),x-26,o.y-26,52,52)}}
  for(const o of obs)if(o.k=='tower')tower(o);
  for(let i=-1;i<VW/480+1;i++);tile(cur.ground,sx);
  for(const o of obs){const x=o.x-sx;if(x<-120||x>VW+140)continue;
    if(o.k=='gem'){const s=Math.cos(t*4+o.ph*.7),im=gemArt(),y=o.y+Math.sin(t*3+o.ph)*3;g.save();g.translate(x,y);g.scale(.55+.45*Math.abs(s),1);g.drawImage(im,-20,-20,40,40);g.restore()}
    else if(o.k=='heart'){const s=46+Math.sin(t*7)*5;g.globalCompositeOperation='lighter';g.drawImage(glow('#ff6a9a'),x-40,o.y-40,80,80);g.globalCompositeOperation='source-over';g.drawImage(heartArt(),x-s/2,o.y-s/2,s,s)}
    else if(o.k=='ring')ringHalf(x,o.y,o.r,false,t,o.hit);
    else if(o.k=='bat')g.drawImage(batArt(Math.sin(t*16+o.ph)>0?1:0),x-35,o.y-30,70,60);
    else if(o.k=='meteor'&&o.on)g.drawImage(rockArt('star'),x-26,o.y-26,52,52);
    else if(o.k=='cloud'){const jig=o.warn?Math.sin(t*50)*1.6:0;if(o.warn){g.strokeStyle=`rgba(255,242,122,${.35+.35*Math.sin(t*26)})`;g.lineWidth=3;g.setLineDash([7,9]);g.beginPath();g.moveTo(x,o.y+24);g.lineTo(x,o.y+24+o.len);g.stroke();g.setLineDash([])}if(o.zap)bolt(x,o.y+18,o.y+24+o.len,3.4);g.drawImage(cloudArt(o.warn||o.zap?1:0),x-55+jig,o.y-36,110,70)}
    else if(o.k=='portal')drawPortal(g,x,o.y,104,t,mix(REALMS[(G.realm+1)%6].trim,'#ffffff',.25),REALMS[(G.realm+1)%6].sky[1]);
    else if(o.k=='mark'){g.save();g.globalAlpha=.55;g.translate(x+20,o.y+Math.sin(t*2)*8);g.scale(DS*.95,DS*.95);drawDragon(g,breed(G.rival.d),{wing:Math.sin(t*5),t,rider:G.rival.rider,q:Q*DS});g.restore();text(g,G.rival.name+' got this far',x+10,o.y-76,17,'#9affb0')}}
  if(G.mode=='play')boss();
  const X=dxs(),Y=G.y;
  drawFx(true);if(G.mode=='play'||G.mode=='menu'){if(G.dash>0)aura(X,Y);if(!(G.inv>0&&G.dash<=0&&!G.dead&&Math.sin(t*34)>.35))theDragon(G.mode=='menu'?VW*.53:X,G.mode=='menu'?Y+72:Y,G.mode=='menu'?{s:1.75}:{});if(G.dash>0)jet(X,Y)}
  for(const o of obs)if(o.k=='ring')ringHalf(o.x-sx,o.y,o.r,true,t,o.hit);
  drawFx(false);weather(R,true);
  for(const p of G.pop){const u=p.t/.9;g.globalAlpha=Math.min(1,(1-u)*3);text(g,p.s,clamp(p.x-sx,Math.min(VW/2,p.s.length*p.z*.27+8),VW-Math.min(VW/2,p.s.length*p.z*.27+8)),p.y-u*36,p.z*(u<.12?.6+u*3.4:1),p.c)}g.globalAlpha=1;g.restore();
  if(rainbow>.03&&!still){g.globalCompositeOperation='lighter';g.strokeStyle=al(breed(G.dragon).fire[0],.3*rainbow);g.lineCap='round';for(let i=0;i<16;i++){const y=rnd(i,2)*GH,x=VW*1.3-((t*1900*(.6+rnd(i,7)*.6)+i*260)%(VW*1.9));g.lineWidth=1+rnd(i,4)*3.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+60+rnd(i,5)*120,y);g.stroke()}g.globalCompositeOperation='source-over'}
  if(G.flash>0){g.globalAlpha=Math.min(.42,G.flash*(still?.8:1.6));g.fillStyle=G.red?'#ff3a4a':'#fff';g.fillRect(0,0,VW,GH);g.globalAlpha=1}else G.red=0;
  if(G.mode=='menu'){g.fillStyle=vgrad(g,0,230,['#17122b90','#17122b00']);g.fillRect(0,0,VW,230);const w=Math.min(VW*.96,390),s=w/360;g.save();g.translate(VW/2,62+Math.sin(t*1.6)*3);g.drawImage(logo(),-180*s,0,w,190*s);g.restore()}
  if(G.mode=='play')hud();
  if(G.mode=='res')results()}
function hud(){const t=G.t,U=clamp(540/PH,1,1.4);text(g,G.score,VW/2,38*U,46*U,'#fff','center',.22);for(let i=0;i<TUNE.hearts;i++){const s=(G.hp==1&&i==0?30+Math.sin(t*9)*3:30)*U;g.drawImage(heartArt(i<G.hp?1:0),(26+i*29)*U-s/2,30*U-s/2,s,s)}
  if(G.streak>1&&!G.boss)text(g,'Ring x'+Math.min(5,G.streak),VW/2,(G.boss?118:74)*U,18*U,'#ffe56a');
  if(G.msg&&!G.dead){const m=G.msg,a=Math.min(1,m.t*5,(m.l-m.t)*4),y=m.a=='DRAGON DASH!'?(G.y<290?G.y+150:150):G.boss?158:172,z=Math.min(42,VW*1.72/Math.max(9,m.a.length));g.globalAlpha=Math.max(0,a);g.save();g.translate(VW/2,y);const s=m.t<.18?1.5-m.t/.18*.5:1;g.scale(s,s);text(g,m.a,0,0,z,m.c);if(m.b)text(g,m.b,0,z*.5+18,Math.min(19,VW*1.85/m.b.length),'#fff');g.restore();g.globalAlpha=1}
  if(!G.started){const p=(t*1.4)%1;g.globalAlpha=1-p;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(VW/2,400,20+p*34,0,7);g.stroke();g.globalAlpha=1;text(g,'Tap!',VW/2,400,34,'#ffe56a')}}
function results(){const r=RES,t=r.t;g.fillStyle=`rgba(23,18,43,${Math.min(.62,t*2)})`;g.fillRect(0,0,VW,GH);const X=VW/2,sz=Math.min(34,VW/12);
  g.save();g.translate(X,212);g.globalCompositeOperation='lighter';g.globalAlpha=.28;g.rotate(t*.25);for(let i=0;i<12;i++){g.rotate(TAU/12);poly(g,'#ffe08a',[[0,0],[-34,-340],[34,-340]])}g.globalAlpha=1;g.restore();
  for(let i=0;i<5;i++){const a=t-.45-i*.24,on=i<r.stars&&a>0,x=X+(i-2)*sz*2.12,y=176+(i-2)**2*7;bigStar(x,y,sz,0);if(on){const s=a<.22?2.3-a/.22*1.3:1+Math.sin(Math.min(1,(a-.22)*3)*Math.PI)*.1;bigStar(x,y,sz*s,1,a<.22?(.22-a)*5:0)}}
  text(g,r.title,X,92,Math.min(38,VW*1.72/r.title.length),'#ffe56a');
  const n=Math.round(r.score*Math.min(1,t/1.1));text(g,n.toLocaleString(),X,284,72,'#fff','center',.2);text(g,r.sub,X,334,20,r.hot?'#9affb0':'#d8d0f4');
  g.save();g.translate(X-4,458+Math.sin(G.t*2)*5);g.scale(1.25,1.25);g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(glow(breed(G.dragon).fire[1]),-130,-110,260,210);g.globalAlpha=1;g.globalCompositeOperation='source-over';drawDragon(g,breed(G.dragon),{wing:Math.sin(G.t*5)*.8,t:G.t,rider:G.rider,cheer:r.stars>2,mouth:r.stars>3?.6:0,blink:G.t%3.1<.12,q:Q*1.25});g.restore();fans(r);drawFx(false)}

// ---- the touch screen
const PATH=i=>{const n=6,x=30+(BW-60)*i/(n-1);return[x,7+MH()/2+Math.sin(i*1.9)*MH()*.17]};const TALL=()=>BH>BW*.8,MH=()=>TALL()?Math.min(BW*.42,BH*.34):BH*.43;
let BBG=null;const IC=[['sun','#63b9f7'],['moon','#6a3fae'],['forge','#c6321f'],['frost','#5fc4dc'],['storm','#3f5580'],['star','#e05ab4']];
function dashBtn(){if(TALL()){const y0=MH()+100,h=BH-y0-10;return{x:BW/2,y:y0+h/2+4,r:Math.min(72,h*.47)}}return{x:BW-Math.min(74,BH*.34),y:BH*.72,r:Math.min(56,BH*.245)}}
function drawBot(){b.setTransform(BQ,0,0,BQ,0,0);if(!BBG||BBG.w!=BW||BBG.h!=BH){const c=canvas(BW*BQ,BH*BQ),k=c.getContext('2d');k.scale(BQ,BQ);k.fillStyle=vgrad(k,0,BH,['#40357a','#2a2156']);k.fillRect(0,0,BW,BH);k.fillStyle='#ffffff0c';for(let y=0;y<BH;y+=24)for(let x=(y/24%2)*24;x<BW;x+=48)k.fillRect(x,y,24,24);c.w=BW;c.h=BH;BBG=c}
  b.drawImage(BBG,0,0,BW,BH);if(G.mode!='play')return;const t=G.t,mh=MH();
  // map scroll
  b.fillStyle=INK;b.beginPath();b.roundRect(7,7,BW-14,mh,14);b.fill();b.fillStyle=vgrad(b,10,mh,['#fbe9c0','#ecc98c']);b.beginPath();b.roundRect(10,10,BW-20,mh-6,11);b.fill();
  const pr=clamp(G.realm+Math.min(1,G.inRealm/TUNE.towersPerRealm*.9),0,5.3),at=u=>{u=Math.min(5,u);const i=Math.floor(u),A=PATH(i),B=PATH(Math.min(5,i+1)),f=u-i;return[lerp(A[0],B[0],f),lerp(A[1],B[1],ease(f))]};
  b.lineCap='round';for(let u=0;u<5;u+=.125){const[x,y]=at(u);disc(b,u<pr?'#e8502f':'#b08a58',x,y,u<pr?3.2:2.3)}
  IC.forEach(([id,c],i)=>{const[x,y]=PATH(i),on=i<=G.realm,r=i==G.realm?16+Math.sin(t*4):13;disc(b,INK,x,y,r+2.5);disc(b,on?c:'#a89878',x,y,r);b.fillStyle=on?'#fff':'#d8c8a4';b.beginPath();b.rect(x-6,y-1,12,7);b.moveTo(x-8,y);b.lineTo(x-4.5,y-8);b.lineTo(x-1,y);b.moveTo(x+1,y);b.lineTo(x+4.5,y-8);b.lineTo(x+8,y);b.fill()});
  const tok=(u,im,dy,ring)=>{const[x,y]=at(u);disc(b,ring,x,y+dy,15);b.save();b.beginPath();b.arc(x,y+dy,13,0,7);b.clip();b.fillStyle='#bfe4ff';b.fillRect(x-15,y+dy-15,30,30);b.drawImage(im,x-17,y+dy-12,34,34);b.restore()};
  if(G.rival&&G.rival.t>0)tok(Math.min(5.0,(G.rival.t%60)/10*.97),face(G.rival.rider),21,'#3f8a5a');tok(pr,face(G.rider),-19,'#e8402f');
  // rider portrait
  const y0=mh+14,ph=TALL()?78:BH-y0-9,pw=Math.min(ph*.95,96);b.fillStyle=INK;b.beginPath();b.roundRect(8,y0,pw,ph,13);b.fill();b.save();b.beginPath();b.roundRect(11,y0+3,pw-6,ph-6,10);b.clip();b.fillStyle=vgrad(b,y0,y0+ph,G.hp<2?['#ff8a6a','#b02a4a']:G.dash>0?['#fff0a0','#ff8a1f']:['#8fd8ff','#3f8fe0']);b.fillRect(8,y0,pw,ph);const sh=G.inv>1.1||G.dash>0?Math.sin(t*60)*2.4:0,fz=Math.max(pw,ph)*1.42;b.drawImage(face(G.rider,G.t%3.3<.12),8+pw/2-fz/2+sh,y0+ph*.56-fz*.42+(G.tf<.2?-3:0),fz,fz);b.restore();
  // fire meter and rival line
  const D=dashBtn(),mx=pw+18,mw=TALL()?BW-mx-12:D.x-D.r-mx-12,full=G.fuel>=TUNE.gemsForDash||G.dash>0,f=G.dash>0?G.dash/TUNE.dashTime:G.fuel/TUNE.gemsForDash;
  text(b,full?'Fire ready!':'Dragon fire',mx,y0+13,Math.min(17,mw/5.6),full?'#ffe56a':'#fff','left',.2);b.fillStyle=INK;b.beginPath();b.roundRect(mx,y0+25,mw,20,10);b.fill();if(f>0){b.fillStyle=vgrad(b,y0+27,y0+43,['#fff3a0','#ffb02e','#f0501a']);b.beginPath();b.roundRect(mx+3,y0+28,Math.max(14,(mw-6)*Math.min(1,f)),14,7);b.fill()}
  const rb=G.rival?G.rival.best:0,line=rb?(G.score>rb?'Ahead of '+G.rival.name:(rb-G.score+1).toLocaleString()+' to beat '+G.rival.name):TUNE.n+' best '+Math.max(G.best||0,G.score).toLocaleString();b.font=`900 13px Nunito,sans-serif`;b.textAlign='left';b.fillStyle=rb&&G.score>rb?'#9affb0':'#d8d0f4';wrap(line,mx,y0+60,mw,15);
  // the DASH button
  const r=D.r*(full&&G.dash<=0?1+Math.sin(t*8)*.035:1);if(full){b.globalCompositeOperation='lighter';b.drawImage(glow('#ff8a1f'),D.x-r*1.8,D.y-r*1.8,r*3.6,r*3.6);b.globalCompositeOperation='source-over'}disc(b,INK,D.x,D.y+3,r+3);disc(b,full?'#b0301a':'#3a3060',D.x,D.y+2,r);disc(b,full?'#ff7a1f':'#564a86',D.x,D.y-2,r-2);if(full)disc(b,'#ffb83a',D.x,D.y-5,r*.82);
  b.strokeStyle='#ffe56a';b.lineWidth=5;b.lineCap='round';if(!full&&f>0){b.beginPath();b.arc(D.x,D.y-1,r-5,-Math.PI/2,-Math.PI/2+TAU*f);b.stroke()}
  b.save();b.translate(D.x,D.y-4);const s=r/52;b.scale(s,s);b.globalAlpha=full?1:.45;Kit(b,2.6).flame(0,2,23);b.globalAlpha=1;text(b,'DASH',0,20,25,full?'#fff':'#b8aee0');b.restore()}
function wrap(s,x,y,w,lh){let l='';for(const q of s.split(' ')){if(b.measureText(l+q).width>w&&l){b.fillText(l.trim(),x,y);y+=lh;l=''}l+=q+' '}b.fillText(l.trim(),x,y)}
const face=(w,bl=0)=>art('face'+w+bl,100,100,2,c=>{c.translate(0,8);person(Kit(c,2.8,bl),WHO[w],'down',0)});
