// People, tiles and the two scenes (trail + battle). Everything is drawn in code so both looks share one world.
const WHO={
 hero:{skin:'#ffd9bd',coat:'#2b4fa8',hair:'#4a2e22',lamp:1,curls:1,beanie:'#a9adb8',freckles:1,stripe:1,pack:'#ff9a1f'},
 heroCurls:{skin:'#ffd9bd',coat:'#2b4fa8',hair:'#4a2e22',lamp:1,curls:1,freckles:1,stripe:1,pack:'#ff9a1f'},
 nate:{skin:'#f8c9a6',coat:'#39405e',hair:'#5a3424',cap:'#262631',glasses:1,ears:1,full:'#b4562b',pack:'#3fbf6a',lamp:1,big:1},
 bram:{skin:'#f6c7a0',coat:'#3f7a4a',scarf:'#c98a2f',beard:'#eef0f5',hat:'#3f7a4a',hair:'#eef0f5',staff:1},
 tess:{skin:'#b9784e',coat:'#e3424a',scarf:'#ffe08a',hair:'#3a2030',pony:1,lamp:1},
 doug:{skin:'#f2d3b8',coat:'#6d6a86',scarf:'#43405c',hair:'#9aa04a',cone:'#8b88a6',goof:1},
 baron:{skin:'#e9d3dc',coat:'#3b2a5c',scarf:'#e3424a',hair:'#221a38',cone:'#3b2a5c',tall:1,stache:1}};
