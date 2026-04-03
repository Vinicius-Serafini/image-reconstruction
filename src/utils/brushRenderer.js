/**
 * Renders a single mutated brush stroke onto the working canvas context.
 * It uses the Target Image's exact pixel shade and the Sobel angles mapping
 * while incorporating adaptive variance (Task 15):
 *  - Interiors: Consistent uniform shapes and colors.
 *  - Edges: High variance in size and texture for organic refining.
 *
 * @param {CanvasRenderingContext2D} ctx - Working canvas 2D context.
 * @param {number} x - Brush center X coordinate.
 * @param {number} y - Brush center Y coordinate.
 * @param {Uint8ClampedArray} targetData - Grayscale Image Pixel Array.
 * @param {Float32Array} angleMap - Directional Sobel Array mapped in degrees.
 * @param {Float32Array} magnitudeMap - Gradient magnitude map (Task 15).
 * @param {number} width - Base image width.
 * @param {Object} config - The global Vue configuration.
 * @param {HTMLImageElement} brushImage - Organic brush asset.
 * @param {number} phaseScaleLimit - Scale multiplier from the current phase.
 */

let globalTintCanvas = null;
let globalTintCtx = null;

const pullTintMask = (brushWidth, brushHeight) => {
    if (!globalTintCanvas) {
       globalTintCanvas = document.createElement('canvas');
       globalTintCtx = globalTintCanvas.getContext('2d');
    }
    if (globalTintCanvas.width < brushWidth || globalTintCanvas.height < brushHeight) {
       globalTintCanvas.width = Math.max(100, brushWidth * 1.5);
       globalTintCanvas.height = Math.max(100, brushHeight * 1.5);
    }
    return { tb: globalTintCanvas, tx: globalTintCtx };
}

export const drawBrushStroke = (ctx, x, y, targetData, angleMap, magnitudeMap, width, config, brushImage = null, phaseScaleLimit = 1) => {
  const safeX = Math.floor(Math.max(0, Math.min(width - 1, x)));
  const safeY = Math.floor(Math.max(0, Math.min((targetData.length/4/width) - 1, y)));
  const safeIndex = safeY * width + safeX;

  const targetShade = targetData[safeIndex * 4]; 
  const nativeAngle = angleMap[safeIndex] || 0;
  
  // Task 15 Adaptive Logic: Sample local magnitude to identify shape interiors
  const localMagnitude = magnitudeMap ? (magnitudeMap[safeIndex] || 0) : 0;
  const isEdge = localMagnitude > 0.15; // Discrete threshold for "inside" vs "edge"

  let brushWidth = 6 * phaseScaleLimit;
  let brushHeight = 18 * phaseScaleLimit;

  // Rule: Only the edges should have variance (Task 15)
  if (isEdge) {
    if (Math.random() < ((config.sizeMutationChance ?? 5) / 100)) {
        const variancePercentage = config.brushSizeVar / 100;
        const varFactor = (Math.random() * 2 - 1) * variancePercentage;
        brushWidth += brushWidth * varFactor;
        brushHeight += brushHeight * varFactor;
    }
  } else {
    // Inside a shape: Ensure brushes are slightly broader to cover ground uniformly
    brushWidth *= 1.1; 
  }

  const angleRad = nativeAngle * (Math.PI / 180);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  
  if (brushImage) {
     const { tb, tx } = pullTintMask(brushWidth, brushHeight);
     tx.clearRect(0, 0, brushWidth, brushHeight);
     tx.globalCompositeOperation = 'source-over';
     tx.drawImage(brushImage, 0, 0, brushWidth, brushHeight);
     tx.globalCompositeOperation = 'source-in';
     tx.fillStyle = `rgb(${targetShade}, ${targetShade}, ${targetShade})`;
     tx.fillRect(0, 0, brushWidth, brushHeight);
     ctx.drawImage(tb, 0, 0, brushWidth, brushHeight, -brushWidth / 2, -brushHeight / 2, brushWidth, brushHeight);
  } else {
     ctx.fillStyle = `rgb(${targetShade}, ${targetShade}, ${targetShade})`;
     ctx.fillRect(-brushWidth / 2, -brushHeight / 2, brushWidth, brushHeight);
  }

  ctx.restore();
};
