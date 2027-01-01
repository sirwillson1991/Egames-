// The families, as friendly faces around the castle worlds. All scenery: they live on their own low walls behind the
// towers, never on anything that can be hit or smashed. Names come from cast.js.
const CP=.5,CGAP=560,BP=.2; // how fast the walls scroll, how far apart, how fast the balloon drifts
const LINE=['blaze','juniper','maple'];
// each perch is 150 wide and 210 tall, in the realm's own stone, softened so it sits behind the action. front=1 paints the part that hides legs
const soften=(c,R,a=.34)=>{c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=a;c.fillStyle=R.haze;c.fillRect(0,0,9999,9999)};
const perch=(R,who,front)=>art('perch'+R.id+who+front,150,210,Q,c=>{const k=Kit(c,2.2),L=mix(R.st[0],R.haze,.3),D=mix(R.st[1],R.haze,.3),F=mix(R.roof,R.haze,.25),T=mix(R.trim,R.haze,.2),W=mix(R.win,'#3a2a4a',.45);
  const wall=(x,y,w,h)=>{const G=c.createLinearGradient(x,0,x+w,0);G.addColorStop(0,shade(L,.15));G.addColorStop(.5,L);G.addColorStop(1,D);c.fillStyle=G;c.fillRect(x,y,w,h);const r=seeded(x+y+w);for(let i=0;i<w*h/620;i++){c.fillStyle=al(shade(D,-.3),.25);c.beginPath();c.roundRect(x+3+r()*(w-16),y+5+r()*(h-12),9,5,2);c.fill()}c.strokeStyle=INK;c.lineWidth=2.2;c.strokeRect(x,y,w,h)};
  if(who=='blaze'){if(!front){wall(4,122,142,90)}else{wall(4,124,142,88);for(let x=2;x<140;x+=29)k.p(`M${x} 112h19v16h-19z`,L,2);k.p('M62 146h26v34l-13 -8l-13 8z',mix(R.ban,R.haze,.2),0)}}
  if(who=='juniper'){if(!front){wall(34,62,82,150);k.p('M24 66Q60 50 75 12Q90 50 126 66Q75 74 24 66Z',F,6);k.p('M44 142V92q31 -32 62 0v50z',W,0)}
    else{k.p('M28 138h94l-8 16h-78z',D,3);k.s('M34 130v8M48 130v8M62 130v8M76 130v8M90 130v8M104 130v8M116 130v8',3,L);k.p('M27 126h96v6h-96z',L,2);for(const x of[36,114]){k.o(x,126,8,5,'#3f9a58');k.o(x-3,123,2.6,2.6,'#ff8ab0');k.o(x+4,124,2.4,2.4,'#fff')}}}
  if(who=='maple'){if(!front){wall(30,70,90,142);for(let x=28;x<112;x+=20)k.p(`M${x} 58h13v15h-13z`,L,2);k.p('M39 142V98q36 -40 72 0v44z',W,0)}
    else{k.s('M39 142V98q36 -40 72 0v44',5,T);k.p('M38 138h74v10h-74z',L,2);for(let x=46;x<108;x+=12){k.o(x,138,6.5,4.5,'#3f9a58');k.o(x+1,135,2.3,2.3,['#ff8ab0','#ffd23a','#fff'][(x/12|0)%3])}}}soften(c,R)});
