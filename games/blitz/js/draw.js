// Turns the game state into pictures, back to front.
const cv=$('#game'),g=cv.getContext('2d');
const put=(im,x,y,w=im.w,h=im.h)=>g.drawImage(im,x,y,w,h);
const mid=(im,x,y,r=0,s=1,sy=s)=>{g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(s,sy);g.drawImage(im,-im.w/2,-im.h/2,im.w,im.h);g.restore()};
const ease=p=>p<0?0:p>1?1:1-(1-p)**3,back=p=>p<=0?0:p>=1?1:1+2.7*(p-1)**3+1.7*(p-1)**2;
window.drawBake=(x,y,c,k,r)=>{if(!pile.c){pile.c=document.createElement('canvas');pile.c.width=W*SC;pile.c.height=60*SC;pile.sc=SC}const q=pile.c.getContext('2d'),im=bitSpr(c,k);q.save();q.scale(pile.sc,pile.sc);q.translate(x,y-F+34);q.rotate(Math.round(r)%3*.5);q.drawImage(im,-12,-12,24,24);q.restore();pile.n=1};
function drawWall(w,dark){const B=w.bricks,o=(b,im)=>{const s=b.sh?Math.sin(G.t*90)*1.6:0;put(im,w.ox+b.c*U+b.dx-BOX+s,w.oy+b.r*BH+b.dy-BOY)};
  if(!dark){g.globalAlpha=.2;for(const b of B)if(!b.gone&&b.edge&&b.a!==0){g.fillStyle='#120a2c';g.fillRect(w.ox+b.c*U+b.dx+7,w.oy+b.r*BH+b.dy+9,b.n*U,BH)}g.globalAlpha=1}
  for(const b of B)if(!b.gone&&(dark||b.edge||b.dx)&&b.a!==0)o(b,inkSpr(b.n));if(dark)return;
  for(const b of B)if(!b.gone&&b.a!==0){o(b,brickSpr(b.col,b.n,b.k,b.hurt));}
  const sh=(G.t*.32%2.6)*700-200;for(const b of B)if(!b.gone&&b.a!==0){const a=b.fl>0?b.fl*.85:Math.max(0,1-Math.abs(b.c*U+b.r*BH*.8-sh)/46)*.34;if(a>.02){g.globalAlpha=a;o(b,whiteSpr(b.n))}if(b.k=='B'){g.globalAlpha=.35+.3*Math.sin(G.t*4+b.c);g.globalCompositeOperation='lighter';const X=w.ox+(b.c+1)*U+b.dx,Y=w.oy+(b.r+.5)*BH+b.dy;put(glow('#ffb01f',22),X-22,Y-22);g.globalCompositeOperation='source-over'}}g.globalAlpha=1}
function face(w,i,o={}){const D=WORLDS[i],alive=(c,r)=>{const b=w.grid[Math.floor(r)]?.[Math.floor(c)];return b&&!b.gone&&(b.in||!run)};const m=D.mouth,tx=o.tx??hero.x,ty=o.ty??F;
  if(alive(m[0],m[1]))bossMouth(g,w.ox+m[0]*U,w.oy+m[1]*BH,m[2]*U/2*1.6,o.mouth||0,D.beam||'#ff8a1f');
  for(const[c,r]of D.eyes)if(alive(c,r)&&alive(c-.8,r)&&alive(c+.8,r)){const x=w.ox+(c+.5)*U,y=w.oy+r*BH;bossEye(g,x,y,tx-x,ty-y,o.ang||.2,D.look,o.blink,c<11?1:-1)}}
