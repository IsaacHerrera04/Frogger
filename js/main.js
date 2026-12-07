// main.js
// Entry point: starts Kontra, holds the game state and runs
// the game loop (update + render, about 60 times per second).

// Take the functions we need out of the global "kontra" object.
const { init, GameLoop } = kontra;

// Set the canvas size BEFORE initializing Kontra.
const canvasElement = document.getElementById('gameCanvas');
canvasElement.width = CANVAS_WIDTH;
canvasElement.height = CANVAS_HEIGHT;

// init() connects Kontra to our canvas and gives us its 2D context.
const { canvas, context } = init('gameCanvas');

let score = 0;
let lives = START_LIVES;

// HUD (score and lives above the canvas)
const hudElement = document.getElementById('hud');

function updateHUD() {
  hudElement.textContent = `SCORE: ${score} | LIVES: ${lives}`;
}

const loop = GameLoop({
  // update(): game logic (movement, collisions...)
  update() {
  },

  // render(): draws everything. Kontra clears the canvas before each call.
  render() {
    drawWorld(context);
  }
});

updateHUD();
loop.start();
