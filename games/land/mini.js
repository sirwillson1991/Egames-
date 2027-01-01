'use strict';
// BricklandMini(THREE, shareE, shareNate): a small brick model of the castle island as it looks right now. Made from world.js and builds.js.
// Returns a THREE.Group, about 24 units wide, ground at y=0, centred on 0,0. Works with null shares. group.userData.dispose() frees it.
window.BricklandMini=(()=>{
// The brick world: a grid of cells. Every cell is one number, so a whole world is small enough to save and share.
// bits: kind 0-4, colour 5-8, turn 9-10, open 11
const N=80,H=48,GY=4; // width, height, first level above the grass. Never change these once people have saved worlds.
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
 ray(o,d,max=90,hit=k=>!THIN(k)){let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z),t=0,f=[0,0,0];const sx=Math.sign(d.x),sy=Math.sign(d.y),sz=Math.sign(d.z),dx=Math.abs(1/d.x),dy=Math.abs(1/d.y),dz=Math.abs(1/d.z);
  let tx=(sx>0?x+1-o.x:o.x-x)*dx,ty=(sy>0?y+1-o.y:o.y-y)*dy,tz=(sz>0?z+1-o.z:o.z-z)*dz;if(!sx)tx=1e9;if(!sy)ty=1e9;if(!sz)tz=1e9;
  for(let i=0;i<420&&t<max;i++){const v=this.get(x,y,z);if(v&&hit(v&31,v))return{x,y,z,v,f,t};if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=dx;f=[-sx,0,0]}else if(ty<tz){y+=sy;t=ty;ty+=dy;f=[0,-sy,0]}else{z+=sz;t=tz;tz+=dz;f=[0,0,-sz]}}return null}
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
// Everything that gets built: the islands, the ready-made builds, the people and the animals.
const c$=n=>typeof n=='string'?CN[n]:n;
// a pen that lays bricks around an origin, turned r quarter turns
class Pen{
 constructor(put,x=0,y=0,z=0,r=0){Object.assign(this,{put,x,y,z,r})}
 b(x,y,z,c='red',k=1,r=0,o=0){const[a,b]=turn(x,z,this.r);this.put(this.x+a,this.y+y,this.z+b,k===0?0:cell(k,c$(c),(r+this.r)%4,o));return this}
 box(x0,y0,z0,x1,y1,z1,c,k=1){for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const q=typeof c=='function'?c(x,y,z):c;if(q!=null)this.b(x,y,z,q,k)}return this}
 shell(x0,y0,z0,x1,y1,z1,c){for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(x==x0||x==x1||z==z0||z==z1){const q=typeof c=='function'?c(x,y,z):c;if(q!=null)this.b(x,y,z,q)}return this}
 blob(x,y,z,a,b,d,c){for(let j=Math.ceil(y-b);j<=y+b;j++)for(let k=Math.ceil(z-d);k<=z+d;k++)for(let i=Math.ceil(x-a);i<=x+a;i++)if(((i-x)/a)**2+((j-y)/b)**2+((k-z)/d)**2<=1){const q=typeof c=='function'?c(i,j,k):c;if(q!=null)this.b(i,j,k,q)}return this}
 // pointed roof with real slopes and corners
 roof(x0,y,z0,x1,z1,c,tip='yellow'){for(;x0<=x1&&z0<=z1;x0++,x1--,z0++,z1--,y++){if(x0==x1&&z0==z1){this.b(x0,y,z0,tip,6);break}
   for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const L=x==x0,R=x==x1,B=z==z0,F=z==z1;if(F&&R)this.b(x,y,z,c,19,0);else if(R&&B)this.b(x,y,z,c,19,1);else if(B&&L)this.b(x,y,z,c,19,2);else if(L&&F)this.b(x,y,z,c,19,3);else if(F)this.b(x,y,z,c,2,0);else if(R)this.b(x,y,z,c,2,1);else if(B)this.b(x,y,z,c,2,2);else if(L)this.b(x,y,z,c,2,3);else this.b(x,y,z,c)}}return this}
 gable(x0,y,z0,x1,z1,c,end){for(let k=0;x0<=x1;x0++,x1--,y++,k++)for(let z=z0;z<=z1;z++){if(x0==x1)this.b(x0,y,z,c,5);else{this.b(x0,y,z,c,2,3);this.b(x1,y,z,c,2,1)}if(z==z0+1||z==z1-1)for(let x=x0+1;x<x1;x++)this.b(x,y,z,end)}return this}
}
const stone=(x,y,z)=>{const h=hash(x>>1,y,z>>1);return h>.86?'dark':h<.12?'white':'gray'};
const KITS={
 tree:{n:'Oak tree',d:3,f(p){p.box(0,0,0,0,3,0,'brown');p.blob(0,5.2,0,2.6,2.3,2.6,(x,y,z)=>hash(x,y,z)>.55?'lime':'green')}},
 pine:{n:'Pine',d:3,f(p){p.box(0,0,0,0,1,0,'brown');for(const[y,r]of[[2,2],[3,2],[4,1],[5,1]])for(let x=-r;x<=r;x++)for(let z=-r;z<=r;z++)if(Math.abs(x)+Math.abs(z)<=r+(y%2?0:r>1?1:0))p.b(x,y,z,y%2?'green':'teal');p.b(0,6,0,'green').b(0,7,0,'green',6)}},
 house:{n:'Cottage',d:5,f(p){const w=(x,y,z)=>(Math.abs(x)==3&&Math.abs(z)==3)?'brown':'tan';p.box(-3,-1,-3,3,-1,3,'brown').shell(-3,0,-3,3,3,3,w).box(-2,0,-2,2,3,2,0,0);p.b(0,0,3,'red',8).b(0,1,3,'red',9).b(0,2,3,'brown');for(const x of[-2,2])p.b(x,1,3,'sky',4).b(x,2,3,'sky',4);for(const z of[-1,1])for(const x of[-3,3])p.b(x,1,z,'sky',4).b(x,2,z,'sky',4);p.b(-2,0,-2,'yellow',7).b(2,0,-2,'pink').gable(-4,4,-4,4,4,'red','tan').box(2,5,-2,2,8,-2,'dark').b(-2,0,4,'pink',12).b(-3,0,4,'yellow',12).b(2,0,4,'purple',12).b(1,2,4,'yellow',7)}},
 tower:{n:'Castle tower',d:5,f(p){p.shell(-2,0,-2,2,9,2,stone).box(-3,10,-3,3,10,3,stone).b(0,0,2,'brown',8).b(0,1,2,'brown',9);for(const[x,z]of[[0,2],[0,-2],[2,0],[-2,0]])p.b(x,5,z,'yellow',7).b(x,8,z,'sky',4);p.roof(-3,11,-3,3,3,'blue')}},
 rainbow:{n:'Rainbow',d:12,f(p){['purple','blue','sky','green','yellow','orange','red'].forEach((c,i)=>{const r=6.5+i;for(let x=-14;x<=14;x++)for(let y=0;y<=14;y++){const q=Math.hypot(x,y);if(q>=r-.5&&q<r+.5)p.b(x,y,0,c)}});for(const s of[-1,1])p.blob(s*9.5,.6,0,4,2.2,2.4,'white')}},
 rocket:{n:'Rocket',d:6,f(p){const d=(y,r,c)=>{for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)if(x*x+z*z<=r*r+.5)p.b(x,y,z,typeof c=='function'?c(x,z):c)};d(0,1,'dark');for(let y=1;y<13;y++)d(y,y<2||y>10?1.5:2,(x,z)=>y==3||y==10?'red':y>5&&y<8&&z>=2&&Math.abs(x)<1?'sky':'white');p.b(0,6,2,'sky',4).b(0,7,2,'sky',4);d(13,1,'red');p.b(0,14,0,'red').b(0,15,0,'yellow',6);for(const[x,z,r]of[[1,0,1],[-1,0,3],[0,1,0],[0,-1,2]]){p.box(Math.min(x*3,x*3),1,z*3,x*3,3,z*3,'red').b(x*3,4,z*3,'red',2,r).b(x*4,0,z*4,'red').b(x*4,1,z*4,'red',2,r).b(x*3,0,z*3,'red')}}},
 ship:{n:'Pirate ship',d:9,f(p){for(let z=-8;z<=8;z++){const w=z>4?8-z:z<-6?3:3+(z>2?0:0);for(let y=0;y<4;y++){const q=Math.max(0,Math.min(3,w-(y<1?1:0)));for(let x=-q;x<=q;x++)if(y==0||y==2||Math.abs(x)==q||z==-8)p.b(x,y,z,y==3?'red':y==2&&Math.abs(x)<q?'tan':'brown')}}
   p.box(-3,4,-8,3,4,-5,'brown').box(-3,5,-8,3,5,-8,'red').b(-3,5,-5,'yellow',7).b(3,5,-5,'yellow',7).b(0,4,8,'yellow').b(0,5,9,'yellow',2,0);for(const[z,h]of[[1,15],[-4,12]]){p.box(0,3,z,0,h,z,'brown');const w=h>13?5:4;for(let y=6;y<h-1;y++)for(let x=-w;x<=w;x++)p.b(x,y,z+(y>7&&y<h-3?2:1),(y-6)%4<2?'white':'red');p.b(0,h+1,z,'black').b(1,h+1,z,'black').b(2,h+1,z,'black').b(0,h,z,'black').b(1,h,z,'white').b(2,h,z,'black')}for(const z of[-2,1,3])for(const x of[-4,4])if(Math.abs(z)<4)p.b(x,2,z,'black',3)}},
 dragon:{n:'Dragon',d:10,f(p){const red=(x,y,z)=>'red';
   for(const s of[-1,1])for(let x=2;x<=11;x++){const t=(x-2)/9,top=Math.round(5+Math.sin(t*2.2)*6.2),fin=[5,4,5,7,6,5,6,5,3,1][x-2],z=-1-Math.round(t*3);for(let y=top-fin;y<=top;y++)p.b(s*x,y,z,y==top||[5,8].includes(x)?'red':y==top-fin?'yellow':'orange');if(x<11)p.b(s*x,top+1,z,'red',2,s>0?1:3)}
   [[0,2.4,-3.4,1.9],[1,1.8,-5.2,1.6],[3,1.4,-6.4,1.4],[5,1.2,-6.6,1.2],[7,1.4,-5.8,1.05],[8,2.2,-4.6,1],[8,3.4,-4,1]].forEach(([x,y,z,r])=>p.blob(x,y,z,r,r,r,red));p.b(8,5,-4,'yellow',6).b(9,4,-4,'yellow').b(7,4,-4,'yellow');
   p.blob(0,3.2,0,2.7,2.8,3.6,(x,y,z)=>z>1.6&&Math.abs(x)<2&&y<5?(y%2?'yellow':'orange'):'red');for(const s of[-1,1]){p.blob(s*2.6,1.6,1.6,1.3,1.8,1.7,red).blob(s*2.6,0,3,1.1,.6,1.2,'red').b(s*2,0,4,'white',5).b(s*3,0,4,'white',5)}
   [[0,5.8,2.4,1.9],[0,7.2,3.2,1.6],[0,8.6,3.6,1.5]].forEach(([x,y,z,r])=>p.blob(x,y,z,r,r,r,(a,b,d)=>d>z+.7&&Math.abs(a)<2?(b%2?'yellow':'orange'):'red'));
   p.box(-2,9,2,2,12,6,'red').box(-2,9,7,2,10,9,'red').box(-2,8,5,2,8,8,'orange').b(-2,8,9,'white').b(2,8,9,'white').b(-1,10,9,'black').b(1,10,9,'black').box(-1,8,9,1,8,9,'yellow',4);
   for(const s of[-1,1])p.b(s*2,11,7,'white').b(s,11,7,'black').b(s*2,12,7,'red',2,0).b(s,12,7,'red',2,0).b(s*2,13,3,'tan').b(s*2,14,2,'tan',3).b(s*2,15,2,'tan',6).b(s*3,11,3,'orange').b(s*3,12,2,'orange',6).b(s*3,10,3,'red');
   p.b(0,13,6,'yellow',6).b(0,13,4,'yellow',6).b(0,12,1,'yellow',6);for(const[y,z]of[[9,1],[7,0],[6,-2],[5,-4]])p.b(0,y,z,'yellow',6);
   p.box(-1,8,10,1,8,10,'yellow',4).box(-1,7,11,1,8,12,'orange',4).b(0,7,11,'yellow',7).b(0,8,13,'red',4).b(-1,7,13,'red',4).b(1,8,13,'orange',4).b(0,7,14,'red',4)}},
 palm:{n:'Palm tree',f(p){const X=[0,0,0,1,1,2,2];X.forEach((x,y)=>p.b(x,y,0,'brown',3));p.b(1,2,0,'brown',3).b(2,4,0,'brown',3);p.b(2,7,0,'green').b(1,6,0,'brown',3).b(3,6,0,'brown',3);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(let i=1;i<5;i++)p.b(2+a*i,i<3?7:i<4?6:5,b*i,i%2?'green':'lime',i>3?6:1);for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])p.b(2+a,7,b,'lime').b(2+a*2,6,b*2,'green')}},
 wall:{n:'Castle wall',f(p){p.box(-5,0,0,5,4,0,stone).box(-5,0,-1,5,3,-1,stone).box(-1,0,-1,1,2,0,0,0).b(-1,2,0,'gray',28,1).b(1,2,0,'gray',28,3);for(let x=-5;x<=5;x+=2)p.b(x,5,0,'gray');for(const x of[-3,3])p.b(x,2,0,'sky',4).b(x,4,-1,'yellow',7)}},
 snowman:{n:'Snowman',f(p){p.blob(0,1.6,0,2.5,2.2,2.5,'white').blob(0,5,0,1.9,1.8,1.9,'white').blob(0,7.7,0,1.5,1.4,1.5,'white');p.b(0,8,2,'orange',3).b(-1,9,1,'black').b(1,9,1,'black').box(-1,6,-1,1,6,1,'red').b(1,6,2,'red').b(1,5,2,'red').b(0,5,2,'black',3).b(0,2,3,'black',3);p.box(-2,9,-2,2,9,2,(x,y,z)=>Math.hypot(x,z)<2.1&&z<2?'black':null).box(-1,10,-1,1,11,1,'black').b(-2,5,0,'brown',16).b(-3,6,0,'brown',16).b(2,5,0,'brown',16).b(3,6,0,'brown',16)}},
 igloo:{n:'Igloo',f(p){for(let y=0;y<5;y++)for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const q=Math.hypot(x,y*1.05,z);if(q<4.6&&q>=3.5)p.b(x,y,z,(x+y+z)%3?'white':'sky')}p.box(-1,0,3,1,1,6,'white').box(-1,2,4,1,2,6,'white').box(0,0,3,0,1,6,0,0).b(0,3,0,'yellow',7).b(-2,0,-1,'red',5).b(-2,0,0,'red',5).b(2,0,-1,'brown',24)}},
 barn:{n:'Barn',f(p){p.shell(-4,0,-5,4,4,5,(x,y,z)=>Math.abs(x)==4&&Math.abs(z)==5?'white':'red').box(-1,0,5,1,2,5,0,0).b(-2,3,5,'white').box(-2,3,5,2,3,5,'white').box(-2,0,5,-2,2,5,'white').box(2,0,5,2,2,5,'white');for(const z of[-3,0,3])for(const x of[-4,4])p.b(x,2,z,'white',4);p.gable(-5,5,-6,5,6,'dark','red').b(0,6,5,'yellow',7).b(0,7,-5,'white',4);p.box(-3,0,-4,-2,1,-3,'yellow').b(-3,2,-4,'yellow').box(2,0,-4,3,0,-2,'yellow').b(0,0,-4,'brown',14)}},
 bridge:{n:'Big bridge',f(p){for(let x=-9;x<=9;x++){const y=Math.round(3.4*Math.cos(x/9*1.45)),u=Math.round(3.4*Math.cos((Math.abs(x)+1)/9*1.45));p.box(x,y,-1,x,y,1,Math.abs(x)%3?'tan':'brown');for(const z of[-2,2]){p.b(x,y,z,'gray');p.b(x,y+1,z,x%3?'brown':'gray',x%3?16:1);if(x%3==0)p.b(x,y+2,z,'yellow',7)}if(y>1&&Math.abs(x)%6==3)p.box(x,-1,-1,x,y-1,1,stone);if(u<y)p.b(x,y-1,-2,'gray').b(x,y-1,2,'gray')}}},
 windmill:{n:'Windmill',f(p){for(let y=0;y<11;y++){const q=y<4?3:y<8?2.6:2.2;for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const d=Math.hypot(x,z);if(d<q+.45&&d>=q-.75)p.b(x,y,z,y%4==3?'tan':'white')}}p.b(0,0,3,'red',8).b(0,1,3,'red',9).b(0,5,3,'sky',4).b(0,5,2,'yellow',7);p.box(-2,11,-2,2,11,2,'brown').roof(-3,12,-3,3,3,'red').box(0,9,3,0,9,4,'dark');for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])for(let i=1;i<7;i++){p.b(a*i,9+b*i,4,'brown');if(i>1)p.b(a*i-a*b,9+b*i+1*0,4,'white').b(a*i,9+b*i-b*a*a,4,i>2?'white':'brown')}p.b(0,9,5,'yellow',3)}},
 light:{n:'Lighthouse',f(p){p.blob(0,-.6,0,5,1.8,5,'dark');for(let y=0;y<15;y++){const q=y<5?2.6:2.1;for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const d=Math.hypot(x,z);if(d<q+.3&&d>=q-.8)p.b(x,y,z,(y/3|0)%2?'white':'red')}}p.box(0,0,1,0,1,4,0,0).b(0,0,2,'blue',8).b(0,1,2,'blue',9).b(0,7,2,'sky',4).b(0,12,2,'sky',4);for(let y=0;y<15;y++)p.b(0,y,-1,'gray',22);p.box(-3,15,-3,3,15,3,(x,y,z)=>Math.hypot(x,z)<3.4&&!(x==0&&z==-1)?'dark':null);for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const d=Math.hypot(a,b);if(d<3.4&&d>2.7)p.b(a,16,b,'white',16)}for(let y=16;y<19;y++)for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])p.b(a,y,b,'dark',3);p.box(0,16,0,0,18,0,'yellow',7).roof(-2,19,-2,2,2,'red')}},
 treehouse:{n:'Treehouse',f(p){p.box(-1,0,-1,0,10,0,'brown').box(-2,0,-1,-2,1,0,'brown').box(1,0,0,1,0,0,'brown');p.box(-4,7,-4,4,7,4,(x,y,z)=>x==0&&z==4?null:'tan');for(let y=0;y<7;y++)p.b(2,y,1,'brown',22);p.b(2,7,1,'brown',22);for(let x=-4;x<=4;x++)for(const z of[-4,4])p.b(x,8,z,'brown',16);for(let z=-3;z<=3;z++)for(const x of[-4,4])p.b(x,8,z,'brown',16);p.shell(-3,8,-3,0,10,2,(x,y,z)=>y==9&&(z==0||x==-2)?null:'orange').b(-2,9,2,'sky',4).b(-3,9,0,'sky',4).b(0,8,1,'green',8).b(0,9,1,'green',9).b(0,9,0,'orange').b(3,8,3,'yellow',7).gable(-4,11,-4,1,3,'green','orange');p.blob(1,14.5,-1,4.6,3.2,4.4,(x,y,z)=>hash(x,y,z)>.55?'lime':'green').blob(-4,13.5,-3,2.4,2,2.4,'green')}},
 cake:{n:'Giant cake',f(p){const d=(y,r,c)=>{for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++)if(Math.hypot(x,z)<r+.3)p.b(x,y,z,typeof c=='function'?c(x,z):c)};d(0,6,'white');for(let y=1;y<4;y++)d(y,5,y==2?'pink':'brown');d(4,5,'pink');for(let y=5;y<7;y++)d(y,3,y==6?'pink':'brown');for(let i=0;i<12;i++){const a=i*.5236;p.b(Math.round(Math.cos(a)*5),3,Math.round(Math.sin(a)*5),'pink').b(Math.round(Math.cos(a)*4.4),5,Math.round(Math.sin(a)*4.4),['red','yellow','sky'][i%3],3)}for(const[x,z,c]of[[0,0,'sky'],[2,0,'yellow'],[-2,0,'lime'],[0,2,'purple'],[0,-2,'orange']])p.b(x,7,z,c,3).b(x,8,z,c,3).b(x,9,z,'yellow',7)}},
 robot:{n:'Giant robot',f(p){for(const s of[-1,1])p.box(s*2-(s>0?0:1),0,-1,s*2+(s>0?1:0),0,2,'dark').box(s*2,1,0,s*2,5,0,'gray').b(s*2,3,0,'orange').b(s*2,3,1,'orange',3);p.box(-3,6,-1,3,12,2,(x,y,z)=>y==6?'dark':Math.abs(x)==3?'blue':'sky').box(-1,8,3,1,10,3,'dark').b(0,9,3,'yellow',7).b(-1,10,3,'red',7).b(1,10,3,'lime',7);for(const s of[-1,1])p.box(s*4,11,0,s*5,12,1,'orange').box(s*5,7,0,s*5,10,1,'gray').box(s*5,5,0,s*5,6,1,'orange').b(s*5,4,1,'dark');p.box(0,13,0,0,13,1,'gray').box(-2,14,-1,2,17,2,'gray').b(-1,16,3,'yellow',7).b(1,16,3,'yellow',7).box(-1,14,3,1,14,3,'black').b(-3,16,0,'orange').b(3,16,0,'orange').box(0,18,0,0,19,0,'dark',16).b(0,20,0,'red',7)}},
 goal:{n:'Soccer goal',f(p){p.box(-5,0,0,-5,4,0,'white').box(5,0,0,5,4,0,'white').box(-5,5,0,5,5,0,'white');for(let x=-5;x<=5;x++)for(let y=0;y<5;y++)p.b(x,y,-3,'white',16);for(const x of[-5,5])for(let y=0;y<5;y++)for(const z of[-2,-1])if(y<4)p.b(x,y,z,'white',16);for(let x=-5;x<=5;x++)p.b(x,5,-1,'white',5).b(x,5,-2,'white',5).b(x,5,-3,'white',5);p.blob(2,1,5,1.8,1.8,1.8,(x,y,z)=>{const e=(x!=2)+(y!=1)+(z!=5);return e==1?'black':'white'})}},
 coaster:{n:'Roller coaster',f(p){const W=[[-8,-5],[8,-5],[8,5],[-8,5]],L=[];for(let i=0;i<4;i++){let[x,z]=W[i];const[a,b]=W[(i+1)%4],dx=Math.sign(a-x),dz=Math.sign(b-z);while(x!=a||z!=b){L.push([x,z]);x+=dx;z+=dz}}
   L.forEach(([x,z],i)=>{const h=z==-5?Math.max(0,Math.min(7,Math.min(x+7,7-x))):z==5?[0,1,2,1,0,1,2,3,2,1,0,1,2,1,0][Math.max(0,Math.min(14,x+7))]:0;for(let y=0;y<h;y++)if(y==h-1||x%3==0)p.b(x,y,z,y==h-1?'purple':'white',y==h-1?1:3);p.b(x,h,z,0,x==-8&&z==0?18:11,1)})}}
};
const LANDS={
 meadow:{n:'Meadow',g:['green','lime'],dirt:'brown',path:'tan'},snow:{n:'Frosty',g:['white','white'],dirt:'sky',path:'gray'},candy:{n:'Candy',g:['pink','pink'],dirt:'brown',path:'white'},moon:{n:'Moon',g:['gray','gray'],dirt:'dark',path:'dark'}};
