/**
 * Reads a File object and processes it onto an off-screen canvas.
 * It removes transparency (alpha channel) by filling a white background,
 * scales the image down if its longest edge exceeds maxDimension,
 * and returns a standard JPEG data URL.
 *
 * @param {File} file - The image file from the user input.
 * @param {number} maxDimension - Maximum width/height boundary (default 800px).
 * @returns {Promise<string>} - A Promise that resolves to the JPEG data URL.
 */
export const normalizeImage = (file, maxDimension = 1280) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      return reject(new Error('Invalid image file provided.'));
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate scaling if dimensions exceed maximum
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.floor((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.floor((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        // Set up the off-screen canvas
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

        if (!ctx) {
          return reject(new Error('Canvas 2D context not totally supported.'));
        }

        // Force white background for JPEGs flattening (stripping Alpha channel)
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);

        // Draw the image
        ctx.drawImage(img, 0, 0, width, height);

        // Export as standardized JPEG base64 URL
        const dataUrl = canvas.toDataURL('image/jpeg', 1.0);
        resolve(dataUrl);
      };
      
      img.onerror = () => {
        reject(new Error('Failed to load image element.'));
      };

      img.src = e.target.result;
    };

    reader.onerror = () => {
      reject(new Error('Failed to read image file.'));
    };

    reader.readAsDataURL(file);
  });
};
