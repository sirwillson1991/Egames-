// Every place in the game. Maps are painted with small commands; people and events sit in ents().
const MAPS={},V=(ifE,ifNate)=>G.who=='hero'?ifE:ifNate,RV=()=>G.who=='hero'?'nate':'hero',NAME={hero:'E',nate:'Nate Daddy'},ME=()=>NAME[G.who],RN=()=>NAME[RV()];
const F=k=>!!G.flags[k],set=k=>{G.flags[k]=1};
const npc=(x,y,who,talk,o={})=>({k:'npc',x,y,who,talk,...o}),sign=(x,y,t)=>({k:'sign',x,y,text:t}),chest=(x,y,it,n=1)=>({k:'chest',x,y,it,n}),
 warp=(x,y,w,h,to,tx,ty,dir)=>({k:'warp',x,y,w,h,to,tx,ty,dir}),bld=(x,y,w,h,p,act,o={})=>({k:'bld',x,y,w,h,p,act,dx:x+(w>>1),...o}),
 tr=(x,y,dir,who,n,team,pre,post,o={})=>({k:'tr',x,y,dir,who,n,team,pre,post,sight:4,...o}),zone=(x,y,w,h,show,run)=>({k:'zone',x,y,w,h,show,run}),
 gate=(x,y,w,h,f,why)=>({k:'gate',x,y,w,h,show:()=>!F(f),why}),lantern=(x,y,i,o={})=>({k:'lantern',x,y,i,...o});
const place=(id,name,th,A,o)=>{MAPS[id]={id,name,th,g:A.g,w:A.w,h:A.h,...o}};
const inn=()=>enterInn();

// ---------- home and town
place('home','Home','inside',grid(10,9,'.').r(0,0,10,2,'#').s('b',[1,2],[8,2]).s('B',[3,2],[4,2]).s('t',[6,5]).s('P',[1,7],[8,7]).r(4,8,2,1,'p'),{song:'home',ents:()=>[
 npc(5,4,RV(),async()=>{await say(V('Race you to Bram\'s, bud! It\'s the house with the striped tower.','Hurry up, Dad! Bram\'s is the house with the striped tower!'),RV())},{dir:'left',show:()=>F('woke')&&!F('partner')}),
 npc(7,5,RV(),async()=>{await say(V('Home already? There\'s soup. There\'s always soup.','Dad! I saved you half a sandwich. Okay, a third.'),RV());healAll();await note('Your whole team feels great!')},{dir:'left',show:()=>F('end')}),
 warp(4,8,2,1,'town',6,10,'down')]});
place('town','Puddlebrook','meadow',grid(30,24,'T').r(2,2,26,20,'.').p([[14,0],[14,12]]).p([[4,12],[25,12]]).p([[6,10],[6,12]],'p',1).p([[20,10],[20,12]],'p',1).p([[14,12],[14,18]]).p([[14,18],[22,18]]).p([[24,10],[24,12]],'p',1).o(7,17.5,4,2.6,'w').r(2,20,11,2,'g').r(3,15,1,5,'g').s('f',[10,6],[11,9],[17,5],[17,15],[26,16],[9,3],[22,21]).s('T',[2,2],[3,2],[2,3],[27,2],[27,21],[12,4],[16,20]).edge(3),{song:'town',lan:1,wild:[['ducknight',5],['sockadile',2],['mudpup',3]],lv:[3,5],ents:()=>[
 bld(5,7,3,3,'home',()=>goTo('home',4,7,'up')),
 bld(19,7,3,3,'inn',()=>F('partner')?enterInn():goTo('lab',5,8,'up')),
 bld(23,7,3,3,'bakery',()=>maple()),
 sign(13,10,'PUDDLEBROOK. Home of the friendliest pond in the valley. Please do not race the ducks. They cheat.'),
 npc(10,11,'granny',async()=>{await say(F('end')?'My porch light works again! I can see the raccoons now. I liked it better before.':F('L1')?'You lit Clover\'s lantern! I saw it from my porch. I waved at it.':'Every lantern on the trail went dark last night. I had to brush my teeth by feel. That was not toothpaste.','granny')},{dir:'down'}),
 npc(17,10,'kid',async()=>{await say(F('partner')?'You got a partner?! Can I hold it? Can I ride it? Can it do my homework?':'Bram gives partners to trail guides. I asked nine times. He says I have to be taller than the grass.','kid')},{dir:'down',roam:1}),
 npc(22,17,'farmer',async()=>{await say('Walk in tall grass and the wildlings come right up to you. Tire one out a little, then kick a glowball at it. That\'s how you make friends out here.','farmer')},{dir:'left'}),
 npc(11,15,'lady',async()=>{await say('See the button that says Menu? Your Trail Book is in there. It keeps track of every wildling you\'ve met. They say there are 67.','lady')},{dir:'left'}),
 npc(16,3,'baron',async()=>{},{show:()=>false}),
 npc(25,19,'hoot',async()=>gauntlet(),{dir:'left',show:()=>F('end')}),
 zone(14,1,2,1,()=>!F('partner'),async()=>{await say('Whoa, whoa! That\'s tall grass up there. You can\'t go without a partner. You\'ll get licked!','kid');await walkBack('down')}),
 chest(26,4,'snack',3),warp(14,0,2,1,'r1',12,34,'up')]});
