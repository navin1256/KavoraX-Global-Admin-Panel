<template>
  <Teleport to="body">
    <div
      v-if="isOpen && lead"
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
                <span class="text-xs font-mono font-semibold text-emerald-400">#{{ lead.id }}</span>
                <AdminBadge
                  :variant="lead.status === 'PENDING' ? 'warning' : 'success'"
                  :label="lead.status"
                />
              </div>
              <h2 class="text-base font-semibold text-white mt-1 tracking-tight">
                {{ lead.name }}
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
            <!-- Contact Profile Card -->
            <div class="space-y-2">
              <h3 class="text-xs font-semibold text-white/70">
                Contact Information
              </h3>
              <div class="p-3.5 rounded-xl bg-[#07070b] border border-white/[0.08] space-y-2.5">
                <div>
                  <span class="text-slate-500 block text-[11px]">Email</span>
                  <a :href="`mailto:${lead.email}`" class="text-emerald-400 hover:underline break-all font-medium text-xs">
                    {{ lead.email }}
                  </a>
                </div>
                <div>
                  <span class="text-slate-500 block text-[11px]">Phone</span>
                  <span class="text-white">{{ lead.phone || 'Not provided' }}</span>
                </div>
                <div>
                  <span class="text-slate-500 block text-[11px]">Company</span>
                  <span class="text-white font-medium">{{ lead.company || 'Enterprise Prospect' }}</span>
                </div>
                <div>
                  <span class="text-slate-500 block text-[11px]">Type</span>
                  <span class="font-mono text-emerald-300">{{ lead.type }}</span>
                </div>
              </div>
            </div>

            <!-- Booking Details (if Demo/Session) -->
            <div v-if="lead.date || lead.timeSlot" class="space-y-2">
              <h3 class="text-xs font-semibold text-white/70">
                Scheduled Appointment
              </h3>
              <div class="p-3.5 rounded-xl bg-[#07070b] border border-white/[0.08] flex items-center justify-between">
                <div>
                  <span class="text-slate-500 block text-[11px]">Preferred Date</span>
                  <span class="text-white font-medium">{{ lead.date || 'To be confirmed' }}</span>
                </div>
                <div class="text-right">
                  <span class="text-slate-500 block text-[11px]">Time Slot</span>
                  <span class="text-emerald-400 font-mono">{{ lead.timeSlot || 'Flexible' }}</span>
                </div>
              </div>
            </div>

            <!-- Requirements / Scope -->
            <div v-if="lead.requirements" class="space-y-2">
              <h3 class="text-xs font-semibold text-white/70">
                Requirements
              </h3>
              <div class="p-3.5 rounded-xl bg-[#07070b] border border-white/[0.08] text-slate-200 leading-relaxed whitespace-pre-wrap">
                {{ lead.requirements }}
              </div>
            </div>

            <!-- Message / Notes -->
            <div v-if="lead.message" class="space-y-2">
              <h3 class="text-xs font-semibold text-white/70">
                Message
              </h3>
              <div class="p-3.5 rounded-xl bg-[#07070b] border border-white/[0.08] text-slate-200 leading-relaxed whitespace-pre-wrap">
                {{ lead.message }}
              </div>
            </div>

            <!-- Record Details -->
            <div class="space-y-2 pt-2 border-t border-white/[0.08]">
              <div class="flex items-center justify-between text-[11px] text-slate-400">
                <span>Lead ID:</span>
                <span class="font-mono text-slate-300">#{{ lead.id }}</span>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-400">
                <span>Date Submitted:</span>
                <span class="font-mono text-slate-300">{{ formatTimestamp(lead.createdAt) }}</span>
              </div>
            </div>
          </div>

          <!-- Drawer Footer -->
          <div class="p-4 border-t border-white/[0.08] bg-[#07070b] flex items-center justify-between gap-3">
            <a
              :href="`mailto:${lead.email}?subject=KavoraX%20Follow-up%20%5B%23${lead.id}%5D`"
              class="flex-1 py-2 px-3 rounded-lg bg-[#10b981] hover:bg-[#059669] text-[#07070b] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Mail class="w-3.5 h-3.5" />
              <span>Compose Reply</span>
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
import type { DemoLeadDto } from '~/types/api'

defineProps<{
  isOpen: boolean
  lead: DemoLeadDto | null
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
