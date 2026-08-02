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


    // DEFINE THE SCORE VARIABLES

    // ASK THE PLAYER TO ENTER ROCK, PAPER, OR SCISSORS

    // MAKE SURE THE INPUT IS VALID

// PLAY THE GAME

    // DEFINE THE SCORE VARIABLES

    // DEFINE A FUNCTION TO PLAY A SINGLE ROUND

        // DETERMINE WHO WON

    // PLAY 5 ROUNDS

    // KEEP TRACK OF THE SCORE

    // ANNOUNCE THE WINNER