function trail(b){const n=b.tr.length/2,c=b.mega>0?'#ff6a1f':b.hot>=1?'#ffb01f':b.seek>0?'#ffe04a':BALLC[save.skin];for(let i=0;i<n;i++){const p=(i+1)/n;g.globalAlpha=p*.5;ell(g,b.tr[i*2],b.tr[i*2+1],b.r*p*.92,b.r*p*.92,c)}g.globalAlpha=1}
function drawBall(b){trail(b);g.globalCompositeOperation='lighter';g.globalAlpha=.55;const gl=glow(b.mega>0||b.hot>=1?'#ff7a1f':BALLC[save.skin],30),z=b.r*3.4;put(gl,b.x-z,b.y-z,z*2,z*2);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(b.mega>0||b.hot>=1){const a=Math.atan2(b.vy,b.vx)+Math.PI/2;g.save();g.translate(b.x,b.y);g.rotate(a);const k=Kit(g,1.8);for(const q of[-.6,0,.6])k.flame(q*b.r,b.r*.6,0);g.scale(1,-1);k.flame(-b.r*.55,-b.r*.5,b.r*.9);k.flame(b.r*.55,-b.r*.5,b.r*.9);k.flame(0,-b.r*.7,b.r*(1.1+Math.sin(G.t*30)*.12));g.restore()}
  ell(g,b.x,b.y,b.r+2.6,b.r+2.6,'#ffffffd0');const im=ballSpr(save.skin,b.r>11?16:8),z2=im.w*(b.r/(b.r>11?16:8));g.save();g.translate(b.x,b.y);g.rotate(b.rot);put(im,-z2/2,-z2/2,z2,z2);g.restore();if(b.seek>0){g.strokeStyle='#ffe04a';g.lineWidth=1.5;g.setLineDash([4,4]);g.lineDashOffset=-G.t*20;g.beginPath();g.arc(b.x,b.y,b.r+6,0,7);g.stroke();g.setLineDash([])}}
const px=z=>Math.round(z*SC);
function guy(who,x,y,z,o={}){const im=ppl(who,px(z),o.dir||'down',o.f||0,o.up?1:0,o.mood||'');g.save();g.translate(x,y);g.rotate(o.lean||0);g.scale(1/(o.sq||1),o.sq||1);g.drawImage(im,-z/2,-z*.955,z,z);g.restore()}
function drawHero(){const h=hero,who=me.id=='nate'?'nate':'hero',z=me.id=='nate'?88:84,y=F-h.jump,sh=Math.sin(G.t*40)*(h.stun>0?2:0),x=h.x+sh;ell(g,h.x,F+1,26-h.jump*.1,6,'#120a2c55');
  const lean=clamp(h.vx*.00022,-.13,.13);
  if(h.mech>0){const im=mechSpr(h.f,me.id);guy(who,x,y-38,z*.8,{dir:'down',mood:h.oh>0?'oh':'yay',lean});g.save();g.translate(x,y);g.rotate(lean*.6);if(h.mech<2.5&&Math.sin(G.t*22)>0)g.globalAlpha=.6;put(im,-72,-118,144,144*im.h/im.w*.92);g.restore()}
  else guy(who,x,y,z,{dir:h.dir,f:h.f,up:1,lean,mood:h.oh>0?'oh':h.yay>0?'yay':'',sq:1-Math.max(0,h.bend)*.006});
  if(h.cold>0){g.globalAlpha=.4;ell(g,x,y-38,32,40,'#9fe8ff');g.globalAlpha=1}
  g.save();g.translate(h.x,shieldY()+h.bend*.5);g.rotate(lean*.5);shieldArt(g,h.w,me.id,h.bend*.55,h.hot*.5);if(h.blast>0||h.mech>0)for(const s of[-1,1]){path(g,[[s*(h.w/2-13),-3],[s*(h.w/2-13),-14],[s*(h.w/2-3),-14],[s*(h.w/2-3),-3]],'#37b84c',INK,2);path(g,[[s*(h.w/2-11),-14],[s*(h.w/2-11),-19],[s*(h.w/2-5),-19],[s*(h.w/2-5),-14]],'#ffcf2a',INK,2)}g.restore();
  if(h.stun>0)for(let i=0;i<4;i++){const a=G.t*6+i*1.57;star5(g,h.x+Math.cos(a)*28,y-72+Math.sin(a)*8,5,'#ffdf4a',INK,2,a)}}
