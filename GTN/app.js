// Generate a number between 1 and 10
let target = Math.floor(Math.random() * 100) + 1;
let attemptsLeft = 10;

// Called when Start button is clicked
function startGame() {
  window.location.href = "game.html";
}

// Called when Guess button is clicked
function checkGuess() {
  let guess = parseInt(document.getElementById("guessInput").value);
  let message = document.getElementById("message");
  let attemptsDisplay = document.getElementById("attemptsLeft");

  if (isNaN(guess) || guess < 1 || guess > 100) {
    message.textContent = "Please enter a number between 1 and 100.";
    return;
  }

  attemptsLeft--;
  attemptsDisplay.textContent = attemptsLeft;

  if (guess === target) {
    window.location.href = "won.html";
  } else if (attemptsLeft === 0) {
    window.location.href = "lose.html";
  } else if (guess < target) {
    message.textContent = "Too low! Try again.";
  } else {
    message.textContent = "Too high! Try again.";
  }
}