place('lab','Bram\'s House','inside',grid(11,10,'.').r(0,0,11,2,'#').s('B',[1,2],[2,2],[8,2],[9,2]).s('P',[1,8],[9,8]).s('B',[3,2]).s('b',[9,4]).s('t',[2,4],[8,7]).s('P',[6,2],[4,2]).s('k',[1,6]).r(4,5,3,3,'p').r(5,9,1,1,'p'),{song:'home',ents:()=>[
 npc(5,3,'bram',async()=>{F('partner')?await say('Well, what are you standing around here for? North! Go north!','bram'):await labScene()},{dir:'down'}),
 npc(7,5,RV(),async()=>{await say('Took you long enough!',RV())},{dir:'left',show:()=>!F('partner')}),
 zone(4,6,3,1,()=>!F('partner'),()=>labScene()),
 warp(5,9,1,1,'town',20,10,'down')]});

// ---------- 1 Mossy Mile and Clover's Garden
place('r1','Mossy Mile','meadow',grid(26,36,'T').r(3,25,20,10,'.').r(3,14,20,12,'.').r(4,2,19,13,'.').p([[12,35],[12,26]]).p([[5,26],[12,26]]).p([[5,16],[5,26]]).p([[5,16],[18,16]]).p([[18,6],[18,16]]).p([[12,6],[18,6]]).p([[12,0],[12,6]]).r(15,27,7,6,'g').r(4,29,6,4,'g').r(9,19,8,5,'g').r(5,8,9,5,'g').r(20,8,3,6,'g').r(3,23,1,3,'T').r(9,17,12,1,'R').s('.',[10,17],[11,17]).r(5,4,6,1,'R').s('f',[20,20],[21,22],[19,24],[3,18],[16,12]).edge(5),{song:'trail',wild:[['dribbit',5],['hedgehug',4],['kazoobee',4],['mudpup',4],['spudling',3],['acornelius',2]],lv:[3,6],lan:1,ents:()=>[
 sign(14,33,'MOSSY MILE. It is a mile and a quarter. We ran out of sign.'),
 tr(9,26,'up','kid','Kid Cooper',[['spudling',5]],'You looked at me! That means we battle! My cousin said so!','My potato tried its best.'),
 tr(7,20,'left','girl','Camper Josie',[['acornelius',5],['dribbit',6]],'I\'ve been camping for two days. I miss walls.','Okay, you win. Do you have any walls?'),
 tr(13,15,'down','farmer','Farmer Gus',[['mudpup',7],['hedgehug',7]],'I grew this whole field. The grass, I mean. I grew grass.','Well, I\'ll be. Enjoy my grass.',{sight:2}),
 chest(21,33,'bell',2),chest(21,18,'snack',3),chest(4,3,'studs',120),
 npc(20,26,'granny',async()=>{await say('Fire beats leaf, leaf beats water, water beats fire. And then stone beats storm, storm beats night, night beats stone. I made it into a song, but it\'s bad.','granny')},{dir:'left'}),
 npc(12,1,'doug',async()=>{},{dir:'down',show:()=>!F('doug1')}),
 zone(12,2,2,1,()=>!F('doug1'),async()=>{await say('Halt! I am Doug, of the DIMMERS. We put lanterns out. It\'s very evil. My mom is so proud.','doug');await say('What? No, you can\'t come through. I have a hat and everything.','doug');
   if(await fight('Doug','doug',[['wizzle',7]],{song:'dimmer'})){await say('Aw, nuts. That was my only wildling.','doug');await say('Well, you\'re too late anyway! We put out the lantern in Clover\'s garden! And then we got lost in the hedges for three hours!','doug');set('doug1');sparkle('#8b88a6');await refresh()}else await walkBack('down')}),
 warp(12,0,2,1,'garden',12,22,'up'),warp(12,35,2,1,'town',14,1,'down')]});
place('garden','Clover\'s Garden','meadow',grid(28,24,'T').r(3,2,22,21,'.').p([[12,18],[12,23]]).r(3,17,22,1,'R').s('.',[12,17]).r(3,12,22,1,'R').s('.',[17,12],[7,12]).s('R',[7,10],[7,9]).r(3,7,22,1,'R').s('.',[12,7]).s('R',[12,5],[20,9],[4,14],[22,15]).p([[14,3],[27,3]]).s('f',[5,5],[6,4],[20,5],[22,9],[5,15],[18,20],[6,20],[8,21],[16,14],[21,21]).r(4,19,5,3,'g').r(19,19,5,3,'g').edge(7),{song:'trail',lan:1,wild:[['hedgehug',5],['kazoobee',3],['acornelius',3]],lv:[6,8],push:1,ents:()=>[
 sign(14,21,'CLOVER\'S GARDEN. Lost? Good. That means it is working. Walk into a loose hedge to push it. Ring a bell if you get stuck.'),
 ...(F('L1')?[]:[[12,16],[7,11],[17,11],[12,8]].map(([x,y])=>({k:'hedge',x,y}))),
 {k:'bell',x:14,y:18},{k:'bell',x:16,y:13},{k:'bell',x:10,y:9},
 tr(10,14,'right','farmer','Gardener Pete',[['hedgehug',8],['spudling',8]],'Mind the petunias. They bite.','The petunias are laughing at me.'),
 tr(20,10,'left','lady','Gardener Fern',[['kazoobee',8],['hedgehug',9]],'I have been in this maze since Tuesday. I love it here.','What day is it now?'),
 chest(4,10,'soup'),chest(23,8,'bigsnack',2),
 npc(15,5,'clover',async()=>keeper(1,'clover','Keeper Clover',[['spudling',9],['acornelius',10],['hedgehug',12]],['You pushed my hedges! Nobody ever pushes them. They all just stand there and cry.','I\'m Clover. I keep the first lantern. I\'ll let you light it if you can keep up with my team!'],'Ha! You\'re the real thing. Take the Sprout Spark and go light her up!','Water your plants, and your friends. Well, not your friends. Maybe a little.'),{dir:'down'}),
 lantern(17,5,1),gate(23,3,1,2,'L1','A gate. The sign says it opens when the lantern is lit.'),
 warp(27,3,1,2,'gulch',1,8,'right'),warp(12,23,2,1,'r1',12,1,'down')]});

