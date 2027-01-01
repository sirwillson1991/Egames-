'use strict';
// Brickship graphics: a tiny brick renderer. Every model is baked once from bricks, then drawn many times.
const T=THREE,PI=Math.PI,TAU=PI*2,CY=.8;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,damp=(a,b,l,dt)=>lerp(a,b,1-Math.exp(-l*dt)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const rr=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C={red:'#e8323c',blue:'#2c6fe8',sky:'#45b8ff',yel:'#ffcb2e',org:'#ff8a24',grn:'#3fbf57',lime:'#a5e03c',wht:'#f7f8ff',lg:'#b9c1d6',mg:'#8790ad',dg:'#4a5272',blk:'#2a2b42',pur:'#8a4fe0',pink:'#ff7ac0',tan:'#e8c48c',brn:'#8a5636',dbr:'#5b3526',cyan:'#5ff2ff',mint:'#7ff0c0',gold:'#ffc21f',skin:'#ffd9bd',nskin:'#f8c9a6',rust:'#b4562b',cream:'#fff1cf',teal:'#159a9a'};
const rgbC={},rgb=h=>{if(rgbC[h])return rgbC[h];let s=C[h]||h;if(s.length==4)s='#'+[...s.slice(1)].map(c=>c+c).join('');const n=parseInt(s.slice(1,7),16);return rgbC[h]=[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);

class Build{
 constructor(){Object.assign(this,{p:[],n:[],c:[],e:[],a:[],i:[],prims:[],ms:[],m:null,ink:1,gl:0,seam:1})}
 push(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1){const m=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(s,s,s));this.ms.push(this.m);this.m=this.m?this.m.clone().multiply(m):m;return this}
 pop(){this.m=this.ms.pop();return this}
 v(x,y,z,a,b,c,col,eu=.5,ev=.5,sw=99,sh=99,k=0){const m=this.m;if(m){const e=m.elements,q=Math.hypot(e[0],e[1],e[2]);[x,y,z]=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];[a,b,c]=[(e[0]*a+e[4]*b+e[8]*c)/q,(e[1]*a+e[5]*b+e[9]*c)/q,(e[2]*a+e[6]*b+e[10]*c)/q];sw*=q;sh*=q}
  this.p.push(x,y,z);this.n.push(a,b,c);this.c.push(col[0],col[1],col[2]);this.e.push(eu,ev,sw,sh);this.a.push(k,this.gl);return this.p.length/3-1}
 t(a,b,c){this.i.push(a,b,c)}
 quad(A,B,D,E,n,col,w,h){const s=this.seam?1:99,a=this.v(...A,...n,col,0,0,w*s,h*s),b=this.v(...B,...n,col,1,0,w*s,h*s),c=this.v(...D,...n,col,1,1,w*s,h*s),d=this.v(...E,...n,col,0,1,w*s,h*s);this.i.push(a,b,c,a,c,d)}
 prim(x,y,z,w,h,d,c){let s=1;if(this.m){const q=V(x,y,z).applyMatrix4(this.m);x=q.x;y=q.y;z=q.z;s=Math.hypot(...this.m.elements.slice(0,3))}this.prims.push([x,y,z,w*s,h*s,d*s,c])}
 stud(x,y,z,c,r=.3,h=.19,sg=7){const k=rgb(c),b=this.v(x,y+h,z,0,1,0,k);let p0,p1,q0;for(let i=0;i<=sg;i++){const a=i/sg*TAU,cx=Math.cos(a),cz=Math.sin(a),u=this.v(x+cx*r,y,z+cz*r,cx,0,cz,k),v=this.v(x+cx*r,y+h,z+cz*r,cx,0,cz,k),t=this.v(x+cx*r,y+h,z+cz*r,0,1,0,k);if(i){this.i.push(p0,p1,u,u,p1,v,q0,b,t)}p0=u;p1=v;q0=t}}
 // box by centre. o.s=0 hides studs, o.g glow
 box(x,y,z,w,h,d,c,o={}){const k=rgb(c),X=w/2,Y=h/2,Z=d/2,g=this.gl;if(o.g)this.gl=o.g;const P=(a,b,e)=>[x+a*X,y+b*Y,z+e*Z];
  this.quad(P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1),[0,0,1],k,w,h);this.quad(P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1),[0,0,-1],k,w,h);
  this.quad(P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1),[1,0,0],k,d,h);this.quad(P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1),[-1,0,0],k,d,h);
  this.quad(P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1),[0,1,0],k,w,d);this.quad(P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),[0,-1,0],k,w,d);
  if(this.ink&&!o.ni){const q=[];for(let i=0;i<8;i++){const a=i&1?1:-1,b=i&2?1:-1,e=i&4?1:-1;q.push(this.v(...P(a,b,e),a*.62,b*.62,e*.62,[0,0,0],.5,.5,99,99,1))}for(const[a,b,c,d]of[[4,6,7,5],[1,3,2,0],[5,7,3,1],[0,2,6,4],[6,2,3,7],[0,4,5,1]])this.i.push(q[a],q[b],q[c],q[a],q[c],q[d])}
  if(o.s!==0){const u=o.u||1,nx=Math.max(1,Math.round(w/u)),nz=Math.max(1,Math.round(d/u));if(w/nx>.55&&d/nz>.55)for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)this.stud(x-X+w/nx*(i+.5),y+Y,z-Z+d/nz*(j+.5),o.sc||c,.3*u,.19*u)}
  this.gl=g;this.prim(x,y,z,w,h,d,c);return this}
 // slope: full height at +z, thin edge at -z
 wedge(x,y,z,w,h,d,c,lip=.14){const k=rgb(c),X=w/2,Y=h/2,Z=d/2,L=-Y+h*lip,P=[[-X,-Y,Z],[X,-Y,Z],[X,Y,Z],[-X,Y,Z],[-X,-Y,-Z],[X,-Y,-Z],[X,L,-Z],[-X,L,-Z]].map(q=>[q[0]+x,q[1]+y,q[2]+z]),sl=Math.hypot(d,Y-L),n=[0,d/sl,-(Y-L)/sl];
  this.quad(P[0],P[1],P[2],P[3],[0,0,1],k,w,h);this.quad(P[5],P[4],P[7],P[6],[0,0,-1],k,w,h*lip);this.quad(P[3],P[2],P[6],P[7],n,k,w,sl);this.quad(P[4],P[5],P[1],P[0],[0,-1,0],k,w,d);
  this.quad(P[1],P[5],P[6],P[2],[1,0,0],k,99,99);this.quad(P[4],P[0],P[3],P[7],[-1,0,0],k,99,99);
  if(this.ink){const q=P.map((p,i)=>this.v(...p,(i==0||i==3||i==4||i==7?-1:1)*.62,(i<2||i==4||i==5?-1:1)*.62,(i<4?1:-1)*.62,[0,0,0],.5,.5,99,99,1));for(const[a,b,c,d]of[[0,3,2,1],[5,6,7,4],[3,7,6,2],[4,0,1,5],[1,2,6,5],[4,7,3,0]])this.i.push(q[a],q[b],q[c],q[a],q[c],q[d])}
  this.prim(x,y,z,w,h*.7,d,c);return this}
 // cylinder / cone along y, r bottom to R top
 cyl(x,y,z,r,R,h,c,o={}){const k=rgb(c),sg=o.n||12,Y=h/2,g=this.gl;if(o.g)this.gl=o.g;const sl=(r-R)/h,nl=Math.hypot(1,sl);let a0,a1,b0,b1,h0,h1;const ct=R>.01&&this.v(x,y+Y,z,0,1,0,k),cb=this.v(x,y-Y,z,0,-1,0,k),ik=this.ink&&!o.ni,ht=ik&&this.v(x,y+Y,z,0,.8,0,k,.5,.5,99,99,1),hb=ik&&this.v(x,y-Y,z,0,-.8,0,k,.5,.5,99,99,1);
  for(let i=0;i<=sg;i++){const a=i/sg*TAU,A=Math.cos(a),B=Math.sin(a),u=this.v(x+A*r,y-Y,z+B*r,A/nl,sl/nl,B/nl,k),v=this.v(x+A*R,y+Y,z+B*R,A/nl,sl/nl,B/nl,k),d=R>.01?this.v(x+A*R,y+Y,z+B*R,0,1,0,k):0,e=this.v(x+A*r,y-Y,z+B*r,0,-1,0,k);let m,n;if(ik){m=this.v(x+A*r,y-Y,z+B*r,A*.9,-.6,B*.9,k,.5,.5,99,99,1);n=this.v(x+A*R,y+Y,z+B*R,A*.9,.6,B*.9,k,.5,.5,99,99,1)}
   if(i){this.i.push(a0,a1,u,u,a1,v);if(R>.01)this.i.push(b0,ct,d);this.i.push(b1,e,cb);if(ik)this.i.push(h0,m,h1,m,n,h1,h1,n,ht,h0,hb,m)}a0=u;a1=v;b0=d;b1=e;h0=m;h1=n}
  this.gl=g;this.prim(x,y,z,(r+R)*.8,h,(r+R)*.8,c);return this}
 ball(x,y,z,a,b,d,c,o={}){const k=rgb(c),U=o.n||12,W=o.w||8,g=this.gl;if(o.g)this.gl=o.g;for(let pass=0;pass<(this.ink&&!o.ni?2:1);pass++){const st=this.p.length/3;for(let j=0;j<=W;j++)for(let i=0;i<=U;i++){const f=j/W*PI,t=i/U*TAU,X=Math.sin(f)*Math.cos(t),Y=Math.cos(f),Z=Math.sin(f)*Math.sin(t);let nx=X/a,ny=Y/b,nz=Z/d,q=Math.hypot(nx,ny,nz);this.v(x+X*a,y+Y*b,z+Z*d,nx/q,ny/q,nz/q,k,.5,.5,99,99,pass)}
   for(let j=0;j<W;j++)for(let i=0;i<U;i++){const p=st+j*(U+1)+i,q=p+U+1;pass?this.i.push(p,q,p+1,p+1,q,q+1):this.i.push(p,p+1,q,p+1,q+1,q)}}
  this.gl=g;this.prim(x,y,z,a*1.3,b*1.3,d*1.3,c);return this}
 // a voxel cloud: Map of "x,y,z" -> colour. s = cell size
 vox(M,s=1,o={}){const h=s*.5,D=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]],F=[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],ik=this.ink&&o.ink!==0;
  for(const[K,c]of M){const[x,y,z]=K.split(',').map(Number),k=rgb(c);let ex=0;D.forEach((d,i)=>{if(M.has((x+d[0])+','+(y+d[1])+','+(z+d[2])))return;if(i==5&&o.nb)return;ex=1;const P=F[i].map(q=>[x*s+q[0]*h,y*s+q[1]*h,z*s+q[2]*h]);this.quad(...P,d,k,s,s);if(ik){const q=F[i].map((f,j)=>this.v(...P[j],f[0]*.62,f[1]*.62,f[2]*.62,k,.5,.5,99,99,1));this.i.push(q[0],q[2],q[1],q[0],q[3],q[2])}
    if(i==4&&o.stud!==0)this.stud(x*s,y*s+h,z*s,c,.3*s,.17*s,6)});if(ex&&(o.prims??1))this.prim(x*s,y*s,z*s,s,s,s,c)}return this}
 geo(){const g=new T.BufferGeometry,F=(n,a,k)=>g.setAttribute(n,new T.Float32BufferAttribute(a,k));F('position',this.p,3);F('normal',this.n,3);F('col',this.c,3);F('edge',this.e,4);F('aux',this.a,2);g.setIndex(this.i);g.prims=this.prims;return g}
}

