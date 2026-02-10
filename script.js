function getComputerChoice() {
    let d = Math.floor(Math.random() * 3 + 1);
    let computerChoice;
    if (d == 1) { 
        computerChoice = "rock";
    }
    else if (d == 2) { 
        computerChoice = "paper";
    }
    else { 
        computerChoice = "scissors";
    }
    return computerChoice;
};


function changeText(node, text) {
    node.textContent = text;
    return;
};


function playRound(humanChoice, computerChoice) {
    changeText(roundText, "Playing Round " + round);
    changeText(choiceText, "You chose " + humanChoice.toUpperCase() + ". Computer chose " + computerChoice.toUpperCase() + ".");
    if (humanChoice == computerChoice) {
        changeText(winnerText, "Tie! You both chose the same.");
        return
    }
    switch (humanChoice) {
        case 'rock':
            switch(computerChoice) {
                case 'scissors':
                    changeText(winnerText, "You win! Rock beats scissors!");
                    ++humanScore;
                    break;
                case 'paper':
                    changeText(winnerText, "You lose! Rock loses to paper.");
                    ++computerScore;
                    break;
            };
            break;

        case 'paper':
            switch(computerChoice) {
                case 'rock':
                    changeText(winnerText, "You win! Paper beats rock!");
                    ++humanScore;
                    break;
                case 'scissors':
                    changeText(winnerText, "You lose! Paper loses to scissors.");
                    ++computerScore;
                    break;
            };
            break;

        case 'scissors':
            switch(computerChoice) {
                case 'paper':
                    changeText(winnerText, "You win! Scissors beats paper!");
                    ++humanScore;
                    break;
                case 'rock':
                    console.log();
                    changeText(winnerText, "You lose! Scissors loses to rock.");
                    ++computerScore;
                    break;
            };
            break;
    };
    return;
    
};


function announceWinner() {
    changeText(scoreText, "Score: Human - " + humanScore + " | Computer - " + computerScore);
    if (round == 5) {
        if (humanScore > computerScore) {
            changeText(overallWinnerText, "You are the overall winner! -END OF GAME-");
        }
        else if (humanScore < computerScore) {
            changeText(overallWinnerText, "The computer is the overall winner! -END OF GAME-");
        }
        else {
            changeText(overallWinnerText, "You both have the the same overall score. Care for a rematch? -END OF GAME-");
        }
        return;
    }
};

function handleClick(event) {
    let input = event.target.id;
    ++round;
    playRound(input, getComputerChoice());
    announceWinner();
    if (round == 5) {
        choices.removeEventListener('click', handleClick);
    }
};

function playGame() {
    const choices = document.querySelector("#choices");
    choices.addEventListener("click", handleClick);
    return;

};


let round = 0;
let humanScore = 0;
let computerScore = 0;
let overallWinnerAnnouncement;

const divResults = document.createElement("div");

const roundText = document.createElement("p");
const choiceText = document.createElement("p");
const winnerText = document.createElement("p");

const scoreText = document.createElement("p");
const overallWinnerText = document.createElement("p");


document.body.appendChild(divResults);

divResults.appendChild(roundText);
divResults.appendChild(choiceText);
divResults.appendChild(winnerText);

divResults.appendChild(scoreText);
divResults.appendChild(overallWinnerText);


playGame();
