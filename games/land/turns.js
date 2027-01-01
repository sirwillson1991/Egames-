'use strict';
// Two phones, one world. Each player shares only the bricks they placed themselves; both phones lay the two sets on top of each other.
// W.mine is what this player shares, W.riv is the newest copy of what the other one shares.
const LIDS=['start','meadow','snow','candy','moon'],W={mine:null,riv:null,ed:{e:{},nate:{}},solo:true,team:Infinity,save:{},at:0};
const fresh=()=>({v:2,at:0,L:{},N:{},C:{},H:{},F:{},P:[],B:[]}),obj=o=>o&&typeof o=='object'&&!Array.isArray(o)?o:{};
// bigMap() carries over worlds from the first, smaller map
const tidy=d=>{d=obj(bigMap(d));const f=fresh();for(const k of['L','N','C','H','F'])f[k]={...obj(d[k])};f.P=Array.isArray(d.P)?d.P.filter(p=>p&&typeof p.s=='string'&&/^data:image\/(jpeg|webp|png);base64,[\w+/=]+$/.test(p.s)).slice(-6):[];f.B=Array.isArray(d.B)?d.B.filter(b=>LAND.open[b]):[];f.at=+d.at||0;return f};
const open_=s=>{try{return typeof s=='string'?unpack(s):new Map}catch{return new Map}};
const maps=d=>{const o={};for(const l of LIDS){const m=open_(d.L[l]);for(const i of m.keys())if(i>=N*N*H)m.delete(i);o[l]=m}return o};
const backKey=()=>(W.test?'egtest-brickland-':'brickland-copy-')+W.id; // the arcade's test mode keeps its own copy
const newer=(a,b)=>{const m=new Map(a);for(const[i,x]of b){const q=m.get(i);if(!q||x[1]>q[1])m.set(i,x)}return m};
// what this player shared, joined with the safety copy on this device, so a lost connection never loses a brick
function joinMine(cloud,copy){const a=tidy(cloud),b=tidy(copy),A=maps(a),B=maps(b),top=b.at>a.at?b:a,o=tidy(top);for(const l of LIDS)A[l]=newer(A[l],B[l]);
 for(const l of LIDS){o.N[l]={};for(const s of[a,b])for(const i in obj(s.N[l])){const n=s.N[l][i];if(Array.isArray(n)&&(!o.N[l][i]||n[1]>o.N[l][i][1]))o.N[l][i]=n}const c=[a.C[l],b.C[l]].filter(Array.isArray).sort((x,y)=>y[0]-x[0])[0];if(c)o.C[l]=c}
 o.H={...a.H,...b.H};o.F={...a.F,...b.F};o.B=[...new Set([...a.B,...b.B])];return[o,A]}
// an island can be cleared for both; the newest clear (or un-clear) counts
const cutOf=l=>{const c=[W.mine.C[l],W.riv.C[l]].filter(Array.isArray).sort((a,b)=>b[0]-a[0])[0];return c?c[1]:0};
const merged=l=>{const M=merge(W.ed.e[l],W.ed.nate[l]),c=cutOf(l);if(c)for(const[i,x]of M)if(x[1]<c)M.delete(i);return M};
// a brick always gets a later time than the one it replaces, even when one phone's clock is behind
const stamp=i=>Math.max(now(),cutOf(S.land),(S.E.e.get(i)?.[1]||0)+1,(S.E.nate.get(i)?.[1]||0)+1);
let pushT,pushAt=0,full=0;
function push(){const t=performance.now();if(!pushT){pushAt=t}clearTimeout(pushT);pushT=setTimeout(pushNow,t-pushAt>9000?0:3500)}
function pushNow(){clearTimeout(pushT);pushT=0;if(!W.mine||!W.ok)return Promise.resolve();const me=W.ed[W.id],ri=W.ed[W.rid];let n=0;
 for(const l of LIDS){for(const[i,x]of me[l]){const q=ri[l].get(i);if(q&&(q[1]>x[1]||q[1]==x[1]&&W.id=='nate'))me[l].delete(i);else if(x[0])n++}if(me[l].size)W.mine.L[l]=pack(me[l]);else delete W.mine.L[l]}
 W.mine.at=Math.max(now(),W.mine.at);let s=JSON.stringify(W.mine);while(s.length>232000&&W.mine.P.length){W.mine.P.shift();s=JSON.stringify(W.mine)}
 try{localStorage.setItem(backKey(),s)}catch{}if(s.length>236000){if(!full++)card('Your brick box is completely full','You have placed so many bricks that the arcade cannot send any more. Everything up to now is safe. Smash some of your own bricks to make room.');return Promise.resolve()}full=0;
 if(n)EG.stat('bricks',n,{name:'Bricks in Brickland'});return Promise.race([EG.share(W.mine),new Promise(r=>setTimeout(r,2500))]).catch(()=>{})}
