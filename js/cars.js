// cars.js
// The cars: they drive along their lane and, when they leave the
// screen on one side, they come back on the other side.
// Note: Sprite is NOT taken from kontra here because frog.js already
// declared it (declaring it twice would be an error).

// The distance a car travels before it comes back to where it started:
// the whole canvas plus one car length (so it fully leaves the screen).
const TRACK_LENGTH = CANVAS_WIDTH + CAR_WIDTH;

// Creates ONE car for the given lane, starting at pixel x.
function createCar(lane, image, x) {
  return Sprite({
    image: image,
    x: x,
    y: lane.row * TILE_SIZE,
    baseDx: lane.speed * lane.direction,  // speed at level 1 (never changes)
    dx: lane.speed * lane.direction,      // current velocity: + goes right, - goes left

    update() {
      // advance() is a Kontra function: it adds dx to x (moves the car).
      this.advance();

      // Wrap around: when the car is completely off the screen,
      // move it one TRACK_LENGTH back so it appears on the other side.
      if (this.dx > 0 && this.x > CANVAS_WIDTH) {
        this.x -= TRACK_LENGTH;   // left the right side -> back to the left
      } else if (this.dx < 0 && this.x < -CAR_WIDTH) {
        this.x += TRACK_LENGTH;   // left the left side -> back to the right
      }
    }
  });
}

// Creates ALL the cars of ALL the lanes and returns them in one array.
// carImages[i] is the image for LANES[i].
function createCars(carImages) {
  const cars = [];

  LANES.forEach((lane, i) => {
    // Spread the cars of this lane evenly along the track.
    const spacing = TRACK_LENGTH / lane.cars;
    for (let n = 0; n < lane.cars; n++) {
      cars.push(createCar(lane, carImages[i], n * spacing));
    }
  });

  return cars;
}

// Changes the speed of every car.
// multiplier 1 = base speed, 1.2 = 20% faster, 2 = twice as fast...
// We always multiply baseDx (not dx), so the speed never grows by accident.
function setCarsSpeed(cars, multiplier) {
  cars.forEach((car) => {
    car.dx = car.baseDx * multiplier;
  });
}

// Returns true if the car is touching the frog.
function carHitsFrog(car, frog) {
  // Different row -> they can not touch.
  if (car.y !== frog.y) {
    return false;
  }

  // Same row: check if their horizontal ranges overlap.
  // The frog's range is made smaller by HIT_MARGIN on each side.
  const frogLeft = frog.x + HIT_MARGIN;
  const frogRight = frog.x + TILE_SIZE - HIT_MARGIN;
  const carLeft = car.x;
  const carRight = car.x + CAR_WIDTH;

  return carLeft < frogRight && carRight > frogLeft;
}
