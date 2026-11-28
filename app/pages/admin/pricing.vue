<template>
  <div class="space-y-6">
    <!-- Header -->
    <AdminPageHeader
      title="Pricing Plans"
      description="Manage commercial subscription tiers, feature entitlements, pricing models, and public billing visibility."
    >
      <template #badge>
        <span class="text-xs font-mono text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 tabular-nums">
          {{ plans.length }} Tiers Active
        </span>
      </template>

      <template #actions>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
          @click="openAddModal"
        >
          <Plus class="w-3.5 h-3.5" />
          <span>New Plan Tier</span>
        </button>
      </template>
    </AdminPageHeader>

    <!-- Pricing Tiers List / Tier Breakdown (Replaced identical clones with clean structured layout) -->
    <div class="space-y-4 font-sans">
      <div
        v-for="plan in plans"
        :key="plan.id"
        :class="[
          'rounded-2xl border bg-[#0c141e] p-5 transition-colors',
          plan.badge === 'Most Popular' ? 'border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.05)]' : 'border-white/[0.08]'
        ]"
      >
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <!-- Left: Plan Identity & Price -->
          <div class="lg:w-72 shrink-0">
            <div class="flex items-center gap-2 mb-1.5">
              <span class="text-base font-semibold text-white tracking-tight">
                {{ plan.name }}
              </span>
              <span
                v-if="plan.badge"
                :class="[
                  'text-[10px] font-mono px-2 py-0.5 rounded-full border',
                  plan.badge === 'Most Popular'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                    : 'bg-white/5 text-white/70 border-white/10'
                ]"
              >
                {{ plan.badge }}
              </span>
            </div>

            <div class="flex items-baseline gap-1 mt-1">
              <span class="text-2xl sm:text-3xl font-bold text-white tracking-tight tabular-nums font-heading">
                {{ plan.price }}
              </span>
              <span class="text-xs text-slate-400 font-mono">{{ plan.interval }}</span>
            </div>

            <p class="text-xs text-white/60 mt-1.5 leading-relaxed">
              {{ plan.tagline }}
            </p>

            <span class="inline-block mt-2 text-[11px] font-mono text-slate-400">
              Target: {{ plan.targetAudience }}
            </span>
          </div>

          <!-- Middle: Included Entitlements & Features -->
          <div class="flex-1 lg:border-l lg:border-white/[0.08] lg:pl-6 py-1">
            <span class="text-xs font-medium text-white/50 block mb-2.5">
              Entitlements & Included Modules:
            </span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              <div
                v-for="(feature, idx) in plan.features"
                :key="idx"
                class="flex items-start gap-2"
              >
                <Check class="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span class="leading-snug">{{ feature }}</span>
              </div>
            </div>
          </div>

          <!-- Right: Actions -->
          <div class="flex items-center lg:flex-col justify-end gap-2 lg:w-36 shrink-0 lg:border-l lg:border-white/[0.08] lg:pl-6 pt-3 lg:pt-0 border-t border-white/[0.08] lg:border-t-0">
            <button
              type="button"
              class="w-full px-3 py-1.5 rounded-lg text-xs font-medium border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors"
              @click="openEditModal(plan)"
            >
              Configure Tier
            </button>
            <button
              type="button"
              class="px-2 py-1.5 rounded-lg text-xs text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="Delete Plan"
              @click="confirmDelete(plan)"
            >
              <Trash2 class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Plan Edit / Add Modal Dialog -->
    <Teleport to="body">
      <div
        v-if="isModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 font-sans"
        role="dialog"
        aria-modal="true"
      >
        <div class="w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#0c141e] p-6 shadow-2xl space-y-4">
          <div class="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h3 class="text-base font-semibold text-white tracking-tight font-sans">
              {{ editingId ? 'Configure Pricing Tier' : 'Add New Pricing Tier' }}
            </h3>
            <button
              type="button"
              class="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors"
              @click="closeModal"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <form class="space-y-4 text-xs" @submit.prevent="handleSavePlan">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">Tier Name</label>
                <input
                  v-model="planForm.name"
                  required
                  type="text"
                  placeholder="e.g. Enterprise Foundation"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">Badge Tag</label>
                <input
                  v-model="planForm.badge"
                  type="text"
                  placeholder="e.g. Most Popular"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">Price Label</label>
                <input
                  v-model="planForm.price"
                  required
                  type="text"
                  placeholder="e.g. $4,500"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">Billing Interval</label>
                <input
                  v-model="planForm.interval"
                  required
                  type="text"
                  placeholder="e.g. / month"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Tagline</label>
              <input
                v-model="planForm.tagline"
                required
                type="text"
                placeholder="e.g. Dedicated cloud compute with SLA guarantee"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Target Audience</label>
              <input
                v-model="planForm.targetAudience"
                required
                type="text"
                placeholder="e.g. Scaling enterprise teams & fintech platforms"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Entitlements (One per line)</label>
              <textarea
                v-model="featuresText"
                rows="4"
                placeholder="Sub-millisecond API Gateway&#10;Up to 50 Autonomous Agents&#10;99.99% Availability SLA"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div class="flex items-center justify-end gap-2.5 pt-3 border-t border-white/[0.08]">
              <button
                type="button"
                class="px-3.5 py-2 rounded-lg text-xs border border-white/10 hover:bg-white/5 text-slate-300 transition-colors"
                @click="closeModal"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 rounded-lg text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_8px_rgba(16,185,129,0.2)]"
              >
                {{ editingId ? 'Update Tier' : 'Save Tier' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Delete Confirmation Dialog -->
    <AdminConfirmDialog
      :is-open="isDeleteDialogOpen"
      title="Delete Plan Tier"
      :message="`Are you sure you want to delete '${itemToDelete?.name}'?`"
      confirm-text="Delete Plan"
      :is-destructive="true"
      @confirm="handleExecuteDelete"
      @cancel="isDeleteDialogOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  Plus,
  Check,
  Trash2,
  X
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminConfirmDialog from '~/components/admin/shared/AdminConfirmDialog.vue'
import { usePricingApi } from '~/composables/usePricingApi'
import { useAdminToast } from '~/composables/useAdminToast'
import type { PricingPlan } from '~/types/admin'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Pricing Plans — KavoraX Global Admin'
})

