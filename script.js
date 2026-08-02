//ROCK PAPER SCISSORS GAME

// GET COMPUTERS CHOICE
function getComputerChoice() {

    // GENERATE A RANDOM NUMBER
    const randomNumber = Math.random() * 3;

    // USE THE RANDOM NUMBER TO CHOOSE ROCK, PAPER, OR SCISSORS
    if (randomNumber < 1) {
        return "rock";
    } else if (randomNumber < 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

// GET HUMAN PLAYERS CHOICE
function getHumanChoice() {

    // ASK THE PLAYER TO ENTER ROCK, PAPER, OR SCISSORS
    let choice = prompt("Enter rock, paper, or scissors:").toLowerCase();

    // MAKE SURE THE INPUT IS VALID
    while (choice !== "rock" && choice !== "paper" && choice !== "scissors") {
        choice = prompt("Invalid choice. Please enter rock, paper, or scissors:").toLowerCase();
    }

    return choice;
}

// PLAY THE GAME
function playGame() {

    // DEFINE THE SCORE VARIABLES
let humanScore = 0;
let computerScore = 0;

    // DEFINE A FUNCTION TO PLAY A SINGLE ROUND
function playRound(humanChoice, computerChoice) {

    // DETERMINE WHO WON
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`Computer wins! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}

    // PLAY 5 ROUNDS
for (let i = 0; i < 5; i++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
}

    // KEEP TRACK OF THE SCORE
    console.log(`Human: ${humanScore}`);
    console.log(`Computer: ${computerScore}`);

    // ANNOUNCE THE WINNER
    if (humanScore > computerScore) {
        console.log("You win the game!");
    } else if (humanScore < computerScore) {
        console.log("Computer wins the game!");
    } else {
        console.log("The game is a tie!");
    }
}

// CALL THE PLAY GAME FUNCTION TO START THE GAME
playGame();