function keep(){W.save.land=S.land;W.save.look=U.uInk.value>.5?'ink':'sun';W.save.snd=SND.on;EG.save(W.save)}
// what the other one changed on an island since this player last looked
function news(l){const s=W.save.seen?.[l]||0,o=[];for(const[i,x]of merged(l))if(x[2]==W.rid&&x[1]>s)o.push({i,v:x[0],t:x[1]});return o.sort((a,b)=>a.t-b.t||a.i-b.i)}
function saw(l){let t=W.save.seen?.[l]||0;for(const x of W.ed[W.rid][l].values())if(x[1]>t)t=x[1];(W.save.seen=W.save.seen||{})[l]=t}
const notesOf=l=>{const o={};if(l=='start')o[S.g.i(59,4,39)]={t:'E was here. Do not touch my castle. (You can add to it.)',w:'e',at:0};for(const[w,d]of[[W.id,W.mine],[W.rid,W.riv]])for(const i in obj(d.N[l])){const n=d.N[l][i];if(Array.isArray(n)&&(!o[i]||n[1]>=o[i].at))o[i]={t:String(n[0]).slice(0,140),w,at:+n[1]||0}}return o};
// play a list of changes, brick by brick
function play(L,live){const n=L.length;if(!n)return;const gap=(live?Math.min(4,n*.14):clamp(1.4+n*.03,2,8.5))/n;let b=0,r=0;const c=[0,0,0];
 L.forEach((q,k)=>{const[x,y,z]=xyz(q.i);c[0]+=x/n;c[1]+=y/n;c[2]+=z/n;const was=S.g.a[q.i];if(was==q.v)return;if(!q.v){r++;FX.cut.push({i:q.i,t:-k*gap});return}b++;setc(q.i,q.v);const K_=q.v&31;if(K_==17||K_==18)return;hide.add(q.i);mark(x,y,z);FX.fly.push({i:q.i,x,y,z,v:q.v,t:-k*gap,d:.45,h:9,r:hash(q.i)*6})});
 S.mateAt=[c[0],c[2]];if(!live){let R=6;for(const q of L){const[x,y,z]=xyz(q.i);R=Math.max(R,Math.hypot(x-c[0],y-c[1],z-c[2])*.9)}C.Tx=c[0]+.5;C.Ty=c[1]+1;C.Tz=c[2]+.5;C.D=clamp(R*(VW<VH?3.1:2.3)+10,20,100);C.pitch=.42}return[b,r]}
async function replay(L){if(S.mode!='fly')setMode('fly');S.busy=1;S.hov=1;ui();say(NAME[W.rid]+' was here. Watch what changed.',1);const q=play(L);$('#skip').hidden=false;await new Promise(r=>S.fin=r);$('#skip').hidden=true;S.hov=0;S.busy=0;spotMate();say('');saw(S.land);keep();
 const nn=Object.values(S.notes).filter(n=>n.w==W.rid&&n.at>(W.save.noted||0)).length;W.save.noted=Math.max(W.save.noted||0,...Object.values(S.notes).map(n=>n.at));
 const t=[q[0]&&many(q[0],'new brick'),q[1]&&many(q[1],'brick')+' smashed',nn&&many(nn,'new note')].filter(Boolean).join(', ');if(q[0]+q[1]>2){sfx.win();cheer(4)}card(NAME[W.rid]+"'s turn",(t||'A few small changes')+'. Now it is your turn.',{ok:"Let's build"});ui()}
