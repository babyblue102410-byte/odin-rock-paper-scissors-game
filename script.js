//ROCK PAPER SCISSORS GAME

// DEFINE THE SCORE VARIABLES
let humanScore = 0;
let computerScore = 0;

// GRAB THE DOM ELEMENTS
const resultDiv = document.querySelector('.result');
const scoreDiv = document.querySelector('.score');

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

    // PLAY A SINGLE ROUND
function playRound(humanChoice, computerChoice) {

    // DETERMINE WHO WON
    if (humanChoice === computerChoice) {
        resultDiv.textContent = "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        resultDiv.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    } else {
        resultDiv.textContent = `Computer wins! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }

    scoreDiv.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;

    // ANNOUNCE THE WINNER
    if (humanScore === 5 || computerScore === 5) {
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;

    if (humanScore === 5) {
        resultDiv.textContent = "You win the game!";
    } else {
        resultDiv.textContent = "Computer wins the game!";
    }
}
}

// GRAB THE BUTTONS
const rockBtn = document.querySelector('.rock-btn');
const paperBtn = document.querySelector('.paper-btn');
const scissorsBtn = document.querySelector('.scissors-btn');
const resetBtn = document.querySelector('.reset-btn');

// ADD EVENT LISTENERS
rockBtn.addEventListener('click', () => {
    playRound('rock', getComputerChoice());
});

paperBtn.addEventListener('click', () => {
    playRound('paper', getComputerChoice());
});

scissorsBtn.addEventListener('click', () => {
    playRound('scissors', getComputerChoice());
});

resetBtn.addEventListener('click', () => {
    humanScore = 0;
    computerScore = 0;
    resultDiv.textContent = '';
    scoreDiv.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
    rockBtn.disabled = false;
    paperBtn.disabled = false;
    scissorsBtn.disabled = false;
});