// ---------- shaders
const U={uSun:{value:V(.42,.78,.5).normalize()},uShade:{value:V(.5,.46,.72)},uLight:{value:V(1,1,1)},uRim:{value:V(.35,.5,.9)},uFog:{value:V(.1,.1,.3)},uFogR:{value:new T.Vector2(140,330)},uInk:{value:.003},uInkC:{value:V(.09,.07,.19)},uToy:{value:0},uBend:{value:new T.Vector2(0,0)},uT:{value:0},uCam:{value:V()}};
const BEND='float bz=max(0.,uCam.z-wp.z-12.);wp.xy+=uBend*bz*bz*.0001;';
const MAT=new T.ShaderMaterial({uniforms:U,vertexShader:`attribute vec3 col;attribute vec4 edge;attribute vec2 aux;attribute vec4 iTint;uniform float uInk;uniform vec2 uBend;uniform vec3 uCam;varying vec3 vN,vC,vP;varying vec4 vE;varying vec2 vA;varying vec4 vT;varying float vD;
void main(){mat4 m=modelMatrix*instanceMatrix;vec3 n=mat3(m)*normal;float sc=length(mat3(m)[0]);n/=max(sc,.0001);vec4 wp=m*vec4(position,1.);vec4 w0=wp;${BEND}if(iTint.a<0.)wp=w0;vec4 mv=viewMatrix*wp;vD=-mv.z;if(aux.x>.5){wp.xyz+=n*min(vD*uInk,.16*sc+.02);mv=viewMatrix*wp;}vN=n;vC=mix(col,iTint.rgb,max(0.,iTint.a));vE=edge*vec4(1.,1.,sc,sc);vA=aux;vT=iTint;vP=wp.xyz;gl_Position=projectionMatrix*mv;}`,
fragmentShader:`uniform float uToy;uniform vec3 uSun,uShade,uLight,uRim,uFog,uInkC,uCam;uniform vec2 uFogR;varying vec3 vN,vC,vP;varying vec4 vE;varying vec2 vA;varying vec4 vT;varying float vD;
void main(){float f=vT.a<0.?.16:smoothstep(uFogR.x,uFogR.y,vD);if(vA.x>.5){if(uToy>.5)discard;gl_FragColor=vec4(mix(uInkC,uFog,f),1.);return;}
vec3 n=normalize(vN),v=normalize(uCam-vP);float l=dot(n,uSun);float b=.38*smoothstep(-.34,-.26,l)+.34*smoothstep(.1,.18,l)+.28*smoothstep(.6,.68,l);
vec3 c=vC*mix(uShade,uLight,b);c+=vC*.1*smoothstep(.66,.74,l);
float s=dot(n,normalize(uSun+v));if(uToy>.5){float q=l*.5+.5;c=vC*mix(uShade*.75,uLight*1.08,q*q)+vec3(1.)*(.7*pow(max(s,0.),60.)+.16*pow(max(s,0.),9.));}else c=mix(c,vec3(1.),.5*smoothstep(.955,.975,s));
float r=1.-max(0.,dot(n,v));c+=uRim*.55*smoothstep(.68,.8,r)*smoothstep(-.6,.3,n.y+.2);
vec2 e=min(vE.xy,1.-vE.xy)*vE.zw;float d=min(e.x,e.y),w=fwidth(d);float fd=1.-smoothstep(.12,.5,w);float ln=(1.-smoothstep(.028,.028+w*1.4,d))*fd;
vec2 tl=vec2(vE.x,1.-vE.y)*vE.zw;float hl=(1.-smoothstep(.085,.085+w,min(tl.x,tl.y)))*(1.-ln)*fd;c=mix(c,c+.16,hl*step(d,.2));c=mix(c,c*vec3(.42,.38,.55),ln*(uToy>.5?.35:.85));
c=mix(c,vC*1.12+.05,vA.y);gl_FragColor=vec4(mix(c,uFog,f*(1.-vA.y*.6)),1.);}`});
const glowMat=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`attribute vec4 iA;attribute vec4 iB;uniform vec2 uBend;uniform vec3 uCam;varying vec2 vU;varying vec4 vB;varying float vK;void main(){vU=position.xy*2.;vB=iB;vK=iA.w<0.?1.:0.;vec4 wp=vec4(iA.xyz,1.);${BEND}vec4 mv=viewMatrix*wp;mv.xy+=position.xy*2.*abs(iA.w);gl_Position=projectionMatrix*mv;}`,
fragmentShader:`varying vec2 vU;varying vec4 vB;varying float vK;void main(){float d=length(vU);float a;if(vK>.5){a=smoothstep(1.,.93,d)*smoothstep(.72,.86,d);}else{float k=max(0.,1.-d);a=k*k*.9+smoothstep(.34,.2,d)*.7;}gl_FragColor=vec4(vB.rgb*a*vB.a,a*vB.a);}`});

