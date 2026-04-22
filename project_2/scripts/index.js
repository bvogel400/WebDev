const gamesJson = '[{"id":"rps","name":"Rock Paper Scissors"},{"id":"guess","name":"Guess the Number"},{"id":"memory","name":"Memory Match"}]';
const games = JSON.parse(gamesJson);

const playerForm = document.getElementById("player-form");
const playerNameInput = document.getElementById("player-name");
const gameSelect = document.getElementById("game-select");
const playerMessage = document.getElementById("player-message");
const currentPlayerText = document.getElementById("current-player");
const scoreList = document.getElementById("score-list");
const startLink = document.getElementById("start-link");

function renderCurrentPlayer() {
  const player = getPlayer();
  if (!player) {
    currentPlayerText.textContent = "No player saved yet.";
    return;
  }
  currentPlayerText.textContent = "Name: " + player.name + " | Selected Game: " + player.selectedGame;
  startLink.setAttribute("href", player.selectedGame);
}

function renderScores() {
  scoreList.innerHTML = "";
  for (const game of games) {
    const li = document.createElement("li");
    if (game.id === "guess") {
      const bestRound = getBestRoundAttempts();
      li.textContent = game.name + " Best round: " + (bestRound === null ? "-" : bestRound + " attempt(s)");
    } else if (game.id === "memory") {
      const bestRound = getMemoryBestRoundAttempts();
      li.textContent = game.name + " Best round: " + (bestRound === null ? "-" : bestRound + " attempt(s)");
    } else {
      li.textContent = game.name + ": " + getHighScore(game.id);
    }
    scoreList.appendChild(li);
  }
}

playerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const playerName = playerNameInput.value.trim();
  const selectedGame = gameSelect.value;

  if (playerName.length < 2) {
    playerMessage.textContent = "Name must be at least 2 characters.";
    return;
  }

  if (!selectedGame) {
    playerMessage.textContent = "Please select a game.";
    return;
  }

  savePlayer({
    name: playerName,
    selectedGame: selectedGame
  });

  playerMessage.textContent = "Player saved.";
  startLink.setAttribute("href", selectedGame);
  renderCurrentPlayer();
});

renderCurrentPlayer();
renderScores();