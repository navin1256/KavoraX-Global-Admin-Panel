<template>
  <div class="space-y-6">
    <!-- Header -->
    <AdminPageHeader
      title="Solutions"
      description="Configure enterprise solution architectures, target sectors, and deployment blueprints."
    >
      <template #badge>
        <span class="text-xs font-mono text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 tabular-nums">
          {{ solutions.length }} Architectures
        </span>
      </template>

      <template #actions>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
          @click="openAddModal"
        >
          <Plus class="w-3.5 h-3.5" />
          <span>New Solution</span>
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
          placeholder="Search solutions by title, sector, or slug..."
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

      <div class="flex flex-wrap items-center gap-2 justify-start md:justify-end">
        <select
          v-model="selectedDeployment"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="All">All Deployments</option>
          <option value="Dedicated Cloud">Dedicated Cloud</option>
          <option value="Hybrid Edge">Hybrid Edge</option>
          <option value="On-Premises">On-Premises</option>
          <option value="Multi-Region">Multi-Region</option>
        </select>

        <select
          v-model="selectedStatus"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Draft">Draft</option>
          <option value="In Review">In Review</option>
        </select>

        <button
          v-if="searchQuery || selectedDeployment !== 'All' || selectedStatus !== 'All'"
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

    <!-- Solutions Data Table -->
    <div class="rounded-2xl border border-white/[0.08] bg-[#0c141e] overflow-hidden font-sans">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="bg-[#07070b] border-b border-white/[0.08] text-white/60 uppercase text-[11px] font-semibold tracking-wider font-sans not-italic">
            <tr>
              <th scope="col" class="py-3.5 px-4 min-w-[260px]">Solution Title & Slug</th>
              <th scope="col" class="py-3.5 px-4 min-w-[160px]">Target Sector</th>
              <th scope="col" class="py-3.5 px-4 min-w-[140px]">Deployment Model</th>
              <th scope="col" class="py-3.5 px-4 min-w-[120px]">Status</th>
              <th scope="col" class="py-3.5 px-4 min-w-[120px]">Last Modified</th>
              <th scope="col" class="py-3.5 px-4 text-right min-w-[100px]">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr
              v-for="item in filteredSolutions"
              :key="item.id"
              class="hover:bg-white/[0.025] transition-colors group"
            >
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-colors shrink-0">
                    <Workflow class="w-4 h-4" />
                  </div>
                  <div>
                    <span class="font-medium text-white group-hover:text-emerald-300 transition-colors block text-sm">
                      {{ item.title }}
                    </span>
                    <span class="text-[11px] font-mono text-slate-400 block mt-0.5">
                      /solutions/{{ item.slug }}
                    </span>
                  </div>
                </div>
              </td>
              <td class="py-3.5 px-4 text-slate-300 font-medium">
                {{ item.targetSector }}
              </td>
              <td class="py-3.5 px-4">
                <span class="font-mono text-[11px] text-slate-300 border border-white/10 px-2.5 py-1 rounded-md bg-[#07070b] inline-block">
                  {{ item.deploymentModel }}
                </span>
              </td>
              <td class="py-3.5 px-4">
                <button
                  type="button"
                  class="cursor-pointer"
                  title="Click to toggle status"
                  @click="handleToggleStatus(item.id)"
                >
                  <AdminBadge
                    :variant="item.status === 'Active' ? 'success' : item.status === 'Draft' ? 'warning' : 'neutral'"
                    :label="item.status"
                  />
                </button>
              </td>
              <td class="py-3.5 px-4 font-mono text-slate-400 text-xs tabular-nums">
                {{ item.updatedAt || item.lastModified }}
              </td>
              <td class="py-3.5 px-4 text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/30 border border-transparent transition-colors"
                    title="Edit Solution"
                    @click="openEditModal(item)"
                  >
                    <Edit3 class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 border border-transparent transition-colors"
                    title="Delete Solution"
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
      <div v-if="filteredSolutions.length === 0" class="p-10 text-center">
        <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mx-auto mb-3">
          <Workflow class="w-6 h-6" />
        </div>
        <h4 class="text-sm font-semibold text-white">No Solutions Found</h4>
        <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          No solutions match your current filter criteria. Try adjusting keywords or resetting filters.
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
        <span>Showing <strong class="text-white font-semibold tabular-nums">{{ filteredSolutions.length }}</strong> of <strong class="text-white font-semibold tabular-nums">{{ solutions.length }}</strong> items</span>
        <span class="font-mono text-[11px] text-slate-400 tabular-nums">Total Solutions: <span class="text-emerald-400 font-semibold">{{ solutions.length }}</span></span>
      </div>
    </div>

    <!-- Solution Create/Edit Modal Dialog -->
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
              {{ editingId ? 'Edit Solution' : 'Add New Solution' }}
            </h3>
            <button
              type="button"
              class="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors"
              @click="closeModal"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <form class="space-y-4 text-xs" @submit.prevent="handleSaveSolution">
            <div>
              <label class="block text-slate-300 font-medium mb-1">Solution Title</label>
              <input
                v-model="solutionForm.title"
                required
                type="text"
                placeholder="e.g. Sovereign Intelligence Fabric"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">URL Slug</label>
                <input
                  v-model="solutionForm.slug"
                  required
                  type="text"
                  placeholder="e.g. sovereign-intelligence"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">Target Sector</label>
                <input
                  v-model="solutionForm.targetSector"
                  required
                  type="text"
                  placeholder="e.g. Defense & Public Sector"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">Deployment Model</label>
                <select
                  v-model="solutionForm.deploymentModel"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                >
                  <option value="Dedicated Cloud">Dedicated Cloud</option>
                  <option value="Hybrid Edge">Hybrid Edge</option>
                  <option value="On-Premises">On-Premises</option>
                  <option value="Multi-Region">Multi-Region</option>
                </select>
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">Status</label>
                <select
                  v-model="solutionForm.status"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="In Review">In Review</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Architecture Overview</label>
              <textarea
                v-model="solutionForm.overview"
                rows="3"
                placeholder="Brief technical summary of this solution architecture..."
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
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
                {{ editingId ? 'Update Solution' : 'Save Solution' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Delete Confirmation Dialog -->
    <AdminConfirmDialog
      :is-open="isDeleteDialogOpen"
      title="Delete Solution"
      :message="`Are you sure you want to delete '${itemToDelete?.title}'?`"
      confirm-text="Delete Solution"
      :is-destructive="true"
      @confirm="handleExecuteDelete"
      @cancel="isDeleteDialogOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  Workflow,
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
import { useSolutionsApi } from '~/composables/useSolutionsApi'
import { useAdminToast } from '~/composables/useAdminToast'
import type { SolutionItem } from '~/types/admin'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Solutions — KavoraX Global Admin'
})

