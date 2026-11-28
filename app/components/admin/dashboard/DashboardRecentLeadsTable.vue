<template>
  <div class="rounded-2xl border border-white/10 bg-[#0c141e] p-5 font-sans select-none space-y-4">
    <!-- Header with Title on Left, Controls on Right -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <h2 class="text-base sm:text-lg font-semibold text-white tracking-tight">
            Recent Leads & Activity
          </h2>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
            {{ filteredRows.length }} Entries
          </span>
        </div>
        <p class="text-xs text-white/50 mt-0.5">
          Inbound briefing requests, demo walkthroughs, and platform actions
        </p>
      </div>

      <!-- Controls: Compact Search + Sort Dropdown + View All -->
      <div class="flex items-center gap-2.5 flex-wrap">
        <div class="relative">
          <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="tableSearch"
            type="text"
            placeholder="Filter records..."
            class="bg-[#07070b] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 w-44 sm:w-52"
          />
        </div>

        <select
          v-model="selectedSort"
          class="bg-[#07070b] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/50"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="status">Sort: Status</option>
          <option value="company">Sort: Company</option>
        </select>

        <NuxtLink
          to="/admin/leads"
          class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors"
        >
          <span>View All</span>
          <ArrowRight class="w-3 h-3 text-emerald-400" />
        </NuxtLink>
      </div>
    </div>

    <!-- Crisp Dark Table -->
    <div class="overflow-x-auto rounded-xl border border-white/10">
      <table class="w-full text-left text-xs">
        <thead class="bg-[#07070b] border-b border-white/10 text-white/50 uppercase text-[11px] tracking-wider font-sans">
          <tr>
            <th scope="col" class="py-3 px-4">Requester / Contact</th>
            <th scope="col" class="py-3 px-4">Organization</th>
            <th scope="col" class="py-3 px-4">Type / Scope</th>
            <th scope="col" class="py-3 px-4">Scheduled Slot</th>
            <th scope="col" class="py-3 px-4">Status</th>
            <th scope="col" class="py-3 px-4">Date</th>
            <th scope="col" class="py-3 px-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-white/5 font-sans">
          <tr
            v-for="item in filteredRows"
            :key="item.id"
            class="hover:bg-white/[0.03] transition-colors group"
          >
            <!-- Requester / Contact -->
            <td class="py-3 px-4">
              <div class="flex items-center gap-2.5">
                <div class="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-[11px] font-mono flex items-center justify-center flex-shrink-0">
                  {{ item.initials }}
                </div>
                <div>
                  <div class="font-medium text-white group-hover:text-emerald-300 transition-colors">
                    {{ item.name }}
                  </div>
                  <div class="text-[11px] text-slate-400 font-mono">
                    {{ item.email }}
                  </div>
                </div>
              </div>
            </td>

            <!-- Organization -->
            <td class="py-3 px-4 text-slate-200 font-medium">
              {{ item.company }}
            </td>

            <!-- Type / Scope -->
            <td class="py-3 px-4">
              <span class="font-mono text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                {{ item.type }}
              </span>
            </td>

            <!-- Scheduled Slot -->
            <td class="py-3 px-4 font-mono text-[11px] text-slate-300">
              <div class="flex items-center gap-1.5">
                <Calendar class="w-3.5 h-3.5 text-emerald-400" />
                <span>{{ item.slot }}</span>
              </div>
            </td>

            <!-- Status Pill -->
            <td class="py-3 px-4">
              <span
                :class="[
                  'text-[11px] font-mono font-medium px-2 py-0.5 rounded-full inline-flex items-center gap-1',
                  item.status === 'New'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : item.status === 'Scheduled'
                    ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
                    : item.status === 'Reviewed'
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'bg-white/5 text-slate-400 border border-white/10'
                ]"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-current" />
                <span>{{ item.status }}</span>
              </span>
            </td>

            <!-- Date (tabular-nums) -->
            <td class="py-3 px-4 font-mono text-[11px] text-slate-400 tabular-nums">
              {{ item.timeAgo }}
            </td>

            <!-- Action -->
            <td class="py-3 px-4 text-right">
              <NuxtLink
                to="/admin/leads"
                class="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>Details</span>
                <ChevronRight class="w-3.5 h-3.5" />
              </NuxtLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Search,
  ArrowRight,
  Calendar,
  ChevronRight
} from 'lucide-vue-next'

const tableSearch = ref('')
const selectedSort = ref('newest')

interface LeadRow {
  id: string
  name: string
  initials: string
  email: string
  company: string
  type: string
  slot: string
  status: 'New' | 'Scheduled' | 'Reviewed' | 'Pending'
  timeAgo: string
}

const leadRows = ref<LeadRow[]>([
  {
    id: 'LD-101',
    name: 'Alexander Wright',
    initials: 'AW',
    email: 'a.wright@vanguard-logistics.com',
    company: 'Vanguard Global Logistics',
    type: 'Demo Walkthrough',
    slot: 'Nov 29 · 14:00 UTC',
    status: 'Scheduled',
    timeAgo: '14m ago'
  },
  {
    id: 'LD-102',
    name: 'Dr. Helena Sorensen',
    initials: 'HS',
    email: 'hsorensen@nordic-healthtech.dk',
    company: 'Nordic Health Systems',
    type: 'Executive Briefing',
    slot: 'Nov 30 · 11:30 UTC',
    status: 'New',
    timeAgo: '42m ago'
  },
  {
    id: 'LD-103',
    name: 'Rajiv Malhotra',
    initials: 'RM',
    email: 'rajiv.m@apex-fintech.sg',
    company: 'Apex Financial Technologies',
    type: 'Platform Evaluation',
    slot: 'Dec 02 · 16:00 UTC',
    status: 'Reviewed',
    timeAgo: '2h ago'
  },
  {
    id: 'LD-104',
    name: 'Catherine Tremblay',
    initials: 'CT',
    email: 'c.tremblay@quebec-aero.ca',
    company: 'AeroDynamics Aerospace',
    type: 'Sovereign Enclave',
    slot: 'Dec 03 · 10:00 UTC',
    status: 'Scheduled',
    timeAgo: '4h ago'
  },
  {
    id: 'LD-105',
    name: 'Tariq Al-Mansoor',
    initials: 'TM',
    email: 'tariq@gulf-energygrid.ae',
    company: 'Gulf Energy Grid Infrastructure',
    type: 'Hybrid Cloud Architecture',
    slot: 'Dec 04 · 15:30 UTC',
    status: 'New',
    timeAgo: '6h ago'
  }
])

const filteredRows = computed(() => {
  let list = [...leadRows.value]

  if (tableSearch.value.trim()) {
    const q = tableSearch.value.toLowerCase().trim()
    list = list.filter(
      r =>
        r.name.toLowerCase().includes(q) ||
        r.company.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
    )
  }

  if (selectedSort.value === 'company') {
    list.sort((a, b) => a.company.localeCompare(b.company))
  } else if (selectedSort.value === 'status') {
    list.sort((a, b) => a.status.localeCompare(b.status))
  }

  return list
})
</script>
