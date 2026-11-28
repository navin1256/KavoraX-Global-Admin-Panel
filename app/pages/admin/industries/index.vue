<template>
  <div class="space-y-6">
    <!-- Header -->
    <AdminPageHeader
      title="Industries"
      description="Manage industry verticals, compliance frameworks, and specialized sector solutions."
    >
      <template #badge>
        <span class="text-xs font-mono text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 tabular-nums">
          {{ industries.length }} Verticals
        </span>
      </template>

      <template #actions>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
          @click="openAddModal"
        >
          <Plus class="w-3.5 h-3.5" />
          <span>Add Vertical</span>
        </button>
      </template>
    </AdminPageHeader>

    <!-- Search & Filter Controls -->
    <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-3.5 font-sans flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
      <div class="relative flex-1 max-w-md">
        <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by industry name, code, or compliance..."
          class="w-full pl-9 pr-8 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors"
        />
        <button
          v-if="searchQuery"
          type="button"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5"
          @click="searchQuery = ''"
        >
          <X class="w-3.5 h-3.5" />
        </button>
      </div>

      <div class="flex items-center gap-2 justify-start md:justify-end">
        <select
          v-model="selectedStatus"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Under Review">Under Review</option>
        </select>

        <button
          v-if="searchQuery || selectedStatus !== 'All'"
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          title="Reset search and filters"
          @click="resetFilters"
        >
          <RotateCcw class="w-3.5 h-3.5 text-slate-400" />
          <span>Reset</span>
        </button>
      </div>
    </div>

    <!-- Industries Table -->
    <div class="rounded-2xl border border-white/[0.08] bg-[#0c141e] overflow-hidden font-sans">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="bg-[#07070b] border-b border-white/[0.08] text-white/60 uppercase text-[11px] font-semibold tracking-wider font-sans not-italic">
            <tr>
              <th scope="col" class="py-3.5 px-4 min-w-[240px]">Industry Vertical</th>
              <th scope="col" class="py-3.5 px-4 min-w-[120px]">Code</th>
              <th scope="col" class="py-3.5 px-4 min-w-[200px]">Compliance Framework</th>
              <th scope="col" class="py-3.5 px-4 min-w-[140px]">Active Solutions</th>
              <th scope="col" class="py-3.5 px-4 min-w-[120px]">Status</th>
              <th scope="col" class="py-3.5 px-4 text-right min-w-[100px]">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr
              v-for="item in filteredIndustries"
              :key="item.id"
              class="hover:bg-white/[0.025] transition-colors group"
            >
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-colors shrink-0">
                    <Building2 class="w-4 h-4" />
                  </div>
                  <span class="font-medium text-white group-hover:text-emerald-300 transition-colors text-sm">
                    {{ item.name }}
                  </span>
                </div>
              </td>
              <td class="py-3.5 px-4 font-mono text-[11px] text-slate-400">
                {{ item.verticalCode }}
              </td>
              <td class="py-3.5 px-4">
                <span class="font-mono text-[11px] text-slate-300 border border-white/10 px-2 py-0.5 rounded bg-[#07070b]">
                  {{ item.compliance }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-slate-300 font-medium tabular-nums">
                {{ item.activePlaybooks }} solutions
              </td>
              <td class="py-3.5 px-4">
                <button
                  type="button"
                  class="cursor-pointer"
                  title="Click to toggle status"
                  @click="handleToggleStatus(item.id)"
                >
                  <AdminBadge
                    :variant="item.status === 'Active' ? 'success' : 'neutral'"
                    :label="item.status"
                  />
                </button>
              </td>
              <td class="py-3.5 px-4 text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/30 border border-transparent transition-colors"
                    title="Edit Vertical"
                    @click="openEditModal(item)"
                  >
                    <Edit3 class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 border border-transparent transition-colors"
                    title="Delete Vertical"
                    @click="confirmDelete(item)"
                  >
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="filteredIndustries.length === 0" class="p-10 text-center">
        <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mx-auto mb-3">
          <Building2 class="w-6 h-6" />
        </div>
        <h4 class="text-sm font-semibold text-white">No Industry Verticals Found</h4>
        <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          No verticals match your current search or status filter.
        </p>
        <button
          type="button"
          class="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 transition-colors"
          @click="resetFilters"
        >
          <RotateCcw class="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      <!-- Table Footer -->
      <div class="py-3.5 px-5 border-t border-white/[0.08] bg-[#07070b]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
        <span>Showing <strong class="text-white font-semibold tabular-nums">{{ filteredIndustries.length }}</strong> of <strong class="text-white font-semibold tabular-nums">{{ industries.length }}</strong> items</span>
        <span class="font-mono text-[11px] text-slate-400 tabular-nums">Total Verticals: <span class="text-emerald-400 font-semibold">{{ industries.length }}</span></span>
      </div>
    </div>

    <!-- Industry Create/Edit Modal Dialog -->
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
              {{ editingId ? 'Edit Industry Vertical' : 'Add Industry Vertical' }}
            </h3>
            <button
              type="button"
              class="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors"
              @click="closeModal"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <form class="space-y-4 text-xs" @submit.prevent="handleSaveIndustry">
            <div>
              <label class="block text-slate-300 font-medium mb-1">Industry Name</label>
              <input
                v-model="industryForm.name"
                required
                type="text"
                placeholder="e.g. Defense & Strategic Aerospace"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">Vertical Code</label>
                <input
                  v-model="industryForm.verticalCode"
                  required
                  type="text"
                  placeholder="e.g. DEF-01"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">Status</label>
                <select
                  v-model="industryForm.status"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                >
                  <option value="Active">Active</option>
                  <option value="Under Review">Under Review</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Compliance Framework</label>
              <input
                v-model="industryForm.compliance"
                required
                type="text"
                placeholder="e.g. FedRAMP High • DoD IL6 • ITAR Compliant"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Active Solutions Count</label>
              <input
                v-model.number="industryForm.activePlaybooks"
                type="number"
                min="0"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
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
                {{ editingId ? 'Update Vertical' : 'Save Vertical' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Delete Confirmation Dialog -->
    <AdminConfirmDialog
      :is-open="isDeleteDialogOpen"
      title="Delete Industry Vertical"
      :message="`Are you sure you want to delete '${itemToDelete?.name}'?`"
      confirm-text="Delete Vertical"
      :is-destructive="true"
      @confirm="handleExecuteDelete"
      @cancel="isDeleteDialogOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  Building2,
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  RotateCcw
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminBadge from '~/components/admin/shared/AdminBadge.vue'
import AdminConfirmDialog from '~/components/admin/shared/AdminConfirmDialog.vue'
import { useIndustriesApi } from '~/composables/useIndustriesApi'
import { useAdminToast } from '~/composables/useAdminToast'
import type { IndustryItem } from '~/types/admin'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Industries — KavoraX Global Admin'
})

const { industries, fetchIndustries, createIndustry, updateIndustry, deleteIndustry, toggleStatus } = useIndustriesApi()
const toast = useAdminToast()

const searchQuery = ref('')
const selectedStatus = ref('All')

const isModalOpen = ref(false)
const editingId = ref<string | null>(null)
const industryForm = ref<Partial<IndustryItem>>({
  name: '',
  verticalCode: '',
  compliance: '',
  activePlaybooks: 0,
  status: 'Active'
})

const isDeleteDialogOpen = ref(false)
const itemToDelete = ref<IndustryItem | null>(null)

onMounted(async () => {
  await fetchIndustries()
})

const filteredIndustries = computed(() => {
  return industries.value.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.verticalCode.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (item.compliance || '').toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = selectedStatus.value === 'All' || item.status === selectedStatus.value
    return matchesSearch && matchesStatus
  })
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedStatus.value = 'All'
}

