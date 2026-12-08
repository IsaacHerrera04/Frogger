// frog.js
// The player. It moves on the grid one tile per key press.
// It keeps its position in TILES (col, row) and converts it to
// PIXELS (x, y) so Kontra knows where to draw it.

const { Sprite } = kontra;

function createFrog(image) {
  const frog = Sprite({
    image: image,
    col: START_COL,               // position on the grid
    row: START_ROW,
    x: START_COL * TILE_SIZE,     // position on the canvas (pixels)
    y: START_ROW * TILE_SIZE,

    // Copies the grid position (col, row) into pixels (x, y).
    updatePixelPosition() {
      this.x = this.col * TILE_SIZE;
      this.y = this.row * TILE_SIZE;
    },

    // Sends the frog back to the start (bottom grass, middle column).
    resetPosition() {
      this.col = START_COL;
      this.row = START_ROW;
      this.updatePixelPosition();
    },

    // Moves the frog one tile. dCol / dRow are -1, 0 or 1.
    // If the jump would leave the board, the frog stays where it is.
    jump(dCol, dRow) {
      const newCol = this.col + dCol;
      const newRow = this.row + dRow;
      if (newCol < 0 || newCol >= COLS || newRow < 0 || newRow >= ROWS) {
        return;
      }
      this.col = newCol;
      this.row = newRow;
      this.updatePixelPosition();
    },

    // Called every frame from main.js.
    update() {
      // First read ALL four keys, so justPressed() updates the memory
      // of every key in every frame...
      const up = justPressed('arrowup');
      const down = justPressed('arrowdown');
      const left = justPressed('arrowleft');
      const right = justPressed('arrowright');

      // ...then do at most ONE jump per frame.
      if (up) this.jump(0, -1);
      else if (down) this.jump(0, 1);
      else if (left) this.jump(-1, 0);
      else if (right) this.jump(1, 0);
    }
  });

  return frog;
}
