<script setup>
import { ref, computed } from 'vue'
import { normalizeImage } from '../utils/imageNormalization.js'

const props = defineProps({
  config: Object,
  latestCanvasSrc: String,
  currentProximity: Number,
  currentPhaseText: String
})

const emit = defineEmits(['update:config'])

// Source panel: 'original' | 'bw' | 'edges'
const sourceView = ref('original')
const proxStatusWidth = computed(() => `${props.currentProximity ?? 0}%`)
const isProcessing = ref(false)

const sourceOptions = [
  { key: 'original', label: 'Original' },
  { key: 'bw', label: 'B&W' },
  { key: 'edges', label: 'Edges' },
]

const handleFileUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  isProcessing.value = true
  try {
    const dataUrl = await normalizeImage(file)
    emit('update:config', { ...props.config, originalImage: dataUrl })
  } catch (error) {
    console.error("Failed to load or process image:", error)
    alert("Could not process the image. Please try another.")
  } finally {
    isProcessing.value = false
    event.target.value = ''
  }
}
</script>

<template>
  <main class="flex-1 flex flex-col p-4 lg:p-6 bg-slate-50 min-h-0 overflow-y-auto">

    <!-- Header bar -->
    <div class="mb-5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
      <h2 class="text-lg font-semibold text-slate-700 tracking-tight">Execution Stage</h2>

      <!-- Proximity bar -->
      <div class="flex items-center gap-3 bg-white border border-slate-200 shadow-sm px-4 py-2 rounded-xl">
        <span class="text-xs text-slate-500 font-medium whitespace-nowrap">
          Proximity: <span class="text-blue-600 font-bold">{{ (currentProximity ?? 0).toFixed(2) }}%</span>
        </span>
        <div class="w-28 lg:w-40 h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div class="h-full bg-blue-500 transition-all duration-500 rounded-full" :style="{ width: proxStatusWidth }"></div>
        </div>
      </div>
    </div>

    <!-- Two-panel grid -->
    <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 min-h-0 mb-24 lg:mb-0">

      <!-- Panel 1: Source View with toggle -->
      <div class="flex flex-col bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden min-h-[320px] max-h-[50vh] md:max-h-full">
        <!-- Tab bar -->
        <div class="flex items-center gap-1 p-2 border-b border-slate-100 bg-slate-50">
          <button
            v-for="opt in sourceOptions"
            :key="opt.key"
            @click="sourceView = opt.key"
            :class="sourceView === opt.key
              ? 'bg-blue-500 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'"
            class="flex-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider py-1.5 rounded-lg transition-all"
          >
            {{ opt.label }}
          </button>
        </div>

          <label 
            class="flex-1 flex flex-col items-center justify-center bg-slate-50/50 overflow-hidden relative cursor-pointer hover:bg-blue-50/30 transition-colors group"
          >
            <input type="file" class="hidden" accept="image/*" @change="handleFileUpload" :disabled="isProcessing" />
            
            <img
              v-if="sourceView === 'original' && config?.originalImage"
              :src="config.originalImage"
              alt="Original"
              class="max-w-full max-h-full object-contain p-2"
            />
            <img
              v-else-if="sourceView === 'bw' && config?.quantizedImage"
              :src="config.quantizedImage"
              alt="B&W Quantized"
              class="max-w-full max-h-full object-contain p-2"
            />
            <img
              v-else-if="sourceView === 'edges' && config?.edgeImage"
              :src="config.edgeImage"
              alt="Edge Map"
              class="max-w-full max-h-full object-contain p-2"
            />
            <div v-else class="flex flex-col items-center gap-2 text-slate-300 p-6 text-center group-hover:text-blue-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="text-xs font-semibold uppercase tracking-tight">
                <span v-if="isProcessing" class="animate-pulse">Processing...</span>
                <span v-else>Upload Image to Begin</span>
              </p>
            </div>
          </label>
      </div>

      <!-- Panel 2: Live Canvas -->
      <div class="flex flex-col bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden min-h-[320px] max-h-[50vh] md:max-h-full">
        <!-- Header -->
        <div class="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold uppercase tracking-widest text-slate-600">Live Canvas</span>
            <span
              v-if="currentPhaseText"
              class="text-[9px] font-mono font-medium text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md"
            >{{ currentPhaseText }}</span>
          </div>
          <!-- Animated dot when running -->
          <span class="flex items-center gap-1.5">
            <span
              class="h-2 w-2 rounded-full"
              :class="currentPhaseText && currentPhaseText.includes('Phase') ? 'bg-blue-500 animate-pulse' : 'bg-slate-300'"
            ></span>
          </span>
        </div>

        <!-- Canvas area -->
        <label class="flex-1 flex items-center justify-center overflow-hidden relative bg-slate-50/50 cursor-pointer group hover:bg-blue-50/30 transition-colors">
          <input type="file" class="hidden" accept="image/*" @change="handleFileUpload" :disabled="isProcessing" />
          
          <!-- Checkerboard pattern for empty state -->
          <div v-if="!latestCanvasSrc" class="absolute inset-0 opacity-[0.04]"
            style="background-image: repeating-conic-gradient(#888 0% 25%, transparent 0% 50%); background-size: 20px 20px;">
          </div>
          <img
            v-if="latestCanvasSrc"
            :src="latestCanvasSrc"
            alt="Generated Painting"
            class="max-w-full max-h-full object-contain p-2 z-10"
          />
          <div v-else class="flex flex-col items-center gap-2 text-slate-300 p-6 text-center z-10 relative group-hover:text-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <p class="text-xs font-semibold uppercase tracking-tight">Engine Waiting</p>
          </div>
        </label>
      </div>

    </div>
  </main>
</template>