// ---------- 2 Cinder Gulch
place('gulch','Cinder Gulch','gulch',grid(36,30,'T').r(1,3,33,25,'.').p([[0,8],[34,8]]).p([[16,8],[16,29]]).p([[8,7],[8,8]],'p',1).p([[31,7],[31,8]],'p',1).r(26,3,2,25,'w').s('w',[25,12],[25,13],[28,18],[28,19],[25,20]).s('d',[26,8],[27,8],[26,9],[27,9]).r(18,12,6,5,'g').r(3,12,9,6,'g').r(20,20,4,5,'g').r(29,12,5,6,'g').s('T',[13,14],[14,20],[4,22],[10,24],[19,5],[22,4],[30,22],[32,25]).s('R',[6,21],[21,18],[12,20],[24,10],[29,20]).s('f',[13,5],[4,6],[20,10],[8,26]).edge(11),{song:'gulch',lan:2,wild:[['smorsel',5],['chilihuahua',4],['cactopus',4],['dustbun',4],['gemingo',2],['lavallama',2]],lv:[11,15],ents:()=>[
 bld(7,4,3,3,'inn',inn),sign(3,7,'CINDER GULCH. The floor is not lava. The river is lava. Please learn the difference.'),
 npc(12,6,'hiker',async()=>{await say('Dimmers blocked the south road with a pile of rocks. They said it was "symbolic." I said it was rocks.','hiker')},{dir:'down'}),
 tr(14,11,'right','kid','Rock Kid Milo',[['mudpup',11],['dribbit',12]],'Want to see my rock collection? You\'re standing on it!','My best rock lost to YOU?'),
 tr(13,18,'right','hiker','Hiker Dale',[['gemingo',13],['cactopus',13]],'I\'ve been walking for six years. Which way is the parking lot?','Just point. Anywhere. I\'ll go.'),
 tr(22,11,'up','girl','Camper Bea',[['smorsel',12],['smorsel',12],['smorsel',13]],'I brought three marshmallows to a campfire. Now I have three best friends.','They got toasted.',{sight:2}),
 tr(29,11,'up','grunt','Dimmer',[['dustbun',14],['wizzle',14]],'We don\'t like bright places. The desert was a bad assignment.','I have so much sand in my cone.',{sight:2}),
 npc(26,8,'cactus',async()=>{},{k:'prop',p:'cactus',z:26,show:()=>!F('doug2')}),
 zone(25,8,1,2,()=>!F('doug2'),async()=>{await say('I am a cactus. Ignore me. Cactuses cannot talk.','doug');await say('...Cacti. Cacti cannot talk.','doug');if(await fight('Doug the Cactus','doug',[['cactopus',13],['wizzle',14]],{song:'dimmer'})){await say('How did you KNOW? Was it the shoes?','doug');await say('Listen, don\'t tell Ms. Murk I lost again. She does this thing where she just sighs.','doug');set('doug2');sparkle('#8b88a6');await refresh()}else await walkBack('left')}),
 gate(16,29,2,1,'L2','A pile of boards. A note says: ROAD CLOSED. BY US. THE DIMMERS. HA HA.'),
 chest(33,4,'bigsnack',2),chest(2,26,'studs',260),chest(33,26,'goldball'),chest(23,26,'soup'),
 bld(30,4,3,3,'cave',()=>goTo('forge',9,24,'up')),
 warp(0,8,1,2,'garden',26,3,'left'),warp(16,29,2,1,'bay',16,1,'down')]});
place('forge','The Old Forge','cave',grid(20,27,'#').r(2,2,16,24,'.').r(9,26,2,1,'p').p([[9,22],[9,26]]).r(2,16,16,5,'w').s('a',[9,20],[9,18],[9,16]).s('c',[9,19],[9,17]).s('a',[10,20],[10,18],[10,16]).s('c',[10,19],[10,17]).r(2,8,16,5,'w').s('a',[5,12],[6,11],[7,10],[8,9]).s('c',[5,11],[6,10],[7,9],[8,8]).s('.',[13,10],[14,10],[13,11],[14,11]).s('c',[9,10],[11,10]).s('a',[8,10]).s('a',[10,10],[12,10]).s('R',[4,23],[15,24],[16,14],[3,14],[3,3],[16,3]).s('T',[2,2],[17,2],[2,25],[17,25]),{song:'gulch',lan:2,ents:()=>[
 sign(12,23,'HOT STONES. Gray means go. Orange means no. Keep moving and you will keep your eyebrows.'),
 tr(14,14,'left','hiker','Smith Brom',[['smorsel',14],['gemingo',15]],'Eyebrows? Never heard of them.','Hot. That was hot.',{sight:6}),
 tr(4,6,'right','lady','Smith Ruby',[['chilihuahua',15],['lavallama',15]],'I make horseshoes. We do not have horses. I don\'t ask questions.','Want a horseshoe?',{sight:5}),
 chest(14,11,'goldball'),chest(16,6,'studs',200),
 npc(9,4,'ash',async()=>keeper(2,'ash','Keeper Ash',[['smorsel',15],['gemingo',16],['lavallama',17],['chilihuahua',18]],['You hopped the stones? With BOTH eyebrows? Show-off.','I\'m Ash. My lantern has been out for a week and I\'ve been SO bored. Let\'s heat this place up!'],'Whew! Now THAT was a fire. Here\'s the Cinder Spark!','Never touch a hot stone twice. Okay, I do it all the time.'),{dir:'down'}),
 lantern(12,4,2),warp(9,26,2,1,'gulch',31,8,'down')]});

