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



function playRound(humanChoice, computerChoice) {
    console.log("Playing round. Human Choice: " + humanChoice);
    console.log("Playing round. Comp Choice: " + computerChoice);
    if (humanChoice == computerChoice) {
        console.log("Tie! You both chose the same.");
        return
    }
    switch (humanChoice) {
        case 'rock':
            switch(computerChoice) {
                case 'scissors':
                    console.log("You win! Rock beats scissors!");
                    ++humanScore;
                    break;
                case 'paper':
                    console.log("You lose! Rock loses to paper.");
                    ++computerScore;
                    break;
            };
            break;

        case 'paper':
            switch(computerChoice) {
                case 'rock':
                    console.log("You win! Paper beats rock!");
                    ++humanScore;
                    break;
                case 'scissors':
                    console.log("You lose! Paper loses to scissors.");
                    ++computerScore;
                    break;
            };
            break;

        case 'scissors':
            switch(computerChoice) {
                case 'paper':
                    console.log("You win! Scissors beats paper!");
                    ++humanScore;
                    break;
                case 'rock':
                    console.log("You lose! Scissors loses to rock.");
                    ++computerScore;
                    break;
            };
            break;
    };
    return;
    
};


function announceWinner() {
    console.log("Score: Human - " + humanScore + " | Computer - " + computerScore);
    if (round == 5) {
        if (humanScore > computerScore) {
            overallWinnerAnnouncement = "You are the overall winner!";
        }
        else if (humanScore < computerScore) {
            overallWinnerAnnouncement = "The computer is the overall winner!";
        }
        else {
            overallWinnerAnnouncement = "You both have the the same overall score. Care for a rematch?";
        }
        console.log(overallWinnerAnnouncement);
        return;
    }
};

function handleClick(event) {
    let input = event.target.id;
    console.log("target " + input);
    playRound(input, getComputerChoice());
    round++;
    announceWinner();
    if (round == 5) {
        choices.removeEventListener('click', handleClick);
        console.log("END OF GAME")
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


playGame();

//announceWinner();