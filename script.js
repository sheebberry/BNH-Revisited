// variables 
const gameChoices = ['Bear', 'Ninja', 'Hunter'];

// tracking game
let playerWinCount = 0;
let computerWinCount = 0;

// computer picking bear, hunter, or ninja

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * gameChoices.length);
    return gameChoices[randomIndex];
}


// who wins output 

function determineWinner(playerChoice, computerChoice) {
    // if choices are the same, it's a tie
    if (playerChoice === computerChoice) {
        return 'tie';
    }
    
    // check all winning conditions for the player
    if (
        (playerChoice === 'Bear' && computerChoice === 'Hunter') ||
        (playerChoice === 'Hunter' && computerChoice === 'Ninja') ||
        (playerChoice === 'Ninja' && computerChoice === 'Bear')
    ) {
        return 'player';
    }
    
    // if not a tie and player didn't win, computer wins
    return 'computer';
}

// if player picks play again

function playGame(playerChoice) {
    const computerChoice = getComputerChoice();

    const winner = determineWinner(playerChoice, computerChoice);

    if (winner === 'player') {
        playerWinCount++;
    } else if (winner === 'computer') {
        computerWinCount++;
    }
    
    // shows both sections 
    displayResults(playerChoice, computerChoice, winner);
}

// shows results for the round

function displayResults(playerChoice, computerChoice, winner) {

    const playerChoiceDisplay = document.getElementById('playerChoiceDisplay');
    const computerChoiceDisplay = document.getElementById('computerChoiceDisplay');
    const winnerDisplay = document.getElementById('winnerDisplay');
    
    playerChoiceDisplay.textContent = `You chose ${playerChoice}.`;
    computerChoiceDisplay.textContent = `The computer chose ${computerChoice}`;
    
    // set winner text based on who won
    if (winner === 'player') {
        winnerDisplay.textContent = 'You win!';
    } else if (winner === 'computer') {
        winnerDisplay.textContent = 'The computer wins!';
    } else {
        winnerDisplay.textContent = 'It\'s a tie!';
    }
    
    // update win counter
    updateWinCounter();
    
    // show the entire results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.classList.remove('hidden');
}

// update win counter 
function updateWinCounter() {
    const playerWinsDisplay = document.getElementById('playerWins');
    const computerWinsDisplay = document.getElementById('computerWins');
    
    playerWinsDisplay.textContent = `Your Wins: ${playerWinCount}`;
    computerWinsDisplay.textContent = `Computer Wins: ${computerWinCount}`;
}

// resets game

function resetGame() {
    
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.classList.add('hidden');
    
}