// ---------- 3 Gullwater Bay
place('bay','Gullwater Bay','bay',grid(36,28,'T').r(1,1,34,18,'.').p([[16,0],[16,16]]).p([[2,8],[35,8]]).p([[7,7],[7,8]],'p',1).p([[26,7],[26,8]],'p',1).p([[31,7],[31,8]],'p',1).r(0,18,36,10,'w').r(16,16,2,7,'d').r(14,22,6,2,'d').r(3,11,9,5,'g').r(22,11,10,5,'g').s('R',[13,16],[14,17],[20,16],[21,17],[12,3],[21,4]).s('T',[2,2],[10,3],[13,12],[20,13],[33,3],[33,16],[2,16]).s('f',[14,4],[19,5],[29,10],[12,10]).edge(13),{song:'bay',lan:3,wild:[['snorkoi',5],['crabbage',4],['hermitten',4],['jellybeam',3],['narwaffle',2],['anchorgi',2]],lv:[17,21],ents:()=>[
 bld(6,4,3,3,'inn',inn),bld(25,4,3,3,'supply',()=>juniper()),bld(30,4,3,3,'home',()=>note('Somebody is playing a tuba inside. Badly. It might be a Tubumble.')),
 sign(14,7,'GULLWATER BAY. Hold on to your sandwich.'),
 npc(10,7,'sailor',async()=>{await say(F('L3')?'The lighthouse is back on! I can finally come in from that rock I was stuck on.':'The lighthouse is out on the island. Captain Finn won\'t come back until it\'s lit. He\'s very dramatic.','sailor')},{dir:'down',roam:1}),
 npc(23,7,'granny',async()=>{await say('A gull took my sandwich, my hat, and my other sandwich.','granny')},{dir:'down'}),
 tr(13,10,'left','sailor','Sailor Brine',[['snorkoi',18],['anchorgi',19]],'Arrr! I work in the gift shop!','Ten percent off anchors. That\'s all I can do.'),
 tr(21,10,'right','girl','Surfer Wren',[['jellybeam',19],['narwaffle',19]],'Dude. Duuuude. Dude?','Dude.'),
 tr(28,16,'up','grunt','Dimmer',[['dustbun',19],['duskit',20]],'I\'m supposed to steal the sunset. How do I do that?','I\'ll just tell them it went down on its own.'),
 npc(17,19,RV(),async()=>{},{dir:'up',show:()=>!F('rival2')}),
 zone(16,17,2,1,()=>!F('rival2'),async()=>rivalFight(2)),
 npc(17,21,'coral',async()=>{if(!F('surf')){await say('You want to go out to the lighthouse? You\'ll need to ride. Here, borrow Duke. He\'s a Swashel and he only tips over sometimes.','coral');set('surf');jingle('item');await note('You can ride the waves now!')}if(await ask('Ride out to the lighthouse?',['Let\'s go!','Not yet'])==0)goTo('sea',11,29,'up')},{dir:'left'}),
 chest(33,13,'goldball'),chest(2,14,'bigsnack',3),chest(20,2,'studs',300),
 gate(35,8,1,2,'L3','The mountain road is chained up. A tag says: TOO DARK TO CLIMB.'),
 warp(16,0,2,1,'gulch',16,28,'up'),warp(35,8,1,2,'steps',1,36,'right')]});
place('sea','Lighthouse Waters','bay',grid(24,32,'w').r(9,29,6,2,'d').r(8,20,8,2,'.').r(3,12,5,3,'.').r(16,12,5,3,'.').r(6,2,13,5,'.').s('T',[6,2],[18,2],[3,12],[20,12]).r(1,16,6,3,'v').r(17,22,6,3,'v').r(9,12,6,3,'v').s('R',[8,20],[7,5]).s('f',[9,4],[17,5],[14,21]).r(0,0,24,1,'T').r(0,0,1,32,'T').r(23,0,1,32,'T').r(0,31,24,1,'T'),{song:'bay',lan:3,wild:[['snorkoi',5],['jellybeam',4],['narwaffle',3],['sockadile',2]],lv:[19,22],ents:()=>[
 ...[[3,26,4],[18,24,-5],[6,18,5.5],[14,16,-4.5],[2,10,6],[20,8,-6]].map(([x,y,v])=>({k:'gull',x,y,rx:x,ry:y,v})),
 npc(13,29,'coral',async()=>{if(await ask('Head back to shore?',['Yes please','Not yet'])==0)goTo('bay',16,21,'up')},{dir:'left'}),
 npc(12,20,'sailor',async()=>{await say('Watch the gulls. If one bonks you, you go back to the last beach. I have lived on this rock for a month.','sailor')},{dir:'down'}),
 tr(5,13,'down','girl','Diver Pearl',[['snorkoi',21],['hermitten',22]],'I can hold my breath for nine minutes. I\'m doing it right now.','Pwaaah! Okay. Six minutes.',{sight:1}),
 tr(18,13,'down','grunt','Dimmer',[['duskit',21],['batteroo',22]],'They gave me a boat. I don\'t know how boats work.','Can you tow me home?',{sight:1}),
 chest(4,14,'soup',2),chest(19,14,'studs',350),chest(17,3,'goldball'),
 {k:'prop',p:'ship',z:54,x:4,y:4},
 npc(11,4,'finn',async()=>keeper(3,'finn','Captain Finn',[['snorkoi',21],['anchorgi',22],['narwaffle',23],['hermittiger',25]],['Ahoy! A visitor! It\'s been eleven days since I talked to anyone but the gulls. The gulls are RUDE.','I\'m Captain Finn. That lantern has guided every ship for a hundred years. Show me you can guide it!'],'Har har! You\'ve got the sea in you. Take the Tide Spark!','The sea is big. Your heart is bigger. That\'s not science, but I said it.'),{dir:'down'}),
 npc(8,3,'doug',async()=>{await say(F('L3')?'I\'m just going to live here now.':'I hid in a barrel to sneak out here. Then I couldn\'t get out of the barrel. Captain Finn made me soup. He\'s really nice?','doug');if(!F('doug3')){await say('Hey, can I ask you something? If we\'re the good guys, why is it always so dark?','doug');set('doug3')}},{dir:'right'}),
 lantern(13,4,3)]});

