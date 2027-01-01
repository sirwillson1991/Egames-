// Brick builder: every island is a list of bricks. Each "channel" is a group that fills up with its own progress.
const hash=(x,y=0,z=0)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
class Build{
 constructor(){this.list=[];this.occ=new Set;this.ch='base';this.st=0}
 to(ch,st=0){this.ch=ch;this.st=st;return this}
 add(x,y,z,w,h,d,c,o={}){this.list.push({x,y,z,w,h,d,c,ch:this.ch,st:this.st,mat:o.glow?'glow':o.clear?'clear':'solid',stud:o.stud!==0,r:hash(x,y,z)});
  if(!o.clear&&h>=1)for(let i=0;i<w;i++)for(let j=0;j<d;j++)this.occ.add((x+i)+','+Math.round(y)+','+(z+j));return this}
 // solid-looking block made of staggered bricks; hidden insides are skipped
 wall(x,y,z,w,h,d,c,o={}){const col=(a,b,e)=>typeof c=='function'?c(a,b,e):c;
  for(let k=0;k<h;k++)for(let j=0;j<d;j++){const inner=j>0&&j<d-1&&k<h-1;if(inner){this.add(x,y+k,z+j,1,1,1,col(x,y+k,z+j),o);if(w>1)this.add(x+w-1,y+k,z+j,1,1,1,col(x+w-1,y+k,z+j),o);continue}
   let i=0,first=1;while(i<w){let n=first&&(k+j)%2?1:[2,3,2][(i+k+j)%3];first=0;n=Math.min(n,w-i);this.add(x+i,y+k,z+j,n,1,1,col(x+i,y+k,z+j),o);i+=n}}return this}
 pyramid(x,y,z,s,c,tip){let k=0;for(;s>0;s-=2,k++)this.wall(x+k,y+k,z+k,s,1,s,c);if(tip)this.add(x+k-1,y+k,z+k-1,1,1,1,tip,{glow:1});return this}
 tower(x,y,z,s,h,c,roof,tip){this.wall(x,y,z,s,h,s,c);if(roof)this.pyramid(x-1,y+h,z-1,s+2,roof,tip);else for(let i=0;i<s;i+=2){this.add(x+i,y+h,z,1,1,1,c);this.add(x+i,y+h,z+s-1,1,1,1,c);this.add(x,y+h,z+i,1,1,1,c);this.add(x+s-1,y+h,z+i,1,1,1,c)}return this}
 tree(x,z,h,c,c2=c){this.wall(x,0,z,1,h,1,'#7b4b2a');this.add(x-1,h,z-1,2,1,3,c).add(x+1,h,z-1,1,1,3,c2).add(x-1,h,z+2,2,1,1,c2).add(x-1,h+1,z-1,3,1,2,c2).add(x-1,h+1,z+1,3,1,1,c).add(x,h+2,z-1,1,1,2,c).add(x-1,h+2,z,1,1,1,c2);return this}
 pine(x,z,h,c){this.wall(x,0,z,1,1,1,'#7b4b2a');for(let k=0;k<h;k++){const b=(h-k)%3;if(k==h-1)this.add(x,1+k,z,1,1,1,c);else if(k<h-3&&b!=1)this.add(x-1,1+k,z-1,3,1,1,c).add(x-1,1+k,z,3,1,1,shade(c,.1)).add(x-1,1+k,z+1,3,1,1,c);else this.add(x-1,1+k,z,3,1,1,c).add(x,1+k,z-1,1,1,1,c).add(x,1+k,z+1,1,1,1,shade(c,.1))}return this}
 lamp(x,z,h=3,c='#ffd24a'){this.wall(x,0,z,1,h,1,'#3b3550');this.add(x,h,z,1,1,1,c,{glow:1});return this}
 // cover an area with the biggest plates that fit; kind(x,z) gives a colour or null
 tiles(y,kind,o={}){const done=new Set,R=16;for(let z=-R;z<R;z++)for(let x=-R;x<R;x++){const c=kind(x,z);if(!c||done.has(x+','+z))continue;
   const S=hash(x,y,z)>.5?[[4,2],[2,4],[2,2],[2,1],[1,2],[1,1]]:[[2,4],[4,2],[2,2],[1,2],[2,1],[1,1]];
   for(const[w,d]of S){let ok=1;for(let i=0;i<w&&ok;i++)for(let j=0;j<d;j++)if(kind(x+i,z+j)!=c||done.has((x+i)+','+(z+j))){ok=0;break}
    if(ok){for(let i=0;i<w;i++)for(let j=0;j<d;j++)done.add((x+i)+','+(z+j));this.add(x,y,z,w,1,d,c,o);break}}}return this}
}
const SKINS={
 e:{grass:'#4fb844',grass2:'#62c750',path:'#ead9ae',stone:'#b9c0d2',stone2:'#a5adc4',roof:'#e2303a',roof2:'#2f6fe0',leaf:['#2f9e4c','#3fb35a','#258a5e'],rock:'#8b90a6',flag:'#e2303a',letter:'E'},
 nate:{grass:'#8aa83a',grass2:'#9dba45',path:'#d8bf92',stone:'#7d869e',stone2:'#6c758e',roof:'#2f8f5a',roof2:'#e8902a',leaf:['#f0902a','#dd5a2c','#f4b93a'],rock:'#7a7488',flag:'#2f8f5a',letter:'N'}};
