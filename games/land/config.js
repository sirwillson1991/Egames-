'use strict';
// BRICKLAND SETTINGS. Everything you might want to change is in this file.
const LAND={
 look:'sun',        // 'sun' = shiny toy bricks, 'ink' = comic book outlines (players can also flip it in the menu)
 stars:'unlock',    // 'unlock' = reaching a number opens the piece for good, 'spend' = stars are paid like money
 start:'castle',    // 'castle' = first visit opens the half-built castle island, 'empty' = first visit opens the empty meadow
 // stars E and Nate Daddy have earned together. 0 = open from the first day.
 open:{farm:20,water:50,camp:75,track:100,pets:140,snow:175,town:225,party:250,candy:275,horse:300,ship:325,play:350,moon:375,dragon:450},
 // only used when stars is 'spend'
 price:{farm:10,water:10,camp:10,track:20,pets:10,snow:20,town:30,party:15,candy:20,horse:15,ship:20,play:15,moon:30,dragon:40},
 names:{farm:'Farm friends and a barn',water:'Water and bridges',camp:'Campfires, flags and trampolines',track:'Tracks, carts and a roller coaster',pets:'Cats, cows, bunnies, penguins and turtles',snow:'Frosty island',town:'Cottage, towers, windmill and more',party:'Music bricks and fireworks',candy:'Candy island',horse:'A horse to ride',ship:'The pirate ship',play:'Robot and soccer goal',moon:'Moon island and the rocket',dragon:'The dragon, and a baby dragon to fly'},
 ideaStars:2,       // stars for finishing an idea card, once each
 goldStars:1,       // stars for the gold brick hidden somewhere new every day
 huntStars:1,huntMax:20, // stars for finding a treasure the other one hid, and how many hunts pay out
 peek:12,           // seconds between checks for the other player's new bricks while they are building
 peekIdle:45        // the same, when they have been quiet for a while
};
