// Menus, saving, controls and the game loop.
const el=s=>document.querySelector(s);
const blank=()=>({stars:[0,0,0,0,0,0,0,0],run:0,rally:0,ko:0,skin:0});
let SAVE={who:'hero',level:0,p:{hero:blank(),nate:blank()},vs:{hero:0,nate:0},retro:0,tips:0},ME=null;
const keep=()=>EG.save(SAVE),sum=p=>p.stars.reduce((a,b)=>a+b,0),clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
// numbers compared on the E Games leaderboard (in the lobby only the signed-in player's own numbers are sent)
const STAT={bolts:{name:'Tour bolts'},rally:{name:'Longest rally'},ko:{name:'Fastest win',low:true},h2h:{name:'Head-to-head wins'}};
const report=(id,v)=>EG.stat(id,v,{...STAT[id],label:id=='ko'?clock(v):String(v)});
function load(me){ME=me;const s=me.save;if(s&&s.p)SAVE={...SAVE,...s,p:{hero:{...blank(),...s.p.hero},nate:{...blank(),...s.p.nate}},vs:{...SAVE.vs,...s.vs}};
  for(const k of['hero','nate']){const s=SAVE.p[k].stars;while(s.length<BEST.length)s.push(0)}
  if(!me.solo){const my=SAVE.p[me.id=='nate'?'nate':'hero'];my.run=Math.max(my.run,me.best||0);SAVE.who=me.id=='nate'?'nate':'hero';el('#heroes').hidden=true;el('#exit').hidden=false;const r=SAVE.p[SAVE.who=='hero'?'nate':'hero'],q=me.rival?.stats||{};r.run=me.rival?.best||0;r.rally=q.rally?.v||0;r.ko=q.ko?.v||0;r.sum=q.bolts?.v||0;r.h2h=q.h2h?.v;r.skin=me.rival?.share?.skin||0}}