const WOOD='#8a5a34',WOOD2='#a8703f',GOLD='#ffc62e',DARK='#2c2944';
// where each game sits: x, top, z of its sign, and its tap box
const SPOTS={mine:{p:[8,10,-8],b:[4,0,-13,10,10,9]},corner:{p:[9,3,5.2],b:[4,0,3,10,4,9]},dash:{p:[-5,13,-9],b:[-12,0,-13,14,15,7]},pong:{p:[-3,2.6,9],b:[-7,0,6,8,4,6]},blitz:{p:[-9.5,8.4,0],b:[-14,0,-2,8,9,4]}};
// the shared middle island: the big games both players build together
const LEGENDS={quest:{p:[-3,15,-8],b:[-9,0,-13,13,15,9]},wild:{p:[-9.5,7.5,1],b:[-14,0,-3,8,8,9]},rocket:{p:[9,20,-3],b:[5,0,-7,9,20,8]}};
// Brickland: one world both players build in. The island on top is the real one, made small (games/land/mini.js)
const LANDS={land:{p:[0,13.5,-4],b:[-13,0,-13,26,9,26]}};
function floatBase(){const B=new Build;underside(B,15.4,{rock:'#8d8799'});return B}
const PLACES={e:SPOTS,nate:SPOTS,pad:LEGENDS,land:LANDS};
function underside(B,R,skin,rim){for(let k=1;k<=9;k++){const r=R*Math.pow(1-k/10,.62),c=k<3?'#8a5a3a':skin.rock;B.tiles(-1-k,(x,z)=>{const q=Math.hypot(x+.5,z+.5)+hash(x,k,z)*1.2;return q<r&&(q>r-2.6||k==9)?(hash(x>>1,k,z>>1)>.95&&k>3?'#62e0e8':hash(x>>1,k*3,z>>1)>.6?shade(c,-.14):c):null},{stud:0})}}
const edge=(x,z,R)=>{const a=Math.atan2(z+.5,x+.5);return Math.hypot(x+.5,z+.5)<R+Math.sin(a*3+1)*.7+Math.sin(a*7)*.45};
function island(id){const K=SKINS[id],B=new Build,R=14.2,L=i=>K.leaf[i%3];
 const path=(x,z)=>(Math.hypot(x+.5,z+.5)<3.6)||(x>=-1&&x<=0&&z>0&&z<7)||(z>=-1&&z<=0&&x>-7&&x<4)||(x>=-6&&x<=-5&&z<1&&z>-13)||(x>=2&&x<=3&&z>2&&z<7)||(x>=-9&&x<=-8&&z>-1&&z<7)||(x>=5&&x<=6&&z>-5&&z<-2)||(x>1&&x<5&&z>-4&&z<-2);
 const pond=(x,z)=>Math.hypot(x+12.5,(z-4)*.9)<2.2;
 const land=(x,z)=>edge(x,z,R)||(x>=4&&x<=13&&z>=3&&z<=11);B.tiles(-1,(x,z)=>land(x,z)?pond(x,z)?'#3aa6f0':path(x,z)?K.path:hash(x>>1,1,z>>1)>.66?K.grass2:K.grass:null);underside(B,R,K);
 const S=(x,y,z)=>hash(x,y,z)>.72?K.stone2:hash(x,y,z)<.1?shade(K.stone,.2):K.stone;
 // ---- mine mountain
 const mh=(x,z)=>{const q=Math.hypot((x-8.4)/5.6,(z+9.2)/4.4);return q>1?0:Math.round((1-q*q)*9.5+hash(x,2,z)*1.6)},tun=(x,y,z)=>x>=7&&x<=8&&z>-7&&y<3;
 const mt=(f0,f1)=>{for(let x=3;x<14;x++)for(let z=-13;z<-4;z++){if(!edge(x,z,R))continue;const g=(a,b,f)=>Math.round(mh(a,b)*f),h=g(x,z,f1),lo=g(x,z,f0),mn=Math.min(g(x-1,z,f1),g(x+1,z,f1),g(x,z-1,f1),g(x,z+1,f1));for(let y=Math.max(lo,Math.min(mn,h-1),0);y<h;y++)if(!tun(x,y,z))B.add(x,y,z,1,1,1,y>7?'#f6f8ff':hash(x,y,z)>.96?'#62e0e8':hash(x,y,z)>.55?K.rock:shade(K.rock,-.16))}};
 B.to('base');mt(0,.5);B.add(6,0,-5,1,3,1,WOOD).add(9,0,-5,1,3,1,WOOD).add(6,3,-5,4,1,1,WOOD2).add(7,0,-6,2,3,1,'#16132a',{stud:0}).add(9,3,-4.9,1,1,1,GOLD,{glow:1});
 // ---- stadium
 B.to('base');for(let i=0;i<8;i+=2)B.add(5+i,0,5,2,.35,6,i%4?'#3fb54a':'#54cc58');const wl=(x,z,w,d)=>B.add(x,.35,z,w,.06,d,'#fff',{stud:0});wl(5,5,8,.25);wl(5,10.75,8,.25);wl(5,5,.25,6);wl(12.75,5,.25,6);wl(8.9,5,.25,6);
 for(const x of[5,12])B.add(x+.3,.35,6.4,.35,2,.35,'#fff',{stud:0}).add(x+.3,.35,9.3,.35,2,.35,'#fff',{stud:0}).add(x+.3,2.35,6.4,.35,.35,3.25,'#fff',{stud:0});
 // ---- dragon towers
 B.to('base');for(const x of[-11,-3])B.wall(x,0,-11,4,5,4,S).add(x+1,2,-6.95,2,2,.3,DARK,{stud:0});B.wall(-7,3,-9,4,1,2,K.stone2);
 // ---- pong table
 B.to('base');B.add(-7,0,7,1,1,1,DARK).add(0,0,7,1,1,1,DARK).add(-7,0,11,1,1,1,DARK).add(0,0,11,1,1,1,DARK).add(-7,1,7,8,.5,5,'#1d2b6b',{stud:0}).add(-3.12,1.5,7,.24,.06,5,'#7fe9ff',{glow:1,stud:0});for(const z of[7,11.8])B.add(-7,1.5,z,8,.25,.2,'#7fe9ff',{glow:1,stud:0});
 // ---- brick blitz
 const BC=['#e2303a','#ff8f1f','#ffcb2e','#43b649','#2f8ff0','#a25be0'];B.to('base');B.wall(-13,0,0,1,6,1,'#8f96ad').wall(-7,0,0,1,6,1,'#8f96ad').add(-13,6,0,7,1,1,'#a9b0c6').add(-12,0,.3,5,5.9,.4,'#171433',{stud:0});for(let r=0;r<2;r++)for(let i=0;i<5;i++)B.add(-12+i,5-r,.7,1,1,.7,BC[r],{stud:0});
 // ---- own upgrades, in the order stars pay for them
 const O=(n)=>B.to('own',n);
 O(1).tree(3,-3,3,L(0),L(1)).lamp(-3,4).lamp(2,4);
 O(2);for(const x of[-11,-3]){B.wall(x,5,-11,4,4,4,S);for(const q of[0,3])B.add(x+q,9,-11,1,1,1,K.stone).add(x+q,9,-8,1,1,1,K.stone);B.pyramid(x,9,-11,4,K.roof2,GOLD).add(x+1,6,-6.95,2,1,.2,'#ffd96a',{glow:1,stud:0}).add(x+1,7.2,-6.9,.4,1.6,.2,K.flag,{stud:0}).add(x+2.6,7.2,-6.9,.4,1.6,.2,K.flag,{stud:0})}B.wall(-7,4,-7,4,1,1,K.stone).add(-7,7,-9.5,4,.5,.5,GOLD,{stud:0});
 O(3);B.add(10,0,-1,3,1,2,WOOD).add(10,1,-1,3,.5,2,GOLD,{glow:1,stud:0}).add(10,1.5,-1.2,3,1,1,WOOD2).add(11,.4,1,1,.8,.2,GOLD,{stud:0});
 O(3);const fan=['#e2303a','#fff','#ffcb2e','#2f8ff0','#ff8f1f','#43b649'];B.wall(5,0,4,8,1,1,'#8f96ad').wall(5,0,3,8,2,1,'#8f96ad');for(let q=0;q<2;q++)for(let x=5;x<13;x++)if(hash(x,q,5)>.12)B.add(x+.15,1+q,4.15-q,.7,.9,.7,fan[hash(x,q)*6|0]);
 O(4);mt(.5,1);
 O(5);for(let r=2;r<4;r++)for(let i=0;i<5;i++)B.add(-12+i,5-r,.7,1,1,.7,BC[r],{stud:0});B.wall(-13,7,0,7,1,1,'#a9b0c6').add(-12,8,0,1,1,1,BC[0]).add(-11,8,0,1,1,1,BC[2]).add(-10,8,0,1,1,1,BC[3]).add(-9,8,0,1,1,1,BC[4]).add(-8,8,0,1,1,1,BC[5]);
 O(6);for(const x of[-8,1])B.wall(x,0,6,1,3,1,'#3a3470');B.add(-8,3,6,10,1,1,'#4b43a0').add(-7,3.2,7,8,.5,.15,'#ff5fb8',{glow:1,stud:0});
 O(7);for(const[x,z]of[[4,3],[13,3]])if(edge(x,z,R-1)||1){B.wall(x,0,z,1,7,1,'#555d78').add(x-.5,7,z,2,1,1,'#fff6c0',{glow:1})}
 O(8);B.wall(-3,0,-4,6,1,2,'#f4f6ff');const y0=1;if(K.letter=='E'){B.wall(-2,y0,-3,1,7,1,GOLD);for(const k of[0,3,6])B.add(-1,y0+k,-3,3,1,1,GOLD)}else{B.wall(-2,y0,-3,1,7,1,GOLD).wall(2,y0,-3,1,7,1,GOLD);B.add(-1,y0+4,-3,1,2,1,GOLD).add(0,y0+2,-3,1,3,1,GOLD).add(1,y0+1,-3,1,2,1,GOLD)}
 O(9).tree(13,-3,2,L(1),L(0)).pine(-13,-4,5,L(1)).lamp(4,-1).tree(5,0,3,L(0),L(2)).pine(-12,8,4,L(0)).tree(-10,9,2,L(1),L(0));for(let i=0;i<26;i++){const a=i*2.4,r=8+hash(i,3)*5,x=Math.round(Math.cos(a)*r),z=Math.round(Math.sin(a)*r);if(!B.occ.has(x+',0,'+z)&&!path(x,z)&&!pond(x,z)&&edge(x,z,R-1)&&!(x>3&&z>-3)&&!(x>-9&&x<3&&z>5&&z<13))B.add(x+.2,0,z+.2,.6,.6,.6,fan[i%6])}
 return B}
