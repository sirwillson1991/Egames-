// All wildlings are original. Each faces left in a 100x100 box, feet near y=94.
const ART={
toastle(k){k.p('M76 74q16 0 18 -14q-10 2 -20 2z','#c2552e');
  k.e(44,90,7,5,'#a8452a');k.e(68,90,7,5,'#a8452a');
  k.e(57,66,29,25,'#e0693a');
  for(const x of[48,61,74])k.l(`M${x} ${x>70?48:43}q9 20 1 ${x>70?36:45}`,3.4,'#ffd34d');
  k.p('M38 37q-3 -15 7 -18q7 8 5 19z','#f2b27a');k.p('M22 38q-8 -12 -1 -18q9 3 11 14z','#f2b27a');
  k.e(33,56,22,20,'#f8c48e');k.p('M15 47q6 -18 24 -14q14 4 16 18q-20 -12 -40 -4z','#e0693a',2);
  k.eye(23,57,5.4,'#a33a12');k.eye(41,58,5.4,'#a33a12');k.o(29.5,64,3,2.2,INK);k.s('M25 69q5 4 10 0',2);k.o(15,65,3.6,2.4,'#ff8f6b');k.o(47,67,3.6,2.4,'#ff8f6b');
  k.flame(66,42,9)},
kilnback(k){k.p('M80 72q14 2 18 -16q-12 4 -22 2z','#b04a28');
  k.flame(50,33,13);k.flame(65,31,15);k.flame(79,40,11);
  k.p('M62 74h14v19h-16z','#8c3a26');k.p('M34 76h13v17h-15z','#8c3a26');
  k.p('M30 68C26 42 44 28 62 29C84 30 94 50 90 74C76 84 40 84 30 68z','#d9582f',6);
  for(const[x,y]of[[45,35],[60,30],[75,34]])k.l(`M${x} ${y}q10 22 2 ${78-y}`,4,'#ffcf3f');
  k.p('M44 78h13v16h-15z','#a8452a');k.p('M74 78h13v16h-15z','#a8452a');
  k.p('M32 38q-4 -18 6 -22q9 9 6 22z','#f2b27a');
  k.p('M6 62C8 44 24 36 36 42C48 48 46 70 34 75C22 79 6 76 6 62z','#f5bd86',4);
  k.p('M12 50q8 -16 26 -11q10 5 9 20q-14 -14 -35 -9z','#d9582f',2);k.p('M22 40l2 -14l8 12z','#ffe9b8',2);
  k.eye(26,58,5,'#b53b10');k.s('M19 51l11 2',3);k.o(8,62,3,2.6,INK);k.s('M10 70q8 3 14 -2',2.2)},
forgehide(k){k.p('M80 78q20 0 18 -24q-8 8 -18 6z','#8c3a26');
  for(const[x,y,s]of[[46,24,16],[62,16,20],[78,26,17],[88,42,13]])k.flame(x,y,s);
  k.p('M58 74h22v20h-24z','#7a3222',4);
  k.p('M28 70C18 38 40 14 64 15C90 17 100 50 92 80C74 92 38 90 28 70z','#c94a28',7);
  k.p('M50 40q18 -8 32 4q4 18 -3 28q-16 8 -30 -2q-6 -16 1 -30z','#54283a',2);k.f('M53 44q14 -6 26 3q3 14 -2 22q-12 6 -24 -1q-4 -12 0 -24z','#ff8a24');k.f('M57 52q9 -4 18 2q1 8 -2 13q-7 3 -14 0z','#ffe45c');
  for(const x of[58,66,74])k.s(`M${x} 41v32`,3.4,'#54283a');
  k.p('M34 60q-16 4 -18 20q0 14 12 14h16q8 -18 2 -32z','#d9582f',4);k.p('M12 84q14 -6 30 1v9h-30z','#ffcf3f',2);k.s('M21 84v9M31 84v9',2);
  k.p('M34 24q0 -18 14 -20q4 12 -4 22z','#f2b27a');
  k.p('M4 48C6 30 22 20 36 27C48 34 46 58 34 63C20 68 2 62 4 48z','#f5bd86',4);
  k.p('M8 38q8 -18 28 -13q12 6 12 22q-16 -14 -40 -9z','#c94a28',2);k.p('M14 31l-2 -18l12 12z','#ffe9b8',2);k.p('M28 25l4 -17l8 17z','#ffe9b8',2);
  k.eye(24,45,4.6,'#d9330a');k.s('M15 38l14 3',3.4);k.o(6,49,3,2.6,INK);k.s('M8 57q10 4 18 -2',2.2);k.p('M14 57l3 6l3 -5z','#fff',0)},
glubbin(k){k.p('M70 82q24 6 27 -18q-12 -2 -28 8z','#1f78c4');
  k.e(38,91,9,5,'#1f78c4');k.e(63,91,9,5,'#1f78c4');
  k.e(51,70,23,21,'#3aa4ee');k.o(49,74,14,15,'#dff5ff');
  k.e(31,20,7,7,'#3aa4ee');k.e(70,20,7,7,'#3aa4ee');k.e(50,36,28,24,'#3aa4ee');
  k.o(47,44,17,12,'#dff5ff');k.p('M46 13q-4 -10 6 -12q9 3 7 13z','#7fd3ff',2);
  k.eye(35,36,6,'#0c4f9e');k.eye(61,36,6,'#0c4f9e');k.p('M43 41h9l-4.500 5z',INK,0);k.s('M39 49q4.500 3 9 -1q4 4 9 1',2);k.o(25,46,4,2.6,'#ff9db0');k.o(70,46,4,2.6,'#ff9db0');
  k.e(28,70,15,15,'#b6ecff',0,3);k.o(23,64,4,5,'#fff',.6);k.p('M44 62q-12 0 -14 8q8 6 17 2z','#3aa4ee',2)},
swashel(k){k.p('M2 88q4 -18 24 -18q34 8 70 -6q2 22 -14 30h-66q-14 0 -14 -6z','#5cc6ff',5);k.p('M2 88q-2 -16 14 -20q10 0 12 8q-10 -4 -12 4q2 6 8 8z','#e9fbff',1);
  k.p('M66 66q24 4 26 -28q-12 6 -28 14z','#1f78c4');
  k.p('M36 74q-4 -24 10 -34q20 2 24 20q2 10 -4 18q-14 6 -30 -4z','#2f93e0',4);k.o(47,62,9,13,'#dff5ff');
  k.p('M40 52q-16 2 -22 -8q-4 8 6 16q8 4 16 2z','#2f93e0',2);k.p('M62 48q16 -2 20 -14q6 8 -2 18q-8 6 -16 6z','#1f78c4',2);
  k.p('M34 20q-6 -14 6 -18q2 6 8 4q12 -6 18 4q-4 2 0 8z','#7fd3ff',2);k.e(32,20,5,5,'#2f93e0');k.e(64,18,5,5,'#2f93e0');k.e(47,30,20,17,'#2f93e0');k.o(42,36,12,8,'#dff5ff');
  k.eye(37,29,4.6,'#0c4f9e');k.eye(54,29,4.6,'#0c4f9e');k.p('M38 34h7l-3.500 4z',INK,0);k.s('M35 40q8 6 14 -2',2.2);k.p('M40 41.500l2 4l3 -4z','#fff',0);
  k.p('M34 47q14 8 28 -1l2 7q-16 8 -32 2z','#ff7a4d',2)},
tidewarden(k){k.p('M68 84q30 6 30 -34q-14 4 -28 20z','#16589c');
  k.p('M30 86h18v8h-20zM56 86h18v8h-20z','#16589c');
  k.p('M24 74C18 44 34 30 52 30C74 30 86 50 80 76C74 92 34 92 24 74z','#2379c9',6);k.p('M36 84q-6 -28 14 -38q18 8 16 38q-14 6 -30 0z','#dff5ff',3);
  k.p('M66 40q20 -4 24 14q-8 8 -22 2z','#ffb84d',3);k.s('M72 42q2 6 0 12M80 43q2 6 0 12',2);
  k.p('M22 40q-6 -28 16 -36q-2 8 8 6q16 -10 34 4q-8 2 -4 10q8 6 4 20q-8 -6 -14 2q-22 8 -36 0z','#8ee0ff',4);k.p('M25 38q-10 -2 -8 -14q6 2 8 8z','#eafcff',1);
  k.e(46,30,20,17,'#2379c9');k.o(41,36,13,9,'#dff5ff');k.eye(36,28,4.3,'#0c4f9e');k.eye(53,28,4.3,'#0c4f9e');k.s('M29 21l10 3M60 21l-10 3',3);k.p('M37 33h8l-4 4.500z',INK,0);k.s('M33 40q8 4 16 -1',2.2);k.p('M35 41l2 5l3 -4zM45 41l2 4l2 -5z','#fff',0);
  k.l('M12 20v72',4,'#ffcf3f');k.p('M12 4q-9 6 -9 17q9 5 18 0q0 -11 -9 -17z','#b6ecff',3);k.p('M28 56q-16 0 -20 8q4 10 14 8q8 0 12 -6z','#2379c9',3)},
fernlet(k){k.p('M36 78h9v16h-10zM62 78h9v16h-10z','#7a5a3c',2);k.p('M48 80h8v14h-9zM72 76h8v18h-9z','#8f6d4a',2);
  k.p('M36 78q-10 -10 0 -20q0 -14 15 -14q10 -8 19 0q14 -1 15 13q10 9 0 20q-6 10 -18 6q-12 6 -18 0q-10 3 -13 -5z','#74c95a',6);
  for(const[x,y]of[[58,56],[70,64],[54,70],[76,54],[66,76]])k.s(`M${x} ${y}q4 -5 7 0`,2.2,'#3f8f3a');
  k.p('M48 44q12 -2 13 7q-8 6 -15 2z','#e9d4a8',2);k.p('M14 44q-9 4 -8 12q9 0 13 -5z','#e9d4a8',2);
  k.e(31,54,18,17,'#f6e7c3');k.p('M16 42q-2 -12 12 -12q16 -4 22 10q-4 8 -12 4q-6 6 -12 0q-6 4 -10 -2z','#74c95a',3);
  k.l('M31 31q-2 -16 9 -18q8 2 5 8q-4 3 -6 -1',3,'#3fa04a');
  k.eye(22,55,5,'#2f6b2a');k.eye(38,55,5,'#2f6b2a');k.p('M27 60h7l-3.500 4z','#8a5a4a',0);k.s('M27 66q3.500 2.500 7 0',2);k.o(15,62,3.4,2.2,'#ff9d8f');k.o(45,62,3.4,2.2,'#ff9d8f')},
fernhorn(k){k.p('M38 74h10v20h-12zM72 74h10v20h-12z','#6d4f34',3);k.p('M50 76h10v18h-12zM82 70h9v24h-11z','#8a6743',3);
  k.p('M34 76q-10 -14 2 -26q2 -16 20 -14q12 -8 22 1q16 2 15 16q8 12 -2 23q-8 10 -20 6q-12 6 -20 0q-12 4 -17 -6z','#5cb84c',7);
  for(const[x,y]of[[58,48],[72,56],[54,66],[80,48],[70,72],[86,64]])k.s(`M${x} ${y}q4.500 -6 8 0`,2.4,'#2f7a34');
  for(const[x,y]of[[66,42],[62,60],[82,72]]){k.o(x,y,3,3,'#fff');k.o(x,y,1.3,1.3,'#ffc91f')}
  k.p('M10 56Q8 36 26 34Q42 34 42 52Q40 66 28 74Q14 76 10 56z','#f1dfb5',4);k.p('M14 38q6 -12 18 -10q12 2 12 14q-8 4 -14 -2q-8 4 -16 -2z','#5cb84c',2);
  k.l('M34 34c16 -14 30 2 22 16c-8 10 -22 4 -19 -6c3 -7 12 -4 10 2',5.5,'#3a8f45');
  k.eye(20,52,4.6,'#2f6b2a');k.eye(33,52,3.8,'#2f6b2a');k.s('M14 45l9 2',2.8);k.o(17,66,2.6,2,'#8a5a4a');k.s('M16 71q5 2 9 -1',2)},
groveking(k){k.p('M58 40q-3 -12 -2 -22h10q0 12 4 22z','#7a5536',2);k.p('M40 20q-4 -12 10 -14q6 -8 18 -4q12 -2 16 8q10 6 2 14q-10 6 -20 2q-16 4 -26 -6z','#3fa04a',6);for(const[x,y]of[[52,12],[68,10],[78,18],[60,20]]){k.o(x,y,2.8,2.8,'#ff6a4d')}
  k.p('M36 72h13v22h-16zM74 72h13v22h-16z','#5c4230',3);k.p('M52 76h12v18h-15zM86 68h10v26h-13z','#7a5a3c',3);
  k.p('M32 76q-12 -16 2 -28q4 -14 22 -12q12 -7 24 1q16 3 16 18q7 12 -3 23q-9 10 -22 6q-12 6 -21 0q-12 4 -18 -8z','#459f43',8);
  for(const[x,y]of[[58,50],[74,56],[54,68],[84,48],[72,74],[88,64]])k.s(`M${x} ${y}q5 -7 9 0`,2.6,'#1f6230');
  k.p('M30 72q-4 14 -16 20q-4 -14 2 -24z','#8fdc6a',3);
  k.p('M6 54Q4 32 24 30Q42 30 42 50Q40 66 26 74Q10 76 6 54z','#f1dfb5',4);k.p('M8 36q6 -14 20 -12q14 2 15 16q-9 4 -16 -2q-9 4 -19 -2z','#459f43',2);
  k.l('M32 30c22 -18 40 6 28 24c-10 14 -30 6 -25 -9c4 -9 16 -6 14 3',8,'#c99a4a');k.l('M15 32c-10 -14 -16 0 -12 8',6,'#c99a4a');
  k.eye(17,50,4.6,'#2f6b2a');k.eye(32,50,3.8,'#2f6b2a');k.s('M10 42l11 3M37 44l-8 1',3.2);k.o(14,65,2.8,2.2,'#8a5a4a');k.s('M13 70q6 2 10 -1',2)},
dribbit(k){k.e(24,24,11,11,'#ffffff',0,2);k.f('M24 18l5.500 4l-2 6.500h-7l-2 -6.500z',INK);k.s('M24 14v4M33 21l-3.500 1M30 31l-2.500 -3M18 31l2.500 -3M15 21l3.500 1',2);
  k.p('M70 76q22 -4 20 10q-4 8 -26 8z','#a8763f',3);k.p('M36 78q-22 0 -22 10q6 7 26 6z','#a8763f',3);
  k.e(54,68,27,21,'#c9924f');k.o(50,74,17,13,'#f6e0b0');
  k.e(42,42,9,9,'#c9924f');k.e(68,42,9,9,'#c9924f');k.e(54,54,27,16,'#c9924f');k.eye(41,42,5.6,'#3f7a2a');k.eye(66,42,5.6,'#3f7a2a');
  k.s('M34 57q18 12 38 -1',2.6);k.o(33,54,3.6,2.4,'#ff9d7a');k.o(76,52,3.6,2.4,'#ff9d7a');for(const[x,y]of[[78,64],[72,74],[60,47]])k.o(x,y,3,2.4,'#8a5c30');
  k.p('M30 64q22 9 48 0v8q-24 8 -48 0z','#3aa4ee',2);k.p('M38 84q-8 4 -6 10h16q2 -6 -2 -10zM66 84q-6 4 -4 10h18q0 -8 -6 -10z','#c9924f',2)},
wizzle(k){k.p('M62 88q36 6 34 -28q-2 -12 -14 -10q6 20 -22 22z','#9a7a5c',5);k.o(88,54,4,5,'#fff');
  k.p('M30 94q-4 -40 20 -44q26 4 20 44z','#6b4bc4',5);k.p('M36 94q-2 -26 12 -30q12 8 9 30z','#f6e7d0',2);for(const[x,y]of[[62,66],[66,82],[33,84]])k.f(`M${x} ${y-4}l1.200 2.800l2.800 1.200l-2.800 1.200l-1.200 2.800l-1.200 -2.800l-2.800 -1.200l2.800 -1.200z`,'#ffe45c');
  k.e(26,42,6,6,'#b08a68');k.e(68,42,6,6,'#b08a68');k.e(47,48,23,16,'#b08a68');k.o(43,54,14,9,'#fbeedb');
  k.eye(37,47,5,'#5a2fb0');k.eye(56,47,5,'#5a2fb0');k.o(44,52.500,3,2.2,INK);k.s('M37 58q7 4 14 -1',2);
  k.p('M20 38q24 -14 54 0q2 6 -6 5q-20 -8 -42 0q-8 2 -6 -5z','#4b2fa0',2);k.p('M30 34q4 -24 30 -32q-6 10 4 16q-4 6 0 16q-16 -7 -34 0z','#4b2fa0',5);k.p('M30 34q18 -8 34 0l-1 -6q-16 -6 -32 0z','#ffc91f',1);
  k.l('M34 72l-20 -14',3,'#8a5c38');k.f('M12 46l2.500 7l7 2.500l-7 2.500l-2.500 7l-2.500 -7l-7 -2.500l7 -2.500z','#ffe45c');k.p('M44 70q-12 -2 -16 2q4 8 14 6z','#6b4bc4',2)},
puffbolt(k){k.l('M46 84v9M62 84v9',2.6,'#ff9a1f');k.s('M40 94h12M56 94h12',3,'#ff9a1f');
  k.p('M78 66l18 -12l-6 12l8 2l-20 12z','#ffd02e',2);
  k.p('M22 76q-14 -6 -10 -20q0 -12 12 -14q4 -18 24 -18q16 -4 24 10q16 2 15 18q10 12 -1 24q-10 12 -26 8q-12 8 -24 0q-10 2 -14 -8z','#dfe6f7',7);
  k.p('M58 60q18 -8 24 4q-4 14 -20 12z','#aebbdc',3);
  k.p('M44 26q-10 -12 4 -22l0 8l10 -6q-4 8 2 16z','#ffd02e',2);
  k.eye(30,54,6,'#2f58c0');k.eye(50,54,6,'#2f58c0');k.p('M34 60h11l-5.500 8z','#ff9a1f',1);k.o(22,63,4,2.6,'#ffa7b8');k.o(58,64,4,2.6,'#ffa7b8')},
turretle(k){k.p('M36 78h14v16h-16zM74 78h14v16h-16z','#6b9a5a',3);k.p('M86 76q12 0 12 8q-8 4 -14 0z','#6b9a5a',2);
  k.p('M26 74C26 50 40 42 60 42C82 42 94 54 94 76C80 86 40 86 26 74z','#a99a8c',6);k.s('M32 62h58M28 73h65M48 50v12M70 50v12M40 62v11M60 62v12M80 62v12',2,'#7a6c62');
  k.p('M44 44v-26h6v6h6v-6h8v6h6v-6h7v26q-16 -5 -33 0z','#c2b4a4',5);k.p('M56 43v-9q5 -6 10 0v9z','#54405a',1);k.l('M60 18v-15',2,'#8a5c38');k.p('M61 2q9 2 15 1q-3 4 0 8q-8 1 -15 -1z','#e3424a',1);
  k.p('M34 76q-12 6 -24 -2q-10 -12 0 -24q12 -8 22 2q4 12 2 24z','#86b86e',4);k.eye(13,60,4.6,'#3a5a20');k.eye(26,60,4.6,'#3a5a20');k.s('M12 71q7 4 14 0',2.2);k.o(8,67,2.6,2,'#ff9d8f');
  k.p('M6 54q4 -12 15 -10q12 1 13 12q-14 -6 -28 -2z','#a99a8c',2);k.s('M20 46v6',2,'#7a6c62')},
duskit(k){k.p('M66 84q34 6 30 -26q-4 -8 -14 -4q4 12 -16 16z','#5b3fae',4);k.p('M90 54q6 4 6 12q-8 0 -14 -6z','#ffe9a0',1);
  k.p('M58 54q10 -32 32 -24q6 18 -28 34z','#b79af2',4);k.o(78,40,5,6,'#ffe45c',.7);k.o(78,40,2.4,3,INK,.7);
  k.p('M34 94q-4 -30 18 -32q22 2 20 32h-9q0 -8 -4 -8q-5 0 -5 8h-8q0 -8 -2 -8q-3 0 -3 8z','#7654cc',4);k.o(44,74,8,8,'#e6dcff');
  k.p('M14 44q-8 -26 2 -38q16 8 18 28z','#7654cc',3);k.f('M17 36q-4 -14 1 -22q8 6 9 18z','#ffb5c8');k.p('M62 42q14 -18 6 -38q-18 6 -24 26z','#7654cc',3);k.f('M60 34q6 -12 4 -22q-9 6 -11 18z','#ffb5c8');
  k.e(38,48,25,20,'#7654cc');k.p('M36 30q-3 -8 2 -14q6 6 4 14z','#ffe9a0',1);
  k.eye(26,49,6.6,'#ffae1f');k.eye(50,49,6.6,'#ffae1f');k.o(37,57,2.6,1.9,INK);k.s('M31 61q3 3 6 0q3 3 6 0',2);k.o(16,57,3.6,2.4,'#ff9dc4');k.o(60,57,3.6,2.4,'#ff9dc4')},
smorsel(k){k.l('M34 84v9M62 84v9',4,'#8a5230');
  k.p('M20 84q-4 -6 4 -8h48q8 2 4 8q-28 8 -56 0z','#c98a4a',2);k.p('M24 78q-4 -3 0 -7q6 2 10 1q4 8 8 1q10 2 16 -1q4 6 8 1q4 0 6 4q-22 7 -48 1z','#5c3320',1);
  k.p('M24 74q-3 -20 0 -38q24 -10 48 0q3 20 0 38q-24 7 -48 0z','#fff6ea',6);k.f('M25 38q23 -9 46 0q1 6 0 10q-8 6 -12 0q-6 8 -12 0q-8 6 -12 1q-6 4 -10 -2z','#e0a25a');k.s('M24 36q24 -10 48 0',2.5);
  k.flame(48,33,19);k.eye(37,56,6,'#8a3a12');k.eye(58,56,6,'#8a3a12');k.s('M41 64q6.500 6 13 0',2.4);k.o(29,64,4,2.6,'#ff9d8f');k.o(67,64,4,2.6,'#ff9d8f');
  k.l('M24 60q-12 0 -14 -12',4,'#8a5230');k.l('M72 60q12 2 16 -10',4,'#8a5230')},
snorkoi(k){k.p('M74 58q12 -24 24 -22q-4 14 -6 20q8 8 6 22q-16 -2 -24 -16z','#ff8a4d',4);
  k.p('M40 36q10 -18 30 -14q-2 10 2 22z','#ff8a4d',3);
  k.p('M8 58C10 36 32 30 52 34C70 38 82 50 82 58C80 72 64 84 44 84C22 84 8 74 8 58z','#fff4ea',6);
  k.f('M36 34q20 -3 34 9q-8 14 -26 8q-12 -6 -8 -17z','#ff6a3a');k.f('M50 83q4 -14 20 -12q-6 9 -20 12z','#ff6a3a');k.f('M10 64q8 -6 14 2q0 8 -8 8q-4 -4 -6 -10z','#ff6a3a');
  k.p('M46 66q14 -2 18 10q-12 6 -22 0z','#ffb38a',2);
  k.l('M44 46q14 -4 13 -18v-18q0 -6 -6 -6',5,'#ffc91f');k.p('M10 46q16 -12 36 -2q4 12 -4 20q-16 6 -30 -2q-6 -8 -2 -16z','#1f6fc4',1);k.f('M14 48q14 -9 29 -1q2 9 -3 14q-12 4 -23 -2q-5 -5 -3 -11z','#bdeeff');
  k.eye(22,54,5,'#0c4f9e');k.eye(36,53,5,'#0c4f9e');k.s('M18 70q5 4 10 0',2.4);
  for(const[x,y,r]of[[40,8,3],[34,16,2]])k.e(x,y,r,r,'#b6ecff',0,1)},
shockadoodle(k){k.p('M60 62q10 -40 36 -38l-10 12l10 2l-10 10l8 4q-10 14 -28 18z','#2f6fe0',4);k.p('M66 54q10 -22 22 -24l-6 10l6 4l-16 16z','#ffd02e',2);
  k.l('M44 82v10M58 82v10',3,'#ff9a1f');k.s('M36 94h13M51 94h13',3.4,'#ff9a1f');
  k.p('M24 62q-2 -24 16 -30q20 8 30 20q6 24 -14 34q-26 4 -32 -24z','#ffdf5c',6);k.p('M46 56q18 -4 20 8q-4 14 -18 12z','#ff9a1f',3);
  k.e(32,34,17,16,'#ffdf5c');k.p('M22 22q-8 -6 -2 -16q4 2 6 6q2 -8 10 -11q1 6 2 9q6 -5 12 -3q0 12 -12 16z','#e3424a',2);
  k.p('M16 36l-15 5l14 6z','#ff9a1f',1);k.p('M18 47q-4 10 2 12q6 -2 4 -12z','#e3424a',1);
  k.eye(25,33,4.8,'#b32f10');k.eye(39,33,4.8,'#b32f10');k.s('M19 25l8 3M45 26l-7 2',2.6)},
hedgehug(k){let d='';for(let i=0;i<22;i++){const a=-1.57+i/22*6.283,r=i%2?44:35;d+=`${i?'L':'M'}${(52+Math.cos(a)*r).toFixed(1)} ${(56+Math.sin(a)*r*.86).toFixed(1)}`}
  k.p(d+'z','#3f9a45',6);for(const[x,y]of[[30,26],[70,24],[84,50],[76,76],[56,18]])k.s(`M${x} ${y}l6 5M${x+8} ${y}l-2 5`,2.2,'#256b34');
  for(const[x,y]of[[78,36],[40,20]]){for(let i=0;i<5;i++)k.o(x+Math.cos(i*1.257)*4,y+Math.sin(i*1.257)*4,2.8,2.8,'#ffb5d0');k.o(x,y,2,2,'#ffe45c')}
  k.p('M30 90h14v5h-16zM58 90h14v5h-16z','#a87a4e',1);k.e(48,62,26,27,'#f1d6a4');k.e(26,40,6,6,'#d9ae74');k.e(70,40,6,6,'#d9ae74');
  k.eye(37,57,5.8,'#2f6b2a');k.eye(58,57,5.8,'#2f6b2a');k.o(46.500,64,4,3,INK);k.s('M39 70q7.500 6 15 0',2.4);k.o(29,66,4,2.6,'#ff9d8f');k.o(66,66,4,2.6,'#ff9d8f');
  k.p('M26 66q-20 0 -24 -14q8 -6 12 2q6 4 16 2z','#f1d6a4',2);k.p('M70 66q20 0 26 -14q-8 -6 -12 2q-6 4 -16 2z','#f1d6a4',2)},
aurowyrm(k){k.p('M52 44Q66 4 98 6Q90 20 94 30Q84 30 84 42Q72 40 62 52z','#7fe0d8',4);k.s('M58 46L96 8M66 42L92 29M70 42L83 41',2,'#2f8f9a');
  k.l('M88 66q10 16 -6 22q-20 6 -34 -6q-12 -12 4 -26q10 -10 -6 -18',13,'#4a4fc4');
  k.l('M88 66q10 16 -6 22q-20 6 -34 -6q-12 -12 4 -26q10 -10 -6 -18',5,'#9a8cff');
  k.p('M84 68l4 -14l10 10l-4 8z','#7fe0d8',2);
  for(const[x,y]of[[90,80],[74,90],[56,86],[46,70],[56,52]]){k.o(x,y,4.6,4.6,'#ffe45c66');k.o(x,y,2.4,2.4,'#fff6c0')}
  k.p('M48 40Q34 2 72 12Q50 8 56 36z','#7fe0d8',2);
  k.p('M36 28q-2 -20 14 -26q-4 12 4 24zM22 28q-10 -12 -2 -24q4 12 14 20z','#ffe9b8',2);
  k.p('M4 44Q6 26 28 22Q50 20 54 36Q54 52 38 54Q30 62 14 58Q2 54 4 44z','#5a60dc',5);k.p('M5 49q14 4 28 -2q4 6 4 8q-10 6 -22 3q-9 -3 -10 -9z','#c9c4ff',1);
  k.eye(31,38,5.6,'#ffc91f');k.s('M22 30l14 2',3);k.o(8,42,2,1.6,INK);k.s('M14 58q-10 6 -12 16M20 59q-4 8 -2 16',2.6,'#7fe0d8');k.f('M26 25l1.500 4l4 1.500l-4 1.500l-1.500 4l-1.500 -4l-4 -1.500l4 -1.500z','#fff6c0')}
};
const DEX_OLD=[
 {id:'toastle',n:'Toastle',t:'fire',line:'a',hp:26,mv:'Ember Roll',d:'Sleeps in the oven at bakeries. Always smells like breakfast.'},
 {id:'kilnback',n:'Kilnback',t:'fire',line:'a',at:8,hp:38,mv:'Ember Roll',d:'Rolls downhill to light its back plates, then naps on cold campers.'},
 {id:'forgehide',n:'Forgehide',t:'fire',line:'a',at:20,hp:54,mv:'Furnace Stomp',d:'Carries a working forge. Knights used to line up for a turn.'},
 {id:'glubbin',n:'Glubbin',t:'water',line:'b',hp:28,mv:'Bubble Blast',d:'Never lets go of its favorite bubble. Do not pop it.'},
 {id:'swashel',n:'Swashel',t:'water',line:'b',at:8,hp:40,mv:'Wave Ride',d:'Brings its own wave everywhere, even indoors.'},
 {id:'tidewarden',n:'Tidewarden',t:'water',line:'b',at:20,hp:56,mv:'High Tide',d:'Guards the lighthouse coast with a staff that holds a whole storm.'},
 {id:'fernlet',n:'Fernlet',t:'leaf',line:'c',hp:30,mv:'Vine Ram',d:'Its wool is moss. Water it twice a week.'},
 {id:'fernhorn',n:'Fernhorn',t:'leaf',line:'c',at:8,hp:42,mv:'Vine Ram',d:'Headbutts trees to say hello. The trees are fine with it.'},
 {id:'groveking',n:'Groveking',t:'leaf',line:'c',at:20,hp:58,mv:'Root Quake',d:'A whole apple tree grows on its back. It shares.'},
 {id:'dribbit',n:'Dribbit',t:'stone',hp:22,mv:'Mud Volley',w:'Puddlebrook',d:'Can juggle a ball 400 times. Will make you count.'},
 {id:'hedgehug',n:'Hedgehug',t:'leaf',hp:26,mv:'Big Squeeze',w:'Puddlebrook',d:'Wants a hug. Is made of hedge. It is complicated.'},
 {id:'smorsel',n:'Smorsel',t:'fire',hp:22,mv:'Hot Goo',w:'Cinder Gulch',d:'Born at campfires. Gets gooier when it is happy.'},
 {id:'snorkoi',n:'Snorkoi',t:'water',hp:24,mv:'Splash Dash',w:'Gullwater Bay',d:'A fish that wears a snorkel. Nobody has the heart to tell it.'},
 {id:'puffbolt',n:'Puffbolt',t:'storm',hp:22,mv:'Static Fluff',w:'Thunder Steps',d:'A baby thundercloud that hatched from an egg. Shocks by accident.'},
 {id:'shockadoodle',n:'Shockadoodle',t:'storm',hp:30,mv:'Wake Up Call',w:'Thunder Steps',d:'Crows at 4 a.m. with real lightning.'},
 {id:'turretle',n:'Turretle',t:'stone',hp:34,mv:'Drawbridge Drop',w:'Cobblekeep',d:'Thinks it is a castle. Defends itself from tiny sieges.'},
 {id:'wizzle',n:'Wizzle',t:'night',hp:24,mv:'Mixed Up Spell',w:'Midnight Wood',d:'Knows one spell. Keeps forgetting which one.'},
 {id:'duskit',n:'Duskit',t:'night',hp:26,mv:'Moth Dust',w:'Midnight Wood',d:'Its wings glow when a trail lantern is nearby.'},
 {id:'aurowyrm',n:'Aurowyrm',t:'night',hp:90,mv:'Northern Roar',w:'Skylantern Peak',d:'The dragon who lit the first lantern. Only comes when every trail is glowing.'}
];

const FIT={forgehide:.85,groveking:.9,aurowyrm:.94,smorsel:.96,puffbolt:.98,hedgehug:.96};
function mon(id,px,blink,glow){const draw=k=>{const f=FIT[id]||.97;k.g.translate(50-50*f,96-95*f);k.g.scale(f,f);ART[id](k)};if(!glow)return sprite(id,draw,px,blink);
  const K=id+'*'+(px|0)+blink;if(cache[K])return cache[K];const a=sprite(id,draw,px,blink),c=document.createElement('canvas');c.width=a.width;c.height=a.height;const g=c.getContext('2d');g.drawImage(a,0,0);const im=g.getImageData(0,0,c.width,c.height),d=im.data;
  for(let i=0;i<d.length;i+=4){const r=d[i],G=d[i+1],b=d[i+2];if(Math.max(r,G,b)-Math.min(r,G,b)>34&&Math.max(r,G,b)>90){d[i]=Math.min(255,G*.55+b*.5+30);d[i+1]=Math.min(255,b*.45+r*.55);d[i+2]=Math.min(255,r*.55+G*.45+30)}}g.putImageData(im,0,0);return cache[K]=c}