function person(k,o,dir='down',f=0){const g=k.g;g.save();if(dir=='right'){g.translate(100,0);g.scale(-1,1)}
  const side=dir=='left'||dir=='right',up=dir=='up',a=f==1?-5:0,b=f==2?-5:0;g.translate(0,-2);
  if(o.staff&&!up)k.l('M88 40v56',4,'#8a5c38');
  k.p(`M34 ${84+a}h13v12h-15z`,'#5b3a2a',2);k.p(`M53 ${84+b}h13v12h-13z`,'#5b3a2a',2);
  if(o.pony)k.p(up?'M44 40q-4 30 6 34q10 -4 6 -34z':'M72 34q22 4 16 30q-10 -2 -18 -18z',o.hair,3);
  k.p(o.tall?'M28 62h44l6 28h-56z':'M31 62h38l5 26q-24 6 -48 0z',o.coat,4);
  if(!side){k.e(26,74+b*.5,6,9,o.coat);k.e(74,74+a*.5,6,9,o.coat)}else k.e(52+(f==1?6:f==2?-6:0),75,6.5,9,o.coat);
  if(o.stripe){const st=(x,y)=>{k.s(`M${x-5} ${y-2}h10`,4.4,'#e3424a');k.s(`M${x-5} ${y+1.5}h10`,2.6,'#fff')};if(!side){st(26,72+b*.5);st(74,72+a*.5)}else st(52+(f==1?6:f==2?-6:0),73)}
  if(o.pack){if(up){k.p('M35 60h30q5 14 2 28h-34q-3 -14 2 -28z',o.pack,4);k.p('M39 74h22v10h-22z','#ffb84d',1)}else if(side)k.p('M66 62q14 0 13 24h-12z',o.pack,3);else k.s('M37 62q3 10 0 20M63 62q-3 10 0 20',4.5,o.pack)}
  if(o.lamp&&!up){k.p('M12 76h12v14h-12z','#ffe45c',1);k.s('M12 76q6 -10 12 0',2.4)}
  const C=(L,r,n=1)=>{for(const[x,y]of L)k.o(x,y,r+2.4,r+2.4,INK);for(const[x,y]of L)k.o(x,y,r,r,o.hair);if(n)for(const[x,y]of L)k.s(`M${x-r*.5} ${y+r*.1}q${r*.3} ${-r*.9} ${r} ${-r*.3}`,1.7,shade(o.hair,.3))};
  if(o.curls)C(side?[[70,57],[74,50],[64,61]]:up?[[33,57],[42,61],[50,62],[58,61],[67,57]]:[[33.5,58],[66.5,58]],4,0);
  k.e(50,40,o.curls?25:27,o.curls?23:25,o.hood||o.hair);if(o.curls&&up)for(const[x,y]of[[36,44],[47,41],[58,44],[42,52],[54,53],[66,50]])k.s(`M${x-3} ${y}q2 -6 7 -2`,1.8,shade(o.hair,.3));if(o.curls&&!up&&!side){k.e(26.5,46,4.5,5,o.skin,0,1);k.e(73.5,46,4.5,5,o.skin,0,1)}
  if(!up){k.e(side?43:50,44,side?20:22,19,o.skin,0,3);
    if(side)k.eye(33,45,4.6);else{k.eye(41,45,4.6);k.eye(59,45,4.6)}
    if(o.curls&&side)k.e(60,46,4.5,5.5,o.skin,0,1);
    if(o.ears){if(side)k.e(61,46,4.5,5.5,o.skin,0,1);else{k.e(25,46,4.5,5,o.skin,0,1);k.e(75,46,4.5,5,o.skin,0,1)}}
    const m=side?33:50;
    if(o.full){k.p(side?'M57 44q3 14 -4 22q-12 10 -25 3q-7 -5 -5 -15q10 -6 18 -1q10 2 16 -9z':'M28.500 50q-2 13 6 19q15 9 31 0q8 -6 6 -19q-4 7 -12 6q-9 -4 -19 0q-8 1 -12 -6z',o.full,5);k.p(`M${m-7} 58q7 3 14 0q-1 6 -7 6q-6 0 -7 -6z`,'#fff',0);for(const x of side?[36,46]:[37,50,63])k.s(`M${x} 65q1 3 0 5`,1.6,shade(o.full,-.25))}
    if(o.glasses){const R=(x)=>{k.o(x,45,8,7.4,'#dff3ff55');k.g.strokeStyle=INK;k.g.lineWidth=2.8;k.g.beginPath();k.g.ellipse(x,45,8.4,7.8,0,0,7);k.g.stroke()};if(side){R(33);k.s('M41 44h18',2.6)}else{R(40.500);R(59.500);k.s('M48.500 44q1.500 -1.500 3 0M32 43l-5 -1M68 43l5 -1',2.4)}}
    if(o.beard)k.p(`M${m-18} 50q18 8 36 0q4 20 -18 34q-20 -12 -18 -34z`,o.beard,4);
    if(o.full);else if(o.stache)k.p(`M${m} 54q-12 -6 -18 4q10 4 18 0q10 4 18 0q-6 -10 -18 -4z`,o.hair,0);
    else if(o.goof){k.s(`M${m-6} 55q6 4 12 0`,2.2);k.p(`M${m-3} 57h6v5h-6z`,'#fff',0)}else if(!o.beard)k.s(`M${m-6} 54q6 6 12 0`,2.2);if(o.freckles){for(const[x,y]of side?[[36,52],[40,54],[41,50.5]]:[[33,53],[37,55.5],[38,51.5],[62,51.5],[63,55.5],[67,53]])k.o(x,y,1.15,1.15,'#c98a62')}
    if(o.curls){if(!o.beanie)0;else C(side?[[29,33],[37,34],[45,33]]:[[33,33],[41,35],[49,33],[58,34]],4.6)}else if(!o.hat&&!o.cone&&!o.cap)k.p(side?'M24 36q4 -16 24 -14q12 2 14 12q-20 -4 -38 2z':'M28 36q4 -16 22 -16q20 0 22 16q-10 -8 -18 -4q-12 -4 -26 4z',o.hair,2);else if(o.goof)k.p('M32 32q18 -8 36 0l-6 6l-6 -4l-6 5l-6 -5l-6 4z',o.hair,0)}
  if(o.curls&&!o.beanie)C(side?[[30,28],[38,31],[47,30],[56,33],[66,38],[72,36],[71,26],[63,18],[53,15],[42,16],[33,21],[46,22],[57,24]]:[[29,33],[37,30],[46,32],[55,30],[64,31],[71,34],[72,25],[65,18],[56,14],[46,13],[36,17],[29,24],[42,22],[54,22]],6.5);
  if(o.beanie){k.p('M25 30q0 -26 25 -26q25 0 25 26z',o.beanie,6);k.s('M38 9q-4 9 -4 16M50 6v19M62 9q4 9 4 16',2,shade(o.beanie,-.22));k.p('M23 25q27 -7 54 0q3 5 0 10q-27 -7 -54 0q-3 -5 0 -10z',shade(o.beanie,.14),2);k.s('M31 25v6M39 23.500v6M50 23v6M61 23.500v6M69 25v6',1.8,shade(o.beanie,-.18))}
  if(o.cap){k.p('M25 33q-1 -27 25 -28q26 1 25 28q-25 -6 -50 0z',o.cap,6);k.s('M50 6v22M37 10q-5 8 -5 18M63 10q5 8 5 18',1.6,shade(o.cap,.22));k.e(50,5,3,2,o.cap,0,0);if(side)k.p('M44 27q-20 -3 -34 7q-1 4 4 4q14 -6 32 -4z',shade(o.cap,.1),2);else if(!up)k.p('M25 30q25 -10 50 0q5 5 1 8q-26 -8 -52 0q-4 -3 1 -8z',shade(o.cap,.1),2);else k.p('M40 28q10 -6 20 0l-1 5q-9 -3 -18 0z',o.skin,0)}
  if(o.band){k.p(side?'M24 31q20 -7 50 1v6q-28 -8 -50 -1z':'M24 31q26 -9 52 0v6q-26 -8 -52 0z',o.band,1)}
  if(o.goggles&&!up){k.s('M24 30q26 -8 52 0',5,'#5a3a2a');for(const x of side?[32,46]:[40,60])k.e(x,28,8,7,'#8fe0ff',0,2)}
  if(o.helm){k.p('M23 40q-2 -36 27 -37q29 1 27 37l-8 6v-10q-19 -5 -38 0v10z',o.helm,5);if(!up)k.p(side?'M22 34h34v7h-34z':'M28 34h44v7h-44z','#2a2450',0);k.p('M46 4q-2 -14 14 -12q-4 6 2 12z','#e3424a',2)}
  if(o.hat){k.p('M10 34q40 -14 80 0q2 7 -8 6q-32 -8 -64 0q-10 1 -8 -6z',o.hat,2);k.p('M28 30q2 -26 24 -26q20 2 20 26q-22 -7 -44 0z',o.hat,4)}
  if(o.cone){k.p('M24 30q26 10 52 0l-22 -36q-4 -4 -8 0z',o.cone,5);k.l('M50 -3v-4',3,'#ffcf3f')}
  if(o.scarf)k.p(side?'M28 62q20 8 42 -1l1 8q-22 8 -43 2z':'M29 61q21 9 42 0l1 8q-22 9 -44 0z',o.scarf,2);if(o==WHO.tess)k.p(up||side?'M64 66l10 14l-10 2l-6 -14z':'M58 66l8 15l-10 1l-4 -14z',o.scarf,2);
  g.restore()}
