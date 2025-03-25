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
}

function getHumanChoice() {
    let input = prompt("Rock, Paper, or Scissors?: ");
    let humanChoice = input.toLowerCase();
    return humanChoice;
}

function playRound(humanChoice, computerChoice) {
    let winnerAnnouncement;
    if (humanChoice == computerChoice) {
        winnerAnnouncement = "Tie! You both chose the same.";
        ++humanScore;
        ++computerScore;
    }
    else if (humanChoice == "rock") {
        if (computerChoice == "scissors") {
            winnerAnnouncement = "You win! Rock beats scissors!";
            ++humanScore;
        } 
        else if (computerChoice == "paper") {
            winnerAnnouncement = "You lose! Rock loses to paper.";
            ++computerScore;
        } 
        
        
    }
    else if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            winnerAnnouncement = "You win! Paper beats rock!";
            ++humanScore;
        } 
        else if (computerChoice == "scissors") {
            winnerAnnouncement = "You lose! Paper loses to scissors.";
            ++computerScore;
        } 
    }
    else if (humanChoice == "scissors") {
        if (computerChoice == "paper") {
            winnerAnnouncement = "You win! Scissors beats paper!";
            ++humanScore;
        } 
        else if (computerChoice == "rock") {
            winnerAnnouncement = "You lose! Scissors loses to rock.";
            ++computerScore;
        } 
    }

    console.log(winnerAnnouncement);
    console.log("Score: Human - " + humanScore + " | Computer - " + computerScore);
    return;
    
}

function playGame() {
    let overallWinnerAnnouncement;
    console.log("==== ROUND 1 ====")
    playRound(getHumanChoice(), getComputerChoice());
    console.log("==== ROUND 2 ====")
    playRound(getHumanChoice(), getComputerChoice());
    console.log("==== ROUND 3 ====")
    playRound(getHumanChoice(), getComputerChoice());
    console.log("==== ROUND 4 ====")
    playRound(getHumanChoice(), getComputerChoice());
    console.log("==== ROUND 5 ====")
    playRound(getHumanChoice(), getComputerChoice());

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

let humanScore = 0;
let computerScore = 0;

playGame();