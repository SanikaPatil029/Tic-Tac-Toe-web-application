let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameOver = false;
let aiMode = true; 

const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    const index = cell.getAttribute("data-index");
    if (board[index] === "" && !isGameOver) {
      makeMove(index, currentPlayer);
      if (aiMode && !isGameOver && currentPlayer === "O") {
        setTimeout(aiMove, 500); 
      }
    }
  });
});

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  if (checkWin(player)) {
    status.textContent = `Player ${player} wins!`;
    isGameOver = true;
  } else if (board.every(cell => cell !== "")) {
    status.textContent = "It's a draw!";
    isGameOver = true;
  } else {
    currentPlayer = player === "X" ? "O" : "X";
    status.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWin(player) {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
  ];
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === player)
  );
}

function aiMove() {
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      makeMove(i, "O");
      break;
    }
  }
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  isGameOver = false;
  status.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(cell => (cell.textContent = ""));
}
