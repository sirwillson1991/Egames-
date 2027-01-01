// Family friends along the trail: shop owners Juniper and Maple, trainers Pixie + Sparky, Blaze and Chris.
// Drawings and names come from cast.js (CastKit). Change a name there and it changes everywhere here.
const NM=id=>CastKit.CAST[id].name,isCast=w=>!!CastKit.CAST[w];
const add_=(map,f)=>{const o=MAPS[map].ents;MAPS[map].ents=()=>[...o(),...f()]};
const topLv=()=>Math.max(...G.party.map(m=>m.lv));
// a friendly battle you can say no to. First one uses the levels below, rematches grow with you.
async function pal(id,o){const n=G.st['pal_'+id]||0;if(!G.party.length)return;if(await ask(n?'Battle again, just for fun?':'Want a friendly battle?',['Sure!','Not now'])!=0){await say(o.later,o.who);return}
  const t=n||topLv()>o.lv+8?clamp(topLv()-2,o.lv,60):o.lv,team=o.team.map((d,i,A)=>[grow(d,t),t-A.length+1+i]);healAll();
  const ok=await fight(o.name||NM(o.who),o.who,team,{who2:o.who2,vs:o.vs,song:o.song,quiet:1});healAll();
  if(ok){G.st['pal_'+id]=n+1;const s=n?150:400;G.studs+=s;jingle('item');toast('+'+s+' studs');await o.win(n)}else await o.lose();
  await note('You all share a snack. Everybody feels good as new!');save()}

// ---------- two shops: Maple's Bakery in Puddlebrook and Juniper's Trail Supply in Gullwater Bay
const STORE={
 maple:{title:()=>NM('maple')+'\'s Bakery',c:'#e8783a',bg:['#b8582e','#4a2018'],
  goods:[['snack',1,45,'Trail Snack'],['snack',6,240,'Box of 6 Trail Snacks'],['bigsnack',1,140,'Big Snack'],['bigsnack',4,500,'Basket of 4 Big Snacks'],['soup',1,240,'Hot Soup'],['soup',3,660,'Family pot, 3 Hot Soups']]},
 juniper:{title:()=>NM('juniper')+'\'s Trail Supply',c:'#3f8a5a',bg:['#2f7a5a','#123a2c'],
  goods:[['bell',1,70,'Cow Bell'],['bell',4,240,'4 Cow Bells'],['goldball',1,320,'Gold Ball'],['goldball',3,880,'3 Gold Balls'],['snack',3,160,'3 Trail Snacks'],['soup',1,270,'Hot Soup']]}};
MENU.store=m=>{const S=STORE[m.own];bback(...S.bg);big(b,S.title(),12,16,15,'#fff','left',158);big(b,G.studs+' studs',248,16,12,'#ffe45c','right',76);const h=Math.min(38,(HB-68)/S.goods.length);
  S.goods.forEach(([k,n,c,name],i)=>{const y=30+i*h,can=G.studs>=c,o=btn(8,y,240,h-5,can?'#ffe2b0':'#56627f',()=>{if(!can){tone(140,.08,.04);toast('Not enough studs yet','#c8d0e4');return}G.studs-=c;give(k,n);R.sold=now;tone(880,.06,.05);tone(1174,.12,.05);toast(name+' in the bag!')},{r:9});
    itemIcon(b,k,24,y+h/2-3+o,h-10);fitT(b,name+(G.bag[k]?`  (have ${G.bag[k]})`:''),42,y+h*(h<31?.42:.3)+o,11,150,can?INK:'#c8d0e4');if(h>=31)fitT(b,ITEM[k].d,42,y+h*.63+o,8.5,150,can?'#6a4020':'#a8b4cc');big(b,c,240,y+h*.42+o,13,can?'#ffe45c':'#c8d0e4','right')});backBtn(m,null,'Bye!')};
