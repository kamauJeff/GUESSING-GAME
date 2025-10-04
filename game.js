// const feedback = document.getElementById("feedback");

// function showFeedback(message, type) {
//     feedback.textContent = message;
//     feedback.className = `message-box ${type}`;
    
// }

// Genarating a random number btwn 1-100
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let gameOver = true;

// get references to html elements
const guessInput = document.getElementById("guessInput");
const submitButton = document.getElementById("submitGuess");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attempts");
const restartButton = document.getElementById("restartGame");
const newGameButton = document.getElementById("newGameButton");

// function to start new game
function startNewGame(){
    secretNumber = Math.floor(Math.random() * 100)+1;
    attempts = 0;
    gameOver = false;
    feedback.textContent = "";
    feedback.className = "message-box";
    attemptsDisplay.textContent = "";
    guessInput.value = "";
    restartButton.style.display = "none";
    submitButton.disabled = false;
    guessInput.disabled = false;
}


// function to check the user's guess
function checkGuess() {
    if (gameOver) return;
    const guess = Number(guessInput.value);
    if (!guess || guess < 1 || guess >100){
        feedback.textContent = "Please enter a number between 1 and 100.";
        feedback.className = "message-box";
        return;
    }
    attempts++;
    attemptsDisplay.textContent = `Attempts: ${attempts}`;

    if (guess ===secretNumber){
        feedback.textContent = "You win";
        feedback.className = "message-box win";
        gameOver = true;
        restartButton.style.display = "inline-block";
        submitButton.disabled = true;
        guessInput.disabled = true;
        

    }else if (attempts >=10){
        feedback.textContent = `Game over! You've used all 10 attempts. The number was ${secretNumber}. `;
        feedback.className = "message-box high";
        gameOver = true;
    }else if (guess< secretNumber){
        feedback.textContent= "Too low!";
        feedback.className = "message-box low";

    }else {
        feedback.textContent = "Too high!";
        feedback.className = "message-box high";

    }
    guessInput.value="";
}
//  function to restart the game
function restartGame(){
    secretNumber = Math.floor(Math.random()* 100)+ 1;
    attempts = 0;
    gameOver = false;
    feedback.textContent = "";
    feedback.className = "message-box";
    attemptsDisplay.textContent = "";
    guessInput.value = "";
    restartButton.style.display = "none";
    startNewGame();

}
// event listeners
submitButton.addEventListener("click", checkGuess);
restartButton.addEventListener("click", restartGame);
newGameButton.addEventListener("click", restartGame);