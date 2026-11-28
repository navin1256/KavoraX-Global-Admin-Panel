<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 font-sans"
      role="dialog"
      aria-modal="true"
    >
      <div
        class="w-full max-w-md bg-[#0c141e] border border-white/[0.08] rounded-2xl p-6 shadow-2xl space-y-4"
      >
        <div class="flex items-start gap-3.5">
          <div
            :class="[
              'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
              isDestructive ? 'bg-rose-950/60 text-rose-400 border border-rose-800/50' : 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/50'
            ]"
          >
            <AlertTriangle v-if="isDestructive" class="w-5 h-5" />
            <Info v-else class="w-5 h-5" />
          </div>

          <div class="flex-1 min-w-0">
            <h3 class="text-base sm:text-lg font-semibold text-white tracking-tight leading-snug">
              {{ title }}
            </h3>
            <p class="text-sm text-white/70 mt-1 leading-relaxed">
              {{ message }}
            </p>
          </div>
        </div>

        <div class="flex items-center justify-end gap-3 pt-3 border-t border-white/[0.08]">
          <button
            type="button"
            class="px-4 py-2 rounded-xl text-sm font-medium text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            @click="onCancel"
          >
            {{ cancelText }}
          </button>
          <button
            type="button"
            :class="[
              'px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm',
              isDestructive
                ? 'bg-rose-600 hover:bg-rose-500 text-white'
                : 'bg-[#10b981] hover:bg-[#059669] text-[#07070b]'
            ]"
            @click="onConfirm"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { AlertTriangle, Info } from 'lucide-vue-next'

withDefaults(
  defineProps<{
    isOpen: boolean
    title: string
    message: string
    confirmText?: string
    cancelText?: string
    isDestructive?: boolean
  }>(),
  {
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    isDestructive: true
  }
)

const emit = defineEmits<{
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const onConfirm = () => emit('confirm')
const onCancel = () => emit('cancel')
</script>
