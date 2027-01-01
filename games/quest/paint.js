// Draws the game in the DS look: smooth shapes, shading and torchlight. Backgrounds are painted once per room and reused.
const Z=4,sprites={},spr=(key,w,h,ox,oy,fn)=>{if(!sprites[key]){const c=document.createElement('canvas');c.width=w*Z;c.height=h*Z;const g=c.getContext('2d');g.scale(Z,Z);g.translate(ox,oy);fn(g);sprites[key]={c,w,h,ox,oy,id:key}}return sprites[key]};
let flash=0;const put=(g,s,x,y,sx=1,sy=1,r=0)=>{if(flash)s=white(s);g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(sx,sy);g.drawImage(s.c,-s.ox,-s.oy,s.w,s.h);g.restore()};
const wht={},white=k=>{if(!wht[k.id]){const c=document.createElement('canvas');c.width=k.c.width;c.height=k.c.height;const g=c.getContext('2d');g.drawImage(k.c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff6e0';g.fillRect(0,0,c.width,c.height);wht[k.id]={...k,c}}return wht[k.id]};
const TH={ // temples
 root:{bg:'#17403f',floor:['#4f9a86','#57a48d','#489080'],gr:'#2c6a62',hi:'#83c9ab',wall:['#4f8a86','#45807e','#5a968c'],wb:'#2a5a5e',wh:'#8cc4b0',lip:'#6cae8c',lh:'#b4e6bc',top:'#1f5150',td:'#2d6a5c',dark:'#0c1038a4'},
 tide:{bg:'#123a5a',floor:['#6aa8b8','#74b2c0','#5f9db0'],gr:'#35708a',hi:'#a8dce4',wall:['#3f7fae','#376f9e','#4b8dba'],wb:'#1f4c74',wh:'#8cc8e8',lip:'#58a8cc',lh:'#b8ecff',top:'#1b5078',td:'#26648c',dark:'#08183c98'},
 frost:{bg:'#33508a',floor:['#a8c8ea','#b4d2f0','#9cbce2'],gr:'#6f92c4',hi:'#e4f4ff',wall:['#6c8ccc','#6080c0','#7a9ad6'],wb:'#40609c',wh:'#c4dcff',lip:'#cfe6ff',lh:'#ffffff',top:'#4666a4',td:'#5a7cba',dark:'#10184890'},
 keep:{bg:'#2a1838',floor:['#6e5880','#786289','#645076'],gr:'#402e52',hi:'#a48cb8',wall:['#5a4070','#4e3664','#664a7c'],wb:'#33214a',wh:'#9a7cb4',lip:'#8a5a8c',lh:'#d8a8c8',top:'#3a2450',td:'#4a3060',dark:'#140828aa'}};
const OUT={ // outdoors: ground, blade, path, path edge, tree
 village:['#86cf62','#6ab84c','#f2d596','#c99c5c','oak'],meadow:['#8ed464','#70bc4e','#f2d596','#c99c5c','oak'],woods:['#55a85c','#3f8f4c','#d8c088','#8f7a48','pine'],ash:['#a08a92','#8a747e','#cdb9ac','#7d6670','dead'],snow:['#eef6ff','#cfe0f4','#d5dff0','#a8bcdc','snow'],lake:['#7cc878','#5fae62','#e8dca0','#b8a060','willow'],beach:['#f6e2a4','#e2c67c','#fff0c4','#d8b66c','palm']};
const blob=(g,tiles,pad,r,c)=>{const K=new Set(tiles.map(q=>q+'')),has=(x,y)=>K.has(x+','+y)||((x<0||x>11||y<0||y>8)&&K.has(Math.max(0,Math.min(11,x))+','+Math.max(0,Math.min(8,y))));g.fillStyle=c;g.beginPath();for(const[x,y]of tiles){const X=x*16,Y=y*16;g.roundRect(X-pad,Y-pad,16+pad*2,16+pad*2,r);
  for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(has(x+i,y+j))g.rect(i?X+(i>0?8:-8):X-pad,j?Y+(j>0?8:-8):Y-pad,i?16:16+pad*2,j?16:16+pad*2);for(const[i,j]of[[1,1],[-1,1],[1,-1],[-1,-1]])if(has(x+i,y)&&has(x,y+j)&&has(x+i,y+j))g.rect(X+(i>0?8:-8),Y+(j>0?8:-8),16,16)}g.fill()};
function tree(g,k,x,y,i){const s=.92+rnd(x,y+i)*.2,X=x*16+8+(rnd(y,x)-.5)*3,Y=y*16+15;at(g,X,Y,s,g=>{F(g,O(0,0,9,3.2),'#0a1c2a38');
  if(k=='oak'||k=='willow'){C(g,B(-2,-6,4,6.4,1),'#8a5a34',.5,.8);const c=k=='oak'?(rnd(x,y)>.5?'#3fa654':'#4bb45a'):'#58b078';C(g,'M-9.6 -9Q-11.6 -17 -5.4 -19Q-2.6 -25 3.6 -22.6Q11 -21.6 9.8 -14Q11.6 -7 4.4 -5.6Q-4.6 -3.6 -9.6 -9Z',c,2.4,.9);F(g,O(-3,-17,2.6,1.5,-.4),'#ffffff3c')}
  if(k=='pine'||k=='snow'){C(g,B(-1.8,-5,3.6,5.4,1),'#6b4428',.4,.8);const c=k=='pine'?(rnd(x,y)>.5?'#2b8458':'#236f50'):'#5f9ab8';for(const[q,w]of[[-4,9.4],[-11,7.6],[-17.6,5.4]])C(g,`M0 ${q-10}Q${w*.5} ${q-4} ${w} ${q}Q0 ${q+3.4} ${-w} ${q}Q${-w*.5} ${q-4} 0 ${q-10}Z`,c,1.5,.9);if(k=='snow')for(const[q,w]of[[-11,5],[-17.6,4]])F(g,`M0 ${q-9.4}Q${w*.5} ${q-4} ${w} ${q-1.6}Q${w*.3} ${q-3} 0 ${q-1.6}Q${-w*.4} ${q-3.4} ${-w} ${q-1.6}Q${-w*.5} ${q-4} 0 ${q-9.4}Z`,'#fff')}
  if(k=='dead'){if(rnd(x,y)>.45){C(g,'M-9 0Q-10 -8 -5 -12Q0 -17 5 -12Q10.4 -8 9 0Q0 3 -9 0Z','#6d5a68',2,.9);L(g,'M-3 -10L-1 -6L-4 -2M4 -9L3 -5','#4c3c4a',.7)}else{L(g,'M0 0L0 -12M0 -7L-6 -14M0 -10L5 -18M-3 -10.4L-3 -15',INK,3.4);L(g,'M0 0L0 -12M0 -7L-6 -14M0 -10L5 -18M-3 -10.4L-3 -15','#7a6470',2)}}
  if(k=='palm'){if(rnd(x,y)>.5){L(g,'M0 0Q3 -10 0 -17',INK,4);L(g,'M0 0Q3 -10 0 -17','#b9824a',2.5);for(const r of[-2.8,-2.1,-1.1,-.4,.3])at(g,0,-17,1,g=>C(g,'M0 0Q6 -5 12 1Q6 1 0 0Z','#3fae58',.8,.8),r)}else C(g,'M-9 0Q-9 -9 -3 -12Q5 -14 9 -6Q10 0 8 1Q0 3 -9 0Z','#c9a878',2,.9)}})}
function house(g,x,y,c,lit,k){at(g,x*16+24,y*16+31,1,g=>{F(g,B(-24,-3,50,6,3),'#0a1c2a38');C(g,B(-21,-17,42,18,1.5),'#fff0cf',2,1);C(g,'M-26 -15L-17 -31Q0 -34.4 17 -31L26 -15Q0 -11.6 -26 -15Z',c,2.6,1);L(g,'M-20 -20.4Q0 -17.4 20 -20.4M-18 -25.6Q0 -23 18 -25.6',mix(c,-.25),.8);C(g,B(-4.4,-11,8.8,12,3),'#8a5230',.7,.9);F(g,O(2.4,-5,.8),'#ffd23f');
  for(const q of[-16,9]){C(g,B(q,-10.6,7,6.4,1),lit?'#ffd65a':'#5a6a8a',.5,.8);L(g,`M${q+3.5} -10.6L${q+3.5} -4.4M${q} -7.4L${q+7} -7.4`,'#8a5230',.7);if(lit)F(g,O(q+3.5,-7.4,8,7),'#ffcf5a30')}
  C(g,B(11,-36,5.4,8,.8),'#c98a6a',.6,.8);if(k){C(g,B(-11,-21.6,22,7,1.5),'#a5683a',.6,.8);k=='maps'?at(g,0,-15.3,.46,ICON.map):at(g,0,-18,.5,g=>C(g,'M-8 2Q-9 -5 0 -5.4Q9 -5 8 2Z','#f0b060',1,.9))}})}
function stall(g,x,y){at(g,x*16+24,y*16+31,1,g=>{F(g,B(-24,-3,50,6,3),'#0a1c2a38');for(const q of[-20,17])C(g,B(q,-24,3,25,.8),'#8a5230',.4,.8);C(g,B(-21,-10,42,11,1),'#c07a42',1.4,1);for(let i=0;i<6;i++)C(g,`M${-24+i*8} -31L${-16+i*8} -31L${-16+i*8} -21Q${-20+i*8} -17 ${-24+i*8} -21Z`,i%2?'#fff6e0':'#3f9b6a',.8,.8);at(g,-13,-10,.6,ICON.potion);at(g,-1,-.4,.52,HATS.wizard);at(g,11,-2.4,.5,HATS.pirate)})}
function temple(g,k,x,y){
  if(k=='t1')at(g,x*16+32,y*16+47,1,g=>{F(g,O(0,-1,38,6),'#0a1c2a40');C(g,'M-36 1Q-25 -6 -24 -34Q-12 -42 0 -38Q14 -42 24 -34Q26 -6 36 1Q0 7 -36 1Z','#9a5f36',3.4,1.2);C(g,O(0,-36,22,7),'#e6b777',1,1);L(g,O(0,-36,14,4),'#b07a42',.8);L(g,O(0,-36,7,1.8),'#b07a42',.8);L(g,'M-20 -26Q-23 -12 -20 -2M20 -26Q23 -12 19 -2M14 -28L15 -16','#6b3d20',1);F(g,'M-15 1L-15 -14Q0 -28 15 -14L15 1Z','#0d0a18');L(g,'M-15 1L-15 -14Q0 -28 15 -14L15 1',mix('#9a5f36',-.35),2.4);C(g,'M-25 -30Q-14 -22 -10 -30Q-6 -25 -3 -31L-23 -36Z','#63c04c',1,.8);for(const s of[-1,1])C(g,O(s*7,-21.6,2.4,2),'#ffd23f',.5,.7)});
  if(k=='t2')at(g,x*16+32,y*16+47,1,g=>{C(g,'M-30 1L-27 -30L27 -30L30 1Z','#dfe8ee',2,1.1);L(g,'M-28.6 -10L28.6 -10M-28 -20L28 -20M-14 -30L-14 -20M8 -20L8 -10M-20 -10L-20 0M18 -10L18 0','#a8bccb',.8);C(g,'M-33 -28L-18 -46L18 -46L33 -28Z','#2f7fd0',2.4,1.1);L(g,'M-26 -34L26 -34M-21 -40L21 -40','#1f5fa8',.8);F(g,'M-15 1L-15 -13Q0 -26 15 -13L15 1Z','#0a1428');L(g,'M-15 1L-15 -13Q0 -26 15 -13L15 1','#8fa6b8',2.2)});
  if(k=='t3')at(g,x*16+32,y*16+47,1,g=>{F(g,O(0,-1,36,5),'#40609c40');C(g,'M-31 1L-27 -29L27 -29L31 1Z','#6f86c4',2.6,1.2);L(g,'M-29.4 -10L29.4 -10M-28 -20L28 -20','#5066a8',.9);C(g,B(13,-54,10,26,1),'#566bab',1.4,1);F(g,O(18,-58,5,4),'#ffffffc0');F(g,O(23,-64,6,5),'#ffffff80');C(g,'M-35 -26Q-20 -44 0 -46Q20 -44 35 -26Q0 -33 -35 -26Z','#f2f9ff',2,1.1);F(g,'M-15 1L-15 -13Q0 -26 15 -13L15 1Z','#ff7a1f');F(g,'M-11 1L-11 -11Q0 -21 11 -11L11 1Z','#ffd23f');F(g,'M-7 1L-7 -9Q0 -15 7 -9L7 1Z','#fff3c0');L(g,'M-15 1L-15 -13Q0 -26 15 -13L15 1','#40558f',2.4)});
  if(k=='t4')at(g,x*16+64,y*16+47,1,g=>{F(g,B(-64,-3,128,6,3),'#0a1c2a50');for(const[X,w,h]of[[-54,16,40],[54,16,40],[-32,18,50],[32,18,50]]){C(g,B(X-w/2,-h,w,h+1,1),'#57304f',2,1);C(g,`M${X-w*.66} ${-h+2}L${X} ${-h-14}L${X+w*.66} ${-h+2}Z`,'#8a2f4a',1.6,1);for(let i=0;i<2;i++)F(g,B(X-2,-h+8+i*13,4,7,2),'#ffb02f')}C(g,B(-62,-26,124,27,1),'#6a3c60',2,1);for(let i=-7;i<8;i++)C(g,B(i*8.4-3,-31,6,6,.6),'#6a3c60',.6,.8);L(g,'M-60 -12L-18 -12M18 -12L60 -12M-58 -19L-20 -19M20 -19L58 -19','#4a2644',.8);C(g,'M-20 1L-20 -18Q0 -40 20 -18L20 1Z','#8a5a80',1.4,1);F(g,'M-15 1L-15 -16Q0 -32 15 -16L15 1Z','#100818');at(g,0,-38,.5,g=>crown(g,0))})}
const bgs=new Map;
function roomKey(s){const S=G.S;return s.id+(s.solved?'s':'')+(s.id[0]=='d'&&s.id[1]=='2'&&tideLow()?'l':'')+(s.th=='village'?'v'+Math.min(3,Math.floor((lanternCount(S)+S.embers*3)/5)):'')}
function roomBG(s){const k=roomKey(s);if(bgs.has(k))return bgs.get(k);if(bgs.size>7)bgs.delete(bgs.keys().next().value);
  const c=document.createElement('canvas');c.width=768;c.height=576;const g=c.getContext('2d');g.scale(Z,Z);const M=s.R.m,id=s.id.split('').reduce((a,b)=>a*3+b.charCodeAt(0)%97,1)%997,all=(...ks)=>{const o=[];M.forEach((r,y)=>[...r].forEach((q,x)=>ks.includes(q)&&o.push([x,y])));return o};
  const pit=M.some(r=>r.includes('p')),wet=all('w').concat(pit?[]:all('q')),pits=all('p').concat(pit?all('q'):[]),out=OUT[s.th];
  const water=w=>{if(!w.length)return;const d=!out;blob(g,w,2.4,6,d?'#00000030':'#00000018');blob(g,w,1.4,6,d?TH[s.th].lh:s.th=='snow'?'#fff':'#f6e6b0');blob(g,w,-.4,5,'#1f6fa8');blob(g,w.map(([x,y])=>[x,y]),-1.6,5,'#2f9bd0');for(const[x,y]of w)if(rnd(x+id,y)>.5)L(g,`M${x*16+3} ${y*16+6+rnd(y,x)*5}q2.4 -1.6 4.8 0t4.8 0`,'#a8ecff',.7);for(const[x,y]of w)if(rnd(x,y+id)>.86&&s.th!='beach'&&s.th!='frost'){C(g,O(x*16+8,y*16+9,3.6,2.4),'#6cbf58',.6,.6);if(rnd(y,x)>.4)C(g,O(x*16+8.6,y*16+7.8,1.3),'#ff9ac0',.3,.5)}};
  if(out){const[gr,bl,pa,pe,tk]=out;F(g,B(0,0,192,144),gr);
    for(let i=0;i<34;i++){const x=rnd(i,id)*192,y=rnd(id,i)*144;F(g,O(x,y,10+rnd(i,3)*14,5+rnd(i,4)*6),i%2?mix(gr,.07):mix(gr,-.04))}
    for(let i=0;i<70;i++){const x=rnd(i,id+5)*190,y=rnd(id+9,i)*142;if(s.th=='snow')F(g,O(x,y,.6,.5),bl);else if(s.th=='beach')F(g,O(x,y,.5),bl);else L(g,`M${x} ${y}l-1.2 -3M${x} ${y}l1.2 -3.2`,bl,.7)}
    if(s.th=='beach')blob(g,all('s'),0,5,mix(gr,.15));
    const P=all(',');if(P.length){blob(g,P,.6,5,pe);blob(g,P,-.5,5,pa);for(const[x,y]of P)for(let i=0;i<2;i++)F(g,O(x*16+2+rnd(x+i,y)*12,y*16+2+rnd(y,x+i)*12,1.1,.7),i?mix(pa,-.12):mix(pa,.3))}
    water(wet);if(pits.length){blob(g,pits,1.6,5,mix(pe,-.1));blob(g,pits,0,4,'#2a1a2c');for(const[x,y]of pits)if(M[y-1]?.[x]!='p'&&M[y-1]?.[x]!='q')F(g,B(x*16,y*16,16,7,1),mix(pe,-.35));blob(g,pits,-3,5,'#140c18')}
    for(const[x,y]of all('_')){}{const I=all('_');if(I.length){blob(g,I,.6,5,'#9cc4e8');blob(g,I,-.4,5,'#c6e6fb');for(const[x,y]of I)L(g,`M${x*16+4} ${y*16+11}l5 -6M${x*16+8} ${y*16+13}l3 -4`,'#fff',.8)}}
    for(const[x,y]of all('f'))for(let i=0;i<4;i++){const X=x*16+3+rnd(x+i,y)*10,Y=y*16+4+rnd(y,x+i)*9;F(g,O(X,Y,1.5),['#ff8ab0','#ffd23f','#fff','#b48aff'][i]);F(g,O(X,Y,.6),'#ffb02f')}
    const props=s.R.props||[],X=(y)=>{for(const p of props){if(p[2]+ (p[0][0]=='t'?2:1)!=y)continue;if(p[0]=='house')house(g,p[1],p[2],p[3],lanternCount(G.S)+G.S.embers*3>=[1,8,15][props.indexOf(p)%3],p[4]);if(p[0]=='stall')stall(g,p[1],p[2]);if(p[0][0]=='t'&&p[0].length==2)temple(g,p[0],p[1],p[2])}};
    for(let y=0;y<9;y++){for(let x=0;x<12;x++)if(M[y][x]=='#')tree(g,tk,x,y,id);X(y)}
  }else{const H=TH[s.th],W=(x,y)=>'#DKO:'.includes(M[y]?.[x]??'#')||(M[y]?.[x]=='e'&&y==8);
    for(let y=0;y<9;y++)for(let x=0;x<12;x++){const X=x*16,Y=y*16,r=rnd(x+id,y);F(g,B(X,Y,16,16),H.gr);for(const[a,b,w,h]of r<.4?[[.4,.4,15.2,15.2]]:r<.7?[[.4,.4,7.2,15.2],[8.4,.4,7.2,15.2]]:[[.4,.4,15.2,7.2],[.4,8.4,7.2,7.2],[8.4,8.4,7.2,7.2]]){F(g,B(X+a,Y+b,w,h,1.6),H.floor[rnd(X+a,Y+b)*3|0]);F(g,B(X+a+.5,Y+b+.4,w-1,.9,.4),H.hi)}
      if(s.th=='root'){if(r>.78){F(g,O(X+5,Y+9,4.4,2.8),'#6cbf58');F(g,O(X+9,Y+11,3,2),'#7fd066')}}else if(s.th=='tide'){if(r>.8)for(let i=0;i<3;i++)C(g,O(X+4+i*4,Y+6+rnd(i,x)*6,1.4),'#dfe8d0',.3,.5)}else if(s.th=='frost'){if(r>.76)F(g,O(X+8,Y+9,6,3.4),'#ffffff90')}
      if(r<.12)L(g,`M${X+3} ${Y+4}L${X+7} ${Y+8}L${X+6} ${Y+12}`,H.gr,.6)}
    if(s.th=='keep'){F(g,B(80,16,32,128),'#8a2038');F(g,B(82,16,28,128),'#b02a48');L(g,'M84 16L84 144M108 16L108 144','#ffc933',.9)}
    water(wet);if(pits.length){blob(g,pits,1,3,H.lip);blob(g,pits,0,3,'#150d20');for(const[x,y]of pits)if(!'pq'.includes(M[y-1]?.[x])){F(g,B(x*16,y*16,16,6,1),H.wb);F(g,B(x*16,y*16,16,1,0),H.wh)}}
    {const I=all('_');if(I.length){blob(g,I,.6,4,'#7fb0e0');blob(g,I,-.5,4,'#c6e8ff');for(const[x,y]of I)L(g,`M${x*16+4} ${y*16+11}l5 -6M${x*16+8} ${y*16+13}l3 -4`,'#fff',.8)}}
    for(let y=0;y<9;y++)for(let x=0;x<12;x++)if(W(x,y)){const X=x*16,Y=y*16,front=y<8&&!W(x,y+1);
      if(front){F(g,B(X,Y,16,16),H.wb);for(let j=0;j<3;j++)for(const[a,w]of j%2?[[0,5],[5.5,10.5]]:[[0,9.5],[10,6]]){F(g,B(X+a+.3,Y+3.4+j*4.2,w-.5,3.8,.8),H.wall[rnd(x*3+j,a+id)*3|0]);F(g,B(X+a+.6,Y+3.6+j*4.2,w-1.2,.7,.3),H.wh)}F(g,B(X,Y,16,3.2),H.lip);F(g,B(X,Y,16,.8),H.lh);L(g,`M${X} ${Y+15.7}L${X+16} ${Y+15.7}`,INK,.8);
        if(s.th=='root'&&rnd(x,9+id)>.55){L(g,`M${X+5} ${Y}q3 5 0 9t1 6`,'#5fae4c',1.6);F(g,O(X+6.6,Y+8,1.7,1),'#86d86a');F(g,O(X+4,Y+12,1.7,1),'#86d86a')}
        if(s.th=='frost'&&rnd(x,id)>.4)for(const q of[3,7,12])C(g,`M${X+q-1.6} ${Y+3}L${X+q} ${Y+8+rnd(q,x)*4}L${X+q+1.6} ${Y+3}Z`,'#eaf8ff',.3,.5);
        if(s.th=='keep'&&y==0&&(x==2||x==9)){C(g,`M${X+3} ${Y+2}L${X+13} ${Y+2}L${X+13} ${Y+14}L${X+8} ${Y+11.6}L${X+3} ${Y+14}Z`,'#b02a48',.8,.7);at(g,X+8,Y+9,.15,g=>crown(g,0))}
        if(s.th=='tide'&&rnd(x,id)>.7)L(g,`M${X+7} ${Y+4}q1.4 5 0 11`,'#a8ecff90',1.4)}
      else{F(g,B(X,Y,16,16),H.bg);F(g,B(X+.8,Y+.8,14.4,14.4,3),H.top);F(g,O(X+5+rnd(x,y)*6,Y+6+rnd(y,x)*4,3,1.8),H.td)}}
    F(g,B(16,16,160,5),'#0b133055');F(g,B(16,16,3,112),'#0b133040');
    // doorways that are always open
    M.forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=':'&&k!='e')return;const X=x*16,Y=y*16;F(g,B(X,Y,16,16),'#0d1020');if(y==0){F(g,B(X,Y+5,16,11),H.floor[0]);if(x==5)L(g,`M${X} ${Y+1}L${X} ${Y+16}`,H.lh,1.6);else L(g,`M${X+16} ${Y+1}L${X+16} ${Y+16}`,H.lh,1.6)}else if(y==8){F(g,B(X,Y,16,11),k=='e'?'#ffe9a8':H.floor[1]);if(k=='e')F(g,B(X,Y,16,5),'#fff6d0')}else{F(g,B(X+(x?0:5),Y,11,16),H.floor[2])}}));
  }
  if(s.solved)for(const[x,y]of all('q')){const X=x*16,Y=y*16,side=M[y].includes('q')&&(M[y-1]?.[x]=='q'||M[y+1]?.[x]=='q')||M[y][x-1]=='q'&&!out;F(g,B(X,Y+1,16,14),'#7a4a26');for(let i=0;i<4;i++)C(g,B(X+i*4+.2,Y+.6,3.6,14.8,.6),i%2?'#c08a50':'#b57c42',.4,.5)}
  bgs.set(k,c);return c}