// Stars that build the lobby. Change the amounts here. Every finished match pays 1 to 5.
const PAY={lose:1,closeLose:2,win:[3,4,5],finalBonus:1,vsWin:3,vsLose:2,run:[0,700,2000,4500,8000]};
function payout(g,p){let n;if(g.mode=='run')n=PAY.run.filter(x=>g.pts>=x).length;else{const o=p==g.me?g.op:g.me,w=g.winner==p;n=g.mode=='vs'?(w?PAY.vsWin:PAY.vsLose):w?PAY.win[g.level]+(g.arena==6?PAY.finalBonus:0):o.score-p.score<=2?PAY.closeLose:PAY.lose}return clamp(n,1,5)}
let touch=matchMedia('(pointer:coarse)').matches,paused=false,retro=0,cur='menu',vsArena=0;
const P=()=>SAVE.p[SAVE.who],open_=i=>i==0||P().stars[i]>0||P().stars[prevOf(i)]>0,won=i=>P().stars[i]>0;
const stars=n=>[0,1,2].map(i=>`<i class="st${i<n?' on':''}"></i>`).join('');
const pic=(id,px,dir='down')=>{const c=document.createElement('canvas');c.width=c.height=px*2;c.style.width=c.style.height=px+'px';c.getContext('2d').drawImage(face(id,px*2,dir),0,0);return c};
const fill=(s,...n)=>{const e=el(s);e.replaceChildren(...n)};
function show(id){cur=id;document.querySelectorAll('.screen').forEach(e=>e.hidden=e.id!=id);el('#pause').hidden=!!id;if(id){const f=el('#'+id+' .go');if(f&&!touch)f.focus({preventScroll:true})}}
function demo(){newGame('demo',pick([1,2,3,4,5,6,7]),'hero',1,0);G.me.skin=6;G.op.skin=7;musicOn=false;retro=0}
function menu(){demo();show('menu');document.querySelectorAll('#heroes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w==SAVE.who));
  const t=P().stars.reduce((a,b)=>a+b,0),n=ORDER.findIndex(a=>!won(a)),na=ORDER[n];el('#toursub').textContent=n<0?`${t} of 24 bolts`:n==0&&!t?'Beat all 8 bosses':`Next: ${na==6?NAME[SAVE.who=='hero'?'nate':'hero']:BEST[na].name}`;
  el('#runsub').textContent=P().run?`Your best: ${P().run.toLocaleString()}`:'3 hearts. How far can you go?';el('#vssub').textContent=SAVE.vs.hero||SAVE.vs.nate?`E ${SAVE.vs.hero}, Nate Daddy ${SAVE.vs.nate}`:'E vs Nate Daddy, one screen'}
function tour(){show('tour');const L=el('#levels');document.querySelectorAll('#levels button').forEach((b,i)=>b.setAttribute('aria-pressed',i==SAVE.level));
  fill('#stops',...ORDER.map(i=>{const b=BEST[i],e=document.createElement('button'),id=i==6?(SAVE.who=='hero'?'nate':'hero'):b.id,ok=open_(i);e.className='stop';e.disabled=!ok;e.style.setProperty('--c',b.sp[0]);e.style.setProperty('--d',b.sp[1]);e.append(pic(id,76));const d=document.createElement('div');d.innerHTML=`<b>${ok?nm(id):'???'}</b><span>${ok?b.place:'Beat '+BEST[prevOf(i)].name+' first'}</span><em>${stars(P().stars[i])}</em>`;e.append(d);e.onclick=()=>{SFX.tap();intro('tour',i)};return e}))}
let next=null;
function intro(mode,a){next={mode,a};show('versus');const b=BEST[a],foe=mode=='vs'?(SAVE.who=='hero'?'nate':'hero'):a==6?(SAVE.who=='hero'?'nate':'hero'):b.id,v=el('#versus');v.style.setProperty('--c',b.sp[0]);v.style.setProperty('--d',b.sp[1]);v.style.setProperty('--m',TEAM[SAVE.who]);
  fill('#foe',pic(foe,190));fill('#mine',pic(SAVE.who,190));fill('#ann',pic('chris',92));el('#annn').textContent=CastKit.CAST.chris.name+' on the mic';el('#foen').textContent=nm(foe);el('#minen').textContent=NAME[SAVE.who];el('#place').textContent=b.place;
  el('#quote').textContent=mode=='vs'?'One phone, two paddles. Sit across from each other!':'“'+(a==6?SAY[foe]:b.say)+'”';el('#trick').textContent=mode=='vs'?(a==0?'Brick walls guard both goals.':a==1?'Posts narrow both goals.':a==5?'Fireballs fly at both of you.':a==7?'Glitter clouds drift through the middle and hide the ball.':b.trick.replace(', and his super makes it vanish','').replace('First to 7, with','With')):b.trick;v.classList.remove('in');void v.offsetWidth;v.classList.add('in');SFX.fire()}
function begin(mode,a){newGame(mode,a,SAVE.who,mode=='tour'?SAVE.level:1,P().skin);if(mode=='vs')G.op.skin=SAVE.p[G.op.who].skin;retro=SAVE.retro;song=G.arena;musicOn=true;heat=0;step16=0;ended=0;ptr.clear();paused=false;show('');focus()}
// tips: 0 = show how to move, 1 = show the super, 2 = done
let moved=0;const tipOn=()=>G.mode=='demo'||G.mode=='vs'||cur||SAVE.tips>1?'':SAVE.tips==0?(G.phase!='end'?'move':''):G.me.charge>=100&&!G.me.armed&&(G.phase=='play'||G.phase=='serve')?'super':'';
function tips(){if(SAVE.tips==0){moved+=Math.abs(G.me.v)>60&&G.phase!='count'?1:0;if(moved>70){SAVE.tips=1;keep()}}else if(SAVE.tips==1&&G.me.armed){SAVE.tips=2;keep()}}
let ended=0,resId=0;
function results(){ended=1;musicOn=false;const g=G,p=P(),w=g.winner,h=el('#result'),me=w==g.me;let title,sub,rec=[],nextBtn=null,face_=SAVE.who;
  if(g.bestRally>p.rally&&g.mode!='vs'){p.rally=g.bestRally;report('rally',p.rally);rec.push('New longest rally!')}
  if(g.mode=='tour'){if(me){const first=!won(g.arena),old_=p.stars[g.arena];p.stars[g.arena]=Math.max(old_,g.level+1);if(p.stars[g.arena]>old_)report('bolts',sum(p));
      if(first)rec.push(`You won the ${PADS[g.arena+1].n} paddle!`);if(first&&g.arena==6)rec.push('Old-school green screen unlocked!');
      const s=Math.round(g.clock);if(!p.ko||s<p.ko){p.ko=s;report('ko',s)}
      title=g.arena==6?'World champion!':`You beat ${nm(g.foe)}!`;sub=g.level<2?`Win on ${LV[g.level+1].n} for another bolt.`:'All three bolts. Nothing left to prove here.';nextBtn=g.arena!=FINAL?'Next boss':null}
    else{title=`${nm(g.foe)} win${g.foe=="duo"?"":"s"}`;sub=g.lim-g.me.score==1?'One point away. Run it back!':'Tip: hit with the middle of your paddle to charge your super faster.';face_=g.foe}}
  if(g.mode=='vs'){SAVE.vs[w.who]++;if(ME.solo?w.who=='hero':w.who==SAVE.who)report('h2h',SAVE.vs[w.who]);face_=w.who;title=`${NAME[w.who]} wins!`;sub=`All time: E ${SAVE.vs.hero}, Nate Daddy ${SAVE.vs.nate}`}
  if(g.mode=='run'){if(g.pts>p.run){p.run=g.pts;rec.unshift('New best score!')}title=g.pts.toLocaleString()+' points';const o=SAVE.p[g.who=='hero'?'nate':'hero'].run,on=NAME[g.who=='hero'?'nate':'hero'];sub=o?(p.run>o?`You lead ${on} by ${(p.run-o).toLocaleString()}.`:`${on} still leads with ${o.toLocaleString()}.`):`Your best is ${p.run.toLocaleString()}. Now make ${on} try to beat it.`}
  const mine=g.mode=='vs'?(SAVE.who==g.me.who?g.me:g.op):g.me,pay=payout(g,mine),box=el('#rpay'),line=(n,why)=>{const d=document.createElement('div');d.innerHTML=`<b>+${+n||0}</b><i class="st star on"></i> `;d.append(why||'');return d};
  box.replaceChildren(line(pay,''));const id=++resId;
  // only Thunder Run counts as the game's score. Matches pay stars with a score of 0.
  EG.score(g.mode=='run'?g.pts:0,pay,g.mode=='run'?g.pts.toLocaleString()+' points':g.mode=='vs'?'Two player match':me?'Beat '+nm(g.foe):'Lost to '+nm(g.foe)).then(r=>{if(r&&id==resId)box.replaceChildren(line(r.earned,''),...(r.bonus||[]).map(b=>line(b.n,b.why)))});
  keep();(g.mode=='tour'&&!me||g.mode=='run'&&!rec.length?SFX.lose:SFX.win)();
  const party=g.mode=='vs'||me&&g.mode=='tour'||g.mode=='run'&&rec.length>0;fill('#rface',pic(face_,150));h.classList.toggle('party',party);fill('#conf',...(party&&!still?Array.from({length:34},(_,i)=>{const c=document.createElement('i');c.style.cssText=`left:${rnd(i)*100}%;background:${['#ffe45c','#ff6fae','#45c8ff','#6fe05f','#ff8a24'][i%5]};animation-delay:${-rnd(i,2)*4}s;animation-duration:${2.6+rnd(i,3)*2.4}s;width:${8+rnd(i,4)*8}px`;return c}):[]));el('#rtitle').textContent=title;el('#rsub').textContent=sub;el('#rstars').innerHTML=g.mode=='tour'&&me?stars(g.level+1):'';
  fill('#rrec',...rec.map(t=>{const d=document.createElement('p');d.textContent=t;return d}));
  const m=Math.floor(g.clock/60),s=Math.floor(g.clock%60);el('#rstats').innerHTML=(g.mode=='run'?[['Hits',g.hits],['Perfect hits',g.me.perfect],['Time',m+':'+String(s).padStart(2,'0')]]:[['Score',g.me.score+' to '+g.op.score],['Longest rally',g.bestRally],g.mode=='vs'?['Time',m+':'+String(s).padStart(2,'0')]:['Perfect hits',g.me.perfect]]).map(([a,b])=>`<div><b>${b}</b>${a}</div>`).join('');
  el('#rnext').hidden=!nextBtn;el('#rnext').className=nextBtn?'go':'';el('#ragain').className=nextBtn?'alt':'go';show('result')}
function board(){show('board');const a=SAVE.p.hero,b=SAVE.p.nate,T_=clock,tot=p=>p.sum??sum(p),h2=w=>SAVE.p[w].h2h??SAVE.vs[w];
  const rows=[['Tour bolts',tot(a),tot(b),0],['Thunder Run',a.run,b.run,0],['Longest rally',a.rally,b.rally,0],['Fastest win',a.ko,b.ko,1,T_],['Head-to-head wins',h2('hero'),h2('nate'),0]];let x=0,y=0;
  el('#rows').innerHTML=rows.map(([n,p,q,low,f])=>{const w=p==q?0:low?(!q||p&&p<q?1:2):p>q?1:2;if(w==1)x++;if(w==2)y++;const F=v=>v?(f?f(v):v.toLocaleString()):'0';return`<div class="row"><b class="${w==1?'w':''}">${low&&!p?'None yet':F(p)}</b><span>${n}</span><b class="${w==2?'w':''}">${low&&!q?'None yet':F(q)}</b></div>`}).join('');
  el('#crown').textContent=x==y?'All tied up. Somebody go break it!':`${x>y?'E':'Nate Daddy'} wears the crown, ${Math.max(x,y)} to ${Math.min(x,y)}.`;el('#bh').classList.toggle('crowned',x>y);el('#bn').classList.toggle('crowned',y>x)}
function locker(){show('locker');fill('#pads',...PADS.map((q,i)=>{const ok=i==0||won(i-1),b=document.createElement('button');b.className='pad';b.disabled=!ok;b.setAttribute('aria-pressed',P().skin==i);const c=document.createElement('canvas');c.width=220;c.height=100;c.style.width='110px';const g=c.getContext('2d');g.scale(2,2);g.translate(55,28);paddle(g,88,i,TEAM[SAVE.who],1);b.append(c);const s=document.createElement('span');s.textContent=ok?q.n:'Beat '+(i==7?NAME[SAVE.who=='hero'?'nate':'hero']:BEST[i-1].name);b.append(s);b.onclick=()=>{P().skin=i;keep();EG.share({skin:i});SFX.pick();locker()};return b}));
  const ok=won(6)||ME.solo&&(SAVE.p.hero.stars[6]||SAVE.p.nate.stars[6]),r=el('#retro');r.disabled=!ok;r.setAttribute('aria-pressed',!!SAVE.retro);r.textContent=ok?'Old-school green screen: '+(SAVE.retro?'on':'off'):'Old-school green screen: beat the final boss'}
function arenas(){show('arenas');fill('#alist',...ORDER.map(i=>{const b=BEST[i],e=document.createElement('button');e.className='stop';e.style.setProperty('--c',b.sp[0]);e.style.setProperty('--d',b.sp[1]);const c=document.createElement('canvas');c.width=c.height=152;c.style.width=c.style.height='76px';const g=c.getContext('2d');g.scale(.42,.42);g.translate(0,-MID+181);paintArena(g,i,-20,400,T-20,B+20);e.append(c);const d=document.createElement('div');d.innerHTML=`<b>${b.place}</b>`;e.append(d);e.onclick=()=>{SFX.tap();intro('vs',i)};return e}))}
// buttons
const on=(s,f)=>el(s).addEventListener('click',()=>{wake();SFX.tap();f()});
on('#btour',tour);on('#bvs',arenas);on('#brun',()=>begin('run',0));on('#bboard',board);on('#blocker',locker);on('#fight',()=>begin(next.mode,next.a));on('#vback',()=>next.mode=='vs'?arenas():tour());
on('#rnext',()=>intro('tour',nextOf(G.arena)));on('#ragain',()=>begin(G.mode,G.mode=='run'?0:G.arena));on('#rmenu',menu);
document.querySelectorAll('.back').forEach(b=>b.addEventListener('click',()=>{SFX.tap();menu()}));
document.querySelectorAll('#heroes button').forEach(b=>{b.prepend(pic(b.dataset.w,104));b.onclick=()=>{wake();SFX.pick();SAVE.who=b.dataset.w;keep();menu()}});
document.querySelectorAll('#levels button').forEach((b,i)=>b.onclick=()=>{SFX.tap();SAVE.level=i;keep();tour()});
on('#retro',()=>{SAVE.retro=SAVE.retro?0:1;keep();locker()});
const snd=()=>document.querySelectorAll('.snd').forEach(b=>b.textContent=muted?'Sound: off':'Sound: on');document.querySelectorAll('.snd').forEach(b=>b.onclick=()=>{wake();setMute(!muted);snd()});snd();
fill('#bh',pic('hero',90));fill('#bn',pic('nate',90));
const pause=()=>{if(cur||G.phase=='end')return;paused=true;musicOn=false;show('paused')},resume=()=>{paused=false;musicOn=true;ptr.clear();show('')};
on('#pause',pause);on('#resume',resume);on('#restart',()=>begin(G.mode,G.mode=='run'?0:G.arena));on('#quit',()=>{paused=false;menu()});
EG.onPause(()=>{pause();AC?.suspend()},()=>AC?.resume());on('#exit',()=>EG.exit());
// controls: drag anywhere on your half (the paddle follows your finger), a quick tap fires the super
const ptr=new Map(),side=e=>G.mode=='vs'&&(e.clientY*DPR-OY)/S<MID?G.op:G.me;
cv.addEventListener('pointerdown',e=>{wake();if(cur)return;touch=e.pointerType!='mouse';if(!touch){arm(G.me);return}try{cv.setPointerCapture(e.pointerId)}catch{}ptr.set(e.pointerId,{p:side(e),x:e.clientX,d:0,t:performance.now()})});
cv.addEventListener('pointermove',e=>{if(cur)return;if(e.pointerType=='mouse'){touch=false;const p=G.me,x=(e.clientX*DPR-OX)/S;mouse=x;return}const q=ptr.get(e.pointerId);if(!q)return;const dx=(e.clientX-q.x)*DPR/S;q.x=e.clientX;q.d+=Math.abs(dx);move(q.p,dx*1.3)});
const up=e=>{const q=ptr.get(e.pointerId);if(q&&e.type=='pointerup'&&q.d<9&&performance.now()-q.t<260)arm(q.p);ptr.delete(e.pointerId)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
let mouse=null;const keys=new Set();
addEventListener('keydown',e=>{if(e.key=='Escape'||e.key=='p'){cur=='paused'?resume():pause();return}if(cur)return;const k=e.key.length==1?e.key.toLowerCase():e.key;if(/^Arrow| $/.test(k))e.preventDefault();keys.add(k);if(!e.repeat){if(k==' '||k=='ArrowUp'||k=='w'&&G.mode!='vs'){arm(G.me)}else if(k=='w')arm(G.op)}touch=false});
addEventListener('keyup',e=>keys.delete(e.key.length==1?e.key.toLowerCase():e.key));addEventListener('blur',()=>keys.clear());
function drive(dt){const k=a=>a.some(x=>keys.has(x)),v=G.mode=='vs',sp=500*dt,l=k(v?['ArrowLeft']:['ArrowLeft','a']),r=k(v?['ArrowRight']:['ArrowRight','d']);if(l||r){mouse=null;move(G.me,(r-l)*sp)}else if(mouse!=null){const d=clamp(mouse,G.me.w/2,W-G.me.w/2)-G.me.x;move(G.me,clamp(d,-1500*dt,1500*dt))}if(v)move(G.op,(k(['d'])-k(['a']))*sp)}
let last=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.034,(t-last)/1000||.016);last=t;
  if(!paused){if(!cur&&G.mode!='demo')drive(dt);if(G.mode=='demo'||!cur)step(dt);else if(G.phase=='end')step(dt);
    for(const[k,d]of G.ev){if(k=='full')SFX.ready();else if(k=='arena'){song=G.arena;SFX.go()}else SFX[k]?.(d||0)}G.ev=[];heat=G.rally;
    if(!cur&&G.mode!='vs')tips();if(G.phase=='end'&&!ended&&G.pt>1.5)results()}
  if(cur!='versus')render()}
fit();demo();show('wait');EG.ready().then(m=>{load(m);menu()});document.fonts?.load('20px "Lilita One"').catch(()=>{});requestAnimationFrame(frame);
