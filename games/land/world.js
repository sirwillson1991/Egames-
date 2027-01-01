'use strict';
// The brick world: a grid of cells. Every cell is one number, so a whole world is small enough to save and share.
// bits: kind 0-4, colour 5-8, turn 9-10, open 11
const N=128,H=48,GY=4; // width, height, first level above the grass. Never change these once people have saved worlds.
const K={air:0,brick:1,slope:2,round:3,glass:4,plate:5,cone:6,lamp:7,door:8,doorTop:9,water:10,track:11,flower:12,sign:13,chest:14,rock:15,fence:16,pet:17,cart:18,corner:19,stairs:20,tile:21,ladder:22,arch:23,table:24,chair:25,bounce:26,flag:27,under:28,fire:29,music:30,rocket:31};
const PAL=['#e5303a','#ff8420','#ffc928','#a4d93a','#45b649','#149a8c','#52bdf5','#2a66e0','#8b50de','#ff80c0','#fbfaf4','#b9c0cf','#70788f','#2c2d40','#e6c48a','#8d5935'];
const CN={red:0,orange:1,yellow:2,lime:3,green:4,teal:5,sky:6,blue:7,purple:8,pink:9,white:10,gray:11,dark:12,black:13,tan:14,brown:15};
const cell=(k,c=0,r=0,o=0)=>k|c<<5|r<<9|o<<11,kind=v=>v&31,col=v=>v>>5&15,rot=v=>v>>9&3,isOpen=v=>v>>11&1;
const DIR=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]]; // turn 0 faces +z, then quarter turns
const hash=(x,y=0,z=0)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const FULL=k=>k==1||k==15||k==21||k==30,GLOW=k=>k==7||k==29,THIN=k=>k==0||k==17,SOFT=k=>k==0||k==17||k==10||k==11||k==12||k==18||k==22||k==27||k==29;
const topOf=v=>{const k=kind(v);return SOFT(k)||(k==8||k==9)&&isOpen(v)?0:k==5||k==25||k==26?.5:1};
const turn=(x,z,r)=>r==0?[x,z]:r==1?[z,-x]:r==2?[-x,-z]:[-z,x];
class Grid{
 constructor(n=N,h=H){this.n=n;this.h=h;this.a=new Uint16Array(n*n*h);this.l=new Uint8Array(n*n*h)}
 i(x,y,z){return x+z*this.n+y*this.n*this.n}
 in(x,y,z){return x>=0&&z>=0&&y>=0&&x<this.n&&z<this.n&&y<this.h}
 get(x,y,z){return this.in(x,y,z)?this.a[x+z*this.n+y*this.n*this.n]:0}
 set(x,y,z,v){if(this.in(x,y,z))this.a[this.i(x,y,z)]=v}
 k(x,y,z){return this.get(x,y,z)&31}
 light(x,y,z){return this.in(x,y,z)?this.l[this.i(x,y,z)]:0}
 // lamp light spreads through open cells and fades one step at a time
 flood(){const L=this.l,A=this.a,n=this.n,n2=n*n,q=[];L.fill(0);for(let i=0;i<A.length;i++)if(GLOW(A[i]&31)){L[i]=14;q.push(i)}
  for(let p=0;p<q.length;p++){const i=q[p],v=L[i]-1;if(v<1)continue;const x=i%n,z=(i/n|0)%n,y=i/n2|0;
   for(const[j,ok]of[[i+1,x<n-1],[i-1,x>0],[i+n,z<n-1],[i-n,z>0],[i+n2,y<this.h-1],[i-n2,y>0]])if(ok&&L[j]<v&&!FULL(A[j]&31)){L[j]=v;q.push(j)}}}
 // walk a ray through the cells: first hit and the cell in front of it
 ray(o,d,max=150,hit=k=>!THIN(k)){let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z),t=0,f=[0,0,0];const sx=Math.sign(d.x),sy=Math.sign(d.y),sz=Math.sign(d.z),dx=Math.abs(1/d.x),dy=Math.abs(1/d.y),dz=Math.abs(1/d.z);
  let tx=(sx>0?x+1-o.x:o.x-x)*dx,ty=(sy>0?y+1-o.y:o.y-y)*dy,tz=(sz>0?z+1-o.z:o.z-z)*dz;if(!sx)tx=1e9;if(!sy)ty=1e9;if(!sz)tz=1e9;
  for(let i=0;i<700&&t<max;i++){const v=this.get(x,y,z);if(v&&hit(v&31,v))return{x,y,z,v,f,t};if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=dx;f=[-sx,0,0]}else if(ty<tz){y+=sy;t=ty;ty+=dy;f=[0,-sy,0]}else{z+=sz;t=tz;tz+=dz;f=[0,0,-sz]}}return null}
 top(x,z){for(let y=this.h-1;y>=0;y--)if(topOf(this.get(x,y,z)))return y+1;return 0}
}
// ---- saving and sharing. An edit list is a Map: cell index -> [value, second it was placed].
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function pack(E){const o=[],W=n=>{while(n>=32){o.push(n&31|32);n=Math.floor(n/32)}o.push(n)},S=n=>W(n<0?-n*2-1:n*2);let pi=0,pt=0;const L=[...E].sort((a,b)=>a[0]-b[0]);
 for(let i=0;i<L.length;){const[a,[v,t]]=L[i];let n=1;while(i+n<L.length&&L[i+n][0]==a+n&&L[i+n][1][0]==v&&L[i+n][1][1]==t)n++;W(a-pi);W(v);W(n-1);S(t-pt);pi=a+n;pt=t;i+=n}return o.map(x=>B64[x]).join('')}
function unpack(s){const E=new Map;let p=0,pi=0,pt=0;const W=()=>{let n=0,m=1,b;do{b=B64.indexOf(s[p++]);if(b<0)throw Error('bad save');n+=(b&31)*m;m*=32}while(b&32);return n};
 while(p<s.length){const a=pi+W(),v=W(),n=W()+1,q=W(),t=pt+(q&1?-(q+1)/2:q/2);for(let i=0;i<n;i++)E.set(a+i,[v,t]);pi=a+n;pt=t}return E}
// newest brick wins; a tie goes to E. Gives the same answer on both phones, whichever order they open it.
function merge(e,nate){const M=new Map;for(const[i,x]of nate)M.set(i,[x[0],x[1],'nate']);for(const[i,x]of e){const q=M.get(i);if(!q||x[1]>=q[1])M.set(i,[x[0],x[1],'e'])}return M}
// Worlds from the first, smaller map (80 wide) move to the middle of the big one. Bricks on and around the castle move along with the castle.
function moved(l,i){i=+i;const n=80,x=i%n,z=(i/n|0)%n,y=i/(n*n)|0;return x+24+(z+(l=='start'&&x>=27&&x<=53&&z<37?-1:24))*N+y*N*N}
function bigMap(d){if(!d||typeof d!='object'||d.v===2)return d;const o={...d,v:2,L:{},N:{},H:{}};
 for(const l in d.L||{})try{const m=new Map;for(const[i,q]of unpack(d.L[l]))if(q[0]&&i<80*80*48)m.set(moved(l,i),q);o.L[l]=pack(m)}catch{}
 for(const l in d.N||{}){o.N[l]={};for(const i in d.N[l]||{})o.N[l][moved(l,i)]=d.N[l][i]}for(const h in d.H||{}){const q=d.H[h];if(q)o.H[h]={...q,i:moved(q.l,q.i)}}return o}
if(typeof module=='object')module.exports={Grid,pack,unpack,merge,cell,K,N,H};