// ---- small moving pieces
const stand=g=>{C(g,'M-3 0L-2 -8L2 -8L3 0Z','#7a8f9a',.8,.7);C(g,B(-4.5,-1.5,9,3,1),'#9fb4b8',.6,.7);C(g,'M-6.5 -10.5Q-5 -6 0 -6Q5 -6 6.5 -10.5Z','#9fb4b8',1,.7);C(g,O(0,-10.5,6.5,1.8),'#3a2430',0,.7)};
const bram=g=>{for(const p of['M-7 2Q-6 -9 2 -7Q9 -4 6 3','M-8 -5Q-1 -1 7 -8M-6 5Q2 -3 8 5'])L(g,p,INK,3.6),L(g,p,'#3f9a4a',2.2);for(const[x,y]of[[-5,-4],[2,-7],[6,-1],[-2,1],[4,4],[-6,4],[-1,-4]])C(g,`M${x-1.3} ${y}L${x+.3} ${y-3.4}L${x+1.3} ${y}Z`,'#ffe7c2',0,.4);C(g,O(0,-1,1.8),'#e0315a',.5,.5);C(g,O(5,-5,1.5),'#e0315a',.5,.5)};
const jar=g=>{C(g,'M-3.5 -11Q-8 -7 -6.4 -2Q-5 1 0 1Q5 1 6.4 -2Q8 -7 3.5 -11Z','#e08a4a',1.5,.8);C(g,B(-4,-13,8,2.6,1),'#f0a868',.5,.7);L(g,'M-6.4 -5.6L-3.2 -3.6L0 -5.6L3.2 -3.6L6.4 -5.6','#fff0c8',.9)};
const bush=c=>g=>{C(g,'M-8 0Q-10 -6 -5.4 -8.4Q-3 -13 2 -11.4Q8 -11.4 7.4 -6Q9.6 -2 6.6 .6Q0 2.4 -8 0Z',c,1.8,.8);F(g,O(-2.6,-7.6,2,1.2,-.4),'#ffffff50');for(const[x,y]of[[-4,-3],[3,-6],[4,-2]])F(g,O(x,y,.9),'#ff6a8a')};
const stone=g=>{C(g,B(.6,-3,14.8,18.4,2),'#8f9fb0',1.4,.9);C(g,B(.6,-3,14.8,13,2),'#b9c8d2',1,.7);L(g,'M8 -.5L11.4 3.5L8 7.5L4.6 3.5Z','#6f8296',1)};
const post=g=>{C(g,B(-3,-13,6,14,1.4),'#a5683a',1,.8);C(g,O(0,-13,4.4,3),'#e6b777',.6,.8);L(g,'M-3.4 -7.6L3.4 -7.6M-3.4 -5.8L3.4 -5.8','#ff7a96',1.1)};
const levr=on=>g=>{C(g,B(-5,-4,10,5,1.4),'#8f9fb0',.8,.8);const s=on?1:-1;L(g,`M0 -3L${s*5} -12`,INK,2.8);L(g,`M0 -3L${s*5} -12`,'#d9e4ea',1.4);C(g,O(s*5,-12.6,2.3),on?'#63d04c':'#e8402c',.6,.7)};
const ice=g=>{C(g,B(.5,-4,15,19.4,2.4),'#8fc8f0',1.5,.9);C(g,B(.5,-4,15,13,2.4),'#c6ebff',1,.7);L(g,'M4 6L9 -1M8 7L11 2.6','#fff',1.1)};
const gemS=g=>{C(g,B(-5,-3,10,4,1),'#8f9fb0',.6,.8);C(g,'M0 -17L5 -11L3 -3L-3 -3L-5 -11Z','#8a9ac0',1,.8)},gemL=g=>{C(g,B(-5,-3,10,4,1),'#8f9fb0',.6,.8);C(g,'M0 -17L5 -11L3 -3L-3 -3L-5 -11Z','#ffe27a',1,.8);F(g,'M-1 -14L1.6 -10L-.6 -6Z','#fff')};
const mirr=k=>g=>{C(g,B(-4,-2,8,3.4,1),'#8a5230',.5,.8);const s=k=='y'?1:-1;g.save();g.translate(0,-8);g.rotate(s*-.785);C(g,B(-8,-1.9,16,3.8,1.2),'#ffc933',.6,.8);F(g,B(-6.8,-1,13.6,2,.6),'#e6f8ff');g.restore()};
const sunS=g=>{C(g,B(-7,-14,14,15,2),'#8a5a80',1,.9);C(g,O(0,-7,5),'#fff6c0',.6,.9);for(let i=0;i<8;i++){const a=i*.785;L(g,`M${Math.cos(a)*6.2} ${-7+Math.sin(a)*6.2}L${Math.cos(a)*7.8} ${-7+Math.sin(a)*7.8}`,'#ffd23f',1)}};
const HP='M0 -2.6Q-2 -5.4 -4.2 -3.6Q-6 -1.4 0 3.6Q6 -1.4 4.2 -3.6Q2 -5.4 0 -2.6Z',GEM='M0 -5L3.6 -1.4L0 5L-3.6 -1.4Z';
const shadow=(g,x,y,a,b=a*.38)=>F(g,O(x,y,a,b),'#0a1c2a50');
const label=(g,s,y,z=9)=>{g.font=`800 ${z}px "Grenze Gotisch",Georgia,serif`;while(g.measureText(s).width>184&&z>6)g.font=`800 ${--z}px "Grenze Gotisch",Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=2.4;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(s,96,y);g.fillStyle='#fff3cf';g.fillText(s,96,y)};
const dark=document.createElement('canvas');dark.width=192;dark.height=144;const dg=dark.getContext('2d');
const glow=document.createElement('canvas');glow.width=glow.height=128;{const g=glow.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#ffb54a70');r.addColorStop(.4,'#ff8a2a30');r.addColorStop(1,'#ff6a1f00');g.fillStyle=r;g.fillRect(0,0,128,128)}
const heroArt=who=>who=='nate'?dad:hero;
function heroSpr(who,d,f,hat){return spr(['H',who,who=='nate'?DADRED:HOOD,d,f,hat].join(),44,46,22,40,g=>{heroArt(who)(g,d,f);if(hat&&HATS[hat]){if(who=='nate')g.translate(0,-3);if(d=='right'||d=='left')g.translate(d=='right'?1:-1,0);HATS[hat](g)}})}
function blade(g,who,fire,t,bricks){sword(g,fire,t,who=='nate');if(bricks&&who!='nate'){const c=['#e8402c','#ffc933','#3fae58','#8a4ad0'];for(let i=0;i<bricks;i++)C(g,B(3.4+i*3,-2.5,2.4,5,.5),c[i],.3,.5)}else if(bricks)for(let i=0;i<bricks;i++)C(g,O(5+i*3,0,.9),['#e8402c','#35d0c0','#3fae58','#b48aff'][i],.2,.4)}
const door=(g,s)=>{const M=s.m,done={};M.forEach((r,y)=>r.forEach((k,x)=>{const shut=k==':'&&s.boss&&s.h.y<127.5;if(!'DKO'.includes(k)&&!shut)return;const X=x*16,Y=y*16,c=k=='K'?'#9a6a3a':k=='O'?'#a82c3c':shut?'#5a5a70':'#8a5230';C(g,B(X+.6,Y+.4,14.8,15.2,1.4),c,1,.9);L(g,x==0||x==11?`M${X+5} ${Y+1}L${X+5} ${Y+15}M${X+11} ${Y+1}L${X+11} ${Y+15}`:`M${X+1} ${Y+5}L${X+15} ${Y+5}M${X+1} ${Y+11}L${X+15} ${Y+11}`,mix(c,-.35),1.3);
    const a=x==0||x==11?[X+8,Y+(y==3?16:0)]:[X+(x==5?16:0),Y+8];if(k=='K'&&(x==6||y==4)){C(g,B(a[0]-4,a[1]-3.4,8,7.4,1.4),'#ffd23f',.7,.8);F(g,O(a[0],a[1]-.4,1.2),INK);F(g,B(a[0]-.6,a[1],1.2,2.6),INK)}if(k=='O'&&x==6)at(g,a[0],a[1]+3,.26,g=>crown(g,4,.3));if(k=='D'&&x==6){C(g,O(a[0]-3,a[1],1.4),'#ffd23f',.3,.5);C(g,O(a[0]+3,a[1],1.4),'#ffd23f',.3,.5)}}))};
// ---- the family, drawn by the shared cast.js. Props are ours.
const castImg=(g,id,sz=34,d='down',pose='',x=0,y=0,px=160)=>g.drawImage(CastKit.sprite(id,px,d,0,pose),x-sz/2,y-sz*.955,sz,sz);
const loaf=(g,x,y)=>at(g,x,y,1,g=>{C(g,'M-3.4 0Q-4 -3.4 0 -3.6Q4 -3.4 3.4 0Z','#e0a050',.8,.6);L(g,'M-1.2 -2.8L-.6 -1.4M1 -2.8L1.6 -1.4','#fff0c8',.5)});
const CASTP={
 juniper:(g,t)=>at(g,9,-5,1,g=>{C(g,'M-4 -5L4 -6L4.6 2L-3.6 3Z','#fff0c8',.5,.7);L(g,'M-2.4 -2.6Q0 -4 1 -1T3.4 .4','#e0315a',.7)}),
 maple:(g,t)=>{at(g,10,0,1,g=>{loaf(g,-2,-4.6);loaf(g,2.4,-4.8);loaf(g,.2,-6.6);C(g,'M-6 -5L6 -5L4.8 0L-4.8 0Z','#b9824a',1,.8);L(g,'M-5.4 -3.2L5.4 -3.2M-5 -1.6L5 -1.6','#8a5a30',.5)});for(let i=0;i<2;i++)L(g,`M${8.6+i*3} ${-10-((t*3+i*2)%4)}q1.4 -1.4 0 -2.8`,'#ffffffb0',.8)},
 pixie:(g,t)=>at(g,9,0,1,g=>{for(const[x,y,c]of[[-3,-6,'#ff6a8a'],[0,-7.6,'#ffd23f'],[3,-6,'#b48aff'],[-1.4,-5,'#fff'],[1.8,-4.8,'#ff9a4a']]){L(g,`M${x*.5} -3L${x} ${y}`,'#3f9a4a',.7);C(g,O(x,y,1.7),c,.3,.5);F(g,O(x,y,.6),'#8a5230')}C(g,'M-4.4 -4L4.4 -4L3.4 0L-3.4 0Z','#c98a50',.8,.7)}),
 sparky:(g,t,hot)=>{for(let i=0;i<(hot?9:3);i++){const u=(t*(hot?1.1:.6)+i/(hot?9:3))%1,a=i*2.4+1;g.globalAlpha=1-u;at(g,Math.cos(a)*(4+u*(hot?20:9)),-27+Math.sin(a)*(3+u*(hot?15:6)),.5*(1-u*.4),g=>C(g,STAR,['#ffd23f','#ff6ab0','#6ae0ff'][i%3],0,.5))}g.globalAlpha=1},
 blaze:(g,t)=>{const a=-.9+Math.max(0,Math.sin(t*2.6))*1.3;at(g,8,-8,1,g=>{L(g,'M-2 0L12 0',INK,2.8);L(g,'M-2 0L12 0','#b9824a',1.5);L(g,'M7 0L9.6 -2.4',INK,2);L(g,'M7 0L9.6 -2.4','#b9824a',.9)},a)},
 chris:(g,t)=>{at(g,12,1,1,g=>{C(g,'M-2.4 0L-1.6 -4L1.6 -4L2.4 0Z','#4a4a5e',.6,.8);C(g,'M-7 -7.6L6 -7.6L5 -4L-3 -4Q-6.4 -4.6 -7 -7.6Z','#7a8498',.9,.8)});const u=(t*1.1)%1,a=u<.7?-1.1+u*.3:.35-(u-.7)*3;at(g,6.4,-9,1,g=>{L(g,'M0 0L8 0','#8a5230',1.6);C(g,B(6,-2.6,4,5.2,.8),'#9aa6b4',.7,.7)},a);if(u>.68&&u<.86)for(let i=0;i<4;i++)F(g,O(13+Math.cos(i*1.7)*(u-.68)*40,-8-Math.abs(Math.sin(i*1.7))*(u-.68)*40,.8),'#ffd23f')},
 rival:null};CASTP.rival=()=>{};
function castNpc(g,n,s,t){const h=s.h,dx=h.x-(n.x*16+8),dy=h.y-(n.y*16+13),by=Math.hypot(dx,dy)<34,d=by&&Math.abs(dx)>Math.abs(dy)*1.3?(dx>0?'right':'left'):'down';
  if(n.k=='rival'){const w=G.S.who=='nate'?'e':'nate',o=w=='nate'?DADRED:HOOD;setCape(w,w=='nate'?'#c8283a':'#2f6fe0');put(g,heroSpr(w,d,0),0,0);setCape(w,o);return}
  const hot=n.k=='sparky'&&(h.fire||has('crown')),pose=n.k=='sparky'?'cheer':by&&n.k!='chris'&&n.k!='blaze'&&d=='down'?'wave':(t*.35+n.x*.37)%1<.04?'blink':'',hop=hot?Math.abs(Math.sin(t*9))*4:0;at(g,0,-hop,1,g=>castImg(g,n.k,34,n.k=='sparky'?'down':d,pose));CASTP[n.k](g,t,hot)}
const WEATHER={woods:['#9be57a',10],ash:['#ffae6a',16],snow:['#ffffff',34],village:['#fff3b0',6],lake:['#e0f4ff',10],meadow:['#ffe0f0',8],beach:['#ffffff',5]};
function drawRoom(g,s,t,plain){const h=s.h,S=G.S,who=S.who,lights=[[h.x,h.y-8,h.fire||has('crown')?46:27]],Q=[],tt=still?0:t,M=s.m,indoor=s.id[0]=='d';
  g.drawImage(roomBG(s),0,0,192,144);
  // tide pieces sit under everything
  M.forEach((r,y)=>r.forEach((k,x)=>{const X=x*16,Y=y*16;
    if(k=='~'){if(tideLow()){F(g,B(X,Y,16,16),'#c8b078');for(let i=0;i<3;i++)C(g,O(X+4+i*4,Y+5+rnd(x+i,y)*7,2.6,1.9),'#9a8a6a',.5,.5)}else{F(g,B(X-.5,Y-.5,17,17),'#2f9bd0');L(g,`M${X+3} ${Y+8+Math.sin(tt*2+x)}q2.4 -1.6 4.8 0t4.8 0`,'#a8ecff',.8)}}
    if(k=='-'){F(g,B(X-.5,Y-.5,17,17),tideLow()?'#1a2a3c':'#2f9bd0');const b=tideLow()?4:Math.sin(tt*2+x)*.5;g.globalAlpha=tideLow()?.45:1;for(let i=0;i<4;i++)C(g,B(X+i*4+.2,Y+1+b,3.6,14-b,1.2),'#c08a50',.5,.6);g.globalAlpha=1}
    if(k=='w'&&!still&&rnd(x,y)>.6)L(g,`M${X+4} ${Y+8+Math.sin(tt*1.6+x*2)*1.4}q2 -1.4 4 0t4 0`,'#d0f6ff90',.6);
    if(k=='E'){const q=6+Math.sin(tt*4)*1;F(g,B(X,Y,16,16,2),'#ffe27a90');if(x==5){L(g,O(X+16,Y+8,q+6,q),'#fff6c0',1.4);lights.push([X+16,Y+8,34])}}
    if(k=='o'){const on=s.blocks.some(b=>b.x==x&&b.y==y);C(g,B(X+1,Y+1,14,14,2),'#c98a2a',.7);C(g,B(X+3,Y+3,10,on?10:9,1.5),on?'#ffe27a':'#ffc933',.8,.6)}}));
  if(indoor)door(g,s);fxLow(g,s,tt);
  // cold light and cloud shadows lie on the ground, never over a face
  if(!indoor&&!plain){const cold=Math.max(0,4-S.embers)*.045;g.fillStyle=`rgba(30,50,130,${cold})`;g.fillRect(0,0,192,144);if(!still){g.globalAlpha=.17;for(let i=0;i<3;i++)g.drawImage(cloudS,((t*6+i*130)%420)-190,-20+i*44,230,100);g.globalAlpha=1}}
  // light beams
  for(const p of s.beams){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';const d='M'+p.map(q=>`${q[0]} ${q[1]-2}`).join('L');for(const[c,w]of[['#ffd86a30',9],['#ffe9a060',5],['#fffbe0',1.8]])L(g,d,c,w+Math.sin(tt*8)*.4);g.restore();for(const q of p)lights.push([q[0],q[1],20]);for(let i=1;i<p.length;i++)lights.push([(p[i][0]+p[i-1][0])/2,(p[i][1]+p[i-1][1])/2,26])}
  M.forEach((r,y)=>r.forEach((k,x)=>{const X=x*16+8,Y=y*16+13,id=x+','+y;
    if(k=='t'||k=='u'){if(k=='t')lights.push([X,Y-14,44+Math.sin(tt*9+x)*2]);Q.push([Y,()=>{shadow(g,X,Y+1,7);put(g,spr('stand',20,20,10,16,stand),X,Y);if(k=='t')at(g,X,Y-10,1,g=>flame(g,tt+x,1.05))}])}
    else if(k=='b'){const f=s.burn[id];if(f)lights.push([X,Y-6,26]);Q.push([Y-4,()=>{if(f)g.globalAlpha=Math.min(1,f/14);put(g,spr('bram',24,24,12,14,bram),X,Y-5);g.globalAlpha=1;if(f)at(g,X,Y,1,g=>flame(g,t,1.2))}])}
    else if(k=='j')Q.push([Y,()=>{shadow(g,X,Y+1,7);put(g,spr('jar',18,18,9,15,jar),X,Y)}]);
    else if(k=='h')Q.push([Y,()=>{shadow(g,X,Y+1,8);put(g,spr('bush'+s.th,24,20,12,16,bush({snow:'#9cc0d8',ash:'#8a8a5a',woods:'#3f9a4a',beach:'#7ab04a'}[s.th]||'#5ab84c')),X,Y)}]);
    else if(k=='C'||k=='c0'||k=='cc')Q.push([Y,()=>{shadow(g,X,Y,8);put(g,spr('ch'+k,20,20,10,17,g=>chest(g,k=='c0')),X,Y)}]);
    else if(k=='L'){lights.push([X,Y-6,24]);Q.push([Y,()=>{shadow(g,X,Y,4);at(g,X,Y-1+Math.sin(tt*3+x),1,g=>lanternArt(g,tt))}])}
    else if(k=='P')Q.push([Y,()=>{shadow(g,X,Y,5);put(g,spr('post',14,22,7,18,post),X,Y)}]);
    else if(k=='l')Q.push([Y,()=>{F(g,O(X,Y-1,8,5),'#8f9fb0');put(g,spr('lev'+!!s.lever[id],20,20,10,17,levr(s.lever[id])),X,Y)}]);
    else if(k=='m')Q.push([Y,()=>{shadow(g,X,Y,7);at(g,X,Y,1,g=>{C(g,'M-5 1L-3.4 -17L3.4 -17L5 1Z','#e8dcc0',1.2,.9);C(g,'M-4.4 -16L0 -22L4.4 -16Z','#d8483a',.8,.8)});at(g,X,Y-16,1,g=>{for(let i=0;i<4;i++){g.rotate(1.5708);C(g,'M-.6 0L-.6 -12L3.4 -12L2.6 -3Z','#fff6e0',.5,.6)}C(g,O(0,0,1.7),'#8a5230',.4,.6)},s.millT?tt*12:s.mill?tt*1.2:.5)}]);
    else if(k=='W')Q.push([Y,()=>{shadow(g,X,Y,8);at(g,X,Y-8,1,g=>{L(g,O(0,0,8),INK,4);L(g,O(0,0,8),'#a5683a',2.4);for(let i=0;i<3;i++){g.rotate(1.047);L(g,'M-9.6 0L9.6 0',INK,2.8);L(g,'M-9.6 0L9.6 0','#c98a50',1.4)}C(g,O(0,0,2.4),'#ffc933',.5,.7)},(tideLow()?1:0)+(s.wheelT||0)*.12)}]);
    else if(k=='i'){const f=s.melt[id];Q.push([Y,()=>{g.globalAlpha=f?f/40*.8+.1:1;put(g,spr('ice',18,22,1,5,ice),x*16,y*16);g.globalAlpha=1}])}
    else if(k=='S')Q.push([Y,()=>put(g,spr('sun',20,20,10,16,sunS),X,Y)]);
    else if(k=='c')Q.push([Y,()=>{const on=s.lit[id];if(on)lights.push([X,Y-8,26]);put(g,spr('cry'+!!on,16,22,8,19,on?gemL:gemS),X,Y)}]);
    else if(k=='y'||k=='z')Q.push([Y,()=>put(g,spr('mir'+k,24,24,12,18,mirr(k)),X,Y)]);
    else if(k=='v')Q.push([Y+6,()=>{for(let i=0;i<3;i++){const a=tt*.5+i*2.1+x+y;F(g,O(X+Math.cos(a)*4,Y-7+Math.sin(a*1.3)*4,10,7.4),i%2?'#eef6ffb0':'#dbe8f4b0')}}]);
  }));
  for(const b of s.blocks)Q.push([b.py+12,()=>put(g,spr('stone',18,22,1,5,stone),b.px,b.py)]);
  if(s.R.props)for(const p of s.R.props)if(p[0]=='hearth')Q.push([p[2]*16+26,()=>{const X=p[1]*16+16,Y=p[2]*16+24;shadow(g,X,Y+1,19);at(g,X,Y,1,g=>{C(g,'M-16 1L-13 -9L13 -9L16 1Q0 6 -16 1Z','#9aa6b4',1.8,1);C(g,'M-17 -14Q-14 -6 0 -6Q14 -6 17 -14Z','#b6c2ce',1.6,1);C(g,O(0,-14,17,4.4),'#3a2430',0,1)});for(let i=0;i<S.embers;i++)at(g,X+[-8,8,0,0][i],Y-12+[0,0,2,-3][i],1,g=>flame(g,tt+i,1.5))}]);
  for(const n of s.R.npc||[]){if(n.k=='chicken'&&s.angry)continue;Q.push([n.y*16+13,()=>{const X=n.x*16+8,Y=n.y*16+13,bob=Math.sin(tt*2+n.x)*.4;shadow(g,X,Y,6);at(g,X,Y,n.k=='kid'?.85:1,g=>{g.scale(1,1+bob*.03);CASTP[n.k]?castNpc(g,n,s,tt):n.k=='mabel'?at(g,0,0,.72,goat):n.k=='chicken'?chicken(g,tt):folk(g,FOLK[n.k])})}])}
  for(const d of s.drops)if(d.l>120||d.l&4)Q.push([d.y-3,()=>at(g,d.x,d.y-6+Math.sin(tt*5+d.x),1,g=>d.k=='heart'?C(g,HP,'#ff3a5a',.9,.8):C(g,GEM,'#35d0c0',1,.8))]);
  for(const r of s.roots){if(r.l>26){F(g,O(r.x,r.y-1,10,5.4),'#3a102060');L(g,O(r.x,r.y-1,10-(r.l%12)*.3,5.4-(r.l%12)*.16),'#ff5a3a',1.1);if(r.k!='root'){const u=(r.l-26)/44;at(g,r.x,r.y-4-u*90,1,g=>r.k=='ball'?C(g,O(0,0,4.6),'#3a3448',1,.8):C(g,'M-4 -10L4 -10L0 6Z','#c6ebff',1,.8))}}else Q.push([r.y+3,()=>{const k=Math.min(1,(27-r.l)/4,r.l/7);g.save();g.translate(r.x,r.y+2);g.scale(1,k);if(r.k=='ball')for(const a of[-1,0,1])C(g,O(a*6,-3,5-Math.abs(a),4),a?'#ffae1f':'#ff6a1f',.6,.6);else for(const[x,u,a]of[[-6,.75,-.25],[6,.8,.25],[0,1.15,0]])at(g,x,0,u,g=>C(g,'M-3.6 1Q-3 -12 2 -20Q3 -10 4 1Z',r.k=='ice'?'#a8dcff':'#8a5230',1.2),a);g.restore()}])}
  for(const f of s.foes)Q.push([f.y+(f.k==5?8:0),()=>{const q=Math.sin(tt*8+f.a)*.09,fl=f.k==5?5+Math.sin(tt*5+f.a)*2:0;shadow(g,f.x,f.y,f.small?5:7);flash=f.hit&3?1:0;const X=f.x,Y=f.y-fl;
    if(f.k==1){const z=f.small?.66:1;put(g,spr('gloop',22,22,11,19,g=>gloop(g)),X,Y,z*(1-q),z*(1+q))}
    if(f.k==2)put(g,spr('nut'+!!f.sh,34,32,15,28,g=>nut(g,f.sh)),X,Y,(f.d=='right'?-1:1)*.86,.86+q*.2);
    if(f.k==3)put(g,spr('gr'+f.hid,26,24,13,21,g=>grumble(g,f.hid)),X,Y+(f.hid?2:0),.9,f.hid?.72:.9+q*.6);
    if(f.k==4)put(g,spr('crab'+!!(f.open||f.tip),38,26,18,21,g=>teacrab(g,f.open||f.tip)),X,Y-(f.tip?4:0),.84,.84,f.tip?2.6+Math.sin(tt*14)*.1:q*.3);
    if(f.k==5)put(g,spr('shiv',38,26,19,21,shiver),X,Y,.86,.86*(1+q*1.6));
    if(f.k==6)put(g,spr('angry',22,24,10,21,g=>chicken(g,0,1)),X,Y-Math.abs(q)*20,h.x<X?-1:1,1);
    flash=0;if(f.stun)for(let i=0;i<2;i++)at(g,X+Math.cos(tt*5+i*3.14)*7,Y-19,.7,g=>C(g,STAR,'#ffe04d',.3,.6))}]);
  const q=s.boss;if(q&&!q.gone)Q.push([q.y,()=>drawBoss(g,s,q,tt)]);
  // ghost of the rival's best run
  const gh=G.ghost&&S.run&&!S.run.out&&ghostAt(G.ghost,S.run.t-(G.ghost.dl||0)*60);if(gh&&gh.id==s.id)Q.push([gh.y-.1,()=>{g.globalAlpha=.42;put(g,heroSpr(G.ghost.who,gh.d,S.run.t%18<9?1:0),gh.x,gh.y);g.globalAlpha=1}]);
  Q.push([h.y,()=>drawHero(g,s,tt)]);
  Q.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
  for(const a of s.shots){shadow(g,a.x,a.y+10,4);if(a.steam)for(let i=0;i<3;i++)F(g,O(a.x-a.vx*i*3,a.y-a.vy*i*3,6-i*1.4),a.back?'#ffe9a0c0':'#ffffffc0');else if(a.orb){F(g,O(a.x,a.y,6.5),'#2a1838');F(g,O(a.x,a.y,4.4),'#8a5ac8');F(g,O(a.x-1,a.y-1,1.6),'#e0c8ff')}else put(g,spr('acorn',16,18,8,9,acorn),a.x,a.y,1,1,tt*(a.back?16:7))}
  for(const f of s.fly){if(f.l>f.n)continue;const u=1-f.l/f.n,x=f.x+(f.tx-f.x)*u,y=f.y+(f.ty-f.y)*u;lights.push([x,y,28]);at(g,x,y+4,1,g=>flame(g,t*2,1.1))}
  for(const b of s.bits)F(g,O(b.x,b.y,1.5*Math.min(1,b.l/12)+.2),b.c);
  fxHigh(g,s,tt,lights);if(plain)return;
  if(indoor){const H=TH[s.th];dg.globalCompositeOperation='source-over';dg.clearRect(0,0,192,144);dg.fillStyle=H.dark;dg.fillRect(0,0,192,144);dg.globalCompositeOperation='destination-out';if(q&&!q.gone)lights.push([q.x,q.y-22,58]);
    for(const[x,y,r]of lights){const z=dg.createRadialGradient(x,y,r*.2,x,y,r*1.5);z.addColorStop(0,'#000f');z.addColorStop(.5,'#000a');z.addColorStop(1,'#0000');dg.fillStyle=z;dg.fillRect(x-r*1.5,y-r*1.5,r*3,r*3)}
    g.drawImage(dark,-2,-2,196,148);g.globalCompositeOperation='lighter';for(const[x,y,r]of lights)if(r>40&&r!=58)g.drawImage(glow,x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over'}
  else{if(S.embers>3){g.fillStyle='#ffb04a18';g.fillRect(0,0,192,144)}
    if(!still){const[c,n]=WEATHER[s.th];for(let i=0;i<n;i++){const v=s.th=='snow'?14:s.th=='ash'?-7:5,y=((rnd(i)*160+t*v*(1+rnd(i,2)))%160+160)%160-8,x=(rnd(i,5)*200+Math.sin(t*.7+i)*9+t*3)%200-4;g.globalAlpha=.75;F(g,O(x,y,.7+rnd(i,7)*.8),c)}g.globalAlpha=1}}}
// ---- atmosphere
const cloudS=(()=>{const c=document.createElement('canvas');c.width=180;c.height=90;const g=c.getContext('2d');g.filter='blur(6px)';g.fillStyle='#12305a';for(const[x,y,a,b]of[[60,50,44,22],[95,38,40,24],[125,54,38,20]]){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}return c})();
function fxLow(g,s,t){const M=s.m,wet=[];M.forEach((r,y)=>r.forEach((k,x)=>{if(k=='w'||k=='~'&&!tideLow())wet.push([x,y])}));
  for(const[x,y]of wet){const u=(t*.5+rnd(x,y)*3)%3;if(u<1){g.globalAlpha=Math.sin(u*3.14)*.9;at(g,x*16+3+rnd(y,x)*10,y*16+3+rnd(x+y)*9,.34,g=>C(g,STAR,'#ffffff',0,0));g.globalAlpha=1}}
  if(s.th=='tide'){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=16+rnd(i,2)*150,y=22+rnd(i,3)*104,r=8+rnd(i,4)*8+Math.sin(t*1.3+i)*2;L(g,`M${x-r} ${y}Q${x-r*.3} ${y-r*.6+Math.sin(t*2+i)*2} ${x} ${y}T${x+r} ${y+Math.cos(t+i)*2}`,'#5fd0ff26',1.6)}g.restore()}
  if(s.th=='frost'||s.th=='snow')for(let i=0;i<9;i++){const u=(t*.7+rnd(i)*4)%4;if(u<1){g.globalAlpha=Math.sin(u*3.14);at(g,rnd(i,11)*180+6,rnd(i,12)*110+20,.45,g=>C(g,STAR,'#ffffff',0,0),u);g.globalAlpha=1}}}
function fxHigh(g,s,t,lights){const M=s.m,ind=s.id[0]=='d';if(still)return;
  if(!ind){
    g.save();g.globalCompositeOperation='lighter';if(!['ash','snow'].includes(s.th))for(let i=0;i<5;i++){const x=i*46-30+Math.sin(t*.13+i)*10,w=12+rnd(i)*16,a=.045+.035*Math.sin(t*.5+i*1.9);const q=g.createLinearGradient(x,0,x+50,120);q.addColorStop(0,`rgba(255,240,170,${a*2})`);q.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=q;g.beginPath();g.moveTo(x,-4);g.lineTo(x+w,-4);g.lineTo(x+w+74,140);g.lineTo(x+54,140);g.fill()}
    for(const[x,y,r]of lights.slice(1))if(r>20)g.drawImage(glow,x-r*.8,y-r*.8,r*1.6,r*1.6);if(s.h.fire||has('crown'))g.drawImage(glow,s.h.x-26,s.h.y-34,52,52);
    if(s.th=='woods'||s.th=='meadow')for(let i=0;i<7;i++){const x=96+Math.sin(t*.3+i*2.2)*84,y=72+Math.cos(t*.23+i*1.7)*56,a=.5+.5*Math.sin(t*2.4+i*2);g.globalAlpha=a;g.drawImage(glow,x-7,y-7,14,14);F(g,O(x,y,.8),'#fff6b0')}g.restore();g.globalAlpha=1}
  else{const c={root:'#ffd27a',tide:'#bff0ff',frost:'#ffffff',keep:'#c89aff'}[s.th];for(let i=0;i<14;i++){const sp=s.th=='frost'?-6:5+rnd(i,4)*6,y=((rnd(i,1)*144-t*sp)%144+144)%144,x=rnd(i,2)*180+6+Math.sin(t*.8+i*2)*6;g.globalAlpha=.25+.45*Math.abs(Math.sin(t*1.3+i));if(s.th=='tide')L(g,O(x,y,1+rnd(i,3)*1.4),c,.5);else F(g,O(x,y,.5+rnd(i,3)*.8),c)}g.globalAlpha=1;
    if(s.th=='keep'||s.boss){for(let i=0;i<4;i++){const x=((t*5+i*60)%260)-40;g.globalAlpha=.1;g.drawImage(cloudS,x,98+Math.sin(t*.4+i)*6,120,52)}g.globalAlpha=1}}
  if(s.won&&s.won<110){const q=s.boss,u=s.won/110;if(q){g.save();g.globalCompositeOperation='lighter';g.translate(q.x,q.y-24);g.rotate(s.won*.012);g.globalAlpha=Math.sin(Math.min(1,u*1.15)*3.14);for(let i=0;i<12;i++){g.rotate(.5236);F(g,`M0 0L160 -${5+u*9}L160 ${5+u*9}Z`,i%2?'#ffae1f50':'#fff3b050')}g.drawImage(glow,-90,-90,180,180);g.restore()}if(s.won<9){g.fillStyle=`rgba(255,248,224,${1-s.won/9})`;g.fillRect(0,0,192,144)}}}
// ---- big boss introduction card
const CARD={gnash:['Old Gnash','The stump that bites back','#2f8f6a','#123c3a',g=>at(g,0,0,1,g=>gnash(g,{t:.1}))],pinch:['Admiral Pinch','Terror of the tide pools','#2f7fd0','#0e2f5c',g=>at(g,0,4,.84,g=>pinch(g))],wyrm:['The Kettlewyrm','Hot breath, cold heart','#7a9af0','#2c3f86',g=>at(g,-6,4,.74,g=>wyrm(g,{t:.1}))],king:['King Ashmantle','He only wanted to be warm','#8a3a6a','#200f30',g=>at(g,0,6,.7,g=>king(g,{lit:0,t:.1}))]};
function bossCard(g,k,f){const[n,sub,c1,c2,art]=CARD[k],e=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3),a=e(f/16),out=e((f-112)/14),X=-210*(1-a)+220*out;g.setTransform(Z,0,0,Z,0,0);g.fillStyle=`rgba(10,6,20,${.72*a*(1-out)})`;g.fillRect(0,0,192,144);
  g.save();g.beginPath();g.moveTo(0,30-X*.05);g.lineTo(192,14);g.lineTo(192,112);g.lineTo(0,130);g.closePath();g.clip();g.translate(X,0);g.fillStyle=c2;g.fillRect(-220,0,640,144);
  g.save();g.translate(128,74);g.rotate(f*.004);for(let i=0;i<16;i++){g.rotate(.3927);F(g,'M0 0L230 -18L230 18Z',c1+(i%2?'90':'50'))}g.restore();for(let i=0;i<16;i++){const x=((rnd(i)*420-f*(5+rnd(i,2)*7))%420+420)%420-120;L(g,`M${x} ${16+rnd(i,3)*110}l${22+rnd(i,4)*30} -2`,'#ffffff40',1)}
  const z=1.42+f*.0012,q=spr('card'+k,170,150,80,122,art);g.drawImage(q.c,136-q.ox*z*.92+(1-a)*80,128-q.oy*z*.92,q.w*z*.92,q.h*z*.92);g.restore();
  L(g,`M0 30L192 14M0 130L192 112`,'#ffc933',2);g.save();g.translate(X*.6+6,0);g.rotate(-.085);const T=(s,y,z,c,l)=>{g.font=`800 ${z}px "Grenze Gotisch",Georgia,serif`;g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=l;g.strokeStyle=INK;g.strokeText(s,0,y);g.fillStyle=c;g.fillText(s,0,y)};const w=n.split(' ');w.length>1?(T(w[0],82,23,'#fff3cf',5),T(w.slice(1).join(' '),102,29,'#ffd23f',5)):T(n,98,24,'#ffd23f',5);T(sub,121,9,'#fff',2.6);g.restore()}
const STAR='M0 -4L1.2 -1.2L4 -1L1.9 .9L2.6 4L0 2.3L-2.6 4L-1.9 .9L-4 -1L-1.2 -1.2Z';
function ghostAt(G2,t){const r=G2.rec,u=(t-1)/12,at=i=>{i*=4;return i>=0&&i+3<r.length?{id:recIds[r.charCodeAt(i)-36],x:(r.charCodeAt(i+1)-36)*2+1,y:(r.charCodeAt(i+2)-36)*2+1,d:{u:'up',d:'down',l:'left',r:'right'}[r[i+3]]}:null},i=Math.floor(u),a=at(i),b=at(i+1);if(a&&b&&a.id==b.id&&Math.hypot(a.x-b.x,a.y-b.y)<50){const k=u-i;a.x+=(b.x-a.x)*k;a.y+=(b.y-a.y)*k}return a}
function drawBoss(g,s,q,t){const a=s.won?Math.max(0,1-s.won/80):1;if(!a)return;const k=Math.sin(t*(q.st=='dizzy'||q.st=='stuck'||q.st=='hiccup'?9:3))*.02,mad=q.hp<=q.max/2,tk=(t*8&3);g.globalAlpha=a;flash=q.hit&3?1:0;let top=58;
  if(q.k=='gnash'){const op=q.st=='spit'&&q.tm<30;shadow(g,q.x,q.y,31,9);put(g,spr('gn'+(q.st=='dizzy'?'z'+tk:op?'o':'i')+mad,100,70,50,62,g=>gnash(g,{open:op,stun:q.st=='dizzy',mad,t:tk*.16})),q.x,q.y-2,1+k,(1-k)*(s.won?a:1))}
  if(q.k=='pinch'){shadow(g,q.x,q.y,q.shell?30:22,8);const w=q.st=='charge'?Math.sin(t*30)*1.5:0,n=q.shell?'':'n';put(g,spr('pi'+n,110,96,50,86,g=>pinch(g,{noship:!q.shell})),q.x+w,q.y,.82*(1+k),.82*(1-k),q.st=='stuck'?.12*Math.sin(t*12):0);if(q.ship&&q.ship.t<50){const u=q.ship.t++/50;at(g,q.ship.x+u*40,q.ship.y-u*90,.82*(1-u*.5),g=>pinchShip(g),u*5)}top=60}
  if(q.k=='wyrm'){shadow(g,q.x,q.y,36,9);put(g,spr('wy'+tk,140,116,56,106,g=>wyrm(g,{t:tk*.2})),q.x,q.y+2,.66*(1+k),.66*(1-k));if(q.st=='hiccup'){g.globalAlpha=.5+.4*Math.sin(t*12);F(g,O(q.x+1,q.y-7,11,10),'#ffe27a');g.globalAlpha=1}top=62}
  if(q.k=='king'){const kn=q.st=='kneel'?.82:1,fl=q.st=='dark'?4+Math.sin(t*3)*2:0;shadow(g,q.x,q.y,20,6);put(g,spr('ki'+(3-q.hp)+tk,100,120,50,112,g=>king(g,{lit:3-q.hp,t:tk*.2})),q.x,q.y-fl,.6,.6*kn);if(q.wisp){F(g,O(q.wisp.x,q.wisp.y,6),'#1a0f26');F(g,O(q.wisp.x,q.wisp.y,3.6),'#8a5ac8');F(g,O(q.wisp.x-1.4,q.wisp.y-.6,.9),'#fff');F(g,O(q.wisp.x+1.4,q.wisp.y-.6,.9),'#fff')}}
  flash=0;g.globalAlpha=1;if(['dizzy','stuck','hiccup','kneel'].includes(q.st)&&!s.won)for(let i=0;i<3;i++){const u=t*4+i*2.1;at(g,q.x+Math.cos(u)*19,q.y-top+Math.sin(u)*4,1,g=>C(g,STAR,'#ffe04d',.4,.6))}}
function drawHero(g,s,t){const h=s.h,S=G.S,who=S.who,A=heroArt(who),fire=h.fire||has('crown')?1:0;setCape(who,S.cape);
  if(s.over){at(g,h.x,h.y-5,1,g=>A(g,'down'),1.5);return}
  if(h.fall){const u=Math.max(0,1-h.fall/30);at(g,h.x,h.y-4+h.fall*.2,u,g=>A(g,'down'),h.fall*.3);return}
  shadow(g,h.x,h.y,6.5);if(h.inv&4)return;
  if(s.get){put(g,heroSpr(who,'down',0,S.hat),h.x,h.y);const k=/^gems/.test(s.get.k)?'gems':s.get.k;for(let i=0;i<8;i++){const a=i*.785+t;L(g,`M${h.x+Math.cos(a)*11} ${h.y-36+Math.sin(a)*11}L${h.x+Math.cos(a)*16} ${h.y-36+Math.sin(a)*16}`,'#ffe27a',1.3)}at(g,h.x,h.y-28,1.15,g=>ICON[k](g));return}
  const[vx,vy]=DIR[h.d],f=h.mv?t*9&1:0,sw=()=>{if(h.blow){at(g,h.x+vx*8,h.y-8+vy*5,.42,horn,vy?vy*1.3:0,h.d=='left'?-1:1);for(let i=0;i<3;i++){const u=((26-h.blow)*3+i*12);L(g,vx?`M${h.x+vx*(14+u)} ${h.y-14}q${vx*5} 7 0 14`:`M${h.x-7} ${h.y-8+vy*(14+u)}q7 ${vy*5} 14 0`,'#ffffffc0',1.4)}return}
    if(h.shield){at(g,h.x+vx*7,h.y-3+vy*4-(h.d=='up'?4:0),vx?.42:.5,shield,0,vx?.6:1);return}
    if(!h.sw&&!fire)return;g.save();g.translate(h.x+(h.sw?vx*6:h.d=='left'?-6:6),h.y-7+(h.sw?vy*5:0));g.rotate(h.sw?Math.atan2(vy,vx)+(h.sw-8)*.19:h.d=='left'?-2.2:-.9);if(h.sw){const q=fire?['#ff5a1f70','#ffae1fa0','#fff3b0d0']:['#9fd0ff50','#dff2ff90','#ffffffd0'];F(g,'M21 -1A21 21 0 0 1 -1 21Q11 12 12 -1Z',q[0]);F(g,'M20 -1A20 20 0 0 1 5 19.4Q13 11 14 -1Z',q[1]);F(g,'M19 -1A19 19 0 0 1 10 16Q15 9 16.4 -1Z',q[2])}blade(g,who,fire,t,bladeBricks());g.restore()};
  const tong=()=>{const q=h.tongue;if(!q)return;const[a,b]=DIR[q.d],x=h.x+a*q.len,y=h.y-7+b*q.len;L(g,`M${h.x+a*8} ${h.y-7+b*4}L${x} ${y}`,INK,3.4);L(g,`M${h.x+a*8} ${h.y-7+b*4}L${x} ${y}`,'#ff7a96',2);C(g,O(x,y,2.6),'#ff7a96',.5,.7);at(g,h.x+a*8,h.y-4+b*4,.34,frog0,0,q.d=='left'?-1:1)};
  if(h.d=='up'){sw();tong()}put(g,heroSpr(who,h.d,f,has('crown')&&!S.hat?'crown':S.hat),h.x,h.y-(f?.7:0));if(h.d!='up'){sw();tong()}}
// whole frame, including room slides and messages
let hiC=null;
function paint(g,t,lens){const s=G.s;if(!s)return;const X=lens?1:Z;if(lens){hiC=hiC||Object.assign(document.createElement('canvas'),{width:192,height:144});const q=hiC.getContext('2d',{willReadFrequently:true});frame(q,1,s,t,1);const im=q.getImageData(0,0,192,144),d=im.data,P=[[8,24,32],[52,104,86],[136,192,112],[224,248,208]];for(let i=0;i<d.length;i+=4){const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11-20)*1.14,c=P[l<52?0:l<112?1:l<176?2:3];d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}q.putImageData(im,0,0);g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(hiC,0,0,768,576);g.imageSmoothingEnabled=true;g.setTransform(Z,0,0,Z,0,0)}else frame(g,Z,s,t,0);texts(g,s)}
function frame(g,z,s,t,lens){g.setTransform(z,0,0,z,0,0);g.fillStyle=INK;g.fillRect(0,0,192,144);
  if(G.slide){const u=G.slide.t/22,e=u*u*(3-2*u),[dx,dy]=DIR[G.slide.d];g.save();g.translate(-dx*192*e,-dy*144*e);drawRoom(g,{...G.slide.from,h:{...G.slide.from.h,x:-99,y:-99}},t,1);g.restore();g.save();g.translate(dx*192*(1-e),dy*144*(1-e));drawRoom(g,s,t,1);g.restore();
    if(s.id[0]=='d'){g.fillStyle=TH[s.th].dark.slice(0,7)+'70';g.fillRect(0,0,192,144)}return}
  if(s.shake&&!still)g.translate(Math.sin(s.shake*3)*1.4,Math.cos(s.shake*5)*.8);drawRoom(g,s,t,lens)}
function texts(g,s){g.setTransform(Z,0,0,Z,0,0);const q=s.boss;
  if(q&&!s.won&&!s.title){C(g,B(46,133,100,6.4,3),'#3a1420',0,.9);F(g,B(47,134,98*Math.max(0,q.hp)/q.max,4.4,2),'#ff5a2a')}
  if(G.warp){const u=Math.abs(20-G.warp.t)/20;g.fillStyle=INK;g.beginPath();g.rect(0,0,192,144);g.arc(s.h.x,s.h.y-6,Math.max(0,u*190-4),0,7,true);g.fill()}
  if(s.over){g.fillStyle='#14082890';g.fillRect(0,0,192,144);label(g,'Get up, hero!',62,20);if(s.over>40)label(g,'Press A to try again',84,11)}
  else if(s.title&&!G.slide&&!G.talk){g.globalAlpha=Math.min(1,s.title/20);label(g,s.R.n,q?40:62,18);g.globalAlpha=1}else if(s.nt&&!G.talk){g.globalAlpha=Math.min(1,s.nt/20);label(g,s.note,q?122:14,10.5);g.globalAlpha=1}}
