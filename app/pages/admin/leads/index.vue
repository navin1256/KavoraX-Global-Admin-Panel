<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <AdminPageHeader
      title="Demo Leads"
      description="Review and manage inbound walkthrough bookings and executive briefing requests."
    >
      <template #badge>
        <span class="text-xs font-mono text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 tabular-nums">
          {{ meta.totalCount }} Total Recorded
        </span>
      </template>

      <template #actions>
        <div class="flex items-center gap-2">
          <button
            type="button"
            :disabled="isLoading"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-[#0c141e] text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors disabled:opacity-50"
            @click="loadLeads"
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
            to="/admin/enquiries"
            class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
          >
            <Mail class="w-3.5 h-3.5" />
            <span>Contact Inquiries</span>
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
        @click="loadLeads"
      >
        Retry
      </button>
    </div>

    <!-- 4 Summary Metric Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 font-sans">
      <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Total Leads</span>
          <div class="w-7 h-7 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-400">
            <Users class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums font-heading">{{ meta.totalCount }}</span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">Inbound pipeline</span>
        </div>
      </div>

      <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Demo Bookings</span>
          <div class="w-7 h-7 rounded-lg border border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <Package class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-emerald-400 tracking-tight tabular-nums font-heading">{{ demoBookingsCount }}</span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">Scheduled sessions</span>
        </div>
      </div>

      <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Session Requests</span>
          <div class="w-7 h-7 rounded-lg border border-sky-500/20 bg-sky-500/10 flex items-center justify-center text-sky-400">
            <Workflow class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums font-heading">{{ sessionRequestsCount }}</span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">Executive briefings</span>
        </div>
      </div>

      <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-4 flex flex-col justify-between select-none">
        <div class="flex items-center justify-between">
          <span class="text-xs text-slate-400 font-medium">Pending Review</span>
          <div class="w-7 h-7 rounded-lg border border-amber-500/20 bg-amber-500/10 flex items-center justify-center text-amber-400">
            <Calendar class="w-3.5 h-3.5" />
          </div>
        </div>
        <div class="mt-2">
          <span class="text-xl sm:text-2xl font-bold text-amber-400 tracking-tight tabular-nums font-heading">{{ pendingLeadsCount }}</span>
          <span class="text-[11px] text-slate-400 block mt-0.5 font-mono">Follow-up queue</span>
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
          placeholder="Search by name, company, or email..."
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
          v-model="selectedType"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="ALL">All Types</option>
          <option value="DEMO_BOOKING">Demo Booking</option>
          <option value="SESSION_REQUEST">Session Request</option>
          <option value="ENQUIRY">Enquiry</option>
        </select>

        <select
          v-model="selectedStatus"
          class="px-3 py-2 rounded-lg text-xs bg-[#07070b] border border-white/10 text-slate-200 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-colors cursor-pointer"
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        <button
          v-if="searchQuery || selectedType !== 'ALL' || selectedStatus !== 'ALL'"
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
        <p class="text-xs">Loading demo leads...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredLeads.length === 0" class="p-10 text-center">
        <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mx-auto mb-3">
          <Users class="w-6 h-6" />
        </div>
        <h4 class="text-sm font-semibold text-white">No Demo Leads Found</h4>
        <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          No records match your active search or filter criteria.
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
              <th scope="col" class="py-3.5 px-4 min-w-[220px]">Lead / Contact</th>
              <th scope="col" class="py-3.5 px-4 min-w-[140px]">Company</th>
              <th scope="col" class="py-3.5 px-4 min-w-[130px]">Lead Type</th>
              <th scope="col" class="py-3.5 px-4 min-w-[200px]">Requirements</th>
              <th scope="col" class="py-3.5 px-4 min-w-[130px]">Scheduled Date</th>
              <th scope="col" class="py-3.5 px-4 min-w-[110px]">Status</th>
              <th scope="col" class="py-3.5 px-4 min-w-[110px]">Date</th>
              <th scope="col" class="py-3.5 px-4 text-right min-w-[80px]">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr
              v-for="lead in filteredLeads"
              :key="lead.id"
              class="hover:bg-white/[0.025] transition-colors group cursor-pointer"
              @click="openLeadDrawer(lead)"
            >
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-2.5">
                  <div class="w-7 h-7 rounded-full bg-white/5 border border-white/10 text-white/80 flex items-center justify-center font-semibold text-[11px] shrink-0">
                    {{ getInitials(lead.name) }}
                  </div>
                  <div>
                    <div class="font-medium text-white group-hover:text-emerald-300 transition-colors">
                      {{ lead.name }}
                    </div>
                    <div class="text-[11px] text-slate-400">
                      {{ lead.email }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                <span class="font-medium">{{ lead.company || '—' }}</span>
              </td>
              <td class="py-3.5 px-4">
                <span class="font-mono text-[10px] text-white/80 border border-white/10 px-2 py-0.5 rounded bg-white/5">
                  {{ lead.type }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-slate-300 max-w-xs truncate" :title="lead.requirements || lead.message || ''">
                {{ lead.requirements || lead.message || '—' }}
              </td>
              <td class="py-3.5 px-4 font-mono text-[11px] text-slate-400">
                <div v-if="lead.date">
                  <span class="text-white">{{ lead.date }}</span>
                  <div v-if="lead.timeSlot" class="text-[10px] text-slate-500">{{ lead.timeSlot }}</div>
                </div>
                <span v-else>—</span>
              </td>
              <td class="py-3.5 px-4">
                <AdminBadge
                  :variant="lead.status === 'PENDING' ? 'warning' : 'success'"
                  :label="lead.status"
                />
              </td>
              <td class="py-3.5 px-4 font-mono text-slate-400 text-xs tabular-nums">
                {{ formatDate(lead.createdAt) }}
              </td>
              <td class="py-3.5 px-4 text-right" @click.stop>
                <button
                  type="button"
                  class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="View Details"
                  @click="openLeadDrawer(lead)"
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
        <span>Showing <strong class="text-white font-semibold tabular-nums">{{ filteredLeads.length }}</strong> of <strong class="text-white font-semibold tabular-nums">{{ meta.totalCount }}</strong> leads</span>
        <span class="font-mono text-[11px] text-slate-400">Page 1 of 1</span>
      </div>
    </div>

    <!-- Lead Detail Slide-Over Drawer -->
    <LeadDetailDrawer
      :is-open="isDrawerOpen"
      :lead="activeLead"
      @close="isDrawerOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  Users,
  Package,
  Workflow,
  Calendar,
  Search,
  RefreshCw,
  Download,
  Eye,
  Mail,
  AlertCircle,
  Loader2,
  X,
  RotateCcw
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminBadge from '~/components/admin/shared/AdminBadge.vue'
import LeadDetailDrawer from '~/components/admin/leads/LeadDetailDrawer.vue'
import { useDemoLeadsApi } from '~/composables/useDemoLeadsApi'
import type { DemoLeadDto } from '~/types/api'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Demo Leads — KavoraX Global Admin'
})

const { leads, meta, isLoading, error, fetchDemoLeads } = useDemoLeadsApi()

const searchQuery = ref('')
const selectedType = ref('ALL')
const selectedStatus = ref('ALL')

const isDrawerOpen = ref(false)
const activeLead = ref<DemoLeadDto | null>(null)

const loadLeads = async () => {
  try {
    await fetchDemoLeads({
      page: 0,
      size: 50
    })
  } catch (err: any) {
    // Handled by composable error ref
  }
}

onMounted(async () => {
  await loadLeads()
})

const demoBookingsCount = computed(() => {
  return leads.value.filter(l => l.type === 'DEMO_BOOKING').length
})

const sessionRequestsCount = computed(() => {
  return leads.value.filter(l => l.type === 'SESSION_REQUEST').length
})

const pendingLeadsCount = computed(() => {
  return leads.value.filter(l => l.status === 'PENDING').length
})

const filteredLeads = computed(() => {
  return leads.value.filter(l => {
    const q = searchQuery.value.toLowerCase().trim()
    const matchesSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      (l.company && l.company.toLowerCase().includes(q))
    const matchesType = selectedType.value === 'ALL' || l.type === selectedType.value
    const matchesStatus = selectedStatus.value === 'ALL' || l.status === selectedStatus.value
    return matchesSearch && matchesType && matchesStatus
  })
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedType.value = 'ALL'
  selectedStatus.value = 'ALL'
}

const openLeadDrawer = (lead: DemoLeadDto) => {
  activeLead.value = lead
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
  if (!leads.value.length) return
  const headers = ['ID', 'Name', 'Email', 'Company', 'Phone', 'Type', 'Status', 'Date', 'TimeSlot', 'CreatedAt']
  const rows = leads.value.map(l => [
    l.id,
    `"${(l.name || '').replace(/"/g, '""')}"`,
    l.email,
    `"${(l.company || '').replace(/"/g, '""')}"`,
    l.phone || '',
    l.type,
    l.status,
    l.date || '',
    l.timeSlot || '',
    l.createdAt
  ])
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement('a')
  link.setAttribute('href', encodedUri)
  link.setAttribute('download', `kavorax_demo_leads_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>
