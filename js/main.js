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

// HUD (score and lives above the canvas)
const hudElement = document.getElementById('hud');

function updateHUD() {
  hudElement.textContent = `SCORE: ${score} | LIVES: ${lives}`;
}

// The frog image takes a moment to load, so the game starts
// only when it is ready (.then runs after the Promise resolves).
createFrogImage().then((frogImage) => {
  const frog = createFrog(frogImage);

  const loop = GameLoop({
    // update(): game logic (movement, collisions...)
    update() {
      frog.update();

      // Did the frog reach the top grass? +100 points and back to the start.
      if (frog.row === GOAL_ROW) {
        score += POINTS_PER_CROSSING;
        updateHUD();
        frog.resetPosition();
      }
    },

    // render(): draws everything. Kontra clears the canvas before each call.
    // Order matters: what is drawn last appears on top.
    render() {
      drawWorld(context);
      frog.render();
    }
  });

  updateHUD();
  loop.start();
});
