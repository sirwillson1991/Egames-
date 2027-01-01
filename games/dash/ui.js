// Menus, touch, saving, and the arcade hookup.
let ME=null,SV={gems:0,dragon:null,who:'e',solo:{}},last=0,acc=0,paused=false;
const E_=id=>document.getElementById(id),unlocked=D=>SV.gems>=D.need;
const RID={e:'hero',nate:'nate'},NAME={e:'E',nate:'Nate Daddy'};
function setup(){const id=ME.solo?SV.who:ME.id,ot=id=='e'?'nate':'e';G.rider=RID[id];const pick=SV.dragon&&BREEDS.find(d=>d.id==SV.dragon);G.dragon=pick&&unlocked(pick)?pick.id:id=='e'?'cinder':'bristle';
  // inside the arcade the other player comes from the shared scores; in a preview both live on this device
  // every mode keeps its own best, farthest flight and rival. A rival who last played before modes existed counts as Easy.
  setMode(SV.mode);const sh=ME.rival.share||{},rr=(ME.solo?SV.solo[ot]:sh.m||{easy:{b:ME.rival.best,t:sh.t,d:sh.d}})||{},s=rr[G.diff]||{};
  G.rival={name:ME.solo?NAME[ot]:ME.rival.name,rider:RID[ot],best:+s.b||0,t:+s.t||0,d:s.d||(ot=='e'?'cinder':'bristle')};
  G.best=(mine()[G.diff]||{}).b||0;drawModes();
  const sw=E_('sw');sw.hidden=!ME.solo;sw.textContent='Rider: '+NAME[id];drawPick()}
const who=()=>ME.solo?SV.who:ME.id,mine=()=>ME.solo?SV.solo[who()]||(SV.solo[who()]={}):SV.rec||(SV.rec={});
function migrate(){for(const k in SV.solo){const o=SV.solo[k];if(o&&'best'in o)SV.solo[k]={easy:{b:o.best,t:o.t||0,d:o.d}}}
  if(!ME.solo&&!SV.rec){const s=ME.share||{};SV.rec=s.m||(ME.best?{easy:{b:ME.best,t:+s.t||0,d:s.d}}:{})}}
