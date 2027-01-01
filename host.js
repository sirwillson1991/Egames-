// The floating host: a cartoon head who explains things, visits the islands and hides for a star.
// His name lives in config.js (HOST).
// ---------- the drawing, in the same kit as E and Nate Daddy
const hostHead=(px,mouth=0,blink=0)=>sprite('HOST'+mouth,k=>{const H='#a8703a',B='#e0521c',B2=shade(B,-.2),S='#ffd3b6';
  k.e(19,53,5.5,8,S,0,2);k.e(81,53,5.5,8,S,0,2);
  k.p('M21 54q-7 -38 15 -43h28q22 5 15 43z',H,3);
  k.p('M23 46q1 -24 27 -25q26 1 27 25q2 30 -27 34q-29 -4 -27 -34z',S,3);
  k.o(31,57,5,3.2,'#ff9d8455');k.o(69,57,5,3.2,'#ff9d8455');
  for(const[x,y]of[[30,54],[34,57],[36,53],[64,53],[66,57],[70,54]])k.o(x,y,.95,.95,'#d98d62');
  // beard, then mustache over the smile
  k.p('M20 47q-4 20 3 31q1 6 7 8q3 7 10 7q4 5 10 4q6 1 10 -4q7 0 10 -7q6 -2 7 -8q7 -11 3 -31q-3 15 -12 17q-9 -3 -18 -1q-9 -2 -18 1q-9 -2 -12 -17z',B,4);
  k.s('M29 75q1 6 4 9M71 75q-1 6 -4 9M42 86q1 3 2 5M58 86q-1 3 -2 5M50 85v5',1.8,B2);
  if(mouth)k.p('M40 69q10 3 20 0q0 13 -10 13q-10 0 -10 -13z','#7a1f2b',0),k.f('M42.500 70.500q7.500 2 15 0l-.6 3.200q-6.900 1.800 -13.800 0z','#fff'),k.o(50,79,4.6,2.4,'#ff7d86');
  else k.p('M39 69q11 4 22 0q-2 8 -11 8q-9 0 -11 -8z','#fff',0);
  k.p('M50 61q-6 -3 -12 1q-5 5 -10 3q3 7 11 6.500q7 0 11 -4q4 4 11 4q8 .5 11 -6.500q-5 2 -10 -3q-6 -4 -12 -1z',shade(B,.1),1.5);
  k.s('M46 56q4 3.500 8 0',2.2,'#c9855f');
  k.eye(39,47,5,'#6f9c86');k.eye(61,47,5,'#6f9c86');
  k.s('M31.500 38.500q7 -4.500 13 -1M68.500 38.500q-7 -4.500 -13 -1',3.4,'#b9692f');
  // short hair, swept up and over
  k.p('M21 42q-5 -19 5 -26q3 -8 13 -8q7 -6 18 -4q12 -1 17 8q10 8 5 30q-3 -9 -7 -13q-5 -3 -8 -7q-9 5 -20 2q-8 -1 -12 3q-8 4 -11 15z',H,4);
  k.s('M31 20q4 -8 12 -7M42 19q5 -9 15 -9M55 19q7 -5 12 -3M67 22q5 1 7 6',2,shade(H,.32))},px,blink);
