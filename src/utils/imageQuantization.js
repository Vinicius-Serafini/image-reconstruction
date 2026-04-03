/**
 * Processes a base64 image data URL into a quantized grayscale version.
 * 
 * @param {string} dataUrl - The source image as a data URL.
 * @param {number} shadesCount - The number of allowed shades of gray.
 * @returns {Promise<string>} - A Promise that resolves to the new image data URL.
 */
export const processGrayscaleQuantization = (dataUrl, shadesCount) => {
  return new Promise((resolve, reject) => {
    if (!dataUrl) return resolve(null);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const width = img.width;
      const height = img.height;
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return reject(new Error('Canvas 2D context failed.'));

      ctx.drawImage(img, 0, 0, width, height);

      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;

      const n = Math.max(2, shadesCount);
      const levels = n - 1;

      // Precompute the exponential shade palette (P=2 gamma curve)
      // This maps shade indexes non-linearly so dark values cluster tightly (rich shadows)
      // and lighter values are spaced farther apart (airy highlights) — mimicking paint gradients.
      const GAMMA = 2.0;
      const shadePalette = Array.from({ length: n }, (_, i) => {
        const t = i / levels;                     // linear 0..1
        return Math.round(255 * Math.pow(t, GAMMA)); // exponential 0..255
      });

      // For each pixel, find the closest palette entry using the luminosity formula
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Standard luminosity formula
        const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

        // Find the nearest shade in the nonlinear palette
        let bestShade = shadePalette[0];
        let bestDist = Math.abs(luminance - bestShade);
        for (let j = 1; j < shadePalette.length; j++) {
          const dist = Math.abs(luminance - shadePalette[j]);
          if (dist < bestDist) {
            bestDist = dist;
            bestShade = shadePalette[j];
          }
        }

        data[i] = bestShade;     // r
        data[i + 1] = bestShade; // g
        data[i + 2] = bestShade; // b
        // Alpha channel remains unchanged (which is already solid from Task 3)
      }

      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL('image/jpeg', 1.0));
    };

    img.onerror = () => reject(new Error('Failed to load image for quantization.'));
    img.src = dataUrl;
  });
};
