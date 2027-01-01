{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const face=(cv,id)=>{const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(ppl(PEOPLE[id].who,cv.width),0,0)};
// ---------- sky, light, camera
const cv=$('#sky'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene,cam=new THREE.PerspectiveCamera(38,1,1,600),hr=new Date().getHours(),mood=window.EG_MOOD||(hr<6||hr>=20?'night':hr<8||hr>=17?'sunset':'day');
const M={day:{top:'#2b86e8',mid:'#7cc6f8',low:'#fff0cf',sun:'#fff3d6',si:1.05,hs:'#dff0ff',hg:'#8a7f9a',hi:.62,cl:'#ffffff'},sunset:{top:'#3b4fb8',mid:'#f58fa0',low:'#ffd9a0',sun:'#ffcf9a',si:1.1,hs:'#ffd9e2',hg:'#6a5a8a',hi:.6,cl:'#ffe3dc'},night:{top:'#0e1240',mid:'#2b3a86',low:'#7a6ac0',sun:'#a9bcff',si:.75,hs:'#8fa2e8',hg:'#352f66',hi:.6,cl:'#8f9ad8'}}[mood];
const col=c=>new THREE.Color(c).convertSRGBToLinear();THREE.ColorManagement&&(THREE.ColorManagement.legacyMode=false);
scene.fog=new THREE.Fog(M.mid,90,230);
const dome=new THREE.Mesh(new THREE.SphereGeometry(400,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new THREE.Color(M.top)},b:{value:new THREE.Color(M.mid)},c:{value:new THREE.Color(M.low)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b,c;void main(){float y=p.y+.42;vec3 k=y<.0?mix(b,c,smoothstep(-.35,-.0,y)):mix(mix(c,b,smoothstep(0.,.22,y)),a,smoothstep(.15,.7,y));gl_FragColor=vec4(k,1.);\n#include <encodings_fragment>\n}'}));scene.add(dome);
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,'#ffffffff');q.addColorStop(.25,'#ffffff99');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const sunS=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:M.sun,fog:false,depthWrite:false,transparent:true}));sunS.position.set(-95,18,-240);sunS.scale.setScalar(mood=='night'?50:120);scene.add(sunS);
if(mood!='day'){const p=[];for(let i=0;i<320;i++){const a=hash(i)*6.3,y=hash(i,2)*200-30;p.push(Math.cos(a)*300,y,Math.sin(a)*300)}const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));scene.add(new THREE.Points(G,new THREE.PointsMaterial({color:'#fff',size:mood=='night'?2:1,sizeAttenuation:false,fog:false,transparent:true,opacity:.8})))}
scene.add(new THREE.HemisphereLight(M.hs,M.hg,M.hi));
const RING=27,sun=new THREE.DirectionalLight(M.sun,M.si);sun.position.set(-26,46,RING+26);sun.target.position.set(0,0,RING);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=sc.bottom=-22;sc.right=sc.top=22;sc.near=5;sc.far=110;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;scene.add(sun,sun.target);
const rim=new THREE.DirectionalLight(mood=='night'?'#7f6bff':'#ffe0f0',.28);rim.position.set(30,16,-30);scene.add(rim);
// ---------- the ring of islands
const ring=new THREE.Group;scene.add(ring);
const ORDER=['e','pad','nate','land'],NI=ORDER.length,STEP=Math.PI*2/NI,isles={};
ORDER.forEach((id,i)=>{const g=new THREE.Group,a=i*STEP;g.position.set(Math.sin(a)*RING,0,Math.cos(a)*RING);g.rotation.y=a;ring.add(g);isles[id]={id,i,g,bw:new Brickwork(id=='land'?floatBase():id=='pad'?legend():island(id),g),anim:[]}});
const solidM=c=>new THREE.MeshPhongMaterial({color:c,shininess:70,specular:0x3a3a44}),glowM=c=>new THREE.MeshBasicMaterial({color:c});
const box=(p,w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(GEO.box,m);b.scale.set(w,h,d);b.position.set(x,y,z);b.castShadow=true;p.add(b);return b};
const ballG=new THREE.SphereGeometry(.5,16,12);
const clouds=[];{const cm=new THREE.MeshPhongMaterial({color:M.cl,shininess:10,specular:0x111111}),L=[];for(let i=0;i<34;i++){const a=hash(i)*6.283,far=i>11,r=far?50+hash(i,1)*90:30+hash(i,1)*26,y=far?-34-hash(i,2)*16:-20-hash(i,2)*14;for(let k=0;k<4;k++)L.push([Math.cos(a)*r+(hash(i,k)-.5)*12,y+(k%2)*2,Math.sin(a)*r+(hash(k,i)-.5)*6,7+hash(i,k,1)*9,2+(k%2),5+hash(i,k,2)*5])}
  const I=new THREE.InstancedMesh(GEO.box,cm,L.length);I.frustumCulled=false;const st=[];L.forEach((c,k)=>{I.setMatrixAt(k,_m.compose(_v.set(c[0],c[1],c[2]),_q.identity(),_s.set(c[3],c[4],c[5])));for(let x=1;x<c[3]-.5;x+=2)for(let z=1;z<c[5]-.5;z+=2)st.push([c[0]-c[3]/2+x,c[1]+c[4]/2+.2,c[2]-c[5]/2+z])});const J=new THREE.InstancedMesh(GEO.stud,cm,st.length);J.frustumCulled=false;st.forEach((s,k)=>J.setMatrixAt(k,_m.compose(_v.set(...s),_q.identity(),_s.set(2,2,2))));const cg=new THREE.Group;cg.add(I,J);ring.add(cg);clouds.push(cg)}
