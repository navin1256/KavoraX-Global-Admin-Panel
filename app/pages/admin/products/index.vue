<template>
  <div class="space-y-6">
    <!-- Header -->
    <AdminPageHeader
      title="Products"
      description="Manage enterprise product catalog, tiers, and visibility across public channels."
    >
      <template #badge>
        <span class="text-xs font-mono text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full bg-emerald-500/10 tabular-nums">
          {{ products.length }} Active SKUs
        </span>
      </template>

      <template #actions>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-[#0c141e] text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors shadow-sm"
            @click="handleExportCatalog"
          >
            <Download class="w-3.5 h-3.5 text-slate-400" />
            <span>Export Catalog</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
            @click="openAddModal"
          >
            <Plus class="w-3.5 h-3.5" />
            <span>New Product</span>
          </button>
        </div>
      </template>
    </AdminPageHeader>

    <!-- 1. Compact Catalog Summary Strip Above Filters (4-card metric strip) -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 font-sans">
      <!-- Total Products -->
      <div class="rounded-xl border border-white/10 bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Total Products</span>
          <div class="w-7 h-7 rounded-lg border border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Package class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums font-heading">
            {{ totalProductsCount }}
          </span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">
            100% catalog mapped
          </span>
        </div>
      </div>

      <!-- Active SKUs -->
      <div class="rounded-xl border border-white/10 bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Active SKUs</span>
          <div class="w-7 h-7 rounded-lg border border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <CheckCircle2 class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-emerald-400 tracking-tight tabular-nums font-heading">
            {{ activeProductsCount }}
          </span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">
            Live in production
          </span>
        </div>
      </div>

      <!-- Draft & Staging -->
      <div class="rounded-xl border border-white/10 bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Draft / Staging</span>
          <div class="w-7 h-7 rounded-lg border border-amber-500/20 bg-amber-500/10 flex items-center justify-center text-amber-400">
            <Clock class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-amber-400 tracking-tight tabular-nums font-heading">
            {{ draftProductsCount }}
          </span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">
            Pending publication
          </span>
        </div>
      </div>

      <!-- Catalog Coverage -->
      <div class="rounded-xl border border-white/10 bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Catalog Coverage</span>
          <div class="w-7 h-7 rounded-lg border border-sky-500/20 bg-sky-500/10 flex items-center justify-center text-sky-400">
            <Layers class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums font-heading">
            {{ uniqueCategories.length }} Cat • {{ uniqueTiers.length }} Tiers
          </span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">
            Enterprise architectures
          </span>
        </div>
      </div>
    </div>

    <!-- 2. Tighter, Better-Balanced Search & Filter Bar -->
    <div class="rounded-xl border border-white/10 bg-[#0c141e] p-3.5 font-sans flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
      <!-- Search Input -->
      <div class="relative flex-1 max-w-md">
        <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search products by title, SKU, or tier..."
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

      <!-- Filter Controls & Sorting -->
      <div class="flex flex-wrap items-center gap-2 justify-start md:justify-end">
        <!-- Category Filter -->
        <select
          v-model="selectedCategory"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="All">All Categories</option>
          <option v-for="cat in availableCategories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>

        <!-- Status Filter -->
        <select
          v-model="selectedStatus"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Draft">Draft</option>
          <option value="Archived">Archived</option>
        </select>

        <!-- Sort Filter -->
        <select
          v-model="sortBy"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="name-asc">Sort: Name (A-Z)</option>
          <option value="name-desc">Sort: Name (Z-A)</option>
          <option value="code">Sort: SKU Code</option>
        </select>

        <!-- Reset Button -->
        <button
          v-if="isFiltered"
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

    <!-- 3. Cleaner, Higher-Craft Product Table -->
    <div class="rounded-2xl border border-white/10 bg-[#0c141e] overflow-hidden font-sans">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="bg-[#07070b] border-b border-white/10 text-slate-400 uppercase text-[11px] font-semibold tracking-wider font-sans not-italic">
            <tr>
              <th scope="col" class="py-3.5 px-4 min-w-[280px]">Product Name & SKU</th>
              <th scope="col" class="py-3.5 px-4 min-w-[140px]">Category</th>
              <th scope="col" class="py-3.5 px-4 min-w-[140px]">Tier</th>
              <th scope="col" class="py-3.5 px-4 min-w-[120px]">Status</th>
              <th scope="col" class="py-3.5 px-4 min-w-[120px]">Last Updated</th>
              <th scope="col" class="py-3.5 px-4 text-right min-w-[110px]">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr
              v-for="item in filteredProducts"
              :key="item.id"
              class="hover:bg-white/[0.025] transition-colors group"
            >
              <!-- Product Name & SKU -->
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-3">
                  <div
                    :class="[
                      'w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors',
                      item.status === 'Active'
                        ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                        : item.status === 'Draft'
                          ? 'border-amber-500/25 bg-amber-500/10 text-amber-400'
                          : 'border-slate-700 bg-slate-800/40 text-slate-400'
                    ]"
                  >
                    <Package class="w-4 h-4" />
                  </div>
                  <div>
                    <span class="font-medium text-white group-hover:text-emerald-300 transition-colors block text-sm">
                      {{ item.name }}
                    </span>
                    <span class="text-[11px] font-mono text-slate-400 block mt-0.5">
                      {{ item.code }}
                    </span>
                  </div>
                </div>
              </td>

              <!-- Category -->
              <td class="py-3.5 px-4 text-slate-300 font-medium">
                {{ item.category }}
              </td>

              <!-- Tier -->
              <td class="py-3.5 px-4">
                <span class="font-mono text-[11px] text-slate-300 border border-white/10 px-2.5 py-1 rounded-md bg-[#07070b] inline-block">
                  {{ item.tier }}
                </span>
              </td>

              <!-- Status Toggle Badge -->
              <td class="py-3.5 px-4">
                <button
                  type="button"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer"
                  :class="[
                    item.status === 'Active'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/20'
                      : item.status === 'Draft'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/25 hover:bg-amber-500/20'
                        : 'bg-slate-800/80 text-slate-400 border border-slate-700/60 hover:bg-slate-800'
                  ]"
                  title="Click to toggle status"
                  @click="handleToggleStatus(item.id)"
                >
                  <span
                    :class="[
                      'w-1.5 h-1.5 rounded-full',
                      item.status === 'Active' ? 'bg-emerald-400 animate-pulse' : item.status === 'Draft' ? 'bg-amber-400' : 'bg-slate-400'
                    ]"
                  />
                  <span>{{ item.status }}</span>
                </button>
              </td>

              <!-- Last Updated -->
              <td class="py-3.5 px-4 font-mono text-slate-400 text-xs tabular-nums">
                {{ item.updatedAt }}
              </td>

              <!-- Actions -->
              <td class="py-3.5 px-4 text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/30 border border-transparent transition-colors"
                    title="Edit Product"
                    @click="openEditModal(item)"
                  >
                    <Edit3 class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 border border-transparent transition-colors"
                    title="Delete Product"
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
      <div v-if="filteredProducts.length === 0" class="p-10 text-center">
        <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mx-auto mb-3">
          <Package class="w-6 h-6" />
        </div>
        <h4 class="text-sm font-semibold text-white">No Products Found</h4>
        <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          No products match your current search or filter criteria. Try adjusting keywords or resetting filters.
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
      <div class="py-3.5 px-5 border-t border-white/10 bg-[#07070b]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
        <span>Showing <strong class="text-white font-semibold tabular-nums">{{ filteredProducts.length }}</strong> of <strong class="text-white font-semibold tabular-nums">{{ products.length }}</strong> items</span>
        <span class="font-mono text-[11px] text-slate-400 tabular-nums">Total Products: <span class="text-emerald-400 font-semibold">{{ products.length }}</span></span>
      </div>
    </div>

    <!-- Product Create/Edit Modal Dialog -->
    <Teleport to="body">
      <div
        v-if="isModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 font-sans"
        role="dialog"
        aria-modal="true"
      >
        <div class="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0c141e] p-6 shadow-2xl space-y-4">
          <div class="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 class="text-base font-semibold text-white tracking-tight font-heading">
              {{ editingId ? 'Edit Product' : 'Add New Product' }}
            </h3>
            <button
              type="button"
              class="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors"
              @click="closeModal"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <form class="space-y-4 text-xs" @submit.prevent="handleSaveProduct">
            <div>
              <label class="block text-slate-300 font-medium mb-1">Product Title</label>
              <input
                v-model="productForm.name"
                required
                type="text"
                placeholder="e.g. Distributed Ledger Fabric"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">Product Code (SKU)</label>
                <input
                  v-model="productForm.code"
                  required
                  type="text"
                  placeholder="e.g. KX-DLF-01"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">Category</label>
                <select
                  v-model="productForm.category"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                >
                  <option value="Core Platform">Core Platform</option>
                  <option value="AI Infrastructure">AI Infrastructure</option>
                  <option value="Cloud Security">Cloud Security</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">Service Tier</label>
                <select
                  v-model="productForm.tier"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                >
                  <option value="Enterprise Standard">Enterprise Standard</option>
                  <option value="Enterprise">Enterprise</option>
                  <option value="Sovereign">Sovereign</option>
                  <option value="Core">Core</option>
                  <option value="Mission Critical">Mission Critical</option>
                  <option value="Sovereign Cloud">Sovereign Cloud</option>
                  <option value="Developer Sandbox">Developer Sandbox</option>
                </select>
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">Initial Status</label>
                <select
                  v-model="productForm.status"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Description</label>
              <textarea
                v-model="productForm.description"
                rows="3"
                placeholder="Brief summary of product architecture and features..."
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div class="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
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
                {{ editingId ? 'Update Product' : 'Save Product' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- Delete Confirmation Dialog -->
    <AdminConfirmDialog
      :is-open="isDeleteDialogOpen"
      title="Delete Product"
      :message="`Are you sure you want to delete '${itemToDelete?.name}'? This action will remove it from the catalog.`"
      confirm-text="Delete Product"
      :is-destructive="true"
      @confirm="handleExecuteDelete"
      @cancel="isDeleteDialogOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  Package,
  Plus,
  Search,
  Download,
  Edit3,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  Layers,
  RotateCcw
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminConfirmDialog from '~/components/admin/shared/AdminConfirmDialog.vue'
import { useProductsApi } from '~/composables/useProductsApi'
import { useAdminToast } from '~/composables/useAdminToast'
import type { ProductItem } from '~/types/admin'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Products — KavoraX Global Admin'
})

