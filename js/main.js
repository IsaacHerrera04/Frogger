// main.js
// Entry point: starts Kontra, holds the game state and runs
// the game loop (update + render, about 60 times per second).

// Take the functions we need out of the global "kontra" object.
const { init, GameLoop, initKeys } = kontra;

// Set the canvas size BEFORE initializing Kontra.
const canvasElement = document.getElementById('gameCanvas');
canvasElement.width = CANVAS_WIDTH;
canvasElement.height = CANVAS_HEIGHT;

// init() connects Kontra to our canvas and gives us its 2D context.
const { canvas, context } = init('gameCanvas');

// Start listening to the keyboard (needed for keyPressed()).
initKeys();

let score = 0;
let lives = START_LIVES;
let gameState = 'PLAYING';   // 'PLAYING' or 'GAMEOVER'

// HUD (score and lives above the canvas)
const hudElement = document.getElementById('hud');

function updateHUD() {
  hudElement.textContent = `SCORE: ${score} | LIVES: ${lives}`;
}

// The images take a moment to load, so the game starts only when
// ALL of them are ready. Promise.all waits for both promises and
// gives us their results in the same order: [frogImage, carImages].
Promise.all([createFrogImage(), createCarImages()]).then(([frogImage, carImages]) => {
  const frog = createFrog(frogImage);
  const cars = createCars(carImages);

  // Puts everything back to the beginning (used by ENTER after GAME OVER).
  function startNewGame() {
    score = 0;
    lives = START_LIVES;
    gameState = 'PLAYING';
    frog.resetPosition();
    updateHUD();
  }

  // Called when a car hits the frog.
  function loseLife() {
    lives--;
    updateHUD();
    if (lives <= 0) {
      gameState = 'GAMEOVER';
    } else {
      frog.resetPosition();
    }
  }

  const loop = GameLoop({
    // update(): game logic (movement, collisions...)
    update() {
      // While the game is over, everything stays frozen and
      // we only wait for ENTER to play again.
      if (gameState === 'GAMEOVER') {
        if (justPressed('enter')) {
          startNewGame();
        }
        return;
      }

      frog.update();
      cars.forEach((car) => car.update());

      // Did the frog reach the top grass? +100 points and back to the start.
      if (frog.row === GOAL_ROW) {
        score += POINTS_PER_CROSSING;
        updateHUD();
        frog.resetPosition();
      }

      // Did any car hit the frog? (.some stops at the first true)
      if (cars.some((car) => carHitsFrog(car, frog))) {
        loseLife();
      }
    },

    // render(): draws everything. Kontra clears the canvas before each call.
    // Order matters: what is drawn last appears on top.
    render() {
      drawWorld(context);
      cars.forEach((car) => car.render());
      frog.render();

      if (gameState === 'GAMEOVER') {
        drawOverlay(context, 'GAME OVER', `Final score: ${score} - Press ENTER`, '#f44336');
      }
    }
  });

  updateHUD();
  loop.start();
});
