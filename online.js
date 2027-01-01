// Online scores and saves for the website. Loaded before store.js.
// It gives store.js the same small database it has always used (doc.get, doc.set, collection.onSnapshot), kept in Supabase.
// E and Nate Daddy sign in with their own password, on any phone. The server checks it and hands back that player's long code.
// With the code a phone can read both players and change only its own player. Without it nothing online can be read or changed.
// Chuck signs in with a code of his own (checked like the lobby's test mode): every game is open, and what he does stays on that device.
(()=>{
const NET=window.EG_ONLINE||{},on=!!(NET.url&&NET.key),KEY='eg-pass',WHO='eg-passwho',EVERY=20000;
window.EG_MAX_SAVE=1900000;
const ls={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}};
const err=code=>Object.assign(Error(code),{code});
const rpc=async(fn,body,code)=>{let r;const s=JSON.stringify(code===undefined?body:{p_code:code,...body}),stop=new AbortController,t=setTimeout(()=>stop.abort(),20000);
  try{r=await fetch(NET.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:NET.key,'content-type':'application/json'},body:s,keepalive:s.length<50000,signal:stop.signal})}catch{throw err('unavailable')}finally{clearTimeout(t)}
  if(r.ok)return r.json();const e=await r.json().catch(()=>({}));throw err(e.code=='42501'?'permission_denied':'unavailable')};
const check=code=>rpc('eg_get',{p_path:'players/e'},code).then(()=>'ok',e=>e.code=='permission_denied'?'wrong':'offline');
const code=on?ls.get(KEY):null,who=code&&ls.get(WHO);chuck=on&&!code&&ls.get('eg-chuck')=='1';let sendLeft=async()=>{};if(on&&!code)window.EG_GUEST=true;
if(on&&!code&&!chuck)localStorage.removeItem('eg-me'); // nobody is signed in: start on the first screen
// what this device keeps for whoever is playing. Chuck's things are put aside while a player is signed in, and come back afterwards
const mine=k=>/^(eg-|brickland-copy-)/.test(k)&&![KEY,WHO,'eg-guest'].includes(k);
const clear=()=>{const o={};for(const k of Object.keys(localStorage))if(mine(k)){o[k]=localStorage[k];localStorage.removeItem(k)}return o};
const put=(k,v)=>ls.set(k,JSON.stringify(v)),ALL={quest:1,wild:1,rocket:1};
async function signIn(r){const old=clear();if(chuck)ls.set('eg-guest',JSON.stringify(old));ls.set(KEY,r.code);ls.set(WHO,r.who);put('eg-me',r.who);
  // pick up where they left off: no welcome tour or opening party a second time
  try{const s={e:0,nate:0};for(const d of await rpc('eg_list',{p_folder:'players'},r.code))s[d.path.split('/')[1]]=+d.data.stars||0;const t=s.e+s.nate,U=CONFIG.unlock;put('eg-seen',s);put('eg-party',Object.fromEntries(Object.keys(ALL).filter(g=>t>=U[g]).map(g=>[g,1])));if(s[r.who])put('eg-host',{[r.who]:1})}catch{}}