// ---------- 4 Thunder Steps
place('steps','Thunder Steps','steps',grid(30,42,'T').r(2,33,26,7,'.').r(3,24,24,9,'.').r(3,3,24,21,'.').p([[0,36],[22,36]]).p([[22,28],[22,36]]).p([[6,28],[22,28]]).p([[6,24],[6,28]]).p([[5,35],[5,36]],'p',1).r(3,22,24,1,'T').s('.',[6,22],[7,22]).r(3,14,24,8,'T').r(5,15,10,7,'m').s('p',[6,22],[7,22],[12,14],[13,14]).p([[12,8],[12,14]]).p([[12,8],[29,8]]).r(4,4,7,6,'g').r(18,11,8,3,'g').r(9,30,11,4,'g').r(16,38,9,2,'g').r(24,24,3,7,'g').s('T',[3,39],[27,34],[15,25],[3,24],[20,4]).s('R',[10,26],[18,26],[10,38],[24,33],[16,10]).s('f',[13,24],[3,31],[22,5],[17,5]).edge(17),{song:'steps',lan:4,wild:[['puffbolt',5],['shockadoodle',3],['goatnado',4],['boulderfly',4],['flicklynx',3]],lv:[23,27],
 safe:new Set(['6,21','7,21','7,20','7,19','8,19','9,19','9,18','9,17','10,17','11,17','11,18','12,18','13,18','13,17','13,16','12,16','12,15','13,15']),ents:()=>[
 bld(4,32,3,3,'inn',inn),sign(3,38,'THUNDER STEPS. In case of lightning, do not be tall.'),
 tr(14,35,'down','skier','Climber Kit',[['boulderfly',24],['goatnado',24]],'I climb because it\'s there. Also my car is up there.','Did you see a red car?',{sight:3}),
 tr(18,30,'up','kid','Storm Chaser Ty',[['puffbolt',24],['flicklynx',25],['dustbun',25]],'I chase storms! Sometimes they chase ME!','Running now!',{sight:3}),
 tr(13,27,'down','grunt','Dimmer',[['batteroo',25],['twisthare',26]],'Ms. Murk is at the top. She sighed at me for an HOUR.','Don\'t tell her you saw me.',{sight:3}),
 sign(9,24,'LIGHTNING FIELD. Every flash shows you the safe path. Watch first. Walk second. Sizzle never.'),
 npc(17,12,'hiker',async()=>{await say('It took me fourteen tries. My hair didn\'t used to do this.','hiker')},{dir:'left'}),
 chest(26,26,'goldball'),chest(25,39,'bigsnack',3),chest(25,4,'soup',2),chest(4,12,'studs',400),
 npc(14,6,'gale',async()=>keeper(4,'gale','Keeper Gale',[['goatnado',26],['shockadoodle',27],['flicklynx',28],['cumulowl',30]],['HI! SORRY! I SHOUT! IT\'S THE THUNDER!','I\'M GALE! IF YOU WANT TO LIGHT THE STORM LANTERN YOU HAVE TO BE LOUDER THAN ME! IN BATTLE, I MEAN!'],'WOOO! Oh. It got quiet. I can hear myself. That\'s weird. Here\'s the Thunder Spark!','I can whisper now. Watch. hi.'),{dir:'down'}),
 lantern(17,6,4),
 npc(22,8,'murk',async()=>{},{dir:'left',show:()=>F('L4')&&!F('murk1')}),
 zone(20,8,1,2,()=>F('L4')&&!F('murk1'),async()=>{await say('*siiiigh* So you\'re the one turning everything back on.','murk');await say('I am Ms. Murk. The Baron has a plan, and you are a smudge on it. He has found the dragon. The one who lit the very first lantern.','murk');await say('When her light goes out, every light goes out. Forever. Nothing personal.','murk');
   if(await fight('Ms. Murk','murk',[['duskit',28],['knightmare',29],['batteroo',30]],{song:'dimmer'})){await say('*siiiiiiiigh*','murk');await say('It doesn\'t matter. She\'s already getting sleepy. Enjoy your little lamps.','murk');set('murk1');sparkle('#8260d8');await refresh();await bram(['Did she say DRAGON? Aurowyrm? Oh no. Oh no no no.','If they put out Aurowyrm, every lantern goes with her. Keep climbing, kid. Hurry!'])}else await walkBack('left')}),
 gate(27,8,1,2,'murk1','The castle road is closed until the storm lantern is lit.'),
 warp(0,36,1,2,'bay',34,8,'left'),warp(29,8,1,2,'keep',1,21,'right')]});

