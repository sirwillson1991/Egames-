// Friends and family along the line. Pure scenery: nothing here touches the rules in sim.js.
// They stand on lookout towers behind the track, higher than anything you have to dodge.
const LAP=WORLD_M*6;
const SPOTS=[ // m = metres from the start of a lap. first:1 = only on the first lap
 {m:13,who:['chris'],pose:'wave',kind:'station',first:1},
 {m:165,who:['pixie','sparky'],pose:'cheer',kind:'ledge'},
 {m:735,who:['maple'],pose:'wave',kind:'snacks'},
 {m:1490,who:['sparky','pixie'],pose:'cheer',kind:'ledge'},
 {m:2290,who:['maple'],pose:'wave',kind:'snacks'},
 {m:2860,who:['pixie','sparky'],pose:'cheer',kind:'ledge'},
 {m:3330,who:['chris'],pose:'cheer',kind:'ledge'},
 ...[1,2,3,4,5,6].map(w=>({m:w*WORLD_M+17,who:['juniper'],pose:'cheer',kind:'sign'}))];
const BLAZE=[[290,90],[1000,90],[2080,100],[3090,100]]; // [from metre, for how many metres]
const castName=id=>CastKit.CAST[id]?CastKit.CAST[id].name:id=='e'?'E':'Nate Daddy';
function tower(k,w){ // w = half width; 0,0 is the middle of the deck
  const g=k.g;for(const s of[-1,1])k.p(`M${s*(w-12)-5} 4h10v420h-10z`,'#7a4c30',3);k.s(`M${-w+12} 24L${w-12} 110M${w-12} 24L${-w+12} 110M${-w+12} 124L${w-12} 210M${w-12} 124L${-w+12} 210`,5,'#5b3a2a');k.p(`M${-w} 0h${w*2}v12h${-w*2}z`,'#c98a54',4);
  const n=Math.round(w*2/16);for(let i=0;i<n;i++)k.p(`M${-w+4+i*(w*2-8)/n} 13h${(w*2-8)/n}l${-(w-4)/n} 12z`,['#e3424a','#ffc62e','#49c6ee','#8be06a'][i%4],0)}
