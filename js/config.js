// config.js  (game constants)
// The board is a grid of square tiles.

const TILE_SIZE = 64;              // size of one tile in pixels
const COLS = 12;                   // tiles per row
const ROWS = 6;                    // number of rows

const CANVAS_WIDTH = COLS * TILE_SIZE;   // 12 * 64 = 768 px
const CANVAS_HEIGHT = ROWS * TILE_SIZE;  //  6 * 64 = 384 px

// Which row is which (row 0 is the top of the screen).
const GOAL_ROW = 0;          // top grass: the frog wants to reach it
const START_ROW = ROWS - 1;  // bottom grass: where the frog starts (row 5)
const START_COL = Math.floor(COLS / 2);  // middle column: where the frog starts (col 6)

// Game rules
const START_LIVES = 3;
const POINTS_PER_CROSSING = 100;

// Every time the frog reaches the goal the level goes up and the cars
// get 20% faster than their base speed, up to 3 times the base speed.
//   level 1 -> x1.0, level 2 -> x1.2, level 3 -> x1.4 ... max x3.0
const SPEED_INCREASE = 0.2;
const MAX_SPEED_MULTIPLIER = 3;

// Colors used to draw the world
const COLORS = {
  grass: '#4caf50',
  grassDark: '#388e3c',
  road: '#333333',
  laneLine: '#f5f5f5',
  roadEdge: '#ffeb3b'
};

// Cars are 1.5 tiles long and 1 tile tall.
const CAR_WIDTH = TILE_SIZE * 1.5;   // 96 px

// How many pixels the frog's hitbox is shrunk on each side,
// so a car that only touches the frog's toes does not count as a hit.
const HIT_MARGIN = 12;

// The 4 road lanes.
//   row       -> which grid row the lane uses
//   direction -> 1 = cars go right, -1 = cars go left
//   speed     -> pixels per frame
//   cars      -> how many cars drive in this lane
//   color     -> body color of the cars in this lane
const LANES = [
  { row: 1, direction: -1, speed: 2.0, cars: 3, color: '#e53935' },
  { row: 2, direction:  1, speed: 1.5, cars: 2, color: '#1e88e5' },
  { row: 3, direction: -1, speed: 2.5, cars: 3, color: '#fb8c00' },
  { row: 4, direction:  1, speed: 1.0, cars: 2, color: '#8e24aa' }
];