function banner(b){const p=b.t/b.d;if(b.t<0)return;const i=ease(b.t/.3),o=clamp((b.d-b.t)/.25,0,1),cy=b.k=='boss'?H*.56:b.k=='pass'||b.k=='tip'?H*.6:H*.54;g.save();g.globalAlpha=o;
  if(b.k=='call'){g.translate(W/2,H*.52);g.rotate(-.05);g.scale(back(b.t/.25),back(b.t/.25));word(g,b.a,0,0,Math.min(40,520/b.a.length),'#ffdf4a');g.restore();return}
  const hh=b.k=='boss'?54:b.b?40:28,c=b.k=='down'?'#ff8a1f':b.k=='pass'?'#37b84c':b.k=='tip'?'#9252e0':shade(b.c||'#2f74ee',-.35);g.translate(0,cy);g.rotate(-.035);const w=(W+60)*i;
  if(b.k=='boss'){g.fillStyle='#120a2c88';g.fillRect(-20,-hh-16,W+60,hh*2+32);for(let s=-1;s<2;s+=2){g.fillStyle='#ffcf2a';g.fillRect(-20,s*(hh+10)-7,W+60,14);g.save();g.beginPath();g.rect(-20,s*(hh+10)-7,W+60,14);g.clip();for(let x=-60+(G.t*50*s)%30;x<W+60;x+=30)path(g,[[x,s*(hh+10)+7],[x+12,s*(hh+10)-7],[x+27,s*(hh+10)-7],[x+15,s*(hh+10)+7]],INK);g.restore()}}
  g.fillStyle=INK;g.fillRect(-30,-hh-3,w+6,hh*2+6);g.fillStyle=c;g.fillRect(-30,-hh,w,hh*2);g.fillStyle=shade(c,.22);g.fillRect(-30,-hh,w,5);g.fillStyle=shade(c,-.25);g.fillRect(-30,hh-6,w,6);
  const q=back((b.t-.1)/.35);if(b.k=='pass'){const r=me.rival.id=='nate'?'nate':'hero';guy(r,40,30,64,{mood:'oh'});word(g,b.a,204,0,Math.min(24,430/b.a.length)*q)}else{word(g,b.a,W/2,b.b?-10:0,Math.max(1,Math.min(b.k=='boss'?46:36,620/b.a.length)*q));if(b.b)word(g,b.b,W/2,b.k=='boss'?28:20,Math.max(1,(b.k=='down'?22:15)*q),b.k=='down'?'#fff2a0':'#fff',INK,4)}g.restore()}
function cutIn(){const t=G.cut,i=ease(t/.16),o=ease((t-.56)/.16),who=me.id=='nate'?'nate':'hero',c=me.id=='nate'?'#e8742a':'#2f74ee';g.fillStyle=`rgba(18,10,44,${.55*i*(1-o)})`;g.fillRect(0,0,W,H);g.save();g.translate((1-i)*-W*1.2+o*W*1.3,H*.43);g.rotate(-.09);g.fillStyle=INK;g.fillRect(-60,-88,W+120,176);g.fillStyle=c;g.fillRect(-60,-82,W+120,164);
  g.save();g.beginPath();g.rect(-60,-82,W+120,164);g.clip();for(let k=0;k<22;k++){const y=-80+H2(k)*160,x=((H2(k,3)*600+G.t*1400*(.6+H2(k,5)))%(W+300))-180;g.fillStyle=k%3?'#ffffff55':'#ffdf4acc';g.fillRect(W-x,y,90+H2(k,2)*90,2+H2(k,4)*4)}g.restore();
  g.save();g.beginPath();g.rect(-60,-130,W+120,212);g.clip();guy(who,84+t*16,128,250,{up:0,mood:'yay'});weapon(me.id,238+t*20,-22,1.35,.7-ease((t-.2)/.18)*1.1);g.restore();word(g,me.id=='nate'?'Dad hammer!':'Brick sword!',232,60,30,'#ffdf4a',INK,11);g.restore()}