function storeScene(g,H,t,w){const S=STORE[w],y=H*.6;g.drawImage(backdrop(H,'inside',Q),0,0,W,H);
  // shelves full of goods
  for(const[sx,sw]of[[6,66],[184,66]])for(const k of[0]){const sy=H*.27;g.fillStyle='#8a5a38';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.roundRect(sx,sy,sw,6,2);g.fill();g.stroke();for(let i=0;i<3;i++)itemIcon(g,w=='maple'?['snack','bigsnack','soup'][(i+k)%3]:['goldball','bell','goldball'][(i+k)%3],sx+12+i*21,sy-9,19)}
  glowAt(g,128,H*.4,80,'#ffd890');
  const since=now-(R.sold||-9),pose=since<1.1?'cheer':t%6<1.3?'wave':t%3.3<.13?'blink':'';g.drawImage(ppl(w,86*Q,'down',0,pose),85,y-74+Math.sin(t*2)*1.1,86,86);
  g.fillStyle=grad(g,0,y,0,H*.86,'#d99a58','#9a5a2c');g.strokeStyle=INK;g.lineWidth=2.5;g.beginPath();g.roundRect(40,y+4,176,H*.24,6);g.fill();g.stroke();
  g.save();g.beginPath();g.roundRect(34,y-4,188,15,5);g.clip();for(let i=0;i<12;i++){g.fillStyle=i%2?'#fff6e4':S.c;g.fillRect(34+i*16,y-4,16,15)}g.restore();g.beginPath();g.roundRect(34,y-4,188,15,5);g.stroke();
  if(w=='maple'){for(const[x,k,z]of[[54,'bigsnack',26],[76,'snack',20],[204,'soup',26]])itemIcon(g,k,x,y-13,z);for(let i=0;i<3;i++){g.fillStyle=`rgba(255,255,255,${.4-.1*i})`;g.beginPath();g.arc(204+Math.sin(t*2+i)*4,y-28-((t*12+i*9)%26),4+i,0,7);g.fill()}}
  else{itemIcon(g,'bell',56,y-15,24);itemIcon(g,'goldball',200,y-15,24);g.drawImage(prop('lit',34*Q),60,y-37,34,34)}
  const z=WHO[G.who].big?78:70;g.drawImage(ppl(G.who,z*Q,'up'),W/2-z/2,H-z*.84,z,z);G.party.slice(0,6).forEach((m,i)=>{const x=i<3?8+i*28:166+(i-3)*28;g.drawImage(mon(m.id,34*Q,0,m.glow),x,H-34-Math.abs(Math.sin(t*3+i))*3,34,34)})}
async function visit(w,hello,bye){R.wipe={t:now,k:'iris'};await wait(330);play('home');cut((g,H,t)=>storeScene(g,H,t,w));tone(1174,.25,.04,'triangle');await hello(w);await open('store',{own:w});await bye(w);save();await cutEnd();placeSong()}

const GIFTS=[[5,'snack',3],[12,'bigsnack',2],[20,'soup',2],[30,'goldball',2],[40,'bigsnack',5],[50,'goldball',3],[60,'soup',4],[67,'studs',2000]];
const juniper=()=>visit('juniper',async w=>{const c=count(G.got);
  if(!F('met_jun')){set('met_jun');await say(`Welcome to ${STORE.juniper.title()}! I'm ${NM(w)}. If you need it on the trail, I sell it. If I don't sell it, you didn't need it.`,w,{pose:'wave'});await say('Bring your Trail Book when you shop. I give presents to people who fill it up!',w)}
  else await say(c>=67?'All 67! You are the best customer in the history of customers!':['Welcome back! Wipe your boots. Or don\'t. It\'s a trail shop.','Hey, you! I just dusted the Gold Balls. They are extra gold today.','Come on in! Everything on this shelf has survived at least one waterfall.'][Math.random()*3|0],w,{pose:c>=67?'cheer':'wave'});
  for(let i=G.st.jun||0;i<GIFTS.length&&c>=GIFTS[i][0];i++){const[q,it,n]=GIFTS[i];give(it,n);G.st.jun=i+1;jingle('item');await note(`Present for finding ${q} wildlings: ${it=='studs'?n+' studs':n+' of these: '+ITEM[it].n}!`)}},
 async w=>{const c=count(G.got),L=DEX.filter(d=>!G.got[d.id]&&d.tier<4&&d.w!='Partner'&&(G.seen[d.id]||!d.w.startsWith('Grows'))),nx=GIFTS[G.st.jun||0];
  if(L.length){const d=L[Math.random()*L.length|0];await say(d.w.startsWith('Grows')?`Free tip with every visit! ${d.n}: ${d.w.replace('Grows','grows')}. Keep that one battling!`:`Free tip with every visit! People have seen ${d.n} here: ${d.w}.`,w)}
  await say(nx&&c<67?`Your next present is waiting at ${nx[0]} wildlings. See you soon!`:'Happy trails! Come back any time!',w,{pose:'wave'})});
const maple=()=>visit('maple',async w=>{const n=[1,2,3,4,5,6,7].filter(i=>F('L'+i)).length+1,had=G.st.maple||0;
  if(!had)await say(`Welcome to ${STORE.maple.title()}! I'm ${NM(w)}. Yes, it always smells like this. Yes, it's wonderful.`,w,{pose:'wave'});
  else await say(had<n?'Another lantern lit! I saw it from the kitchen window. That calls for something warm from the oven!':['You\'re just in time! Everything is fresh. Everything is always fresh.','The secret ingredient is more of the first ingredient.','A gull asked me for the recipe. We don\'t talk about what happened next.'][Math.random()*3|0],w,{pose:had<n?'cheer':'wave'});
  if(had<n){const k=n-had;G.st.maple=n;give('bigsnack',k);jingle('item');await note(`${NM(w)} gave you ${k>1?k+' Big Snacks':'a Big Snack'} for free!`)}
  if(G.party.length){healAll();await note('Everybody gets a taste. Your whole team feels great!')}},
 async w=>say(F('L7')?'Come back soon! I named a muffin after you.':'Light another lantern and there\'s a free treat waiting for you!',w,{pose:'wave'}));

