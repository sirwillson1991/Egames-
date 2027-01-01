// The Trail Book: 67 wildlings, their stats, moves and who they grow into.
// id | name | type | tier | hp,atk,def,spd | grows into @ level | signature move | description | where
const ROWS=`toastle|Toastle|fire|1|50,58,48,52|kilnback@16|Toast Toss|Sleeps in the oven at bakeries. Always smells like breakfast.|Partner
kilnback|Kilnback|fire|2|66,76,68,62|forgehide@32|Toast Toss|Rolls downhill to light its back plates, then naps on cold campers.|Grows from Toastle
forgehide|Forgehide|fire|3|88,98,94,72||Toast Toss|Carries a working forge. Knights used to line up for a turn.|Grows from Kilnback
glubbin|Glubbin|water|1|54,52,54,50|swashel@16|Bubble Trouble|Never lets go of its favorite bubble. Do not pop it.|Partner
swashel|Swashel|water|2|70,70,66,72|tidewarden@32|Bubble Trouble|Brings its own wave everywhere, even indoors.|Grows from Glubbin
tidewarden|Tidewarden|water|3|94,90,92,76||Bubble Trouble|Guards the lighthouse coast with a staff that holds a whole storm.|Grows from Swashel
fernlet|Fernlet|leaf|1|58,50,56,44|fernhorn@16|Fluff Tackle|Its wool is moss. Water it twice a week.|Partner
fernhorn|Fernhorn|leaf|2|76,70,72,54|groveking@32|Fluff Tackle|Headbutts trees to say hello. The trees are fine with it.|Grows from Fernlet
groveking|Groveking|leaf|3|102,90,98,60||Fluff Tackle|A whole apple tree grows on its back. It shares.|Grows from Fernhorn
dribbit|Dribbit|stone|1|46,46,50,52|goaliath@20|Header|Can juggle a ball 400 times. Will make you count.|Mossy Mile
goaliath|Goaliath|stone|2|86,78,92,48||Header|Has not let in a goal since it was a tadpole.|Grows from Dribbit
hedgehug|Hedgehug|leaf|1|54,44,54,38|mazehog@20|Big Squeeze|Wants a hug. Is made of hedge. It is complicated.|Mossy Mile
mazehog|Mazehog|leaf|2|84,72,90,46||Big Squeeze|The maze on its side has a snack in the middle. Nobody has reached it.|Grows from Hedgehug
kazoobee|Kazoobee|storm|1|40,48,38,64|tubumble@18|Sour Note|Plays one song on its kazoo. It is not a good song.|Mossy Mile
tubumble|Tubumble|storm|2|70,76,62,80||Sour Note|Upgraded to the tuba. The neighbors moved away.|Grows from Kazoobee
mudpup|Mudpup|stone|1|48,50,46,48|mudmutt@18|Muddy Paws|Made of mud. Shakes off on you specifically.|Mossy Mile
mudmutt|Mudmutt|stone|2|84,82,76,58||Muddy Paws|There is a garden growing on its back. It is very proud of the garden.|Grows from Mudpup
spudling|Spudling|leaf|1|56,42,50,34|spudzilla@24|Hot Potato|Just a potato. Believes in itself.|Mossy Mile
spudzilla|Spudzilla|leaf|2|92,92,82,44||Hot Potato|It believed in itself very, very hard.|Grows from Spudling
ducknight|Ducknight|water|1|48,52,52,46|quackalot@22|Honorable Bonk|Took an oath to protect the pond. Takes it seriously.|Puddlebrook pond
quackalot|Sir Quackalot|water|2|78,84,86,58||Honorable Bonk|Knighted by a king who thought it was a very small man.|Grows from Ducknight
acornelius|Acornelius|leaf|1|50,60,58,68||Nut Shot|Buried 900 acorns. Remembers four of them.|Mossy Mile
sockadile|Sockadile|water|1|60,70,56,50||Spin Cycle|This is where your other sock went.|Puddlebrook pond
cactopus|Cactopus|leaf|1|66,68,66,44||Free Hugs|Eight arms and nobody will shake a single one.|Cinder Gulch
chilihuahua|Chilihuahua|fire|1|40,62,36,72|habanhero@24|Spicy Bark|Two pounds of pure rage and hot sauce.|Cinder Gulch
habanhero|Habanhero|fire|2|68,94,62,90||Spicy Bark|Fights crime. The crime is mostly bland food.|Grows from Chilihuahua
gemingo|Gemingo|stone|1|54,66,74,60||Sparkle Kick|Stands on one leg because it knows you are looking.|Cinder Gulch
dustbun|Dustbun|storm|1|46,48,42,66|twisthare@22|Dust Up|Lives under the bed. Every bed.|Cinder Gulch
twisthare|Twisthare|storm|2|70,82,62,94||Dust Up|Vacuum cleaners are afraid of it.|Grows from Dustbun
lavallama|Lavallama|fire|1|72,74,64,54||Lava Loogie|Do not stand in front of it. Or near it. Just wave.|Cinder Gulch
smorsel|Smorsel|fire|1|48,52,46,46|smorelord@22|Hot Goo|Born at campfires. Gets gooier when it is happy.|Cinder Gulch
smorelord|Smorelord|fire|2|84,82,80,54||Hot Goo|King of the campfire. Rules from between two crackers.|Grows from Smorsel
snorkoi|Snorkoi|water|1|50,50,50,58|scubarracuda@25|Splash Dash|A fish that wears a snorkel. Nobody has the heart to tell it.|Gullwater Bay
scubarracuda|Scubarracuda|water|2|76,92,66,92||Splash Dash|Has forty minutes of air and no idea what air is.|Grows from Snorkoi
crabbage|Crabbage|leaf|1|62,70,80,40||Coleslaw|Half crab, half salad. Full attitude.|Gullwater Bay
jellybeam|Jellybeam|storm|1|64,72,54,60||Night Light|Sailors follow it home. It does not know where home is.|Gullwater Bay
hermitten|Hermitten|water|1|48,50,60,48|hermittiger@28|Shell Nap|Moved into a shell. Will not be taking visitors.|Gullwater Bay
hermittiger|Hermittiger|water|2|84,92,92,60||Shell Nap|Outgrew the shell. Stayed anyway. Rent is good.|Grows from Hermitten
narwaffle|Narwaffle|water|1|78,70,66,50||Syrup Slide|Best before 10 a.m.|Gullwater Bay
anchorgi|Anchorgi|stone|1|70,68,84,36||Sit, Stay|Told to stay in 1974. Good boy.|Gullwater Bay
puffbolt|Puffbolt|storm|1|46,54,44,58|cumulowl@28|Static Fluff|A baby thundercloud that hatched from an egg. Shocks by accident.|Thunder Steps
cumulowl|Cumulowl|storm|2|80,92,70,84||Static Fluff|Predicts the weather by causing it.|Grows from Puffbolt
shockadoodle|Shockadoodle|storm|1|64,84,58,82||Wake Up Call|Crows at 4 a.m. with real lightning.|Thunder Steps
goatnado|Goatnado|storm|1|72,80,66,74||Headspin|Got dizzy once and decided to keep going.|Thunder Steps
boulderfly|Boulderfly|stone|1|66,72,90,50||Flutter Thud|Flaps very hard. Is a rock. Still working on it.|Thunder Steps
flicklynx|Flicklynx|storm|1|62,82,56,92||Spotlight|The flashlight tail is for finding its keys.|Thunder Steps
turretle|Turretle|stone|1|60,52,78,24|fortortoise@34|Drawbridge Drop|Thinks it is a castle. Defends itself from tiny sieges.|Cobblekeep
fortortoise|Fortortoise|stone|2|98,80,120,30||Drawbridge Drop|Is a castle now. Somebody's uncle lives in the left tower.|Grows from Turretle
gargoggle|Gargoggle|stone|1|72,84,88,62||Stone Stare|Sat on a roof for 300 years. The goggles are for pigeons.|Cobblekeep
mimicake|Mimicake|fire|1|76,86,70,52||Birthday Bite|Make a wish. Make it quickly.|Cobblekeep
trollipop|Trollipop|stone|1|88,86,78,36||Sugar Rush|Guards a bridge. The toll is candy.|Cobblekeep
bricklet|Bricklet|stone|1|70,76,90,54||Brick Break Time|Falls apart when it laughs. Snaps back together.|Cobblekeep
wizzle|Wizzle|night|1|48,58,46,62|archweazle@35|Mixed Up Spell|Knows one spell. Keeps forgetting which one.|Midnight Wood
archweazle|Archweazle|night|2|82,98,74,86||Mixed Up Spell|Remembered the spell. It was for making soup.|Grows from Wizzle
duskit|Duskit|night|1|52,56,48,66|lunafox@36|Moth Dust|Its wings glow when a trail lantern is nearby.|Midnight Wood
lunafox|Lunafox|night|2|84,94,76,98||Moth Dust|Follows the full moon around the world and is never late.|Grows from Duskit
knightmare|Knightmare|night|1|78,92,82,80||Midnight Gallop|Only scary until you offer it a carrot.|Midnight Wood
batteroo|Batteroo|storm|1|66,86,64,88||Recharge Nap|Hangs upside down to charge. Lasts about nine hours.|Midnight Wood
hootini|Hootini|night|1|72,88,70,76||Ta Da|For its next trick it will make your sandwich disappear.|Midnight Wood
shroomba|Shroomba|leaf|1|80,74,86,40||Floor Is Clean|Cleans the forest floor. The forest floor is endless. It is fine.|Midnight Wood
tomeworm|Tomeworm|night|1|76,80,72,48||Plot Twist|Ate the last page of every mystery. Will not tell you who did it.|Midnight Wood
boltergeist|Boltergeist|storm|1|70,90,60,84||Lights Out|Haunts light switches. You did turn it off. It turned it on.|Skylantern Pass
yeticle|Yeticle|water|1|92,92,80,48||Brain Freeze|Everybody thinks it is a legend. It is mostly just shy.|Skylantern Pass
penguinja|Penguinja|water|1|70,94,68,96||Silent Waddle|You will never hear it coming. You will hear it slip, though.|Skylantern Pass
mammochi|Mammochi|stone|1|104,86,90,34||Squish|Soft, sweet, and weighs as much as a bus.|Skylantern Pass
aurowyrm|Aurowyrm|night|4|110,112,100,104||Northern Roar|The dragon who lit the first lantern. Has been so tired for so long.|Skylantern
sixseven|Six Seven|storm|4|67,67,67,167||Six Seven|Nobody knows what it means. It will not explain.|It finds you`;
const DEX=ROWS.split('\n').map((r,i)=>{const[id,n,t,tier,b,ev,sig,d,w]=r.split('|'),[hp,atk,def,spd]=b.split(',').map(Number),[to,at]=ev?ev.split('@'):[];return{no:i+1,id,n,t,tier:+tier,hp,atk,def,spd,to,at:+at||0,sig,d,w}});
const D=Object.fromEntries(DEX.map(d=>[d.id,d]));
DEX.forEach(d=>{if(d.to)D[d.to].from=d.id});
// moves: t type, p power, a accuracy, fx effect. Effects: burn, sleep, dizzy, up/down stat, heal, drain
const MOVES={
 bonk:{n:'Bonk',p:38,a:100},bigbonk:{n:'Big Bonk',p:68,a:90},nap:{n:'Snack Break',p:0,a:100,fx:'heal'},
 fire1:{n:'Spark Spit',t:'fire',p:40,a:100},fireu:{n:'Warm Up',t:'fire',p:0,a:100,fx:'atkup'},fire2:{n:'Ember Roll',t:'fire',p:62,a:96,fx:'burn',c:.2},fire3:{n:'Big Bonfire',t:'fire',p:95,a:82,fx:'burn',c:.2},
 water1:{n:'Squirt',t:'water',p:40,a:100},wateru:{n:'Bubble Wall',t:'water',p:0,a:100,fx:'defup'},water2:{n:'Wave Slap',t:'water',p:64,a:98},water3:{n:'Tidal Crash',t:'water',p:95,a:85},
 leaf1:{n:'Leaf Flick',t:'leaf',p:40,a:100},leafu:{n:'Sleepy Pollen',t:'leaf',p:0,a:72,fx:'sleep'},leaf2:{n:'Root Sip',t:'leaf',p:56,a:98,fx:'drain'},leaf3:{n:'Root Quake',t:'leaf',p:95,a:85},
 storm1:{n:'Static Poke',t:'storm',p:40,a:100},stormu:{n:'Zoomies',t:'storm',p:0,a:100,fx:'spdup'},storm2:{n:'Thunder Clap',t:'storm',p:60,a:96,fx:'dizzy',c:.25},storm3:{n:'Sky Splitter',t:'storm',p:98,a:80},
 stone1:{n:'Pebble Pelt',t:'stone',p:40,a:100},stoneu:{n:'Tough It Out',t:'stone',p:0,a:100,fx:'defup'},stone2:{n:'Boulder Bump',t:'stone',p:66,a:94},stone3:{n:'Landslide Party',t:'stone',p:98,a:80},
 night1:{n:'Shadow Boop',t:'night',p:40,a:100},nightu:{n:'Spooky Story',t:'night',p:0,a:95,fx:'atkdown'},night2:{n:'Moon Bop',t:'night',p:62,a:98,fx:'dizzy',c:.15},night3:{n:'Nightmare Parade',t:'night',p:95,a:84}};