// ---------- 5 Cobblekeep
place('keep','Cobblekeep','keep',grid(36,32,'T').r(1,2,34,28,'.').p([[0,21],[34,21]]).p([[7,19],[7,21]],'p',1).p([[28,19],[28,21]],'p',1).p([[17,18],[17,21]]).r(9,7,17,12,'#').r(10,8,15,10,'p').s('p',[17,18],[18,18],[17,7],[18,7]).s('#',[11,15],[11,16],[14,13]).s('/',[12,10]).s('\\',[21,10]).s('o',[21,14]).s('#',[21,16],[23,12]).r(3,23,10,5,'g').r(21,23,11,5,'g').r(28,4,5,9,'g').r(2,4,5,8,'g').s('T',[14,26],[19,28],[34,2],[1,2]).s('R',[15,23],[19,24],[27,15]).s('f',[2,18],[33,17],[16,27]).edge(19),{song:'keep',lan:5,wild:[['turretle',4],['trollipop',4],['gargoggle',3],['mimicake',3],['bricklet',3]],lv:[28,32],ents:()=>[
 bld(6,16,3,3,'inn',inn),bld(27,16,3,3,'house2',()=>note('A knight\'s helmet is drying on the windowsill. So are his socks.')),
 {k:'bld',x:15,y:3,w:5,h:4,p:'castle',z:92,dx:17,act:()=>{}},
 {k:'gate',x:17,y:7,w:2,h:1,show:()=>!F('ball')},
 sign(20,19,'COBBLEKEEP. To open the castle gate, kick the ball onto the target. Banking off the red corners is encouraged. Yelling GOAL is required.'),
 {k:'ball',x:15,y:15,ball:1},{k:'bell',x:23,y:17},
 npc(13,20,'kid',async()=>{await say(F('ball')?'GOOOOOAL! I saw the whole thing!':'The ball rolls until it hits something. Stand on the side you want to push from, then press the big button.','kid')},{dir:'up'}),
 tr(11,22,'right','lunk','Squire Ned',[['trollipop',29],['bricklet',30]],'Halt! I am a knight! In training! Since yesterday!','My armor is on backward. That\'s why I lost.',{sight:4}),
 tr(24,22,'left','girl','Baker Dot',[['mimicake',30],['smorelord',31]],'Want a slice of cake? CAREFUL. It wants a slice of you.','Crumbs!',{sight:4}),
 tr(31,13,'down','hiker','Mason Burt',[['gargoggle',31],['turretle',31]],'I built that wall. And that wall. Not that one. That one\'s bad.','Solid. Very solid.',{sight:5}),
 npc(25,20,'doug',async()=>{await say('Oh, hey. I\'m on break. This is Cupcake. She\'s a Mimicake. She bit me and then she fell asleep on my foot.','doug');await say('The Baron says we can\'t have pets. But how do you say no to that?','doug');set('doug5')},{dir:'down',show:()=>!F('L6')}),
 npc(26,20,'x',async()=>{await say('Grrrumble. Mlem.')},{mon:'mimicake',show:()=>!F('L6')}),
 chest(33,5,'goldball'),chest(2,5,'soup',2),chest(3,28,'studs',500),chest(33,28,'bigsnack',4),
 zone(17,7,2,1,()=>F('ball'),()=>goTo('castle',7,16,'up')),
 gate(35,21,1,2,'L5','The forest road. A sign says: TOO SPOOKY WITHOUT A LANTERN.'),
 warp(0,21,1,2,'steps',28,8,'left'),warp(35,21,1,2,'wood',1,20,'right')]});
place('castle','Cobblekeep Castle','hall',grid(16,19,'#').r(1,2,14,16,'.').r(7,2,2,17,'p').s('T',[1,2],[2,2],[13,2],[14,2],[1,9],[14,9]).s('R',[3,13],[12,13]),{song:'keep',lan:5,ents:()=>[
 tr(5,13,'right','lunk','Sir Tim',[['bricklet',31],['gargoggle',31]],'None shall pass! Unless you ask nicely! Did you ask nicely?','You may pass. Nicely.',{sight:3}),
 tr(10,9,'left','lunk','Dame Agnes',[['quackalot',32],['trollipop',32]],'My duck outranks you.','Sir Quackalot demands a rematch. He won\'t get one. He\'s a duck.',{sight:3}),
 chest(2,16,'goldball'),chest(13,16,'soup'),
 npc(6,5,'lunk',async()=>{await keeper(5,'lunk','Sir Lunk',[['bricklet',32],['trollipop',33],['gargoggle',34],['fortortoise',36]],['WELCOME TO MY CASTLE! IT IS A CASTLE!','I am Sir Lunk! I kicked that ball for thirty years and never once hit the target! You are my HERO! Now I must fight you!'],'I am defeated! What an HONOR! Take the Stone Spark!','Do you want to see the dungeon? It\'s mostly holiday decorations.');
   if(F('L5')&&!F('lens')){set('lens');await say('Wait! Take this dusty old lens. I found it behind the couch. It makes everything look like the old days.','lunk');jingle('item');await note('You got the OLD LENS! Turn it on in Menu, under Options.')}},{dir:'down'}),
 lantern(9,4,5),warp(7,18,2,1,'keep',17,8,'down')]});

