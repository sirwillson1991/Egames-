'use strict';
// Renderer: one shader, a sun shadow that is only redrawn when bricks change, sky, and three times of day.
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,damp=(a,b,l,dt)=>lerp(a,b,1-Math.exp(-l*dt)),V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const srgb=h=>{const c=hex(h);return V3(...c.map(v=>(v/255)**2.2))};
const TIMES={
 day:{sun:[.5,.78,.42],sc:'#fff3d6',si:2.1,top:'#2f8fe8',mid:'#8fd3fb',low:'#dff4ff',amb:'#9cc4f5',gnd:'#c9b48e',ai:.78,lamp:.25,star:0},
 sunset:{sun:[-.72,.42,.5],sc:'#ffb070',si:2.3,top:'#4a4fb5',mid:'#ff9a86',low:'#ffd9a0',amb:'#9a8fe0',gnd:'#d08a78',ai:.72,lamp:1.1,star:.15},
 space:{sun:[.62,.6,.4],sc:'#fffaf0',si:2.2,top:'#05061a',mid:'#0b0e33',low:'#1d1f5c',amb:'#7f88d8',gnd:'#6a62a8',ai:.5,lamp:1.5,star:1},
 night:{sun:[.45,.7,.5],sc:'#9db8ff',si:.62,top:'#0e1445',mid:'#2b3a8c',low:'#5a5fc0',amb:'#5a6fd0',gnd:'#4a4590',ai:.5,lamp:2.6,star:1}};
