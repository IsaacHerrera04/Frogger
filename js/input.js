// input.js
// Kontra's keyPressed() only tells if a key is DOWN
// right now, so holding a key would be "true" for many frames in a row.
// justPressed() returns true only on the first frame of each press.

const { keyPressed } = kontra;

// For each key, if it was down in the previous frame.
// Example: { arrowup: true, arrowleft: false }
const previousKeys = {};

// Returns true only when the key goes from "not pressed" to "pressed".
// IMPORTANT: call it once per frame for every key you care about,
// so previousKeys always stays up to date.
function justPressed(key) {
  const isDown = keyPressed(key);           // is it down in THIS frame?
  const wasDown = previousKeys[key] === true; // was it down in the LAST frame?
  previousKeys[key] = isDown;               // save it for the next frame
  return isDown && !wasDown;
}

// Stop the arrow keys from scrolling the page while playing.
window.addEventListener('keydown', (event) => {
  if (event.key.startsWith('Arrow')) {
    event.preventDefault();
  }
});