const MID=39.5,rim=(x,z,R=36)=>{const a=Math.atan2(z-MID,x-MID);return Math.hypot(x-MID,z-MID)<R+Math.sin(a*3+1)*1+Math.sin(a*7)*.7};
const POND=(x,z)=>Math.hypot(x-54.5,(z-41)*.95)<5.4||x>=58&&Math.abs(z-41.5)<1.6;
const rim0=rim;
// a lumpy hill: how many bricks above the grass
const hill=(x,z,cx,cz,r,h)=>{const d=Math.hypot(x-cx,z-cz)/r+ (hash(x>>1,3,z>>1)-.5)*.16;return d<1?Math.round(h*(1-d*d)):0};
// the plain island: grass on dirt, a pond with a river, and a hill in the back corner. Saved worlds sit on top of this, so it must never change.
function blank(g,land='meadow',pond=1){const L=LANDS[land];g.a.fill(0);for(let x=0;x<N;x++)for(let z=0;z<N;z++)if(rim(x,z)){g.set(x,0,z,cell(15));const w=pond&&POND(x,z),G=cell(1,CN[L.g[hash(x>>2,5,z>>2)>.86?1:0]]);g.set(x,1,z,cell(1,CN[L.dirt]));g.set(x,2,z,cell(1,CN[w?'tan':L.dirt]));g.set(x,3,z,w?land=='snow'?cell(21,CN.sky):cell(10):G);
  if(rim(x,z,34.5)){const t=land=='start2'?0:Math.max(hill(x,z,19,20,10.5,land=='moon'?7:12),hill(x,z,28,13,7,land=='moon'?4:7));for(let y=0;y<t;y++)g.set(x,GY+y,z,y==t-1?(y>8&&land!='candy'?cell(1,CN.white):G):y>t-3?cell(1,CN[L.dirt]):cell(1,hash(x>>1,y,z>>1)>.6?CN.dark:CN.gray))}}
 const P=(x,z,r=0)=>new Pen((a,b,c,v)=>{if(rim(a,c))g.set(a,b,c,v)},x,g.top(x,z)||GY,z,r),on=(x,z)=>g.k(x,3,z)==1&&!POND(x,z);
 if(land=='meadow'){for(const[x,z]of[[12,48],[16,54],[10,40],[66,26],[60,64]])KITS.tree.f(P(x,z));for(const[x,z]of[[28,9],[36,8],[62,20]])KITS.pine.f(P(x,z));for(let i=0;i<70;i++){const x=6+hash(i,1)*68|0,z=6+hash(i,2)*68|0;if(rim(x,z,34)&&on(x,z)&&g.top(x,z)==GY)g.set(x,GY,z,cell(12,[9,2,8,0,10,1][i%6]))}}
 if(land=='snow'){for(const[x,z]of[[12,46],[15,52],[9,40],[35,8],[62,18],[67,26],[58,66],[64,60],[24,66],[20,62],[31,70]])KITS.pine.f(P(x,z));KITS.snowman.f(P(30,52));KITS.igloo.f(P(60,54))}
 if(land=='candy'){for(const[x,z,c]of[[12,46,'red'],[66,24,'purple'],[60,64,'sky'],[22,64,'orange'],[40,8,'lime']]){const p=P(x,z);p.box(0,0,0,0,5,0,'white',3).blob(0,8,0,2.9,2.9,.7,(a,b)=>(Math.round(Math.hypot(a,b-8))&1)?'white':c)}for(const[x,z]of[[14,56],[64,56],[30,66],[52,66],[60,18]]){const p=P(x,z);for(let y=0;y<8;y++)p.b(0,y,0,y%2?'red':'white',3);p.b(1,8,0,'red').b(0,8,0,'white').b(2,8,0,'white').b(2,7,0,'red',3)}for(let i=0;i<50;i++){const x=6+hash(i,1)*68|0,z=6+hash(i,2)*68|0;if(rim(x,z,34)&&on(x,z)&&g.top(x,z)==GY)g.set(x,GY,z,cell(3,[0,2,6,8,3,1][i%6]))}}
 if(land=='moon'){for(const[x,z,r]of[[58,24,6],[22,54,5],[56,58,7],[40,64,4],[62,42,4]])for(let a=-r-1;a<=r+1;a++)for(let b=-r-1;b<=r+1;b++){const d=Math.hypot(a,b);if(!rim(x+a,z+b,35))continue;if(d<r-.6){g.set(x+a,3,z+b,0);if(d<r-2.4)g.set(x+a,2,z+b,cell(1,CN.dark))}else if(d<r+.6)g.set(x+a,4,z+b,cell(1,CN.gray))}const p=P(40,40);p.b(0,0,0,'white',27).b(0,1,0,'white',27).b(0,2,0,'red',27)}}
