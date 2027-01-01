'use strict';
// Turns cells into one mesh per chunk: real studs, brick seams that line up like a laid wall, soft corner shadows, lamp light.
const T=THREE,LIN=PAL.map(h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]});
const hex=h=>{if(h.length==4)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const SG=8,CS=[...Array(SG+1)].map((_,i)=>[Math.cos(i/SG*6.28318),Math.sin(i/SG*6.28318)]);
const FACE=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]];
class Mesher{
 constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.e=[];this.m=[];this.i=[];this.x=null;this.L=0;this.G=0;this.M=0;this.shear=null}
 v(x,y,z,a,b,c,C,ao=1,u=.5,w=.5,e0=0,e1=0,e2=0,e3=0,l=this.L){if(this.shear)y+=this.shear(x,z);if(this.x)[x,y,z,a,b,c]=this.x(x,y,z,a,b,c);this.p.push(x,y,z);this.n.push(a,b,c);this.c.push(C[0],C[1],C[2],ao*255);this.u.push(u,w);this.e.push(e0*255,e1*255,e2*255,e3*255);this.m.push(l,this.M,this.G*255,0);return this.p.length/3-1}
 // flat quad from 4 points, counter-clockwise; w,h are its size so seams keep one width
 quad(A,B,D,E,n,C,w=1,h=1,f=1,ao=[1,1,1,1]){const g=(P,u,v,o)=>this.v(P[0],P[1],P[2],n[0],n[1],n[2],C,o,u*w,v*h,f,f,f,f),b=this.p.length/3;g(A,0,0,ao[0]);g(B,1,0,ao[1]);g(D,1,1,ao[2]);g(E,0,1,ao[3]);this.m[this.m.length-13]=this.m[this.m.length-9]=this.m[this.m.length-5]=this.m[this.m.length-1]=0;
  // remember far edges through size: stored per vertex as fraction of 8
  const k=this.m.length/4;for(let q=k-4;q<k;q++)this.m[q*4+3]=Math.min(15,Math.round(w*4))*16+Math.min(15,Math.round(h*4));this.i.push(b,b+1,b+2,b,b+2,b+3)}
 tri(A,B,D,n,C){const b=this.p.length/3;for(const P of[A,B,D])this.v(...P,...n,C);this.i.push(b,b+1,b+2)}
 box(x,y,z,w,h,d,C,f=1){const X=w/2,Y=h/2,Z=d/2,P=(a,b,c)=>[x+a*X,y+b*Y,z+c*Z];for(const[n,u,v]of FACE){const q=(a,b)=>P(n[0]+u[0]*a+v[0]*b,n[1]+u[1]*a+v[1]*b,n[2]+u[2]*a+v[2]*b),s=[w,h,d],L=k=>Math.abs(k[0]*w+k[1]*h+k[2]*d);this.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1),n,C,L(u),L(v),f)}return this}
 stud(x,y,z,C,ao=1,r=.3,h=.18){const t=this.v(x,y+h,z,0,1,0,C,1);let a,b,c;for(let i=0;i<=SG;i++){const[k,s]=CS[i],p=this.v(x+k*r,y,z+s*r,k,0,s,C,ao*.62),q=this.v(x+k*r,y+h,z+s*r,k,0,s,C,1),w=this.v(x+k*r,y+h,z+s*r,0,1,0,C,1);if(i)this.i.push(a,b,p,p,b,q,c,t,w);a=p;b=q;c=w}}
 cyl(x,y,z,r,R,h,C,sg=12,cap=1){const sl=(r-R)/h,q=Math.hypot(1,sl);let a,b,c,t=cap&&R>.01?this.v(x,y+h,z,0,1,0,C):0;for(let i=0;i<=sg;i++){const A=i/sg*6.28318,k=Math.cos(A),s=Math.sin(A),p=this.v(x+k*r,y,z+s*r,k/q,sl/q,s/q,C,.8),w=this.v(x+k*R,y+h,z+s*R,k/q,sl/q,s/q,C),m=t?this.v(x+k*R,y+h,z+s*R,0,1,0,C):0;if(i){this.i.push(a,b,p,p,b,w);if(t)this.i.push(c,t,m)}a=p;b=w;c=m}return this}
 ball(x,y,z,a,b,d,C,U=14,W=9){const s=this.p.length/3;for(let j=0;j<=W;j++)for(let i=0;i<=U;i++){const f=j/W*Math.PI,t=i/U*6.28318,X=Math.sin(f)*Math.cos(t),Y=Math.cos(f),Z=Math.sin(f)*Math.sin(t),q=Math.hypot(X/a,Y/b,Z/d);this.v(x+X*a,y+Y*b,z+Z*d,X/a/q,Y/b/q,Z/d/q,C)}for(let j=0;j<W;j++)for(let i=0;i<U;i++){const p=s+j*(U+1)+i,q=p+U+1;this.i.push(p,p+1,q,p+1,q+1,q)}return this}
 geo(){if(!this.i.length)return null;const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.p),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(this.n),3));g.setAttribute('col',new T.BufferAttribute(new Uint8Array(this.c),4,true));g.setAttribute('suv',new T.BufferAttribute(new Float32Array(this.u),2));g.setAttribute('edge',new T.BufferAttribute(new Uint8Array(this.e),4,true));g.setAttribute('misc',new T.BufferAttribute(new Uint8Array(this.m),4));g.setIndex(new T.BufferAttribute(new Uint32Array(this.i),1));g.boundingSphere=null;return g}
}
// which 2x4 brick a cell belongs to, so neighbours click together into bigger bricks
const bid=(x,y,z)=>{const s=y&1,a=s?z:x,b=s?x:z,r=b>>1;return(a+((r+(y>>1))&1)*2>>2)*997+r};
function links(g,x,y,z){const o=[];for(let r=0;r<4;r++){const[a,,b]=DIR[r];for(const u of[0,1,-1]){const k=g.k(x+a,y+u,z+b);if(k==11||k==18){o.push([r,u]);break}}}
 if(o.length>2){const s=[0,1].find(r=>o.some(q=>q[0]==r)&&o.some(q=>q[0]==r+2));return s==null?o.slice(0,2):o.filter(q=>q[0]%2==s)}
 if(o.length==1)o.push([(o[0][0]+2)%4,0]);if(!o.length){const r=rot(g.get(x,y,z));return[[r,0],[(r+2)%4,0]]}return o}
