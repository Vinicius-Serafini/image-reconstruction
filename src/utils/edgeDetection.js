/**
 * Applies a discrete differentiation operator (Sobel Matrix) to compute
 * the edge magnitudes and directional angles of an image.
 * 
 * Includes a smoothing pass to ensure contours are "sleeker" and follow 
 * uniform flows (straight or curved) as requested in Task 13 (v2).
 */

export const processSobelFilter = (dataUrl) => {
  return new Promise((resolve, reject) => {
    if (!dataUrl) return resolve(null);

    const img = new Image();
    img.onload = () => {
      const width = img.width;
      const height = img.height;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return reject(new Error('Canvas 2D context failed.'));

      ctx.drawImage(img, 0, 0, width, height);
      const imgData = ctx.getImageData(0, 0, width, height);
      const data = imgData.data;

      // Temporary buffers for gradient smoothing
      const gxBuffer = new Float32Array(width * height);
      const gyBuffer = new Float32Array(width * height);
      
      const angleMap = new Float32Array(width * height);
      const magnitudeMap = new Float32Array(width * height);

      // Sobel kernels
      const GxArr = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
      const GyArr = [-1, -2, -1, 0, 0, 0, 1, 2, 1];

      const getPixel = (px, py) => {
        const sx = Math.max(0, Math.min(width - 1, px));
        const sy = Math.max(0, Math.min(height - 1, py));
        return data[(sy * width + sx) * 4];
      };

      // 1. Initial Gradient Pass
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let px = 0; let py = 0;
          let k = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              const p = getPixel(x + kx, y + ky);
              px += p * GxArr[k];
              py += p * GyArr[k];
              k++;
            }
          }
          gxBuffer[y * width + x] = px;
          gyBuffer[y * width + x] = py;
        }
      }

      // 2. Smoothing Pass (5x5 Box Blur on Gradients)
      // This produces the "Structural Flow" - smooth straight/curved lines
      const outputData = new Uint8ClampedArray(data.length);
      const radius = 2; // 5x5 window

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let mGx = 0; let mGy = 0;
          let count = 0;

          for (let sy = -radius; sy <= radius; sy++) {
            for (let sx = -radius; sx <= radius; sx++) {
              const nx = x + sx; const ny = y + sy;
              if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                const idx = ny * width + nx;
                mGx += gxBuffer[idx];
                mGy += gyBuffer[idx];
                count++;
              }
            }
          }

          const avgGx = mGx / count;
          const avgGy = mGy / count;
          
          const magnitude = Math.sqrt(avgGx * avgGx + avgGy * avgGy);
          const angle = Math.atan2(avgGy, avgGx) * (180 / Math.PI);
          
          const intensity = Math.min(255, Math.ceil(magnitude));
          const idx4 = (y * width + x) * 4;
          outputData[idx4] = intensity;
          outputData[idx4 + 1] = intensity;
          outputData[idx4 + 2] = intensity;
          outputData[idx4 + 3] = 255;

          angleMap[y * width + x] = angle;
          magnitudeMap[y * width + x] = magnitude;
        }
      }

      // 3. Normalize magnitude
      let maxM = 0;
      for (let i = 0; i < magnitudeMap.length; i++) if (magnitudeMap[i] > maxM) maxM = magnitudeMap[i];
      if (maxM > 0) {
        for (let i = 0; i < magnitudeMap.length; i++) {
          magnitudeMap[i] = Math.pow(magnitudeMap[i] / maxM, 0.3);
        }
      }

      const outImg = new ImageData(outputData, width, height);
      ctx.putImageData(outImg, 0, 0);

      resolve({
        edgeDataUrl: canvas.toDataURL('image/jpeg', 1.0),
        angleMap,
        magnitudeMap,
        width, height
      });
    };
    img.onerror = () => reject(new Error('Sobel failed'));
    img.src = dataUrl;
  });
};
