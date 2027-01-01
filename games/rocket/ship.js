'use strict';
// Ship building: parts, snapping, and how a build turns into flying.
// A part is [id,x,y,z,rot,colour]: x,y,z is its lowest corner cell. Cells are 1 wide, .8 tall, 1 long. The nose is toward -z.
const DYE=['wht','red','blue','yel','grn','org','pur','blk'];
const GX=6,GYM=5,GZ=7;
const jet=(b,w,l,c)=>{b.push(0,0,0,PI/2);const r=w*.44;b.cyl(0,0,0,r,r,l*.8,c,{n:12}).cyl(0,l*.42,0,r*.86,r*1.02,l*.22,'dg',{n:12}).cyl(0,l*.55,0,r*.7,r*.7,.06,'#ffb52e',{g:1,ni:1,n:12}).cyl(0,-l*.44,0,r*.62,r,l*.14,'mg',{n:12}).pop()};
const gun=(b,r,l,c,t='cyan')=>{b.push(0,0,-l*.16,PI/2).cyl(0,0,0,r,r,l*.7,'dg',{n:8}).cyl(0,-l*.36,0,r*1.35,r*1.35,l*.12,t,{n:8,g:.7}).pop()};
const PARTS={
 cock:{n:'Cockpit',s:[3,2,4],m:5,fn(b,c,s,w){b.box(0,-.4,.3,3,.8,3.4,'wht').box(0,-.1,1.7,3,.3,.6,'red',{s:0}).wedge(0,-.4,-1.7,3,.8,.6,'lg');b.box(-1.25,.3,.5,.5,.7,2.4,c,{s:0}).box(1.25,.3,.5,.5,.7,2.4,c,{s:0}).box(0,.35,1.65,2.9,.9,.6,c);pilot(b,w||'e',-.02,.62,.55,1.05);b.wedge(0,.36,-.85,2,.75,1,'#8fe3ff',.1).box(0,.06,-1.45,1.6,.2,.5,c,{s:0})}},
 b1:{n:'Brick',cat:'Bricks',s:[1,1,1],m:1,hp:3,fn:(b,c)=>b.box(0,0,0,1,.8,1,c)},
 b2:{n:'Long brick',cat:'Bricks',s:[1,1,2],m:2,hp:6,fn:(b,c)=>b.box(0,0,0,1,.8,2,c)},
 b4:{n:'Big brick',cat:'Bricks',s:[2,1,2],m:4,hp:12,fn:(b,c)=>b.box(0,0,0,2,.8,2,c)},
 b3:{n:'Wide brick',cat:'Bricks',s:[3,1,1],m:3,hp:9,fn:(b,c)=>b.box(0,0,0,3,.8,1,c)},
 slope:{n:'Slope',cat:'Bricks',s:[1,1,2],m:1.4,hp:4,fn:(b,c)=>b.wedge(0,0,0,1,.8,2,c)},
 nose:{n:'Nose cone',cat:'Bricks',s:[1,1,2],m:1,hp:3,fn:(b,c)=>b.push(0,0,0,-PI/2).cyl(0,-.3,0,.48,.34,1.3,c,{n:12}).cyl(0,.65,0,.34,.05,.7,'gold',{n:12}).pop()},
 wing:{n:'Wing',cat:'Wings',s:[3,1,2],m:1.6,w:3,hp:3,fn:(b,c,s)=>{b.box(-s*1,0,.1,1,.5,1.8,c).box(0,-.03,.3,1,.4,1.5,c).box(s*1,-.06,.5,1,.34,1.1,'wht').box(s*1.4,.02,.35,.24,.5,1.7,c,{s:0})}},
 wingL:{n:'Great wing',cat:'Wings',s:[4,1,3],m:3,w:6,hp:6,fn:(b,c,s)=>{b.box(-s*1.5,0,0,1,.56,3,c).box(-s*.5,-.02,.3,1,.46,2.4,'wht').box(s*.5,-.05,.6,1,.4,1.9,c).box(s*1.5,-.08,.9,1,.34,1.3,'wht').box(s*1.9,.1,.6,.26,.8,2,c,{s:0})}},
 fin:{n:'Tail fin',cat:'Wings',s:[1,2,2],m:1,w:1.5,hp:2,fn:(b,c)=>b.box(0,-.45,.1,.6,.7,1.8,c,{s:0}).push(0,.25,.35,-.28).box(0,0,0,.34,1,1.1,c,{s:0}).box(0,.45,.05,.36,.3,1.1,'wht',{s:0}).pop()},
 eng:{n:'Putter',cat:'Engines',s:[1,1,2],m:1.5,t:5,hp:2,fl:.75,fn:(b,c)=>jet(b,1,2,c)},
 engL:{n:'Roarer',cat:'Engines',s:[2,2,3],m:5,t:15,hp:6,fl:1.6,fn:(b,c)=>{jet(b,1.9,3,c);b.box(0,.5,-.5,1,.5,1.4,'lg')}},
 pop:{n:'Popper',cat:'Blasters',s:[1,1,2],m:1,g:1,hp:1,fn:(b,c)=>{b.box(0,0,.4,1,.8,1.2,c);gun(b,.2,2.2,c)}},
 twin:{n:'Twin zap',cat:'Blasters',s:[1,1,3],m:2.2,g:2,hp:2,fn:(b,c)=>{b.box(0,0,.6,1,.8,1.8,c);b.push(-.25,.02,0);gun(b,.16,3,c,'yel');b.pop().push(.25,.02,0);gun(b,.16,3,c,'yel');b.pop()}},
 star:{n:'Star gun',cat:'Blasters',s:[2,1,3],m:4,g:4,hp:3,fn:(b,c)=>{b.box(0,0,.6,2,.8,1.8,c);gun(b,.36,3.1,c,'pink')}},
 bub:{n:'Shield',cat:'Gadgets',s:[1,1,1],m:1.5,sh:25,hp:2,fn:(b,c)=>{b.box(0,-.2,0,1,.4,1,c,{s:0}).ball(0,.12,0,.4,.4,.4,'#7df4ff',{g:.6})}},
 armor:{n:'Armor',cat:'Bricks',s:[2,1,2],m:6,hp:26,fn:(b,c)=>{b.box(0,0,0,2,.8,2,'mg',{s:0}).box(0,.36,0,1.5,.16,1.5,c,{s:0});for(const[x,z]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])b.cyl(x,.44,z,.13,.13,.12,'gold',{n:6,ni:1})}},
 round:{n:'Round',cat:'Bricks',s:[1,1,1],m:.8,hp:3,fn:(b,c)=>{b.cyl(0,0,0,.48,.48,.8,c,{n:12}).stud(0,.4,0,c)}},
 delta:{n:'Delta',cat:'Wings',s:[3,1,3],m:2,w:5.5,hp:4,fn:(b,c,s)=>{for(let i=0;i<3;i++)b.box(s*(i-1),-.03*i,i*.42,1,.5-.07*i,2.9-i*.85,i%2?'wht':c);b.box(s*1.38,.3,.9,.2,.9,1.1,c,{s:0})}},
 canard:{n:'Winglet',cat:'Wings',s:[2,1,1],m:.7,w:1.6,hp:1,fn:(b,c,s)=>{b.box(-s*.5,0,0,1,.4,1,c).box(s*.5,-.03,.1,1,.32,.7,'wht')}},
 comet:{n:'Comet',cat:'Engines',s:[3,2,3],m:7,t:27,hp:8,fl:2.3,fn:(b,c)=>{jet(b,2.1,3,c);for(const s of[-1,1]){b.push(s*1.1,-.3,.3);jet(b,.85,2.2,'gold');b.pop()}b.box(0,.62,-.7,1,.4,1.2,'lg')}},
 scat:{n:'Scatter',cat:'Blasters',s:[2,1,2],m:3,g:3,hp:2,fn:(b,c)=>{b.box(0,0,.45,2,.8,1.1,c);for(const s of[-1,0,1]){b.push(s*.6,.02,-.2,0,-s*.3);gun(b,.17,1.6,c,'lime');b.pop()}}},
 seek:{n:'Seeker',cat:'Blasters',s:[1,1,2],m:2.4,g:3,hp:2,fn:(b,c)=>{b.box(0,0,.1,1,.8,1.7,c,{s:0});for(const[x,y]of[[-.22,.18],[.22,.18],[-.22,-.18],[.22,-.18]])b.push(x,y,-.75,-PI/2).cyl(0,.1,0,.17,.03,.5,'org',{n:8}).pop()}},
 fixb:{n:'Fix-It bot',cat:'Gadgets',s:[1,1,1],m:1.5,fix:2.2,hp:2,fn:b=>{b.box(0,-.15,0,.9,.5,.9,'yel',{s:0}).box(0,.22,0,.5,.3,.5,'dg',{s:0});for(const s of[-1,1])b.ball(s*.13,.25,-.27,.08,.09,.05,'cyan',{ni:1,g:1});b.box(0,-.12,-.47,.5,.16,.06,'grn',{s:0,ni:1}).box(0,-.12,-.47,.16,.42,.07,'grn',{s:0,ni:1})}},
 mag:{n:'Magnet',cat:'Gadgets',s:[1,1,1],m:1.5,mag:1,hp:2,fn:b=>{b.box(0,-.28,0,.9,.24,.9,'red',{s:0});for(const s of[-1,1])b.box(s*.3,0,0,.3,.5,.6,'red',{s:0}).box(s*.3,.3,0,.3,.2,.6,'wht',{s:0})}},
 duck:{n:'Duck',cat:'Fun',s:[1,1,1],m:.5,hp:1,fn:b=>{b.ball(0,-.1,.08,.46,.32,.5,'yel').ball(0,.3,-.18,.3,.28,.28,'yel').box(0,.24,-.5,.24,.1,.24,'org',{s:0});for(const s of[-1,1])b.ball(s*.14,.36,-.42,.06,.08,.04,INK,{ni:1})}},
 horn:{n:'Unicorn',cat:'Fun',s:[1,1,1],m:.5,hp:1,fn:b=>{b.box(0,-.3,0,1,.2,1,'pink',{s:0}).push(0,0,-.1,-.5);for(let i=0;i<4;i++)b.cyl(0,i*.28,0,.3-i*.07,.25-i*.07,.28,i%2?'pink':'wht',{n:8});b.pop()}},
 eyes:{n:'Big eyes',cat:'Fun',s:[2,1,1],m:.5,hp:1,fn:b=>{b.box(0,-.3,.1,2,.2,.8,'wht',{s:0});for(const s of[-1,1])b.ball(s*.48,.05,0,.44,.44,.34,'#fff').ball(s*.42,.02,-.3,.2,.24,.1,INK,{ni:1})}},
 teeth:{n:'Shark jaw',cat:'Fun',s:[3,1,1],m:1,hp:3,fn:(b,c)=>{b.box(0,.1,.1,3,.6,.8,c,{s:0}).box(0,-.1,-.32,2.6,.42,.14,'#3a1430',{s:0});for(let i=0;i<6;i++)b.push(-1.05+i*.42,-.05,-.42,i%2?0:PI).cyl(0,0,0,.16,0,.3,'#fff',{n:4}).pop()}},
 crown:{n:'Crown',cat:'Fun',s:[1,1,1],m:.5,hp:1,fn:b=>{b.cyl(0,-.2,0,.42,.46,.36,'gold',{n:10});for(let i=0;i<5;i++){const a=i/5*TAU;b.cyl(Math.cos(a)*.36,.14,Math.sin(a)*.36,.13,.02,.4,'gold',{n:5})}b.ball(0,-.16,-.45,.1,.1,.06,'red',{g:.6,ni:1})}},
 flag:{n:'Flag',cat:'Fun',s:[1,2,1],m:.4,hp:1,fn:(b,c)=>b.box(0,-.7,0,.6,.2,.6,'dg',{s:0}).cyl(0,0,0,.05,.05,1.5,'wht',{n:6}).box(0,.45,.42,.07,.5,.8,c,{s:0})},
 disco:{n:'Disco ball',cat:'Fun',s:[1,1,1],m:.6,hp:1,fn:b=>{b.cyl(0,-.33,0,.2,.1,.15,'dg',{n:8}).ball(0,.05,0,.38,.38,.38,'#d9e6ff',{n:8,w:6});for(let i=0;i<7;i++){const a=i*2.4;b.box(Math.cos(a)*.34,.05+Math.sin(i*2)*.16,Math.sin(a)*.34,.12,.12,.12,['pink','cyan','yel','lime'][i%4],{s:0,g:1,ni:1})}}},
 ears:{n:'Cat ears',cat:'Fun',s:[2,1,1],m:.4,hp:1,fn:(b,c)=>{b.box(0,-.3,0,2,.2,.5,c,{s:0});for(const s of[-1,1])b.cyl(s*.6,.1,0,.36,.02,.7,c,{n:4}).cyl(s*.6,.05,-.12,.2,.01,.5,'pink',{n:4,ni:1})}}};