// moving parts
const dragon=(c,w)=>{const g=new THREE.Group,A=solidM(c),B=solidM(w),K=glowM('#17132a');box(g,2.4,.9,1,A,0,0,0);box(g,1.1,.6,.8,A,1.7,.3,0);box(g,1,1,1,A,2.4,1,0);box(g,1,.5,.8,A,3.2,.8,0);box(g,.3,.5,.3,solidM('#ffe9a0'),2.1,1.7,.3);box(g,.3,.5,.3,solidM('#ffe9a0'),2.1,1.7,-.3);box(g,.2,.25,1.06,K,2.6,1.2,0);for(let i=0;i<4;i++)box(g,.8,.6-i*.1,.6-i*.12,A,-1.5-i*.75,i*.12,0);box(g,.6,.7,.9,B,-4.5,.5,0);const W=[1,-1].map(s=>{const p=new THREE.Group;p.position.set(.2,.4,s*.4);box(p,1.6,.2,1.8,B,0,0,s*.9);box(p,1,.2,1.6,B,-.2,0,s*2.4);g.add(p);return p});g.scale.setScalar(.62);return{g,W}};
const standee=id=>{const c=ppl(PEOPLE[id].who,256),t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));s.center.set(.5,.04);s.scale.setScalar(4.2);return s};
const wave=(()=>{const c=document.createElement('canvas');c.width=32;c.height=128;const g=c.getContext('2d');g.fillStyle='#58b8f8';g.fillRect(0,0,32,128);for(let i=0;i<40;i++){g.fillStyle=i%3?'#a5dfff':'#ffffff';g.fillRect(hash(i)*30|0,hash(i,2)*128|0,3,8+hash(i,3)*18|0)}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
for(const id of['e','nate']){const I=isles[id],g=I.g,K=SKINS[id];
  const hero=standee(id);hero.position.set(0,0,1.2);g.add(hero);I.heroes=[hero];
  const pa=box(g,.3,.6,1.3,glowM('#ff5b66'),-6.5,2,9.5),pb=box(g,.3,.6,1.3,glowM('#53f0a0'),.5,2,9.5),pl=new THREE.Mesh(ballG,glowM('#ffffff'));pl.scale.setScalar(.55);g.add(pl);
  const bl=new THREE.Mesh(ballG,glowM('#fff'));bl.scale.setScalar(.6);g.add(bl);const bp=box(g,1.5,.35,.6,glowM('#7fe9ff'),-9.5,.6,1.1);
  const sb=new THREE.Mesh(ballG,solidM('#fff'));sb.scale.setScalar(.9);sb.castShadow=true;g.add(sb);
  const ca=new THREE.Group;box(ca,1.3,.8,1.8,solidM('#4a4f66'),0,.8,0);box(ca,1,.4,1.4,glowM('#62e0e8'),0,1.3,0);for(const[x,z]of[[-.65,-.5],[.65,-.5],[-.65,.5],[.65,.5]])box(ca,.2,.5,.5,solidM('#ffc62e'),x,.35,z);g.add(ca);for(const x of[7.55,8.45])box(g,.14,.14,6,solidM('#c9cfe2'),x,.12,-5);for(let z=-7;z<-2;z++)box(g,1.8,.1,.3,solidM('#8a5a34'),8,.06,z-.1);
  const dr=dragon(id=='e'?'#3fbf5a':'#e0453a',id=='e'?'#e2303a':'#ffb02e');g.add(dr.g);
  const fall=new THREE.Mesh(new THREE.PlaneGeometry(2.6,15),new THREE.MeshBasicMaterial({map:wave.clone(),transparent:true,opacity:.85,side:THREE.DoubleSide}));fall.material.map.needsUpdate=true;fall.position.set(-14.3,-7.6,4.6);fall.rotation.y=-1.25;g.add(fall);
  I.anim.push(t=>{const u=Math.sin(t*2.1);pl.position.set(-3+u*3.1,2.2+Math.abs(Math.cos(t*2.1))*.5,9.5+Math.sin(t*1.3)*1.6);pa.position.z=9.5+Math.sin(t*1.3)*1.3;pb.position.z=9.5+Math.sin(t*1.3+.4)*1.3;
    const bx=-9.5+Math.asin(Math.sin(t*2.3))*1.35;bl.position.set(bx,1.2+Math.abs(Math.sin(t*2.7))*.9,1.1);bp.position.x=-9.5+Math.asin(Math.sin(t*2.3-.1))*1;
    const k=t*.8%4;sb.position.set(9+Math.sin(t*.7)*2.8,.8+Math.abs(Math.sin(t*3))*.9,9.3+Math.cos(t*.9)*1.1);sb.rotation.set(t*3,0,t*2);
    const c=t*.25%1,z=c<.5?-9+c*2*6.4:-2.6-(c-.5)*2*6.4;ca.position.set(8,.05+Math.abs(Math.sin(t*14))*.05,z);
    const a=t*.7;dr.g.position.set(-5+Math.cos(a)*6.5,10.4+Math.sin(t*1.7)*.7,-8.6+Math.sin(a)*5);dr.g.rotation.y=-a-Math.PI/2;dr.W.forEach((w,i)=>w.rotation.x=(i?-1:1)*Math.sin(t*7)*.6);
    fall.material.map.offset.y=t*.55%1;hero.position.y=Math.abs(Math.sin(t*2.4))*.12+(I.jump>0?Math.sin(I.jump*Math.PI)*3:0);if(I.jump>0)I.jump-=.03})}
// Legend Island: both heroes, castle flags, scoreboard, crown, smoke
const sbC=document.createElement('canvas');sbC.width=640;sbC.height=420;const sbT=new THREE.CanvasTexture(sbC);sbT.encoding=THREE.sRGBEncoding;{const g=isles.pad.g;const s=new THREE.Mesh(new THREE.PlaneGeometry(8.2,5.4),new THREE.MeshBasicMaterial({map:sbT}));s.position.set(7,3.4,9.3);g.add(s);box(g,8.7,5.9,.5,solidM('#4b43a0'),7,3.4,8.95);
 const cr=new THREE.Group,gm=solidM('#ffc62e');gm.emissive=new THREE.Color('#7a4a00');for(let i=0;i<10;i++){const a=i/10*6.283;const b=box(cr,.62,i%2?1:1.9,.35,gm,Math.cos(a)*1.3,i%2?.5:.95,Math.sin(a)*1.3);b.rotation.y=-a+Math.PI/2;if(!(i%2))box(cr,.34,.34,.34,glowM(i%4?'#ff5b66':'#62e0e8'),Math.cos(a)*1.3,2.1,Math.sin(a)*1.3)}g.add(cr);
 const puffs=[];for(let i=0;i<9;i++){const p=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:'#fff',transparent:true,opacity:.5,depthWrite:false}));g.add(p);puffs.push(p)}
 isles.pad.heroes=['e','nate'].map((id,i)=>{const h=standee(id);h.position.set(i?1.9:-1.9,0,1.4);g.add(h);return h});const flag=[0,1].map(i=>box(g,1.5,.9,.12,solidM(i?'#2f8f5a':'#e2303a'),0,0,0));
 isles.pad.anim.push(t=>{const I=isles.pad,open=Store.team()>=CONFIG.unlock.quest;I.heroes.forEach((h,i)=>h.position.y=Math.abs(Math.sin(t*2.4+i*1.1))*.12+(I.jump>0?Math.sin(I.jump*Math.PI)*3:0));if(I.jump>0)I.jump-=.03;flag.forEach((f,i)=>{f.visible=open;f.position.set(i?3.4:-6.7,11,-5.5);f.rotation.y=Math.sin(t*4+i)*.35});
 const e=Store.player('e').stars,n=Store.player('nate').stars,x=e==n?7:e>n?4.9:9.1;cr.position.x+=(x-cr.position.x)*.08;cr.position.y=7.4+Math.sin(t*1.8)*.25;cr.position.z=9.1;cr.rotation.y=t*.9;
  const f=Store.team()/CONFIG.unlock.rocket;puffs.forEach((p,i)=>{const u=(t*.22+i/9)%1;p.visible=f>.15;p.position.set(9.5+Math.cos(i*2.1)*(1.6+u*4),.5+u*2.4,-2.5+Math.sin(i*2.1)*(1.6+u*4));p.scale.setScalar(1.5+u*4);p.material.opacity=(1-u)*.42})})}
