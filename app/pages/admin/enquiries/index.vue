<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <AdminPageHeader
      title="Contact Inquiries"
      description="Review inbound messages, enterprise RFPs, and corporate partnership submissions."
    >
      <template #badge>
        <span class="text-xs font-mono text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 tabular-nums">
          {{ meta.totalCount }} Inquiries
        </span>
      </template>

      <template #actions>
        <div class="flex items-center gap-2">
          <button
            type="button"
            :disabled="isLoading"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-[#0c141e] text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors disabled:opacity-50"
            @click="loadMessages"
          >
            <RefreshCw :class="['w-3.5 h-3.5 text-slate-400', isLoading ? 'animate-spin text-emerald-400' : '']" />
            <span>{{ isLoading ? 'Refreshing...' : 'Refresh' }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-[#0c141e] text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors shadow-sm"
            @click="handleExportCsv"
          >
            <Download class="w-3.5 h-3.5 text-slate-400" />
            <span>Export CSV</span>
          </button>

          <NuxtLink
            to="/admin/leads"
            class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
          >
            <Users class="w-3.5 h-3.5" />
            <span>Demo Leads</span>
          </NuxtLink>
        </div>
      </template>
    </AdminPageHeader>

    <!-- Error Alert if API Fails -->
    <div
      v-if="error"
      class="p-4 rounded-xl border border-rose-800/60 bg-rose-950/40 text-xs text-rose-300 flex items-center justify-between"
    >
      <div class="flex items-center gap-2.5">
        <AlertCircle class="w-4 h-4 text-rose-400 shrink-0" />
        <span>{{ error }}</span>
      </div>
      <button
        type="button"
        class="px-2.5 py-1 rounded bg-rose-900/60 hover:bg-rose-800 text-white font-medium transition-colors"
        @click="loadMessages"
      >
        Retry
      </button>
    </div>

    <!-- 3 Summary Metric Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 font-sans">
      <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Total Inquiries</span>
          <div class="w-7 h-7 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-400">
            <Mail class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums font-heading">{{ meta.totalCount }}</span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">Inbound submissions</span>
        </div>
      </div>

      <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">New Messages</span>
          <div class="w-7 h-7 rounded-lg border border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Inbox class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-emerald-400 tracking-tight tabular-nums font-heading">{{ receivedCount }}</span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">Pending reply</span>
        </div>
      </div>

      <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Processed</span>
          <div class="w-7 h-7 rounded-lg border border-sky-500/20 bg-sky-500/10 flex items-center justify-center text-sky-400">
            <CheckCircle2 class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums font-heading">{{ repliedCount }}</span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">Archived responses</span>
        </div>
      </div>
    </div>

    <!-- Filter & Search Controls -->
    <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-3.5 font-sans flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
      <div class="relative flex-1 max-w-md">
        <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by name, email, or subject..."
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
          <option value="ALL">All Statuses</option>
          <option value="RECEIVED">Received</option>
          <option value="REPLIED">Replied</option>
          <option value="ARCHIVED">Archived</option>
        </select>

        <button
          v-if="searchQuery || selectedStatus !== 'ALL'"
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

    <!-- Data Table -->
    <div class="rounded-2xl border border-white/[0.08] bg-[#0c141e] overflow-hidden font-sans">
      <!-- Loading State -->
      <div v-if="isLoading" class="p-12 text-center text-slate-400 space-y-3">
        <Loader2 class="w-8 h-8 animate-spin mx-auto text-emerald-400" />
        <p class="text-xs">Loading contact inquiries...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredMessages.length === 0" class="p-10 text-center">
        <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mx-auto mb-3">
          <Mail class="w-6 h-6" />
        </div>
        <h4 class="text-sm font-semibold text-white">No Inquiries Found</h4>
        <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          No messages match your active search or filter criteria.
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

      <!-- Populated Table -->
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="bg-[#07070b] border-b border-white/[0.08] text-white/60 uppercase text-[11px] font-semibold tracking-wider font-sans not-italic">
            <tr>
              <th scope="col" class="py-3.5 px-4 min-w-[220px]">Sender</th>
              <th scope="col" class="py-3.5 px-4 min-w-[160px]">Subject</th>
              <th scope="col" class="py-3.5 px-4 min-w-[260px]">Message Preview</th>
              <th scope="col" class="py-3.5 px-4 min-w-[110px]">Status</th>
              <th scope="col" class="py-3.5 px-4 min-w-[110px]">Received</th>
              <th scope="col" class="py-3.5 px-4 text-right min-w-[80px]">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr
              v-for="msg in filteredMessages"
              :key="msg.id"
              class="hover:bg-white/[0.025] transition-colors group cursor-pointer"
              @click="openMessageDrawer(msg)"
            >
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-2.5">
                  <div class="w-7 h-7 rounded-full bg-white/5 border border-white/10 text-white/80 flex items-center justify-center font-semibold text-[11px] shrink-0">
                    {{ getInitials(msg.name) }}
                  </div>
                  <div>
                    <div class="font-medium text-white group-hover:text-emerald-300 transition-colors">
                      {{ msg.name }}
                    </div>
                    <div class="text-[11px] text-slate-400">
                      {{ msg.email }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="py-3.5 px-4 text-slate-300 font-medium max-w-xs truncate">
                {{ msg.subject || 'General Inquiry' }}
              </td>
              <td class="py-3.5 px-4 text-slate-400 max-w-md truncate" :title="msg.message">
                {{ msg.message }}
              </td>
              <td class="py-3.5 px-4">
                <AdminBadge
                  :variant="msg.status === 'RECEIVED' ? 'warning' : 'success'"
                  :label="msg.status"
                />
              </td>
              <td class="py-3.5 px-4 font-mono text-slate-400 text-xs tabular-nums">
                {{ formatDate(msg.createdAt) }}
              </td>
              <td class="py-3.5 px-4 text-right" @click.stop>
                <button
                  type="button"
                  class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="View Details"
                  @click="openMessageDrawer(msg)"
                >
                  <Eye class="w-4 h-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Table Footer -->
      <div class="py-3.5 px-5 border-t border-white/[0.08] bg-[#07070b]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
        <span>Showing <strong class="text-white font-semibold tabular-nums">{{ filteredMessages.length }}</strong> of <strong class="text-white font-semibold tabular-nums">{{ meta.totalCount }}</strong> inquiries</span>
        <span class="font-mono text-[11px] text-slate-400">Page 1 of 1</span>
      </div>
    </div>

    <!-- Contact Detail Slide-Over Drawer -->
    <ContactDetailDrawer
      :is-open="isDrawerOpen"
      :message="activeMessage"
      @close="isDrawerOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  Mail,
  Inbox,
  CheckCircle2,
  Search,
  RefreshCw,
  Download,
  Eye,
  Users,
  AlertCircle,
  Loader2,
  X,
  RotateCcw
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminBadge from '~/components/admin/shared/AdminBadge.vue'
import ContactDetailDrawer from '~/components/admin/leads/ContactDetailDrawer.vue'
import { useContactMessagesApi } from '~/composables/useContactMessagesApi'
import type { ContactMessageDto } from '~/types/api'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Contact Inquiries — KavoraX Global Admin'
})

const { messages, meta, isLoading, error, fetchContactMessages } = useContactMessagesApi()

const searchQuery = ref('')
const selectedStatus = ref('ALL')

const isDrawerOpen = ref(false)
const activeMessage = ref<ContactMessageDto | null>(null)

const loadMessages = async () => {
  try {
    await fetchContactMessages({
      page: 0,
      size: 50
    })
  } catch (err: any) {
    // Handled by composable error ref
  }
}

onMounted(async () => {
  await loadMessages()
})

const receivedCount = computed(() => {
  return messages.value.filter(m => m.status === 'RECEIVED').length
})

const repliedCount = computed(() => {
  return messages.value.filter(m => m.status !== 'RECEIVED').length
})

const filteredMessages = computed(() => {
  return messages.value.filter(m => {
    const q = searchQuery.value.toLowerCase().trim()
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      (m.subject && m.subject.toLowerCase().includes(q)) ||
      m.message.toLowerCase().includes(q)
    const matchesStatus = selectedStatus.value === 'ALL' || m.status === selectedStatus.value
    return matchesSearch && matchesStatus
  })
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedStatus.value = 'ALL'
}

const openMessageDrawer = (msg: ContactMessageDto) => {
  activeMessage.value = msg
  isDrawerOpen.value = true
}

const getInitials = (name?: string) => {
  if (!name) return '—'
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) {
    return `${(parts[0]?.[0] ?? '').toUpperCase()}${(parts[1]?.[0] ?? '').toUpperCase()}`
  }
  return (name[0] ?? '').toUpperCase()
}

const formatDate = (iso?: string) => {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
}

const handleExportCsv = () => {
  if (!messages.value.length) return
  const headers = ['ID', 'Name', 'Email', 'Company', 'Subject', 'Message', 'Status', 'CreatedAt']
  const rows = messages.value.map(m => [
    m.id,
    `"${(m.name || '').replace(/"/g, '""')}"`,
    m.email,
    `"${(m.company || '').replace(/"/g, '""')}"`,
    `"${(m.subject || '').replace(/"/g, '""')}"`,
    `"${(m.message || '').replace(/"/g, '""')}"`,
    m.status,
    m.createdAt
  ])
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement('a')
  link.setAttribute('href', encodedUri)
  link.setAttribute('download', `kavorax_contact_inquiries_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>
