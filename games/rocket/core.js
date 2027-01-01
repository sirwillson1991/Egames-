'use strict';
// Screen layout, small helpers, particles, faces and input shared by every part of the game.
const $=s=>document.querySelector(s),$$=(s,r=document)=>r.querySelector(s),el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const stage=$('#stage'),cvs=$('#gl');let turned=false,SW=844,SH=390;
const D={mode:'load',who:'e',ship:null};let F=null,G=null,ME=null;
const SC=.62,mate=()=>D.who=='e'?'nate':'e',NM={e:'E',nate:'Nate Daddy',clutch:'Clutch',tidy:'Admiral Tidy',lefty:'Lefty',vac:'The Big Vac',cat:'Biscuit'},CK=CastKit.CAST;for(const k in CK)NM[k]=CK[k].name;
function lay(){const w=innerWidth,h=innerHeight;turned=h>w*1.02;SW=turned?h:w;SH=turned?w:h;stage.style.width=SW+'px';stage.style.height=SH+'px';stage.style.transform=turned?`rotate(90deg) translateY(-${w}px)`:'';stage.classList.toggle('turned',turned);resize(SW,SH)}
const loc=e=>turned?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
// ---- loose pieces
const deb=[],puf=[],waves=[];
const DB=(x,y,z,c,v=12,s=1)=>{if(deb.length<420)deb.push({x,y,z,vx:rr(-v,v),vy:rr(-v*.6,v),vz:rr(-v*.4,v*.9),a:rr(0,6),b:rr(0,6),va:rr(-9,9),vb:rr(-9,9),t:0,l:rr(.7,1.5),c,s})};
const PF=(x,y,z,s,v=5,l=.55,hot=1)=>{if(puf.length<130)puf.push({x,y,z,vx:rr(-v,v),vy:rr(-v,v),vz:rr(-v,v),s,t:0,l:l*rr(.8,1.25),hot})};
function burst(m,x,y,z,s=1,v=14,ry=0,n=40){const P=geoOf(m).prims,k=Math.max(1,P.length/n),c=Math.cos(ry),q=Math.sin(ry);for(let i=0;i<P.length;i+=k){const p=P[i|0],z0=Math.cbrt(p[3]*p[4]*p[5])*.8*s;DB(x+(p[0]*c+p[2]*q)*s,y+p[1]*s,z+(p[2]*c-p[0]*q)*s,p[6],v,clamp(z0,.35,2.2))}}
let shake=0;
function boom(x,y,z,s=1){for(let i=0;i<5+s*3;i++)PF(x+rr(-s,s),y+rr(-s,s),z+rr(-s,s),s*rr(.7,1.3),5*s);waves.push({x,y,z,t:0,s:s*6});shake=Math.max(shake,s*.24)}
function fx(dt,sp,grav=9){for(const a of[deb,puf,waves])for(let i=a.length;i--;){const p=a[i];p.t+=dt;if(p.t>(p.l||.45)||p.z>30)a.splice(i,1)}
 for(const p of deb){p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=(p.vz+sp*.5)*dt;p.vy-=grav*dt;p.a+=p.va*dt;p.b+=p.vb*dt;draw('deb',p.x,p.y,p.z,p.a,p.b,0,p.s*(1-ss(.7,1,p.t/p.l)),p.c,1)}
 for(const p of puf){const k=p.t/p.l;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=(p.vz+sp*.35)*dt;const s=p.s*(.4+1.1*ss(0,.5,k))*(1-ss(.55,1,k));draw('puff',p.x,p.y,p.z,0,0,0,s,p.c||(p.hot?k<.16?'#ffffff':k<.34?'#ffe45c':k<.55?'#ff8a24':'#6a4a8a':'#dfe6ff'),1);if(p.hot&&k<.35)glow(p.x,p.y,p.z,s*2.6,'#ff9a3a',.5*(1-k*2.6))}
 for(const w of waves){const k=w.t/.45;ring(w.x,w.y,w.z,w.s*(.3+k),w.c||'#ffe9b0',.8*(1-k))}}
