import { ref } from 'vue'
import { calculateFitness } from '../utils/geneticFitness.js'
import { drawBrushStroke } from '../utils/brushRenderer.js'
import { sampleBlended } from '../utils/sampleFromMask.js'
import brush1Src from '../assets/brush 1.png'

export const useGeneticEngine = () => {
   const isRunning = ref(false)
   const currentProximity = ref(0)
   const currentPhaseText = ref("Waiting Configuration...")
   const latestCanvasSrc = ref(null)

   let targetData = null
   let width = 0
   let height = 0

   let bestCanvas = null
   let bestCtx = null
   let testCanvas = null
   let testCtx = null

   let cachedBrush1 = null 
   

   let animationFrameId = null
   const BATCH_SIZE = 20; // Increased throughput for Academic Underpainting

   // Private Data constructor isolating extraction logic
   const extractTargetData = (dataUrl) => {
      return new Promise((resolve, reject) => {
         const img = new Image()
         img.onload = () => {
            width = img.width; height = img.height

            if (!cachedBrush1) { cachedBrush1 = new Image(); cachedBrush1.src = brush1Src }

            const tCanvas = document.createElement('canvas'); tCanvas.width = width; tCanvas.height = height
            const tCtx = tCanvas.getContext('2d', { willReadFrequently: true }); tCtx.drawImage(img, 0, 0, width, height)
            targetData = tCtx.getImageData(0, 0, width, height).data

            // Task 13 (v2): Calculate Mean Grayscale for initial fill (No Gaps)
            let totalShade = 0;
            for (let i = 0; i < targetData.length; i += 4) totalShade += targetData[i];
            const meanShade = Math.round(totalShade / (targetData.length / 4));
            const fillHex = `#${meanShade.toString(16).padStart(2, '0').repeat(3)}`;

            bestCanvas = document.createElement('canvas'); bestCanvas.width = width; bestCanvas.height = height
            bestCtx = bestCanvas.getContext('2d', { willReadFrequently: true })
            
            // Seed the canvas with the image's average tone preventing stark gaps
            bestCtx.fillStyle = fillHex; bestCtx.fillRect(0, 0, width, height)

            testCanvas = document.createElement('canvas'); testCanvas.width = width; testCanvas.height = height
            testCtx = testCanvas.getContext('2d', { willReadFrequently: true })

            const bestImageArr = bestCtx.getImageData(0, 0, width, height).data
            currentProximity.value = calculateFitness(bestImageArr, targetData)
            latestCanvasSrc.value = bestCanvas.toDataURL('image/jpeg', 0.8)
            resolve()
         }
         img.onerror = () => reject(new Error("Engine Bootstrap Failed")); img.src = dataUrl
      })
   }

   const loopChunk = (config) => {
      if (!isRunning.value) return;
      const prox = currentProximity.value
      
      // Academic Phasing (Task 14): Underpainting -> Layering -> Accents
      // Phase 1 (0-80%): Academic Underpainting (15x scale, 100% coverage fill)
      // Phase 2 (80-90%): Structural Layering (5x scale, balanced sampling)
      // Phase 3 (92-95%): Small Accents (2.0x scale, precision edge-sampling)
      
      let phaseScale = 1;
      let uniformWeight = 0.1; 
      let activeBrush = cachedBrush1;
      let currentPhaseInt = 1;

      if (prox < 80) {
         currentPhaseText.value = "Phase 1 / 3: Academic Underpainting"
         phaseScale = 15; uniformWeight = 1.0; activeBrush = cachedBrush1;
         currentPhaseInt = 1;
      } else if (prox < 92) {
         currentPhaseText.value = "Phase 2 / 3: Structural Layering"
         phaseScale = 5; uniformWeight = 0.4; activeBrush = cachedBrush1;
         currentPhaseInt = 2;
      } else {
         currentPhaseText.value = "Phase 3 / 3: High Fidelity Accents"
         phaseScale = 1.2; uniformWeight = 0.05; activeBrush = cachedBrush1;
         currentPhaseInt = 3;
      }

      for (let i = 0; i < BATCH_SIZE; i++) {
         testCtx.drawImage(bestCanvas, 0, 0)

         // Blended Sampling logic ensuring all canvas has strokes
         const pos = sampleBlended(config.magnitudeMap, width, height, uniformWeight);

         // Paint with adaptive phase-specific roles (Task 16)
         drawBrushStroke(testCtx, pos.x, pos.y, targetData, config.angleMap, config.magnitudeMap, width, config, activeBrush, phaseScale, currentPhaseInt)

         const testImgData = testCtx.getImageData(0, 0, width, height).data
         const fitness = calculateFitness(testImgData, targetData)

         if (fitness > currentProximity.value) {
            currentProximity.value = fitness; bestCtx.drawImage(testCanvas, 0, 0)
         }
      }

      latestCanvasSrc.value = bestCanvas.toDataURL('image/jpeg', 0.8)
      if (currentProximity.value >= (config.targetProximity || 95)) isRunning.value = false;
      if (isRunning.value) animationFrameId = requestAnimationFrame(() => loopChunk(config))
   }

   const toggleEngine = async (config) => {
      if (isRunning.value) {
         isRunning.value = false; if (animationFrameId) cancelAnimationFrame(animationFrameId); return
      }
      if (!config.quantizedImage || !config.angleMap) { alert("Upload image first!"); return }
      if (!targetData) await extractTargetData(config.quantizedImage)

      // Task 22: If finished, reset for a new evolution from the same source
      if (currentProximity.value >= (config.targetProximity || 95)) {
          // Recalculate mean shade for fresh seed
          let totalShade = 0;
          for (let i = 0; i < targetData.length; i += 4) totalShade += targetData[i];
          const meanShade = Math.round(totalShade / (targetData.length / 4));
          const fillHex = `#${meanShade.toString(16).padStart(2, '0').repeat(3)}`;
          
          bestCtx.fillStyle = fillHex; 
          bestCtx.fillRect(0, 0, width, height);
          
          const bestImageArr = bestCtx.getImageData(0, 0, width, height).data;
          currentProximity.value = calculateFitness(bestImageArr, targetData);
      }

      isRunning.value = true; loopChunk(config)
   }

   const resetEngine = () => {
       isRunning.value = false; if (animationFrameId) cancelAnimationFrame(animationFrameId);
       targetData = null; currentProximity.value = 0; currentPhaseText.value = "Engine Standing By..."
       latestCanvasSrc.value = null
   }

   return { isRunning, currentProximity, currentPhaseText, latestCanvasSrc, toggleEngine, resetEngine }
}