const openAddModal = () => {
  editingId.value = null
  industryForm.value = {
    name: '',
    verticalCode: '',
    compliance: '',
    activePlaybooks: 0,
    status: 'Active'
  }
  isModalOpen.value = true
}

const openEditModal = (item: IndustryItem) => {
  editingId.value = item.id
  industryForm.value = { ...item }
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  editingId.value = null
}

const handleSaveIndustry = async () => {
  try {
    if (editingId.value) {
      await updateIndustry({
        ...industryForm.value,
        id: editingId.value
      } as IndustryItem)
      toast.success('Industry vertical updated.')
    } else {
      await createIndustry({
        ...industryForm.value
      })
      toast.success('Industry vertical created.')
    }
    closeModal()
  } catch (err: any) {
    toast.error(err.message || 'Failed to save industry.')
  }
}

const confirmDelete = (item: IndustryItem) => {
  itemToDelete.value = item
  isDeleteDialogOpen.value = true
}

const handleExecuteDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await deleteIndustry(itemToDelete.value.id)
    toast.success(`Industry '${itemToDelete.value.name}' deleted.`)
  } catch (err: any) {
    toast.error('Failed to delete industry.')
  } finally {
    isDeleteDialogOpen.value = false
    itemToDelete.value = null
  }
}

const handleToggleStatus = async (id: string) => {
  try {
    const updated = await toggleStatus(id)
    if (updated) {
      toast.info(`Status changed to ${updated.status}.`)
    }
  } catch (err: any) {
    toast.error('Failed to update status.')
  }
}
</script>
