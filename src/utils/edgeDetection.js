/**
 * Applies a discrete differentiation operator (Sobel Matrix) to compute
 * the edge magnitudes and directional angles of an image.
 * 
 * @param {string} dataUrl - The source image as a data URL.
 * @returns {Promise<Object>} - Resolves an object { edgeDataUrl, angleMap, width, height }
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

      // Outputs
      const outputData = new Uint8ClampedArray(data.length);
      const angleMap = new Float32Array(width * height);
      const magnitudeMap = new Float32Array(width * height); // raw magnitudes, normalized after loop

      // Sobel kernel matrices
      const Gx = [
        -1, 0, 1,
        -2, 0, 2,
        -1, 0, 1
      ];
      
      const Gy = [
        -1, -2, -1,
         0,  0,  0,
         1,  2,  1
      ];

      // Quick helper to read origin pixel red channel securely
      const getPixel = (x, y) => {
        // Border replication/clipping to prevent out of bounds
        const safeX = Math.max(0, Math.min(width - 1, x));
        const safeY = Math.max(0, Math.min(height - 1, y));
        return data[(safeY * width + safeX) * 4];
      };

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const index = (y * width + x) * 4;
          
          let pixelX = 0;
          let pixelY = 0;

          // Kernel 3x3 convolution loop
          let kIndex = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              const p = getPixel(x + kx, y + ky);
              pixelX += p * Gx[kIndex];
              pixelY += p * Gy[kIndex];
              kIndex++;
            }
          }

          // Filter Math execution
          const magnitude = Math.sqrt(pixelX * pixelX + pixelY * pixelY);
          const limit = Math.min(255, Math.ceil(magnitude));
          const angle = Math.atan2(pixelY, pixelX) * (180 / Math.PI); // Between -180 and 180 degrees
          
          // Map visual intensity
          outputData[index] = limit;     // R
          outputData[index + 1] = limit; // G
          outputData[index + 2] = limit; // B
          outputData[index + 3] = 255;   // Alpha

          // Map raw genetic steering data
          angleMap[y * width + x] = angle;
          magnitudeMap[y * width + x] = magnitude; // store raw for normalization below
        }
      }

      // Normalize magnitudeMap to [0, 1] — same as Python's `mag /= np.max(mag)`
      let maxMag = 0;
      for (let i = 0; i < magnitudeMap.length; i++) {
        if (magnitudeMap[i] > maxMag) maxMag = magnitudeMap[i];
      }
      if (maxMag > 0) {
        for (let i = 0; i < magnitudeMap.length; i++) {
          // Apply gamma compression: mag^0.3 — boosts mid-range edges like the Python reference
          magnitudeMap[i] = Math.pow(magnitudeMap[i] / maxMag, 0.3);
        }
      }

      const outputImageData = new ImageData(outputData, width, height);
      ctx.putImageData(outputImageData, 0, 0);
      
      resolve({
        edgeDataUrl: canvas.toDataURL('image/jpeg', 1.0),
        angleMap: angleMap,
        magnitudeMap: magnitudeMap,
        width: width,
        height: height
      });
    };

    img.onerror = () => reject(new Error('Failed to load image for edge detection.'));
    img.src = dataUrl;
  });
};