function castle(p){ // about 22 wide, front gate faces +z
 p.shell(-9,0,-5,9,5,6,stone);for(let x=-9;x<=9;x+=2)p.b(x,6,6,'gray').b(x,6,-5,'gray');for(let z=-5;z<=6;z+=2)p.b(-9,6,z,'gray').b(9,6,z,'gray');
 p.box(-2,0,6,1,3,6,0,0).box(-4,0,7,-3,6,7,stone).box(2,0,7,3,6,7,stone).box(-4,6,7,3,7,7,stone).b(-3,4,7,'yellow',7).b(2,4,7,'yellow',7);for(const x of[-4,-2,1,3])p.b(x,8,7,'gray');p.box(-2,5,7,1,5,7,'brown').b(-2,4,7,'brown').b(1,4,7,'brown');
 const tw=(x,z,h,c)=>{p.shell(x-2,0,z-2,x+2,h,z+2,stone).box(x-3,h+1,z-3,x+3,h+1,z+3,stone);for(const[a,b]of[[0,2],[2,0],[-2,0],[0,-2]])p.b(x+a,h-2,z+b,'yellow',7).b(x+a,4,z+b,'sky',4).b(x+a,5,z+b,'sky',4);if(c)p.roof(x-3,h+2,z-3,x+3,z+3,c);else for(let i=-3;i<=3;i+=2)p.b(x+i,h+2,z-3,'gray').b(x+i,h+2,z+3,'gray').b(x-3,h+2,z+i,'gray').b(x+3,h+2,z+i,'gray')};
 tw(-10,6,9,'blue');tw(10,6,9,null);tw(-10,-6,11,'red');tw(10,-6,11,'red');
 p.shell(-4,0,-8,4,13,0,stone).box(-5,14,-9,5,14,1,stone).roof(-5,15,-9,5,1,'blue');for(const y of[4,9])for(const x of[-2,2])p.b(x,y,0,'sky',4).b(x,y+1,0,'sky',4);p.b(0,11,0,'yellow',7).b(0,0,0,'red',8).b(0,1,0,'red',9).b(0,7,0,'yellow',7);p.box(-1,2,1,1,2,1,'red',5);
 for(const x of[-7,7]){p.box(x,1,7,x,4,7,'red').b(x,2,7,'yellow')}}
