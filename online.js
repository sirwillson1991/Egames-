// Online scores and saves for the website. Loaded before store.js.
// It gives store.js the same small database it has always used (doc.get, doc.set, collection.onSnapshot), kept in Supabase.
// Only a device that has the family code can read or change anything online. Everyone else plays on their own device.
// The code arrives in the family link (#family=...) or is typed in once on the first screen.
(()=>{
const NET=window.EG_ONLINE||{},on=!!(NET.url&&NET.key),KEY='eg-family',EVERY=20000;
window.EG_MAX_SAVE=1900000;
const ls={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}};
const tidy=s=>{s=String(s||'');const m=s.match(/family=([^&\s]+)/);if(m)s=decodeURIComponent(m[1]);return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')};
const err=code=>Object.assign(Error(code),{code});
const rpc=async(fn,body,code)=>{let r;const s=JSON.stringify({p_code:code,...body}),stop=new AbortController,t=setTimeout(()=>stop.abort(),20000);
  try{r=await fetch(NET.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:NET.key,'content-type':'application/json'},body:s,keepalive:s.length<50000,signal:stop.signal})}catch{throw err('unavailable')}finally{clearTimeout(t)}
  if(r.ok)return r.json();const e=await r.json().catch(()=>({}));throw err(e.code=='42501'?'permission_denied':'unavailable')};
const check=code=>rpc('eg_get',{p_path:'players/e'},code).then(()=>'ok',e=>e.code=='permission_denied'?'wrong':'offline');
// stars made on this device before it had the code are not online: say so before switching, and keep a copy aside
const loose=()=>{try{const p=JSON.parse(ls.get('eg-players')||'{}');return(+p.e?.stars||0)+(+p.nate?.stars||0)}catch{return 0}};
const join=code=>{if(ls.get(KEY)==code)return;const old={};for(const k of Object.keys(localStorage))if(k.startsWith('eg-')&&k!='eg-me'&&k!=KEY&&k!='eg-before'){old[k]=localStorage[k];localStorage.removeItem(k)}
  if(!ls.set(KEY,code))return;if(loose.n)ls.set('eg-before',JSON.stringify(old))};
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
  const catchUp=async()=>{for(const k of Object.keys(localStorage)){if(!/^eg-(saves|shares)\//.test(k))continue;try{const v=JSON.parse(localStorage[k]);if(v.ok)continue;const path=k.slice(3),d=(await rpc('eg_get',{p_path:path},code))[0];if(d&&d.data.at>=v.at)continue;await rpc('eg_set',{p_path:path,p_data:{json:v.json,at:v.at},p_ver:d?d.ver:0},code);const now=JSON.parse(ls.get(k));if(now&&now.at==v.at)ls.set(k,JSON.stringify({...v,ok:1}))}catch{}}};
  const back=()=>{if(!document.hidden){watch.forEach(f=>f());catchUp()}};addEventListener('online',back);document.addEventListener('visibilitychange',back);catchUp();
  return{doc,collection}}
// ---------- the first screen: a button to enter the code
const pick=document.querySelector('#pick');
const mk=(t,x,p)=>{const e=document.createElement(t);if(x)e.textContent=x;p&&p.append(e);return e};
function panel(msg){let P=document.querySelector('#famcode');P&&P.remove();P=mk('form','',document.body);P.id='famcode';mk('h2','Family code',P);const m=mk('p',msg||'Type the code once and your stars and saves follow you to this phone.',P),i=mk('input','',P),row=mk('div','',P),no=mk('button','Not now',row),go=mk('button','Connect',row);
  m.setAttribute('aria-live','polite');i.setAttribute('aria-label','Family code');i.autocapitalize='none';i.autocomplete='off';i.spellcheck=false;i.placeholder='word-word-word-word-word';no.type='button';go.className='go';no.onclick=()=>P.remove();let sure=0;
  P.onsubmit=async e=>{e.preventDefault();const c=tidy(i.value);if(!c)return;go.disabled=true;m.textContent='Checking...';const r=await check(c);go.disabled=false;
    if(r=='wrong'){m.textContent="That code didn't work. Check the spelling and try again.";return}if(r=='offline'){m.textContent="Can't reach the scoreboard right now. Check the internet and try again.";return}
    const n=loose();if(n&&!sure){sure=1;m.textContent=`This phone has ${n} star${n>1?'s':''} that aren't online. Connecting switches to the family's stars instead. Tap Connect again to go ahead.`;return}
    loose.n=n;join(c);location.hash='';location.reload()};i.focus()}
function offer(){if(!on||!pick||document.querySelector('#getcode'))return;const b=mk('button','Enter family code',pick);b.id='getcode';b.onclick=()=>panel();mk('small','Without it, stars stay on this device.',pick)}
// ---------- start
const fromLink=/family=/.test(location.hash)?tidy(location.hash):'';
let code=ls.get(KEY),msg='';
const start=(async()=>{if(!on)return null;
  if(fromLink&&fromLink!=code){const r=await check(fromLink);if(r=='ok'||r=='offline'&&!code){loose.n=loose();join(fromLink);code=fromLink;if(loose.n||r=='ok'&&window.EGL){location.reload();return new Promise(()=>{})}}else if(r=='wrong')msg="The code in that link doesn't work. Ask for the newest link."}
  if(!code){offer();if(!msg&&(msg=ls.get('eg-codemsg')))localStorage.removeItem('eg-codemsg');if(msg)panel(msg);return null}
  // answer at once: store.js must never fall back to this-device-only saving on a phone that has the code
  check(code).then(r=>{if(r=='wrong'&&ls.get(KEY)==code){localStorage.removeItem(KEY);ls.set('eg-codemsg','The family code has changed. Type the new one to keep saving online.');location.reload()}});
  return db(code)})();
addEventListener('hashchange',()=>{if(/family=./.test(location.hash))location.reload()});
window.claude={use:async n=>n=='db'?start:null};
})();