const dims=(id,r)=>{const s=PARTS[id].s;return r%2?[s[2],s[1],s[0]]:s};
function cells(p){const[w,h,d]=dims(p[0],p[4]),o=[];for(let i=0;i<w;i++)for(let j=0;j<h;j++)for(let k=0;k<d;k++)o.push([p[1]+i,p[2]+j,p[3]+k]);return o}
const key=c=>c[0]+','+c[1]+','+c[2];
const occ=ship=>{const M=new Map;ship.forEach(p=>cells(p).forEach(c=>M.set(key(c),p)));return M};
const inGrid=c=>Math.abs(c[0])<=GX&&c[1]>=0&&c[1]<GYM&&Math.abs(c[2])<=GZ;
const fits=(M,p)=>cells(p).every(c=>inGrid(c)&&!M.has(key(c)));
const DIR6=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const touches=(M,p)=>cells(p).some(c=>DIR6.some(d=>M.has(key([c[0]+d[0],c[1]+d[1],c[2]+d[2]]))));
const flip=p=>{const w=dims(p[0],p[4])[0];return[p[0],-p[1]-w+1,p[2],p[3],(4-p[4])%4,p[5]]};
// pieces no longer joined to the cockpit fall off
function joined(ship){const M=occ(ship),S=new Set([ship[0]]),Q=[ship[0]];while(Q.length)for(const c of cells(Q.pop()))for(const d of DIR6){const q=M.get(key([c[0]+d[0],c[1]+d[1],c[2]+d[2]]));if(q&&!S.has(q)){S.add(q);Q.push(q)}}return ship.filter(p=>S.has(p))}
const centre=p=>{const[w,h,d]=dims(p[0],p[4]);return[p[1]+w/2-.5,(p[2]+h/2-.5)*CY,p[3]+d/2-.5]};
function partInto(b,p,who){const[x,y,z]=centre(p);b.push(x,y,z,0,p[4]*PI/2,0);const s=x<-.1?-1:1;PARTS[p[0]].fn(b,DYE[p[5]]||p[5]||'wht',p[4]==2?-s:s,who);b.pop()}
function shipGeo(ship,who){const b=new Build;ship.forEach((p,i)=>{b.part=i;const n=b.prims.length;partInto(b,p,who);for(let k=n;k<b.prims.length;k++)b.prims[k].part=p});return b.geo()}
function stats(ship){let m=0,t=0,w=0,g=0,hp=40,sh=0,mx=0,fix=0,mag=0;const guns=[],jets=[];for(const p of ship){const P=PARTS[p[0]],c=centre(p);m+=P.m;t+=P.t||0;w+=P.w||0;hp+=P.hp||0;sh+=P.sh||0;fix+=P.fix||0;mag+=P.mag||0;mx+=c[0]*P.m;if(P.g){g+=P.g;guns.push({x:c[0],y:c[1],z:c[2]-P.s[2]/2,k:p[0]})}if(P.t)jets.push({x:c[0],y:c[1],z:c[2]+P.s[2]/2,s:P.fl})}
 const q=(v,a,b)=>clamp((v-a)/(b-a),.05,1);return{m,guns,jets,hull:Math.round(hp),shield:sh,fix,mag,fire:g,lean:mx/m,speed:q(t/m,.1,.9),turn:q(w/m,.05,.6),power:q(g,0,14),tough:q(hp+sh,45,230)}}
