const GAME_KEYS = {
  rps: "rpsHighStreak",
  guess: "guessHighScore",
  memory: "memoryHighScore"
};

const GUESS_BEST_ROUND_KEY = "guessBestRoundAttempts";
const MEMORY_BEST_ROUND_KEY = "memoryBestRoundAttempts";

const GAME_LABELS = {
  rps: "Rock Paper Scissors",
  guess: "Guess the Number",
  memory: "Memory Match"
};

function getPlayer() {
  const raw = localStorage.getItem("gameHubPlayer");
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

function savePlayer(player) {
  localStorage.setItem("gameHubPlayer", JSON.stringify(player));
}

function getHighScore(gameId) {
  const key = GAME_KEYS[gameId];
  const value = Number(localStorage.getItem(key) || "0");
  return Number.isFinite(value) ? value : 0;
}

function setHighScore(gameId, score) {
  const key = GAME_KEYS[gameId];
  const previous = getHighScore(gameId);
  if (score > previous) {
    localStorage.setItem(key, String(score));
    return score;
  }
  return previous;
}

function getBestRoundAttempts() {
  const raw = localStorage.getItem(GUESS_BEST_ROUND_KEY);
  if (raw === null) {
    return null;
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) {
    return null;
  }
  return value;
}

function setBestRoundAttempts(attempts) {
  const previous = getBestRoundAttempts();
  if (previous === null || attempts < previous) {
    localStorage.setItem(GUESS_BEST_ROUND_KEY, String(attempts));
    return attempts;
  }
  return previous;
}

function getMemoryBestRoundAttempts() {
  const raw = localStorage.getItem(MEMORY_BEST_ROUND_KEY);
  if (raw === null) {
    return null;
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) {
    return null;
  }
  return value;
}

function setMemoryBestRoundAttempts(attempts) {
  const previous = getMemoryBestRoundAttempts();
  if (previous === null || attempts < previous) {
    localStorage.setItem(MEMORY_BEST_ROUND_KEY, String(attempts));
    return attempts;
  }
  return previous;
}

function welcomePlayer() {
  const slot = document.getElementById("welcome-player");
  if (!slot) {
    return;
  }
  const player = getPlayer();
  if (!player) {
    slot.textContent = "Player: Guest";
    return;
  }
  slot.textContent = "Player: " + player.name;
}

function renderBestScore(gameId) {
  const best = document.getElementById("best-score");
  if (!best) {
    return;
  }
  best.textContent = "High Score: " + getHighScore(gameId);
}

welcomePlayer();