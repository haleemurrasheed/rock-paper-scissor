//1)Create a new function named getComputerChoice.

function getComputerChoice() {
    let choices = ["Rock", "Paper", "Scissor"]
    let rn = Math.floor(Math.random() * choices.length);
    return choices[rn];
}
//console.log(getComputerChoice())

getHumanChoice = () => {
    let userInput = prompt("Choose Rock, Paper or Scissor.....").toLowerCase();
    return userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
};
//console.log(getHumanChoice())

/**
 * The main function to run the entire 5-round game.
 */
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    const NUM_ROUNDS = 5;

    playRound = (humanChoice, computerChoice) => {
        console.log(`\nYour selection: ${humanChoice}. Computer selection: ${computerChoice}.`);

        if (humanChoice === computerChoice) {
            console.log("It's a tie! Both chose ${humanChoice}." );
            return;
        } else if ((humanChoice === "Rock" && computerChoice === "Scissor") ||
            (humanChoice === "Paper" && computerChoice === "Rock") ||
            (humanChoice === "Scissor" && computerChoice === "Paper")) {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
        } else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
        }
         console.log(`You: ${humanScore} - Computer: ${computerScore}`);
    };

    // --- Start of the 5-Round Game ---
    console.log("-----------------------------------------");
    console.log("         ROCK, PAPER, SCISSORS!          ");
    console.log(`           Best of ${NUM_ROUNDS} Rounds   `);
    console.log("-----------------------------------------");

    // Use a for loop to run the game for the specified number of rounds
    for (let i = 1; i <= NUM_ROUNDS; i++) {
        console.log(`\n*** ROUND ${i} of ${NUM_ROUNDS} ***`);

        // Call the choice functions every iteration to get fresh input/selection
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        // Play the round with the new selections
        playRound(humanSelection, computerSelection);
    }

    // --- Final Winner Declaration ---
    console.log("\n=========================================");
    console.log("            GAME OVER - FINAL SCORE      ");
    console.log("=========================================");
    console.log(`You: ${humanScore} | Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("CONGRATULATIONS! You are the overall winner!");
    } else if (computerScore > humanScore) {
        console.log("TOUGH LUCK! The computer wins the game.");
    } else {
        console.log("IT'S A DRAW! You are equally matched.");
    }
    console.log("=========================================");
}

// Execute the main function to start the game
playGame();
   