const { products, fetchProducts, createProduct, updateProduct, deleteProduct, toggleStatus } = useProductsApi()
const toast = useAdminToast()

const searchQuery = ref('')
const selectedCategory = ref('All')
const selectedStatus = ref('All')
const sortBy = ref<'newest' | 'name-asc' | 'name-desc' | 'code'>('newest')

const isModalOpen = ref(false)
const editingId = ref<string | null>(null)
const productForm = ref<Partial<ProductItem>>({
  name: '',
  code: '',
  category: 'Core Platform',
  tier: 'Enterprise Standard',
  status: 'Active',
  description: ''
})

const isDeleteDialogOpen = ref(false)
const itemToDelete = ref<ProductItem | null>(null)

onMounted(async () => {
  await fetchProducts()
})

// Summary counts
const totalProductsCount = computed(() => products.value.length)
const activeProductsCount = computed(() => products.value.filter(p => p.status === 'Active').length)
const draftProductsCount = computed(() => products.value.filter(p => p.status === 'Draft' || p.status === 'Archived').length)

const uniqueCategories = computed(() => {
  const cats = new Set(products.value.map(p => p.category).filter(Boolean))
  return Array.from(cats)
})

const uniqueTiers = computed(() => {
  const tiers = new Set(products.value.map(p => p.tier).filter(Boolean))
  return Array.from(tiers)
})