function starter(G){blank(G);const O=12,rim=(x,z,R)=>rim0(x+O,z+O,R&&R+11),g={set:(x,y,z,v)=>G.set(x+O,y,z+O,v),get:(x,y,z)=>G.get(x+O,y,z+O),k:(x,y,z)=>G.k(x+O,y,z+O)},put=(x,y,z,v)=>g.set(x,y,z,v),P=(x,z,r=0,y=GY)=>new Pen(put,x,y,z,r),path=(x,z)=>{for(const a of[0,1])if(rim(x+a,z)&&g.k(x+a,3,z)==1)g.set(x+a,3,z,cell(1,CN.tan))};
 for(let z=20;z<37;z++)path(27,z);for(let z=20;z<37;z++)path(26,z);for(let x=11;x<27;x++){path(x,33);path(x,34)}for(let z=29;z<34;z++)path(11,z);for(let x=28;x<38;x++){path(x,29);path(x,30)}
 castle(P(28,14));KITS.house.f(P(11,25));
 for(const[x,z]of[[1,36],[15,38],[-3,42],[3,46],[9,50],[22,56],[32,58],[39,40],[49,21]])KITS.tree.f(P(x,z));for(const[x,z]of[[43,9],[47,14],[5,31],[46,38],[50,6],[36,0],[-4,26],[-1,20]])KITS.pine.f(P(x,z));
 // mine cart loop that climbs a brick bridge
 const loop=[];const W=[[19,46],[36,46],[36,40],[19,40]];for(let i=0;i<4;i++){let[x,z]=W[i];const[a,b]=W[(i+1)%4],dx=Math.sign(a-x),dz=Math.sign(b-z);while(x!=a||z!=b){loop.push([x,z]);x+=dx;z+=dz}}
 loop.forEach(([x,z],i)=>{let h=0;if(z==46)h=Math.max(0,Math.min(4,Math.min(x-20,35-x)));const y=GY+h;if(!g.k(x,3,z))g.set(x,3,z,cell(1,CN.green));for(let q=GY;q<y;q++)g.set(x,q,z,q==y-1?cell(1,CN.orange):(x%4==0?cell(1,CN.brown):0));g.set(x,y,z,cell(x==27&&z==40?18:11,8,1))});
 P(0,0).b(24,0,38,'tan',13,0).b(33,0,38,'yellow',7);for(const[x,z]of[[25,22],[30,22],[25,28],[30,28],[25,35],[30,35]])P(x,z).b(0,0,0,'dark',16).b(0,1,0,'yellow',7);
 // dock and a boat-sized gap of water
 P(37,29).box(0,-1,0,3,-1,1,'brown').b(0,0,2,'brown',16).b(3,0,2,'brown',16).b(3,0,-1,'brown',16);
 const F=['pink','yellow','purple','red','white','orange'];for(let i=0;i<46;i++){const x=6+hash(i,1)*44|0,z=6+hash(i,2)*42|0;if(g.get(x,3,z)==cell(1,4)||g.get(x,3,z)==cell(1,3))if(!g.get(x,4,z)&&rim(x,z,23))g.set(x,4,z,cell(12,CN[F[i%6]]))}
 g.set(18,4,28,cell(17,0));g.set(20,4,30,cell(17,0));g.set(33,4,34,cell(17,1));g.set(22,4,26,cell(17,2));g.set(43,4,22,cell(14));
 // the farm in the front corner
 const B=new Pen((x,y,z,v)=>G.set(x,y,z,v),62,GY,57,3);KITS.barn.f(B);for(let x=46;x<=56;x++)for(const z of[60,70])if(G.k(x,3,z)==1)G.set(x,GY,z,cell(16,10));for(let z=61;z<70;z++)for(const x of[46,56])if(z!=65)G.set(x,GY,z,cell(16,10));
 for(let x=48;x<55;x++)for(let z=62;z<69;z+=2){G.set(x,3,z,cell(1,CN.brown));G.set(x,GY,z,cell(12,x%3?CN.yellow:CN.orange))}
 for(const[x,z,t]of[[51,58,2],[54,58,3],[49,58,3],[52,57,0]])G.set(x,GY,z,cell(17,t));
 // a footbridge over the river, and a cave in the hill with something inside
 for(let z=38;z<=45;z++){const y=z==38||z==45?0:1;for(const x of[65,66,67]){if(y)G.set(x,GY+y-1,z,cell(y&&(z==39||z==44)?1:5,CN.brown));}}for(const z of[39,41,42,44])for(const x of[65,67])G.set(x,GY+(z==39||z==44?1:0),z,cell(16,CN.brown));
 for(let z=18;z<32;z++)for(const x of[19,20])for(const y of[0,1,2])G.set(x,GY+y,z,0);for(let x=17;x<=22;x++)for(let z=17;z<=20;z++)for(let y=0;y<4;y++)G.set(x,GY+y,z,0);G.set(17,GY+1,17,cell(7,CN.orange));G.set(22,GY+1,20,cell(7,CN.orange));G.set(20,GY,17,cell(14));
 // empty plots with a sign: room on purpose
 for(const[x0,z0,w]of[[58,20,10],[22,62,9]]){for(let i=0;i<=w;i++)for(const[a,b]of[[i,0],[i,w],[0,i],[w,i]])if(G.k(x0+a,3,z0+b)==1)G.set(x0+a,3,z0+b,cell(1,CN.tan))}}