// E's homemade sword (gray blade, blue winged guard, black grip) and his dad's brick hammer
function weapon(id,x,y,s,r){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);const k=(c,X,Y,n)=>{g.fillStyle=INK;g.fillRect(X-1.6,Y-4,n*10+6,13.6)},a=id=='nate'?[['#8a5a38',-5,40,1],['#8a5a38',-5,31,1],['#8a5a38',-5,22,1],['#8a5a38',-5,13,1],['#8a5a38',-5,4,1],['#6d7696',-25,-5,5],['#8fa0bd',-25,-14,5],['#8fa0bd',-25,-23,5],['#e8742a',-25,-32,5]]:[['#ffcf2a',-5,52,1],['#3a3650',-5,43,1],['#3a3650',-5,34,1],['#2f74ee',-20,25,4],['#2f74ee',-30,16,6],['#2f74ee',-35,7,2],['#2f74ee',15,7,2],['#aab2c8',-10,7,2],['#c6cde0',-10,-2,2],['#aab2c8',-10,-11,2],['#c6cde0',-10,-20,2],['#aab2c8',-10,-29,2],['#c6cde0',-10,-38,2],['#aab2c8',-5,-47,1]];for(const[c,X,Y,n]of a)k(c,X,Y,n);for(const[c,X,Y,n]of a)brickArt(g,X,Y,c,n,'',0,10,9);g.restore()}
function wave(v){g.save();g.translate(v.x,v.y);g.globalCompositeOperation='lighter';g.globalAlpha=.8;put(glow(me.id=='nate'?'#ff8a1f':'#4ab4ff',90),-100,-60,200,200);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(me.id=='nate'){weapon('nate',0,0,2.1,G.t*16)}else{for(const[c,w,d]of[[INK,64,31],['#4ab4ff',60,27],['#c9f2ff',54,18],['#fff',46,9]]){g.fillStyle=c;g.beginPath();g.moveTo(-w,24);g.quadraticCurveTo(0,-62,w,24);g.quadraticCurveTo(0,-62+d*1.9,-w,24);g.fill()}weapon('e',0,20,1,0)}g.restore()}
function hud(){const r=run,y=INSET;g.fillStyle='#231a3acc';g.beginPath();g.roundRect(6,y+6,W-60,43,12);g.fill();g.strokeStyle='#ffffff30';g.lineWidth=1.5;g.stroke();
  for(let i=0;i<Math.max(CFG.hearts,r.hearts);i++)put(heartSpr(i<r.hearts?1:0),12+i*17,y+9,20,18.5);
  for(let i=0;i<4;i++){const x=15+i*17,on=i<r.i||(i==r.i&&G.mode=='clear'),cur=i==r.i;g.fillStyle=INK;g.fillRect(x-1,y+31,15,12);brickArt(g,x,y+34,on?'#37b84c':cur?'#ffcf2a':'#5a5280',1,'',0,i==3?12:11,8);if(i==3){ell(g,x+4,y+38,1.3,1.6,INK);ell(g,x+8.5,y+38,1.3,1.6,INK)}}
  word(g,Math.round(r.shown).toLocaleString(),W-64,y+21,25,'#fff',INK,5,'right');
  const st=starsFor(r.score),nx=CFG.starsAt[st],pv=CFG.starsAt[st-1];for(let i=0;i<5;i++)star5(g,W-128+i*15,y+40,6,i<st?'#ffdf4a':'#5a5280',INK,2.5);
  if(nx){const p=clamp((r.score-pv)/(nx-pv),0,1);g.fillStyle=INK;g.fillRect(W-196,y+36.5,58,8);g.fillStyle='#5a5280';g.fillRect(W-194.5,y+38,55,5);g.fillStyle='#ffdf4a';g.fillRect(W-194.5,y+38,55*p,5)}
  // gold bolts still holding this wall up
  if(wall&&G.mode!='build'){const B=wall.bricks.filter(b=>b.k=='B'),n=B.length,lit=B.filter(b=>!b.gone).length,x0=W/2-(n-1)*9;g.fillStyle='#231a3aaa';g.beginPath();g.roundRect(x0-13,y+53,(n-1)*18+26,19,9.5);g.fill();for(let i=0;i<n;i++){const p=[];for(let j=0;j<6;j++)p.push([x0+i*18+Math.cos(j*1.0472)*6.3,y+62.5+Math.sin(j*1.0472)*6.3]);path(g,p,i<lit?'#ffc21f':'#4a4270',INK,1.4);if(i<lit)ell(g,x0+i*18-.5,y+61.8,2.6,2.6,'#fff2a0')}}
  const m=mult();if(m>1&&G.mode=='play'){g.save();g.translate(W-34,y+78);const q=1+Math.max(0,.25-(G.t-(r.ct||0)))*1.4;if(r.pc!=r.combo){r.pc=r.combo;r.ct=G.t}g.scale(q,q);word(g,'x'+m,0,0,m>3?30:24,m>5?'#ff6a4a':m>2?'#ffdf4a':'#fff');word(g,r.combo+' hits',0,20,12,'#fff',INK,4);g.restore()}
  // smash meter on the baseplate
  const mx=70,mw=W-140,my=Math.min(H-44,F+30),full=r.smash>=1;g.fillStyle=INK;g.beginPath();g.roundRect(mx-4,my-4,mw+8,34,12);g.fill();g.fillStyle='#4a4270';g.beginPath();g.roundRect(mx,my,mw,26,9);g.fill();const n=12,u=mw/n;for(let i=0;i<Math.floor(r.smash*n+.001);i++){const c=full?['#f0382f','#ff8a1f','#ffcf2a','#37b84c','#2f74ee','#9252e0'][(i+Math.floor(G.t*8))%6]:'#ff8a1f';brickArt(g,mx+i*u+1,my+8,c,1,'',0,u-2,15)}
  word(g,full?(me.id=='nate'?'Tap: dad hammer!':'Tap: brick sword!'):'Smash',W/2,my+14,full?18+Math.sin(G.t*9)*1.2:15,'#fff',INK,5);weapon(me.id,mx-28,my+10,.5+(full?Math.sin(G.t*9)*.04:0),.5);weapon(me.id,W-mx+28,my+10,.5+(full?Math.sin(G.t*9)*.04:0),-.5);
  let pw=[['wide',16],['blast',10],['mech',12]].filter(a=>hero[a[0]]>0).map(a=>[a[0],hero[a[0]]/a[1]]);const bm=Math.max(0,...G.balls.map(b=>b.mega)),bs=Math.max(0,...G.balls.map(b=>b.seek||0));if(bm>0)pw.push(['mega',bm/9]);if(bs>0)pw.push(['seek',bs/10]);if(r.net)pw.push(['net',1]);pw.forEach(([k,p],i)=>{put(lootSpr(k),6+i*36,y+50,36,36);g.fillStyle=INK;g.fillRect(11+i*36,y+80,26,5);g.fillStyle=shade(LOOT[k][0],.2);g.fillRect(12+i*36,y+81,24*p,3)})}
