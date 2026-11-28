<template>
  <div class="space-y-6">
    <!-- Header -->
    <AdminPageHeader
      title="Website Content"
      description="Manage published page copy, headlines, meta descriptions, and call-to-action buttons."
    >
      <template #badge>
        <span class="text-xs font-mono text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 tabular-nums">
          {{ sections.length }} Pages
        </span>
      </template>

      <template #actions>
        <a
          href="http://localhost:3001"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
        >
          <ExternalLink class="w-3.5 h-3.5" />
          <span>Preview Public Website</span>
        </a>
      </template>
    </AdminPageHeader>

    <!-- Published Website Pages -->
    <AdminSectionCard
      title="Website Pages & Sections"
      description="Select any page to review and edit its public copy"
    >
      <div class="overflow-x-auto -mx-5 -my-2 font-sans">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="bg-[#07070b] border-b border-white/[0.08] text-white/60 uppercase text-[11px] font-semibold tracking-wider font-sans not-italic">
            <tr>
              <th scope="col" class="py-3 px-5">Page Name</th>
              <th scope="col" class="py-3 px-4">Route Path</th>
              <th scope="col" class="py-3 px-4">Headline</th>
              <th scope="col" class="py-3 px-4">Status</th>
              <th scope="col" class="py-3 px-4">Last Updated</th>
              <th scope="col" class="py-3 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr
              v-for="page in sections"
              :key="page.id"
              class="hover:bg-white/[0.025] transition-colors group"
            >
              <td class="py-3.5 px-5 font-medium text-white">
                <div class="flex items-center gap-2.5">
                  <FileText class="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors shrink-0" />
                  <span class="text-sm">{{ page.title }}</span>
                </div>
              </td>
              <td class="py-3.5 px-4 font-mono text-[11px] text-white/70">
                {{ page.path }}
              </td>
              <td class="py-3.5 px-4 text-slate-300 max-w-xs truncate" :title="page.headline">
                {{ page.headline }}
              </td>
              <td class="py-3.5 px-4">
                <AdminBadge
                  :variant="page.status === 'Published' ? 'success' : 'neutral'"
                  :label="page.status"
                />
              </td>
              <td class="py-3.5 px-4 font-mono text-slate-400 text-xs tabular-nums">
                {{ page.lastUpdated }}
              </td>
              <td class="py-3.5 px-5 text-right">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg text-xs font-medium border border-white/10 hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
                  @click="openEditModal(page)"
                >
                  Edit Copy
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AdminSectionCard>

    <!-- Content Editor Modal Dialog -->
    <Teleport to="body">
      <div
        v-if="isModalOpen && activeSection"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 font-sans"
        role="dialog"
        aria-modal="true"
      >
        <div class="w-full max-w-2xl rounded-2xl border border-white/[0.08] bg-[#0c141e] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div>
              <h3 class="text-base font-semibold text-white tracking-tight font-sans">
                Edit Content: {{ activeSection.title }}
              </h3>
              <p class="text-xs text-slate-400 font-mono mt-0.5">{{ activeSection.path }}</p>
            </div>
            <button
              type="button"
              class="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors"
              @click="closeModal"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <form class="space-y-4 text-xs" @submit.prevent="handleSaveContent">
            <div>
              <label class="block text-slate-300 font-medium mb-1">Headline</label>
              <input
                v-model="editForm.headline"
                required
                type="text"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div>
              <label class="block text-slate-300 font-medium mb-1">Subline / Description</label>
              <textarea
                v-model="editForm.subline"
                rows="3"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 font-medium mb-1">CTA Button Text</label>
                <input
                  v-model="editForm.ctaText"
                  type="text"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>

              <div>
                <label class="block text-slate-300 font-medium mb-1">CTA Button Link</label>
                <input
                  v-model="editForm.ctaLink"
                  type="text"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>
            </div>

            <div class="pt-2 border-t border-white/[0.08] space-y-3">
              <span class="text-white/70 font-semibold block">Search Engine Metadata (SEO)</span>

              <div>
                <label class="block text-slate-400 text-[11px] mb-1">Page Meta Title</label>
                <input
                  v-model="editForm.metaTitle"
                  type="text"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>

              <div>
                <label class="block text-slate-400 text-[11px] mb-1">Meta Description</label>
                <textarea
                  v-model="editForm.metaDescription"
                  rows="2"
                  class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
                />
              </div>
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
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  FileText,
  ExternalLink,
  X
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminSectionCard from '~/components/admin/shared/AdminSectionCard.vue'
import AdminBadge from '~/components/admin/shared/AdminBadge.vue'
import { useContentApi } from '~/composables/useContentApi'
import { useAdminToast } from '~/composables/useAdminToast'
import type { WebsiteSectionContent } from '~~/server/api/content'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Content Management — KavoraX Global Admin'
})

const { sections, fetchContent, updateSection } = useContentApi()
const toast = useAdminToast()

const isModalOpen = ref(false)
const activeSection = ref<WebsiteSectionContent | null>(null)
const editForm = ref<Partial<WebsiteSectionContent>>({
  headline: '',
  subline: '',
  ctaText: '',
  ctaLink: '',
  metaTitle: '',
  metaDescription: ''
})

onMounted(async () => {
  await fetchContent()
})

const openEditModal = (page: WebsiteSectionContent) => {
  activeSection.value = page
  editForm.value = {
    headline: page.headline,
    subline: page.subline,
    ctaText: page.ctaText,
    ctaLink: page.ctaLink,
    metaTitle: page.metaTitle,
    metaDescription: page.metaDescription
  }
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  activeSection.value = null
}

const handleSaveContent = async () => {
  if (!activeSection.value) return
  try {
    await updateSection({
      ...activeSection.value,
      ...editForm.value
    } as WebsiteSectionContent)
    toast.success(`Content for '${activeSection.value.title}' saved successfully.`)
    closeModal()
  } catch (err: any) {
    toast.error('Failed to update page content.')
  }
}
</script>