// ---------- 6 Midnight Wood
place('wood','Midnight Wood','wood',grid(38,32,'T').r(1,18,10,8,'.').r(9,10,10,15,'.').r(17,4,12,10,'.').r(17,18,18,10,'.').r(27,8,9,12,'.').p([[0,20],[12,20]]).p([[12,12],[12,20]]).p([[12,12],[20,12]]).p([[20,8],[20,12]]).p([[20,8],[31,8]]).p([[31,8],[31,13]]).p([[5,19],[5,20]],'p',1).p([[22,0],[22,8]]).r(2,23,8,3,'g').r(14,15,5,8,'g').r(24,9,5,5,'g').r(20,20,10,6,'g').r(32,15,3,8,'g').p([[28,15],[31,13]]).s('T',[10,14],[16,19],[24,18],[30,24],[19,6]).s('f',[9,18],[15,13],[26,6],[30,18],[18,26],[34,10]).edge(23),{song:'wood',lan:6,wild:[['wizzle',4],['duskit',4],['batteroo',4],['hootini',3],['knightmare',2],['shroomba',4],['tomeworm',3]],lv:[33,37],ents:()=>[
 bld(4,16,3,3,'inn',inn),sign(3,22,'MIDNIGHT WOOD. It is 2 in the afternoon.'),
 tr(11,16,'down','student','Student Wilma',[['wizzle',34],['hootini',35]],'Shh! I\'m late for class! I\'ve been late for two years!','Do you have a hall pass?'),
 tr(18,13,'up','student','Student Archie',[['tomeworm',35],['wizzle',35],['duskit',35]],'I failed Invisibility. You can see me, right? Ugh.','Just pretend you didn\'t see me.',{sight:3}),
 tr(30,11,'left','grunt','Dimmer',[['knightmare',36],['boltergeist',36]],'It\'s dark here! It\'s PERFECT! I\'ve walked into nine trees!','Ten trees.',{sight:4}),
 tr(25,19,'down','granny','Night Nana',[['lunafox',37],['shroomba',36]],'I come here to knit. The moths hold my yarn.','Take a scarf, dear. Take nine.',{sight:3}),
 npc(23,5,'doug',async()=>{if(F('doug6')){await say('I\'m fine. I\'m fine! I\'m just standing in the bright spot.','doug');return}await say('Who\'s there?! Oh. It\'s you. Good. I mean, BAD. I mean...','doug');await say('I got lost. It\'s really dark. I know that\'s kind of our whole thing, but it\'s REALLY dark.','doug');await say('Can I just stand next to you for a minute?','doug');await note('You stand with Doug for a while. Neither of you says anything. It\'s nice.');await say('Thanks. ...The Baron used to come here when he was little. There\'s a book about it in the library. I never told anyone that.','doug');set('doug6')},{dir:'down'}),
 chest(34,26,'goldball',2),chest(18,23,'soup',2),chest(27,5,'studs',600),chest(2,25,'bigsnack',4),
 bld(29,15,5,3,'library',()=>goTo('library',10,22,'up'),{z:84,dx:31}),
 gate(22,2,2,1,'L6','A cold wind blows through the gate. It only opens when the night lantern is lit.'),
 warp(0,20,1,2,'keep',34,21,'left'),warp(22,0,2,1,'pass',13,34,'up')]});
MAPS.wood.g[18][31]=MAPS.wood.g[18][30]='p';MAPS.wood.g[14][31]='p';
place('library','The Moving Library','hall',grid(22,25,'x').r(1,18,20,6,'.').r(1,11,7,4,'.').r(13,11,8,4,'.').r(1,2,20,6,'.').r(0,0,22,2,'#').s('1',[5,15],[5,16],[5,17],[16,8],[16,9],[16,10]).s('2',[8,12],[9,12],[10,12],[11,12],[12,12],[17,15],[17,16],[17,17]).r(10,18,2,7,'p').s('T',[1,2],[2,2],[3,2],[17,2],[18,2],[19,2],[20,2],[1,18],[2,18],[19,18],[20,18],[1,11],[20,11],[1,21],[20,21]).s('R',[3,20],[18,20]),{song:'wood',lan:6,ents:()=>[
 sign(13,21,'THE MOVING LIBRARY. Pull a book lever to move the stairs. Please return books. Please return the third floor.'),
 {k:'lever',x:3,y:12},{k:'lever',x:19,y:12},{k:'lever',x:8,y:20},
 tr(6,13,'left','student','Student Poppy',[['tomeworm',36],['hootini',37]],'The stairs moved while I was ON them. I live here now.','At least it\'s quiet.',{sight:2}),
 tr(14,13,'right','student','Student Basil',[['archweazle',38],['knightmare',37]],'I can turn you into a newt! In theory! I\'ve read about it!','It was a cookbook. I was reading a cookbook.',{sight:3}),
 chest(2,13,'goldball'),chest(15,11,'soup',2),chest(3,5,'studs',700),
 {k:'sign',x:14,y:3,p:1,book:1,run:async()=>{await note('You open a dusty book. It is somebody\'s diary.');await say('"Dear diary. Today I got to help Mr. Bram light the lanterns! I\'m the littlest keeper ever!"');await say('"Dear diary. My lantern blew out in the woods tonight. I called and called. It was dark for so long. Nobody came until morning."');await say('"Dear diary. I figured it out. If EVERYTHING is dark, there won\'t be any shadows. Then there\'s nothing to be afraid of. Signed, Barnaby Dim. Age 7."');set('diary')}},
 npc(9,4,'hoot',async()=>{await keeper(6,'hoot','Headmaster Hoot',[['tomeworm',38],['hootini',39],['knightmare',40],['archweazle',42]],['Ah! A visitor. Or a very tall book. One moment. *adjusts glasses* A visitor!','I am Headmaster Hoot. The night lantern doesn\'t chase the dark away. It keeps the dark company. Let us see if you understand the difference.'],'Marvelous! Full marks! Take the Moon Spark, and a cookie. I am out of cookies. Take the spark.','Did you read the diary by the shelf? Every villain is a chapter you haven\'t finished.')},{dir:'down'}),
 lantern(12,4,6),warp(10,24,2,1,'wood',31,18,'down')]});

