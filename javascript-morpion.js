const cells = document.querySelectorAll(".cell");
const resetBtn = document.getElementById("btn-reset");
const resetScoreBtn = document.getElementById("btn-next");

let currentPlayer = "❌";
let board = Array(9).fill("");
let gameActive = true;

let scoreX = 0;
let scoreO = 0;

const winCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];
// --------------------
// CLIC SUR UNE CASE
// --------------------
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {

    if (!gameActive || board[index] !== "") return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    // VICTOIRE
    if (checkWin(index, currentPlayer)) {
      updateScore(currentPlayer);
      alert(currentPlayer + " a gagné 🎉");
      gameActive = false;
      return;
    }

    // MATCH NUL
    if (checkDraw()) {
      cells.forEach(cell => cell.classList.add("draw"));
      alert("Match nul 🤝");
      gameActive = false;
      return;
    }

    // CHANGEMENT DE JOUEUR
    currentPlayer = currentPlayer === "❌" ? "⭕" : "❌";
  });
});

// --------------------
// RESET PARTIE
// --------------------
resetBtn.addEventListener("click", resetGame);

function resetGame() {
  board.fill("");
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win", "draw");
  });
  currentPlayer = "❌";
  gameActive = true;
}

// --------------------
// RESET SCORES
// --------------------
resetScoreBtn.addEventListener("click", () => {
  scoreX = 0;
  scoreO = 0;
  document.getElementById("scoreX").textContent = 0;
  document.getElementById("scoreO").textContent = 0;
  resetGame();
});

// --------------------
// TEST VICTOIRE
// --------------------
function checkWin(lastIndex, player) {
  return winCombos.some(combo => {
    if (!combo.includes(lastIndex)) return false;

    const win = combo.every(i => board[i] === player);
    if (win) combo.forEach(i => cells[i].classList.add("win"));

    return win;
  });
}

// --------------------
// TEST MATCH NUL
// --------------------
function checkDraw() {
  return board.every(cell => cell !== "");
}

// --------------------
// SCORE
// --------------------
function updateScore(player) {
  if (player === "❌") {
    scoreX++;
    document.getElementById("scoreX").textContent = scoreX;
  } else {
    scoreO++;
    document.getElementById("scoreO").textContent = scoreO;
  }
}