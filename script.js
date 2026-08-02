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

    // ASK THE PLAYER TO ENTER ROCK, PAPER, OR SCISSORS

    // MAKE SURE THE INPUT IS VALID

// PLAY THE GAME

    // DEFINE THE SCORE VARIABLES

    // DEFINE A FUNCTION TO PLAY A SINGLE ROUND

        // DETERMINE WHO WON

    // PLAY 5 ROUNDS

    // KEEP TRACK OF THE SCORE

    // ANNOUNCE THE WINNER