// Brickland: a small copy of the world they share, rebuilt when it has changed, with a balloon drifting around it
const LW={g:null,k:'',at:-1e9,busy:0,d:{}};function setMini(e,n){let g;try{g=BricklandMini(THREE,e,n)}catch{return}if(LW.g){isles.land.g.remove(LW.g);LW.g.userData.dispose()}g.scale.setScalar(1.28);LW.g=g;isles.land.g.add(g);shadow=1}
async function mini(now){if(LW.busy||!now&&performance.now()-LW.at<20000)return;LW.busy=1;LW.at=performance.now();try{const[e,n]=await Promise.all(['e','nate'].map(async id=>LW.d[id+!!Store.test]=await Store.read('shares',id,'land')||LW.d[id+!!Store.test]||null)),k=JSON.stringify([e?.L?.start,e?.C?.start,n?.L?.start,n?.C?.start]);if(k!=LW.k){LW.k=k;setMini(e,n)}}catch{}LW.busy=0}
{const I=isles.land;I.bw.ch.base&&I.g.children.forEach(m=>m.position.y=.2);I.heroes=[];const b=new THREE.Group,A=solidM('#e2303a'),B=solidM('#2f8f5a'),C=solidM('#ffc62e');[[1.4,-1.5],[2.4,-.8],[3,0],[3,.8],[2.4,1.6],[1.4,2.3]].forEach(([w,y],i)=>box(b,w,.8,w,[C,A,B,A,B,C][i],0,y,0));box(b,1,.7,1,solidM('#8a5a34'),0,-3.6,0);for(const x of[-.4,.4])for(const z of[-.4,.4])box(b,.08,1.6,.08,solidM('#e6c48a'),x,-2.5,z);I.g.add(b);
 I.anim.push(t=>{const a=t*.16+2;b.position.set(Math.cos(a)*11.5,11+Math.sin(t*.8)*.6,Math.sin(a)*9-1);b.rotation.y=t*.3})}
