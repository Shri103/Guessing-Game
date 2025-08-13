// module that lets you read input from the user via the command line.
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(query) {
  return new Promise(resolve => {
    rl.question(query, answer => {
      resolve(answer);
    });
  });
}

//Display welcome message and rules
console.log("Welcome to the Number Guessing Game!");
console.log("I'm thinking of a number between 1 and 100.");
console.log("Please select the difficulty level:");
console.log("1. Easy (10 chances)");
console.log("2. Medium (5 chances)");
console.log("3. Hard (3 chances)");

async function selectDifficulty(){
    let choice;
    while(true){
        choice = await askQuestion("Enter your choice (1-3): ");
        if (['1', '2', '3'].includes(choice.trim())) break;
        console.log("Invalid choice. Please enter 1, 2, or 3.");
    }

    switch(choice.trim()){
        case '1': return 10;
    case '2': return 5;
    case '3': return 3;
    }
}

function generateRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

async function playGame() {
  const chances = await selectDifficulty();
  console.log(`Great! You have ${chances} chances to guess the number.`);
  
  const secretNumber = generateRandomNumber();

  let attempts = 0;
  
  while (attempts < chances) {
    const guessInput = await askQuestion(`Enter your guess (${attempts + 1}/${chances}): `);
    const guess = Number(guessInput.trim());
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
      console.log("Please enter a valid number between 1 and 100.");
      continue;  // don't count invalid attempts
    }
    
    attempts++;
    
    if (guess === secretNumber) {
      console.log(`Congratulations! You guessed the correct number in ${attempts} attempts.`);
      return;
    } else if (guess < secretNumber) {
      console.log("Incorrect! The number is greater than your guess.");
    } else {
      console.log("Incorrect! The number is less than your guess.");
    }
  }
  
  console.log(`Sorry! You have run out of chances. The number was ${secretNumber}.`);
}
async function main() {
  do {
    await playGame();
    var playAgain = await askQuestion("Do you want to play again? (yes/no): ");
  } while (playAgain.trim().toLowerCase() === 'yes');

  console.log("Thanks for playing! Goodbye.");
  rl.close();
}

main();


