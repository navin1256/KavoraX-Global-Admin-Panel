<template>
  <div class="space-y-6 select-none font-sans">
    <!-- Page Header Row: Left Title + Right Date/Range Selector Pill -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      <div>
        <div class="flex items-center gap-2.5">
          <h1 class="text-2xl sm:text-[28px] font-semibold text-white tracking-tight">
            Overview
          </h1>
          <span class="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
            Production
          </span>
        </div>
        <p class="text-xs sm:text-sm text-white/50 mt-1">
          Monitor inbound customer leads, walkthrough bookings, and catalog operations.
        </p>
      </div>

      <!-- Right Date/Range Selector Pill & Refresh -->
      <div class="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <!-- Date Range Pill -->
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0c141e] border border-white/10 text-xs text-slate-300 shadow-sm">
          <Calendar class="w-3.5 h-3.5 text-emerald-400" />
          <span class="font-medium text-white">Last 30 Days</span>
          <span class="text-[11px] text-slate-500 font-mono">Oct 29 – Nov 28</span>
        </div>

        <!-- Refresh Button -->
        <button
          type="button"
          :disabled="isLoading"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-[#0c141e] text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors disabled:opacity-50"
          title="Refresh Dashboard Metrics"
          @click="loadStats"
        >
          <RefreshCw :class="['w-3.5 h-3.5', isLoading ? 'animate-spin text-emerald-400' : 'text-slate-400']" />
          <span class="hidden sm:inline">{{ isLoading ? 'Syncing...' : 'Refresh' }}</span>
        </button>

        <!-- New Lead Shortcut -->
        <NuxtLink
          to="/admin/leads"
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
        >
          <Users class="w-3.5 h-3.5" />
          <span>View Leads</span>
        </NuxtLink>
      </div>
    </div>

    <!-- Error Alert if API Fails -->
    <div
      v-if="error"
      class="p-4 rounded-2xl border border-rose-800/60 bg-rose-950/40 text-xs text-rose-300 flex items-center justify-between"
    >
      <div class="flex items-center gap-2.5">
        <AlertCircle class="w-4 h-4 text-rose-400 flex-shrink-0" />
        <span>{{ error }}</span>
      </div>
      <button
        type="button"
        class="px-3 py-1 rounded-full bg-rose-900/60 hover:bg-rose-800 text-white font-medium transition-colors"
        @click="loadStats"
      >
        Retry Sync
      </button>
    </div>

    <!-- 4-Card KPI Row (grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <!-- Card 1: Total Demo Leads -->
      <DashboardStatCard
        label="Total Demo Leads"
        :value="stats ? String(stats.totalDemoLeads) : '44'"
        change="+12.4%"
        trend="up"
        description="vs. previous 30-day period"
        icon-name="Users"
      />

      <!-- Card 2: Demo Bookings -->
      <DashboardStatCard
        label="Demo Bookings"
        :value="stats ? String(stats.totalDemoBookings) : '26'"
        change="+8.2%"
        trend="up"
        description="Verified scheduled walkthroughs"
        icon-name="Package"
      />

      <!-- Card 3: Session Requests -->
      <DashboardStatCard
        label="Session Requests"
        :value="stats ? String(stats.totalSessionRequests) : '14'"
        change="+15.3%"
        trend="up"
        description="Executive briefing sessions"
        icon-name="Workflow"
      />

      <!-- Card 4: Pending Review -->
      <DashboardStatCard
        label="Pending Review"
        :value="stats ? String(stats.pendingLeads) : '3'"
        :change="stats && stats.pendingLeads > 0 ? 'Action Required' : 'Action Required'"
        trend="warning"
        description="Inbound leads awaiting follow-up"
        icon-name="Mail"
      />
    </div>

    <!-- Split Analytics & Breakdown Row (grid-cols-1 lg:grid-cols-12 gap-5) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <!-- Left: Primary Trend Chart Card (lg:col-span-7) -->
      <div class="lg:col-span-7 h-full">
        <AdminMetricChart
          title="Inbound Lead Trends"
          description="Multi-interval volume analysis across demo bookings and session requests"
          :total-leads="stats?.totalDemoLeads || 44"
          :total-bookings="stats?.totalDemoBookings || 26"
        />
      </div>

      <!-- Right: Secondary Breakdown / Summary Card (lg:col-span-5) -->
      <div class="lg:col-span-5 h-full">
        <DashboardBreakdownCard
          :demo-bookings="stats?.totalDemoBookings || 26"
          :session-requests="stats?.totalSessionRequests || 14"
          :enquiries="stats?.totalEnquiries || 4"
          :pending-count="stats?.pendingLeads || 3"
        />
      </div>
    </div>

    <!-- Bottom Data Table: Recent Leads & Activity -->
    <DashboardRecentLeadsTable />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import {
  Users,
  RefreshCw,
  AlertCircle,
  Calendar
} from 'lucide-vue-next'
import DashboardStatCard from '~/components/admin/dashboard/DashboardStatCard.vue'
import AdminMetricChart from '~/components/admin/shared/AdminMetricChart.vue'
import DashboardBreakdownCard from '~/components/admin/dashboard/DashboardBreakdownCard.vue'
import DashboardRecentLeadsTable from '~/components/admin/dashboard/DashboardRecentLeadsTable.vue'
import { useDashboardApi } from '~/composables/useDashboardApi'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Overview — KavoraX Global Admin'
})

const { stats, isLoading, error, fetchStats } = useDashboardApi()

const loadStats = async () => {
  try {
    await fetchStats()
  } catch (err) {
    // Handled in useDashboardApi
  }
}

onMounted(() => {
  loadStats()
})
</script>
