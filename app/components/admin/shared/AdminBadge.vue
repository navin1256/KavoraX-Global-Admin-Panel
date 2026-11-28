<template>
  <span
    :class="[
      'inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border font-sans',
      variantClasses
    ]"
  >
    <span
      v-if="dot"
      :class="['w-1.5 h-1.5 rounded-full mr-1.5', dotClasses]"
      aria-hidden="true"
    />
    <slot>{{ label }}</slot>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    variant?: 'success' | 'warning' | 'info' | 'neutral' | 'danger'
    label?: string
    dot?: boolean
  }>(),
  {
    variant: 'neutral',
    label: '',
    dot: true
  }
)

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
    case 'warning':
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    case 'danger':
      return 'bg-rose-500/10 text-rose-400 border-rose-500/20'
    case 'info':
      return 'bg-sky-500/10 text-sky-400 border-sky-500/20'
    case 'neutral':
    default:
      return 'bg-white/5 text-white/70 border-white/10'
  }
})

const dotClasses = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-emerald-400'
    case 'warning':
      return 'bg-amber-400'
    case 'danger':
      return 'bg-rose-400'
    case 'info':
      return 'bg-sky-400'
    case 'neutral':
    default:
      return 'bg-slate-400'
  }
})
</script>
