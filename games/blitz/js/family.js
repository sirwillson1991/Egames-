// The family, as friendly helpers. They only ever appear: nothing can hit them and they never touch the ball.
// Names come from CastKit.CAST, so a rename happens in cast.js only.
const CREW={
 worlds:['Pop those gold bolts and the whole wall comes down!','Toasty in here! Keep that shield moving.','Big breath! These walls are a little soggy.','Bundle up! Frozen bricks crack real nice.','Low gravity, big smashes. Have fun up there!','Last stop, champ. Time to topple a king!'],
 snacks:['Snack break! You are doing great.','Orange slices for the smash team!','Fuel up, superstar.','Cookies are out. Go get that wall!'],seen:{},n:0};
// one guest: walks in from a side, does their bit, walks off. wait = seconds before they come in
function guest(id,side,o={}){G.guests=G.guests.filter(q=>q.side!=side);G.guests.push({id,side,t:-(o.wait||0),d:o.d||2.4,pose:o.pose||'wave',say:o.say,item:o.item,hop:o.hop,at:o.at||36})}
function crewBuild(){if(run.i==0){const first=!CREW.seen[run.w];CREW.seen[run.w]=1;guest('chris',-1,{d:first?3.1:1.9,say:first?CREW.worlds[run.w]:'',item:'hat'});return first?3.1:1.6}
  if(run.i<3){guest('maple',1,{d:2.5,say:CREW.snacks[CREW.n++%4],item:'snack'});return 2.3}return 2.3}
function crewClear(boss,isNew){if(boss&&isNew){guest('blaze',-1,{wait:1.3,d:3.2,pose:'wave',say:'You earned this one!',item:'ball'+(run.w+1),at:44});guest('sparky',1,{wait:1.3,d:3.2,pose:'cheer',hop:1})}
  else{guest('pixie',-1,{wait:.75,d:2.2,pose:'cheer',hop:1});guest('sparky',1,{wait:.9,d:2.1,pose:'cheer',hop:1})}}
const crewHeart=()=>guest('maple',hero.x<180?1:-1,{d:1.9,item:'heart',at:28});
function wrap(t,n){const L=[''];for(const w of t.split(' ')){if((L[L.length-1]+' '+w).length>n)L.push(w);else L[L.length-1]=(L[L.length-1]+' '+w).trim()}return L}
function bubble(id,t,side,at){const L=wrap(t,30),h=24+L.length*16,w=228,x=side<0?at+34:W-at-34-w,y=F-102-h,tip=side<0?x+4:x+w-4;g.fillStyle='#fff8e2';g.strokeStyle=INK;g.lineWidth=3;g.lineJoin='round';g.beginPath();g.roundRect(x,y,w,h,11);g.stroke();g.fill();path(g,[[tip+side*-22,y+h-2],[tip+side*-4,y+h-2],[tip+side*12,y+h+15]],'#fff8e2',INK,3);g.fillRect(Math.min(tip-side*22,tip-side*4)-.5,y+h-4,19,3.5);
  g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#d8402f';g.font='14px "Lilita One",Nunito,sans-serif';g.fillText(CastKit.CAST[id].name,x+11,y+17);g.fillStyle=INK;g.font='800 13.5px Nunito,sans-serif';L.forEach((l,i)=>g.fillText(l,x+11,y+33+i*16))}
// a helper with whatever they carry. z = height
function family(id,x,y,z,o={}){const im=CastKit.sprite(id,px(z),o.dir||'down',o.f||0,o.pose||'');g.drawImage(im,x-z/2,y-z*.955,z,z);const s=z/100;if(!o.item)return;g.save();g.translate(x-z/2,y-z*.955);g.scale(s,s);const k=Kit(g,2.6);
  if(o.item=='hat'){k.p('M26 27q0 -23 24 -23q24 0 24 23z','#ffcf2a',6);k.p('M44 5h12v21h-12z','#ffe27a',2);k.p('M19 26q31 -9 62 0q3 6 -2 7q-29 -7 -58 0q-5 -1 -2 -7z','#ffcf2a',2)}
  if(o.item=='snack'){k.p('M4 72h34l-4 20h-26z','#c98a54',4);k.s('M8 79h26M9 86h24',1.6,'#8a5a38');for(const[a,b,c]of[[12,69,'#ff8a1f'],[22,66,'#f0382f'],[31,69,'#8fe03a']])k.e(a,b,6,6,c)}
  if(o.item=='heart'){const q=Math.sin(G.t*9)*2;k.p(`M10 ${48+q}q-20 -12 -13 -22q8 -5 13 3q5 -8 13 -3q7 10 -13 22z`,'#ff3d6a',5);k.o(4,31+q,3,2,'#fff')}
  if(o.item=='plan'){k.p('M20 66h60v27h-60z','#2f74ee',1);k.s('M28 87v-9h6v-4h7v4h6v9zM54 72h19M54 78h19M54 84h12',1.8,'#dff0ff');k.e(20,80,4.5,14.5,'#5a94ff');k.e(80,80,4.5,14.5,'#5a94ff');k.e(18,74,4.5,4.5,CastKit.CAST[id].skin);k.e(82,74,4.5,4.5,CastKit.CAST[id].skin)}
  if(o.item.startsWith('ball')){const b=ballSpr(+o.item.slice(4),16),q=Math.sin(G.t*6)*2;g.drawImage(glow('#ffdf4a',40),48,-24+q,76,76);g.drawImage(b,66,-4+q,40,40)}g.restore()}
function drawGuests(){for(const q of G.guests){if(q.t<0)continue;const inn=ease(q.t/.45),out=ease((q.t-q.d+.4)/.4),p=inn*(1-out),mv=q.t<.4||q.t>q.d-.4,edge=-50+(q.at+50)*p,x=q.side<0?edge:W-edge,going=q.t>q.d-.4;
  const hop=q.hop&&!mv&&!still?Math.abs(Math.sin(q.t*8+(q.side>0?1:0)))*13:0;ell(g,x,F+1,20-hop*.4,5,'#120a2c55');family(q.id,x,F-hop,82,{dir:mv?(q.side<0!=going?'right':'left'):'down',f:mv?1+(q.t*10|0)%2:0,pose:mv?'':q.pose,item:mv&&q.item!='hat'?'':mv?'':q.item})}}
function drawSays(){for(const q of G.guests)if(q.say&&q.t>.45&&q.t<q.d-.35)bubble(q.id,q.say,q.side,q.at)}