const ok=(d,l)=>{try{return typeof d?.L?.[l]=='string'?unpack(d.L[l]):new Map}catch{return new Map}};
return(THREE,se,sn,land='start')=>{const g=new Grid;land=='start'?starter(g):blank(g,land,land!='moon');const c=[se?.C?.[land],sn?.C?.[land]].filter(Array.isArray).sort((a,b)=>b[0]-a[0])[0],cut=c?c[1]:0;
 for(const[i,x]of merge(ok(se,land),ok(sn,land)))if(x[1]>=cut&&i<g.a.length)g.a[i]=x[0];
 // two cells of the world become one small brick, and only bricks that can be seen are kept
 const Q=2,M=Math.floor(N/Q),Y0=2,HH=Math.ceil((H-Y0)/Q),D=new Int8Array(M*M*HH).fill(-1),at=(x,y,z)=>x<0||z<0||y<0||x>=M||z>=M||y>=HH?-1:D[x+z*M+y*M*M];
 const SK=k=>k==0||k==17||k==18||k==12||k==13||k==22||k==27;
 for(let y=0;y<HH;y++)for(let z=0;z<M;z++)for(let x=0;x<M;x++){const n={};let t=0;for(let b=Q-1;b>=0;b--)for(let c=0;c<Q;c++)for(let a=0;a<Q;a++){const v=g.get(x*Q+a,Y0+y*Q+b,z*Q+c),k=v&31;if(SK(k))continue;const q=k==10?16:k==7||k==29?17:k==4?18:k==15?12:k==11?13:col(v);n[q]=(n[q]||0)+1+b*(y?.4:5);t++}
  if(t>=2){let b=-1;for(const q in n)if(b<0||n[q]*(q==17?3:1)>n[b]*(b==17?3:1))b=+q;D[x+z*M+y*M*M]=b}}
 const P=[...PAL,'#3aa8f0','#ffd257','#8fd8ff'].map(h=>new THREE.Color(h)),L=[];for(let y=0;y<HH;y++)for(let z=0;z<M;z++)for(let x=0;x<M;x++){const q=at(x,y,z);if(q<0)continue;if(y&&at(x+1,y,z)>=0&&at(x-1,y,z)>=0&&at(x,y,z+1)>=0&&at(x,y,z-1)>=0&&at(x,y+1,z)>=0)continue;if(!y&&at(x,1,z)>=0&&at(x+1,0,z)>=0&&at(x-1,0,z)>=0&&at(x,0,z+1)>=0&&at(x,0,z-1)>=0)continue;L.push([x,y,z,q,at(x,y+1,z)<0])}
 const S=24/M,G=new THREE.Group,mat=new THREE.MeshLambertMaterial(),box=new THREE.BoxGeometry(S*.97,S*.97,S*.97),stud=new THREE.CylinderGeometry(S*.3,S*.3,S*.2,8),tops=L.filter(q=>q[4]&&q[3]!=16),B=new THREE.InstancedMesh(box,mat,L.length),T=new THREE.InstancedMesh(stud,mat,tops.length),m=new THREE.Matrix4,cc=new THREE.Color;
 const put=(I,i,[x,y,z,q],dy)=>{m.makeTranslation((x-(M-1)/2)*S,(y-.5)*S+dy,(z-(M-1)/2)*S);I.setMatrixAt(i,m);I.setColorAt(i,cc.copy(P[q]).multiplyScalar(.94+hash(x,y,z)*.1))};
 L.forEach((q,i)=>put(B,i,q,q[3]==16?-.12*S:0));tops.forEach((q,i)=>put(T,i,q,S*.57));B.frustumCulled=T.frustumCulled=false;B.castShadow=B.receiveShadow=T.receiveShadow=true;G.add(B,T);G.userData={bricks:L.length,dispose(){box.dispose();stud.dispose();mat.dispose();B.dispose();T.dispose()}};return G}
})();