function drawBoard(){const g=sbC.getContext('2d'),e=Store.player('e').stars,n=Store.player('nate').stars;g.fillStyle='#17142f';g.fillRect(0,0,640,420);g.textAlign='center';g.fillStyle='#ffc62e';g.font='54px "Lilita One",sans-serif';g.fillText('STAR RACE',320,62);[['e',e,160],['nate',n,480]].forEach(([id,s,x])=>{g.fillStyle=PEOPLE[id].color;g.beginPath();g.roundRect?g.roundRect(x-145,84,290,316,22):g.rect(x-145,84,290,316);g.fill();g.drawImage(ppl(PEOPLE[id].who,170),x-85,88);g.fillStyle='#fff';g.font='88px "Lilita One",sans-serif';g.fillText(s,x,334);g.font='34px "Lilita One",sans-serif';g.fillText(PEOPLE[id].name,x,380)});sbT.needsUpdate=true}
// ---------- turning, tilting, zooming
let cur=0,target=0,pitch=.7,zoom=1,drag=null,at=0,sweep=0,W=0,H=0,dist=60,quality=Math.min(2,devicePixelRatio||1);
const mod=(a,n)=>((a%n)+n)%n,idAt=i=>ORDER[mod(Math.round(i),NI)],front=()=>isles[idAt(target)];
function size(){W=innerWidth;H=innerHeight;R.setPixelRatio(quality);R.setSize(W,H,false);cam.aspect=W/H;const t=Math.tan(cam.fov*Math.PI/360);dist=Math.max(14.6/(t*cam.aspect),W>H?56:50);cam.updateProjectionMatrix()}addEventListener('resize',size);size();
let host,town,ships;const go=d=>{target=Math.round(target)+d;closeCard();pinFor='';blip(300,520,.12)};$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
const pts=new Map;let pinch=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==1)drag={x:e.clientX,y:e.clientY,c:target,p:pitch,m:0,t:performance.now(),vx:0,lx:e.clientX};else{drag=null;const[a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])/zoom}};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==2){const[a,b]=[...pts.values()];zoom=Math.max(.8,Math.min(2.2,Math.hypot(a[0]-b[0],a[1]-b[1])/pinch));return}if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));drag.vx=e.clientX-drag.lx;drag.lx=e.clientX;if(drag.m>8){if(!$('#card').hidden)closeCard();target=drag.c-dx/Math.max(300,W*.75);pitch=Math.max(.3,Math.min(.95,drag.p+dy/600))}};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);if(!drag)return;const d=drag;drag=null;if(d.m<9){tapAt(e.clientX,e.clientY);return}const mv=target-d.c,s=Math.abs(mv)>.16||Math.abs(d.vx)>7?Math.sign(mv||-d.vx):0;target=Math.round(d.c)+s;if(s)blip(300,520,.12)};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.8,Math.min(2.2,zoom*(1-e.deltaY*.001)))},{passive:false});
addEventListener('keydown',e=>{if(!$('#play').hidden)return;if(e.key=='ArrowLeft')go(-1);if(e.key=='ArrowRight')go(1);if(e.key=='Escape'){closeCard();$('#scores').hidden=true}});
// ---------- tapping a building
const ray=new THREE.Raycaster,zones={};for(const id of ORDER)zones[id]=Object.entries(id=='pad'?{...LEGENDS,board:{b:[2.5,0,8,9,8,2]}}:PLACES[id]).map(([g,s])=>{const[x,y,z,w,h,d]=s.b,m=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({visible:false}));m.position.set(x+w/2,y+h/2,z+d/2);m.scale.set(w,h,d);m.userData.g=g;isles[id].g.add(m);return m});
function tapAt(x,y){if(host.tap(x,y))return;if(!$('#card').hidden){closeCard();return}if(town.near(x,y,front()))return;ray.setFromCamera({x:x/W*2-1,y:1-y/H*2},cam);const I=front(),h=ray.intersectObjects(I.heroes)[0],q=ray.intersectObjects(zones[I.id])[0];if(h&&(!q||h.distance<q.distance+4)){I.jump=1;blip(420,840,.15);return}if(q)q.object.userData.g=='board'?openScores():openCard(q.object.userData.g)}
// ---------- signs over the buildings
const pins=$('#pins');let pinFor='',pinEls=[];
const locked=g=>CONFIG.unlock[g]&&Store.team()<CONFIG.unlock[g];
function setPins(){const id=idAt(target),key=id+Store.team()+JSON.stringify(CONFIG.ready);if(key==pinFor)return;pinFor=key;pins.replaceChildren();pinEls=Object.entries(PLACES[id]).map(([g,s])=>[g,g=='rocket'?[s.p[0],Math.max(6,20*Math.min(1,Store.team()/CONFIG.unlock.rocket)+2),s.p[2]]:s.p]).map(([g,p])=>{const G=GAMES[g],lk=locked(g),b=el('button','pin'+(lk?' lk':G.big?' big':!CONFIG.ready[g]?' soon':''),lk?`${G.secret?'???':G.pin}  ${Store.team()}/${CONFIG.unlock[g]} ★`:G.pin);b.onclick=()=>openCard(g);pins.append(b);return{b,p:new THREE.Vector3(...p),w:b.offsetWidth,h:b.offsetHeight}})}
function placePins(){const I=front(),vis=Math.abs(cur-target)<.25&&!drag;pins.style.opacity=vis&&$('#pick').hidden&&$('#party').hidden&&!host?.talking?1:0;pins.style.visibility=host?.talking?'hidden':'';if(!vis)return;const A=pinEls.map(q=>{_v.copy(q.p).applyMatrix4(I.g.matrixWorld).project(cam);return{q,x:Math.max(q.w/2+6,Math.min(W-q.w/2-6,(_v.x+1)/2*W)),y:(1-_v.y)/2*H}}).sort((a,b)=>a.y-b.y);
 // nudge signs apart so none cover each other
 for(let n=0;n<6;n++)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j],ox=(a.q.w+b.q.w)/2+5-Math.abs(a.x-b.x),oy=44-Math.abs(a.y-b.y);if(ox>0&&oy>0){if(ox<oy*1.3){const s=(a.x<b.x?1:-1)*ox/2;a.x-=s;b.x+=s}else{const s=(a.y<=b.y?1:-1)*oy/2;a.y-=s;b.y+=s}}}
 for(const a of A){a.x=Math.max(a.q.w/2+6,Math.min(W-a.q.w/2-6,a.x));a.q.b.style.transform=`translate(${(a.x-a.q.w/2).toFixed(1)}px,${(a.y-a.q.h/2).toFixed(1)}px)`}}