// three ready-made builds that show the range. They share the lobby rocket's white, red, light blue and gold.
const M2=(...a)=>{const o=[];for(const p of a){o.push(p);if(p.m){o.pop();o.push(p.p,flip(p.p))}}return o},$m=(...p)=>({m:1,p});
const BUILDS={
 dart:{n:'The Dart',d:'Light, quick and a bit fragile.',s:M2(['cock',-1,1,-2,0,0],['b3',-1,1,-3,0,1],$m('slope',-1,1,-5,0,0),['nose',0,1,-5,0,1],$m('wing',-4,1,0,0,1),$m('eng',-1,1,2,0,0),['eng',0,1,2,0,1],$m('fin',-1,2,2,0,1),$m('pop',-2,1,-2,0,0),['fin',0,2,2,0,0])},
 rocket:{n:'The Legend',d:'Does everything well. Built like the rocket on your island.',s:M2(['cock',-1,1,-2,0,0],['b3',-1,1,-3,0,1],['b3',-1,1,-4,0,0],$m('slope',-1,1,-6,0,0),['nose',0,1,-6,0,1],$m('b2',-2,1,-1,0,0),$m('b2',-2,1,1,0,1),$m('wingL',-6,1,0,0,1),$m('twin',-3,2,0,0,0),$m('engL',-2,1,3,0,0),['b2',0,1,2,0,1],['fin',0,2,2,0,1],$m('fin',-2,3,4,0,1),['bub',0,3,1,0,2],['b2',0,1,4,0,0])},
 brute:{n:'The Brick',d:'Slow, heavy, and nearly impossible to stop.',s:M2(['cock',-1,2,-2,0,1],['b3',-1,2,-3,0,0],['b3',-1,1,-3,0,1],['b3',-1,1,-2,0,0],['b3',-1,1,-1,0,1],['b3',-1,1,0,0,0],['b3',-1,1,1,0,1],$m('b4',-3,1,-2,0,0),$m('b4',-3,1,0,0,1),$m('b4',-3,2,-2,0,1),$m('b4',-3,2,0,0,0),$m('b4',-5,1,-1,0,0),$m('b2',-4,2,-1,0,1),$m('star',-5,2,-3,0,1),$m('star',-3,3,-2,0,0),$m('pop',-1,1,-5,0,0),$m('wing',-6,1,1,0,1),$m('engL',-2,1,2,0,0),$m('eng',-3,2,2,0,1),['b2',0,1,2,0,7],['bub',0,3,2,0,2],$m('bub',-3,3,1,0,2))}};
