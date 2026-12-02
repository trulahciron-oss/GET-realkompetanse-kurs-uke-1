// CONTROLLER
function applyMove(steps) {
  if (gameOver || moves >= maxMoves) {
    return;
  }
  playerIndex += steps;
  moves++;
  checkTreasure();
  updateView();
}

function moveRight() {
  if (!gameOver && playerIndex % rowSize !== rowSize - 1) {
    applyMove(1);
  }
}
function moveLeft() {
  if (!gameOver && playerIndex % rowSize !== 0) {
    applyMove(-1);
  }
}
function moveDown() {
  if (!gameOver && playerIndex + rowSize < boardSize) {
    applyMove(rowSize);
  }
}
function moveUp() {
  if (!gameOver && playerIndex - rowSize >= 0) {
    applyMove(-rowSize);
  }
}

function startGame() {
  playerIndex = 12;
  moves = 0;
  gameOver = false;
  treasureIndex = Math.floor(Math.random() * boardSize);
  if (treasureIndex === playerIndex) {
    treasureIndex = (treasureIndex + 1) % boardSize;
  }
  updateView();
}

function checkTreasure() {
  if (playerIndex === treasureIndex) {
    gameOver = true;
  }
}

startGame();