// ---- faces for the radio
const FACE={};function face(w){if(FACE[w])return FACE[w];const c=document.createElement('canvas');c.width=c.height=168;const g=c.getContext('2d');const bg={e:['#45b8ff','#2b4fa8'],nate:['#7be0a0','#2f8f5a'],clutch:['#ffe08a','#ff8a24'],tidy:['#ff8fa8','#8a1f4a'],lefty:['#a58cff','#4a2aa8'],vac:['#ff6a5e','#5a0f24'],cat:['#8ae0b8','#2a5a4a'],juniper:['#8fd8ff','#3a5fb8'],maple:['#ffe08a','#c8702a'],chris:['#a8e6b0','#2f8f7a'],blaze:['#c9b8ff','#4a3fb0'],pixie:['#c8f5ff','#3f9ac8'],sparky:['#d8c8ff','#7a5ad0']}[w],q=g.createLinearGradient(0,0,0,168);q.addColorStop(0,bg[0]);q.addColorStop(1,bg[1]);g.fillStyle=q;g.fillRect(0,0,168,168);if(w=='e'||w=='nate')g.drawImage(ppl(w=='e'?'hero':'nate',300,'down'),-66,-50,300,300);else if(CK[w]){const s=300/CK[w].size;g.drawImage(CastKit.sprite(w,s|0,'down'),-(s-168)/2,229-s*.93,s,s)}else{g.scale(1.68,1.68);FA[w](Kit(g,2.8))}return FACE[w]=c}
const FA={clutch(k){k.p('M24 104v-24q26 -10 52 0v24z','#8790ad',4);for(const x of[28,54])k.p(`M${x} 26v-10h18v10z`,'#ffcb2e',2);k.p('M14 24h72v50h-72z','#ffcb2e',6);k.p('M21 33h58v28h-58z','#22345c',0);k.o(37,46,7,9,'#7df4ff');k.o(63,46,7,9,'#7df4ff');k.o(39,43,2.6,3,'#fff');k.o(65,43,2.6,3,'#fff');k.s('M42 67q8 5 16 0',3);k.e(9,49,5,9,'#e8323c');k.e(91,49,5,9,'#e8323c')},
 tidy(k){for(let i=0;i<9;i++){const a=PI+i/8*PI;k.e(50+Math.cos(a)*30,44+Math.sin(a)*26,13,15,i%2?'#ff9fd0':'#ffc4e2')}k.p('M42 80h16v30h-16z','#8a5636',2);k.e(50,54,27,27,'#ffd6ec');k.p('M22 32q28 -20 56 0l-4 9q-24 -12 -48 0z','#3a3f78',3);k.p('M34 12h32l5 17q-21 -9 -42 0z','#4b52a0',4);k.e(50,20,5,5,'#ffcb2e');k.eye(40,53,5);k.eye(61,53,5);k.g.strokeStyle='#ffcb2e';k.g.lineWidth=3.5;k.g.beginPath();k.g.arc(61,53,10,0,7);k.g.stroke();k.s('M30 42l14 5M71 41l-13 5',3.6);k.s('M40 70q10 -7 20 0',3);k.p('M44 62q-16 -2 -18 7q11 3 24 -3q13 6 24 3q-2 -9 -18 -7q-6 3 -12 0z','#fff',0)},
 lefty(k){k.p('M28 104v-74q0 -16 22 -16q22 0 22 16v74z','#fff',8);k.p('M26 18q24 -10 48 0v12q-24 -9 -48 0z','#e8323c',3);k.f('M29 76h42v9h-42zM29 92h42v8h-42z','#e8323c');k.eye(41,47,6.5);k.eye(60,47,6.5);k.s('M43 62q8 7 16 0',3);k.s('M34 35l11 2M67 35l-11 2',3);k.o(33,57,4,3,'#ffb0b8');k.o(68,57,4,3,'#ffb0b8')},
 vac(k){k.e(50,46,42,40,'#e8323c');k.e(50,74,44,22,'#ff5a5e');k.p('M34 6h32v12h-32z','#ffd23f',2);k.e(33,42,13,14,'#fff');k.e(67,42,13,14,'#fff');for(const x of[35,65]){k.o(x,44,6,8,'#ffcb2e');k.o(x,44,2,6,INK)}k.p('M14 26l30 12l-3 7l-30 -11z','#2a2b42',0);k.p('M86 26l-30 12l3 7l30 -11z','#2a2b42',0);k.e(50,78,15,11,'#2a2b42');k.f('M40 72h4v12h-4zM48 72h4v12h-4zM56 72h4v12h-4z','#fff')},
 cat(k){k.p('M16 44l2 -36l24 18z','#ff9a4a',4);k.p('M84 44l-2 -36l-24 18z','#ff9a4a',4);k.e(50,54,38,34,'#ff9a4a');k.e(50,70,20,14,'#fff1dc');for(const x of[33,67]){k.e(x,50,10,11,'#c8ff6a');k.o(x,50,2.6,9,INK)}k.o(50,64,4,3,'#ff7a9c');k.s('M50 67v4M42 75q8 2 8 -4q0 6 8 4',2.6);k.s('M28 68l-20 -4M28 73l-20 3M72 68l20 -4M72 73l20 3',2);k.s('M42 24v9M50 22v10M58 24v9',4,'#d9702a')}};
// ---- input
const IN={x:0,y:0,fire:0,id:null,ox:0,oy:0,k:{}};
function input(){let x=IN.x,y=IN.y;const k=IN.k;if(k.ArrowLeft||k.a)x=-1;if(k.ArrowRight||k.d)x=1;if(k.ArrowUp||k.w)y=1;if(k.ArrowDown||k.s)y=-1;if(G.opt.inv)y=-y;return[x,y,IN.fire||k[' ']]}
const pop1=(q,s)=>{const e=$(q);if(s!=null)e.textContent=s;e.classList.remove('go');void e.offsetWidth;e.classList.add('go')},cue=s=>pop1('#cue',s);
let nt;const note=s=>{const e=$('#note');e.textContent=s;e.hidden=false;clearTimeout(nt);nt=setTimeout(()=>e.hidden=true,3000)};
const wrap=a=>{a=(a+PI)%TAU;return(a<0?a+TAU:a)-PI},fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
