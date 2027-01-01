// Everything you might want to tune is here.
const CONFIG={
 unlock:{quest:50,wild:150,rocket:200},   // stars E and Nate earn together
 ownFull:300,                             // stars for one person's island to be fully built
 bonus:{newBest:1,beatRival:1,firstToday:1},
 // turn a game on once its folder is in games/<id>/
 ready:{pong:true,mine:true,corner:true,blitz:true,dash:true,quest:true,wild:true,rocket:true,land:true}
};
const PEOPLE={e:{name:'E',who:'hero',color:'#e2303a',island:"E's Island"},nate:{name:'Nate Daddy',who:'nate',color:'#2f8f5a',island:"Nate Daddy's Island"}};
// the floating host: change his name here. salt and key check the code for his test mode (PBKDF2, 600,000 rounds)
const HOST={name:'Chuck',salt:'140e203c101b78f9fa90d1e03516e5e7',key:'88e332a7481e9c33a49a2b87cd2a34d52586c2b23660b722d3803b3ce9c3bbd6'};
const GAMES={
 pong:{name:'Thunder Paddle',pin:'Thunder Paddle',line:'Epic pong. Rally, smash and spin, then take on the bosses.'},
 mine:{name:'Goblin Mine Run',pin:'Mine Run',line:'Jump the broken track before the troll catches your cart.'},
 corner:{name:'Top Corner',pin:'Top Corner',line:'Bend free kicks around the wall and past the keeper.'},
 blitz:{name:'Brick Blitz',pin:'Brick Blitz',line:'Smash every brick in the wall with one bouncing ball.'},
 dash:{name:'Dragon Dash',pin:'Dragon Dash',line:'Tap to fly your dragon between the castle towers.'},
 quest:{name:'Quest for the Ember Crown',pin:'Ember Crown',short:'Ember Crown',line:'Swords, keys and four temples. A real adventure.',big:1},
 wild:{name:'Wildling Trails',pin:'Wildlings',short:'Wildling Trails',line:'67 wildlings are hiding out there. Catch them all.',big:1},
 rocket:{name:'Brickship',pin:'Brickship',short:'Brickship',line:'Build a spaceship from bricks and fly it through six worlds.',secret:'Nobody knows what it does yet. It needs a lot of bricks.',big:1},
 land:{name:'Brickland',pin:'Brickland',short:'Brickland',line:'One floating world. Build anything, together.',big:1}
};
