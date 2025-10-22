/*
  Write your functions here!

  Each function should:
  - Be exported so tests can use it
  - Follow the exact specifications
  - Pass all test cases
  - Use descriptive variable names
  - Have no linting errors
*/

// ============================================
// Question 1: petJudger
// ============================================

const petJudger = (...arg) => {
  // Your code here
  let args={}
  args.petBreed=arg[0]
  args.petName=arg[1]

  if(args.petBreed==undefined || args.petName==undefined){console.log('Missing information. Please provide a valid pet.');return}
  (args.petBreed=='dog'||args.petBreed=='cat')?console.log(`I love ${args.petBreed}s! ${args.petName} is so cute!`):
  args.petBreed=='turtle'?console.log(`Who doesn't love a good turtle? ${args.petName} is the tops.`):
  args.petBreed=='snake'?console.log(`Not a fan, please take ${args.petName} and leave.`):
  console.log(`What an...interesting pet.`)
};
// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

const loopFromOneUpToAnother = (firstNum, secondNum) => {
  for (let i=firstNum;i<secondNum;i++){
    console.log(i)
  }
};

// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
  for (let char of str){
    console.log(char.toUpperCase()+'!')
  }
};

// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  let bin = { lowercase: 0, uppercase: 0, neither: 0 }
  for (let char of str){
    char.toUpperCase()==char && char.toLowerCase()==char?
      bin.neither++:
    char.toLowerCase()!==char?
      bin.uppercase++:
      bin.lowercase++
    

  }
  return bin
};
// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  let gg=[]
  for (let gnome of gnomes){
    gnome.stolenDecorations.length>=2?gg.push(gnome.name):''
  }
  return gg
};

// ============================================
// Exports
// ============================================

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  letterCaseCounts,
  getNamesOfGreedyGnomes,
};