const balloonArt=R=>art('balloon'+R.id,110,170,Q,c=>{const k=Kit(c,2),h=v=>mix(v,R.haze,.22);k.s('M36 96L42 128M74 96L68 128',1.8);k.p('M55 4C92 4 106 34 98 60C92 80 76 90 70 100H40C34 90 18 80 12 60C4 34 18 4 55 4Z',h('#ff6f91'),6);c.save();c.clip(new Path2D('M55 4C92 4 106 34 98 60C92 80 76 90 70 100H40C34 90 18 80 12 60C4 34 18 4 55 4Z'));k.f('M55 2C74 20 76 70 62 102H48C34 70 36 20 55 2Z',h('#ffe08a'));k.f('M55 2C10 10 4 60 32 102H40C20 70 26 20 55 2Z',h('#8ad8ff'));k.f('M55 2C100 10 106 60 78 102H70C90 70 84 20 55 2Z',h('#8ad8ff'));k.o(34,28,12,8,'#ffffff66',-.6);c.restore();k.s('M55 4C92 4 106 34 98 60C92 80 76 90 70 100H40C34 90 18 80 12 60C4 34 18 4 55 4Z',2);soften(c,R,.25)});
const basketArt=R=>art('basket'+R.id,110,170,Q,c=>{const k=Kit(c,2);k.p('M33 142h44l-5 24h-34z',mix('#b9804a',R.haze,.15),3);k.s('M36 150h38M37 158h36',1.5,'#7a4e2a');k.p('M31 138h48v6h-48z',mix('#d8a06a',R.haze,.15),1);soften(c,R,.2)});
const friend=(id,z,pose)=>CastKit.sprite(id,Math.round(z*Q),'down',0,pose);
let tags={};
function nameTag(id,x,y,near){const a=tags[id]||(tags[id]={v:0});a.v+=((near?1:0)-a.v)*.08;if(a.v<.04||G.mode!='play')return;g.globalAlpha=a.v*.9;text(g,CastKit.CAST[id].name,x,y,15,'#fff','center',.24);g.globalAlpha=1}
// drawn after the far layers and before the towers
function folks(R){const t=G.t,sx=G.sx,dx=G.mode=='menu'?VW*.53:dxs(),blink=i=>(t+i*1.3)%3.9<.13?'blink':'';
  if(G.mode=='menu')return;
  // far-off balloon
  {const W=VW+520,x=VW+40-(((sx*BP)%W+W)%W),y=64+Math.sin(t*.7)*8;if(x>-110&&x<VW+20){const z=37;g.drawImage(balloonArt(R),x,y,110,170);g.drawImage(friend('pixie',z,Math.sin(t*1.1)>-.2?'wave':blink(1)),x+19,y+109,z,z);g.drawImage(friend('sparky',z,'cheer'),x+54,y+109+(still?0:-Math.abs(Math.sin(t*5))*2.5),z,z);g.drawImage(basketArt(R),x,y,110,170);nameTag('pixie',x+30,y+184,x>20&&x<VW*.6);nameTag('sparky',x+84,y+184,x>20&&x<VW*.6)}}
  // people on the castle walls
  const s=sx*CP,i0=Math.floor((s-200)/CGAP);for(let i=i0;i*CGAP-s<VW+20;i++){if(i<0)continue;const id=LINE[i%3],x=i*CGAP+330-s,y=GY-206;if(x<-160||x>VW+10)continue;const near=Math.abs(x+75-dx)<VW*.38,excited=G.dash>0||G.smashed>0&&G.inv>.2;
    const z=id=='maple'?70:id=='juniper'?62:58,mid=x+75-z/2,feet=y+(id=='blaze'?124:id=='juniper'?139:156),hop=excited&&!still?-Math.abs(Math.sin(t*9+i))*6:0;
    g.drawImage(perch(R,id,0),x,y,150,210);const pose=id=='blaze'?(excited?'cheer':near?'wave':blink(2)):id=='juniper'?(excited?'cheer':near?'wave':blink(3)):(excited?'cheer':Math.sin(t*1.3)>-.5?'wave':blink(4));
    if(id=='maple'){g.save();g.beginPath();g.moveTo(x+40,y+142);g.lineTo(x+40,y+98);g.quadraticCurveTo(x+75,y+56,x+110,y+98);g.lineTo(x+110,y+142);g.clip()}
    g.drawImage(friend(id,z,pose),mid,feet-z+hop,z,z);if(id=='maple')g.restore();
    if(id=='juniper'&&!near&&!excited){const k=Kit(g,1.6),a=x+75,b=feet-22;k.p(`M${a} ${b}q-6 -5 -13 -2v10q7 -3 13 2q6 -5 13 -2v-10q-7 -3 -13 2z`,'#fff6e0',1);k.s(`M${a} ${b}v10`,1.4);k.p(`M${a-14} ${b+8}q7 -3 14 2q7 -5 14 -2v3q-7 -3 -14 2q-7 -5 -14 -2z`,'#b0406a',0)}
    g.drawImage(perch(R,id,1),x,y,150,210);nameTag(id,x+75,id=='blaze'?feet-z-6:y+168,near)}}
// beside the dragon on the results screen: the other rider on a new best, the stable keeper when a dragon hatches
function fans(r){const hop=i=>still?0:-Math.abs(Math.sin(G.t*6+i))*12,z=92,y=GH-28-z,a=clamp((r.t-1.5)*3,0,1);if(!a)return;g.save();g.translate(0,(1-a)*120);
  if(r.fan){const im=art('fan'+r.fan,100,100,Q,c=>person(Kit(c,2.5),WHO[r.fan],'down',0));g.drawImage(im,VW*.17-z/2,y+hop(0),z,z)}
  if(r.hatch){g.drawImage(friend('chris',z,'cheer'),VW*.83-z/2,y+hop(1),z,z);text(g,CastKit.CAST.chris.name,VW*.83,y-10,16,'#ffe56a')}g.restore()}