function wipe(){const t=G.wipe,cols=7,cw=W/cols,rh=30,rows=Math.ceil(H/rh)+1,C=['#f0382f','#ff8a1f','#ffcf2a','#37b84c','#2f74ee','#9252e0'];for(let r=rows-1;r>=0;r--)for(let c=-1;c<cols;c++){const d=((rows-r)/rows)*.24+H2(c+2,r)*.06,inn=ease((t-d)/.14),out=ease((t-.56-d*.9)/.16);if(inn<=0||out>=1)continue;brickArt(g,c*cw+(r%2)*cw/2,r*rh-(1-inn)*H*.8+out*H*1.1,C[(c+r*2+12)%6],3,'',0,cw/3,rh)}}
// ---- the whole frame
function frame(){g.setTransform(SC,0,0,SC,0,0);g.globalAlpha=1;const w=run?run.w:homeW,sx=G.shake?rr(-1,1)*G.shake*.5:0,sy=G.shake?rr(-1,1)*G.shake*.5:0;g.save();if(!still)g.translate(sx,sy);
  const z=run&&wall?.boss?.dead?1+Math.min(1,wall.boss.dead)*.05:1;if(z>1){g.translate(W/2,H*.35);g.scale(z,z);g.translate(-W/2,-H*.35)}
  drawPlace(g,w,W,H,F,G.t,run?(hero.x-180)/180:Math.sin(G.t*.3)*.6);if(!run){home();g.restore();return}
  if(wall){drawWall(wall);if(wall.boss)face(wall,run.w,{mouth:wall.boss.mouth,ang:wall.boss.ang||.2,blink:wall.boss.blink})}
  for(const b of G.beams){const on=b.t>1.05,a=on?clamp((1.8-b.t)/.3,0,1):.25+.25*Math.sin(b.t*26),M=mouthAt();if(on){g.globalAlpha=a;for(const[c,q]of[[b.c+'66',1.5],[b.c,1],['#fff',.45]]){g.fillStyle=c;path(g,[[M.x-8*q,M.y],[M.x+8*q,M.y],[b.x+b.w/2*q,F+10],[b.x-b.w/2*q,F+10]],c)}g.globalAlpha=1;if(R()<.7)spark(b.x+rr(-20,20),F,3,b.c)}else{g.globalAlpha=a;path(g,[[M.x,M.y],[b.x+b.w/2,F+10],[b.x-b.w/2,F+10]],b.c);g.globalAlpha=1;word(g,'!',b.x,F-112,34+Math.sin(b.t*20)*4,'#ff4a3a','#fff',7)}}
  for(const v of G.waves)wave(v);
  for(const s of G.shots){g.fillStyle=INK;g.fillRect(s.x-3.5,s.y-8,7,15);g.fillStyle=s.c;g.fillRect(s.x-2,s.y-6.5,4,12);g.fillStyle='#fff';g.fillRect(s.x-1,s.y-6,2,6)}
  for(const b of G.bugs)mid(bugSpr(PLACES[run.w].bug,(b.t*9|0)%2),b.x,b.y);
  for(const f of G.fall){g.save();g.translate(f.x,f.y);g.rotate(f.r);const w=f.n*U;g.drawImage(inkSpr(f.n),-w/2-BOX,-BH/2-BOY,w+BOX*2,BH+BOY*2);put(brickSpr(f.c,f.n,f.k),-w/2-BOX,-BH/2-BOY);g.restore()}
  if(G.mode=='play')drawGuests();
  for(const c of G.coins)mid(coinSpr(c.c),c.x,c.y,0,Math.abs(Math.cos(c.t))*.8+.2,1);
  for(const l of G.loot){g.globalCompositeOperation='lighter';g.globalAlpha=.6;put(glow(LOOT[l.id][0],30),l.x-34,l.y-34,68,68);g.globalCompositeOperation='source-over';g.globalAlpha=1;mid(lootSpr(l.id),l.x,l.y,Math.sin(l.t*4)*.12,1.15+Math.sin(l.t*7)*.05)}
  for(const l of G.lobs)mid(lobSpr(l.id),l.x,l.y,l.id=='fire'||l.id=='ink'?Math.atan2(l.vy,l.vx)+(l.id=='ink'?Math.PI/2:-Math.PI/2):l.r,1.05);
  if(run.net){for(let x=-10;x<W;x+=40){g.globalAlpha=.9;brickArt(g,x,F+6,'#35c8f5',4,'',0,10,10)}g.globalAlpha=1}
  drawHero();
  if(G.mode=='serve'){const b=G.balls[0];if(b){const a=aim();for(let i=1;i<9;i++){const d=i*17+(G.t*30)%17;g.globalAlpha=1-i/9.5;ell(g,b.x+Math.sin(a)*d,b.y-Math.cos(a)*d,4.4-i*.3,4.4-i*.3,INK);ell(g,b.x+Math.sin(a)*d,b.y-Math.cos(a)*d,3-i*.22,3-i*.22,'#fff')}g.globalAlpha=1;if(G.mt>.5)word(g,matchMedia('(pointer:coarse)').matches?'Slide to run, lift to launch':'Move to run, click to launch',W/2,F-146,17,'#fff',INK,5)}}
  for(const b of G.balls)drawBall(b);
  if(pile.c&&pile.n)g.drawImage(pile.c,0,F-34,W,60);
  for(const b of G.bits){g.save();g.translate(b.x,b.y);g.rotate(b.r);put(bitSpr(b.c,b.k),-12,-12);g.restore()}
  for(const s of G.sparks){const p=clamp(s.l/s.m,0,1);g.globalAlpha=s.puff?p*.7:1;if(s.puff)ell(g,s.x,s.y,s.s*(1.5-p*.6),s.s*(1.5-p*.6),s.c);else star(g,s.x,s.y,s.s*p,s.c)}g.globalAlpha=1;
  if(G.mode!='play')drawGuests(); // between walls they stand in front of anything tumbling down
  for(const r of G.rings){g.globalAlpha=1-r.t;g.strokeStyle=r.c;g.lineWidth=7*(1-r.t)+1;g.beginPath();g.arc(r.x,r.y,r.r*ease(r.t),0,7);g.stroke()}g.globalAlpha=1;
  for(const i of G.ink){g.globalAlpha=clamp((3.4-i.t)/1.2,0,1)*.93;const k=ease(i.t/.15);g.fillStyle='#2a1c52';g.beginPath();for(let a=0;a<=18;a++){const q=i.r*k*(.72+.36*H2(a%18,i.s));g.lineTo(i.x+Math.cos(a/18*6.283)*q,i.y+Math.sin(a/18*6.283)*q)}g.fill();ell(g,i.x-i.r*.3,i.y-i.r*.3,i.r*.16*k,i.r*.1*k,'#8a6ae8')}g.globalAlpha=1;
  for(const p of G.pops){const q=back(p.t/.2);g.globalAlpha=clamp((1.1-p.t)/.35,0,1);word(g,p.label,clamp(p.x,p.label.length*p.s*.26+4,W-p.label.length*p.s*.26-4),p.y-ease(p.t)*26,Math.max(1,p.s*q),p.c)}g.globalAlpha=1;
  g.restore();
  if(G.flash>0){g.fillStyle=`rgba(255,250,230,${still?0:Math.min(.5,G.flash*.7)})`;g.fillRect(0,0,W,H)}
  hud();for(const b of G.banners)banner(b);if(!G.cut)drawSays();if(G.cut)cutIn();if(G.hold>0){const q=1+G.hold%.5;g.fillStyle='#120a2c55';g.fillRect(0,0,W,H);word(g,Math.ceil(G.hold/.5),W/2,H*.5,80*q,'#ffdf4a',INK,14)}if(G.wipe)wipe()}
