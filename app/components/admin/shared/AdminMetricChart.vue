<template>
  <div class="rounded-2xl border border-white/10 bg-[#0c141e] p-5 font-sans flex flex-col justify-between select-none">
    <!-- Chart Header & Period Selector -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
      <div>
        <div class="flex items-center gap-2">
          <h2 class="text-base sm:text-lg font-semibold text-white tracking-tight">
            {{ title }}
          </h2>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
            Live
          </span>
        </div>
        <p class="text-xs text-white/50 mt-0.5">
          {{ description }}
        </p>
      </div>

      <!-- Pill-shaped Period Selector -->
      <div class="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 self-start sm:self-auto">
        <button
          v-for="range in ['This Week', '7D', '30D', '90D']"
          :key="range"
          type="button"
          :class="[
            'px-3 py-1 rounded-full text-xs font-medium transition-colors',
            selectedRange === range
              ? 'bg-[#10b981] text-[#07070b] font-semibold shadow-[0_2px_8px_rgba(16,185,129,0.3)]'
              : 'text-slate-400 hover:text-white'
          ]"
          @click="selectRange(range)"
        >
          {{ range }}
        </button>
      </div>
    </div>

    <!-- Multi-Interval SVG Bar Chart Container -->
    <div class="h-60 w-full relative my-2">
      <!-- Floating Callout / Tooltip Badge -->
      <div class="absolute top-2 right-4 sm:right-12 z-10 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#07070b]/90 border border-emerald-500/30 text-emerald-300 text-xs font-mono shadow-xl">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span class="font-medium text-white">
          {{ hoveredBar ? `${hoveredBar.label}:` : 'Peak Volume:' }}
        </span>
        <span class="text-emerald-400 font-bold tabular-nums">
          {{ hoveredBar ? `${hoveredBar.value} Leads` : `${peakValue} Leads` }}
        </span>
      </div>

      <svg class="w-full h-full overflow-visible" viewBox="0 0 700 200" preserveAspectRatio="none">
        <defs>
          <!-- Regular Bar Emerald Gradient -->
          <linearGradient id="barEmeraldGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22D97A" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#10B981" stop-opacity="0.75" />
          </linearGradient>

          <!-- Peak Bar Gradient -->
          <linearGradient id="barPeakGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34D399" stop-opacity="1" />
            <stop offset="100%" stop-color="#059669" stop-opacity="0.95" />
          </linearGradient>

          <!-- Hovered Bar Gradient -->
          <linearGradient id="barHoverGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6EE7B7" stop-opacity="1" />
            <stop offset="100%" stop-color="#10B981" stop-opacity="1" />
          </linearGradient>
        </defs>

        <!-- Horizontal Background Grid Lines -->
        <line x1="0" y1="35" x2="700" y2="35" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />
        <line x1="0" y1="75" x2="700" y2="75" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />
        <line x1="0" y1="115" x2="700" y2="115" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />
        <line x1="0" y1="155" x2="700" y2="155" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />
        <line x1="0" y1="180" x2="700" y2="180" stroke="rgba(255,255,255,0.12)" />

        <!-- Render Bars -->
        <g
          v-for="(bar, idx) in activeBars"
          :key="idx"
          class="cursor-pointer group"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
        >
          <!-- Background Track Pill -->
          <rect
            :x="bar.x"
            y="25"
            :width="bar.width"
            height="155"
            rx="5"
            ry="5"
            fill="rgba(255,255,255,0.03)"
          />

          <!-- Foreground Bar -->
          <rect
            :x="bar.x"
            :y="bar.y"
            :width="bar.width"
            :height="bar.height"
            rx="5"
            ry="5"
            :fill="hoveredIndex === idx ? 'url(#barHoverGradient)' : bar.isPeak ? 'url(#barPeakGradient)' : 'url(#barEmeraldGradient)'"
          />

          <!-- Top Highlight Line on Each Bar -->
          <line
            :x1="bar.x + 2"
            :y1="bar.y + 1"
            :x2="bar.x + bar.width - 2"
            :y2="bar.y + 1"
            stroke="#ffffff"
            stroke-opacity="0.4"
            stroke-width="1.5"
            stroke-linecap="round"
          />

          <!-- Value Label directly above bar for peak or on hover -->
          <text
            v-if="hoveredIndex === idx || bar.isPeak"
            :x="bar.x + bar.width / 2"
            :y="Math.max(bar.y - 7, 20)"
            text-anchor="middle"
            fill="#34d399"
            font-size="11"
            font-family="'JetBrains Mono', monospace"
            font-weight="600"
          >
            {{ bar.value }}
          </text>
        </g>
      </svg>
    </div>

    <!-- X-Axis Labels (Centered directly under each bar) -->
    <div class="flex items-center justify-between text-[11px] text-slate-400 mt-1 px-1 font-mono">
      <span
        v-for="(bar, idx) in activeBars"
        :key="idx"
        :class="[
          'text-center truncate transition-colors px-0.5',
          hoveredIndex === idx ? 'text-emerald-400 font-semibold' : bar.isPeak ? 'text-slate-200 font-medium' : 'text-slate-400'
        ]"
        :style="{ width: `${100 / activeBars.length}%` }"
      >
        {{ bar.label }}
      </span>
    </div>

    <!-- Summary Metrics Footer with tabular-nums -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 mt-4 border-t border-white/[0.08] font-sans">
      <div>
        <span class="text-xs text-white/50 block">Total Inquiries</span>
        <span class="text-lg font-semibold text-white tracking-tight tabular-nums">{{ totalSubmissions }}</span>
      </div>
      <div>
        <span class="text-xs text-white/50 block">Conversion Rate</span>
        <span class="text-lg font-semibold text-emerald-400 tracking-tight tabular-nums">{{ conversionRate }}</span>
      </div>
      <div>
        <span class="text-xs text-white/50 block">Avg Response Time</span>
        <span class="text-lg font-semibold text-white tracking-tight tabular-nums">4.2 hrs</span>
      </div>
      <div>
        <span class="text-xs text-white/50 block">Resolution SLA</span>
        <span class="text-lg font-semibold text-emerald-400 tracking-tight tabular-nums">99.4%</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    totalLeads?: number
    totalBookings?: number
  }>(),
  {
    title: 'Inbound Lead Trends',
    description: 'Multi-interval volume analysis across demo bookings and session requests',
    totalLeads: 44,
    totalBookings: 26
  }
)

