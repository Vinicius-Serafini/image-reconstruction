import { ref } from 'vue'
import { calculateFitness } from '../utils/geneticFitness.js'
import { drawBrushStroke } from '../utils/brushRenderer.js'
import { samplePosition, sampleUniform } from '../utils/sampleFromMask.js'
import brush1Src from '../assets/brush 1.png'
import brush2Src from '../assets/brush 2.png'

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
   let cachedBrush2 = null

   let animationFrameId = null
   const BATCH_SIZE = 10; // Rapidly evaluated brush mutations per visual frame 

   // Private Data constructor isolating extraction logic
   const extractTargetData = (dataUrl) => {
      return new Promise((resolve, reject) => {
         const img = new Image()
         img.onload = () => {
            width = img.width
            height = img.height

            // Cache both brush assets once on first boot
            if (!cachedBrush1) {
               cachedBrush1 = new Image()
               cachedBrush1.src = brush1Src
            }
            if (!cachedBrush2) {
               cachedBrush2 = new Image()
               cachedBrush2.src = brush2Src
            }

            // Extract the master target pixel map
            const tCanvas = document.createElement('canvas')
            tCanvas.width = width
            tCanvas.height = height
            const tCtx = tCanvas.getContext('2d', { willReadFrequently: true })
            tCtx.drawImage(img, 0, 0, width, height)
            targetData = tCtx.getImageData(0, 0, width, height).data

            // Scaffolding rendering container matching target size perfectly
            bestCanvas = document.createElement('canvas')
            bestCanvas.width = width
            bestCanvas.height = height
            bestCtx = bestCanvas.getContext('2d', { willReadFrequently: true })
            
            // Replicate initial condition securely
            bestCtx.fillStyle = '#FFFFFF'
            bestCtx.fillRect(0, 0, width, height)

            // Scaffolding volatile test container
            testCanvas = document.createElement('canvas')
            testCanvas.width = width
            testCanvas.height = height
            testCtx = testCanvas.getContext('2d', { willReadFrequently: true })

            // Resolve initial score (Blank vs Target) safely
            const bestImageArr = bestCtx.getImageData(0, 0, width, height).data
            currentProximity.value = calculateFitness(bestImageArr, targetData)
            
            latestCanvasSrc.value = bestCanvas.toDataURL('image/jpeg', 0.8)
            resolve()
         }
         img.onerror = () => reject(new Error("Engine Bootstrap Target Mapping Failed"))
         img.src = dataUrl
      })
   }

   // Recursive Master Loop
   const loopChunk = (config) => {
      if (!isRunning.value) return;

      const prox = currentProximity.value
      
      // Phase boundaries establish 3 strict mathematical limits:
      // Phase 1 (Macro Base): 0-50% - Huge brushes, uniform sampling
      // Phase 2 (Medium Layering): 50-80% - Medium brushes, edge-weighted sampling
      // Phase 3 (Detail Finishing): 80-100% - Fine brushes, edge-weighted sampling
      let phaseScale = 1
      let activeBrush = cachedBrush2

      if (prox < 50) {
         currentPhaseText.value = "Phase 1 / 3: Macro Blocking"
         phaseScale = 15
         activeBrush = cachedBrush1
      } else if (prox < 80) {
         currentPhaseText.value = "Phase 2 / 3: Shape Layering"
         phaseScale = 5
         activeBrush = cachedBrush1
      } else {
         currentPhaseText.value = "Phase 3 / 3: Atomic Detailing"
         phaseScale = 1
         activeBrush = cachedBrush2
      }

      // Phase 1 uses fully uniform sampling (broad canvas exploration)
      // Phases 2-3 use magnitude-weighted sampling (focus on edges & details)
      const useMask = prox >= 50 && config.magnitudeMap;

      for (let i = 0; i < BATCH_SIZE; i++) {
         // Restore from latest successful state
         testCtx.drawImage(bestCanvas, 0, 0)

         // Sample coordinates based on current phase
         const pos = useMask
           ? samplePosition(config.magnitudeMap, width, height)
           : sampleUniform(width, height)

         // Paint with phase-appropriate brush and scale
         drawBrushStroke(testCtx, pos.x, pos.y, targetData, config.angleMap, width, config, activeBrush, phaseScale)

         // Assess viability against fitness boundary
         const testImgData = testCtx.getImageData(0, 0, width, height).data
         const fitness = calculateFitness(testImgData, targetData)

         // Natural Selection filter
         if (fitness > currentProximity.value) {
            currentProximity.value = fitness
            // Consolidate superior genes gracefully
            bestCtx.drawImage(testCanvas, 0, 0)
         }
      }

      // Expose render stream
      latestCanvasSrc.value = bestCanvas.toDataURL('image/jpeg', 0.8)

      // Break when target proximity reached
      if (currentProximity.value >= (config.targetProximity || 95)) {
         isRunning.value = false
      }

      // Propagate to next animation frame
      if (isRunning.value) {
         animationFrameId = requestAnimationFrame(() => loopChunk(config))
      }
   }

   const toggleEngine = async (config) => {
      if (isRunning.value) {
         isRunning.value = false
         if (animationFrameId) cancelAnimationFrame(animationFrameId)
         return
      }

      if (!config.quantizedImage || !config.angleMap) {
         alert("Please finish uploading an image mapping before rendering!")
         return
      }

      // Trigger structural extraction if empty
      if (!targetData) {
         await extractTargetData(config.quantizedImage)
      }

      isRunning.value = true
      loopChunk(config)
   }

   const resetEngine = () => {
       isRunning.value = false
       if (animationFrameId) cancelAnimationFrame(animationFrameId)
       targetData = null
       currentProximity.value = 0
       currentPhaseText.value = "Engine Standing By..."
       latestCanvasSrc.value = null
   }

   return {
      isRunning,
      currentProximity,
      currentPhaseText,
      latestCanvasSrc,
      toggleEngine,
      resetEngine
   }
}
