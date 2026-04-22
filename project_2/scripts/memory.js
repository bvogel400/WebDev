const memoryBoard = document.getElementById("memory-board");
const memoryStatus = document.getElementById("memory-status");
const turnCountText = document.getElementById("turn-count");
const resetMemoryButton = document.getElementById("reset-memory");
const bestScoreText = document.getElementById("best-score");

const symbols = ["A", "B", "C", "D"];

let cards = [];
let selectedCards = [];
let lockBoard = false;
let matches = 0;
let turns = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
}

function createDeck() {
  const values = symbols.concat(symbols);
  shuffle(values);
  return values.map(function (value, index) {
    return {
      id: index,
      value: value,
      matched: false
    };
  });
}

function renderBoard() {
  memoryBoard.innerHTML = "";
  for (const card of cards) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("data-id", String(card.id));
    button.textContent = card.matched || selectedCards.includes(card.id) ? card.value : "?";
    button.disabled = card.matched;
    button.addEventListener("click", onCardClick);
    memoryBoard.appendChild(button);
  }
}

function updateStatus() {
  memoryStatus.textContent = "Matches: " + matches;
  turnCountText.textContent = "Turns: " + turns;
}

function renderBestRound() {
  const bestRound = getMemoryBestRoundAttempts();
  if (bestRound === null) {
    bestScoreText.textContent = "Best round: -";
    return;
  }
  bestScoreText.textContent = "Best round: " + bestRound + " attempt(s)";
}

function completeGame() {
  memoryStatus.textContent = "All pairs found in " + turns + " attempt(s).";
  setMemoryBestRoundAttempts(turns);
  renderBestRound();
}

function onCardClick(event) {
  if (lockBoard) {
    return;
  }

  const cardId = Number(event.currentTarget.getAttribute("data-id"));
  if (selectedCards.includes(cardId)) {
    return;
  }

  selectedCards.push(cardId);
  renderBoard();

  if (selectedCards.length < 2) {
    return;
  }

  turns += 1;
  const first = cards.find(function (card) {
    return card.id === selectedCards[0];
  });
  const second = cards.find(function (card) {
    return card.id === selectedCards[1];
  });

  if (first.value === second.value) {
    first.matched = true;
    second.matched = true;
    matches += 1;
    selectedCards = [];
    renderBoard();
    updateStatus();
    if (matches === symbols.length) {
      completeGame();
    }
    return;
  }

  lockBoard = true;
  setTimeout(function () {
    selectedCards = [];
    lockBoard = false;
    renderBoard();
    updateStatus();
  }, 700);
}

function setupGame() {
  cards = createDeck();
  selectedCards = [];
  lockBoard = false;
  matches = 0;
  turns = 0;
  renderBoard();
  updateStatus();
  renderBestRound();
}

resetMemoryButton.addEventListener("click", setupGame);

setupGame();