// ---- home screen
const LOGO=logoBricks();let pv=null,pvW=-1;
function home(){const t=G.t,low=H<700;
  if(pvW!=homeW){pvW=homeW;const keepRun=run;run=null;pv=buildWall(WORLDS[homeW].map,true);run=keepRun;G.home=t}
  const locked=homeW>save.top,s=low?.52:.64,top=INSET+(low?226:256);g.save();g.translate(W/2-W*s/2,top+Math.sin(t*1.5)*5);g.scale(s,s);const q=back((t-G.home)/.4);g.translate(W/2,160);g.scale(q,q);g.translate(-W/2,-160);pv.ox=PX;pv.oy=0;
  drawWall(pv,locked);if(locked){for(const[c,r]of WORLDS[homeW].eyes){const X=pv.ox+(c+.5)*U,Y=r*BH,q=(t%3.4)<.12?.12:1;g.globalAlpha=.5;put(glow(WORLDS[homeW].look,40),X-40,Y-40);g.globalAlpha=1;g.save();g.translate(X,Y);g.rotate((c<11?1:-1)*.22);ell(g,0,0,14,8*q,WORLDS[homeW].look);ell(g,0,0,3.5,7*q,INK);g.restore()}word(g,'?',W/2,WORLDS[homeW].mouth[1]*BH+4,70,'#fff',INK,2)}else face(pv,homeW,{mouth:(t%5)>4.1?1:0,ang:.2,blink:(t%3.4)<.12,tx:180+Math.sin(t)*160,ty:600});;g.restore();
  const LS=W/(26.6*U);g.save();g.translate(W/2-22.6*U*LS/2-2,INSET+(low?62:70));g.scale(LS,LS);const pos=b=>{const p=clamp((t-.1-b.l*.06-(11-b.y)*.02)/.5,0,1);return[b.x*U-BOX,b.y*BH-BOY-(1-back(p))*420+Math.sin(t*2+b.l*.7)*2*(p>=1)]};for(const b of LOGO){const[x,y]=pos(b);put(inkSpr(b.n),x,y)}const sh=(t*.4%2.4)*500-120;for(const b of LOGO){const[x,y]=pos(b);put(brickSpr(b.c,b.n),x,y);const a=Math.max(0,1-Math.abs(b.x*U+b.y*9-sh)/40)*.6;if(a>.02){g.globalAlpha=a;put(whiteSpr(b.n),x,y);g.globalAlpha=1}}g.restore();
  const ty=F-(low?104:128);word(g,locked?`World ${homeW+1}`:WORLDS[homeW].name,W/2,ty,26);word(g,locked?`Beat ${WORLDS[homeW-1].boss} to open`:`Boss: ${WORLDS[homeW].boss}`,W/2,ty+23,15,'#ffdf9a',INK,4);
  ell(g,W/2,F+2,18,5,'#120a2c55');family('juniper',W/2,F,low?64:76,{pose:t%4.3<.13?'blink':'',item:'plan'});
  const nate=me?.id=='nate',hop=x=>Math.abs(Math.sin(t*3+x))*4;for(const[id,x,wh]of[['e',66,'hero'],['nate',W-66,'nate']]){const on=me?.id==id,z=on?104:78;ell(g,x,F+2,on?30:22,6,'#120a2c55');guy(wh,x,F-(on?hop(0):0),z,{mood:on?'yay':'',f:0});if(on)weapon(id,x+(x<180?40:-40),F-42-hop(0),.72,(x<180?.35:-.35)+Math.sin(t*3)*.08)}}
