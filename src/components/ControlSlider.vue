<script setup>
defineProps({
  modelValue: {
    type: Number,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  step: {
    type: Number,
    default: 1
  },
  unit: {
    type: String,
    default: ''
  }
})
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex flex-col gap-1.5 mb-4">
    <div class="flex justify-between items-center">
      <label class="text-sm font-medium text-slate-600">{{ label }}</label>
      <span class="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md min-w-[3rem] text-center">
        {{ modelValue }}{{ unit }}
      </span>
    </div>
    <input 
      type="range" 
      :min="min" 
      :max="max" 
      :step="step" 
      :value="modelValue" 
      @input="$emit('update:modelValue', Number($event.target.value))"
      class="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:bg-slate-300 transition-colors"
    >
  </div>
</template>
