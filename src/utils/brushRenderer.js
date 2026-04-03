/**
 * Renders a single mutated brush stroke onto the working canvas context.
 * It uses the Target Image's exact pixel shade and the Sobel angles mapping
 * while incorporating Phase-Specific adaptive roles (Task 16):
 *  - Phases 1 & 2: Uniform Fill Mode (Zero variance, solid shapes).
 *  - Phase 3: Edge Enforcement Mode (Needle geometry, high alignment).
 *
 * @param {CanvasRenderingContext2D} ctx - Working canvas 2D context.
 * @param {number} x - Brush center X coordinate.
 * @param {number} y - Brush center Y coordinate.
 * @param {Uint8ClampedArray} targetData - Grayscale Image Pixel Array.
 * @param {Float32Array} angleMap - Smoothed Directional Sobel Array.
 * @param {Float32Array} magnitudeMap - Gradient magnitude map.
 * @param {number} width - Base image width.
 * @param {Object} config - The global Vue configuration.
 * @param {HTMLImageElement} brushImage - Organic brush asset.
 * @param {number} phaseScaleLimit - Scale multiplier from the current phase.
 * @param {number} currentPhase - Integer 1, 2, or 3 (Task 16).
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

export const drawBrushStroke = (ctx, x, y, targetData, angleMap, magnitudeMap, width, config, brushImage = null, phaseScaleLimit = 1, currentPhase = 1) => {
  const safeX = Math.floor(Math.max(0, Math.min(width - 1, x)));
  const safeY = Math.floor(Math.max(0, Math.min((targetData.length/4/width) - 1, y)));
  const safeIndex = safeY * width + safeX;

  const targetShade = targetData[safeIndex * 4]; 
  const nativeAngle = angleMap[safeIndex] || 0;
  
  // Phase-Based Role Logic (Task 16)
  let brushWidth = 6 * phaseScaleLimit;
  let brushHeight = 18 * phaseScaleLimit;

  if (currentPhase < 3) {
    // Rule: Phase 1 & 2 must be strictly uniform to cover the canvas correctly (Task 16)
    // We ignore sizeMutationChance here to ensure solid fields of color.
    brushWidth *= 1.25; // Increase width to prevent gaps between big/medium strokes
  } else {
    // Rule: Phase 3 must enforce edges and sharp angles (Task 16)
    // Using "Needle Geometry" (long and thin) for precision contours.
    brushWidth *= 0.5; // Thinner
    brushHeight *= 1.5; // Longer

    // Variance is strictly for edge vibration in the final detailing phase
    if (Math.random() < ((config.sizeMutationChance ?? 5) / 100)) {
        const variancePercentage = config.brushSizeVar / 100;
        const varFactor = (Math.random() * 2 - 1) * variancePercentage;
        brushWidth += brushWidth * varFactor;
        brushHeight += brushHeight * varFactor;
    }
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
