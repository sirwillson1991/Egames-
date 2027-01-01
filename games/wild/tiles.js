// Props, places and the map painter.
Object.assign(PROP,{
 bush(k){k.p('M10 88q-8 -22 10 -30q4 -20 28 -18q24 -4 30 16q18 6 12 32q-38 10 -80 0z','#3fa85a',8);k.s('M28 62q6 -8 12 -4M54 56q8 -6 14 0M40 76q8 -6 14 0',3,'#8be0a0');for(const[x,y]of[[30,76],[66,70],[50,64]])k.o(x,y,4,4,'#ff6a7c')},
 hedge(k){k.p('M8 94V26q4 -14 18 -12q12 -10 24 -2q14 -8 24 2q16 -2 18 14v66z','#3f9a45',9);k.s('M22 34q8 -8 14 0M52 30q8 -8 16 0M28 58q8 -8 16 0M60 56q8 -8 14 0M40 80q8 -8 16 0',3.4,'#8be07a');k.p('M8 84h84v11h-84z','#a87a4e',2)},
 rock(k){k.p('M8 90q-4 -30 16 -42q20 -18 44 -4q26 12 24 46q-42 8 -84 0z','#a99a90',9);k.s('M34 52l10 12l-6 14M62 50l-6 14',3,'#7d6e66')},
 mesa(k){k.p('M12 96L22 30q28 -10 56 0L90 96z','#d9703f',9);k.f('M22 30q28 -10 56 0l2 8q-30 -8 -60 0z','#f2a068');k.s('M18 58q32 -8 64 0M16 76q34 -8 70 0',4,'#a84a2a')},
 cactus(k){k.p('M40 96V20q10 -14 20 0v76z','#3f9f5a',5);k.p('M40 62h-14q-10 0 -10 -12v-12q6 -8 11 0v10h13zM60 54h12q12 0 12 -12v-10q-6 -8 -11 0v8h-13z','#3f9f5a',4);k.s('M50 22v70M30 52h6M66 44h8',2,'#8be0a0');k.e(50,12,6,5,'#ff6a9c',0,1)},
 palm(k){k.p('M44 96q4 -34 -2 -56h11q8 24 5 56z','#b5834a',4);k.s('M44 78h13M45 62h12M43 50h11',2.4,'#7a5430');for(const d of['M48 40q-20 -22 -44 -4q18 -2 26 12q8 -6 18 -8z','M48 40q22 -22 46 -2q-18 -2 -26 12q-8 -8 -20 -10z','M48 40q-14 -30 -34 -28q16 6 20 24q6 2 14 4z','M48 40q12 -32 34 -26q-16 4 -20 22q-6 2 -14 4z'])k.p(d,'#3fae6a',4);k.e(44,44,5,5,'#8a5230',0,1);k.e(54,44,5,5,'#8a5230',0,1)},
 crate(k){k.p('M12 30h76v64h-76z','#c98a4a',6);k.s('M12 46h76M12 78h76M30 30v64M70 30v64',3.4,'#8a5428')},
 crag(k){k.p('M4 96L18 46L34 54L48 8L66 40L78 30L98 96z','#8a86a8',9);k.f('M48 8L34 54L44 60L54 24zM18 46l-8 32l10 -8z','#bdb9d8');k.s('M66 40l6 24',3,'#5f5b80')},
 gloom(k){k.p('M42 70h16v26h-18z','#4a3458',4);k.p('M50 2q20 2 22 18q20 6 16 26q10 16 -6 26q-14 8 -24 0q-10 8 -20 0q-14 6 -24 -4q-12 -12 0 -26q-4 -18 14 -22q4 -16 22 -18z','#4f4a9a',12);k.f('M34 26q8 -12 18 -12q-4 8 -18 12zM24 52q4 -10 14 -10q-4 8 -14 10zM58 42q8 -8 16 -4q-6 6 -16 4z','#9a8cff')},
 shroom(k){k.p('M38 94q6 -24 2 -44h20q-4 20 4 44z','#e6dcff',4);k.p('M8 54q0 -44 42 -46q42 2 42 46q-42 14 -84 0z','#3fd0c0',8);for(const[x,y,r]of[[32,28,7],[60,22,6],[72,42,6],[46,44,5]])k.o(x,y,r,r*.8,'#d8fff6')},
 snowpine(k){k.p('M43 78h14v18h-14z','#7a5a48',3);k.p('M50 2l22 30h-8l18 24h-8l16 24q-40 10 -80 0l16 -24h-8l18 -24h-8z','#3f8a8a',10);k.p('M50 2l14 19q-6 6 -10 0q-6 8 -12 2q-4 2 -6 -2zM32 38q6 8 12 0q8 8 14 0q6 6 10 -4l8 12q-26 8 -52 0zM24 62q8 10 16 2q10 8 18 0q10 8 18 -4l10 14q-36 10 -72 0z','#fff',3)},
 icerock(k){k.p('M6 94L20 50L36 62L50 16L70 52L82 42L96 94z','#8fd0f4',9);k.f('M50 16L36 62l10 4zM20 50l-6 26l12 -8z','#e6f8ff')},
 stalag(k){k.p('M8 96L26 30L42 70L56 12L72 62L82 46L94 96z','#8a5a54',9);k.f('M56 12L46 66l8 4zM26 30l-8 42l12 -6z','#b98078')},
 shelf(k){k.p('M4 4h92v92h-92z','#7a4a30',6);for(const y of[12,42,70]){k.f(`M10 ${y}h80v22h-80z`,'#3f2418');let x=12,i=y;while(x<84){const w=6+rnd(i,y)*7,h=14+rnd(y,i)*7;k.f(`M${x} ${y+22-h}h${w}v${h}h${-w}z`,['#e3424a','#3f8fc4','#ffcf3f','#4fb648','#8260d8'][i++%5]);x+=w+1.5}}},
 table(k){k.p('M14 60h10v34h-10zM76 60h10v34h-10z','#8a5428',2);k.p('M4 40q46 -10 92 0v20q-46 8 -92 0z','#d99a58',6);k.e(36,38,8,5,'#fff',0,1);k.e(62,40,6,6,'#ff7a5c',0,2)},
 bed(k){k.p('M8 20h84v74h-84z','#8a5428',3);k.p('M14 26h72v62h-72z','#fff',3);k.p('M14 48h72v42h-72z','#3f78e0',5);k.e(50,36,20,9,'#dfe9ff',0,3);k.s('M14 58h72',4,'#ffcf3f')},
 plant(k){k.p('M30 64h40l-6 30h-28z','#e07a4a',5);k.p('M50 66q-34 -10 -32 -40q24 6 32 40zM50 66q34 -10 32 -40q-24 6 -32 40zM50 66q-16 -30 0 -56q16 26 0 56z','#4fb86a',5)},
 chest(k){k.p('M10 46h80v44h-80z','#c9783a',6);k.p('M10 46q0 -26 40 -26q40 0 40 26z','#e0964a',5);k.p('M10 42h80v9h-80z','#ffcf3f',1);k.p('M42 40h16v18h-16z','#ffcf3f',2);k.o(50,49,3,4,INK)},
 opened(k){k.p('M10 30q0 -22 40 -22q40 0 40 22v10h-80z','#a8632e',4);k.p('M10 50h80v40h-80z','#c9783a',6);k.p('M10 42h80v12h-80z','#3f2418',0)},
 great(k){k.p('M30 90h40v6h-40z','#8f8aa0',1);k.p('M44 56h12v36h-12z','#7a5536',3);k.p('M22 14h56l-8 44h-40z','#6b7a94',4);k.p('M14 16q36 -30 72 0z','#4b3a66',4);k.f('M32 20h36l-5 32h-26z','#34405c');k.e(50,1,4,4,'#ffcf3f',0,1)},
 greatlit(k){k.p('M30 90h40v6h-40z','#8f8aa0',1);k.p('M44 56h12v36h-12z','#7a5536',3);k.p('M22 14h56l-8 44h-40z','#ff9a1f',4);k.p('M14 16q36 -30 72 0z','#4b3a66',4);k.f('M32 20h36l-5 32h-26z','#fff3a8');k.flame(50,51,18);k.e(50,1,4,4,'#ffcf3f',0,1)},
 lever0(k){k.p('M22 70h56v24h-56z','#8a5428',4);k.l('M50 72L24 30',6,'#c6ccdd');k.e(22,26,9,9,'#e3424a')},
 lever1(k){k.p('M22 70h56v24h-56z','#8a5428',4);k.l('M50 72L76 30',6,'#c6ccdd');k.e(78,26,9,9,'#4fb648')},
 bell(k){k.p('M44 60h12v34h-12z','#8a5428',2);k.p('M24 58q4 -8 6 -24q4 -20 20 -20q16 0 20 20q2 16 6 24z','#ffcf3f',5);k.e(50,62,6,5,'#c98a1f',0,1)},
 gull(k){k.p('M50 52q-18 -30 -46 -26q20 6 26 30zM50 52q18 -30 46 -26q-20 6 -26 30z','#c6d1ee',4);k.e(50,58,20,15,'#fff');k.e(36,46,12,11,'#fff');k.p('M26 46l-16 5l16 4z','#ffb01f',1);k.eye(34,44,3.6)},
 bumpA(k){k.p('M92 8v84h-84z','#e3572c',6);k.s('M88 16L16 88',5,'#fff')},bumpB(k){k.p('M8 8l84 84h-84z','#e3572c',6);k.s('M12 16L84 88',5,'#fff')},
 home(k){PROP.house(k)},
 inn(k){k.p('M26 50h60v44h-60z','#fff1d8',6);k.p('M20 54q36 -26 72 0z','#3f8fd0',5);k.p('M12 94L18 24h22l6 70z','#fff',5);k.f('M16 50h27l1 12h-29zM14 76h31l1 12h-33z','#e3424a');k.p('M16 24V8h26v16z','#ffe45c',2);k.p('M12 9q17 -14 34 0z','#e3424a',3);k.p('M58 94V72q8 -10 16 0v22z','#8a5a38',3);k.e(50,68,0.1,0.1,'#fff');k.e(81,68,0.1,0.1,'#fff');k.s('M10 27h38',3)},
 bakery(k){k.p('M16 46h68v48h-68z','#ffe9cf',6);k.p('M12 20h76l4 22h-84z','#ef7f6a',5);k.p('M30 2h40v20h-40z','#fff6e4',2);k.e(50,12,9,7,'#d99a58',2);k.s('M45 10l3 4M50 9l3 4',2,'#8a5026');for(let i=0;i<6;i++)k.p(`M${8+i*14} 42h14v8q-7 9 -14 0z`,i%2?'#fff6e4':'#ef7f6a',1);k.p('M42 94v-26q8 -8 16 0v26z','#8a5a38',3);k.p('M20 62h17v17h-17z','#8fe0ff',2);k.p('M63 62h17v17h-17z','#8fe0ff',2);k.e(54,82,1.6,1.6,'#ffcf3f',0,0)},
 supply(k){k.p('M16 46h68v48h-68z','#dfeed8',6);k.p('M12 20h76l4 22h-84z','#3f8a5a',5);k.p('M30 2h40v20h-40z','#fff6e4',2);k.e(50,12,7,7,'#ffcf3f',2);k.s('M46 12h8M50 8v8',2,'#c98a1f');for(let i=0;i<6;i++)k.p(`M${8+i*14} 42h14v8q-7 9 -14 0z`,i%2?'#fff6e4':'#3f8a5a',1);k.p('M42 94v-26q8 -8 16 0v26z','#8a5a38',3);k.p('M20 62h17v17h-17z','#8fe0ff',2);k.p('M63 62h17v17h-17z','#8fe0ff',2);k.e(54,82,1.6,1.6,'#ffcf3f',0,0)},
 house2(k){k.p('M18 50h64v44h-64z','#fbe6c0',6);k.p('M6 54L26 12h48L94 54q-44 -8 -88 0z','#3f8fa8',8);k.s('M22 34h56M14 46h72',2.4,'#2a6a80');k.p('M42 94v-22q8 -12 16 0v22z','#8a5a38',3);k.e(29,70,7,7,'#8fe0ff',0,2);k.e(71,70,7,7,'#8fe0ff',0,2)},
 cave(k){k.p('M4 96L14 34L34 12L62 6L84 28L96 96z','#a8502e',10);k.p('M30 96V58q20 -28 40 0v38z','#2a1420',4);k.f('M38 96V66q12 -16 24 0v30z','#ff7a2f');k.flame(50,92,16)},
 castle(k){k.p('M6 96V36h10v8h10v-8h10v60zM64 96V36h10v8h10v-8h10v60z','#b9ae9e',6);k.p('M28 96V22h10v9h7v-9h10v9h7v-9h10v74z','#d0c5b5',7);k.p('M40 96V70q10 -14 20 0v26z','#6a4428',3);k.s('M45 66v28M55 66v28',2);k.o(50,48,5,7,INK);k.o(16,58,3,5,INK);k.o(84,58,3,5,INK);k.p('M50 22V4h18l-4 6l4 6h-18','#e3424a',2)},
 library(k){k.p('M8 96V40h84v56z','#5a4a8a',7);k.p('M2 42L50 6L98 42z','#3a2a70',7);k.e(50,30,8,8,'#ffe45c',0,2);for(const x of[18,72])k.p(`M${x} 84V62q5 -8 10 0v22z`,'#ffe08a',2);k.p('M40 96V66q10 -14 20 0v30z','#2a1a4a',3);k.f('M44 96V70q6 -8 12 0v26z','#ffcf3f');for(const x of[12,34,62,84])k.s(`M${x} 46v48`,3,'#8a78c0')},
 ship(k){k.p('M6 62h88l-14 32h-62z','#b5602e',8);k.s('M12 72h78',4,'#ffcf3f');k.l('M50 62V4',5,'#8a5c38');k.p('M54 8q38 20 38 46h-38z','#fff8e2',6);k.p('M46 14q-30 18 -34 40h34z','#ffcf3f',5)},
 skylamp(k){k.p('M20 90h60v8h-60z','#5a5480',2);k.p('M14 30h72l-10 58h-52z','#4b4a70',5);k.p('M6 32q44 -46 88 0z','#33264f',5);k.f('M26 38h48l-7 44h-34z','#22203c');k.s('M42 38v44M58 38v44',3);k.e(50,6,5,5,'#8f8aa0',0,1)},
 skylit(k){k.p('M20 90h60v8h-60z','#5a5480',2);k.p('M14 30h72l-10 58h-52z','#ffb01f',5);k.p('M6 32q44 -46 88 0z','#6b4bc4',5);k.f('M26 38h48l-7 44h-34z','#fff6c0');k.flame(50,82,26);k.e(50,6,5,5,'#ffcf3f',0,1)}});
