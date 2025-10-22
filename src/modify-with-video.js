/*
  DEBUGGING ACTIVITY: Score Tracker

  You've been hired by a small game company to help debug their score-tracking system.

  The code SHOULD:
  1. Keep track of several players and their scores
  2. Increase or decrease a player's score
  3. Reset all scores to zero
  4. Return the name of the current top scorer

  However, some functionality isn't working correctly.

  YOUR TASKS:
  1. Run this file and observe what happens
  2. Identify 3 bugs in the code
  3. Fix all 3 bugs
  4. Record a 2-4 minute video explaining:
  - What you expected to happen
  - The bugs you found (what's wrong and why)
  - The fixes you implemented

  ADD YOUR LOOM LINK HERE: __________
*/
// draft 1 https://www.loom.com/share/5f6edafae23b4943b493553c0d043ebf
// draft 2 https://www.loom.com/share/7a39732253bb4047b271b81499900fbf?sid=2bb87916-6bb7-44bd-950f-0a37acadc0d0
// draft 3 https://www.loom.com/share/024df74afd94497dace5b466a759bcad
// do not share these links anywhwere lol

const players = [
  { name: 'Taylor', score: 0 },
  { name: 'Jordan', score: 0 },
  { name: 'Alex', score: 0 },
  { name: 'Morgan', score: 0 },
  //non existent index 
];
// this is the object we start with and will be modifying


const increaseScore = (name) => {
  for (let i = 0; i < players.length; i++) { //fixed
    if (players[i].name === name) { //is not a proper if statement 
      players[i].score += 1;
    }
  }
}

const decreaseScore = (name) => {
  for (let i = 0; i < players.length; i++) {
    if (players[i].name === name) {
      players[i].score -= 1;
    }
  }
}

const resetAllScores = () => {
  for (let i = 0; i < players.length; i++) {
    let player = players[i];
    resetSingleScore(player);
  }
}

const resetSingleScore = (player) => {
  player.score = 0;
}

const getTopScorer = () => {
  let maxScore = -Infinity;
  let topPlayer;

  for (let i = 0; i < players.length; i++) {
    if (players[i].score > maxScore) {
      maxScore = players[i].score;
      topPlayer = players[i].name;
    }
  }

  return topPlayer;
}

// ============================================
// Testing the functions
// ============================================

increaseScore('Alex');
increaseScore('Alex');
decreaseScore('Jordan');
console.log(players);
console.log(getTopScorer());


  // { name: 'Taylor', score: 0 },
  // { name: 'Jordan', score: -1 },
  // { name: 'Alex', score: 2 },
  // { name: 'Morgan', score: 0 },
  // alex



resetAllScores();
console.log(players);

  // { name: 'Taylor', score: 0 },
  // { name: 'Jordan', score: 0 },
  // { name: 'Alex', score: 0 },
  // { name: 'Morgan', score: 0 },

console.log(getTopScorer());
// taylor

// ============================================
// Exports
// ============================================

module.exports = {
  players,
  increaseScore,
  decreaseScore,
  resetAllScores,
  getTopScorer,
};