// ---------- stars become bricks
const J=Store.J;const full=()=>({e:CONFIG.ownFull,nate:CONFIG.ownFull});let seen=Store.test?full():J.get('eg-seen',{e:0,nate:0}),party=J.get('eg-party',{}),ready=0;
function bricks(fly){const e=Store.player('e').stars,n=Store.player('nate').stars,t=Store.team(),U=CONFIG.unlock;let a=0;for(const[id,s]of[['e',e],['nate',n]]){const b=isles[id].bw;a+=b.set('own',s/CONFIG.ownFull,fly)}for(const g in LEGENDS)a+=isles.pad.bw.set(g,t/U[g],fly);shadow=1;return a}
function refresh(){const p=Store.me&&Store.player(Store.me);drawBoard();if(p){face($('#who canvas'),Store.me);$('#wname').textContent=PEOPLE[Store.me].name;$('#wstars').textContent='★ '+p.stars}
 const t=Store.team(),nx=['quest','wild','rocket'].find(g=>t<CONFIG.unlock[g]),B=$('#goal');if(nx){B.querySelector('b').textContent=nx=='rocket'?'The secret rocket':GAMES[nx].short+' opens next';B.querySelector('span').textContent=`${t} of ${CONFIG.unlock[nx]} ★`;B.querySelector('.bar i').style.width=t/CONFIG.unlock[nx]*100+'%'}else{B.querySelector('b').textContent='Everything is open';B.querySelector('span').textContent=t+' ★';B.querySelector('.bar i').style.width='100%'}
 $('#test').hidden=!Store.test||!$('#pick').hidden;title();setPins();if($('#play').hidden)ships?.load();EGBattle.look();if(ready&&!EGBattle.on&&$('#play').hidden&&$('#pick').hidden)grow()}
