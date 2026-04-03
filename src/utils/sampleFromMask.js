/**
 * Samples a random pixel position from an image weighted by its magnitude values.
 * High-magnitude pixels (edges, details) are more likely to be selected.
 *
 * @param {Float32Array} magnitudeMap - Normalized [0,1] edge magnitude per pixel.
 * @param {number} width
 * @param {number} height
 * @returns {{ x: number, y: number }}
 */
export const samplePosition = (magnitudeMap, width, height) => {
  const len = magnitudeMap.length;

  let total = 0;
  for (let i = 0; i < len; i++) total += magnitudeMap[i];

  // Degenerate case — no edges detected, fall back to uniform
  if (total === 0) return sampleUniform(width, height);

  // Walk the CDF: O(n), avoids allocating a full CDF array each call
  let r = Math.random() * total;
  for (let i = 0; i < len; i++) {
    r -= magnitudeMap[i];
    if (r <= 0) {
      return { x: i % width, y: Math.floor(i / width) };
    }
  }

  return { x: width - 1, y: height - 1 };
};

/**
 * Uniform random position — used during Phase 1 for broad canvas exploration.
 */
export const sampleUniform = (width, height) => ({
  x: Math.floor(Math.random() * width),
  y: Math.floor(Math.random() * height)
});

/**
 * Blended sampler: mix uniform and edge-weighted sampling.
 * uniformWeight=1.0 → fully random; uniformWeight=0.0 → fully edge-weighted.
 *
 * This is the key fix for the over-edge-focused problem. A real painter fills
 * shapes broadly in early phases and only tightens toward edges in late phases.
 *
 * @param {Float32Array} magnitudeMap
 * @param {number} width
 * @param {number} height
 * @param {number} uniformWeight - 0.0 to 1.0
 * @returns {{ x: number, y: number }}
 */
export const sampleBlended = (magnitudeMap, width, height, uniformWeight) => {
  if (!magnitudeMap || Math.random() < uniformWeight) {
    return sampleUniform(width, height);
  }
  return samplePosition(magnitudeMap, width, height);
};

/**
 * Builds a box-blurred version of the magnitude map to spread edge influence
 * to neighboring pixels. This mirrors the Python reference's GaussianBlur on
 * the sampling mask — areas *near* edges also get elevated sampling probability.
 *
 * @param {Float32Array} magnitudeMap - Source normalized magnitude map.
 * @param {number} width
 * @param {number} height
 * @param {number} radius - Blur radius in pixels (~2% of image width is a good default).
 * @returns {Float32Array} - Smoothed magnitude map, same dimensions.
 */
export const buildSmoothedMask = (magnitudeMap, width, height, radius = 8) => {
  const r = Math.max(1, Math.round(radius));
  const len = width * height;
  const temp = new Float32Array(len);
  const output = new Float32Array(len);

  // Horizontal pass
  for (let y = 0; y < height; y++) {
    let sum = 0;
    let count = 0;
    // Seed the window
    for (let kx = 0; kx <= r && kx < width; kx++) {
      sum += magnitudeMap[y * width + kx];
      count++;
    }
    for (let x = 0; x < width; x++) {
      temp[y * width + x] = sum / count;
      // Add right edge of window
      const addIdx = x + r + 1;
      if (addIdx < width) { sum += magnitudeMap[y * width + addIdx]; count++; }
      // Remove left edge of window
      const removeIdx = x - r;
      if (removeIdx >= 0) { sum -= magnitudeMap[y * width + removeIdx]; count--; }
    }
  }

  // Vertical pass on temp
  for (let x = 0; x < width; x++) {
    let sum = 0;
    let count = 0;
    for (let ky = 0; ky <= r && ky < height; ky++) {
      sum += temp[ky * width + x];
      count++;
    }
    for (let y = 0; y < height; y++) {
      output[y * width + x] = sum / count;
      const addIdx = y + r + 1;
      if (addIdx < height) { sum += temp[addIdx * width + x]; count++; }
      const removeIdx = y - r;
      if (removeIdx >= 0) { sum -= temp[removeIdx * width + x]; count--; }
    }
  }

  return output;
};
