const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const guessResult = document.getElementById("guess-result");
const attemptCountText = document.getElementById("attempt-count");
const newRoundButton = document.getElementById("new-round");
const bestScoreText = document.getElementById("best-score");

let targetNumber = randomTarget();
let attempts = 0;

function randomTarget() {
  return Math.floor(Math.random() * 20) + 1;
}

function resetRound() {
  targetNumber = randomTarget();
  attempts = 0;
  guessResult.textContent = "New round started.";
  attemptCountText.textContent = "Attempts: 0";
  guessInput.value = "";
}

function renderBestRound() {
  const bestRound = getBestRoundAttempts();
  if (bestRound === null) {
    bestScoreText.textContent = "Best round: -";
    return;
  }
  bestScoreText.textContent = "Best round: " + bestRound + " attempt(s)";
}

guessForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const guess = Number(guessInput.value);

  if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
    guessResult.textContent = "Enter a whole number between 1 and 20.";
    return;
  }

  attempts += 1;
  attemptCountText.textContent = "Attempts: " + attempts;

  if (guess === targetNumber) {
    guessResult.textContent = "Correct in " + attempts + " attempt(s).";
    setBestRoundAttempts(attempts);
    renderBestRound();
    targetNumber = randomTarget();
    attempts = 0;
    attemptCountText.textContent = "Attempts: 0";
    guessInput.value = "";
    return;
  }

  if (guess < targetNumber) {
    guessResult.textContent = "Too low.";
  } else {
    guessResult.textContent = "Too high.";
  }
});

newRoundButton.addEventListener("click", resetRound);

renderBestRound();