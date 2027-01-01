// E Games hookup. Put a copy of this file in your game's folder and load it before your own scripts:
//   <script src="egames.js"></script>
// Inside the arcade it talks to the lobby. Opened on its own it still works: it plays as E and saves on this device.
(()=>{
const inLobby=window.parent!==window,wait=new Map();let n=0,me=null,pauseFn=()=>{},resumeFn=()=>{},saveT,saveV,readyP;
const gid=()=>window.EG_GAME||(location.pathname.match(/games\/([\w-]+)\//)||[])[1]||'game';
const call=(type,body={})=>new Promise(res=>{const id=++n;wait.set(id,res);parent.postMessage({eg:1,id,type,...body},'*');setTimeout(()=>{if(wait.delete(id))res(null)},type=='ready'&&window.name!='egames'?1000:9000)});
addEventListener('message',e=>{const m=e.data;if(!m||m.eg!==2||e.source!==parent)return;
  if(m.id){const f=wait.get(m.id);wait.delete(m.id);f&&f(m.result)}else if(m.type=='pause')pauseFn();else if(m.type=='resume')resumeFn()});
// ---- stand-alone storage
const key=()=>'eg-solo-'+gid(),load=()=>{try{return JSON.parse(localStorage.getItem(key()))||{}}catch{return{}}},keep=o=>{try{localStorage.setItem(key(),JSON.stringify(o))}catch{}};
const solo=()=>{const d=load();return{id:'e',name:'E',best:d.best||0,save:d.save??null,share:d.share??null,stats:d.stats||{},rival:{id:'nate',name:'Nate Daddy',best:0,share:null,stats:{}},solo:true}};
const clamp=s=>Math.max(1,Math.min(5,Math.round(+s)||1));
const flush=()=>{clearTimeout(saveT);if(saveV===undefined)return Promise.resolve(true);const v=saveV;saveV=undefined;if(me&&me.solo){keep({...load(),save:v});return Promise.resolve(true)}return call('save',{data:v})};
window.EG={
 // who is playing: {id:'e'|'nate', name, best, save, share, stats, rival:{id,name,best,share,stats}, solo}
 ready(){return readyP||(readyP=(async()=>{me=inLobby?await call('ready',{game:gid()}):null;if(!me)me=solo();EG.me=me;return me})())},
 me:null,
 // end of a run: score (higher is better) and 1 to 5 stars. label is how the score reads, e.g. "1,240 ft".
 async score(score,stars,label){score=Math.round(+score)||0;stars=clamp(stars);if(!me)await EG.ready();
  if(!me.solo){const r=await call('score',{score,stars,label:label&&String(label).slice(0,40)});if(r){me.best=r.best;return r}}
  const d=load(),newBest=score>(d.best||0);if(newBest)d.best=score;keep(d);me.best=d.best||0;return{earned:stars,bonus:[],newBest,beatRival:false,best:me.best,total:0}},
 // one-time milestone in an adventure game (id must never change): await EG.award('temple1',5,'Beat Old Gnash')
 async award(id,stars,why){if(!me)await EG.ready();if(!me.solo){const r=await call('award',{award:String(id).slice(0,40),stars:clamp(stars),why:String(why||'').slice(0,60)});if(r)return r}
  const d=load();d.aw=d.aw||{};const fresh=!d.aw[id];d.aw[id]=1;keep(d);return{earned:fresh?clamp(stars):0,total:0}},
 // a compared number for the leaderboard: EG.stat('caught',12,{name:'Wildlings caught'}) or {name:'Fastest temple',low:true,label:'2:14'}
 async stat(id,value,o={}){if(!me)await EG.ready();const s={v:+value||0,name:String(o.name||id).slice(0,40),low:!!o.low,label:o.label?String(o.label).slice(0,30):''};const p=me.stats[id];if(p&&(s.low?p.v<=s.v:p.v>=s.v))return false;me.stats[id]=s;if(me.solo){const d=load();d.stats=me.stats;keep(d);return true}return call('stat',{stat:String(id).slice(0,30),s})},
 // private save for this player (plain JSON, under 100 KB). Call as often as you like; it is sent at most every 1.5 s.
 save(data){saveV=data;if(me)me.save=data;clearTimeout(saveT);saveT=setTimeout(flush,1500)},
 // small public data the other player can read, such as a ghost run or a team (under 50 KB)
 async share(data){if(!me)await EG.ready();me.share=data;if(me.solo){keep({...load(),share:data});return true}return call('share',{data})},
 // the other player's newest share, fresh from the cloud (or null)
 async peek(){if(!me)await EG.ready();if(me.solo)return null;const r=await call('peek');if(r)me.rival.share=r;return r},
 // back to the island. Every game needs a button that calls this.
 async exit(){await flush();if(me&&!me.solo)parent.postMessage({eg:1,type:'exit'},'*');else if(history.length>1)history.back()},
 onPause(stop,go){pauseFn=stop||pauseFn;resumeFn=go||resumeFn}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden){flush();pauseFn()}else resumeFn()});addEventListener('pagehide',flush);
})();
