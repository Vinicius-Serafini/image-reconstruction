/**
 * Evaluates the fitness or "proximity" of the current canvas state compared
 * to the target quantized image. Uses an optimized Sum of Absolute Differences (SAD)
 * algorithm evaluating exclusively the Red channel.
 *
 * @param {Uint8ClampedArray} currentData - Image pixel data array of the live drawing.
 * @param {Uint8ClampedArray} targetData - Image pixel data array of the target image.
 * @returns {number} proximityPercentage - Returns a value safely between 0 and 100.
 */
export const calculateFitness = (currentData, targetData) => {
  // Defensive early exit for mismatched buffers protecting the main thread bounds
  if (!currentData || !targetData || currentData.length !== targetData.length) {
    return 0;
  }

  let diff = 0;
  const len = currentData.length;

  // Ultra-optimized algorithm: Increment by 4 to skip redundant G, B, A processing
  // since both the target image and live canvas strokes are in strict grayscale format
  for (let i = 0; i < len; i += 4) {
    diff += Math.abs(currentData[i] - targetData[i]);
  }

  // The maximum possible variance per pixel's single dimension channel is 255
  // We evaluated exactly (len / 4) pixels natively
  const maxDiff = (len / 4) * 255;

  // Secure against arbitrary division mathematically
  if (maxDiff === 0) return 100;

  // Calculate actual proximity scoring index
  // identical matrices -> diff = 0 -> (1 - 0) * 100 = 100% match
  // polar matrices -> diff = max -> (1 - 1) * 100 = 0% match
  const proximityStr = (1 - (diff / maxDiff)) * 100;

  return Math.min(100, Math.max(0, proximityStr));
};
