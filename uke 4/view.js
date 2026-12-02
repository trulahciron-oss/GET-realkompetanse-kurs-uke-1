// VIEW
const emptySquare = `<div class="square"></div>`;
const playerSquare = `<div class="square player">🧭</div>`;


function updateView() {
  document.getElementById("app").innerHTML = /*HTML*/ `
    <main>
      <h1>Skattejakt</h1>
      <p>Finn den skjulte skatten ved å bevege deg rundt på brettet!</p>
      <div>${generateInformation()}</div>
      <div class="dpad">
        <button onclick="moveUp()">↑</button>
        <div class="dpad-middle">
          <button onclick="moveLeft()">←</button>
          <button onclick="moveDown()">↓</button>
          <button onclick="moveRight()">→</button>
        </div>
      </div>
      <button class="restart" onclick="startGame()">Nytt spill</button>
    </main>
  `;
}

function generateInformation() {
  return /*HTML*/ `
    <p>Antall trekk: ${moves}</p>
    <div class="board">${showBoard()}</div>
    <div class="status">${getStatusMessage()}</div>
  `;
}

function showBoard() {
  const before = drawPattern(playerIndex);
  const current = gameOver ? `<div class="square won">🧭💎</div>` : playerSquare;
  const after = drawPattern(boardSize - playerIndex - 1);

  return before + current + after;
}

function drawPattern(amount) {
  return emptySquare.repeat(amount);
}

function getStatusMessage() {
  if (gameOver) {
    return `Du fant skatten på ${moves} trekk!`;
  }
  if (moves >= maxMoves) {
    return `Du har brukt opp alle trekkene. Prøv igjen!`;
  }
  return "Finn skatten!";
}



