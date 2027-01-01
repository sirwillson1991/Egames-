// Everything that is easy to tune lives here.
const CFG={
 // score needed for 1,2,3,4,5 stars (every run pays at least 1)
 stars:[0,800,3000,7500,15000],
 balls:4,maxBalls:5,
 // points
 pts:{goal:100,top:200,low:75,bend:75,post:100,ring:150,boss:300},
 // in-a-row multiplier: 1st goal x1, 2nd x2 ... up to
 maxStreak:5,
 perVenue:5,
 gravity:9.8,
 // keeper skill per kick: [reaction seconds, dive speed m/s, how much bend fools them 0..1]
 keeper:n=>({react:Math.max(.18,.5-n*.009),speed:Math.min(6.4,2.9+n*.1),fool:Math.max(.5,1-n*.017)}),
 // lifetime goals needed to unlock each ball
 balls3:[['Classic',0],['Goldie',15],['Lava',40],['Ice',80],['Dragon Egg',150],['Galaxy',300]]
};
const GOAL={w:7.4,h:2.9,d:2.2,r:.085},BR=.2;
