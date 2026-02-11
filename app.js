const boardElement = document.getElementById("board");
const statusText = document.getElementById("status-text");
const statusBadge = document.getElementById("status-badge");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const scoreDraw = document.getElementById("score-draw");
const resetGameButton = document.getElementById("reset-game");
const resetScoreButton = document.getElementById("reset-score");

const WINNING_COMBOS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const state = {
  board: Array(9).fill(""),
  currentPlayer: "X",
  isGameOver: false,
  scores: {
    X: 0,
    O: 0,
    draw: 0,
  },
};

const updateStatus = (message, badge) => {
  statusText.textContent = message;
  statusBadge.textContent = badge;
};

const setButtonsDisabled = (disabled) => {
  boardElement.querySelectorAll(".cell").forEach((cell) => {
    cell.disabled = disabled;
  });
};

const updateScoreboard = () => {
  scoreX.textContent = state.scores.X;
  scoreO.textContent = state.scores.O;
  scoreDraw.textContent = state.scores.draw;
};

const checkWinner = () => {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (
      state.board[a] &&
      state.board[a] === state.board[b] &&
      state.board[a] === state.board[c]
    ) {
      return combo;
    }
  }
  return null;
};

const handleWin = (combo) => {
  combo.forEach((index) => {
    const cell = boardElement.querySelector(`[data-index="${index}"]`);
    cell.classList.add("cell--winner");
  });
  state.isGameOver = true;
  state.scores[state.currentPlayer] += 1;
  updateScoreboard();
  updateStatus(`Player ${state.currentPlayer} wins!`, state.currentPlayer);
  setButtonsDisabled(true);
};

const handleDraw = () => {
  state.isGameOver = true;
  state.scores.draw += 1;
  updateScoreboard();
  updateStatus("It's a draw!", "=");
  setButtonsDisabled(true);
};

const handleMove = (event) => {
  const cell = event.target.closest(".cell");
  if (!cell || state.isGameOver) {
    return;
  }

  const index = Number(cell.dataset.index);
  if (state.board[index]) {
    return;
  }

  state.board[index] = state.currentPlayer;
  cell.textContent = state.currentPlayer;
  cell.setAttribute("aria-label", `Cell ${index + 1}, ${state.currentPlayer}`);

  const winningCombo = checkWinner();
  if (winningCombo) {
    handleWin(winningCombo);
    return;
  }

  if (state.board.every((value) => value)) {
    handleDraw();
    return;
  }

  state.currentPlayer = state.currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${state.currentPlayer}'s turn`, state.currentPlayer);
};

const resetBoard = () => {
  state.board = Array(9).fill("");
  state.isGameOver = false;
  state.currentPlayer = "X";
  boardElement.querySelectorAll(".cell").forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("cell--winner");
    cell.disabled = false;
  });
  updateStatus("Player X's turn", "X");
};

const resetScores = () => {
  state.scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  resetBoard();
};

boardElement.addEventListener("click", handleMove);
resetGameButton.addEventListener("click", resetBoard);
resetScoreButton.addEventListener("click", resetScores);

updateScoreboard();
updateStatus("Player X's turn", "X");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js");
  });
}
