<template>
  <div class="flex flex-col items-center justify-center text-center p-8 sm:p-12 border border-dashed border-white/10 rounded-xl bg-white/[0.02] font-sans">
    <div class="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mb-4">
      <slot name="icon">
        <component :is="resolvedIcon" v-if="resolvedIcon" class="w-6 h-6 text-emerald-400" />
      </slot>
    </div>
    <h3 class="text-base font-semibold text-white mb-1 tracking-tight">
      {{ title }}
    </h3>
    <p class="text-xs sm:text-sm font-normal text-white/50 max-w-md mb-5 leading-relaxed">
      {{ description }}
    </p>
    <div v-if="$slots.action" class="flex items-center gap-3">
      <slot name="action" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Inbox,
  Package,
  Workflow,
  Building2,
  FileQuestion,
  Image,
  Search
} from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    title: string
    description: string
    iconName?: string
  }>(),
  {
    iconName: 'Inbox'
  }
)

const resolvedIcon = computed(() => {
  switch (props.iconName) {
    case 'Package':
      return Package
    case 'Workflow':
      return Workflow
    case 'Building2':
      return Building2
    case 'Image':
      return Image
    case 'Search':
      return Search
    case 'Inbox':
    default:
      return Inbox
  }
})
</script>
