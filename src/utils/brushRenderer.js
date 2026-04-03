/**
 * Renders a single mutated brush stroke onto the working canvas context.
 * It uses the Target Image's exact pixel shade and the Sobel angles mapping
 * while incorporating UI-bound chaotic variance to generate organic texture.
 *
 * @param {CanvasRenderingContext2D} ctx - Working canvas 2D context.
 * @param {number} x - Brush center X coordinate.
 * @param {number} y - Brush center Y coordinate.
 * @param {Uint8ClampedArray} targetData - Grayscale Image Pixel Array.
 * @param {Float32Array} angleMap - Directional Sobel Array mapped in degrees.
 * @param {number} width - Base image width explicitly needed for index bounding.
 * @param {Object} config - The global Vue configuration boundaries.
 * @param {HTMLImageElement} brushImage - The optionally cached organic brush png asset.
 * @param {number} phaseScaleLimit - Scale multiplier from the current generation phase.
 */

// Persistent Memory Pool handling off-screen compositing without runtime allocation thrashing
let globalTintCanvas = null;
let globalTintCtx = null;

const pullTintMask = (brushWidth, brushHeight) => {
    if (!globalTintCanvas) {
       globalTintCanvas = document.createElement('canvas');
       globalTintCtx = globalTintCanvas.getContext('2d');
    }
    // Dynamically expand memory pool bounds if strokes surpass logic gracefully
    if (globalTintCanvas.width < brushWidth || globalTintCanvas.height < brushHeight) {
       globalTintCanvas.width = Math.max(100, brushWidth * 1.5);
       globalTintCanvas.height = Math.max(100, brushHeight * 1.5);
    }
    return { tb: globalTintCanvas, tx: globalTintCtx };
}

export const drawBrushStroke = (ctx, x, y, targetData, angleMap, width, config, brushImage = null, phaseScaleLimit = 1) => {
  // Ensure we are mapping correctly to the image's mathematical grid natively
  const safeX = Math.floor(Math.max(0, Math.min(width - 1, x)));
  const nativeIndex = Math.floor(y) * width + safeX;
  
  // Hard cap to completely prevent memory leaks natively
  const maxIndex = (targetData.length / 4) - 1;
  const safeIndex = Math.max(0, Math.min(maxIndex, nativeIndex));

  // Extract perfect shade (R channel)
  const targetShade = targetData[safeIndex * 4]; 
  const nativeAngle = angleMap[safeIndex] || 0;

  // Base setup explicitly scaled by Phase Limits iteratively
  // Standard scale @ 6x18 px, Phase 1 scale @ massive 90x270 px
  let brushWidth = 6 * phaseScaleLimit;
  let brushHeight = 18 * phaseScaleLimit;

  // Optional: additional size mutation gate (sizeMutationChance slider)
  if (Math.random() < ((config.sizeMutationChance ?? 5) / 100)) {
    const variancePercentage = config.brushSizeVar / 100;
    const varFactor = (Math.random() * 2 - 1) * variancePercentage;
    brushWidth += brushWidth * varFactor;
    brushHeight += brushHeight * varFactor;
  }

  // Resolving geometry constraint parameters smoothly
  const angleRad = nativeAngle * (Math.PI / 180);

  // Structural isolated execution scope mapping to API
  ctx.save();
  ctx.translate(x, y); // Repositions core [0,0] grid over the specific point physically
  ctx.rotate(angleRad); // Angles the coordinate grid bounds
  
  if (brushImage) {
     const { tb, tx } = pullTintMask(brushWidth, brushHeight);
     
     // Wipe recycled pool exactly around active brush scope bounding box
     tx.clearRect(0, 0, brushWidth, brushHeight);
     
     // Trace structural Alpha transparency of native original brush image
     tx.globalCompositeOperation = 'source-over';
     tx.drawImage(brushImage, 0, 0, brushWidth, brushHeight);
     
     // Intercept source pixels matching perfectly the strict local mathematical Gray pixel map 
     tx.globalCompositeOperation = 'source-in';
     tx.fillStyle = `rgb(${targetShade}, ${targetShade}, ${targetShade})`;
     tx.fillRect(0, 0, brushWidth, brushHeight);
     
     // Output composited stroke back to main runtime renderer centrally aligned natively
     ctx.drawImage(tb, 0, 0, brushWidth, brushHeight, -brushWidth / 2, -brushHeight / 2, brushWidth, brushHeight);
  } else {
     // Legacy Rectangular Geometry Block mapping constraint (failsafe rendering)
     ctx.fillStyle = `rgb(${targetShade}, ${targetShade}, ${targetShade})`;
     ctx.fillRect(-brushWidth / 2, -brushHeight / 2, brushWidth, brushHeight);
  }

  ctx.restore();
};
