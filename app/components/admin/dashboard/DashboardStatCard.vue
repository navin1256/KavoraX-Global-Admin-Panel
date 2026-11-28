<template>
  <div
    class="rounded-2xl border border-white/10 bg-[#0c141e] p-5 hover:border-white/20 transition-colors flex flex-col justify-between font-sans select-none"
  >
    <!-- Top Row: Metric Label on Left + Rounded Icon Container on Right -->
    <div class="flex items-center justify-between gap-3 mb-3">
      <span class="text-xs font-medium text-white/70 font-sans">
        {{ label }}
      </span>
      <div class="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 flex-shrink-0">
        <component :is="resolvedIcon" class="w-4 h-4 text-slate-400" />
      </div>
    </div>

    <!-- Middle Row: Large Bold tabular-nums Value + Compact Emerald Trend Pill (No duplicate 44 44) -->
    <div class="flex items-baseline justify-between gap-2 my-1">
      <span class="text-3xl font-bold text-white tracking-tight font-heading tabular-nums">
        {{ value }}
      </span>

      <!-- Trend / Status Pill (Percentage or status indicator) -->
      <span
        v-if="change"
        :class="[
          'text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono',
          trend === 'up'
            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
            : trend === 'warning' || trend === 'down'
            ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
            : 'bg-white/5 text-slate-300 border border-white/10'
        ]"
      >
        <TrendingUp v-if="trend === 'up'" class="w-3 h-3" />
        <AlertCircle v-else-if="trend === 'warning'" class="w-3 h-3" />
        <span>{{ change }}</span>
      </span>
    </div>

    <!-- Bottom Row: Clean Comparison / Sub-caption -->
    <div class="mt-2 pt-2 border-t border-white/5">
      <p class="text-xs text-slate-400 leading-normal">
        {{ description || 'vs. previous period' }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Package,
  Workflow,
  Mail,
  FileText,
  Users,
  Activity,
  TrendingUp,
  AlertCircle
} from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    label: string
    value: string
    change?: string
    trend?: 'up' | 'down' | 'neutral' | 'warning'
    description?: string
    iconName?: string
  }>(),
  {
    change: '',
    trend: 'neutral',
    description: '',
    iconName: 'Package'
  }
)

const resolvedIcon = computed(() => {
  switch (props.iconName) {
    case 'Package':
      return Package
    case 'Workflow':
      return Workflow
    case 'Mail':
      return Mail
    case 'FileText':
      return FileText
    case 'Users':
      return Users
    default:
      return Activity
  }
})
</script>