const many=(n,s)=>n.toLocaleString('en-US')+' '+s+(n==1?'':'s');
// ---------- while both have it open, bricks arrive on their own
let peekT,quiet=0;function peekSoon(){clearTimeout(peekT);if(!W.solo&&EG.peek&&S.open)peekT=setTimeout(look,(quiet>8?LAND.peekIdle:LAND.peek)*1000)}
async function look(){if(document.hidden||S.pause)return peekSoon();let d=null;try{d=await EG.peek()}catch{}if(d&&d.at>W.riv.at&&!S.busy){quiet=0;absorb(d)}else quiet++;peekSoon()}
function absorb(d){const cut0=cutOf(S.land);W.riv=tidy(d);const old=W.ed[W.rid],nw=maps(W.riv);W.ed[W.rid]=nw;S.E[W.rid]=nw[S.land];
 if(cutOf(S.land)!=cut0){say(NAME[W.rid]+' changed this whole island.');return loadLand(S.land,1)}
 const M=merged(S.land),L=[];for(const[i,[v,t]]of nw[S.land]){const o=old[S.land].get(i);if((!o||o[1]!=t)&&M.get(i)?.[2]==W.rid)L.push({i,v,t})}S.notes=notesOf(S.land);
 if(L.length){L.sort((a,b)=>a.t-b.t||a.i-b.i);play(L,1);S.hov=1;S.hovT=Math.min(4,L.length*.14)+3;say(NAME[W.rid]+' is building right now!')}
 saw(S.land);keep();tellHunts();S.chk=1;ui()}
// ---------- what is open
const bought=()=>new Set([...W.mine.B,...W.riv.B]),purse=()=>W.team-[...bought()].reduce((a,b)=>a+(LAND.price[b]||0),0);
const isOpenG=g=>!g||(LAND.stars=='spend'?W.solo||bought().has(g):W.team>=LAND.open[g]);
function lockedTap(s){const g=s[3];if(LAND.stars=='spend'){const p=LAND.price[g];if(purse()<p)return card(LAND.names[g],`This costs ${p} stars. You have ${purse()} together. Play the other games to earn more.`);return card(LAND.names[g],`Open this for ${p} stars? You have ${purse()} together.`,{ok:'Open it',no:'Not now',close:()=>{W.mine.B.push(g);push();sfx.win();tray()}})}
 const n=LAND.open[g]-W.team;sfx.pick();card(LAND.names[g],`Opens at ${LAND.open[g]} stars. You and ${NAME[W.rid]} have ${W.team} together, so ${n==1?'one more star':n+' more stars'} to go. Every game in the arcade counts.`)}
function newlyOpen(){if(W.solo||LAND.stars!='unlock')return[];const a=W.save.team,b=W.team;W.save.team=b;if(a==null)return[];return Object.keys(LAND.open).filter(g=>LAND.open[g]>a&&LAND.open[g]<=b)}
// ---------- starting up
async function startUp(){const me=await EG.ready();W.id=me.id=='nate'?'nate':'e';W.rid=W.id=='e'?'nate':'e';W.solo=!!me.solo;W.test=!!me.test;W.team=me.solo||me.team==null?Infinity:+me.team||0;W.save=obj(me.save);let copy=null;try{copy=JSON.parse(localStorage.getItem(backKey()))}catch{}
 // the arcade remembers that this player has bricks. If they did not arrive, do not start from nothing and save over them.
 if(!W.test&&!me.share&&!copy&&me.stats?.bricks)return'lost';
 const[m,A]=joinMine(me.share,copy);W.mine=m;W.riv=tidy(me.rival?.share);W.ed[W.id]=A;W.ed[W.rid]=maps(W.riv);W.ok=1;S.who=W.id;return'ok'}