BUILDS.dart.s=BUILDS.dart.s.filter((p,i,a)=>fits(occ(a.slice(0,i)),p));BUILDS.rocket.s=BUILDS.rocket.s.filter((p,i,a)=>fits(occ(a.slice(0,i)),p));BUILDS.brute.s=BUILDS.brute.s.filter((p,i,a)=>fits(occ(a.slice(0,i)),p));

// three more designs for "Build it for me"
BUILDS.manta={n:'The Manta',d:'',s:M2(['cock',-1,1,-2,0,0],['b3',-1,1,-3,0,1],['b3',-1,1,-4,0,0],['teeth',-1,1,-5,0,1],$m('b4',-3,1,-1,0,0),$m('delta',-6,1,-1,0,1),$m('scat',-3,2,-1,0,0),$m('b2',-2,1,1,0,1),$m('engL',-2,1,3,0,1),['b2',0,1,2,0,0],$m('pop',-3,1,-3,0,0),$m('fin',-2,3,4,0,1),['bub',0,3,1,0,2])};
BUILDS.comet={n:'The Comet',d:'',s:M2(['cock',-1,1,-2,0,1],['b3',-1,1,-3,0,0],$m('slope',-1,1,-5,0,1),['nose',0,1,-5,0,0],['b3',-1,1,2,0,0],['comet',-1,1,3,0,1],$m('wingL',-5,1,0,0,1),$m('eng',-2,1,2,0,0),$m('seek',-2,2,-1,0,0),$m('twin',-2,1,-3,0,1),$m('canard',-3,1,-4,0,1),['fin',0,3,3,0,0],['mag',0,3,1,0,2])};
BUILDS.castle={n:'The Castle',d:'',s:M2(['cock',-1,2,-2,0,0],['b3',-1,2,-3,0,1],['b3',-1,1,-2,0,1],['b3',-1,1,-1,0,0],['b3',-1,1,0,0,1],['b3',-1,1,1,0,0],$m('armor',-3,1,-2,0,1),$m('armor',-3,1,0,0,1),$m('b4',-3,2,0,0,0),$m('star',-3,2,-3,0,1),$m('seek',-3,3,0,0,1),$m('wingL',-6,1,-1,0,1),$m('engL',-2,1,3,0,0),$m('b2',-3,1,2,0,1),['b2',0,1,2,0,0],$m('scat',-3,1,-4,0,0),['fixb',0,4,1,0,3],$m('bub',-3,3,2,0,2),['crown',0,3,3,0,3])};
for(const k of['manta','comet','castle'])BUILDS[k].s=joined(BUILDS[k].s.filter((p,i,a)=>fits(occ(a.slice(0,i)),p)));
// one tap: the best ship you can make from the parts you have
const SUB={engL:'eng',comet:'engL',wingL:'wing',delta:'wing',star:'twin',twin:'pop',scat:'twin',seek:'pop',canard:0,armor:'b4',bub:0,fixb:'bub',mag:0,crown:'duck',teeth:'b3',fin:'b1'};
function autoBuild(have,n=0,pal){const ks=['rocket','manta','comet','castle','dart','brute'],own=k=>BUILDS[k].s.filter(p=>p[0]=='cock'||have.has(p[0])).length/BUILDS[k].s.length,L=ks.sort((a,b)=>own(b)-own(a)).slice(0,4),src=BUILDS[L[n%L.length]].s,cols=pal||pick([[0,1],[0,2],[3,1],[4,0],[5,0],[6,3],[2,3],[7,1]]),o=[];
 for(const p0 of src){let p=[...p0];while(p[0]!='cock'&&!have.has(p[0])){const q=SUB[p[0]];if(!q){p=null;break}const a=PARTS[p[0]].s,b=PARTS[q].s,s=p[1]+a[0]/2-.5;p=[q,s<0?p[1]+a[0]-b[0]:p[1],p[2],p[3],0,p[5]]}if(p){p[5]=p[5]<2?cols[p[5]]:p[5];if(fits(occ(o),p))o.push(p)}}
 const ship=joined(o),M=()=>occ(ship),top=['bub','fixb','mag'].filter(i=>have.has(i)&&!ship.some(p=>p[0]==i)),fun=[...have].filter(i=>PARTS[i].cat=='Fun');if(fun.length)top.push(pick(fun));
 for(const id of top){const c=[];for(let y=4;y>0;y--)for(let z=4;z>-4;z--)c.push([y,z]);for(const[y,z]of c){const w=PARTS[id].s[0],p=[id,w==2?0:w==3?-1:0,y,z,0,cols[1]],m=M();if(fits(m,p)&&cells(p).some(c=>m.has(key([c[0],c[1]-1,c[2]])))&&!cells(p).some(c=>{const q=m.get(key([c[0],c[1]-1,c[2]]));return q&&q[0]=='cock'&&z<1})){ship.push(p);break}}}return ship}