const selectedRange = ref('7D')
const hoveredIndex = ref<number | null>(null)

const selectRange = (range: string) => {
  selectedRange.value = range
  hoveredIndex.value = null
}

const totalSubmissions = computed(() => {
  return props.totalLeads + props.totalBookings
})

const conversionRate = computed(() => {
  if (props.totalLeads === 0) return '0%'
  const rate = Math.round((props.totalBookings / (props.totalLeads || 1)) * 100)
  return `${rate}%`
})

// Multi-interval series datasets
const rangeData: Record<string, { labels: string[]; values: number[] }> = {
  'This Week': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [4, 7, 6, 11, 14, 9, 13]
  },
  '7D': {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    values: [5, 8, 7, 12, 10, 14, 16]
  },
  '30D': {
    labels: ['D1', 'D4', 'D7', 'D10', 'D13', 'D16', 'D19', 'D22', 'D25', 'D28', 'D30'],
    values: [14, 18, 16, 23, 27, 24, 32, 38, 35, 41, 44]
  },
  '90D': {
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
    values: [18, 24, 29, 35, 42, 48, 55, 62, 59, 68, 74, 82]
  }
}

const currentSeries = computed(() => {
  return rangeData[selectedRange.value] ?? rangeData['7D']!
})

const peakValue = computed(() => {
  const vals = currentSeries.value.values
  return vals.length ? Math.max(...vals) : 16
})

interface BarItem {
  label: string
  value: number
  x: number
  y: number
  width: number
  height: number
  isPeak: boolean
}

const activeBars = computed<BarItem[]>(() => {
  const labels = currentSeries.value.labels
  const values = currentSeries.value.values
  const max = Math.max(...values, 1)
  const count = values.length
  const totalWidth = 700
  const baselineY = 180
  const chartHeight = 145 // available vertical range for bar height

  const slotWidth = totalWidth / count
  const barWidth = Math.min(Math.max(slotWidth * 0.48, 16), 44)

  return values.map((val, idx) => {
    const slotCenterX = slotWidth * (idx + 0.5)
    const x = slotCenterX - barWidth / 2
    const barH = Math.max((val / max) * chartHeight, 6)
    const y = baselineY - barH
    const isPeak = val === peakValue.value

    return {
      label: labels[idx] ?? `D${idx + 1}`,
      value: val,
      x,
      y,
      width: barWidth,
      height: barH,
      isPeak
    }
  })
})

const hoveredBar = computed(() => {
  if (hoveredIndex.value === null) return null
  return activeBars.value[hoveredIndex.value] ?? null
})
</script>