const { plans, fetchPlans, createPlan, updatePlan, deletePlan } = usePricingApi()
const toast = useAdminToast()

const isModalOpen = ref(false)
const editingId = ref<string | null>(null)
const planForm = ref<Partial<PricingPlan>>({
  name: '',
  price: '',
  interval: '',
  tagline: '',
  badge: '',
  targetAudience: '',
  status: 'Active'
})
const featuresText = ref('')

const isDeleteDialogOpen = ref(false)
const itemToDelete = ref<PricingPlan | null>(null)

onMounted(async () => {
  await fetchPlans()
})

const openAddModal = () => {
  editingId.value = null
  planForm.value = {
    name: '',
    price: '',
    interval: '/ month',
    tagline: '',
    badge: '',
    targetAudience: '',
    status: 'Active'
  }
  featuresText.value = ''
  isModalOpen.value = true
}

const openEditModal = (plan: PricingPlan) => {
  editingId.value = plan.id
  planForm.value = { ...plan }
  featuresText.value = (plan.features || []).join('\n')
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  editingId.value = null
}

const handleSavePlan = async () => {
  const parsedFeatures = featuresText.value
    .split('\n')
    .map(f => f.trim())
    .filter(Boolean)

  try {
    if (editingId.value) {
      await updatePlan({
        ...planForm.value,
        id: editingId.value,
        features: parsedFeatures
      } as PricingPlan)
      toast.success('Pricing plan updated successfully.')
    } else {
      await createPlan({
        ...planForm.value,
        features: parsedFeatures
      })
      toast.success('Pricing plan created successfully.')
    }
    closeModal()
  } catch (err: any) {
    toast.error(err.message || 'Failed to save pricing plan.')
  }
}

const confirmDelete = (plan: PricingPlan) => {
  itemToDelete.value = plan
  isDeleteDialogOpen.value = true
}

const handleExecuteDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await deletePlan(itemToDelete.value.id)
    toast.success(`Plan '${itemToDelete.value.name}' deleted.`)
  } catch (err: any) {
    toast.error('Failed to delete pricing plan.')
  } finally {
    isDeleteDialogOpen.value = false
    itemToDelete.value = null
  }
}
</script>
