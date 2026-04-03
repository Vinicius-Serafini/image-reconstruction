<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  config: Object,
  latestCanvasSrc: String,
  currentProximity: Number,
  currentPhaseText: String
})

// Source panel: 'original' | 'bw' | 'edges'
const sourceView = ref('original')
const proxStatusWidth = computed(() => `${props.currentProximity ?? 0}%`)

const sourceOptions = [
  { key: 'original', label: 'Original' },
  { key: 'bw', label: 'B&W' },
  { key: 'edges', label: 'Edges' },
]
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
    <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 min-h-0">

      <!-- Panel 1: Source View with toggle -->
      <div class="flex flex-col bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden min-h-[280px]">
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

        <!-- Image area -->
        <div class="flex-1 flex items-center justify-center bg-slate-50/50 overflow-hidden relative">
          <img
            v-if="sourceView === 'original' && config?.originalImage"
            :src="config.originalImage"
            alt="Original"
            class="w-full h-full object-contain"
          />
          <img
            v-else-if="sourceView === 'bw' && config?.quantizedImage"
            :src="config.quantizedImage"
            alt="B&W Quantized"
            class="w-full h-full object-contain"
          />
          <img
            v-else-if="sourceView === 'edges' && config?.edgeImage"
            :src="config.edgeImage"
            alt="Edge Map"
            class="w-full h-full object-contain"
          />
          <div v-else class="flex flex-col items-center gap-2 text-slate-300 p-6 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p class="text-xs font-medium">Upload an image to begin</p>
          </div>
        </div>
      </div>

      <!-- Panel 2: Live Canvas -->
      <div class="flex flex-col bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden min-h-[280px]">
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
        <div class="flex-1 flex items-center justify-center overflow-hidden relative bg-slate-50/50">
          <!-- Checkerboard pattern for empty state -->
          <div v-if="!latestCanvasSrc" class="absolute inset-0 opacity-[0.04]"
            style="background-image: repeating-conic-gradient(#888 0% 25%, transparent 0% 50%); background-size: 20px 20px;">
          </div>
          <img
            v-if="latestCanvasSrc"
            :src="latestCanvasSrc"
            alt="Generated Painting"
            class="w-full h-full object-contain z-10"
          />
          <div v-else class="flex flex-col items-center gap-2 text-slate-300 p-6 text-center z-10 relative">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <p class="text-xs font-medium">Engine waiting...</p>
          </div>
        </div>
      </div>

    </div>
  </main>
</template>