let titled='';function title(){const id=idAt(target),t=id=='land'?['Brickland','Build it together']:id=='pad'?['Legend Island','Built with both your stars']:[PEOPLE[id].island,Store.player(id).stars+' stars'+(id==Store.me?'':' so far')];if(titled==t.join())return;titled=t.join();$('#isle h1').textContent=t[0];$('#isle p').textContent=t[1]}
function grow(){const e=Store.player('e').stars,n=Store.player('nate').stars,de=e-seen.e,dn=n-seen.nate;if(de||dn){if(bricks(!still)>0&&!still){}const o=Store.rivalOf(Store.me),d=o=='e'?de:dn;if(d>0)toast(`${PEOPLE[o].name} earned `,`${d} star${d>1?'s':''}`,' since you last looked');seen={e,nate:n};if(!Store.test)J.set('eg-seen',seen)}
 if(Store.test)return;
 const g=['quest','wild','rocket'].find(g=>!party[g]&&Store.team()>=CONFIG.unlock[g]);if(g&&$('#party').hidden){party[g]=1;setTimeout(()=>{if(!$('#play').hidden||!$('#pick').hidden||EGBattle.on){delete party[g];return}/* a game was opened meanwhile: celebrate on the way back */J.set('eg-party',party);unlock(g)},still?0:1800)}}
function unlock(g){closeCard();host.close();target=near('pad');$('#nav').hidden=$('#goal').hidden=true;const P=$('#party');P.hidden=false;P.querySelector('small').textContent=g=='rocket'?'You built the whole rocket! Its name is...':'You and '+PEOPLE[Store.rivalOf(Store.me)].name+' did it together!';P.querySelector('h2').textContent=g=='rocket'?GAMES[g].name+'!':GAMES[g].name+' is open!';const b=P.querySelector('button');b.textContent=CONFIG.ready[g]?'Play it now':'Awesome';b.onclick=()=>{P.hidden=true;$('#nav').hidden=$('#goal').hidden=false;if(CONFIG.ready[g])play(g)};confetti=160;[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>blip(f,f,.22,.09),i*120))}
const near=id=>{const i=ORDER.indexOf(id);let b=Math.round(target);for(const k of[0,1,-1,2])if(mod(b+k,NI)==i)return b+k;return i};
// ---------- cards, scores, player picker
const showBest=(p,g)=>{const q=p.games[g];return q&&q.plays?(q.best?q.label||q.best.toLocaleString():'Played'):'Not yet'};
function openCard(g){const G=GAMES[g],C=$('#card'),lk=locked(g),t=Store.team(),on=CONFIG.ready[g];C.hidden=false;blip(600,900,.07);C.querySelector('h2').textContent=lk&&G.secret?'???':G.name;C.querySelector('.line').textContent=lk&&G.secret||G.line;
 const D=C.querySelector('.duo');D.replaceChildren();D.hidden=lk||G.big;for(const id of['e','nate']){const d=el('div','',PEOPLE[id].name);d.style.background=PEOPLE[id].color;d.append(el('b','',showBest(Store.player(id),g)));D.append(d)}
 const K=C.querySelector('.lock');K.replaceChildren();if(lk){const n=CONFIG.unlock[g]-t;K.append(el('p','',`${n} more star${n>1?'s':''} and it opens. Stars from both of you count.`));const b=el('div','bar'),i=el('i');i.style.width=t/CONFIG.unlock[g]*100+'%';b.append(i);K.append(b)}
 const P=C.querySelector('.play'),o=idAt(target),riv=o==Store.rivalOf(Store.me)&&Store.player(o).games[g]?.best;P.disabled=lk||!on;P.querySelector('span').textContent=lk?`Locked: ${t} of ${CONFIG.unlock[g]} ★`:!on?'Still being built':riv?'Beat '+PEOPLE[o].name:'Play';P.onclick=()=>play(g)}
const closeCard=()=>{$('#card').hidden=true};$('#card .x').onclick=closeCard;
const ago=t=>{const m=(Date.now()-t)/6e4;return m<2?'just now':m<60?Math.round(m)+' min ago':m<1440?Math.round(m/60)+' hr ago':Math.round(m/1440)+' days ago'};
function openScores(){closeCard();host.close();const S=$('#scores'),I=S.querySelector('.inner'),e=Store.player('e'),n=Store.player('nate');I.replaceChildren(el('h2','','Star race'));const V=el('div','vs');for(const[id,p,o]of[['e',e,n],['nate',n,e]]){const d=el('div');d.style.background=PEOPLE[id].color;if(p.stars>o.stars){const s=el('div','crown');s.innerHTML='<svg viewBox="0 0 70 44"><path d="M5 38L2 10l17 13L35 2l16 21 17-13-3 28z" fill="#ffc62e" stroke="#1d1a3d" stroke-width="3" stroke-linejoin="round"/><circle cx="35" cy="28" r="4" fill="#e2303a"/></svg>';d.append(s)}const c=el('canvas');c.width=c.height=220;face(c,id);d.append(c,el('strong','',p.stars+' ★'),el('div','',PEOPLE[id].name));V.append(d)}I.append(V);
 const row=(name,a,b,w)=>{const r=el('div','rowg'),x=el('span',w>0?'win':'',a),y=el('span',w<0?'win':'',b);r.append(x,el('b','',name),y);I.append(r)};
 I.append(el('h3','','Best scores'));for(const g in GAMES){if(GAMES[g].big||!CONFIG.ready[g])continue;const a=e.games[g]?.best||0,b=n.games[g]?.best||0;row(GAMES[g].name,showBest(e,g),showBest(n,g),a-b)}
 for(const g in GAMES){const a=e.stats[g]||{},b=n.stats[g]||{},ks=[...new Set([...Object.keys(a),...Object.keys(b)])];if(!ks.length)continue;I.append(el('h3','',GAMES[g].name));for(const k of ks){const x=a[k],y=b[k],f=s=>s?s.label||s.v.toLocaleString():'Not yet',low=(x||y).low;row((x||y).name,f(x),f(y),!y?1:!x?-1:(x.v-y.v)*(low?-1:1))}}
 const L=[...e.log.map(l=>({...l,p:'e'})),...n.log.map(l=>({...l,p:'nate'}))].sort((a,b)=>b.t-a.t).slice(0,10);I.append(el('h3','','Lately'));if(!L.length)I.append(el('p','','No games played yet. The first star is up for grabs.'));for(const l of L){const f=el('div','feed');f.append(el('span','',`${PEOPLE[l.p].name}: ${GAMES[l.g]?.name||(l.g=='host'?'Hide and seek':l.g)}${l.s?', '+l.s:''} (${ago(l.t)})`),el('i','','+'+l.n+' ★'));I.append(f)}
 S.hidden=false;S.scrollTop=0}