// Legend Island: the castle, the wildling gate and the rocket, all built with both players' stars
const LK={grass:'#3aa58c',grass2:'#4fbb9c',path:'#f0dfb4',stone:'#c3c8dc',stone2:'#a9afc8',roof2:'#6a4fe0',leaf:['#ff8fc0','#b77af0','#ffb3d4'],rock:'#6f6a98'};
function legend(){const K=LK,B=new Build,R=14.6,L=i=>K.leaf[i%3],RE='#e2303a',RN='#2f8f5a';
 const padD=(x,z)=>Math.hypot(x-9,z+2.5),path=(x,z)=>Math.hypot(x+.5,z+.5)<3.8||(x>=-4&&x<=-3&&z<0&&z>-6)||(z>=3&&z<=4&&x>-9&&x<2)||(x>=1&&x<7&&z>=-2&&z<=-1)||(x>=-1&&x<=0&&z>0&&z<13);
 const S=(x,y,z)=>hash(x,y,z)>.72?K.stone2:hash(x,y,z)<.1?shade(K.stone,.2):K.stone;
 B.tiles(-1,(x,z)=>padD(x,z)<5.2?padD(x,z)>4.2?Math.floor((Math.atan2(z+2.5,x-9)+9)*2.6)%2?'#ffcb2e':'#3d4160':'#4a4e70':edge(x,z,R)?path(x,z)?K.path:hash(x>>1,1,z>>1)>.66?K.grass2:K.grass:null);underside(B,R,K);
 // ---- castle (quest)
 B.to('base');B.tiles(0,(x,z)=>x>=-9&&x<=3&&z>=-12&&z<=-5&&(x<-7||x>1||z<-10||z>-7)&&!(x>=-4&&x<=-3&&z>-7)?K.stone2:null);B.add(-5,1,-5,1,3,1,K.stone2).add(-2,1,-5,1,3,1,K.stone2).add(-5,4,-5,4,1,1,K.stone).add(-4,0,-6,2,4,1,DARK,{stud:0});
 B.to('quest',0);B.wall(-7,1,-6,2,3,1,S).wall(-1,1,-6,3,3,1,S).wall(-8,1,-10,1,4,4,S).wall(2,1,-10,1,4,4,S).wall(-7,1,-12,9,4,1,S);
 for(let x=-7;x<2;x+=2)B.add(x,x<-5||x>-2?4:5,-6,1,1,1,K.stone);
 B.tower(-9,1,-7,3,6,S,RE,GOLD).tower(1,1,-7,3,6,S,RN,GOLD).tower(-9,1,-12,3,8,S,RE,GOLD).tower(1,1,-12,3,8,S,RN,GOLD);
 B.to('quest',1);B.wall(-6,1,-11,6,8,5,S);for(let i=0;i<6;i+=2)B.add(-6+i,9,-7,1,1,1,K.stone).add(-6+i,9,-11,1,1,1,K.stone);for(const[x,y]of[[-5,4],[-2,4],[-5,7],[-2,7]])B.add(x,y,-6.95,1,1,1,'#ffd96a',{glow:1,stud:0});B.add(-3.5,6,-5.95,1,2,.3,GOLD,{stud:0});
 B.tower(-5,9,-10,3,4,S,K.roof2,GOLD);B.add(-4,11,-7.2,1,1,.4,'#ffd96a',{glow:1,stud:0});
 for(const x of[-8,2])B.add(x,5,-4.95,1,1,1,'#ffd96a',{glow:1,stud:0});
 // ---- wildling gate
 B.to('base');B.wall(-8,0,3,1,4,1,WOOD).wall(-8,0,6,1,4,1,WOOD).add(-8,4,2,1,1,6,WOOD2).add(-8,5,4,1,1,2,'#8fd24a');B.pine(-12,-2,5,L(2)).add(-10,0,6,1,1,1,'#e2303a').add(-11,0,7,1,1,1,'#fff');
 const W=B.to('wild',0);W.pine(-10,-1,8,L(0)).tree(-12,1,4,L(0),L(1)).tree(-7,-1,3,L(1),L(2));W.to('wild',1).lamp(-7,2,3,'#ffe26a').lamp(-7,7,3,'#ffe26a').pine(-12,7,6,L(2)).tree(-10,7,3,L(1),L(0));
 // the big friendly wildling
 W.to('wild',2);const m='#3aa0f0',m2=shade(m,-.18),ml='#d9f4ff';W.wall(-11,0,2,3,3,3,m).add(-10,1,5,1,1,.4,ml,{stud:0}).add(-11.5,3,1.5,4,1,4,m2).add(-11.5,4,1.5,4,2,4,m).add(-11,6,2,1,1,1,m2).add(-9,6,2,1,1,1,m2).add(-11,4.6,5.5,1,1,.3,'#17132a',{stud:0}).add(-9,4.6,5.5,1,1,.3,'#17132a',{stud:0}).add(-10.9,5.1,5.8,.4,.4,.1,'#fff',{stud:0}).add(-8.9,5.1,5.8,.4,.4,.1,'#fff',{stud:0}).add(-10.1,4,5.5,1.2,.7,.5,ml,{stud:0}).add(-8,1,3,1,1,2,m2).add(-12,1,3,1,1,2,m2);
 W.to('wild',3);W.wall(-13,0,-1,2,7,2,WOOD).tiles(7,(x,z)=>Math.hypot(x+12,z)<3.4?hash(x>>1,1,z>>1)>.5?L(0):L(1):null).tiles(8,(x,z)=>Math.hypot(x+12,z)<2.9?hash(x>>1,2,z>>1)>.5?L(1):L(2):null).tiles(9,(x,z)=>Math.hypot(x+12,z)<1.9?L(0):null);
 // ---- star race board posts, lights and blossoms
 B.to('base');for(const x of[3,10])B.add(x,0,8,1,5,1,'#4b43a0');B.add(3,5,8,8,1,1,'#6a60d0');
 B.lamp(3,2,3).lamp(-5,2,3).lamp(-2,12,2).lamp(1,12,2).tree(-5,6,3,L(0),L(2)).tree(-8,10,2,L(1),L(0)).tree(13,4,2,L(2),L(0)).pine(5,-12,5,L(1)).pine(9,-10,6,'#3f8f7a').pine(12,-8,4,L(1));
 const fl=[RE,'#fff',GOLD,'#2f8ff0',RN];for(let i=0;i<24;i++){const a=i*2.4,r=5+hash(i,3)*8,x=Math.round(Math.cos(a)*r),z=Math.round(Math.sin(a)*r);if(!B.occ.has(x+',0,'+z)&&!path(x,z)&&edge(x,z,R-1)&&padD(x,z)>5.5&&!(z<-3&&x<5)&&!(x<-6&&z<9))B.add(x+.2,0,z+.2,.6,.6,.6,fl[i%5])}
 const cx=9,cz=-3,disc=(y,r,c)=>B.tiles(y,(x,z)=>{const q=Math.hypot(x+.5-cx-.5,z+.5-cz-.5);return q<r&&(q>r-1.7||y%5==0||y>15)?typeof c=='function'?c(x,z):c:null});
 B.to('rocket',0);B.tiles(0,(x,z)=>Math.abs(x-cx)<3&&Math.abs(z-cz)<3?'#555d78':null);
 const tw=y=>B.add(2,y,-3,1,1,1,y%2?'#ff8f1f':'#ffb04a').add(4,y,-3,1,1,1,y%2?'#ffb04a':'#ff8f1f').add(3,y,-3,1,1,1,y%3?'#d9731a':'#ff8f1f');
 for(let y=1;y<19;y++){B.to('rocket',y);if(y<16)tw(y);if(y==9||y==14)B.add(5,y,-3,2,.5,1,'#ff8f1f');
  const r=y<2?1.9:y<14?2.9:y<16?2.3:y<18?1.5:.8;disc(y,r,(x,z)=>y>=14||y==4||y==5?'#e2303a':y>8&&y<12&&z>=cz+1&&x==cx?'#62d8ff':hash(x,y,z)>.8?'#dfe4f2':'#f7f9ff');
  if(y<6)for(const[a,b]of[[3,0],[-3,0],[0,3],[0,-3]]){const s=y<3?1:0;if(y<5||1)B.add(cx+a+(a>0?0:0),y,cz+b,1,1,1,'#e2303a');if(s)B.add(cx+a*1.34|0,y,cz+b*1.34|0,1,1,1,'#b81f2a')}}
 B.to('rocket',19);B.add(cx,19,cz,1,1,1,GOLD,{glow:1});return B}
