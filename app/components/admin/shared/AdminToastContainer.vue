<template>
  <div class="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none font-sans">
    <TransitionGroup
      enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="[
          'pointer-events-auto p-4 rounded-xl border shadow-xl flex items-start gap-3 transition-opacity',
          toastBgClass(toast.type)
        ]"
      >
        <component
          :is="toastIcon(toast.type)"
          :class="['w-5 h-5 flex-shrink-0 mt-0.5', toastIconColor(toast.type)]"
        />

        <div class="flex-1 min-w-0">
          <h4 v-if="toast.title" class="text-[14px] font-semibold text-white leading-tight mb-0.5">
            {{ toast.title }}
          </h4>
          <p class="text-[13px] text-slate-300 leading-snug break-words">
            {{ toast.message }}
          </p>
        </div>

        <button
          type="button"
          class="text-slate-400 hover:text-white p-1 rounded hover:bg-white/10 transition-colors flex-shrink-0"
          aria-label="Dismiss toast"
          @click="remove(toast.id)"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-vue-next'
import { useAdminToast } from '~/composables/useAdminToast'

const { toasts, remove } = useAdminToast()

const toastBgClass = (type: string) => {
  switch (type) {
    case 'success':
      return 'bg-[#0c141e] border-emerald-500/40 text-emerald-200 shadow-emerald-950/30'
    case 'error':
      return 'bg-[#0c141e] border-rose-500/40 text-rose-200 shadow-rose-950/30'
    case 'warning':
      return 'bg-[#0c141e] border-amber-500/40 text-amber-200 shadow-amber-950/30'
    case 'info':
    default:
      return 'bg-[#0c141e] border-sky-500/40 text-sky-200 shadow-sky-950/30'
  }
}

const toastIconColor = (type: string) => {
  switch (type) {
    case 'success':
      return 'text-emerald-400'
    case 'error':
      return 'text-rose-400'
    case 'warning':
      return 'text-amber-400'
    case 'info':
    default:
      return 'text-sky-400'
  }
}

const toastIcon = (type: string) => {
  switch (type) {
    case 'success':
      return CheckCircle2
    case 'error':
      return AlertCircle
    case 'warning':
      return AlertTriangle
    case 'info':
    default:
      return Info
  }
}
</script>

