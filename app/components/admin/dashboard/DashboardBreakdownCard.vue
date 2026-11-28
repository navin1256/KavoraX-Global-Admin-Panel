<template>
  <div class="rounded-2xl border border-white/[0.08] bg-[#0c141e] p-5 font-sans flex flex-col justify-between select-none">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <div>
        <h2 class="text-base sm:text-lg font-semibold text-white tracking-tight">
          Lead & Inquiry Breakdown
        </h2>
        <p class="text-xs text-white/50 mt-0.5">
          Channel distribution and pipeline ratios
        </p>
      </div>
      <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
        Distribution
      </span>
    </div>

    <!-- Segmented Bars & Distribution -->
    <div class="space-y-4 my-2">
      <!-- Item 1: Demo Walkthroughs -->
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
            <span class="font-medium text-white">Demo Walkthroughs</span>
          </div>
          <div class="flex items-center gap-2 font-mono tabular-nums">
            <span class="text-white font-semibold">{{ demoBookings }}</span>
            <span class="text-slate-400 text-[11px]">({{ demoPercent }}%)</span>
          </div>
        </div>
        <div class="h-2 w-full rounded-full bg-white/5 overflow-hidden">
          <div
            class="h-full rounded-full bg-[#10b981]"
            :style="{ width: `${demoPercent}%` }"
          />
        </div>
      </div>

      <!-- Item 2: Executive Briefings -->
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" />
            <span class="font-medium text-white">Executive Briefings</span>
          </div>
          <div class="flex items-center gap-2 font-mono tabular-nums">
            <span class="text-white font-semibold">{{ sessionRequests }}</span>
            <span class="text-slate-400 text-[11px]">({{ sessionPercent }}%)</span>
          </div>
        </div>
        <div class="h-2 w-full rounded-full bg-white/5 overflow-hidden">
          <div
            class="h-full rounded-full bg-[#06b6d4]"
            :style="{ width: `${sessionPercent}%` }"
          />
        </div>
      </div>

      <!-- Item 3: Direct Inquiries -->
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
            <span class="font-medium text-white">General Inquiries</span>
          </div>
          <div class="flex items-center gap-2 font-mono tabular-nums">
            <span class="text-white font-semibold">{{ enquiries }}</span>
            <span class="text-slate-400 text-[11px]">({{ enquiryPercent }}%)</span>
          </div>
        </div>
        <div class="h-2 w-full rounded-full bg-white/5 overflow-hidden">
          <div
            class="h-full rounded-full bg-[#f59e0b]"
            :style="{ width: `${enquiryPercent}%` }"
          />
        </div>
      </div>
    </div>

    <!-- 4 Compact Operational Metric Tiles -->
    <div class="grid grid-cols-2 gap-2.5 pt-4 mt-4 border-t border-white/[0.08] font-sans">
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
        <span class="text-xs text-white/50 font-normal">Demo Held Rate</span>
        <div class="flex items-baseline justify-between mt-1.5">
          <span class="text-base font-semibold text-white tabular-nums">78.5%</span>
          <span class="text-[11px] font-mono text-emerald-400 font-medium">+4.2%</span>
        </div>
      </div>

      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
        <span class="text-xs text-white/50 font-normal">Average SLA</span>
        <div class="flex items-baseline justify-between mt-1.5">
          <span class="text-base font-semibold text-white tabular-nums">4.2 hrs</span>
          <span class="text-[11px] font-mono text-emerald-400 font-medium">99.4%</span>
        </div>
      </div>

      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
        <span class="text-xs text-white/50 font-normal">Qualified Rate</span>
        <div class="flex items-baseline justify-between mt-1.5">
          <span class="text-base font-semibold text-white tabular-nums">84.2%</span>
          <span class="text-[11px] font-mono text-emerald-400 font-medium">+3.1%</span>
        </div>
      </div>

      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col justify-between">
        <span class="text-xs text-white/50 font-normal">Pipeline Cycle</span>
        <div class="flex items-baseline justify-between mt-1.5">
          <span class="text-base font-semibold text-white tabular-nums">5.8 days</span>
          <span class="text-[11px] font-mono text-white/40">Stable</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    demoBookings?: number
    sessionRequests?: number
    enquiries?: number
    pendingCount?: number
  }>(),
  {
    demoBookings: 26,
    sessionRequests: 14,
    enquiries: 4,
    pendingCount: 3
  }
)

const total = computed(() => {
  return (props.demoBookings + props.sessionRequests + props.enquiries) || 1
})

const demoPercent = computed(() => {
  return Math.round((props.demoBookings / total.value) * 100)
})

const sessionPercent = computed(() => {
  return Math.round((props.sessionRequests / total.value) * 100)
})

const enquiryPercent = computed(() => {
  return Math.max(0, 100 - demoPercent.value - sessionPercent.value)
})
</script>