// ---------- renderer, pools
let R3,scene,cam,VW=390,VH=780,DPR=1;const POOL={},MODEL={};
function gfxInit(cv){R3=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R3.autoClear=false;scene=new T.Scene;cam=new T.PerspectiveCamera(60,1,.3,1600);
 const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);const A=new T.InstancedBufferAttribute(new Float32Array(900*4),4),B=new T.InstancedBufferAttribute(new Float32Array(900*4),4);A.usage=B.usage=T.DynamicDrawUsage;g.setAttribute('iA',A);g.setAttribute('iB',B);GL.m=new T.Mesh(g,glowMat);GL.m.frustumCulled=false;GL.m.renderOrder=9;GL.A=A;GL.B=B;scene.add(GL.m);skyInit()}
const GL={n:0};
function glow(x,y,z,s,c,a=1){if(GL.n>=900)return;const i=GL.n++*4,k=rgb(c),A=GL.A.array,B=GL.B.array;A[i]=x;A[i+1]=y;A[i+2]=z;A[i+3]=s;B[i]=k[0];B[i+1]=k[1];B[i+2]=k[2];B[i+3]=a}
const ring=(x,y,z,s,c,a)=>glow(x,y,z,-s,c,a);
function resize(w,h){VW=w;VH=h;DPR=Math.min(devicePixelRatio||1,2)*(gfxQ||1);R3.setPixelRatio(DPR);R3.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
let gfxQ=1;
const model=(n,fn,max=48)=>{MODEL[n]={fn,max}};
function geoOf(n){const M=MODEL[n];if(!M)throw Error('no model '+n);if(!M.geo){const b=new Build;M.fn(b);M.geo=b.geo()}return M.geo}
function poolOf(n){let P=POOL[n];if(P)return P;const M=MODEL[n],g=geoOf(n),tint=new T.InstancedBufferAttribute(new Float32Array(M.max*4),4);tint.usage=T.DynamicDrawUsage;g.setAttribute('iTint',tint);const m=new T.InstancedMesh(g,MAT,M.max);m.instanceMatrix.usage=T.DynamicDrawUsage;m.frustumCulled=false;m.count=0;scene.add(m);return POOL[n]={m,tint,n:0,max:M.max}}
function setModel(n,geo,max=4){const o=POOL[n];if(o){scene.remove(o.m);o.m.dispose();o.m.geometry.dispose();delete POOL[n]}MODEL[n]={geo,max}}
const _m=new T.Matrix4,_q=new T.Quaternion,_e=new T.Euler,_p=V(),_s=V();
const mat=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),typeof s=='number'?V(s,s,s):V(...s));
function drawM(n,m,tint,a=1){const P=poolOf(n);if(P.n>=P.max)return;m.toArray(P.m.instanceMatrix.array,P.n*16);const i=P.n++*4,t=P.tint.array;if(tint){const k=rgb(tint);t[i]=k[0];t[i+1]=k[1];t[i+2]=k[2];t[i+3]=a}else t[i+3]=0}
function draw(n,x,y,z,rx=0,ry=0,rz=0,s=1,tint,a){_e.set(rx,ry,rz);_q.setFromEuler(_e);_p.set(x,y,z);typeof s=='number'?_s.set(s,s,s):_s.set(...s);_m.compose(_p,_q,_s);drawM(n,_m,tint,a)}
function frameStart(){for(const k in POOL)POOL[k].n=0;GL.n=0}
function frameEnd(){for(const k in POOL){const P=POOL[k];P.m.count=P.n;P.m.visible=P.n>0;if(P.n){P.m.instanceMatrix.updateRange.count=P.n*16;P.m.instanceMatrix.needsUpdate=true;P.tint.updateRange.count=P.n*4;P.tint.needsUpdate=true}}
 GL.m.geometry.instanceCount=GL.n;GL.m.visible=GL.n>0;GL.A.updateRange.count=GL.B.updateRange.count=GL.n*4;GL.A.needsUpdate=GL.B.needsUpdate=true;
 U.uCam.value.copy(cam.position);U.uInk.value=(VW<VH?VW/390:VH/430)**.5*2.1*2*Math.tan(cam.fov*PI/360)/VH;cam.updateMatrixWorld();skyFollow();R3.clear();R3.render(scene,cam)}