for(const id in CastKit.CAST)WHO[id]={coat:CastKit.CAST[id].top,cast:1};
const ppl=(w,px,dir='down',f=0,pose='')=>CastKit.CAST[w]?CastKit.sprite(w,px,dir,f,pose):sprite('P'+w+dir+f,k=>{k.g.translate(6,9);k.g.scale(.88,.9);person(k,WHO[w],dir,f)},px);
const PROP={
 tree(k){k.p('M42 70h16v26h-18z','#8a5a38',4);k.p('M50 4q18 2 20 18q20 4 18 24q12 14 -4 26q-12 8 -24 2q-10 8 -20 0q-14 6 -24 -4q-14 -12 -2 -26q-2 -18 16 -22q4 -16 20 -18z','#2f9a5c',12);k.f('M34 26q8 -12 18 -12q-4 8 -18 12zM22 50q4 -10 14 -10q-4 8 -14 10zM56 40q8 -8 16 -4q-6 6 -16 4z','#7fe0a0')},
 pine(k){k.p('M43 78h14v18h-14z','#8a5a38',3);k.p('M50 2l22 30h-8l18 24h-8l16 24q-40 10 -80 0l16 -24h-8l18 -24h-8z','#1f8068',10);k.f('M48 14l-10 14h8zM40 42l-12 14h10z','#5cc9a4')},
 tuft(k){k.p('M4 92q2 -34 -2 -48q14 8 18 26q2 -30 14 -42q4 20 6 38q6 -30 20 -42q0 24 2 42q8 -20 20 -28q-2 22 0 30q6 -12 16 -18q-6 20 -6 42q-44 8 -88 0z','#37a85a',8);k.s('M20 84q0 -14 -4 -22M44 82q0 -20 -6 -32M70 84q2 -18 6 -26',3,'#8be88a')},
 lantern(k){k.p('M44 48h12v46h-12z','#7a5536',3);k.p('M34 92h32v6h-32z','#8f8aa0',1);k.p('M28 14h44l-4 36h-36z','#6b7a94',3);k.p('M22 16q28 -24 56 0z','#4b3a66',3);k.f('M36 20h28l-3 26h-22z','#34405c')},
 lit(k){k.p('M44 48h12v46h-12z','#7a5536',3);k.p('M34 92h32v6h-32z','#8f8aa0',1);k.p('M28 14h44l-4 36h-36z','#ff9a1f',3);k.p('M22 16q28 -24 56 0z','#4b3a66',3);k.f('M36 20h28l-3 26h-22z','#fff0a0');k.flame(50,45,13)},
 sign(k){k.p('M44 60h12v34h-12z','#8a5a38',2);k.p('M12 26h66l14 18l-14 18h-66z','#e0a25a',5);k.s('M24 38h40M24 50h30',5,'#8a5a38')},
 ball(k){k.e(50,50,42,42,'#fff3b0',0,12);k.f('M50 32l18 13l-7 21h-22l-7 -21z','#ff9a1f');k.s('M50 32v-20M68 45l20 -7M61 66l12 17M39 66l-12 17M32 45l-20 -7',5,'#ff9a1f');k.s('M26 32q6 -10 16 -13',5,'#fff')},
 house(k){k.p('M18 50h64v44h-64z','#fbe6c0',6);k.p('M4 54Q10 10 50 6Q90 10 96 54Q50 40 4 54z','#e3584a',9);k.o(32,28,7,5,'#ffe9d0');k.o(62,20,6,4,'#ffe9d0');k.o(76,38,6,5,'#ffe9d0');k.p('M42 94v-22q8 -12 16 0v22z','#8a5a38',3);k.e(29,70,7,7,'#8fe0ff',0,2);k.e(71,70,7,7,'#8fe0ff',0,2);k.s('M29 63v14M22 70h14M71 63v14M64 70h14',1.6);k.p('M68 14v-14h10v20z','#b58a62',2)},
 gate(k){k.p('M2 30h12v64h-12zM86 30h12v64h-12z','#8a5a38',3);k.p('M14 44h72v12h-72zM14 68h72v12h-72z','#b57a48',3);k.p('M22 36h12v54h-12zM44 36h12v54h-12zM66 36h12v54h-12z','#c98a54',3);k.e(50,62,10,10,'#ffcf3f',0,3);k.f('M47 60h6l2 9h-10z',INK)}};
