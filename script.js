// ==========================
// DOM ELEMENTS
// ==========================

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const gameTab = document.getElementById("gameTab");
const scoreTab = document.getElementById("scoreTab");

const gameSection = document.getElementById("gameSection");
const scoreSection = document.getElementById("scoreSection");

const pvpBtn = document.getElementById("pvpBtn");
const aiBtn = document.getElementById("aiBtn");

const newGameBtn = document.getElementById("newGame");
const resetBtn = document.getElementById("resetGame");
const clearScoresBtn = document.getElementById("clearScores");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const drawScore = document.getElementById("drawScore");

const miniX = document.getElementById("miniX");
const miniO = document.getElementById("miniO");
const miniDraw = document.getElementById("miniDraw");

const winnerHistory = document.getElementById("winnerHistory");

// ==========================
// GAME VARIABLES
// ==========================

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameRunning = true;
let aiMode = false;

let xWins = 0;
let oWins = 0;
let draws = 0;

// ==========================
// WIN PATTERNS
// ==========================

const patterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],

  [0,3,6],
  [1,4,7],
  [2,5,8],

  [0,4,8],
  [2,4,6]
];

// ==========================
// CELL CLICK
// ==========================

cells.forEach(cell => {

  cell.addEventListener("click", () => {

    const index = Number(cell.dataset.index);

    if (!gameRunning) return;
    if (board[index] !== "") return;

    playMove(index, currentPlayer);

    if (gameRunning && aiMode && currentPlayer === "O") {

      setTimeout(aiMove, 500);

    }

  });

});

// ==========================
// PLAY MOVE
// ==========================

function playMove(index, symbol) {

  board[index] = symbol;
  cells[index].textContent = symbol;

  if (checkWinner(symbol)) {

    gameRunning = false;

    statusText.textContent = `🎉 Player ${symbol} Wins!`;

    winnerHistory.textContent =
      `Player ${symbol} won the most recent match.`;

    if (symbol === "X") {

      xWins++;

    } else {

      oWins++;

    }

    updateScores();

    return;

  }

  if (!board.includes("")) {

    gameRunning = false;

    draws++;

    statusText.textContent = "🤝 It's a Draw!";

    winnerHistory.textContent =
      "The previous game ended in a draw.";

    updateScores();

    return;

  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  statusText.textContent =
    `Player ${currentPlayer}'s Turn`;

}

// ==========================
// AI MOVE
// ==========================

function aiMove() {

  let empty = [];

  board.forEach((value, index) => {

    if (value === "") {

      empty.push(index);

    }

  });

  if (empty.length === 0) return;

  const random =
    empty[Math.floor(Math.random() * empty.length)];

  playMove(random, "O");

}

// ==========================
// WIN CHECK
// ==========================

function checkWinner(player) {

  return patterns.some(pattern => {

    return pattern.every(index => board[index] === player);

  });

}

// ==========================
// UPDATE SCORES
// ==========================

function updateScores() {

  scoreX.textContent = xWins;
  scoreO.textContent = oWins;
  drawScore.textContent = draws;

  miniX.textContent = xWins;
  miniO.textContent = oWins;
  miniDraw.textContent = draws;

}

// ==========================
// RESET BOARD
// ==========================

function resetBoard() {

  board = ["","","","","","","","",""];

  cells.forEach(cell => {

    cell.textContent = "";

  });

  currentPlayer = "X";
  gameRunning = true;

  statusText.textContent =
    "Player X's Turn";

}

// ==========================
// CLEAR ALL SCORES
// ==========================

function clearScores() {

  xWins = 0;
  oWins = 0;
  draws = 0;

  updateScores();

  winnerHistory.textContent =
    "No games played yet.";

}

// ==========================
// BUTTON EVENTS
// ==========================

newGameBtn.addEventListener("click", resetBoard);

resetBtn.addEventListener("click", resetBoard);

clearScoresBtn.addEventListener("click", () => {

  clearScores();
  resetBoard();

});

pvpBtn.addEventListener("click", () => {

  aiMode = false;

  resetBoard();

  statusText.textContent =
    "Player X's Turn";

});

aiBtn.addEventListener("click", () => {

  aiMode = true;

  resetBoard();

  statusText.textContent =
    "Player X's Turn";

});

// ==========================
// TAB SWITCHING
// ==========================

gameTab.addEventListener("click", () => {

  gameSection.style.display = "block";
  scoreSection.style.display = "none";

  gameTab.classList.add("active");
  scoreTab.classList.remove("active");

});

scoreTab.addEventListener("click", () => {

  gameSection.style.display = "none";
  scoreSection.style.display = "block";

  scoreTab.classList.add("active");
  gameTab.classList.remove("active");

});

// ==========================
// INITIALIZE
// ==========================

updateScores();
resetBoard();