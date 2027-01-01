// Stars, scores and saves. Uses the artifact's shared database when it is there, or this device when it isn't.
// Every change is a small operation that is kept until the cloud has it, so a dropped connection loses nothing.
const Store=(()=>{
const J={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
// Test mode: everything is played against a copy kept under egtest- on this device. Real stars, scores and saves are never written.
const T={on:false,p:null,keep(){J.set('egtest-players',T.p)},flag(v){T.on=window.EG_TEST=v;try{v?sessionStorage.setItem('egtest-on','1'):sessionStorage.removeItem('egtest-on')}catch{}}};
const blank=()=>({stars:0,games:{},stats:{},awards:{},day:'',log:[],ops:[]}),IDS=['e','nate'];
const S={mode:'loading',me:J.get('eg-me',null),base:J.get('eg-players',{}),ops:J.get('eg-ops',[]),db:null,on:()=>{},note:()=>{}};
const norm=p=>{p=JSON.parse(JSON.stringify(p||{}));return{...blank(),...p,stars:+p.stars||0}};
const today=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function apply(p,o){if(p.ops.includes(o.id))return p;p.ops=[...p.ops,o.id].slice(-40);
  if(o.k=='score'){const g=p.games[o.g]||{best:0,plays:0,stars:0,label:''};g.plays++;g.stars+=o.n;if(o.score>g.best){g.best=Math.max(o.score,g.best);g.label=o.label||''}p.games[o.g]=g;p.stars+=o.n;p.day=o.day;p.log=[{g:o.g,s:o.label||(o.score?String(o.score):''),n:o.n,t:o.t},...p.log].slice(0,12)}
  if(o.k=='award'){const a=o.g+'.'+o.a;if(!p.awards[a]){p.awards[a]=1;p.stars+=o.n;p.log=[{g:o.g,s:o.why,n:o.n,t:o.t},...p.log].slice(0,12)}}
  if(o.k=='stat'){const s=p.stats[o.g]=p.stats[o.g]||{},q=s[o.s];if(!q||(o.v.low?o.v.v<q.v:o.v.v>q.v))s[o.s]=o.v}
  return p}
const real=id=>S.ops.filter(o=>o.p==id).reduce(apply,norm(S.base[id]));
const view=id=>T.on?norm(T.p[id]):real(id);
const keepOps=()=>J.set('eg-ops',S.ops);
let busy=0,timer;
async function flush(){clearTimeout(timer);if(busy||!S.ops.length||S.mode=='loading')return;busy=1;const p=S.ops[0].p,mine=S.ops.filter(o=>o.p==p);
  try{if(S.mode=='local'){S.base[p]=mine.reduce(apply,norm(S.base[p]))}
    else{const ref=S.db.doc('players/'+p),snap=await ref.get();if(snap.metadata&&snap.metadata.fromCache)throw{code:'unavailable'};const v=mine.reduce(apply,norm(snap.exists?snap.data():null));await ref.set(v);S.base[p]=v}
    S.ops=S.ops.filter(o=>!mine.includes(o));keepOps();J.set('eg-players',S.base);busy=0;S.on();if(S.ops.length)flush();
  }catch(e){busy=0;if(e&&/permission|denied|invalid_argument/.test(e.code||''))S.note("This account can look but can't save yet. Scores are kept on this device.");timer=setTimeout(flush,5000)}}
const op=o=>{o={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),p:S.me,t:Date.now(),...o};if(T.on){T.p[o.p]=apply(norm(T.p[o.p]),o);T.keep();S.on();return o}S.ops.push(o);keepOps();S.on();flush();return o};
const blob=(kind,p,g)=>kind+'/'+p+'_'+g;
try{if(sessionStorage.getItem('egtest-on')){T.p=J.get('egtest-players',null);if(T.p)T.on=window.EG_TEST=true}}catch{}
Object.defineProperty(S,'test',{get:()=>T.on});
return Object.assign(S,{
 testOn(){T.p=J.get('egtest-players',null);if(!T.p)S.testClear();T.flag(true);S.on()},
 testOff(){T.flag(false);S.me=J.get('eg-me',null);S.on()},
 // start over: both islands full, so every game is open, with the real best scores to play against
 testClear(){try{for(const k of Object.keys(localStorage))if(k.startsWith('egtest-'))localStorage.removeItem(k)}catch{}T.p={};for(const id of IDS)T.p[id]={...real(id),stars:CONFIG.ownFull,ops:[]};T.keep();S.on()},
 async start(){let db=null;try{if(window.claude&&claude.use)db=await Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),12000))])}catch{}
  if(!db){S.mode='local';S.on();flush();return}
  S.db=db;S.mode='cloud';db.collection('players').onSnapshot(q=>{q.docs.forEach(d=>{const id=d.id||(d.ref&&d.ref.id);if(IDS.includes(id))S.base[id]=norm(d.data())});J.set('eg-players',S.base);S.on()},()=>S.note('Lost the connection. Still saving on this device.'));S.on();flush()},
 setMe(id){S.me=id;if(!T.on)J.set('eg-me',id);S.on()},
 player:view,team:()=>Math.max(window.EG_GUEST?CONFIG.unlock.rocket:0,view('e').stars+view('nate').stars),rivalOf:id=>id=='e'?'nate':'e',
 score(g,score,stars,label){const me=view(S.me),rv=view(S.rivalOf(S.me)),old=me.games[g],rb=rv.games[g]?.best||0,bonus=[],B=CONFIG.bonus;
  const newBest=score>(old?.best||0),beatRival=rb>0&&score>rb&&(old?.best||0)<=rb;
  if(old&&newBest)bonus.push({n:B.newBest,why:'New best'});if(beatRival)bonus.push({n:B.beatRival,why:'Beat '+PEOPLE[S.rivalOf(S.me)].name});if(me.day!=today())bonus.push({n:B.firstToday,why:'First game today'});
  op({k:'score',g,score,label,n:stars+bonus.reduce((a,b)=>a+b.n,0),day:today()});const now=view(S.me);return{earned:stars,bonus,newBest,beatRival,best:now.games[g].best,total:now.stars,team:S.team()}},
 award(g,a,n,why){const had=view(S.me).awards[g+'.'+a];if(!had)op({k:'award',g,a,n,why});return{earned:had?0:n,total:view(S.me).stars}},
 stat(g,s,v){op({k:'stat',g,s,v});return true},
 async put(kind,g,data){const k=blob(kind,S.me,g),s=JSON.stringify(data),v={json:s,at:Date.now()};if(s.length>(window.EG_MAX_SAVE||240000))return false;if(T.on){J.set('egtest-'+k,v);return true}J.set('eg-'+k,v);if(S.mode!='cloud')return true;try{await S.db.doc(k).set(v);J.set('eg-'+k,{...v,ok:1});return true}catch{return false}},
 async read(kind,p,g){const k=blob(kind,p,g);if(T.on){const t=J.get('egtest-'+k,null);if(t||kind=='saves'||p==S.me)try{return JSON.parse(t.json)}catch{return null}}const loc=J.get('eg-'+k,null);let v=loc;if(S.mode=='cloud')try{const q=await Promise.race([S.db.doc(k).get(),new Promise((_,r)=>setTimeout(r,4000))]);if(q.exists){const c=q.data();if(!loc||loc.ok||c.at>=loc.at)v=c}}catch{}
  try{return v?JSON.parse(v.json):null}catch{return null}},
 J})})();