const tuftOf=(c,px)=>sprite('tf'+c,k=>{k.p('M4 92q2 -34 -2 -48q14 8 18 26q2 -30 14 -42q4 20 6 38q6 -30 20 -42q0 24 2 42q8 -20 20 -28q-2 22 0 30q6 -12 16 -18q-6 20 -6 42q-44 8 -88 0z',c,8);k.s('M20 84q0 -14 -4 -22M44 82q0 -20 -6 -32M70 84q2 -18 6 -26',3,shade(c,.45))},px);
const TH={
 meadow:{b:'#97e07c',a:'#8fda75',t:'#5cba5a',p:'#f6dfa6',pe:'#c9a25c',w:'#4fb7f4',we:'#2b86cf',ws:'#e8cf90',wv:'#d6f3ff',tree:['tree','tree','pine'],low:'bush',g:'#37a85a',fl:['#ff7a9c','#fff','#ffe04d'],sky:['#62c6f2','#dff6e6'],hill:['#9fdcc8','#6cc59a'],gr:['#a6e884','#5fc468']},
 gulch:{b:'#f2bd80',a:'#edb577',t:'#cf8f56',p:'#ffe4b8',pe:'#c98a54',w:'#ff7a2a',we:'#a8341a',ws:'#8a3a22',wv:'#ffe45c',tree:['mesa','mesa','cactus'],low:'rock',g:'#d98a2f',fl:['#ff6a4d','#ffcf3f','#fff'],sky:['#ff9a5c','#ffe2a8'],hill:['#e88a5a','#c9603a'],gr:['#f7c98a','#e0965a']},
 bay:{b:'#f9e7b0',a:'#f5e0a4',t:'#dcc080',p:'#dcae70',pe:'#a87a44',w:'#3fb0ea',we:'#1f80c4',ws:'#fff3cc',wv:'#e6fbff',tree:['palm'],low:'crate',g:'#4fb88a',fl:['#ffb5a0','#fff','#8fe0ff'],sky:['#4fb7f4','#e6fbff'],hill:['#7fd0e8','#3fa0d0'],gr:['#fbeebc','#e8cc88']},
 steps:{b:'#a3b8ac',a:'#9cb1a5',t:'#7a948a',p:'#d6d0e0',pe:'#8a84a0',w:'#6a8fd0',we:'#3f5a98',ws:'#8a84a0',wv:'#cfe0ff',tree:['crag','crag','pine'],low:'rock',g:'#4f8a80',fl:['#ffe45c','#fff','#c9b8ff'],sky:['#5a6aa8','#c6cfe8'],hill:['#8a92b8','#6a7098'],gr:['#b8cbbf','#84a094'],rain:1},
 keep:{b:'#9fd284',a:'#98cb7c',t:'#6aa85a',p:'#d0c8b8',pe:'#8f8678',w:'#5aa0d8',we:'#2f6fa8',ws:'#8f8678',wv:'#d6f3ff',tree:['tree','pine'],low:'bush',g:'#4fa84a',fl:['#e3424a','#fff','#ffcf3f'],wall:'#b0a698',sky:['#7ab8e8','#f2ecd8'],hill:['#b8b0c8','#8a9a80'],gr:['#b0dc90','#70b060']},
 wood:{b:'#4a6a8c',a:'#466585',t:'#6a90b0',p:'#8a8ab8',pe:'#4a4a7c',w:'#3a50a8',we:'#26327a',ws:'#4a4a7c',wv:'#9ab0ff',tree:['gloom','gloom','shroom'],low:'bush',g:'#6a58c0',fl:['#8fffe0','#ffb5ff','#fff6a0'],sky:['#1f1c50','#5a4a98'],hill:['#3a3478','#2a265c'],gr:['#5a7aa0','#3a5078'],dark:1,night:1},
 snow:{b:'#f0f7ff',a:'#e8f1fd',t:'#c4d6f0',p:'#d4def2',pe:'#a8bbdc',w:'#a0dcf6',we:'#6ab4dc',ws:'#fff',wv:'#fff',tree:['snowpine','snowpine','icerock'],low:'icerock',g:'#8fb4e4',fl:['#8fd0f4','#fff','#c9b8ff'],sky:['#4a5aa8','#e8c8e0'],hill:['#b8c4ec','#8a9ad0'],gr:['#fff','#c8daf2'],snow:1},
 cave:{b:'#7a5652',a:'#75524e',t:'#5c3e3c',p:'#96706a',pe:'#5c3e3c',w:'#ff7a2a',we:'#a8341a',ws:'#4a2420',wv:'#ffe45c',tree:['stalag'],low:'rock',g:'#a8603a',fl:['#ff8a24','#ffcf3f','#ffe45c'],wall:'#8a5a54',sky:['#4a2420','#c9582f'],hill:['#7a3a30','#5a2a28'],gr:['#96706a','#5c3e3c'],ember:1},
 inside:{b:'#e0b070',a:'#e0b070',t:'#c99458',p:'#e3574a',pe:'#8a2a28',w:'#4fb7f4',we:'#2b86cf',ws:'#fff',wv:'#fff',tree:['plant'],low:'table',g:'#4fb86a',fl:['#fff'],wall:'#f6e6c4',plank:1,sky:['#ffd79a','#fff0d0'],hill:['#e0b070','#c99458'],gr:['#e8bc80','#c99458']},
 hall:{b:'#8f86b4',a:'#877eac',t:'#6f6694',p:'#c93f4a',pe:'#ffcf3f',w:'#4fb7f4',we:'#2b86cf',ws:'#fff',wv:'#fff',tree:['shelf'],low:'table',g:'#4fb86a',fl:['#fff'],wall:'#6a5f96',sky:['#2a2058','#7a62b0'],hill:['#4a3a80','#3a2a68'],gr:['#9a90c0','#6a5f96'],night:1}};
