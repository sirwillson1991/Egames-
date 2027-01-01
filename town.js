// The family, living on the islands. Drawings and names come from cast.js. Tap someone and they wave and say a line.
function EGTown(L){const{$,isles,cam,still,blip}=L,C=CastKit.CAST,Y=$('#chat'),T=new Map,P={},v=new THREE.Vector3;let talk=null;
 const tex=(c)=>{if(!T.has(c)){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;T.set(c,t)}return T.get(c)};
 // Juniper with an open book in hand
 const book=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(CastKit.sprite('juniper',256),0,0);g.scale(2.56,2.56);g.lineJoin='round';g.strokeStyle='#231a3a';g.lineWidth=2.4;for(const[d,f]of[['M50 79q-9 -5 -18 -2v-13q9 -3 18 2q9 -5 18 -2v13q-9 -3 -18 2z','#fff6e0'],['M50 82q-9 -5 -20 -2v-4q11 -3 20 2q9 -5 20 -2v4q-11 -3 -20 2z','#b0406a']]){const p=new Path2D(d);g.fillStyle=f;g.fill(p);g.stroke(p)}g.stroke(new Path2D('M50 66v12'));return c})();
 const LINES={juniper:["Shh, I'm at the good part. The dragon just learned to knit.",'One more chapter. I said that four chapters ago.',"There aren't any pictures in this one, so I'm drawing them in."],
  maple:['These are called snapbricks. I made that up just now.','Say something nice to the flowers. They love that.','Every time you earn a star, something new pops up around here.'],
  pixie:["Can't talk! I'm winning!",`${C.sparky.name} says we're not racing. We are SO racing.`,'Catch us if you can!'],
  sparky:['AGAIN! AGAIN!','We ran around a hundred times! Or eleven!','Wheeeeee!'],
  blaze:['Watch this one. Top corner!',"Nine goals today. There wasn't a goalie, but it still counts.","Here's a tip: aim where the keeper isn't."]};
 const add=(id,isle,x,y,z)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true}));s.center.set(.5,.05);s.scale.setScalar(4);s.position.set(x,y,z);s.userData.id=id;const I=isles[isle];I.g.add(s);(I.folk=I.folk||[]).push(s);return P[id]={id,s,I,y,hi:0,n:Math.random()*3|0}};
 const box=(p,w,h,d,c,x,y,z)=>{const b=new THREE.Mesh(GEO.box,new THREE.MeshPhongMaterial({color:c,shininess:70,specular:0x3a3a44}));b.scale.set(w,h,d);b.position.set(x,y,z);b.castShadow=true;p.add(b);return b};
 const show=(p,pose='',dir='down',f=0,c)=>{const m=tex(c||CastKit.sprite(p.id,256,dir,f,pose));if(p.s.material.map!==m){p.s.material.map=m;p.s.material.needsUpdate=true}};
 // places: a bench by the path, a flower bed by the mine, a football to chase, a lap around the middle
 add('juniper','pad',-4.6,.2,12);{const g=isles.pad.g;box(g,4,.35,1.3,'#a8703f',-4.6,.9,8.6);box(g,4,1,.3,'#8a5a34',-4.6,1.7,8);for(const x of[-6.2,-3])box(g,.4,.9,1.2,'#4b43a0',x,.4,8.6)}
 add('maple','e',8.2,0,.2);{const g=isles.e.g;box(g,4.2,.35,1.1,'#8a5a34',8.2,.15,1.5);['#ff6f9f','#ffc62e','#fff','#ff8f1f','#b77af0'].forEach((c,i)=>{box(g,.16,.6,.16,'#2f9e4c',6.7+i*.75,.55,1.5+(i%2)*.25-.12);box(g,.5,.4,.5,c,6.7+i*.75,.95,1.5+(i%2)*.25-.12)})}
 add('blaze','e',9,.4,9.3);add('pixie','nate',0,0,0);add('sparky','nate',0,0,0);
 const calm=(p,t,i)=>p.I.bw.flying?'cheer':p.hi>0?'wave':(t+i*1.3)%4.1<.14?'blink':'';
 isles.pad.anim.push(t=>{const p=P.juniper,q=calm(p,t,0);show(p,q=='blink'?'':q,'down',0,q&&q!='blink'?0:book);p.s.position.y=p.y+(q=='cheer'&&!still?Math.abs(Math.sin(t*8))*.5:0)});
 isles.e.anim.push(t=>{{const p=P.maple,q=calm(p,t,1);show(p,q||(t%9>7.2?'wave':''));p.s.position.y=q=='cheer'&&!still?Math.abs(Math.sin(t*8))*.5:0}
  {const p=P.blaze,a=t-.45,x=9+Math.sin(a*.7)*2.8,z=9.3+Math.cos(a*.9)*1.1,d=Math.cos(a*.7);if(p.hi>0||p.I.bw.flying){show(p,p.hi>0?'wave':'cheer')}else{p.s.position.set(x,.4+(still?0:Math.abs(Math.sin(t*9))*.15),z);show(p,'',Math.abs(d)<.18?'down':d>0?'right':'left',still?0:1+(t*7|0)%2)}}});
 isles.nate.anim.push((t,dt)=>['pixie','sparky'].forEach((id,i)=>{const p=P[id];if(p.hi>0||p.I.bw.flying){show(p,p.hi>0?(id=='sparky'?'cheer':'wave'):'cheer');p.s.position.y=still?0:Math.abs(Math.sin(t*8+i))*.5;p.a=p.a??t;return}
  p.a=(p.a??-i*.62)+(still?0:Math.min(.05,Math.max(0,t-(p.t||t)))*(1.05+Math.sin(t*.5+i*2)*.12));p.t=t;const a=p.a,d=-Math.sin(a);p.s.position.set(Math.cos(a)*4.1,still?0:Math.abs(Math.sin(t*10+i))*.22,1.2+Math.sin(a)*2.7);show(p,'',Math.abs(d)<.2?(Math.cos(a)>0?'down':'up'):d>0?'right':'left',still?0:1+(t*8+i|0)%2)}));
 const at=s=>{s.getWorldPosition(v);v.y+=2.1;v.project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 const hush=()=>{talk=null;Y.hidden=true};
 const api={hush,near(x,y,I){let b=null,m=30;for(const k in P)if(P[k].I==I){const[a,c]=at(P[k].s),d=Math.hypot(a-x,(c-y)*.8);if(d<m){m=d;b=P[k]}}if(b)api.tap(b.s);return!!b},tap(s){const p=P[s.userData.id];for(const k in P)P[k].hi=0;const l=LINES[p.id];p.n=(p.n+1)%l.length;p.hi=2+l[p.n].length*.05;talk=p;Y.querySelector('b').textContent=C[p.id].name;Y.querySelector('span').textContent=l[p.n];Y.hidden=false;blip(520,880,.12)},
  frame(dt){for(const k in P)if(P[k].hi>0)P[k].hi-=dt;if(!talk)return;if(talk.hi<=0||!L.free()||L.moved(talk.I.id)){talk.hi=0;hush();return}const[x,y]=at(talk.s),w=Y.offsetWidth,l=Math.max(12,Math.min(innerWidth-w-12,x-w/2)),r=2.2*innerHeight/(2*Math.tan(cam.fov*Math.PI/360)*cam.position.distanceTo(v.copy(talk.s.position).applyMatrix4(talk.I.g.matrixWorld)));
   Y.style.transform=`translate(${l.toFixed(1)}px,${Math.max(80,y-r-Y.offsetHeight-8).toFixed(1)}px)`;Y.style.setProperty('--tip',Math.max(20,Math.min(w-20,x-l)).toFixed(0)+'px')},at:id=>at(P[id].s)};return api}
