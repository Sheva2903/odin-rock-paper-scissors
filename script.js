// Game state variables
let playerScore = 0;
let computerScore = 0;
const maxScore = 5; // First to 5 wins

// Get DOM elements
const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');
const choicesElement = document.getElementById('choices');
const resultElement = document.getElementById('result');
const winnerElement = document.getElementById('winner');

// Get button elements
const rockBtn = document.getElementById('rock-btn');
const paperBtn = document.getElementById('paper-btn');
const scissorsBtn = document.getElementById('scissors-btn');
const resetBtn = document.getElementById('reset-btn');

// Step 2.1: Function to get computer's choice
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Step 3: Function to determine the winner of a round
function playRound(playerChoice, computerChoice) {
    // Convert choices to lowercase for consistency
    playerChoice = playerChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();
    
    // Check for tie
    if (playerChoice === computerChoice) {
        return "tie";
    }
    
    // Check all winning conditions for player
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return "player";
    } else {
        return "computer";
    }
}

// Step 4: Functions to update the display
function updateScore() {
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
}

function displayChoices(playerChoice, computerChoice) {
    const choiceEmojis = {
        'rock': '🪨',
        'paper': '📄',
        'scissors': '✂️'
    };
    
    choicesElement.textContent = `You chose: ${choiceEmojis[playerChoice]} ${playerChoice.toUpperCase()} | Computer chose: ${choiceEmojis[computerChoice]} ${computerChoice.toUpperCase()}`;
}

function displayResult(winner, playerChoice, computerChoice) {
    let message = '';
    
    if (winner === 'tie') {
        message = "It's a tie! 🤝";
    } else if (winner === 'player') {
        message = `You win this round! 🎉 ${playerChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`;
    } else {
        message = `Computer wins this round! 😔 ${computerChoice.toUpperCase()} beats ${playerChoice.toUpperCase()}`;
    }
    
    resultElement.textContent = message;
}

function checkGameWinner() {
    if (playerScore === maxScore) {
        winnerElement.textContent = "🏆 CONGRATULATIONS! YOU WON THE GAME! 🏆";
        disableGameButtons();
    } else if (computerScore === maxScore) {
        winnerElement.textContent = "💻 Computer wins the game! Better luck next time! 💻";
        disableGameButtons();
    }
}

// Make the buttons unclickable
function disableGameButtons() {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
}

// Make the buttons clickable again after resetting the game
function enableGameButtons() {
    rockBtn.disabled = false;
    paperBtn.disabled = false;
    scissorsBtn.disabled = false;
}

// Step 5: Main game function
function playGame(playerChoice) {
    // Get computer's choice
    const computerChoice = getComputerChoice();
    
    // Display the choices
    displayChoices(playerChoice, computerChoice);
    
    // Determine the winner of this round
    const roundWinner = playRound(playerChoice, computerChoice);
    
    // Update scores based on the winner
    if (roundWinner === 'player') {
        playerScore++;
    } else if (roundWinner === 'computer') {
        computerScore++;
    }
    
    // Update the display
    updateScore();
    displayResult(roundWinner, playerChoice, computerChoice);
    
    // Check if someone won the game
    checkGameWinner();
}

// Step 6: Reset game function
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    updateScore();
    choicesElement.textContent = '';
    resultElement.textContent = '';
    winnerElement.textContent = '';
    enableGameButtons();
}

// Step 7: Add event listeners to buttons
rockBtn.addEventListener('click', () => playGame('rock'));
paperBtn.addEventListener('click', () => playGame('paper'));
scissorsBtn.addEventListener('click', () => playGame('scissors'));
resetBtn.addEventListener('click', resetGame);

console.log("Game initialized! Click a button to start playing.");