// ---------- what he does
function EGHost(L){const{$,el,Store,cam,scene,isles,still,blip}=L,N=HOST.name,J=Store.J,B=$('#host'),T=$('#talk'),Y=$('#say'),
 other=()=>PEOPLE[Store.rivalOf(Store.me)].name,today=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},
 key=()=>'host.hide-'+today(),found=()=>!!Store.player(Store.me).awards[key()],pick=a=>a[Math.random()*a.length|0],plural=(n,w)=>`${n} ${w}${n==1?'':'s'}`;
 let met=J.get('eg-host',{}),talk=null,chatter=0,idle=0,wait=14,run=null,cheers=null,lastLine='',mouthT=0;
 B.setAttribute('aria-label','Ask '+N+' for help');
 const draw=(c,m,b)=>{const g=c.getContext('2d'),k=m+'|'+b;if(c.k==k)return;c.k=k;g.clearRect(0,0,c.width,c.height);g.drawImage(hostHead(c.width,m,b),0,0)};
 // ----- words
 const next=()=>['quest','wild','rocket'].find(g=>Store.team()<CONFIG.unlock[g]),gname=g=>g=='rocket'?'something secret':GAMES[g].short;
 const goal=()=>{const g=next();return g?`${plural(CONFIG.unlock[g]-Store.team(),'more star')} and ${gname(g)} opens.`:'You opened everything. I have nothing left to hide. Except me.'};
 const quick=()=>Object.keys(GAMES).filter(g=>!GAMES[g].big&&CONFIG.ready[g]);
 const tip=()=>{const a=Store.player(Store.me).games,b=Store.player(Store.rivalOf(Store.me)).games,q=quick(),un=q.filter(g=>!a[g]?.plays),lose=q.filter(g=>(b[g]?.best||0)>(a[g]?.best||0)&&a[g]?.plays);
  if(lose.length){const g=pick(lose);return`${other()} is beating you at ${GAMES[g].name}. Pass that score for a bonus star!`}
  if(un.length)return`You haven't tried ${GAMES[pick(un)].name} yet.`;const d=Store.player(Store.me).stars-Store.player(Store.rivalOf(Store.me)).stars;
  return d>0?`You're ${plural(d,'star')} ahead of ${other()}. Keep going!`:d<0?`${other()} is ${plural(-d,'star')} ahead. You can catch up!`:`You and ${other()} are tied!`};
 const open=g=>Store.team()>=CONFIG.unlock[g],U=CONFIG.unlock;
 const here=()=>{const i=L.at();return i=='land'?`This is Brickland! It's one world for you and ${other()}, and everything you build stays there. Tap it to jump in. It's open from the very first day.`:i=='pad'?`This is Legend Island, where the big adventures live. ${goal()}`:i==Store.me?`This is your island. Tap a building to play. ${goal()} ${tip()}`:`This is ${PEOPLE[i].name}'s island. Tap a building to see the score you have to beat. ${tip()}`};
 const ASK=[['What should I do next?',()=>`${goal()} ${tip()}`],
  ['How do stars work?',()=>`Every game you play pays 1 to 5 stars. You get a bonus star for a new best, for beating ${other()}'s best, and for your first game of the day. Every star is a brick on your island!`],
  ['What is Legend Island?',()=>`It's the island with the castle, and you and ${other()} build it together. ${open('quest')?'The castle is open':`The castle opens at ${U.quest} stars`}, ${open('wild')?'the wildlings are out':`the wildlings at ${U.wild}`}, and ${open('rocket')?'Brickship is ready to fly!':`at ${U.rocket}... I promised not to say.`}`],
  ['Show me around',()=>{tour();return null}],['Watch the big battle',()=>{close();EGBattle.play('full');return null},'wide2']];
 const TOUR=()=>{const me=Store.me,o=Store.rivalOf(me);return[
  [me,`Hey ${PEOPLE[me].name}! I'm ${N}. I'm the host around here. Welcome to E Games!`],
  [me,'This island is yours. Every building is a game. Tap one to play it.'],
  [me,'Each game pays 1 to 5 stars. Every star turns into bricks, so the more you play, the bigger your island gets.'],
  ['pad',`This is Legend Island. You and ${other()} build it together, so stars from both of you count.`],
  ['pad',open('quest')?`The big adventures live here. ${goal()}`:`The castle opens at ${U.quest} stars. The wildlings wake up at ${U.wild}. And at ${U.rocket}... nope. My lips are sealed.`],
  [o,`That's ${other()}'s island. Swipe over any time to see how it's going, and try to beat those scores.`],
  ['land',`And this is Brickland. You and ${other()} share it. Build anything you want, and next time you look, something new might be standing there.`],
  [me,'The trophy shows who is winning. Stuck? Tap my face. And if you ever catch me hiding, I owe you a star!','#board']]};
 // ----- the talking card
 const ring=s=>{for(const q of document.querySelectorAll('.glow'))q.classList.remove('glow');if(s)$(s).classList.add('glow')};
 function speak(text,btns,mode){L.closeCard();home();talk=mode;T.hidden=false;B.classList.add('out');for(const q of['#nav','#goal'])$(q).hidden=true;T.querySelector('p').textContent=text;const R=T.querySelector('.ask');R.className='ask '+mode;R.replaceChildren(...btns.map(([t,f,c])=>{const b=el('button',c||'',t);b.onclick=f;return b}));chatter=Math.min(3.2,text.length*.032);yap()}
 const yap=()=>[0,90,200,290].forEach((d,i)=>setTimeout(()=>blip(150+Math.random()*90,130+Math.random()*60,.08,.05),d));
 function close(){if(!talk)return;talk=null;T.hidden=true;ring();B.classList.remove('out');if($('#pick').hidden&&$('#party').hidden)for(const q of['#nav','#goal'])$(q).hidden=false;idle=0}
 function menu(t){ring();speak(t||here(),[...ASK.map(([q,a,c])=>[q,()=>{const s=a();if(s)menu(s)},c]),...(Store.test?[['Back to test mode',testMenu,'dim wide']]:window.EG_GUEST?[]:[[`I'm ${N}, let me in`,code,'dim wide']])],'menu')}
 // ----- his own way in: a code opens test mode
 function testMenu(){ring();const o=Store.rivalOf(Store.me);speak("Test mode is on. Every game is open, and nothing you do here changes E's or Nate Daddy's stars, scores or saves.",[[`Play as ${PEOPLE[o].name}`,()=>{Store.setMe(o);L.turn(o);testMenu()}],['Start my test saves over',()=>{Store.testClear();close();L.toast('Test saves cleared. ','Fresh start!')}],['Ask for help',()=>menu()],['Leave test mode',()=>{close();L.test(false)},'go']],'menu')}
 const K=$('#code');let typed='',tries=0;
 const dots=()=>[...K.querySelectorAll('.dots i')].forEach((d,i)=>d.className=i<typed.length?'on':'');
 function code(){close();typed='';dots();K.hidden=false;K.classList.remove('no');K.querySelector('h2').textContent=`${N}'s code`}
 const right=async s=>{const c=crypto.subtle,e=new TextEncoder,k=await c.importKey('raw',e.encode(s),'PBKDF2',false,['deriveBits']),b=await c.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode(HOST.salt),iterations:600000},k,256);return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')==HOST.key};
 async function key1(c){if(typed.length>3)return;if(c=='⌫')typed=typed.slice(0,-1);else typed+=c;dots();blip(420+40*(+c||0),480+40*(+c||0),.06);if(typed.length<4)return;K.querySelector('h2').textContent='Checking...';let ok=false;try{ok=await right(typed)}catch{}if(K.hidden)return;
  if(ok){tries=0;K.hidden=true;[523,659,784,1047].forEach((f,i)=>setTimeout(()=>blip(f,f,.14,.07),i*90));L.test(true);testMenu();return}
  tries++;K.classList.add('no');blip(200,120,.25,.08);K.querySelector('h2').textContent=tries>2?'Nice try, detective':'Not that one';setTimeout(()=>{typed='';dots();K.classList.remove('no')},650)}
 K.querySelector('.keys').append(...['1','2','3','4','5','6','7','8','9','','0','⌫'].map(c=>{const b=el('button','',c);if(!c)b.style.visibility='hidden';if(c=='⌫')b.setAttribute('aria-label','Delete');b.onclick=()=>key1(c);return b}));K.querySelector('.x').onclick=()=>K.hidden=true;
 function tour(i=0){const S=TOUR(),[w,t,hi]=S[i],end=i==S.length-1,done=()=>{met[Store.me]=1;J.set('eg-host',met);close()};L.turn(w);ring(hi);speak(t,end?[["Let's play!",done,'go']]:[['Skip',()=>{done();L.turn(Store.me)},'dim'],['Next',()=>tour(i+1),'go']],'tour')}
 T.querySelector('.x').onclick=()=>{if(talk=='tour'){met[Store.me]=1;J.set('eg-host',met)}close()};B.onclick=()=>talk?close():run?.k=='hide'?tease():menu();
 const tease=()=>{L.toast(`${N} isn't here. Look around for a red beard!`);blip(700,500,.1)};
 // ----- the floating head in the sky
 const tex=[[0,0],[1,0],[0,1]].map(([m,b])=>{const t=new THREE.CanvasTexture(hostHead(256,m,b));t.encoding=THREE.sRGBEncoding;return t}),
  mat=new THREE.SpriteMaterial({map:tex[0],transparent:true,fog:false}),head=new THREE.Sprite(mat);head.visible=false;scene.add(head);const v=new THREE.Vector3;
 const spot=()=>{head.getWorldPosition(v);const w=v.clone().project(cam);return[(w.x+1)/2*innerWidth,(1-w.y)/2*innerHeight]};
 const size=()=>head.scale.x*innerHeight/(2*Math.tan(cam.fov*Math.PI/360)*cam.position.distanceTo(head.getWorldPosition(v)));
 function home(){run=null;head.visible=false;scene.add(head);Y.hidden=true;if(!talk)B.classList.remove('out')}
 const say=t=>{lastLine=t;Y.textContent=t;Y.hidden=false;run.say=3+t.length*.055;chatter=Math.min(2.6,t.length*.035);yap()};
 const JOKES=["I don't have legs. I save so much money on shoes.",'My beard is not on fire. People keep asking.',"I'd give you a high five, but, you know. No hands.",'I counted every brick down there. Then I sneezed and lost count.','I tried playing Thunder Paddle once. I had to use my nose.','Careful. I just vacuumed that cloud.','If you find a sock up here, it is definitely not mine.',"I'm not floating. You're just standing really still."];
 const line=()=>{for(let i=0;i<6;i++){const t=Math.random()<.5?pick(JOKES):Math.random()<.5?goal():tip();if(t!=lastLine)return t}return JOKES[0]};
 function visit(text){home();const s=Math.random()<.5?-1:1;run={k:'fly',t:0,s,text:text||line(),say:0};head.scale.setScalar(5);head.visible=true;B.classList.add('out');blip(300,700,.3,.04)}
 // peek out from behind something: try a few places and raise the head until about half of it shows
 const DENS={own:[[.5,-15],[-13,-12],[-5,-12.5],[13,-10],[12.5,-12],[-12.5,-2],[5,1.5],[-15.5,-5],[3,-14]],land:[],pad:[[7,6],[4.5,6],[9.5,6.4],[4,-14],[-12,-12],[12.5,-11],[-5,-14],[-13,-5],[-7,1]]};
 function den(){const I=isles[L.at()],C=I.g.worldToLocal(cam.position.clone()),boxes=[];for(const c in I.bw.ch)for(const m of I.bw.ch[c].mesh)if(m.geometry==GEO.box)for(let j=0;j<m.count;j++)boxes.push(m.items[j]);
  const clear=(x,y,z)=>{const d=[x-C.x,y-C.y,z-C.z],o=[C.x,C.y,C.z];for(const b of boxes){let a=0,e=.995,hit=1;for(let k=0;k<3;k++){const p=(b.p[k]-b.s[k]/2-o[k])/d[k],q=(b.p[k]+b.s[k]/2-o[k])/d[k];a=Math.max(a,Math.min(p,q));e=Math.min(e,Math.max(p,q));if(a>e){hit=0;break}}if(hit)return false}return true};
  const P=[[0,1.5],[0,.8],[-.9,.5],[.9,.5],[0,0],[-1.1,-.3],[1.1,-.3],[0,-.9],[-.7,-1.3],[.7,-1.3]],list=(DENS[I.id]||DENS.own).slice().sort(()=>Math.random()-.5);
  for(const[x,z]of list)for(let y=-3;y<15;y+=.5){const n=P.filter(([a,b])=>clear(x+a,y+b,z)).length;if(n<5)continue;if(n>8)break;
   v.set(x,y+.6,z);I.g.localToWorld(v);v.project(cam);const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight,e=document.elementFromPoint(sx,sy);if(sx<26||sx>innerWidth-26||e?.id!='sky')break;return{I,x,y,z}}
  return null}
 function hide(){home();const d=den();if(!d)return visit();run={k:'hide',t:0,...d};head.scale.setScalar(4);d.I.g.add(head);head.position.set(d.x,d.y-3,d.z);head.visible=true;B.classList.add('out');
  if(!found())L.toast(`${N} is hiding. `,'Find the red beard for a star!');blip(820,1100,.09);setTimeout(()=>blip(900,1250,.09),130)}
 function caught(){const r=found()?0:Store.award('host',key().slice(5),1,'Found '+N).earned;home();run={k:'pop',t:0};head.scale.setScalar(6);head.visible=true;B.classList.add('out');[660,880,1320].forEach((f,i)=>setTimeout(()=>blip(f,f,.14,.07),i*90));if(r)L.party(70);
  run.say=0;run.text=r?pick(['You got me! Was it the beard? Here is your star.','No way! Nobody checks there. Take a star.']):pick(['Found me again! One star a day, but I am very impressed.','You are way too good at this.'])}
 return{testMenu,get talking(){return!!talk||!K.hidden},close(){close();home();idle=0},cheer(r){cheers=r},
  tap(x,y){if(talk=='menu'){close();return true}if(talk)return true;if(!head.visible)return false;const[a,b]=spot();if(Math.hypot(x-a,y-b)>Math.max(40,size()*.55))return false;if(run.k=='hide')caught();else menu();return true},
  frame(dt,t){const clear=L.free()&&!talk;
   if(chatter>0){chatter-=dt;mouthT+=dt}const m=chatter>0&&mouthT%.22<.12?1:0,b=!m&&t%3.9<.13&&!still?1:0;mat.map=tex[m?1:b?2:0];draw(B.querySelector('canvas'),0,b);if(talk)draw(T.querySelector('canvas'),m,b);
   if(run&&!clear&&!talk)home();
   if(!talk&&clear){idle+=dt;
    if(!met[Store.me]&&!Store.test){if(idle>.8)tour();return}
    if(cheers&&idle>1.5&&!run){const c=cheers,g=GAMES[c.g].name;cheers=null;visit(c.beatRival?`You beat ${other()} at ${g}! I saw the whole thing!`:pick([`New best in ${g}! My beard stood straight up!`,`New best in ${g}! That was legendary.`]))}
    else if(!run&&(wait-=dt)<0){wait=35+Math.random()*45;Math.random()<(found()?.3:.6)?hide():visit()}}
   if(!run)return;run.t+=dt;const u=run.t,hov=still?0:Math.sin(t*2.1)*.35;
   if(run.k=='hide'){if(L.moved(run.I.id)||u>45){home();return}const up=still?1:Math.min(1,u*1.4)*(u%5>4.1?.45:1);head.position.y+=(run.y-3*(1-up)-head.position.y)*Math.min(1,dt*9);head.material.rotation=still?0:Math.sin(t*1.7)*.07;return}
   if(!run.say&&run.text&&(u>1.1||still||run.k=='pop')){const x=run.text;run.text='';say(x)}
   if(run.say>0&&!run.text){run.say-=dt;if(run.say<=0){run.out=u;Y.hidden=true}}
   const s=run.s||1,i=still?1:1-Math.pow(1-Math.min(1,run.k=='pop'?1:u/1.2),3),o=run.out?still?1:Math.pow(Math.min(1,(u-run.out)/.9),2):0;if(o>=1){home();return}
   const W=innerWidth>innerHeight,hx=W?s*16:s*3.5,hy=W?9:29;head.position.set(s*26*(1-i)+hx*i-s*34*o,hy+hov+(1-i)*4+o*6,31);head.material.rotation=still?0:s*(1-i)*.5-s*o*.5+Math.sin(t*1.5)*.06;
   if(!Y.hidden){const[x,y]=spot(),r=size()/2,w=Y.offsetWidth,h=Y.offsetHeight;Y.style.transform=`translate(${Math.max(12,Math.min(innerWidth-w-12,x-w/2)).toFixed(1)}px,${Math.min(innerHeight-h-20,y+r+6).toFixed(1)}px)`;Y.style.setProperty('--tip',Math.max(20,Math.min(w-20,x-Math.max(12,Math.min(innerWidth-w-12,x-w/2)))).toFixed(0)+'px')}},
  dev:{visit,hide,menu,tour,where:()=>run&&({k:run.k,at:spot(),r:size()})}}}