const prop=(id,px)=>sprite('O'+id,PROP[id],px);
// turn any wildling into a brick-built statue
function bricks(id,n=22,u=14){const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(mon(id,n*4),0,0,n,n);const d=g.getImageData(0,0,n,n).data;const o=document.createElement('canvas');o.width=o.height=n*u;const q=o.getContext('2d');
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;if(d[i+3]<110)continue;const h='#'+[0,1,2].map(j=>Math.min(255,Math.round(d[i+j]/22)*22).toString(16).padStart(2,'0')).join(''),X=x*u,Y=y*u;q.fillStyle=shade(h,-.25);q.fillRect(X,Y,u,u);q.fillStyle=h;q.fillRect(X,Y,u-1,u-1.500);q.fillStyle=shade(h,-.2);q.beginPath();q.arc(X+u/2,Y+u/2+1,u*.3,0,7);q.fill();q.fillStyle=shade(h,.22);q.beginPath();q.arc(X+u/2,Y+u/2-.5,u*.29,0,7);q.fill()}return o}
// ---- more people
Object.assign(WHO,{
 clover:{skin:'#c98a5e',coat:'#4fa84a',scarf:'#ffe08a',hair:'#5a2f1f',hat:'#e8c46a',pony:1},
 ash:{skin:'#f2c09a',coat:'#5a3038',scarf:'#ff8a24',hair:'#e3572c',pony:1,band:'#ffcf3f'},
 finn:{skin:'#e0a878',coat:'#26408a',scarf:'#fff',beard:'#d9dde8',hat:'#26408a',hair:'#d9dde8'},
 coral:{skin:'#8a5a3c',coat:'#ff7a6a',scarf:'#fff',hair:'#2a1a20',pony:1,band:'#3aa4ee'},
 gale:{skin:'#ffd2a6',coat:'#4a5fa8',scarf:'#ffd02e',hair:'#f2e08a',goggles:1},
 lunk:{skin:'#f2c8a0',coat:'#8b93ac',scarf:'#e3424a',hair:'#6a5040',helm:'#b9c0d4',tall:1},
 hoot:{skin:'#a8734a',coat:'#5a3fae',scarf:'#ffe08a',beard:'#eef0f5',hair:'#eef0f5',cone:'#5a3fae',glasses:1,tall:1},
 murk:{skin:'#d8c6e8',coat:'#4a1f5a',scarf:'#b02fd0',hair:'#1f1430',hood:'#4a1f5a',tall:1},
 grunt:{skin:'#e8c8b0',coat:'#55526e',scarf:'#35324a',hair:'#4a4030',cone:'#6f6c8a'},
 kid:{skin:'#f2b98a',coat:'#ff9a3f',hair:'#8a4a20',curls:1},
 girl:{skin:'#ffd9bd',coat:'#e86aa8',scarf:'#fff',hair:'#c9742a',pony:1},
 farmer:{skin:'#e8b088',coat:'#4f7ab8',scarf:'#e3424a',hair:'#8a6a3a',hat:'#d9b45a',beard:'#8a6a3a'},
 lady:{skin:'#9a6844',coat:'#3fa89a',scarf:'#ffcf3f',hair:'#2a1a20'},
 granny:{skin:'#f2cdb0',coat:'#a86ab8',scarf:'#fff',hair:'#dfe3ee',glasses:1,pony:1},
 hiker:{skin:'#d99a6a',coat:'#a8442a',scarf:'#3f6fd0',hair:'#4a2e22',cap:'#3f8f4a',full:'#4a2e22',pack:'#8a5c38'},
 sailor:{skin:'#c98a5e',coat:'#fff',scarf:'#3f6fd0',hair:'#3a2a20',cap:'#fff'},
 student:{skin:'#ffdcc0',coat:'#3a2a80',scarf:'#ffcf3f',hair:'#5a3424',cone:'#3a2a80',glasses:1},
 skier:{skin:'#e0a878',coat:'#3f8fd0',scarf:'#ff7a5c',hair:'#2a1a20',beanie:'#e3424a',curls:1}});