const baked={};function bake(id,w,h,ox,oy,S,fn){const q=Math.min(2,Math.max(1,S)),K=id+q.toFixed(1);if(!baked[K]){const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d');g.scale(q,q);g.translate(ox,oy);fn(Kit(g,2.6),g);baked[K]=c}return baked[K]}
function label(g,s,x,y,z,c='#fff'){g.font=`400 ${z}px "Lilita One",sans-serif`;g.textAlign='center';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=4;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function folk(g,id,x,y,t,S,pose,z=70){const k=Math.sin(t*6+x),hop=still2?0:pose=='cheer'?Math.abs(k)*6:0,p=pose=='wave'&&k<-.2?'':pose;const im=id=='e'||id=='nate'?ppl(id=='e'?'hero':'nate',z*S,'down',hop>2?1:0):CastKit.sprite(id,z*S,'down',0,p);g.drawImage(im,x-z/2,y-z*.95-hop,z,z)}
const still2=matchMedia('(prefers-reduced-motion:reduce)').matches;
function spot(g,o,t,S){const w=o.kind=='ledge'&&o.who.length>1?62:o.kind=='station'||o.kind=='snacks'?66:48;
  const im=bake('tower'+w,w*2+12,440,w+6,8,S,k=>tower(k,w));
  if(o.kind=='station'){const s=bake('station',170,130,85,122,S,k=>{k.p('M-60 0v-88h8v88zM52 0v-88h8v88z','#8a5a38',2);k.p('M-76 -84L-62 -112h124l14 28z','#e3424a',5);for(const x of[-50,-14,22])k.f(`M${x} -112h16l2 28h-20z`,'#fff3cf');k.p('M-42 -84h84v-1h-84z','#fff')});g.drawImage(s,-85,-122,170,130)}
  if(o.kind=='snacks'){const s=bake('snackback',170,130,85,122,S,k=>{k.p('M-58 0v-84h116v84z','#6b3c5a',4)});g.drawImage(s,-85,-122,170,130)}
  g.drawImage(im,-w-6,-8,w*2+12,440);
  const n=o.who.length;o.who.forEach((id,i)=>{const x=n>1?(i-(n-1)/2)*54:0;folk(g,id,x,o.kind=='snacks'?-12:1,t+i,S,o.pose)});
  if(o.kind=='snacks'){const s=bake('snackfront',170,130,85,122,S,k=>{k.p('M-62 0v-26h124v26z','#ffc62e',5);k.f('M-62 -18h124v5h-124z','#e3424a');k.p('M-66 -32h132v9h-132z','#fff3cf',2);
      k.p('M-52 -33l4 -15h12l4 15z','#49c6ee',2);k.e(-42,-49,9,6,'#fff',0,2);k.p('M30 -33v-9q9 -9 18 0v9z','#ff8fb0',2);k.e(39,-45,3.5,3.5,'#e3424a',0,1);k.p('M-70 -82L-60 -106h120l10 24z','#e3424a',4);for(const x of[-46,-14,18])k.f(`M${x} -106h15l3 24h-21z`,'#fff3cf')});g.drawImage(s,-85,-122,170,130);label(g,'Snacks',0,-5,14)}
  if(o.kind=='sign'||o.sign){const s=o.sign||o.at+' m';const h=still2?0:Math.abs(Math.sin(t*6))*6;const b=bake('board',120,46,60,40,S,k=>k.p('M-52 -34h104v32h-104z','#fff3cf',4));g.drawImage(b,-60,-112-h,120,46);g.fillStyle='#3a2448';g.font='400 20px "Lilita One",sans-serif';g.textAlign='center';g.fillText(s,0,-83-h)}
  if(o.kind=='station')label(g,'All aboard!',0,-91,15,'#fff');
  o.who.forEach((id,i)=>label(g,castName(id),n>1?(i-(n-1)/2)*58:0,27,14,'#ffe9b0'))}
// where each tower stands is fixed the first time it comes near, so it never jumps about
let seen={};const friendsReset=()=>{seen={}};
function drawFriends(g,sim,cx,vw,t,S,best,rival,wide){const near=(cx+vw*.5)/M,lap=Math.max(0,Math.floor((near-20)/LAP));
  const list=[];for(const L of[lap,lap+1])for(const s of SPOTS){if(s.first&&L)continue;const at=L*LAP+s.m;list.push({...s,at:s.kind=='sign'?at-17:at,x:at*M})}
  if(best)list.push({who:[rival],pose:'cheer',kind:'ledge',sign:'New best!',x:(best+9)*M});
  for(const o of list){const X=o.x+(cx+vw*.45-o.x)*.25;if(X<cx-110||X>cx+vw+110)continue;const K=o.kind+o.x;if(seen[K]===undefined){const q=sim.find(o.x)||sim.find(o.x+120)||sim.find(o.x-120);if(!q)continue;seen[K]=py(q,Math.max(q.x0,Math.min(q.x1,o.x)))}
    // two towers never share the screen
    if(o.sign&&list.some(q=>q!=o&&Math.abs(q.x-o.x)<200))continue;
    g.save();g.translate(X,seen[K]-(wide?50:80));g.scale(wide?.7:.9,wide?.7:.9);spot(g,o,t,S);g.restore()}}
// Blaze takes his own little cart down a far-off track
function drawBlaze(g,vw,vh,m,t,S){const q=((m%LAP)+LAP)%LAP,b=BLAZE.find(b=>q>=b[0]&&q<b[0]+b[1]);if(!b)return;const k=(q-b[0])/b[1],a=Math.min(1,k*8,(1-k)*8),y0=vh*.37,Y=x=>y0+Math.sin((x+m*6)*.018)*vh*.03;
  g.save();g.globalAlpha=a;g.strokeStyle=INK;g.lineWidth=3;g.beginPath();for(let i=Math.floor(m*6/38);i*38-m*6<vw+10;i++){const x=i*38-m*6;if(x<-10)continue;g.moveTo(x,Y(x));g.lineTo(x-4,vh*.62);g.moveTo(x,Y(x));g.lineTo(x+4,vh*.62)}g.globalAlpha=a*.35;g.stroke();g.globalAlpha=a;
  for(const[c,w]of[[INK,6],['#c9c6da',2.5]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=-10;x<=vw+10;x+=10)x<0?g.moveTo(x,Y(x)):g.lineTo(x,Y(x));g.stroke()}
  const x=vw*(1.08-1.16*k),r=Math.atan((Y(x+4)-Y(x-4))/8),Z=42;g.translate(x,Y(x)-1);g.rotate(r);g.save();g.beginPath();g.rect(-40,-80,80,62);g.clip();g.drawImage(CastKit.sprite('blaze',Z*S,'down',0,Math.sin(t*5)>-.3?'cheer':'laugh'),-Z/2,-Z-8,Z,Z);g.restore();
  g.drawImage(cartSp('gem',38*S),-18,-32,36,36);put(g,wheel(10*S),-9,-4,9,9,-t*6);put(g,wheel(10*S),9,-4,9,9,-t*6);label(g,castName('blaze'),0,15,12,'#ffe9b0');g.restore()}
// the whole crew on the results card after a new best
function crew(c,rival,t=0){const g=c.getContext('2d'),ids=['juniper','maple','pixie',rival,'sparky','blaze','chris'];g.clearRect(0,0,c.width,c.height);const w=c.width/ids.length;ids.forEach((id,i)=>{g.save();g.translate(w*(i+.5),c.height*.99);const s=w/64;g.scale(s,s);folk(g,id,0,0,t+i*.7,2,'cheer',72);g.restore()})}
