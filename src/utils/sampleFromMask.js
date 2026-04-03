/**
 * Sampling utilities for the genetic engine.
 * Includes a blended sampler to ensure 100% canvas coverage while
 * maintaining edge focus.
 */

/**
 * Standard uniform random distribution.
 * Used for Phase 1 / Macro blocking.
 */
export const sampleUniform = (width, height) => {
  return {
    x: Math.random() * width,
    y: Math.random() * height
  };
};

/**
 * Weighted distribution based on the Magnitude Map (Edges).
 * Uses a Rejection Sampling alias method for speed.
 */
export const samplePosition = (magnitudeMap, width, height) => {
  if (!magnitudeMap) return sampleUniform(width, height);

  // Rejection sampling (limit to 10 trials for performance)
  for (let i = 0; i < 10; i++) {
    const rx = Math.floor(Math.random() * width);
    const ry = Math.floor(Math.random() * height);
    const mag = magnitudeMap[ry * width + rx];
    
    if (Math.random() < mag) {
      return { x: rx, y: ry };
    }
  }

  // Fallback if no edge found
  return sampleUniform(width, height);
};

/**
 * Blended sampler mixing uniform (gap filling) and edge-weighted logic.
 * Task 13 (v2) refinement for no gaps.
 * 
 * @param {Float32Array} magnitudeMap - The edge magnitude data.
 * @param {number} width - Canvas width.
 * @param {number} height - Canvas height.
 * @param {number} uniformWeight - 0.0 (strictly edges) to 1.0 (strictly uniform).
 */
export const sampleBlended = (magnitudeMap, width, height, uniformWeight = 0.3) => {
  if (Math.random() < uniformWeight) {
    return sampleUniform(width, height);
  } else {
    return samplePosition(magnitudeMap, width, height);
  }
};