// ---- map helpers
function grid(w,h,fill){const g=Array.from({length:h},()=>Array(w).fill(fill));const A={g,w,h,
  r(x,y,W,H,c){for(let j=y;j<y+H;j++)for(let i=x;i<x+W;i++)if(g[j]&&i>=0&&i<w)g[j][i]=c;return A},
  p(L,c='p',t=2){for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[d,e]=L[i];A.r(Math.min(a,d),Math.min(b,e),Math.abs(d-a)+t,Math.abs(e-b)+t,c)}return A},
  o(cx,cy,a,b,c){for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(((x-cx)/a)**2+((y-cy)/b)**2<=1&&(g[y][x]=='.'||c=='.'||c=='w'))g[y][x]=c;return A},
  s(c,...L){for(const[x,y]of L)if(g[y])g[y][x]=c;return A},
  edge(seed=1,keep='pd'){for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)if(g[y][x]=='.'&&rnd(x*seed,y)<.05)g[y][x]='f';return A}};return A}
let groundC=null,groundK='';
function ground(M,s){const K=M.id+s;if(groundK==K)return groundC;groundK=K;const c=groundC=groundC||document.createElement('canvas'),T=TH[M.th],W=M.w,H=M.h;c.width=W*16*s;c.height=H*16*s;const g=c.getContext('2d');g.scale(s,s);const at=(x,y)=>M.g[y]?.[x]??'T';
  g.fillStyle=T.b;g.fillRect(0,0,W*16,H*16);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(T.plank){g.strokeStyle=T.t;g.lineWidth=1;g.beginPath();g.moveTo(x*16,y*16+8);g.lineTo(x*16+16,y*16+8);g.moveTo(x*16,y*16);g.lineTo(x*16+16,y*16);g.moveTo(x*16+(y%2?4:11),y*16);g.lineTo(x*16+(y%2?4:11),y*16+8);g.stroke();continue}
    if((x+y)%2){g.fillStyle=T.a;g.fillRect(x*16,y*16,16,16)}if(M.th!='hall'&&rnd(x,y)<.3){g.strokeStyle=T.t;g.lineWidth=1.2;g.lineCap='round';const a=x*16+3+rnd(y,x)*8,b=y*16+5+rnd(x+9,y)*8;g.beginPath();g.moveTo(a,b);g.lineTo(a+1,b+3);g.moveTo(a+4,b-1);g.lineTo(a+3,b+3);g.stroke()}}
  if(!T.plank)for(let i=0;i<W*H/16;i++){const x=rnd(i,31)*W*16,y=rnd(i,32)*H*16,r=14+rnd(i,33)*26;g.fillStyle=(i%2?shade(T.b,.28):T.t)+(i%2?'3a':'2c');g.beginPath();for(const[p,q,k]of[[0,0,1],[r*.8,r*.15,.7],[-r*.7,r*.1,.65]]){g.moveTo(x+p+r*k,y+q);g.ellipse(x+p,y+q,r*k,r*k*.55,0,0,7)}g.fill()}
  const blob=(t,e,c)=>{g.fillStyle=c;g.beginPath();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const A=(a,b)=>t.includes(at(x+a,y+b)),r=5+e;if(A(0,0))g.roundRect(x*16-e,y*16-e,16+e*2,16+e*2,[A(-1,0)||A(0,-1)?0:r,A(1,0)||A(0,-1)?0:r,A(1,0)||A(0,1)?0:r,A(-1,0)||A(0,1)?0:r])}g.fill()};
  blob('p',2,T.pe);blob('p',.5,T.p);if(M.th=='keep')for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(at(x,y)=='p'){g.strokeStyle=T.pe+'66';g.lineWidth=1;g.beginPath();g.roundRect(x*16+1.5,y*16+1.5,6,5,2);g.roundRect(x*16+9,y*16+2,5.500,6,2);g.roundRect(x*16+2,y*16+9,7,5,2);g.roundRect(x*16+10.500,y*16+10,4,4,2);g.stroke()}
  if(M.th!='keep'&&!T.plank)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(at(x,y)=='p'){const n=M.th=='hall'?0:3;for(let i=0;i<n;i++){if(rnd(x*7+i,y)<.45)continue;g.fillStyle=i%2?shade(T.p,.4):T.pe+'70';g.beginPath();g.ellipse(x*16+2+rnd(x+i*9,y+1)*12,y*16+2+rnd(x+1,y+i*9)*12,1+rnd(i,x)*1.3,.8+rnd(i,y)*.7,0,0,7);g.fill()}if(M.th=='hall'&&(x+y)%2){g.fillStyle='#ffffff10';g.fillRect(x*16,y*16,16,16)}}
  const L='wvWacd';blob(L,3,T.ws);blob(L,1,T.we);g.save();g.translate(0,1.8);blob(L,.3,T.w);g.restore();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=at(x,y),X=x*16,Y=y*16;
    if(c=='d'){g.fillStyle='#6a4426';g.fillRect(X-1,Y,18,17);g.fillStyle='#d09a5c';for(let i=0;i<3;i++)g.fillRect(X,Y+i*5.4,16,4.4);g.fillStyle='#b57f46';for(let i=0;i<3;i++)g.fillRect(X,Y+i*5.4+3.400,16,1)}
    if(c=='x'){g.fillStyle='#14102c';g.fillRect(X,Y,16,16)}
    if(c=='m'){g.fillStyle=(x+y)%2?'#7a86b0':'#727ea8';g.fillRect(X,Y,16,16);g.strokeStyle='#4f5a88';g.lineWidth=1;g.strokeRect(X+.5,Y+.5,15,15)}
    if(c=='o'){g.fillStyle='#fff';g.beginPath();g.arc(X+8,Y+8,7,0,7);g.fill();g.fillStyle='#e3424a';g.beginPath();g.arc(X+8,Y+8,5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(X+8,Y+8,2.4,0,7);g.fill()}
    if(c=='#'){const face=at(x,y+1)!='#';g.fillStyle=T.wall;g.fillRect(X,Y,16,16);g.fillStyle=shade(T.wall,face?-.18:.12);g.fillRect(X,Y,16,face?16:16);if(face){g.fillStyle=shade(T.wall,.15);g.fillRect(X,Y,16,4);if(!T.plank){g.fillStyle=shade(T.wall,-.34);g.fillRect(X,Y+9,16,1);g.fillRect(X+(x%2?4:11),Y+4,1,5);g.fillRect(X+(x%2?11:5),Y+10,1,6)}else{g.fillStyle='#b57a44';g.fillRect(X,Y+13,16,3)}}}
    if(c=='f')for(let j=0;j<3;j++){const a=X+4+j*4.5,b=Y+5+(j%2)*6;g.fillStyle=T.fl[(x+j)%T.fl.length];for(let i=0;i<5;i++){g.beginPath();g.arc(a+Math.cos(i*1.257)*1.7,b+Math.sin(i*1.257)*1.7,1.3,0,7);g.fill()}g.fillStyle='#e88a1f';g.beginPath();g.arc(a,b,1,0,7);g.fill()}}
  if(M.th=='hall'){const F='.p1Tf';
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=at(x,y),X=x*16,Y=y*16;
      // polished stone with a star every few tiles
      if('.TRf'.includes(c)){g.fillStyle='#ffffff1c';g.fillRect(X+1,Y+1,14,1.2);g.fillRect(X+1,Y+1,1.2,14);g.fillStyle='#2a205030';g.fillRect(X,Y+15,16,1);g.fillRect(X+15,Y,1,16);if(x%4==1&&y%4==2&&c=='.'){g.save();g.translate(X+8,Y+8);g.fillStyle='#ffe9a066';starP(g,5.5,4,.34);g.fill();g.restore()}}
      // gold diamonds down the middle of the carpet
      if(c=='p'&&at(x-1,y)!='p'&&at(x+1,y)=='p'&&at(x+2,y)!='p'){g.save();g.translate(X+16,Y+8);g.fillStyle='#ffcf3f70';starP(g,4.6,4,.5);g.fill();g.fillStyle='#8a1f3a';starP(g,2.2,4,.5);g.fill();g.restore()}
      // the edge of a floating floor
      if(c=='x'&&y>0&&'.TRCp'.includes(at(x,y-1))){g.fillStyle='#4a3f78';g.fillRect(X,Y,16,7);g.fillStyle='#ffcf3f88';g.fillRect(X,Y,16,1.4);g.fillStyle='#2a2250';g.fillRect(X,Y+7,16,2);g.fillRect(X+(x%2?4:11),Y+1.4,1,5.6)}
      if(c=='x'&&rnd(x*3,y*5)<.3){g.fillStyle='#ffffff66';g.beginPath();g.arc(X+rnd(x,y)*16,Y+rnd(y,x)*16,.8,0,7);g.fill()}
      // banners and torches on the walls
      if(c=='#'&&at(x,y+1)!='#'&&'.p'.includes(at(x,y+1))){if(x%4==0){g.fillStyle=INK;g.fillRect(X+3.2,Y-5,9.6,16);g.fillStyle='#c93f4a';g.fillRect(X+4,Y-4,8,13);g.beginPath();g.moveTo(X+4,Y+9);g.lineTo(X+8,Y+12);g.lineTo(X+12,Y+9);g.fill();g.save();g.translate(X+8,Y+2);g.fillStyle='#ffcf3f';starP(g,3.4);g.fill();g.restore()}
        else if(x%4==2){const q=g.createRadialGradient(X+8,Y+4,1,X+8,Y+4,30);q.addColorStop(0,'#ffcf6a88');q.addColorStop(1,'#ffcf6a00');g.fillStyle=q;g.fillRect(X-24,Y-28,64,64);g.fillStyle=INK;g.fillRect(X+6,Y+3,4,8);g.fillStyle='#b57a44';g.fillRect(X+7,Y+4,2,6);g.fillStyle='#ff9a1f';g.beginPath();g.ellipse(X+8,Y+.5,3,4.4,0,0,7);g.fill();g.fillStyle='#fff0a0';g.beginPath();g.ellipse(X+8,Y+1.5,1.5,2.6,0,0,7);g.fill()}}}
    // coloured light from tall windows
    for(let i=0;i<W*H/70;i++){const x=rnd(i,51)*W*16,y=rnd(i,52)*H*16;if(!F.includes(at(x/16|0,y/16|0)))continue;const q=g.createRadialGradient(x,y,2,x,y,34);q.addColorStop(0,['#ff9ad830','#8fd8ff30','#ffe9a034'][i%3]);q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(x-34,y-34,68,68)}}
  return c}
