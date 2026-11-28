<template>
  <Teleport to="body">
    <div
      v-if="isOpen && message"
      class="fixed inset-0 z-50 overflow-hidden font-sans"
      role="dialog"
      aria-modal="true"
    >
      <!-- Backdrop without blur for 60fps -->
      <div
        class="fixed inset-0 bg-black/80 transition-opacity"
        @click="$emit('close')"
      />

      <div class="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div class="w-screen max-w-md bg-[#0c141e] border-l border-white/[0.08] shadow-2xl flex flex-col">
          <!-- Drawer Header -->
          <div class="p-5 border-b border-white/[0.08] flex items-center justify-between bg-[#07070b]">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-mono font-semibold text-emerald-400">#{{ message.id }}</span>
                <AdminBadge
                  :variant="message.status === 'RECEIVED' ? 'warning' : 'success'"
                  :label="message.status"
                />
              </div>
              <h2 class="text-base font-semibold text-white mt-1 tracking-tight">
                {{ message.name }}
              </h2>
            </div>
            <button
              type="button"
              class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close drawer"
              @click="$emit('close')"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- Drawer Body -->
          <div class="flex-1 overflow-y-auto p-5 space-y-5 text-xs text-slate-300">
            <!-- Contact Card -->
            <div class="space-y-2">
              <h3 class="text-xs font-semibold text-white/70">
                Sender Information
              </h3>
              <div class="p-3.5 rounded-xl bg-[#07070b] border border-white/[0.08] space-y-2.5">
                <div>
                  <span class="text-slate-500 block text-[11px]">Email</span>
                  <a :href="`mailto:${message.email}`" class="text-emerald-400 hover:underline break-all font-medium text-xs">
                    {{ message.email }}
                  </a>
                </div>
                <div>
                  <span class="text-slate-500 block text-[11px]">Company</span>
                  <span class="text-white font-medium">{{ message.company || 'Direct Contact' }}</span>
                </div>
                <div v-if="message.subject">
                  <span class="text-slate-500 block text-[11px]">Subject</span>
                  <span class="text-slate-200 font-medium">{{ message.subject }}</span>
                </div>
              </div>
            </div>

            <!-- Inbound Message -->
            <div class="space-y-2">
              <h3 class="text-xs font-semibold text-white/70">
                Inquiry Details
              </h3>
              <div class="p-3.5 rounded-xl bg-[#07070b] border border-white/[0.08] text-slate-200 leading-relaxed whitespace-pre-wrap">
                {{ message.message }}
              </div>
            </div>

            <!-- Record Details -->
            <div class="space-y-2 pt-2 border-t border-white/[0.08]">
              <div class="flex items-center justify-between text-[11px] text-slate-400">
                <span>Inquiry ID:</span>
                <span class="font-mono text-slate-300">#{{ message.id }}</span>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-400">
                <span>Submitted:</span>
                <span class="font-mono text-slate-300">{{ formatTimestamp(message.createdAt) }}</span>
              </div>
            </div>
          </div>

          <!-- Drawer Footer -->
          <div class="p-4 border-t border-white/[0.08] bg-[#07070b] flex items-center justify-between gap-3">
            <a
              :href="`mailto:${message.email}?subject=Re:%20${encodeURIComponent(message.subject || 'Inquiry Follow-up')}`"
              class="flex-1 py-2 px-3 rounded-lg bg-[#10b981] hover:bg-[#059669] text-[#07070b] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Mail class="w-3.5 h-3.5" />
              <span>Reply to Message</span>
            </a>
            <button
              type="button"
              class="px-3.5 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-slate-300 text-xs transition-colors"
              @click="$emit('close')"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { X, Mail } from 'lucide-vue-next'
import AdminBadge from '~/components/admin/shared/AdminBadge.vue'
import type { ContactMessageDto } from '~/types/api'

defineProps<{
  isOpen: boolean
  message: ContactMessageDto | null
}>()

defineEmits<{
  (e: 'close'): void
}>()

const formatTimestamp = (iso?: string) => {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