function toChuck(){if(!chuck){clear();localStorage.removeItem(KEY);localStorage.removeItem(WHO);try{for(const[k,v]of Object.entries(JSON.parse(ls.get('eg-guest')||'{}')))ls.set(k,v)}catch{}localStorage.removeItem('eg-guest')}ls.set('eg-chuck','1');put('eg-me','e');put('eg-party',ALL);put('eg-host',{e:1,nate:1})}
const isChuck=async s=>{const c=crypto.subtle,e=new TextEncoder,k=await c.importKey('raw',e.encode(s),'PBKDF2',false,['deriveBits']),b=await c.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode(HOST.salt),iterations:600000},k,256);return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')==HOST.key};
// everything earned has to be online before someone else takes over this phone
const waiting=()=>Store.ops.length||Object.keys(localStorage).some(k=>{if(!/^eg-(saves|shares)\//.test(k))return false;try{return !JSON.parse(localStorage[k]).ok}catch{return false}});
async function allSent(){if(!code)return true;for(let i=0;i<30&&waiting();i++){if(i%8==0)await sendLeft();await new Promise(f=>setTimeout(f,200))}return!waiting()}
function db(code){const ver={},watch=[],held={};
  const snap=d=>({exists:!!d,data:()=>d&&d.data,id:d?d.path.split('/')[1]:'',metadata:{fromCache:false}});
  const doc=path=>({
    // what this phone already holds is not sent again, so looking often costs next to nothing
    async get(){const h=held[path];let d=(await rpc('eg_get',{p_path:path,p_have:h?h.ver:0},code))[0];if(d&&!d.data)d=h;if(path.startsWith('shares/'))held[path]=d;ver[path]=d?d.ver:0;return snap(d)},
    // player totals only replace the version they were worked out from, so two phones can never wipe out each other's stars
    async set(data){if(window.EG_TEST)throw err('unavailable');const safe=path.startsWith('players/'),v=await rpc('eg_set',{p_path:path,p_data:data,p_ver:safe?ver[path]??0:null},code);if(v<0)throw err('unavailable');ver[path]=v}});
  const collection=name=>({onSnapshot(ok){let sig='',busy=0;const look=async()=>{if(busy||document.hidden)return;busy=1;try{const A=(await rpc('eg_list',{p_folder:name},code)).filter(d=>d.ver>=(ver[d.path]||0)),s=A.map(d=>d.path+d.ver).sort().join();if(A.length&&s!=sig){sig=s;ok({docs:A.map(snap)})}}catch{}busy=0};
    look();setInterval(look,EVERY);watch.push(look)}});
  // saves made while offline are sent once the connection is back, unless another phone has saved since
  const catchUp=async()=>{for(const k of Object.keys(localStorage)){if(!/^eg-(saves|shares)\//.test(k)||!k.includes('/'+who+'_'))continue;try{const v=JSON.parse(localStorage[k]);if(v.ok)continue;const path=k.slice(3),d=(await rpc('eg_get',{p_path:path},code))[0];if(d&&d.data.at>=v.at)continue;await rpc('eg_set',{p_path:path,p_data:{json:v.json,at:v.at},p_ver:d?d.ver:0},code);const now=JSON.parse(ls.get(k));if(now&&now.at==v.at)ls.set(k,JSON.stringify({...v,ok:1}))}catch{}}};sendLeft=catchUp;
  const back=()=>{if(!document.hidden){watch.forEach(f=>f());catchUp()}};addEventListener('online',back);document.addEventListener('visibilitychange',back);catchUp();
  return{doc,collection}}
// ---------- signing in
const mk=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;p&&p.append(e);return e},pick=a=>a[Math.random()*a.length|0],$=q=>document.querySelector(q);
const NOPE=['Nope. Try again!','Good guess. Bad guess.',"Hmm. That's the password to somebody's sock drawer.",'Not it. Think harder!'],
 TIRED='Too many guesses! The gate is taking a break. Try again in an hour.',LOST="Can't reach the islands right now. Check the internet and try again.",WAIT=n=>`${n}'s last stars are still being saved. Check the internet and try again in a moment.`;
function login(id){if($('#gate'))return;let n='',busy=0;const P=PEOPLE[id]||{color:'#7a4fd0'},name=id=='e'?'E':id=='nate'?'Nate Daddy':HOST.name,G=mk('section','','',document.body);G.id='gate';G.setAttribute('role','dialog');G.setAttribute('aria-label','Sign in as '+name);
  const C=mk('div','passcard','',G);C.style.setProperty('--c',P.color);mk('i','hole','',C);mk('h1','',name,C);mk('h2','','Player pass',C);const f=mk('canvas','','',C);f.width=f.height=300;f.getContext('2d').drawImage(P.who?ppl(P.who,300):hostHead(300),0,0);
  const say=mk('p','',`Hey ${name}! What's your password?`,C);say.setAttribute('aria-live','polite');const dots=mk('div','dots','',C),pad=mk('div','pad','',C),stamp=mk('b','stamp','Welcome!',C),x=mk('button','x','✕',C);stamp.hidden=true;x.setAttribute('aria-label','Close');x.onclick=()=>G.remove();for(let i=0;i<4;i++)mk('i','','',dots);
  const show=()=>[...dots.children].forEach((d,i)=>d.classList.toggle('on',i<n.length));
  const go=async()=>{busy=1;say.textContent='Checking...';let r;try{r=id=='chuck'?await isChuck(n)?{code:1,who:id}:{}:await rpc('eg_pass',{p_password:n},undefined)}catch{r={lost:1}}
    if(r.code&&r.who!=id)r={};if(r.code&&!await allSent())r={held:1};
    if(r.code){if(id=='chuck')toChuck();else await signIn(r);stamp.hidden=false;say.textContent='Loading your stars...';setTimeout(()=>location.reload(),900);return}
    n='';show();busy=0;say.textContent=r.wait?TIRED:r.lost?LOST:r.held?WAIT(who=='e'?'E':'Nate Daddy'):pick(NOPE);dots.classList.remove('no');void dots.offsetWidth;dots.classList.add('no')};
  const key=k=>{if(busy)return;n=k=='back'?n.slice(0,-1):(n+k).slice(0,4);show();if(n.length==4)go()};
  for(const k of['1','2','3','4','5','6','7','8','9','','0','back']){const b=mk('button','',k=='back'?'⌫':k,pad);if(!k){b.style.visibility='hidden';b.disabled=true}if(k=='back')b.setAttribute('aria-label','Delete');b.onclick=()=>key(k)}
  addEventListener('keydown',e=>{if(!G.isConnected)return;if(e.key=='Escape')G.remove();if(/^\d$/.test(e.key))key(e.key);if(e.key=='Backspace')key('back')})}
// ---------- start
if(code){start=Promise.resolve(db(code)); // at once: store.js must never fall back to this-device-only saving on a phone that is signed in
  if(!sessionStorage.getItem('egtest-on'))put('eg-me',who);
  check(code).then(r=>{if(r=='wrong'&&ls.get(KEY)==code){localStorage.removeItem(KEY);localStorage.removeItem('eg-me');location.reload()}})}
if(on)document.addEventListener('DOMContentLoaded',()=>{
  // the first screen: a player needs their password; test mode can switch freely, it never goes online
  $('.pp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||window.EG_TEST)return;const id=['e','nate','chuck'][[...$('.pp').children].indexOf(b)];if(id==who)return;e.stopPropagation();if(id=='chuck'&&chuck)$('.pp').children[0].onclick();else login(id)},true);
  const b=mk('button','chuck','',$('.pp')),f=mk('canvas','','',b);f.width=f.height=200;f.getContext('2d').drawImage(hostHead(200),0,0);b.append(HOST.name);
  if(chuck&&!window.EG_TEST){PEOPLE.e.name=HOST.name;PEOPLE.e.island=HOST.name+"'s Island";if(Store.me)Store.on()}});
window.claude={use:n=>n=='db'?start:Promise.resolve(null)};
})();
