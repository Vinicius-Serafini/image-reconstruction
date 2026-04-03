<script setup>
import { ref } from 'vue'
import ControlSlider from './ControlSlider.vue'
import { normalizeImage } from '../utils/imageNormalization.js'

const props = defineProps({
  config: {
    type: Object,
    required: true
  },
  isRunning: Boolean
})
const emit = defineEmits(['update:config', 'toggleEngine'])

const updateConfig = (key, value) => {
  emit('update:config', { ...props.config, [key]: value })
}

const isProcessing = ref(false)
const isMobileOpen = ref(false)

const handleFileUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  isProcessing.value = true
  try {
    const dataUrl = await normalizeImage(file)
    updateConfig('originalImage', dataUrl)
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
  <!-- Mobile top bar -->
  <div class="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 shadow-sm sticky top-0 z-20">
    <span class="text-lg font-bold text-slate-800 tracking-tight">Genetic Painter</span>
    <button @click="isMobileOpen = !isMobileOpen" class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
      <svg v-if="!isMobileOpen" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  </div>

  <!-- Sidebar panel -->
  <aside
    class="w-full lg:w-[300px] lg:min-h-screen bg-white border-r border-slate-100 shadow-md flex flex-col z-10 overflow-y-auto transition-all"
    :class="isMobileOpen ? 'block' : 'hidden lg:flex'"
  >
    <!-- Header (desktop only) -->
    <div class="hidden lg:block px-6 pt-8 pb-4 border-b border-slate-100">
      <h1 class="text-xl font-bold text-slate-800 tracking-tight">Genetic Painter</h1>
      <p class="text-slate-400 text-xs mt-1">Configure and run the algorithm.</p>
    </div>

    <div class="flex-1 px-5 py-5 space-y-6">
      <!-- Image Upload -->
      <div>
        <h2 class="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-3">Source Image</h2>
        <label class="flex flex-col items-center justify-center w-full h-28 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer group">
          <div class="flex flex-col items-center justify-center">
            <svg class="w-6 h-6 mb-2 text-slate-300 group-hover:text-blue-500 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p class="text-xs text-slate-400 group-hover:text-blue-500 transition-colors">
              <span v-if="isProcessing" class="font-semibold text-blue-500 animate-pulse">Processing...</span>
              <span v-else class="font-semibold">Click to upload</span>
            </p>
            <p class="text-[10px] text-slate-300 mt-0.5">PNG, JPEG supported</p>
          </div>
          <input type="file" class="hidden" accept="image/*" @change="handleFileUpload" :disabled="isProcessing" />
        </label>
      </div>

      <!-- Image Processing -->
      <div>
        <h2 class="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-3">Image Processing</h2>
        <div class="bg-slate-50 rounded-xl p-4 shadow-sm border border-slate-100">
          <ControlSlider 
            label="Shades of Gray" 
            :min="1" :max="10" :step="1" 
            :modelValue="config.shadesOfGray"
            @update:modelValue="val => updateConfig('shadesOfGray', val)" />
        </div>
      </div>

      <!-- Brush Settings -->
      <div>
        <h2 class="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-3">Brush Settings</h2>
        <div class="bg-slate-50 rounded-xl p-4 shadow-sm border border-slate-100 space-y-1">
          <ControlSlider 
            label="Size Variance" 
            :min="0" :max="100" :step="1" unit="%"
            :modelValue="config.brushSizeVar"
            @update:modelValue="val => updateConfig('brushSizeVar', val)" />
          <ControlSlider 
            label="Size Mutation Chance" 
            :min="0" :max="100" :step="1" unit="%"
            :modelValue="config.sizeMutationChance"
            @update:modelValue="val => updateConfig('sizeMutationChance', val)" />
          <ControlSlider 
            label="Brush Flow" 
            :min="1" :max="100" :step="1" unit="%"
            :modelValue="config.brushFlow"
            @update:modelValue="val => updateConfig('brushFlow', val)" />
          <ControlSlider 
            label="Angle Variance" 
            :min="0" :max="180" :step="1" unit="°"
            :modelValue="config.brushAngleVar"
            @update:modelValue="val => updateConfig('brushAngleVar', val)" />
          <ControlSlider 
            label="Angle Mutation Chance" 
            :min="0" :max="100" :step="1" unit="%"
            :modelValue="config.angleMutationChance"
            @update:modelValue="val => updateConfig('angleMutationChance', val)" />
        </div>
      </div>

      <!-- Generation -->
      <div>
        <h2 class="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-3">Generation</h2>
        <div class="bg-slate-50 rounded-xl p-4 shadow-sm border border-slate-100">
          <ControlSlider 
            label="Target Proximity" 
            :min="1" :max="100" :step="1" unit="%"
            :modelValue="config.targetProximity"
            @update:modelValue="val => updateConfig('targetProximity', val)" />
        </div>
      </div>
    </div>

    <!-- Action Button -->
    <div class="px-5 pb-6 pt-3 border-t border-slate-100">
      <button
        @click="$emit('toggleEngine')"
        :class="isRunning
          ? 'bg-red-500 hover:bg-red-600 focus:ring-red-400'
          : 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-400'"
        class="w-full py-3 px-4 text-white font-semibold rounded-xl shadow-md transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm tracking-wide"
      >
        {{ isRunning ? '⏸ Pause Engine' : '▶ Start Generation' }}
      </button>
    </div>
  </aside>
</template>