// ---------- Blaze, who loves fire wildlings and rematches
add_('gulch',()=>[npc(29,7,'blaze',async()=>{const w='blaze',n=G.st.pal_blaze||0;
  await say(n>2?'YES! You\'re back! We\'ve been practicing. Well, I practiced. They napped.':n?'Rematch! Rematch! I have a whole new plan. The plan is MORE FIRE.':`I'm ${NM(w)}! I picked this spot because the river is made of LAVA. Isn't that the best thing you've ever heard?`,w,{pose:n?'cheer':''});
  await pal('blaze',{who:w,lv:14,team:['smorsel','lavallama','chilihuahua'],vs:'#ff6a2f',later:'Okay! I\'ll be right here. Next to the lava. Living the dream.',
    win:async n=>{await say(n?'How do you KEEP doing that? Okay. One more plan. I\'ll be ready!':'WHOA. That was the best battle I\'ve ever had! I want a rematch. Not now. Okay, maybe now.',w,{pose:'cheer'})},
    lose:async()=>{await say('We did it! But you almost had me. Come back and try again, that was SO close!',w,{pose:'cheer'})}})},{dir:'down',pose:'cheer'})]);

// ---------- Pixie and Sparky: The Glitter Storm
const STORM='The Glitter Storm';
add_('keep',()=>{const talk=async()=>{const n=G.st.pal_storm||0;
  if(!n){await say(`I'm ${NM('pixie')}!`,'pixie',{pose:'wave'});await say(`And I'm ${NM('sparky')}!`,'sparky',{pose:'cheer'});await say('Together we are...','pixie');await say('THE GLITTER STORM! We practiced that part a LOT!','sparky',{pose:'cheer'})}
  else{await say('You came back! Glitter Storm, get ready!','pixie',{pose:'wave'});await say('I was BORN ready! And then I had lunch!','sparky',{pose:'laugh'})}
  await pal('storm',{name:STORM,who:'pixie',who2:'sparky',lv:30,team:['kazoobee','jellybeam','gemingo','flicklynx'],vs:'#ff6fb5',song:'keeper',later:'That\'s okay! We have to fix our sparkles anyway.',
    win:async n=>{await say(n?'You beat us again! Our sparkles are going to need more sparkles.':'You beat The Glitter Storm! That means you get to BE in The Glitter Storm!','pixie',{pose:'laugh'});await say('You have glitter on you now. It never comes off. You\'re welcome!','sparky',{pose:'cheer'})},
    lose:async()=>{await say('We won! High five! You too, you were really good!','sparky',{pose:'cheer'});await say('Come back any time. We\'ll save you some glitter.','pixie',{pose:'wave'})}})};
  return[npc(30,20,'pixie',talk,{dir:'down',pose:'wave'}),npc(31,20,'sparky',talk,{dir:'down',pose:'cheer'})]});

// ---------- Chris, who fishes, hikes and tells jokes
const JOKES=[['What do you call a fish with no eyes?','A fsh.'],['Why did the lantern get an award?','It was very bright.'],['How do you catch a unique wildling?','You neak up on it.'],['How do you catch a tame one?','The tame way.'],['What did the ocean say to the boat?','Nothing. It just waved.'],['Why don\'t mountains ever get cold?','They wear snow caps.']];
async function joke(){const i=(G.st.joke||0)%JOKES.length;G.st.joke=i+1;await say(JOKES[i][0],'chris');await say(JOKES[i][1]+' HA! I\'ve been saving that one!','chris',{pose:'laugh'})}
add_('bay',()=>[npc(23,17,'chris',async()=>{const w='chris',n=G.st.pal_chris||0;
  if(!n&&!F('met_chris')){set('met_chris');await say(`Hey there, trail buddy! I'm ${NM(w)}. I've been fishing all morning. So far I've caught some sunshine.`,w,{pose:'wave'})}
  await joke();await pal('chris',{who:w,lv:19,team:['anchorgi','tubumble','snorkoi'],vs:'#dd4257',later:'No problem! I\'ve got nowhere to be and a great place to be it.',
    win:async()=>{await say('Ha ha! That was awesome! You and your team are the real deal. I\'m telling everybody I know you.',w,{pose:'cheer'})},
    lose:async()=>{await say('Good game! You had me sweating. Go again whenever you like!',w,{pose:'wave'})}})},{dir:'down',rod:1,pose:'wave'})]);
add_('pass',()=>[npc(17,30,'chris',async()=>{await say('Hey, it\'s my trail buddy! I hiked up for the view. Then I saw the view and sat right down.','chris',{pose:'wave'});await joke();if(!F('chris_soup')){set('chris_soup');give('soup',2);jingle('item');await note(`${NM('chris')} gave you 2 Hot Soups for the road!`);save()}await say('You\'ve got this. Go light up the sky!','chris',{pose:'cheer'})},{dir:'down',pose:'cheer'})]);