// ---------- 7 Skylantern
place('pass','Skylantern Pass','snow',grid(30,38,'T').r(2,26,26,11,'.').r(3,14,24,12,'.').r(4,2,22,12,'.').p([[13,37],[13,30]]).p([[6,30],[13,30]]).p([[6,20],[6,30]]).p([[6,20],[21,20]]).p([[21,10],[21,20]]).p([[13,10],[21,10]]).p([[13,0],[13,10]]).p([[20,31],[20,32]],'p',1).p([[13,32],[20,32]]).r(3,32,8,4,'g').r(17,34,9,2,'g').r(10,22,10,5,'g').r(9,14,10,4,'g').r(5,5,6,7,'g').r(23,12,3,10,'g').o(23.5,26,3,2,'w').s('T',[11,29],[25,24],[4,17],[18,5],[24,4],[9,13]).s('R',[16,28],[4,25],[19,8],[16,7]).edge(29),{song:'snow',lan:7,wild:[['boltergeist',4],['yeticle',4],['penguinja',4],['mammochi',3],['cumulowl',1],['lunafox',1]],lv:[38,42],ents:()=>[
 bld(19,28,3,3,'inn',inn),sign(15,35,'SKYLANTERN PASS. You made it this far. Zip up your coat.'),
 tr(8,24,'left','skier','Skier Sven',[['penguinja',39],['yeticle',40]],'I ski everywhere. Even inside. My wife has concerns.','Wipeout!',{sight:2}),
 tr(14,19,'down','hiker','Mountaineer Jo',[['mammochi',40],['boulderfly',40],['goatnado',40]],'The air is so thin up here. I named this rock Kevin.','Kevin and I are impressed.',{sight:2}),
 tr(23,15,'left','grunt','Dimmer',[['boltergeist',41],['lunafox',41]],'You can\'t go up there! We JUST turned it off!','Fine. I\'m cold. I\'m going home.',{sight:3}),
 npc(14,1,RV(),async()=>{},{dir:'down',show:()=>!F('rival4')}),
 zone(13,2,2,1,()=>!F('rival4'),()=>rivalFight(4)),
 chest(4,26,'goldball',2),chest(26,35,'soup',3),chest(5,3,'bigsnack',5),chest(24,2,'studs',900),
 warp(13,37,2,1,'wood',22,1,'down'),warp(13,0,2,1,'tower',10,30,'up')]});
place('tower','The Skylantern','hall',grid(22,33,'#').r(2,2,18,30,'.').r(10,2,2,31,'p').r(2,23,7,1,'#').r(13,23,7,1,'#').r(2,15,7,1,'#').r(13,15,7,1,'#').s('T',[2,31],[3,31],[18,31],[19,31],[2,24],[19,24],[2,16],[19,16]).s('R',[5,27],[16,27],[5,19],[16,19]),{song:'tower',lan:7,ents:()=>[
 tr(8,28,'right','grunt','Dimmer',[['archweazle',42],['batteroo',42]],'This is a secret base! How did you find it? Was it the giant lantern?','It was the giant lantern.',{sight:3}),
 tr(13,25,'left','grunt','Dimmer',[['twisthare',42],['knightmare',43]],'Nobody gets past me! I skipped lunch for this!','I\'m going to lunch.',{sight:3}),
 npc(10,22,'doug',async()=>{},{dir:'down',show:()=>!F('doug7')}),npc(11,22,'x',async()=>{},{mon:'mimicake',show:()=>!F('doug7')}),
 zone(9,24,4,1,()=>!F('doug7'),async()=>{await say('Stop right there! I have orders to... to...','doug');await say('You know what? No. I quit. I quit the Dimmers! Cupcake, we\'re going!','doug');await say((F('doug6')?'You stood next to me in the dark. Nobody ever did that before.':'You always battle me fair. You never even laugh at my hat.')+' So here. Cupcake and I want you to have our lunch.','doug');give('soup',3);jingle('item');healAll();await note('Doug gave you 3 soups and healed your whole team!');set('doug7');await refresh()}),
 npc(10,14,'murk',async()=>{},{dir:'down',show:()=>!F('murk2')}),
 zone(9,16,4,1,()=>!F('murk2'),async()=>{await say('*sigh* Doug quit. Half the grunts are at lunch. And now you.','murk');await say('I used to be a night guard, you know. I LIKED the quiet. Then he said he could make it quiet everywhere.','murk');if(await fight('Ms. Murk','murk',[['hootini',43],['knightmare',44],['batteroo',44],['lunafox',45]],{song:'dimmer'})){await say('...Huh. That was the least boring thing that\'s happened to me in years.','murk');await say('Go on up. He\'s just a tired little boy in a big hat. Somebody should tell him.','murk');set('murk2');sparkle('#8260d8');await refresh()}else await walkBack('down')}),
 npc(10,8,'baron',async()=>{if(F('end'))await say('I have a nightlight now. It\'s shaped like a duck. I am very powerful.','baron')},{dir:'down'}),
 zone(2,11,18,1,()=>!F('baron'),()=>baronScene()),
 npc(14,6,'x',async()=>dragonAgain(),{mon:'aurowyrm',z:60,calm:1,dir:'down',show:()=>F('end')&&!G.got.aurowyrm}),
 lantern(8,5,7,{sky:1}),
 warp(10,32,2,1,'pass',13,1,'down')]});
MAPS.home.start=[4,5];
const STOPS=[['town','Puddlebrook',.13,.78,14,11],['garden','Clover\'s Garden',.17,.5,13,20],['gulch','Cinder Gulch',.36,.58,8,8],['bay','Gullwater Bay',.56,.8,7,8],['steps','Thunder Steps',.8,.66,5,36],['keep','Cobblekeep',.58,.46,7,21],['wood','Midnight Wood',.33,.24,5,20],['pass','Skylantern',.76,.2,20,32]];