// each line has one signature move of its own
const SIGFX={nap:['Shell Nap','Recharge Nap'],sleep:['Plot Twist','Moth Dust'],burn:['Hot Goo','Spicy Bark','Birthday Bite','Toast Toss'],dizzy:['Sour Note','Headspin','Static Fluff','Ta Da','Dust Up','Brain Freeze','Spin Cycle'],drain:['Big Squeeze','Coleslaw','Floor Is Clean']};
DEX.forEach(d=>{const k='s:'+d.sig;if(!MOVES[k]){const fx=Object.keys(SIGFX).find(f=>SIGFX[f].includes(d.sig));MOVES[k]=fx=='nap'?{n:d.sig,t:d.t,p:0,a:100,fx:'heal',sig:1}:{n:d.sig,t:d.t,p:d.tier==4?100:76,a:100,fx,c:fx=='drain'?1:.3,sig:1}}d.sigk=k});
// second flavor so teams are not all one trick
const SIDE={fire:'stone',water:'night',leaf:'stone',storm:'fire',stone:'leaf',night:'storm'};
const learnset=d=>[[1,'bonk'],[1,d.t+'1'],[7,d.t+'u'],[12,d.sigk],[17,d.t+'2'],[23,SIDE[d.t]+'2'],[28,'bigbonk'],[33,d.t+'3'],[38,'nap']];
const xpFor=lv=>12+lv*7;
function stat(m){const d=D[m.id],L=m.lv,f=b=>Math.floor(b*2*L/100)+5;return{hp:Math.floor(d.hp*2*L/100)+L+12,atk:f(d.atk),def:f(d.def),spd:f(d.spd)}}
function makeMon(id,lv,o={}){const m={id,lv,xp:0,st:'',mv:learnset(D[id]).filter(([l])=>l<=lv).map(x=>x[1]),...o};
  if(m.mv.length>4){const s=D[id].sigk,rank=k=>(k==s?200:0)+(MOVES[k].p||45)+(MOVES[k].t==D[id].t?20:0);m.mv=m.mv.sort((a,b)=>rank(b)-rank(a)).slice(0,4)}
  m.hp=stat(m).hp;if(o.glow==null&&!o.tr&&Math.random()<1/67)m.glow=1;return m}
const eff=(t,v)=>!t?1:BEATS[t]==v?1.6:BEATS[v]==t||t==v?.62:1;