const availableCategories = computed(() => {
  const defaults = ['Core Platform', 'AI Infrastructure', 'Cloud Security']
  const set = new Set([...defaults, ...uniqueCategories.value])
  return Array.from(set)
})

const isFiltered = computed(() => {
  return (
    searchQuery.value.trim() !== '' ||
    selectedCategory.value !== 'All' ||
    selectedStatus.value !== 'All' ||
    sortBy.value !== 'newest'
  )
})

const filteredProducts = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  const result = products.value.filter(item => {
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.tier.toLowerCase().includes(q)
    const matchesCategory = selectedCategory.value === 'All' || item.category === selectedCategory.value
    const matchesStatus = selectedStatus.value === 'All' || item.status === selectedStatus.value
    return matchesSearch && matchesCategory && matchesStatus
  })

  // Sorting
  if (sortBy.value === 'name-asc') {
    result.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy.value === 'name-desc') {
    result.sort((a, b) => b.name.localeCompare(a.name))
  } else if (sortBy.value === 'code') {
    result.sort((a, b) => a.code.localeCompare(b.code))
  } else if (sortBy.value === 'newest') {
    result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  }

  return result
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'All'
  selectedStatus.value = 'All'
  sortBy.value = 'newest'
}

const openAddModal = () => {
  editingId.value = null
  productForm.value = {
    name: '',
    code: '',
    category: 'Core Platform',
    tier: 'Enterprise Standard',
    status: 'Active',
    description: ''
  }
  isModalOpen.value = true
}

const openEditModal = (item: ProductItem) => {
  editingId.value = item.id
  productForm.value = { ...item }
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  editingId.value = null
}

const handleSaveProduct = async () => {
  try {
    if (editingId.value) {
      await updateProduct({
        ...productForm.value,
        id: editingId.value,
        updatedAt: new Date().toISOString().slice(0, 10)
      } as ProductItem)
      toast.success('Product updated successfully.')
    } else {
      await createProduct({
        ...productForm.value,
        updatedAt: new Date().toISOString().slice(0, 10)
      })
      toast.success('Product created successfully.')
    }
    closeModal()
  } catch (err: any) {
    toast.error(err.message || 'Failed to save product.')
  }
}

const confirmDelete = (item: ProductItem) => {
  itemToDelete.value = item
  isDeleteDialogOpen.value = true
}

const handleExecuteDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await deleteProduct(itemToDelete.value.id)
    toast.success(`Product '${itemToDelete.value.name}' deleted.`)
  } catch (err: any) {
    toast.error('Failed to delete product.')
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

const handleExportCatalog = () => {
  if (!products.value.length) return
  const headers = ['ID', 'Name', 'SKU', 'Category', 'Tier', 'Status', 'UpdatedAt', 'Description']
  const rows = products.value.map(p => [
    p.id,
    `"${(p.name || '').replace(/"/g, '""')}"`,
    p.code,
    `"${(p.category || '').replace(/"/g, '""')}"`,
    `"${(p.tier || '').replace(/"/g, '""')}"`,
    p.status,
    p.updatedAt,
    `"${(p.description || '').replace(/"/g, '""')}"`
  ])
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement('a')
  link.setAttribute('href', encodedUri)
  link.setAttribute('download', `kavorax_products_catalog_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  toast.success(`Exported ${products.value.length} products to CSV.`)
}
</script>
