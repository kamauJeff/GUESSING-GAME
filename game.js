let guessLock = false;

// Genarating a random number btwn 1-100
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attemptsLeft = 10;
let previousGuess = null;
let score = 0;
let gameOver = true;

// get references to html elements
const guessInput = document.getElementById("guessInput");
const submitButton = document.getElementById("submitGuess");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attempts");
const restartButton = document.getElementById("restartGame");
const newGameButton = document.getElementById("newGameButton");
const scoreDisplay = document.getElementById('score');



window.onload = () => {
    guessInput.disabled = true;
submitButton.disabled = true;
}


// function to start new game
function startNewGame(){
    secretNumber = Math.floor(Math.random() * 100)+1;
    attemptsLeft = 10;
    gameOver = false;
    feedback.textContent = "";
    feedback.className = "message-box";
    attemptsDisplay.textContent = "";
    guessInput.value = "";
    restartButton.style.display = "none";
    submitButton.disabled = false;
    guessInput.disabled = false;
    previousGuess = null;
    guessInput.focus();
    scoreDisplay.textContent = "Score: 0";

}


// function to check the user's guess
function checkGuess() {
    if (gameOver || guessLock) return;

    guessLock = true;

    setTimeout(() => {
        guessLock = false;
    }, 100);
    attemptsLeft--;
    const guess= Number(guessInput.value);
    attemptsDisplay.textContent = `Attempts left: ${attemptsLeft}`;

    if (attemptsLeft <=0) {
        feedback.textContent = `Game Over! The number was ${secretNumber}.`;
        submitButton.disabled = true;
        guessInput.disabled = true;
        restartButton.style.display = "inline";
        return;
    }



    if (guess === secretNumber) {
        gameOver = true;
        submitButton.disabled = true;
        guessInput.disabled = true;
        restartButton.style.display = "inline";
        score = Math.round((attemptsLeft /10) * 100);
        feedback.textContent = `Correct! Your score: ${score}%`;
        scoreDisplay.textContent = `Score: ${score}%`;
     } else {
        let hint = guess > secretNumber ? "Too high!" : "Too low!";
        let proximity = "";

        if (previousGuess !==null){
           const prevDiff = Math.abs(previousGuess - secretNumber);
           const currentDiff = Math.abs(guess - secretNumber);

           if(currentDiff < prevDiff){
            proximity = "You're getting closer"
           } else if (currentDiff > prevDiff){
            proximity ="You're moving away!";
           } 
           }

        feedback.textContent = `${hint}${proximity ? ''+ proximity : '' } Attempts left: ${attemptsLeft}`;
        previousGuess = guess;
    }
}
//  function to restart the game
function restartGame(){
    secretNumber = Math.floor(Math.random()* 100)+ 1;
    attemptsLeft = 10;
    gameOver = false;
    previousGuess = null;
    score = 0;
    feedback.textContent = "";
    feedback.className = "message-box";
    attemptsDisplay.textContent = "";
    guessInput.value ="";
    restartButton.style.display = "none";
    guessInput.focus();
    scoreDisplay.textContent = "Score: 0";
    submitButton.disabled = false;
    guessInput.disabled = false;
}
// event listeners
submitButton.addEventListener("click", checkGuess);
restartButton.addEventListener("click", restartGame);
newGameButton.addEventListener("click", startNewGame);
guessInput.addEventListener("keydown", function(e){
  if (e.key === "Enter" && !submitButton.disabled){
    e.preventDefault();
    e.stopPropagation();
    checkGuess();
   }
});
