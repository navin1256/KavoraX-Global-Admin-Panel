<template>
  <div class="space-y-6">
    <!-- Header -->
    <AdminPageHeader
      title="Media Library"
      description="Manage brand assets, product screenshots, diagrams, and public website images."
    >
      <template #badge>
        <span class="text-xs font-mono text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 tabular-nums">
          {{ mediaList.length }} Assets
        </span>
      </template>

      <template #actions>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
          @click="isUploadModalOpen = true"
        >
          <UploadCloud class="w-3.5 h-3.5" />
          <span>Upload Asset</span>
        </button>
      </template>
    </AdminPageHeader>

    <!-- Controls: Search & View Toggle -->
    <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-3.5 font-sans flex flex-col sm:flex-row gap-3 items-center justify-between">
      <div class="relative w-full sm:w-80">
        <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search media files by name..."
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

      <div class="flex items-center gap-1.5">
        <button
          type="button"
          :class="[
            'p-2 rounded-lg border transition-colors',
            viewMode === 'grid'
              ? 'bg-white/10 text-white border-white/20'
              : 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
          ]"
          title="Grid View"
          @click="viewMode = 'grid'"
        >
          <Grid class="w-4 h-4" />
        </button>
        <button
          type="button"
          :class="[
            'p-2 rounded-lg border transition-colors',
            viewMode === 'list'
              ? 'bg-white/10 text-white border-white/20'
              : 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
          ]"
          title="List View"
          @click="viewMode = 'list'"
        >
          <List class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Media Grid / List -->
    <div v-if="filteredMedia.length === 0" class="p-10 text-center rounded-2xl border border-white/[0.08] bg-[#0c141e] font-sans">
      <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mx-auto mb-3">
        <UploadCloud class="w-6 h-6" />
      </div>
      <h4 class="text-sm font-semibold text-white">No Media Assets Found</h4>
      <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
        Upload images or adjust your search keywords to view assets.
      </p>
      <button
        type="button"
        class="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 transition-colors"
        @click="isUploadModalOpen = true"
      >
        <UploadCloud class="w-3.5 h-3.5" />
        <span>Upload First Asset</span>
      </button>
    </div>

    <!-- Grid View -->
    <div
      v-else-if="viewMode === 'grid'"
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 font-sans"
    >
      <div
        v-for="asset in filteredMedia"
        :key="asset.id"
        class="group rounded-xl border border-white/[0.08] bg-[#0c141e] overflow-hidden flex flex-col justify-between hover:border-white/20 transition-colors"
      >
        <div class="h-32 w-full bg-[#07070b] flex items-center justify-center p-2 relative overflow-hidden">
          <img
            :src="asset.url"
            :alt="asset.name"
            class="max-h-full max-w-full object-contain"
          />
          <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              class="p-1.5 rounded-lg bg-black/80 hover:bg-black text-slate-200 hover:text-emerald-400 transition-colors"
              title="Copy URL"
              @click="copyUrl(asset.url)"
            >
              <Copy class="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              class="p-1.5 rounded-lg bg-black/80 hover:bg-black text-slate-200 hover:text-rose-400 transition-colors"
              title="Delete Asset"
              @click="confirmDelete(asset)"
            >
              <Trash2 class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div class="p-2.5 border-t border-white/[0.08]">
          <span class="text-xs font-medium text-white truncate block" :title="asset.name">
            {{ asset.name }}
          </span>
          <div class="flex items-center justify-between text-[10px] text-slate-400 mt-1 font-mono">
            <span>{{ asset.size }}</span>
            <span class="uppercase">{{ asset.format || asset.mimeType?.split('/')[1] || 'IMAGE' }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- List View -->
    <div v-else class="rounded-2xl border border-white/[0.08] bg-[#0c141e] overflow-hidden font-sans">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="bg-[#07070b] border-b border-white/[0.08] text-white/60 uppercase text-[11px] font-semibold tracking-wider font-sans not-italic">
            <tr>
              <th scope="col" class="py-3 px-4 min-w-[200px]">Preview & Name</th>
              <th scope="col" class="py-3 px-4 min-w-[200px]">File Path</th>
              <th scope="col" class="py-3 px-4 min-w-[100px]">Format</th>
              <th scope="col" class="py-3 px-4 min-w-[100px]">Size</th>
              <th scope="col" class="py-3 px-4 min-w-[120px]">Added</th>
              <th scope="col" class="py-3 px-4 text-right min-w-[80px]">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr
              v-for="asset in filteredMedia"
              :key="asset.id"
              class="hover:bg-white/[0.025] transition-colors"
            >
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg border border-white/10 bg-[#07070b] flex items-center justify-center overflow-hidden shrink-0">
                    <img :src="asset.url" :alt="asset.name" class="max-h-full max-w-full object-contain" />
                  </div>
                  <span class="font-medium text-white">{{ asset.name }}</span>
                </div>
              </td>
              <td class="py-3 px-4 font-mono text-[11px] text-slate-400 truncate max-w-xs">
                {{ asset.url }}
              </td>
              <td class="py-3 px-4 font-mono uppercase text-[11px] text-slate-300">
                {{ asset.format || asset.mimeType?.split('/')[1] || 'IMAGE' }}
              </td>
              <td class="py-3 px-4 font-mono text-[11px] text-slate-400">
                {{ asset.size }}
              </td>
              <td class="py-3 px-4 font-mono text-[11px] text-slate-400">
                {{ asset.uploadedAt }}
              </td>
              <td class="py-3 px-4 text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                    title="Copy URL"
                    @click="copyUrl(asset.url)"
                  >
                    <Copy class="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete Asset"
                    @click="confirmDelete(asset)"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Upload Asset Modal -->
    <Teleport to="body">
      <div
        v-if="isUploadModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 font-sans"
        role="dialog"
        aria-modal="true"
      >
        <div class="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#0c141e] p-6 shadow-2xl space-y-4">
          <div class="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h3 class="text-base font-semibold text-white tracking-tight font-sans">
              Upload Media Asset
            </h3>
            <button
              type="button"
              class="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors"
              @click="isUploadModalOpen = false"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="space-y-4 text-xs">
            <div
              class="border-2 border-dashed border-white/10 hover:border-emerald-500/50 rounded-xl p-8 text-center transition-colors cursor-pointer bg-[#07070b]"
              @click="triggerFileInput"
            >
              <UploadCloud class="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p class="text-slate-200 font-medium">Click to select an image</p>
              <p class="text-slate-500 text-[11px] mt-1">PNG, JPG, SVG, WebP up to 5MB</p>
              <input
                ref="fileInputRef"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleFileSelected"
              />
            </div>

            <div v-if="selectedFileName" class="p-3 rounded-lg bg-[#07070b] border border-white/10 flex items-center justify-between">
              <span class="text-white truncate font-medium">{{ selectedFileName }}</span>
              <span class="text-emerald-400 text-[11px]">Ready to upload</span>
            </div>

            <div class="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                class="px-3.5 py-1.5 rounded-lg text-xs border border-white/10 hover:bg-white/5 text-slate-300 transition-colors"
                @click="isUploadModalOpen = false"
              >
                Cancel
              </button>
              <button
                type="button"
                :disabled="!selectedFileBase64 || isUploading"
                class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors disabled:opacity-50"
                @click="handleUpload"
              >
                {{ isUploading ? 'Uploading...' : 'Confirm Upload' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Delete Confirmation Dialog -->
    <AdminConfirmDialog
      :is-open="isDeleteDialogOpen"
      title="Delete Asset"
      :message="`Are you sure you want to delete '${assetToDelete?.name}'?`"
      confirm-text="Delete Asset"
      :is-destructive="true"
      @confirm="handleExecuteDelete"
      @cancel="isDeleteDialogOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  UploadCloud,
  Search,
  Grid,
  List,
  Copy,
  Trash2,
  X
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminConfirmDialog from '~/components/admin/shared/AdminConfirmDialog.vue'
import { useMediaApi } from '~/composables/useMediaApi'
import { useAdminToast } from '~/composables/useAdminToast'
import type { MediaItem } from '~/types/admin'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Media Library — KavoraX Global Admin'
})

const { mediaList, fetchMedia, uploadMedia, deleteMedia } = useMediaApi()
const toast = useAdminToast()

const searchQuery = ref('')
const viewMode = ref<'grid' | 'list'>('grid')
const isUploadModalOpen = ref(false)
const fileInputRef = ref<HTMLInputElement | null>(null)
const selectedFileName = ref('')
const selectedFileBase64 = ref('')
const isUploading = ref(false)

const isDeleteDialogOpen = ref(false)
const assetToDelete = ref<MediaItem | null>(null)

onMounted(async () => {
  await fetchMedia()
})

const filteredMedia = computed(() => {
  if (!searchQuery.value.trim()) return mediaList.value
  const q = searchQuery.value.toLowerCase().trim()
  return mediaList.value.filter((m: MediaItem) => m.name.toLowerCase().includes(q))
})

const triggerFileInput = () => {
  fileInputRef.value?.click()
}

const handleFileSelected = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (!input.files || !input.files[0]) return
  const file = input.files[0]
  selectedFileName.value = file.name

  const reader = new FileReader()
  reader.onload = () => {
    selectedFileBase64.value = reader.result as string
  }
  reader.readAsDataURL(file)
}

const handleUpload = async () => {
  if (!selectedFileBase64.value || !selectedFileName.value) return
  isUploading.value = true
  try {
    await uploadMedia(selectedFileName.value, selectedFileBase64.value)
    toast.success(`Asset '${selectedFileName.value}' uploaded.`)
    isUploadModalOpen.value = false
    selectedFileName.value = ''
    selectedFileBase64.value = ''
  } catch (err: any) {
    toast.error(err.message || 'Upload failed.')
  } finally {
    isUploading.value = false
  }
}

const copyUrl = async (url: string) => {
  try {
    await navigator.clipboard.writeText(url)
    toast.info('Asset URL copied to clipboard.')
  } catch (err) {
    toast.error('Failed to copy URL.')
  }
}

const confirmDelete = (asset: MediaItem) => {
  assetToDelete.value = asset
  isDeleteDialogOpen.value = true
}

const handleExecuteDelete = async () => {
  if (!assetToDelete.value) return
  try {
    await deleteMedia(assetToDelete.value.id)
    toast.success(`Asset '${assetToDelete.value.name}' deleted.`)
  } catch (err: any) {
    toast.error('Failed to delete asset.')
  } finally {
    isDeleteDialogOpen.value = false
    assetToDelete.value = null
  }
}
</script>