function meshRegion(g,x0,z0,x1,z1,hide){const A=new Mesher,W=new Mesher,n=g.n,occ=(x,y,z)=>{const k=g.k(x,y,z);return FULL(k)?1:k==2||k==3||k==19?.7:k==7?.4:0},hid=(x,y,z)=>hide&&hide.size&&hide.has(g.i(x,y,z));
 const at=(x,y,z)=>hid(x,y,z)?0:g.get(x,y,z);
 for(let y=0;y<g.h;y++)for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){const v=at(x,y,z);if(!v)continue;const k=v&31;if(k==17)continue;let C=LIN[col(v)];const cx=x+.5,cz=z+.5,r=rot(v);
  if(FULL(k)||k==5||k==4||k==10){const M=k==4||k==10?W:A,b=bid(x,y,z);
   if(FULL(k)){const q=.95+.1*hash(b,y,col(v));C=[Math.min(255,C[0]*q),Math.min(255,C[1]*q),Math.min(255,C[2]*q)]}
   if(k==15)C=[106,98,120];if(k==10)C=[58,170,240];M.M=k==10?1:k==4?2:0;M.G=k==7?1:0;const hh=k==5?.5:k==10&&kind(at(x,y+1,z))!=10?.86:1;
   for(let f=0;f<6;f++){const[q,U,V]=FACE[f],ox=x+q[0],oy=y+q[1],oz=z+q[2],o=at(ox,oy,oz),ok=o&31;if(y==0&&f==5)continue;
    if((k==4||k==10)&&ok==k)continue;if(k==10&&f!=4&&!(f<4&&!ok&&oy>=0))continue;if(FULL(ok)&&!(hh<1&&f==4))continue;if(k==5&&ok==5&&f<4)continue;
    const E=[0,0,0,0];[[U,-1],[U,1],[V,-1],[V,1]].forEach(([d,s],j)=>{const a=x+d[0]*s,b2=y+d[1]*s,c=z+d[2]*s,w=at(a,b2,c);if(k==4||k==10){E[j]=w&&(w&31)==k?0:1;return}if(!w||SOFT(w&31)||w>>5&&0){E[j]=1;return}E[j]=w==v&&b2==y&&bid(a,b2,c)==b?0:occ(a,b2,c)?.5:1});
    const ao=[],li=[];for(const[a,b2]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const s1=[ox+U[0]*a,oy+U[1]*a,oz+U[2]*a],s2=[ox+V[0]*b2,oy+V[1]*b2,oz+V[2]*b2],s3=[s1[0]+V[0]*b2,s1[1]+V[1]*b2,s1[2]+V[2]*b2],p=occ(...s1),t=occ(...s2),w=p>=1&&t>=1?1:occ(...s3);ao.push(1-(p+t+w)*.17);li.push((g.light(ox,oy,oz)*2+g.light(...s1)+g.light(...s2)+g.light(...s3))*3)}
    const st=M.p.length/3,P=(a,b2)=>[x+.5+q[0]*.5+U[0]*a*.5+V[0]*b2*.5,y+(f==4?hh:f==5?0:(b2+1)/2*hh),z+.5+q[2]*.5+U[2]*a*.5+V[2]*b2*.5];
    [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b2],j)=>{M.v(...P(a,b2),q[0],q[1],q[2],C,k==7?1:ao[j],(a+1)/2,(b2+1)/2*(f<4?hh:1),E[0],E[1],E[2],E[3],li[j]);M.m[M.m.length-1]=68-(hh==.5&&f<4?2:0)});
    ao[0]+ao[2]>=ao[1]+ao[3]?M.i.push(st,st+1,st+2,st,st+2,st+3):M.i.push(st+1,st+2,st+3,st+1,st+3,st)}
   if(k==21||k==30){if(k==30){A.L=g.light(x,y+1,z)*15;const w=[255,255,255],nt=(f)=>{A.x=(a,b,c,d,e,q)=>{const r=f([a,b,c]),s=f([d,e,q]);return[r[0]+cx,r[1]+y+.5,r[2]+cz,...s]};A.box(-.09,-.16,.505,.2,.15,.03,w,0).box(-.02,.06,.505,.06,.42,.03,w,0).box(.08,.24,.505,.22,.09,.03,w,0);A.x=null};for(let j=0;j<4;j++)if(!at(x+DIR[j][0],y,z+DIR[j][2]))nt(p=>{const[a,c]=turn(p[0],p[2],j);return[a,p[1],c]});if(!at(x,y+1,z))nt(p=>[p[0],p[2],-p[1]])}}else if(k!=10&&!at(x,y+1,z)||k!=10&&k!=4&&(g.k(x,y+1,z)==17||g.k(x,y+1,z)==12)){const M2=A;if(k!=4){M2.L=g.light(x,y+1,z)*15;M2.G=k==7?1:0;let s=0;for(const d of DIR)s+=occ(x+d[0],y+1,z+d[2]);M2.stud(cx,y+hh,cz,C,1-s*.1);M2.G=0}}
   M.M=M.G=0;continue}
  A.L=Math.max(g.light(x,y,z),g.light(x,y+1,z),g.light(x+1,y,z),g.light(x-1,y,z),g.light(x,y,z+1),g.light(x,y,z-1))*15*(k==2||k==19||k==3||k==6?.9:1);
  const rt=(a,b,c,d,e,f)=>{const[p,q]=turn(a,c,r),[s,t]=turn(d,f,r);return[p+cx,b+y,q+cz,s,e,t]};
  if(k==2){A.x=rt; // low edge faces the turn direction
   const s=Math.SQRT1_2,lo=.1,same=(d)=>{const[a,b]=turn(d,0,r);const w=at(x+a,y,z+b);return w==v};const ny=1/Math.hypot(1,1-lo),nz=(1-lo)*ny;
   const st=A.p.length/3,e0=same(-1)?.45:1,e1=same(1)?.45:1;for(const[a,b,c,u,w]of[[-.5,lo,.5,0,0],[.5,lo,.5,1,0],[.5,1,-.5,1,1],[-.5,1,-.5,0,1]])A.v(a,b,c,0,ny,nz,C,w?1:.86,u,w,e0,e1,1,1);for(let q=1;q<5;q++)A.m[A.m.length-q*4+3]=68;A.i.push(st,st+1,st+2,st,st+2,st+3);
   A.quad([-.5,0,.5],[.5,0,.5],[.5,lo,.5],[-.5,lo,.5],[0,0,1],C,1,.25,0);A.quad([.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5],[0,0,-1],C);A.quad([-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-1,0],C);
   if(!same(1)){A.tri([.5,0,.5],[.5,0,-.5],[.5,1,-.5],[1,0,0],C);A.tri([.5,0,.5],[.5,1,-.5],[.5,lo,.5],[1,0,0],C)}if(!same(-1)){A.tri([-.5,0,-.5],[-.5,0,.5],[-.5,1,-.5],[-1,0,0],C);A.tri([-.5,0,.5],[-.5,lo,.5],[-.5,1,-.5],[-1,0,0],C)}}
  else if(k==19){A.x=rt; // high corner at (-x,-z)
   const s=Math.SQRT1_2;A.tri([-.5,0,.5],[.5,0,.5],[-.5,1,-.5],[0,s,s],C);A.tri([.5,0,.5],[.5,0,-.5],[-.5,1,-.5],[s,s,0],C);A.tri([-.5,0,-.5],[-.5,0,.5],[-.5,1,-.5],[-1,0,0],C);A.tri([.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[0,0,-1],C);A.quad([-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-1,0],C)}
  else{A.x=rt;
   if(k==3){A.cyl(0,0,0,.46,.46,1,C,12);if(!at(x,y+1,z))A.stud(0,1,0,C)}
   else if(k==6){A.cyl(0,0,0,.5,.16,.9,C,12);A.cyl(0,.9,0,.16,.13,.1,C,8)}
   else if(k==8||k==9){const o=isOpen(v),t=k==9;const keep=A.x;if(o)A.x=(a,b,c,d,e,f)=>keep(-.5-(c-.4)+.1,b,(a+.5)-.1-.0+(-.5)+.1,-f,e,d);A.box(0,.5,.4,1,1,.2,C,1);if(t){A.G=.35;A.box(0,.55,.4,.5,.42,.24,[190,232,255],0);A.G=0}A.box(.34,t?.06:.94,.4,.13,.13,.36,[255,205,60],0);A.x=keep}
   else if(k==11||k==18){const L=links(g,x,y,z),a=DIR[L[0][0]],b=DIR[L[1][0]];A.x=(p,q,s,d,e,f)=>[p+cx,q+y,s+cz,d,e,f];const wood=[150,98,58],met=[176,184,205];
    if(a[0]==-b[0]&&a[2]==-b[2]){const h0=L[0][1]>0?1:0,h1=L[1][1]>0?1:0;A.shear=(p,s)=>{const t=p*b[0]+s*b[2]+.5;return h0*(1-t)+h1*t};const alongX=a[0]!=0;for(const t of[-.25,.25])alongX?A.box(t,.06,0,.2,.12,.94,wood):A.box(0,.06,t,.94,.12,.2,wood);for(const t of[-.3,.3])alongX?A.box(0,.18,t,1,.12,.1,met,0):A.box(t,.18,0,.1,.12,1,met,0);A.shear=null}
    else{const ox=(a[0]+b[0])*.5,oz=(a[2]+b[2])*.5,a0=Math.atan2(-oz,-ox)-Math.PI/4;for(let j=0;j<5;j++)for(const R of[.2,.8]){const t=a0+(j+.5)/5*Math.PI/2,px=ox+Math.cos(t)*R,pz=oz+Math.sin(t)*R,kx=A.x;A.x=(p,q,s,d,e,f)=>{const c=Math.cos(-t),w=Math.sin(-t);return kx(p*c+s*w+px,q,-p*w+s*c+pz,d*c+f*w,e,-d*w+f*c)};A.box(0,.18,0,.1,.12,R*.34,met,0);if(R==.8&&j%2==0){A.x=(p,q,s,d,e,f)=>{const c=Math.cos(-t),w=Math.sin(-t);return kx(p*c+s*w+ox+Math.cos(t)*.5,q,-p*w+s*c+oz+Math.sin(t)*.5,d*c+f*w,e,-d*w+f*c)};A.box(0,.06,0,.94,.12,.18,wood)}A.x=kx}}}
   else if(k==7){const d=[58,56,84];A.L=210;A.box(0,.07,0,.9,.14,.9,d).box(0,.9,0,.9,.14,.9,d);for(const a of[-.38,.38])for(const b of[-.38,.38])A.box(a,.5,b,.1,.72,.1,d,0);A.G=1;A.box(0,.5,0,.7,.74,.7,C,0);A.G=0;if(!at(x,y+1,z))A.stud(0,.97,0,d)}
   else if(k==20){A.box(0,.25,0,1,.5,1,C).box(0,.75,-.25,1,.5,.5,C);for(const s of[-.25,.25]){A.stud(s,.5,.25,C,1,.15,.1);if(!at(x,y+1,z))A.stud(s,1,-.25,C,1,.15,.1)}}
   else if(k==22){for(const s of[-.34,.34])A.box(s,.5,-.38,.12,1,.14,C);for(const h of[.12,.37,.62,.87])A.box(0,h,-.36,.58,.1,.1,C,0)}
   else if(k==23){A.box(0,.84,0,1,.32,1,C);for(const s of[-1,1])A.box(s*.43,.34,0,.14,.68,1,C).box(s*.3,.61,0,.14,.14,1,C,0);if(!at(x,y+1,z))A.stud(0,1,0,C)}
   else if(k==24){A.box(0,.9,0,1,.2,1,C).box(0,.4,0,.22,.8,.22,C,0).box(0,.05,0,.6,.1,.6,C,0)}
   else if(k==25){A.box(0,.44,0,.72,.14,.72,C).box(0,.82,-.3,.72,.66,.12,C);for(const a of[-.28,.28])for(const b of[-.28,.28])A.box(a,.2,b,.12,.4,.12,C,0)}
   else if(k==26){A.cyl(0,0,0,.48,.48,.34,[58,56,84],14);A.cyl(0,.34,0,.4,.4,.08,C,14);A.cyl(0,.42,0,.2,.2,.02,[255,255,255],12)}
   else if(k==27){A.box(0,.5,0,.1,1,.1,[176,184,205],0);if(g.k(x,y+1,z)!=27){A.box(.36,.7,0,.64,.48,.06,C,0);A.ball(0,1.02,0,.09,.09,.09,[255,205,60],7,5)}}
   else if(k==28){const s=Math.SQRT1_2;A.quad([-.5,0,-.5],[.5,0,-.5],[.5,.9,.5],[-.5,.9,.5],[0,-s,s],C);A.quad([-.5,.9,.5],[.5,.9,.5],[.5,1,.5],[-.5,1,.5],[0,0,1],C,1,.25,0);A.quad([.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5],[0,0,-1],C);A.quad([-.5,1,.5],[.5,1,.5],[.5,1,-.5],[-.5,1,-.5],[0,1,0],C);
    A.tri([.5,0,-.5],[.5,1,-.5],[.5,.9,.5],[1,0,0],C);A.tri([.5,1,-.5],[.5,1,.5],[.5,.9,.5],[1,0,0],C);A.tri([-.5,0,-.5],[-.5,.9,.5],[-.5,1,-.5],[-1,0,0],C);A.tri([-.5,1,-.5],[-.5,.9,.5],[-.5,1,.5],[-1,0,0],C);if(!at(x,y+1,z))A.stud(0,1,0,C)}
   else if(k==29){for(const s of[-.2,.2])A.box(s,.1,0,.18,.18,.86,[120,74,44],0).box(0,.22,s,.86,.18,.18,[138,86,52],0);for(let j=0;j<8;j++){const t=j*.785;A.ball(Math.cos(t)*.44,.07,Math.sin(t)*.44,.12,.1,.12,[112,120,143],6,4)}A.L=210;A.G=1;A.cyl(0,.26,0,.27,.02,.62,[255,132,32],8);A.cyl(.05,.28,.06,.16,.01,.42,[255,214,70],7);A.G=0}
   else if(k==31){A.box(0,.22,0,.84,.44,.84,[58,56,84]);A.box(0,.22,0,.88,.16,.88,C,0);for(const[a,b,h]of[[-.22,-.2,.8],[.22,-.16,.9],[0,.22,.72]]){A.cyl(a,.44,b,.12,.12,h-.44,[251,250,244],8);A.cyl(a,h,b,.15,.01,.2,C,8)}}
   else if(k==12){A.cyl(0,0,0,.05,.05,.42,[60,150,62],6);A.box(.13,.18,0,.22,.05,.12,[86,186,76],0);for(let j=0;j<5;j++){const t=j*1.2566;A.ball(Math.cos(t)*.17,.48,Math.sin(t)*.17,.13,.09,.13,C,7,4)}A.ball(0,.53,0,.1,.08,.1,[255,214,60],7,4)}
   else if(k==13){A.box(0,.3,0,.14,.6,.14,[125,80,48]);A.box(0,.72,.04,.92,.56,.12,[214,164,104]);for(const t of[.84,.72,.6])A.box(t==.6?-.1:0,t,.11,t==.6?.44:.64,.05,.02,[110,68,42],0)}
   else if(k==14){const c=isOpen(v);A.box(0,.28,0,.8,.56,.6,[166,100,52]);if(c){A.box(0,.78,-.34,.8,.44,.2,[190,118,62]);A.G=1;A.ball(0,.58,0,.3,.16,.2,[255,216,70],9,5);A.ball(.1,.72,.04,.1,.12,.1,[90,235,255],7,5);A.G=0}else A.box(0,.67,0,.84,.24,.64,[190,118,62]);A.box(0,.5,.33,.16,.22,.06,[255,205,60],0);for(const s of[-.34,.34])A.box(s,.4,0,.09,.84,.68,[255,190,50],0)}
   else if(k==16){A.x=(p,q,s,d,e,f)=>[p+cx,q+y,s+cz,d,e,f];A.box(0,.45,0,.22,.9,.22,C);for(const[a,,b]of DIR)if([16,1,8].includes(g.k(x+a,y,z+b)))for(const h of[.35,.7])A.box(a*.3,h,b*.3,a?.4:.1,.13,b?.4:.1,C,0)}}
  A.x=null;A.L=0}
 return[A.geo(),W.geo()]}