const U={uSun:{value:V3(.5,.78,.42).normalize()},uSC:{value:V3(1,1,1)},uTop:{value:V3()},uMid:{value:V3()},uLow:{value:V3()},uAmb:{value:V3()},uGnd:{value:V3()},uLamp:{value:0},uStar:{value:0},uInk:{value:0},uT:{value:0},uSh:{value:null},uShM:{value:new T.Matrix4},uShOn:{value:1},uFog:{value:new T.Vector2(170,460)},uPx:{value:1}};
const VS=`attribute vec4 col;attribute vec2 suv;attribute vec4 edge;attribute vec4 misc;uniform mat4 uShM;uniform float uT;uniform float uEL;varying vec3 vN,vP;varying vec4 vC,vE,vS;varying vec2 vU;varying vec4 vM;
void main(){vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
p=modelMatrix*p;n=normalize(mat3(modelMatrix)*n);if(misc.y==1.&&normal.y>.5)p.y+=sin(p.x*1.3+uT*1.8)*.035+cos(p.z*1.6+uT*1.4)*.035;
vN=n;vP=p.xyz;vC=col;vC.rgb=pow(col.rgb,vec3(2.2));
#ifdef USE_INSTANCING_COLOR
vC.rgb*=instanceColor;
#endif
vE=edge;vU=suv;vM=vec4(max(misc.x/210.,uEL),misc.y,misc.z/255.,misc.w);vec3 sp=p.xyz+n*.07;vS=uShM*vec4(sp,1.);gl_Position=projectionMatrix*viewMatrix*p;}`;
const SHN=3072;
const FS=`precision highp float;
#define SHN 3072.
precision highp sampler2D;uniform vec3 uSun,uSC,uTop,uMid,uLow,uAmb,uGnd;uniform float uLamp,uInk,uT,uShOn,uA;uniform vec2 uFog;uniform sampler2D uSh;varying vec3 vN,vP;varying vec4 vC,vE,vS;varying vec2 vU;varying vec4 vM;
float tap(vec2 o,vec3 s){return step(s.z-.0012,texture2D(uSh,s.xy+o).r);}
float shadow(){vec3 s=vS.xyz;if(uShOn<.5||s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;float t=1./SHN;vec2 f=fract(s.xy*SHN-.5);vec2 b=(floor(s.xy*SHN-.5)+.5)*t;vec3 q=vec3(b,s.z);float r=0.;
for(int i=-1;i<=1;i++){float a=tap(vec2(-1,i)*t,q),c=tap(vec2(0,i)*t,q),d=tap(vec2(1,i)*t,q),e=tap(vec2(2,i)*t,q);r+=(a*(1.-f.x)+c+d+e*f.x)*(i==-1?1.-f.y:1.);}
float a=tap(vec2(-1,2)*t,q),c=tap(vec2(0,2)*t,q),d=tap(vec2(1,2)*t,q),e=tap(vec2(2,2)*t,q);r+=(a*(1.-f.x)+c+d+e*f.x)*f.y;return r/9.;}
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float dist=length(cameraPosition-vP);vec3 base=vC.rgb;float mode=vM.y,al=1.;
if(mode>2.5){float s=fract(vP.y*.35+uT*.9+floor((vP.x+vP.z)*3.)*.37);vec3 c=mix(vec3(.05,.35,.8),vec3(.75,.93,1.),smoothstep(.55,.9,s));c*=.45+.5*length(uSC)*.45;gl_FragColor=vec4(pow(c,vec3(.4545)),.85*vC.a);return;}
// seams: each side of the face says how strong its line is
vec2 sz=vec2(floor(vM.w/16.),mod(vM.w,16.))*.25;vec4 d4=vec4(vU.x,sz.x-vU.x,vU.y,sz.y-vU.y);vec2 fw=fwidth(vU);float w=max(fw.x,fw.y);float fd=1.-smoothstep(.05,.22,w);
float ln=0.,bv=0.;vec3 tilt=vec3(0.);
if(vM.w>0.5){vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(vU),uy=dFdy(vU);float det=ux.x*uy.y-ux.y*uy.x;vec3 t=(dx*uy.y-dy*ux.y)/det,b=(dy*ux.x-dx*uy.x)/det;
 vec4 e=(1.-smoothstep(vec4(.018),vec4(.018+w*1.3),d4))*step(vec4(.1),vE);vec4 k=(1.-smoothstep(vec4(.03),vec4(.085),d4))*step(vec4(.1),vE);
 ln=max(max(e.x*(.35+vE.x*.3),e.y*(.35+vE.y*.3)),max(e.z*(.35+vE.z*.3),e.w*(.35+vE.w*.3)))*fd;tilt=(-t*k.x+t*k.y-b*k.z+b*k.w)*fd;
 if(uInk>.5){vec4 i=(1.-smoothstep(vec4(.045),vec4(.045+w*1.5),d4))*vE;ln=max(ln,max(max(i.x,i.y),max(i.z,i.w))*mix(.75,1.,fd));}}
vec3 nb=normalize(n+tilt*.55);float sh=shadow();float nl=max(dot(nb,uSun),0.);
if(mode>.5&&mode<1.5){nb=normalize(n+vec3(cos(vP.x*1.3+uT*1.8)*.1,0.,sin(vP.z*1.6+uT*1.4)*.1));al=.78;float foam=smoothstep(.5,1.,sin(vP.x*2.1+uT)*sin(vP.z*1.7-uT*.8));base=mix(base,vec3(.5,.9,1.),foam*.35);}
if(mode>1.5)al=.46;
float ao=vC.a;vec3 c;
if(uInk>.5){float q=nl*sh;float s=.35*step(.08,q)+.65*step(.42,q);c=base*(mix(uAmb,uSC*.5,.25)*.95+uSC*.43*s)*mix(.72,1.,step(.72,ao));c+=base*vec3(1.,.66,.28)*floor(vM.x*4.+.5)/4.*uLamp*.8;c=mix(c,vec3(.02,.014,.05),ln);}
else{vec3 amb=mix(uGnd,uAmb,nb.y*.5+.5);c=base*(amb*ao+uSC*nl*sh*mix(.8,1.,ao));c+=base*uSC*.06*(1.-sh);
 float lp=vM.x*vM.x;c+=base*vec3(1.,.62,.24)*lp*uLamp*1.5*mix(.6,1.,ao);
 vec3 h=normalize(uSun+v);float sp=pow(max(dot(nb,h),0.),70.);c+=uSC*sp*.32*sh;float fr=pow(1.-max(dot(nb,v),0.),4.);c+=mix(uLow,uTop,nb.y*.3+.3)*fr*.22*ao;
 c*=1.-ln*.62;}
if(mode>1.5){c=mix(c,base*(.35+length(uSC)*.35),.65);c=mix(c,vec3(1.)*(.3+length(uSC)*.3),ln*.9);al=mix(al,.9,max(ln,pow(1.-abs(dot(n,v)),3.)*.5));}
if(mode>.5&&mode<1.5)al=mix(al,.95,pow(1.-abs(dot(n,v)),2.));
c=mix(c,vC.rgb*1.5+vec3(.25,.16,.03),vM.z*(.55+.45*clamp(uLamp,0.,1.))*(1.-ln*.5));
float f=smoothstep(uFog.x,uFog.y,dist);c=mix(c,mix(uLow,uMid,.45),f*.85);
c=c*(1.+c*.12)/(1.+c*.5)*1.16;gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),al*uA);}`;
const mk=(o={})=>new T.ShaderMaterial({uniforms:{...U,uEL:{value:0},uA:{value:1}},vertexShader:VS,fragmentShader:FS,extensions:{derivatives:true},...o});
let MAT,CLR,R,scene,cam,VW=1,VH=1,shCam,shRT,shMat,skyM,halo,shDirty=1,worldG;
function gfxInit(cv,keep){R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!keep});R.autoClear=false;R.outputEncoding=T.LinearEncoding;scene=new T.Scene;cam=new T.PerspectiveCamera(50,1,.15,1100);MAT=mk();CLR=mk({transparent:true,depthWrite:false,side:T.DoubleSide});
 worldG=new T.Group;scene.add(worldG);shRT=new T.WebGLRenderTarget(SHN,SHN,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});shRT.depthTexture=new T.DepthTexture(SHN,SHN,T.UnsignedIntType);shRT.depthTexture.minFilter=shRT.depthTexture.magFilter=T.NearestFilter;U.uSh.value=shRT.depthTexture;shCam=new T.OrthographicCamera(-80,80,80,-80,1,320);shMat=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});
 skyM=new T.Mesh(new T.SphereGeometry(800,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:U,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',fragmentShader:`varying vec3 d;uniform vec3 uTop,uMid,uLow,uSun,uSC;uniform float uStar,uT,uInk;
float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(uLow,uMid,smoothstep(-.12,.16,y));c=mix(c,uTop,smoothstep(.08,.75,y));c=mix(c,mix(uLow,uMid,.5),smoothstep(-.1,-.7,y)*.7);float s=dot(v,uSun);c+=uSC*.12*pow(max(s,0.),8.);c=mix(c,vec3(1.,.97,.88),smoothstep(.9975,.9982,s));
if(uStar>.02){vec3 p=v*130.,i=floor(p);float r=h(i);if(r>.988){vec3 f=fract(p)-.5;c+=smoothstep(.22,.02,length(f))*uStar*(.6+.4*sin(uT*2.+r*900.))*step(-.1,y);}}
gl_FragColor=vec4(pow(c,vec3(.4545)),1.);}`}));skyM.renderOrder=-10;skyM.frustumCulled=false;scene.add(skyM);
 halo=new T.Points(new T.BufferGeometry,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'uniform float uPx;void main(){vec4 p=viewMatrix*vec4(position,1.);p.z+=.7;gl_Position=projectionMatrix*p;gl_PointSize=clamp(uPx*3.4/-p.z,1.,400.);}',fragmentShader:'uniform float uLamp;void main(){float d=1.-length(gl_PointCoord-.5)*2.;if(d<0.)discard;gl_FragColor=vec4(vec3(1.,.66,.28)*d*d*.34*clamp(uLamp-.2,0.,1.),1.);}'}));halo.frustumCulled=false;scene.add(halo);setTime('day',1)}
let TM={now:'day',k:1,from:null,to:null};
const pre=n=>{const t=TIMES[n];return{uSun:V3(...t.sun).normalize(),uSC:srgb(t.sc).multiplyScalar(t.si),uTop:srgb(t.top),uMid:srgb(t.mid),uLow:srgb(t.low),uAmb:srgb(t.amb).multiplyScalar(t.ai*1.25),uGnd:srgb(t.gnd).multiplyScalar(t.ai*.8),uLamp:t.lamp,uStar:t.star}};
function setTime(n,snap){TM.now=n;TM.to=pre(n);TM.from={};for(const k in TM.to)TM.from[k]=U[k].value.clone?U[k].value.clone():U[k].value;TM.k=snap||calm?.999:0}
function tickTime(dt){if(TM.k>=1)return;TM.k=Math.min(1,TM.k+dt/1.6);const e=TM.k*TM.k*(3-2*TM.k);for(const k in TM.to){const a=TM.from[k],b=TM.to[k];if(b.isVector3)U[k].value.lerpVectors(a,b,e);else U[k].value=lerp(a,b,e)}U.uSun.value.normalize();shDirty=1}
// the shadow picture covers the whole island from high up, or a sharper patch around the builder from close by
let shAt=[N/2,N/2,82];function aimShadow(x,z,near){const a=near?[Math.round(x/12)*12,Math.round(z/12)*12,50]:[N/2,N/2,82];if(a.some((v,i)=>v!=shAt[i])){shAt=a;shDirty=1}}
function drawShadow(){shDirty=0;const s=U.uSun.value,c=V3(shAt[0],8,shAt[1]),q=shAt[2];shCam.left=shCam.bottom=-q;shCam.right=shCam.top=q;shCam.position.copy(c).addScaledVector(s,160);shCam.up.set(0,1,0);shCam.lookAt(c);shCam.updateMatrixWorld();shCam.updateProjectionMatrix();U.uShM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(shCam.projectionMatrix).multiply(shCam.matrixWorldInverse);
 const vis=scene.children.map(o=>o.visible);scene.children.forEach(o=>o.visible=o==worldG);worldG.traverse(o=>{if(o.isMesh&&o.material==CLR)o.visible=false});scene.overrideMaterial=shMat;R.setRenderTarget(shRT);R.clear();R.render(scene,shCam);R.setRenderTarget(null);scene.overrideMaterial=null;scene.children.forEach((o,i)=>o.visible=vis[i]);worldG.traverse(o=>{if(o.isMesh)o.visible=true})}
let Q=1;
function resize(w,h){VW=w;VH=h;R.setPixelRatio(Math.min(devicePixelRatio||1,2)*Q);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
function render(dt=0){U.uT.value+=calm?0:dt;tickTime(dt);if(shDirty)drawShadow();U.uPx.value=R.domElement.height/Math.tan(cam.fov*Math.PI/360)/2;R.clear();R.render(scene,cam)}
