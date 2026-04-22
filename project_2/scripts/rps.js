const rpsButtons = document.querySelectorAll("button[data-move]");
const roundResult = document.getElementById("round-result");
const winsCountText = document.getElementById("wins-count");
const lossesCountText = document.getElementById("losses-count");
const tiesCountText = document.getElementById("ties-count");
const currentStreakText = document.getElementById("current-streak");

let wins = 0;
let losses = 0;
let ties = 0;
let currentWinStreak = 0;
const moves = ["rock", "paper", "scissors"];

function pickComputerMove() {
  const index = Math.floor(Math.random() * moves.length);
  return moves[index];
}

function getOutcome(playerMove, computerMove) {
  if (playerMove === computerMove) {
    return "tie";
  }
  if (
    (playerMove === "rock" && computerMove === "scissors") ||
    (playerMove === "paper" && computerMove === "rock") ||
    (playerMove === "scissors" && computerMove === "paper")
  ) {
    return "win";
  }
  return "lose";
}

for (const button of rpsButtons) {
  button.addEventListener("click", function () {
    const playerMove = button.getAttribute("data-move");
    const computerMove = pickComputerMove();
    const outcome = getOutcome(playerMove, computerMove);

    if (outcome === "win") {
      wins += 1;
      currentWinStreak += 1;
      setHighScore("rps", currentWinStreak);
    } else if (outcome === "lose") {
      losses += 1;
      currentWinStreak = 0;
    } else {
      ties += 1;
      currentWinStreak = 0;
    }

    roundResult.textContent = "You chose " + playerMove + ", computer chose " + computerMove + ". Result: " + outcome + ".";
    winsCountText.textContent = "Wins: " + wins;
    lossesCountText.textContent = "Losses: " + losses;
    tiesCountText.textContent = "Ties: " + ties;
    currentStreakText.textContent = "Current Win Streak: " + currentWinStreak;
    renderBestScore("rps");
  });
}

renderBestScore("rps");