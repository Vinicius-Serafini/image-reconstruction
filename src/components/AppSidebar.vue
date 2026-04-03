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

  <!-- Mobile Overlay (Backdrop) -->
  <transition
    enter-active-class="transition-opacity ease-linear duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity ease-linear duration-300"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="isMobileOpen" @click="isMobileOpen = false" class="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50"></div>
  </transition>

  <!-- Sidebar panel (Drawer on mobile, Flex on Desktop) -->
  <aside
    class="
      fixed inset-y-0 left-0 z-[60] w-[300px] bg-white border-r border-slate-100 shadow-xl overflow-y-auto 
      transition-transform duration-300 ease-in-out transform
      lg:static lg:translate-x-0 lg:shadow-md lg:z-10
    "
    :class="isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
  >
    <!-- Drawer Header (mobile only) -->
    <div class="lg:hidden px-6 py-6 border-b border-slate-100 flex items-center justify-between">
      <div>
        <h3 class="text-sm font-bold text-slate-800 uppercase tracking-widest">Configuration</h3>
        <p class="text-[10px] text-slate-400">Adjust the generation engine</p>
      </div>
      <button @click="isMobileOpen = false" class="p-2 text-slate-400 hover:text-slate-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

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

    <!-- Action Button (Desktop Only) -->
    <div class="hidden lg:block px-5 pb-6 pt-3 border-t border-slate-100">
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

  <!-- Mobile Floating Footer (Task 21) -->
  <div class="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-3rem)] max-w-sm">
    <button
      @click="$emit('toggleEngine')"
      :class="isRunning
        ? 'bg-red-500/90 shadow-red-200/50'
        : 'bg-blue-600/90 shadow-blue-200/50'"
      class="w-full py-4 px-6 text-white font-bold rounded-2xl shadow-xl backdrop-blur-md transition-all active:scale-90 flex items-center justify-center space-x-3 text-base tracking-wider border border-white/20"
    >
      <span v-if="isRunning" class="flex items-center space-x-2">
         <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
           <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
         </svg>
         <span>Pause Generation</span>
      </span>
      <span v-else class="flex items-center space-x-2">
         <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
           <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
         </svg>
         <span>Start Generation</span>
      </span>
    </button>
  </div>
</template>