// ---------- sky: cartoon nebula baked once per world, crisp stars on top
const SKY={};
function skyInit(){SKY.rt=new T.WebGLRenderTarget(1536,768,{depthBuffer:false});SKY.bake=new T.ShaderMaterial({depthTest:false,uniforms:{a:{value:V()},b:{value:V()},c:{value:V()},d:{value:V()},seed:{value:1},amt:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform vec3 a,b,c,d;uniform float seed,amt;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*ns(p);p=p*2.03+vec3(1.7,9.2,3.3);k*=.5;}return s;}
float st(float x){float k=x*6.;return (floor(k)+smoothstep(.35,.65,fract(k)))/6.;}
void main(){float la=(u.y-.5)*3.14159,lo=u.x*6.28318;vec3 p=vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));vec3 q=p*2.6+seed*7.3;float w=fb(q+1.5*vec3(fb(q+2.),fb(q+5.),fb(q+9.)));float y=clamp(p.y*.9+.42,0.,1.);vec3 col=mix(a,b,st(y));float m=st(clamp((w-.36)*2.6,0.,1.))*amt;col=mix(col,c,m*.75);float m2=st(clamp((fb(q*1.9+w*2.)-.48)*3.2,0.,1.))*m;col=mix(col,d,m2*.8);gl_FragColor=vec4(col,1.);}`});
 const s=new T.Scene,o=new T.Camera;s.add(new T.Mesh(new T.PlaneGeometry(2,2),SKY.bake));SKY.s=s;SKY.o=o;SKY.dome=new T.Mesh(new T.SphereGeometry(1100,40,24),new T.MeshBasicMaterial({map:SKY.rt.texture,side:T.BackSide,depthWrite:false,depthTest:false}));SKY.dome.renderOrder=-10;SKY.dome.frustumCulled=false;scene.add(SKY.dome);
 const n=620,P=new Float32Array(n*3),K=new Float32Array(n*2);for(let i=0;i<n;i++){const v=V(rnd(i,1)-.5,rnd(i,2)-.5,rnd(i,3)-.5).normalize();P.set([v.x*1000,v.y*1000,v.z*1000],i*3);K[i*2]=rnd(i,4)**5*13+2.2;K[i*2+1]=rnd(i,5)*9}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('k',new T.BufferAttribute(K,2));SKY.stars=new T.Points(g,new T.ShaderMaterial({uniforms:{uT:U.uT,dp:{value:1},al:{value:1}},transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,vertexShader:'attribute vec2 k;uniform float uT,dp;varying float v;void main(){v=.72+.28*sin(uT*1.6+k.y*9.);gl_PointSize=k.x*dp;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float v;uniform float al;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,pow(p.x,.55)+pow(p.y,.55))*1.6+smoothstep(.28,.1,length(p));gl_FragColor=vec4(vec3(1.,.97,.9)*a*v*al,1.);}'}));SKY.stars.renderOrder=-9;SKY.stars.frustumCulled=false;scene.add(SKY.stars)}
function sky(o){if(SKY.now==o)return;SKY.now=o;const u=SKY.bake.uniforms;['a','b','c','d'].forEach((k,i)=>u[k].value.set(...rgb(o.sky[i])));u.seed.value=o.seed||1;u.amt.value=o.neb??1;R3.setRenderTarget(SKY.rt);R3.render(SKY.s,SKY.o);R3.setRenderTarget(null);U.uFog.value.set(...rgb(o.fog||o.sky[1]));U.uFogR.value.set(...(o.fogR||[150,360]));U.uShade.value.set(...(o.shade||[.5,.46,.72]));U.uLight.value.set(...(o.light||[1,1,1]));U.uRim.value.set(...rgb(o.rim||'#5a80e6'));SKY.stars.material.uniforms.al.value=o.stars??1;SKY.rot=o.rot||0}
function skyFollow(){SKY.dome.position.copy(cam.position);SKY.stars.position.copy(cam.position);SKY.dome.rotation.y=SKY.rot+U.uT.value*.004;SKY.stars.rotation.y=U.uT.value*.004;SKY.stars.material.uniforms.dp.value=DPR}
// project to CSS pixels
const _v=V();function toScreen(x,y,z){_v.set(x,y,z).project(cam);return[(_v.x*.5+.5)*VW,(-_v.y*.5+.5)*VH,_v.z]}
