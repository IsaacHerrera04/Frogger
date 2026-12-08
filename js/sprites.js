// sprites.js
// Creates the game images from SVG code (same technique used in class).

// Turns an SVG string into an <img> the canvas can draw.
// It returns a Promise because loading an image takes a moment.
function svgToImage(svgString) {
  return new Promise((resolve) => {
    const img = new Image();
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);  // temporary URL that points to the SVG
    img.onload = () => {
      URL.revokeObjectURL(url);             // free the temporary URL
      resolve(img);                         // the image is ready
    };
    img.src = url;                          // start loading
  });
}

// The frog seen from above, facing up.
// The drawing uses a 64x64 viewBox, and width/height = TILE_SIZE,
// so the image always fits exactly one tile.
function getFrogSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_SIZE}" height="${TILE_SIZE}" viewBox="0 0 64 64">
    <!-- back legs -->
    <path d="M18,40 L6,52 L10,58 L20,50 Z" fill="#558b2f" stroke="#1b5e20" stroke-width="2"/>
    <path d="M46,40 L58,52 L54,58 L44,50 Z" fill="#558b2f" stroke="#1b5e20" stroke-width="2"/>
    <!-- front legs -->
    <path d="M20,26 L10,18 L8,24 L18,32 Z" fill="#558b2f" stroke="#1b5e20" stroke-width="2"/>
    <path d="M44,26 L54,18 L56,24 L46,32 Z" fill="#558b2f" stroke="#1b5e20" stroke-width="2"/>
    <!-- body and head -->
    <ellipse cx="32" cy="38" rx="15" ry="17" fill="#c6ff00" stroke="#1b5e20" stroke-width="2"/>
    <circle cx="32" cy="22" r="12" fill="#c6ff00" stroke="#1b5e20" stroke-width="2"/>
    <!-- spots on the back -->
    <circle cx="27" cy="40" r="3" fill="#7cb342"/>
    <circle cx="37" cy="45" r="2.5" fill="#7cb342"/>
    <!-- eyes -->
    <circle cx="25" cy="14" r="5" fill="#ffffff" stroke="#1b5e20" stroke-width="1.5"/>
    <circle cx="39" cy="14" r="5" fill="#ffffff" stroke="#1b5e20" stroke-width="1.5"/>
    <circle cx="25" cy="13" r="2.5" fill="#111111"/>
    <circle cx="39" cy="13" r="2.5" fill="#111111"/>
  </svg>`;
}

// Returns a Promise with the frog image.
function createFrogImage() {
  return svgToImage(getFrogSVG());
}
