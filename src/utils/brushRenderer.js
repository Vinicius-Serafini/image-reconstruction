/**
 * Renders a single mutated brush stroke onto the working canvas context.
 * Features Painterly Depth (Task 17):
 *  - Opacity Layering: Strokes build up tone over time (Flow).
 *  - Value Jitter: Organic shade variations (+/- 5 levels).
 *  - Multi-Stroke Scumbling: Overlapping offsets for Phase 1 & 2 textures.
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
 * @param {number} currentPhase - Integer 1, 2, or 3.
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

const getGuidedAngle = (x, y, width, height, angleMap, magnitudeMap) => {
   const localMag = magnitudeMap[y * width + x];
   if (localMag > 30) return angleMap[y * width + x]; // Already on an edge

   // Search neighborhood for stronger edge (Task 31: Nearest Edge Flow)
   let maxMag = localMag;
   let bestAngle = angleMap[y * width + x];
   const searchRadius = 8;
   
   for (let r = 1; r <= searchRadius; r++) {
      for (let dy = -r; dy <= r; dy++) {
         for (let dx = -r; dx <= r; dx++) {
            if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue; 
            const nx = x + dx; const ny = y + dy;
            if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
            const nMag = magnitudeMap[ny * width + nx];
            if (nMag > maxMag) {
               maxMag = nMag;
               bestAngle = angleMap[ny * width + nx];
            }
         }
      }
      if (maxMag > 50) break; // Found a strong enough edge, stop searching
   }
   return bestAngle;
}

export const drawBrushStroke = (ctx, x, y, targetData, angleMap, magnitudeMap, width, config, brushImage = null, phaseScaleLimit = 1, currentPhase = 1) => {
   const height = Math.floor(targetData.length / 4 / width);
   const safeX = Math.floor(Math.max(0, Math.min(width - 1, x)));
   const safeY = Math.floor(Math.max(0, Math.min(height - 1, y)));
   const safeIndex = safeY * width + safeX;

   const targetShade = targetData[safeIndex * 4];
   
   // Form-Guided Rotation (Task 31: Search for nearest edge)
   const nativeAngle = getGuidedAngle(safeX, safeY, width, height, angleMap, magnitudeMap);

   // Value Jitter (Task 17: Organic Tone)
   const shadeJitter = (Math.random() * 10 - 5);
   const displayShade = Math.max(0, Math.min(255, Math.round(targetShade + shadeJitter)));

   // Opacity / Flow (Task 17 & 28: Glazing)
   let baseFlow = (config.brushFlow ?? 80) / 100;
   const flowJitter = (0.8 + Math.random() * 0.4); // Task 28: +/- 20% glazy variance
   let flow = baseFlow * flowJitter;
   if (currentPhase === 3) flow *= (0.4 + Math.random() * 0.6); // Task 32: Delicate layering

   // Academic Mastery: Form-Following Geometry (Task 28)
   const localMagnitude = magnitudeMap[safeIndex] || 0;
   // Strong edges (higher magnitude) get longer, thinner "contour" strokes
   const lengthFactor = 1.0 + (localMagnitude / 255) * 1.5; 
   
   let brushWidth = 6 * phaseScaleLimit;
   let brushHeight = 18 * phaseScaleLimit * lengthFactor;

   if (currentPhase < 3) {
      brushWidth *= 1.25;
   } else {
      // Maintain original proportions as per Task 20 feedback
      if (Math.random() < ((config.sizeMutationChance ?? 5) / 100)) {
         const variancePercentage = config.brushSizeVar / 100;
         const varFactor = (Math.random() * 2 - 1) * variancePercentage;
         brushWidth += brushWidth * varFactor;
         brushHeight += brushHeight * varFactor;
      }
   }

   const angleRad = nativeAngle * (Math.PI / 180);
   let finalAngleRad = angleRad;

   // Task 26: Angle Mutation Logic (Jitter/Drift)
   if (Math.random() < ((config.angleMutationChance ?? 5) / 100)) {
      const maxVarDeg = config.brushAngleVar ?? 15;
      const varOffsetRad = (Math.random() * 2 - 1) * maxVarDeg * (Math.PI / 180);
      finalAngleRad += varOffsetRad;
   }

   ctx.save();
   ctx.translate(x, y);
   ctx.rotate(finalAngleRad);
   ctx.globalAlpha = flow;

   if (brushImage) {
      const { tb, tx } = pullTintMask(brushWidth, brushHeight);
      tx.clearRect(0, 0, brushWidth, brushHeight);
      tx.globalCompositeOperation = 'source-over';
      tx.drawImage(brushImage, 0, 0, brushWidth, brushHeight);
      tx.globalCompositeOperation = 'source-in';
      tx.fillStyle = `rgb(${displayShade}, ${displayShade}, ${displayShade})`;
      tx.fillRect(0, 0, brushWidth, brushHeight);

      // Draw core stroke
      ctx.drawImage(tb, 0, 0, brushWidth, brushHeight, -brushWidth / 2, -brushHeight / 2, brushWidth, brushHeight);

      // Task 17: Multi-Stroke Scumbling for Blocking
      if (currentPhase < 3) {
         const ox = (Math.random() * 4 - 2);
         const oy = (Math.random() * 4 - 2);
         ctx.drawImage(tb, 0, 0, brushWidth, brushHeight, (-brushWidth / 2) + ox, (-brushHeight / 2) + oy, brushWidth, brushHeight);
      }
   } else {
      ctx.fillStyle = `rgb(${displayShade}, ${displayShade}, ${displayShade})`;
      ctx.fillRect(-brushWidth / 2, -brushHeight / 2, brushWidth, brushHeight);
   }

   ctx.restore();
};