const { solutions, fetchSolutions, createSolution, updateSolution, deleteSolution, toggleStatus } = useSolutionsApi()
const toast = useAdminToast()

const searchQuery = ref('')
const selectedDeployment = ref('All')
const selectedStatus = ref('All')

const isModalOpen = ref(false)
const editingId = ref<string | null>(null)
const solutionForm = ref<Partial<SolutionItem>>({
  title: '',
  slug: '',
  targetSector: 'Defense & Public Sector',
  deploymentModel: 'Dedicated Cloud',
  status: 'Active',
  overview: ''
})

const isDeleteDialogOpen = ref(false)
const itemToDelete = ref<SolutionItem | null>(null)

onMounted(async () => {
  await fetchSolutions()
})

const filteredSolutions = computed(() => {
  return solutions.value.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.targetSector.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesDeployment = selectedDeployment.value === 'All' || item.deploymentModel === selectedDeployment.value
    const matchesStatus = selectedStatus.value === 'All' || item.status === selectedStatus.value
    return matchesSearch && matchesDeployment && matchesStatus
  })
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedDeployment.value = 'All'
  selectedStatus.value = 'All'
}

const openAddModal = () => {
  editingId.value = null
  solutionForm.value = {
    title: '',
    slug: '',
    targetSector: 'Defense & Public Sector',
    deploymentModel: 'Dedicated Cloud',
    status: 'Active',
    overview: ''
  }
  isModalOpen.value = true
}

const openEditModal = (item: SolutionItem) => {
  editingId.value = item.id
  solutionForm.value = { ...item }
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  editingId.value = null
}

const handleSaveSolution = async () => {
  try {
    if (editingId.value) {
      await updateSolution({
        ...solutionForm.value,
        id: editingId.value,
        updatedAt: new Date().toISOString().slice(0, 10)
      } as SolutionItem)
      toast.success('Solution updated successfully.')
    } else {
      await createSolution({
        ...solutionForm.value,
        updatedAt: new Date().toISOString().slice(0, 10)
      })
      toast.success('Solution created successfully.')
    }
    closeModal()
  } catch (err: any) {
    toast.error(err.message || 'Failed to save solution.')
  }
}

const confirmDelete = (item: SolutionItem) => {
  itemToDelete.value = item
  isDeleteDialogOpen.value = true
}

const handleExecuteDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await deleteSolution(itemToDelete.value.id)
    toast.success(`Solution '${itemToDelete.value.title}' deleted.`)
  } catch (err: any) {
    toast.error('Failed to delete solution.')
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
