# Frog Crossing

A basic Frogger-style game made with JavaScript, [Kontra.js](https://straker.github.io/kontra/), the HTML Canvas and SVG graphics.

Help the frog cross the road from the bottom grass to the top grass without getting hit by a car.

## How to play

1. Open `index.html` in a web browser (no installation or server needed; Kontra is loaded from a CDN, so an internet connection is required).
2. Use the **arrow keys** to move. **One key press = one jump** of one tile.
3. After **Game Over**, press **ENTER** to play again.

## Rules

- You start with **3 lives**.
- If a car hits the frog, you **lose a life** and the frog goes back to the start.
- Each time the frog reaches the top grass you get **+100 points**, the **level** goes up and the cars become **20% faster** (up to 3 times their base speed).
- When you run out of lives the game is over.