// ---- turn a build into instanced meshes
const _m=new THREE.Matrix4,_q=new THREE.Quaternion,_e=new THREE.Euler,_v=new THREE.Vector3,_s=new THREE.Vector3,_c=new THREE.Color;
const GEO={box:new THREE.BoxGeometry(1,1,1),stud:new THREE.CylinderGeometry(.3,.3,.2,10)};
const MAT={solid:new THREE.MeshPhongMaterial({shininess:70,specular:0x3a3a44}),glow:new THREE.MeshBasicMaterial(),clear:new THREE.MeshPhongMaterial({transparent:true,opacity:.7})};
class Brickwork{
 constructor(B,parent){this.ch={};for(const c of new Set(B.list.map(b=>b.ch))){const L=B.list.filter(b=>b.ch==c).sort((a,b)=>a.st-b.st||a.y-b.y||a.r-b.r);L.forEach((b,i)=>b.i=i);const C=this.ch[c]={n:L.length,shown:0,mesh:[],fly:[]};
   for(const mat of['solid','glow','clear']){const M=L.filter(b=>b.mat==mat);if(!M.length)continue;const studs=[];
    for(const b of M)if(b.stud)for(let i=0;i<Math.floor(b.w);i++)for(let j=0;j<Math.floor(b.d);j++)if(!B.occ.has((b.x+i)+','+Math.round(b.y+b.h)+','+(b.z+j)))studs.push({i:b.i,c:b.c,r:b.r,p:[b.x+i+.5,b.y+b.h+.1,b.z+j+.5],s:[1,1,1]});
    const boxes=M.map(b=>({i:b.i,c:b.c,r:b.r,p:[b.x+b.w/2,b.y+b.h/2,b.z+b.d/2],s:[b.w-.05,b.h-(b.h>=1?.035:0),b.d-.05]}));
    for(const[g,A]of[['box',boxes],['stud',studs]]){if(!A.length)continue;const I=new THREE.InstancedMesh(GEO[g],MAT[mat],A.length);I.castShadow=g=='box'&&mat=='solid';I.receiveShadow=mat=='solid';I.frustumCulled=false;
     A.forEach((a,k)=>{I.setMatrixAt(k,_m.compose(_v.set(...a.p),_q.identity(),_s.set(...a.s)));_c.set(a.c);if(mat=='solid'){_c.offsetHSL(0,0,(a.r-.5)*.045);}I.setColorAt(k,_c)});I.count=0;I.items=A;parent.add(I);C.mesh.push(I)}}}
  if(this.ch.base)this.set('base',1)}
 count(I,n){let a=0,b=I.items.length;while(a<b){const m=a+b>>1;I.items[m].i<n?a=m+1:b=m}return a}
 set(c,p,fly){const C=this.ch[c];if(!C)return 0;const n=Math.round(Math.max(0,Math.min(1,p))*C.n),from=C.shown;if(n==from)return 0;C.shown=n;
  for(const I of C.mesh)I.count=this.count(I,n);C.fly=[];if(fly&&n>from){const gap=Math.min(.09,3.2/(n-from));C.fly.push({from,to:n,t:0,gap,hit:from})}return n-from}
 // drop bricks in from above; returns how many landed this frame
 tick(dt){let hit=0;for(const k in this.ch){const C=this.ch[k];for(const f of C.fly){f.t+=dt;let done=1;for(const I of C.mesh){const a=this.count(I,f.from),b=this.count(I,f.to);for(let j=a;j<b;j++){const it=I.items[j],u=Math.max(0,Math.min(1,(f.t-(it.i-f.from)*f.gap)/.55)),z=(1-u)*(1-u);if(u<1)done=0;
      if(it.u===1&&u==1)continue;it.u=u;const vis=u>0?1:.0001;_e.set(z*3*(it.r-.5),z*5*(it.r-.3),z*2);_q.setFromEuler(_e);I.setMatrixAt(j,_m.compose(_v.set(it.p[0]+z*(it.r-.5)*14,it.p[1]+z*17,it.p[2]+z*6),_q,_s.set(it.s[0]*vis,it.s[1]*vis,it.s[2]*vis)))}I.instanceMatrix.needsUpdate=true}
     const landed=Math.min(f.to,f.from+Math.floor((f.t-.55)/f.gap)+1);if(landed>f.hit){hit+=landed-f.hit;f.hit=landed}if(done){f.done=1;for(const I of C.mesh)for(let j=this.count(I,f.from);j<this.count(I,f.to);j++)I.items[j].u=0}}
    C.fly=C.fly.filter(f=>!f.done)}return hit}
 get flying(){return Object.values(this.ch).some(C=>C.fly.length)}
}
