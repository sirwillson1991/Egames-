// Everything that is meant to be adjusted lives here.
const CFG={
  id:'brick-blitz',
  // Score needed for 1, 2, 3, 4 and 5 stars. A finished run always earns at least 1.
  starsAt:[0,5000,14000,28000,55000],
  minStop:500,                    // stopping early below this score pays nothing (no free stars)
  hearts:3,maxHearts:5,
  ballSpeed:300,ballMax:520,      // logical pixels a second (the screen is 360 wide)
  speedPerWorld:14,speedPerLoop:45,
  shield:84,wide:134,
  brick:10,stud:25,bolt:150,catch:40,wallBonus:500,bossBonus:3000,
  smashNeed:46,                   // bricks to fill the smash meter
  bolts:[2,2,3,3,3,3],            // gold bolts in each ordinary wall, by world
  dropChance:.035
};
const starsFor=s=>{let n=0;for(const a of CFG.starsAt)if(s>=a)n++;return Math.max(1,Math.min(5,n))};