function drawModes(){const M=E_('modes'),C={easy:'#7fe08a',medium:'#ffcf3f',hard:'#ff7a6a'};M.textContent='';for(const k in MODES){const r=mine()[k]||{},e=document.createElement('button'),b=document.createElement('b'),s=document.createElement('small');e.style.setProperty('--c',C[k]);e.setAttribute('role','radio');e.setAttribute('aria-checked',k==G.diff);b.textContent=MODES[k].n;s.textContent=r.b?'Best '+r.b.toLocaleString():['Points x1','Points x2','Points x3'][MODES[k].mult-1];if(r.c){s.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 17 13" role="img" aria-label="All worlds cleared"><path d="M1 13L0 2l5 4 3.500-6L12 6l5-4-1 11z"/></svg>')}e.append(b,s);
    e.onclick=()=>{SND.wake();SND.play('tap');SV.mode=k;EG.save(SV);setup();E_('dn').textContent=MODES[k].n;E_('dd').textContent=MODES[k].s};M.append(e)}}
function thumb(D){const c=canvas(144,144),q=c.getContext('2d');q.scale(1.44,1.44);q.translate(-16,74);q.scale(.98,.98);drawDragon(q,D,{wing:.1,t:1});return c}
function drawPick(){const p=E_('pick');if(!p.children.length)BREEDS.forEach(D=>{const e=document.createElement('button');e.setAttribute('role','radio');const c=thumb(D);c.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain';e.append(c,document.createElement('small'));e.onclick=()=>{SND.wake();SND.play('tap');if(!unlocked(D)){E_('dn').textContent='???';E_('dd').textContent=`Collect ${D.need-SV.gems} more fire gems to hatch this dragon.`;return}SV.dragon=G.dragon=D.id;EG.save(SV);drawPick()};p.append(e)});
  BREEDS.forEach((D,i)=>{const e=p.children[i],u=unlocked(D);e.setAttribute('aria-checked',D.id==G.dragon);e.setAttribute('aria-label',u?D.n:`Locked, ${D.need} gems`);e.firstChild.classList.toggle('lock',!u);e.lastChild.textContent=u?'':SV.gems+'/'+D.need});const D=breed(G.dragon);E_('dn').textContent=D.n;E_('dd').textContent=D.d}
const show=m=>{E_('menu').hidden=m!='menu';E_('res').hidden=m!='res';E_('pau').hidden=m!='play';E_('back').hidden=m=='play';E_('modes').hidden=m!='menu'};
function menu(){G.mode='menu';G.obs=[];G.boss=null;G.fx=[];G.pop=[];G.dash=0;G.dead=0;G.inv=0;G.off=0;G.held=0;G.glide=false;G.shake=G.flash=0;G.y=285;setup();show('menu');SND.mode('menu')}
function fly(){SND.wake();SND.play('tap');newRun();SND.realm(0);SND.mode('play');show('play');setPause(false)}
const TITLES=['Nice try!','Good flying!','Great flight!','Sky hero!','LEGENDARY!'];
async function finish(){const s=G.score,mode=G.diff,mn=MODES[mode].n,n=starsFor(s),before=BREEDS.filter(unlocked).length,prev=G.best||0;
  G.mode='res';G.fx=[];G.dash=0;const mine_=RES={stars:n,score:s,t:0,title:TITLES[n-1],sub:'',heard:0};SND.mode('calm');SND.realm(0);
  SV.gems+=G.gems;const all=mine(),me=all[mode]||(all[mode]={b:0,t:0,d:G.dragon});if(s>me.b)me.b=s;if(G.towers>me.t){me.t=G.towers;me.d=G.dragon}if(G.cleared)me.c=1;if(!ME.solo){const e=all.easy||{};EG.share({t:e.t||0,d:e.d||G.dragon,m:all})}EG.save(SV);
  const best=Math.max(prev,s),hot=s>prev;RES.hot=hot&&s>0;RES.sub=hot?`New ${mn} best!`:`${mn} best `+best.toLocaleString();
  const up=BREEDS.filter(unlocked).slice(before),bon=E_('bon');bon.textContent='';const li=x=>{const e=document.createElement('li');e.textContent=x;bon.append(e)};
  E_('earn').textContent=`+${n} star${n>1?'s':''}`;const nx=BREEDS.find(d=>!unlocked(d));if(up.length)li(`${CastKit.CAST.chris.name}: ${up.map(d=>d.n).join(', ')} hatched!`);RES.hatch=up.length>0;RES.fan=hot&&s>0?G.rival.rider:null;
  li(`${G.towers} towers`);li(nx?`Gems ${SV.gems}/${nx.need} for next dragon`:`${SV.gems} gems`);if(G.rival.best)li(s>G.rival.best?`Beating ${G.rival.name} on ${mn}`:`${G.rival.name} on ${mn}: ${G.rival.best.toLocaleString()}`);if(G.cleared)li('All worlds cleared on '+mn+'!');
  if(s>0)EG.stat('best-'+mode,s,{name:'Best on '+mn,label:s.toLocaleString()});G.best=best;show('res');
  EG.stat('towers',G.towers,{name:'Most towers in one flight'});if(G.bosses)EG.stat('vex',G.bosses,{name:'Vexwings beaten in one flight'});
  const r=await EG.score(s,n,s.toLocaleString()+' points, '+mn);if(RES!==mine_||G.mode!='res')return;
  if(r){const tot=(r.earned||n)+(r.bonus||[]).reduce((a,x)=>a+x.n,0);E_('earn').textContent=`+${tot} star${tot>1?'s':''}`;for(const x of(r.bonus||[]).slice().reverse()){const e=document.createElement('li');e.textContent=`+${x.n} ${x.why}`;bon.prepend(e)}}}
function setPause(v){paused=v&&G.mode=='play'&&!G.dead;E_('paused').hidden=!paused;SND.duck(paused)}
function loop(ts){requestAnimationFrame(loop);const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(!cur||document.hidden)return;if(!paused){acc+=dt;let n=0;while(acc>1/120&&n++<7){update(1/120);acc-=1/120}if(n>6)acc=0}
  for(const[n,x]of G.ev){if(n=='realm')SND.realm(x);else SND.play(n,x)}G.ev.length=0;
  if(G.mode=='play')SND.mode('play',G.boss?1:0);if(G.mode=='over')finish();
  if(G.mode=='res'){RES.t+=dt;const k=Math.floor((RES.t-.45)/.24)+1;if(k>RES.heard&&RES.heard<RES.stars){const i=RES.heard++;SND.play('star',i);burst(G.sx+VW/2+(i-2)*Math.min(34,VW/12)*2.12,176+(i-2)**2*7,16,['#ffe56a','#fff','#ffb02e'],240,7,.7)}}
  drawTop();drawBot()}
// touch: any tap flaps, the big button dashes
function down(e){if(e.target.closest('button'))return;e.preventDefault();SND.wake();if(G.mode!='play'||paused)return;const r=BOTC.getBoundingClientRect(),D=dashBtn(),x=e.clientX-r.left,y=e.clientY-r.top;if(y>0&&x>0&&(x-D.x)**2+(y-D.y)**2<(D.r+12)**2&&tryDash())return;if(y>0&&x>0&&(x-D.x)**2+(y-D.y)**2<(D.r+4)**2&&G.dash>0)return;G.pid=e.pointerId;flap()}
addEventListener('pointerdown',down,{passive:false});const up=e=>{if(e.pointerId==G.pid)G.held=0};addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key;if(G.mode=='play'){if(k==' '||k=='ArrowUp'){e.preventDefault();SND.wake();paused?setPause(false):flap()}else if(k=='d'||k=='Shift'||k=='ArrowRight')tryDash();else if(k=='p'||k=='Escape')setPause(!paused)}else if((k==' '||k=='Enter')&&e.target==document.body){e.preventDefault();fly()}});
addEventListener('keyup',e=>{if(e.key==' '||e.key=='ArrowUp')G.held=0});
E_('fly').onclick=E_('again').onclick=()=>fly();E_('home').onclick=()=>{SND.play('tap');menu()};E_('pau').onclick=()=>setPause(true);E_('go').onclick=()=>setPause(false);E_('quit').onclick=()=>{setPause(false);G.mode='over'};
E_('back').onclick=()=>{if(G.mode=='play'&&!paused&&!G.dead)return setPause(true);if(ME.solo&&G.mode!='menu')return menu();SND.sleep();EG.exit()};
E_('snd').onclick=()=>{SND.wake();SND.mute(SND.on);E_('snd').classList.toggle('off',!SND.on);SV.mute=!SND.on;EG.save(SV)};
E_('sw').onclick=()=>{SND.wake();SND.play('tap');SV.who=SV.who=='e'?'nate':'e';SV.dragon=null;EG.save(SV);setup()};
EG.onPause(()=>{setPause(true);SND.sleep()},()=>{if(SND.on&&last)SND.wake()});
addEventListener('resize',resize);new ResizeObserver(resize).observe(E_('up'));
(async()=>{const fonts=Promise.all([document.fonts.load('400 40px "Lilita One"'),document.fonts.load('900 14px Nunito')]).catch(()=>{});await Promise.race([fonts,new Promise(r=>setTimeout(r,2500))]);ME=await EG.ready();if(ME.save&&typeof ME.save=='object')SV={...SV,...ME.save,solo:ME.save.solo||{}};migrate();{const K=E_('keep').getContext('2d');K.scale(1.9,1.9);K.translate(-18,-2);CastKit.draw(K,'chris','down',0,'');E_('keep').title=CastKit.CAST.chris.name+', dragon keeper'}if(SV.mute){SND.mute(true);E_('snd').classList.add('off')}resize();menu();requestAnimationFrame(loop)})();
