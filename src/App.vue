<script setup>
import { reactive, watch } from 'vue'
import AppSidebar from './components/AppSidebar.vue'
import AppStage from './components/AppStage.vue'
import { processGrayscaleQuantization } from './utils/imageQuantization.js'
import { processSobelFilter } from './utils/edgeDetection.js'
import { useGeneticEngine } from './composables/useGeneticEngine.js'

// Global configuration state bridging the UI controls to the processing logic
const config = reactive({
  shadesOfGray: 5,
  brushSizeVar: 15,
  sizeMutationChance: 5,
  targetProximity: 95,
  brushFlow: 80,
  brushAngleVar: 15,
  angleMutationChance: 5,
  originalImage: null,
  quantizedImage: null,
  edgeImage: null,
  angleMap: null,
  magnitudeMap: null
})

// Initialize DNA Painting Engine
const engine = useGeneticEngine()

watch(
  () => [config.originalImage, config.shadesOfGray],
  async ([newImage, newShades]) => {
    if (newImage) {
      try {
        config.quantizedImage = await processGrayscaleQuantization(newImage, newShades)
      } catch (err) {
        console.error("Quantization failed", err)
      }
    } else {
      config.quantizedImage = null
    }
  }
)

watch(
  () => config.quantizedImage,
  async (newImage) => {
    if (newImage) {
      try {
        const edgeOutput = await processSobelFilter(newImage)
        if (edgeOutput) {
          config.edgeImage = edgeOutput.edgeDataUrl
          config.angleMap = edgeOutput.angleMap
          config.magnitudeMap = edgeOutput.magnitudeMap
        }
      } catch (err) {
        console.error("Edge filtering failed", err)
      }
    } else {
      config.edgeImage = null
      config.angleMap = null
      config.magnitudeMap = null
    }
  }
)

// Clear execution memory natively if target changes securely mapped
watch(
  () => config.quantizedImage,
  () => engine.resetEngine()
)
</script>

<template>
  <div class="min-h-screen w-full flex flex-col lg:flex-row bg-slate-50 font-sans text-slate-800 antialiased">
    <AppSidebar 
      :config="config" 
      :isRunning="engine.isRunning.value"
      @update:config="Object.assign(config, $event)" 
      @toggleEngine="engine.toggleEngine(config)"
    />
    <AppStage 
      :config="config" 
      :currentProximity="engine.currentProximity.value"
      :latestCanvasSrc="engine.latestCanvasSrc.value"
      :currentPhaseText="engine.currentPhaseText.value"
      @update:config="Object.assign(config, $event)"
    />
  </div>
</template>