$('#board').onclick=openScores;$('#goal').onclick=()=>{closeCard();target=near('pad');blip(300,520,.12)};$('#scores .x').onclick=()=>$('#scores').hidden=true;
for(const id of['e','nate']){const b=el('button'),c=el('canvas');c.width=c.height=380;face(c,id);b.style.background=PEOPLE[id].color;b.append(c,PEOPLE[id].name);b.onclick=()=>{Store.setMe(id);target=near(id);enter()};$('.pp').append(b)}
$('#who').onclick=()=>{closeCard();host.close();$('#pick').hidden=false;for(const q of['#top','#nav','#goal'])$(q).hidden=true};
function enter(){$('#pick').hidden=true;for(const q of['#top','#nav','#goal'])$(q).hidden=false;if(!EGBattle.arrive(Store.me,refresh))blip(523,1047,.2);refresh()}
function toast(a,b,c=''){const d=el('div','',a);if(b)d.append(el('b','',b),c);$('#toast').append(d);setTimeout(()=>d.remove(),3600)}Store.note=m=>toast(m);
// ---------- sound
let ac;function blip(f,to=f,d=.1,v=.05){try{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state=='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v*2,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start();o.stop(t+d)}catch{}}
// ---------- running a game
const frame=$('#play iframe');let game=null,waitT,ran=null;
function play(g){if(locked(g)||!CONFIG.ready[g])return;closeCard();host.close();ran=null;game=g;$('#play').hidden=false;const w=$('#wait');w.hidden=false;w.querySelector('b').textContent='Opening '+GAMES[g].name+'...';w.querySelector('button').hidden=true;clearTimeout(waitT);waitT=setTimeout(()=>w.querySelector('button').hidden=false,7000);frame.src=`games/${g}/index.html`}
function leave(){clearTimeout(waitT);frame.src='about:blank';$('#play').hidden=true;if(game=='land')mini(1);game=null;last=0;pinFor='';if(ran)host.cheer(ran);ships.load(1);requestAnimationFrame(loop);refresh()}$('#wait button').onclick=leave;
addEventListener('message',async e=>{const m=e.data;if(!m||m.eg!==1||e.source!==frame.contentWindow||!game)return;const g=game,ans=r=>{try{frame.contentWindow.postMessage({eg:2,id:m.id,result:r},'*')}catch{}},me=Store.me,o=Store.rivalOf(me);
 if(m.type=='exit')leave();
 else if(m.type=='ready'){const[save,share,rs]=await Promise.all([Store.read('saves',me,g),Store.read('shares',me,g),Store.read('shares',o,g)]),p=Store.player(me),r=Store.player(o);ans({id:me,name:PEOPLE[me].name,best:p.games[g]?.best||0,save,share,stats:p.stats[g]||{},rival:{id:o,name:PEOPLE[o].name,best:r.games[g]?.best||0,share:rs,stats:r.stats[g]||{}},team:Store.team(),test:Store.test,solo:false});clearTimeout(waitT);$('#wait').hidden=true;frame.focus()}
 else if(m.type=='score'){const r=Store.score(g,Math.round(+m.score)||0,Math.max(1,Math.min(5,+m.stars||1)),m.label);if(r.beatRival||r.newBest&&r.best>0&&r.bonus.some(b=>b.why=='New best'))ran={g,...r};ans(r)}
 else if(m.type=='award'){const r=Store.award(g,m.award,Math.max(1,Math.min(5,+m.stars||1)),m.why);ans(r);if(r.earned)toast('','+'+r.earned+' ★ ',m.why||'')}
 else if(m.type=='peek')ans(await Store.read('shares',o,g));
 else if(m.type=='stat')ans(Store.stat(g,m.stat,m.s));
 else if(m.type=='save'||m.type=='share')ans(await Store.put(m.type+'s',g,m.data))});
// ---------- frame loop
let last=0,slow=0,frames=0,shadow=1,confetti=0;const conf=[];{const cols=['#e2303a','#ffc62e','#43b649','#2f8ff0','#ff8f1f'];for(let i=0;i<70;i++){const b=new THREE.Mesh(GEO.box,glowM(cols[i%5]));b.visible=false;scene.add(b);conf.push({b})}}
function loop(ms){if(!$('#play').hidden)return;requestAnimationFrame(loop);if(EGBattle.cover){last=ms;return}const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;const t=still?1:ms/1000;
 frames++;if(frames>40&&dt>.032)slow++;if(frames%120==0){if(slow>70&&quality>1){quality=Math.max(1,quality-.5);size()}slow=0}
 const d=target-cur;cur+=still?d:d*Math.min(1,dt*(drag?16:6.5));if(Math.abs(d)>.002)shadow=1;const id=idAt(target);if(id!=at){at=id;setPins();title();if(id=='land')mini()}
 ring.rotation.y=-cur*STEP;dome.rotation.y=ring.rotation.y*.2;
 for(const k in isles){const I=isles[k];I.g.position.y=still?0:Math.sin(t*.7+I.i*2)*.35;const on=Math.abs(mod(cur-I.i+NI/2,NI)-NI/2)<.75||W>H;if(on||frames%3==0)I.anim.forEach(f=>f(t));const h=I.bw.tick(dt);if(h){shadow=1;if(I==front())blip(500+Math.random()*500,300,.04,.02)}if(I.bw.flying)shadow=1}
 const swing=Math.abs(mod(cur+.5,1)-.5)*2,D=dist/zoom*(1+swing*.16),p=pitch,ly=W>H?3.4:6.2;cam.position.set(0,ly+Math.sin(p)*D,RING+Math.cos(p)*D);cam.lookAt(0,ly,RING);scene.fog.near=D+28;scene.fog.far=D+190;
 if(confetti>0){confetti--;conf.forEach((c,i)=>{if(!c.l){c.l=1;c.b.visible=true;c.b.position.set((Math.random()-.5)*20,16+Math.random()*12,RING+(Math.random()-.5)*12);c.v=-3-Math.random()*5;c.b.scale.set(.7,.25,.35)}})}
 for(const c of conf)if(c.l){c.b.position.y+=c.v*dt;c.b.rotation.x+=dt*6;c.b.rotation.z+=dt*4;if(c.b.position.y<-8){c.l=0;c.b.visible=false}}
 R.shadowMap.autoUpdate=false;if(shadow||frames%(quality<1.5?6:2)==0){R.shadowMap.needsUpdate=true;shadow=0}
 scene.updateMatrixWorld();cam.updateMatrixWorld();host.frame(dt,t);town.frame(dt);ships.frame(dt,t);placePins();R.render(scene,cam)}
// ---------- the host
const shared={$,el,Store,cam,scene,isles,still,blip,toast,closeCard,turn:id=>{target=near(id)},at:()=>idAt(target),moved:id=>idAt(target)!=id||Math.abs(cur-target)>.3,party:n=>{confetti=n},
 free:()=>!!Store.me&&ready&&!drag&&!EGBattle.on&&['#card','#scores','#pick','#party','#play'].every(q=>$(q).hidden)&&!host.talking};
town=EGTown(shared);ships=EGShips(shared);shared.test=test;host=EGHost(shared);
// ---------- test mode: everything is open and nothing is kept for E or Nate Daddy
function test(on){closeCard();host.close();if(on){seen=full();Store.testOn();bricks(false);refresh();confetti=70}else{Store.testOff();try{location.reload()}catch{}}}
$('#test').onclick=()=>host.testMenu();
// ---------- start
{const s=seen;let U=CONFIG.unlock,t=window.EG_GUEST?Store.team():s.e+s.nate;for(const id of['e','nate']){const b=isles[id].bw;b.set('own',s[id]/CONFIG.ownFull)}for(const g in LEGENDS)isles.pad.bw.set(g,t/U[g])}
$("#pick").hidden=false;if(Store.me){target=cur=near(Store.me);$('#pick').hidden=true;for(const q of['#top','#nav','#goal'])$(q).hidden=false}
Store.on=refresh;refresh();document.fonts?.load('40px "Lilita One"').then(()=>{drawBoard();pinFor='';setPins()});
requestAnimationFrame(loop);Store.start().then(()=>{mini(1);setTimeout(()=>{ready=1;refresh()},900)});
// the opening battle: the whole movie at every sign-in and every new opening, never on the way back from a game. Add #battle to the address to watch it any time
if(location.hash=='#battle')EGBattle.play('full',refresh);else if(Store.me)EGBattle.arrive(Store.me,refresh);
setMini(null,null);window.EGL={mini,host,ships,town,isles,play,Store,go,R,set:(p,z)=>{pitch=p;zoom=z},info:()=>({W,H,quality,dist,tris:R.info.render.triangles,calls:R.info.render.calls})};
}
