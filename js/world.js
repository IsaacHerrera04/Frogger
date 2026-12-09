// world.js
// Draws the background: the grass at the top and bottom and the
// road with its lanes. 

// Draws one row of grass with a checkered pattern so it looks nicer.
function drawGrassRow(ctx, row) {
  const y = row * TILE_SIZE;
  for (let col = 0; col < COLS; col++) {
    // Alternate between two greens
    ctx.fillStyle = (col + row) % 2 === 0 ? COLORS.grass : COLORS.grassDark;
    ctx.fillRect(col * TILE_SIZE, y, TILE_SIZE, TILE_SIZE);
  }
}

// Draws the road: a gray block covering all the lanes,
// yellow lines at its edges and dashed white lines between lanes.
function drawRoad(ctx) {
  const firstRow = LANES[0].row;                  // first lane row (1)
  const lastRow = LANES[LANES.length - 1].row;    // last lane row (4)
  const top = firstRow * TILE_SIZE;
  const bottom = (lastRow + 1) * TILE_SIZE;

  // Asphalt
  ctx.fillStyle = COLORS.road;
  ctx.fillRect(0, top, CANVAS_WIDTH, bottom - top);

  // Solid yellow lines at the top and bottom edges of the road
  ctx.fillStyle = COLORS.roadEdge;
  ctx.fillRect(0, top, CANVAS_WIDTH, 3);
  ctx.fillRect(0, bottom - 3, CANVAS_WIDTH, 3);

  // Dashed white lines between lanes
  ctx.strokeStyle = COLORS.laneLine;
  ctx.lineWidth = 2;
  ctx.setLineDash([20, 15]);   // 20 px line, 15 px gap
  for (let row = firstRow + 1; row <= lastRow; row++) {
    const y = row * TILE_SIZE;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }
  ctx.setLineDash([]);         // turn dashes off so other drawings are not affected
}

// Draws the whole background. main.js calls it once per frame.
function drawWorld(ctx) {
  drawGrassRow(ctx, GOAL_ROW);   // top grass (goal)
  drawRoad(ctx);                 // the lanes
  drawGrassRow(ctx, START_ROW);  // bottom grass (start)
}

// Draws a dark layer over the whole game with a title and a subtitle.
// Used for the GAME OVER screen (same idea as the overlay in class).
function drawOverlay(ctx, title, subtitle, color) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';   // black, 75% opaque
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.textAlign = 'center';                // x is the CENTER of the text

  ctx.fillStyle = color;
  ctx.font = 'bold 40px "Courier New", monospace';
  ctx.fillText(title, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 15);

  ctx.fillStyle = '#ffffff';
  ctx.font = '20px "Courier New", monospace';
  ctx.fillText(subtitle, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 25);
}