const hotPhase=(c,t)=>{const u=(t/3.2+(c=='c'?.5:0))%1;return u<.36?1:u>.88?.5:0}; // 1 hot, .5 warning
// E: entities, o: hero {x,y,dir,step,who,pal}, t: time, st: map state
function drawMap(g,W,H,s,M,E,o,t,st){const T=TH[M.th],cx=M.w*16<W?(M.w*16-W)/2:Math.max(0,Math.min(M.w*16-W,(o.cx??o.x)*16+8-W/2)),cy=M.h*16<H?(M.h*16-H)/2:Math.max(0,Math.min(M.h*16-H,(o.cy??o.y)*16+4-H/2));
  const at=(x,y)=>M.g[y]?.[x]??'T';g.save();g.fillStyle=M.th=='inside'||M.th=='hall'||M.th=='cave'?'#1a1430':T.b;g.fillRect(0,0,W,H);const sx=Math.round(cx*s)/s,sy=Math.round(cy*s)/s;g.translate(-sx,-sy);g.drawImage(ground(M,s),0,0,M.w*16,M.h*16);
  const x0=Math.max(0,(cx>>4)-2),x1=Math.min(M.w-1,x0+(W>>4)+4),y0=Math.max(0,(cy>>4)-1),y1=Math.min(M.h-1,y0+(H>>4)+5),q=v=>Math.round(v*s)/s;
  const put=(im,x,y,w,h=w)=>g.drawImage(im,q(x),q(y),w,h),sh=(x,y,w=6)=>{g.fillStyle='#1a2a3a40';g.beginPath();g.ellipse(x,y,w,2.4,0,0,7);g.fill()};
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=at(x,y),X=x*16,Y=y*16;
    if('wv'.includes(c)){const u=Math.sin(t*1.4+x*1.7+y*2.3);if(u>.1||c=='v'){g.strokeStyle=T.wv;g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(X+4,Y+8);g.quadraticCurveTo(X+8,Y+6-u*(c=='v'?4:1),X+12,Y+8);if(c=='v'){g.moveTo(X+2,Y+13);g.quadraticCurveTo(X+6,Y+11+u*3,X+10,Y+13)}g.stroke()}}
    if(c=='a'||c=='c'){const h=hotPhase(c,t);g.fillStyle=INK;g.beginPath();g.roundRect(X,Y,16,16,5);g.fill();g.fillStyle=h==1?'#ff5a1f':h?(t*8&1?'#c9603a':'#8a7068'):'#8a7068';g.beginPath();g.roundRect(X+1,Y+1,14,13,4);g.fill();g.fillStyle=h==1?'#ffe45c':'#b09488';g.beginPath();g.roundRect(X+3,Y+2.500,8,3,2);g.fill()}
    if(c=='m'&&st.flash){const safe=M.safe.has(x+','+y);g.fillStyle=safe?`rgba(255,244,140,${st.flash})`:`rgba(40,30,90,${st.flash*.6})`;g.fillRect(X,Y,16,16)}
    if(c=='1'||c=='2'){g.fillStyle='#14102c';g.fillRect(X,Y,16,16);const on=st.stairs==+c;if(on){g.fillStyle=INK;g.fillRect(X,Y,16,16);g.fillStyle='#b8aee0';g.fillRect(X+1,Y+1,14,5);g.fillRect(X+1,Y+9,14,5);g.fillStyle='#8a7fc0';g.fillRect(X+1,Y+5,14,2);g.fillRect(X+1,Y+13,14,2)}else{g.strokeStyle='#5a4f8a';g.setLineDash([2,2]);g.lineWidth=1;g.strokeRect(X+2,Y+2,12,12);g.setLineDash([])}}}
  const rod=(X,Y,t)=>{const bx=X+17,by=Y+24+Math.sin(t*2)*1.2;g.lineCap='round';g.strokeStyle=INK;g.lineWidth=2.6;g.beginPath();g.moveTo(X+11,Y+7);g.lineTo(X+18,Y-6);g.stroke();g.strokeStyle='#c98a54';g.lineWidth=1.3;g.stroke();g.strokeStyle='#ffffffcc';g.lineWidth=.6;g.beginPath();g.moveTo(X+18,Y-6);g.quadraticCurveTo(X+21,Y+10,bx,by);g.stroke();g.fillStyle='#e3424a';g.strokeStyle=INK;g.lineWidth=.8;g.beginPath();g.arc(bx,by,2,0,7);g.fill();g.stroke()};
  const rows={};const add=(y,f)=>(rows[y]??=[]).push(f);
  for(const e of E){if(e.hide)continue;const X=(e.rx??e.x)*16,Y=(e.ry??e.y)*16,r=Math.round(e.ry??e.y);
    if(e.k=='bld'){const z=e.z||e.w*16+8;add(e.y+e.h-1,()=>{sh(X+e.w*8,Y+e.h*16-1,e.w*7);put(prop(e.p,z*s),X+e.w*8-z/2,Y+e.h*16-z+1,z)})}
    else if(e.k=='npc'||e.k=='tr')add(r,()=>{sh(X+8,Y+14);const z=e.mon?e.z||30:WHO[e.who].big?30:26,im=e.mon?mon(e.mon,z*s):ppl(e.who,z*s,e.dir||'down',e.step?1+(t*7&1):0,e.pose&&!still&&!e.step&&(t+e.x*1.7)%5<1.5?e.pose:e.pose&&(t+e.x)%3.1<.13?'blink':'');if(e.rod)rod(X,Y,t);put(im,X+8-z/2,Y+15-z*(e.mon?.96:1)+(still||e.step||e.calm?0:Math.sin(t*3+e.x)*.35),z);if(e.bang){g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=1.6;g.beginPath();g.roundRect(X+2,Y-26,12,14,4);g.fill();g.stroke();g.fillStyle='#e3424a';g.fillRect(X+7,Y-23.500,2.400,5.500);g.fillRect(X+7,Y-16.500,2.400,2.200)}})
    else if(e.k=='gull')add(r,()=>{sh(X+8,Y+14,5);const z=24;g.save();g.translate(q(X+8),q(Y-4+Math.sin(t*6+e.x)*2));if(e.v>0)g.scale(-1,1);g.drawImage(prop('gull',z*s),-z/2,-z/2,z,z);g.restore()})
    else if(e.k=='gate')for(let i=0;i<(e.h||1);i++)add(e.y+i,()=>{put(prop('gate',24*s),X+(e.w||1)*8-12,Y+i*16-8,24)});
    else{const z={lantern:e.sky?64:34,hedge:20,ball:15,chest:17,sign:18,lever:18,bell:20,prop:e.z||18}[e.k]||18;let id={lantern:e.sky?(e.lit?'skylit':'skylamp'):e.lit?'greatlit':'great',hedge:'hedge',ball:'ball',chest:e.open?'opened':'chest',sign:'sign',lever:'lever'+(st.stairs-1),bell:'bell',prop:e.p}[e.k];if(e.book)id='tome';if(id)add(r,()=>{sh(X+8,Y+14,z*.36);put(prop(id,z*s),X+8-z/2,Y+15.500-z,z)})}}
  const hr=Math.round(o.y);
  for(let y=y0;y<=y1;y++){for(let x=x0;x<=x1;x++){const c=at(x,y),X=x*16,Y=y*16;
      if(c=='T'){const z=M.th=='hall'||M.th=='inside'?18:26,n=T.tree[rnd(x*3.1,y*1.7)*T.tree.length|0];if(at(x,y+1)!='T')sh(X+8,Y+15,8);put(prop(n,z*s),X+8-z/2,Y+16-z,z)}
      else if(c=='R')put(prop(T.low,19*s),X-1.500,Y-3,19);else if('BbtPk'.includes(c))put(prop({B:'shelf',b:'bed',t:'table',P:'plant',k:'table'}[c],(c=='b'?22:18)*s),X-(c=='b'?3:1),Y-(c=='b'?6:3),c=='b'?22:18);
      else if(c=='g')put(tuftOf(T.g,18*s),X-1,Y-2+(still?0:Math.sin(t*2+x+y*2)*.4),18);
      else if(c=='/'||c=='\\')put(prop(c=='/'?'bumpA':'bumpB',16*s),X,Y,16)}
    for(const f of rows[y]||[])f();
    if(y==hr&&!o.hide){const X=o.x*16,Y=o.y*16,f=o.step?1+(t*7&1):0,p=o.pal,z=WHO[o.who].big?30:26,surf='wv'.includes(at(Math.round(o.x),hr));
      const drawPal=()=>{if(!p||surf)return;sh(p.x*16+8,p.y*16+14,5);g.save();g.translate(q(p.x*16+8),q(p.y*16-5+(o.step&&t*7&1?-1:0)));if(p.dir=='right')g.scale(-1,1);g.drawImage(mon(p.id,22*s,0,p.glow),-11,0,22,22);g.restore()};
      if(p&&p.y<=o.y)drawPal();
      if(surf){const zz=30;g.save();g.translate(q(X+8),q(Y+2+Math.sin(t*3)*1.2));if(o.dir=='right')g.scale(-1,1);g.drawImage(mon('swashel',zz*s),-zz/2,-zz*.55,zz,zz);g.restore();put(ppl(o.who,z*s,o.dir,0),X+8-z/2,Y+2-z+Math.sin(t*3)*1.2,z)}
      else{sh(X+8,Y+14);put(ppl(o.who,z*s,o.dir,f),X+8-z/2,Y+15-z-(o.jump||0),z)}
      if(p&&p.y>o.y)drawPal();if(at(Math.round(o.x),hr)=='g')put(tuftOf(T.g,18*s),Math.round(o.x)*16-1,hr*16+4,18,13)}}
  // light and weather
  const unlit=M.lan&&!st.lit;if(T.dark){const r=st.lit?160:92,X=o.x*16+8,Y=o.y*16,G=g.createRadialGradient(X,Y,r*.35,X,Y,r);G.addColorStop(0,'rgba(12,8,50,0)');G.addColorStop(1,`rgba(12,8,50,${st.lit?.4:.74})`);g.fillStyle=G;g.fillRect(cx-9,cy-9,W+18,H+18)}
  else if(unlit){g.fillStyle='rgba(40,40,140,.2)';g.fillRect(cx-9,cy-9,W+18,H+18)}
  g.globalCompositeOperation='lighter';for(const e of E)if(e.k=='lantern'&&e.lit&&!e.hide){const R=e.sky?150:64,X=e.x*16+8,Y=e.y*16-(e.sky?24:8),G=g.createRadialGradient(X,Y,2,X,Y,R+Math.sin(t*3)*2);G.addColorStop(0,'#ffb84099');G.addColorStop(1,'#ffb84000');g.fillStyle=G;g.fillRect(X-R,Y-R,R*2,R*2)}g.globalCompositeOperation='source-over';
  g.restore();
  if(T.rain&&!st.lit){g.strokeStyle='#dfe8ff88';g.lineWidth=1;g.beginPath();for(let i=0;i<46;i++){const x=(rnd(i)*300+t*40)%280-10,y=(rnd(i,2)*220+t*330)%212-10;g.moveTo(x,y);g.lineTo(x-2.500,y+9)}g.stroke()}
  if(T.snow)for(let i=0;i<50;i++){g.fillStyle='#ffffffd0';g.beginPath();g.arc((rnd(i)*280+Math.sin(t+i)*8+t*8)%270-6,(rnd(i,2)*210+t*(18+i%5*5))%204-6,.8+rnd(i,3)*1.200,0,7);g.fill()}
  if(T.ember||M.th=='gulch')for(let i=0;i<16;i++){g.fillStyle=i%2?'#ffcf3faa':'#ff7a2faa';g.beginPath();g.arc((rnd(i)*280+Math.sin(t*1.3+i)*10)%262,200-(rnd(i,2)*210+t*(12+i%5*4))%210,.8+rnd(i,3),0,7);g.fill()}
  if(T.dark)for(let i=0;i<18;i++){g.fillStyle=`rgba(200,255,170,${.35+.35*Math.sin(t*2+i*2)})`;g.beginPath();g.arc((rnd(i)*270+Math.sin(t*.5+i)*16),(rnd(i,2)*190+Math.cos(t*.6+i)*12),1.300,0,7);g.fill()}}
