<template>
  <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-5 font-sans">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h2 class="text-base sm:text-lg font-semibold text-white tracking-tight">
          Recent Activity
        </h2>
        <p class="text-xs text-white/50 mt-0.5">
          Latest actions and updates across the platform
        </p>
      </div>
      <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
        Audit Log
      </span>
    </div>

    <!-- Activity Stream -->
    <div class="divide-y divide-white/[0.06]">
      <div
        v-for="item in activities"
        :key="item.id"
        class="py-3 flex items-start justify-between gap-3 first:pt-0 last:pb-0"
      >
        <div class="flex items-start gap-3">
          <div
            :class="[
              'w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 mt-0.5',
              typeBadgeClasses(item.type)
            ]"
          >
            <component :is="typeIcon(item.type)" class="w-3.5 h-3.5" />
          </div>
          <div>
            <p class="text-[13px] text-white/80">
              <span class="font-medium text-white">{{ item.user }}</span>
              {{ ' ' }}{{ item.action }}{{ ' ' }}
              <span class="text-emerald-400 font-medium">{{ item.target }}</span>
            </p>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-xs text-white/45">
                {{ item.timeAgo }}
              </span>
              <span class="text-white/20 text-xs">•</span>
              <span class="text-[11px] text-white/45">
                {{ item.type }}
              </span>
            </div>
          </div>
        </div>

        <span class="text-[11px] text-white/40 font-mono border border-white/10 px-1.5 py-0.5 rounded bg-white/[0.02] hidden sm:inline-block">
          #{{ item.id }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import {
  Package,
  Workflow,
  Mail,
  FileText,
  SlidersHorizontal
} from 'lucide-vue-next'
import { useActivityApi } from '~/composables/useActivityApi'

const { activities, fetchActivities } = useActivityApi()

onMounted(() => {
  fetchActivities()
})

const typeIcon = (type: string) => {
  switch (type) {
    case 'product':
      return Package
    case 'solution':
      return Workflow
    case 'enquiry':
      return Mail
    case 'content':
      return FileText
    case 'system':
    default:
      return SlidersHorizontal
  }
}

const typeBadgeClasses = (type: string) => {
  switch (type) {
    case 'product':
      return 'border-emerald-800/50 bg-emerald-950/40 text-emerald-400'
    case 'solution':
      return 'border-sky-800/50 bg-sky-950/40 text-sky-400'
    case 'enquiry':
      return 'border-amber-800/50 bg-amber-950/40 text-amber-400'
    case 'content':
      return 'border-purple-800/50 bg-purple-950/40 text-purple-400'
    case 'system':
    default:
      return 'border-slate-700/60 bg-[#141F2E] text-slate-300'
  }
}
</script>
