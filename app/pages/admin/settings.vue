<template>
  <div class="space-y-6">
    <!-- Header -->
    <AdminPageHeader
      title="Settings"
      description="Manage administrator preferences, company profile, regional settings, and system parameters."
    >
      <template #actions>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#07070b] transition-colors shadow-[0_2px_10px_rgba(16,185,129,0.25)]"
          @click="handleSaveSettings"
        >
          <Save class="w-3.5 h-3.5" />
          <span>Save Changes</span>
        </button>
      </template>
    </AdminPageHeader>

    <!-- Navigation Tabs for Settings Sections -->
    <div class="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#0c141e] border border-white/[0.08] overflow-x-auto font-sans">
      <button
        v-for="tab in settingTabs"
        :key="tab.id"
        type="button"
        :class="[
          'px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-2',
          activeTab === tab.id
            ? 'bg-white/10 text-white font-semibold border border-white/10 shadow-sm'
            : 'text-slate-400 hover:text-white hover:bg-white/5'
        ]"
        @click="activeTab = tab.id"
      >
        <component :is="tab.icon" class="w-3.5 h-3.5" />
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <!-- Tab 1: Brand & Organization -->
    <div v-if="activeTab === 'brand'" class="grid grid-cols-1 lg:grid-cols-2 gap-5 font-sans">
      <AdminSectionCard
        title="Company Profile"
        description="Public attributes and corporate branding details"
      >
        <div class="space-y-4 text-xs">
          <div>
            <label class="block text-slate-300 font-medium mb-1">Company Registered Name</label>
            <input
              type="text"
              value="KavoraX Global Private Limited"
              class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-slate-300 font-medium mb-1">Tagline</label>
            <input
              type="text"
              value="Enterprise B2B SaaS, Sovereign Cloud & Technology Solutions"
              class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-slate-300 font-medium mb-1">Administrative Contact</label>
              <input
                type="email"
                value="admin@kavorax.com"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white text-xs font-mono focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label class="block text-slate-300 font-medium mb-1">Inquiries Email</label>
              <input
                type="email"
                value="inquiries@kavorax.com"
                class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-white text-xs font-mono focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </AdminSectionCard>

      <AdminSectionCard
        title="Domain & Public URLs"
        description="Public routing and corporate web properties"
      >
        <div class="space-y-3 text-xs text-slate-300">
          <div class="p-3 rounded-lg bg-[#07070b] border border-white/10 flex items-center justify-between">
            <span>Primary Website</span>
            <a href="http://localhost:3001" target="_blank" class="font-mono text-emerald-400 hover:underline">
              http://localhost:3001
            </a>
          </div>
          <div class="p-3 rounded-lg bg-[#07070b] border border-white/10 flex items-center justify-between">
            <span>Admin Console</span>
            <span class="font-mono text-slate-300">http://localhost:3000</span>
          </div>
          <div class="p-3 rounded-lg bg-[#07070b] border border-white/10 flex items-center justify-between">
            <span>Backend API Gateway</span>
            <span class="font-mono text-emerald-400">http://localhost:8080/api</span>
          </div>
        </div>
      </AdminSectionCard>
    </div>

    <!-- Tab 2: Localization & Regional Settings -->
    <div v-else-if="activeTab === 'localization'" class="grid grid-cols-1 lg:grid-cols-2 gap-5 font-sans">
      <AdminSectionCard
        title="Regional Preferences"
        description="Timezone, currency display, and date formats"
      >
        <div class="space-y-4 text-xs">
          <div>
            <label class="block text-slate-300 font-medium mb-1">System Timezone</label>
            <select class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none">
              <option selected>UTC (Coordinated Universal Time)</option>
              <option>IST (Indian Standard Time, +05:30)</option>
              <option>EST (Eastern Standard Time, -05:00)</option>
              <option>CET (Central European Time, +01:00)</option>
            </select>
          </div>

          <div>
            <label class="block text-slate-300 font-medium mb-1">Default Display Currency</label>
            <select class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none">
              <option selected>USD ($) — United States Dollar</option>
              <option>EUR (€) — Euro</option>
              <option>GBP (£) — British Pound</option>
              <option>INR (₹) — Indian Rupee</option>
            </select>
          </div>

          <div>
            <label class="block text-slate-300 font-medium mb-1">Date Format Preference</label>
            <select class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none">
              <option selected>YYYY-MM-DD (ISO 8601)</option>
              <option>DD/MM/YYYY</option>
              <option>MMM DD, YYYY</option>
            </select>
          </div>
        </div>
      </AdminSectionCard>

      <AdminSectionCard
        title="Data Residency & Regions"
        description="Regional data centers and compliance zones"
      >
        <div class="space-y-3 text-xs text-slate-300">
          <div class="p-3 rounded-lg bg-[#07070b] border border-white/10 flex items-center justify-between">
            <span>Primary Region</span>
            <span class="font-mono text-emerald-400">EU-Frankfurt-01 (GDPR Compliant)</span>
          </div>
          <div class="p-3 rounded-lg bg-[#07070b] border border-white/10 flex items-center justify-between">
            <span>Secondary Region</span>
            <span class="font-mono text-slate-300">US-East-Ashburn-02</span>
          </div>
          <div class="p-3 rounded-lg bg-[#07070b] border border-white/10 flex items-center justify-between">
            <span>APAC Region</span>
            <span class="font-mono text-slate-300">AP-Singapore-01</span>
          </div>
        </div>
      </AdminSectionCard>
    </div>

    <!-- Tab 3: Security & Alerts -->
    <div v-else-if="activeTab === 'security'" class="grid grid-cols-1 lg:grid-cols-2 gap-5 font-sans">
      <AdminSectionCard
        title="Notification Alerts"
        description="Preferences for email notifications and alerts"
      >
        <div class="space-y-4 text-xs">
          <div class="flex items-center justify-between p-3 rounded-lg bg-[#07070b] border border-white/10">
            <div>
              <span class="font-medium text-white block">Inquiry Notifications</span>
              <span class="text-[11px] text-slate-400">Receive email notification when an inbound inquiry is submitted</span>
            </div>
            <input type="checkbox" checked class="rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500" />
          </div>

          <div class="flex items-center justify-between p-3 rounded-lg bg-[#07070b] border border-white/10">
            <div>
              <span class="font-medium text-white block">Demo Lead Alerts</span>
              <span class="text-[11px] text-slate-400">Instant notification when a platform demo is booked</span>
            </div>
            <input type="checkbox" checked class="rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500" />
          </div>

          <div class="flex items-center justify-between p-3 rounded-lg bg-[#07070b] border border-white/10">
            <div>
              <span class="font-medium text-white block">Weekly Summary Digest</span>
              <span class="text-[11px] text-slate-400">Aggregated metric report sent every Monday</span>
            </div>
            <input type="checkbox" checked class="rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500" />
          </div>
        </div>
      </AdminSectionCard>

      <AdminSectionCard
        title="Access Governance"
        description="Session duration and security controls"
      >
        <div class="space-y-4 text-xs">
          <div>
            <label class="block text-slate-300 font-medium mb-1">Administrative Session Timeout</label>
            <select class="w-full px-3 py-2 rounded-lg bg-[#07070b] border border-white/10 text-slate-300 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none">
              <option>15 Minutes</option>
              <option selected>30 Minutes</option>
              <option>1 Hour</option>
              <option>8 Hours</option>
            </select>
          </div>

          <div>
            <label class="block text-slate-300 font-medium mb-1">Multi-Factor Authentication (MFA)</label>
            <p class="text-[11px] text-slate-400 mb-2">Require time-based one-time password (TOTP) verification for console access.</p>
            <AdminBadge variant="success" label="Active" />
          </div>
        </div>
      </AdminSectionCard>
    </div>

    <!-- Tab 4: Environment Diagnostics -->
    <div v-else-if="activeTab === 'diagnostics'" class="space-y-5 font-sans">
      <AdminSectionCard
        title="Environment Diagnostics"
        description="System environment and dependency versions"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
          <div class="p-3.5 rounded-lg bg-[#07070b] border border-white/10">
            <span class="text-xs text-slate-400 block font-medium">Framework</span>
            <span class="font-semibold text-white text-sm mt-1 block">Nuxt 4.6.1</span>
            <span class="text-[11px] text-white/50 font-mono mt-0.5 block">Nitro 2.13.4</span>
          </div>

          <div class="p-3.5 rounded-lg bg-[#07070b] border border-white/10">
            <span class="text-xs text-slate-400 block font-medium">Persistence</span>
            <span class="font-semibold text-white text-sm mt-1 block">Nitro Atomic JSON</span>
            <span class="text-[11px] text-emerald-400 font-mono mt-0.5 block">Local Persistence Active</span>
          </div>

          <div class="p-3.5 rounded-lg bg-[#07070b] border border-white/10">
            <span class="text-xs text-slate-400 block font-medium">Node Engine</span>
            <span class="font-semibold text-white text-sm mt-1 block">Node v20.x</span>
            <span class="text-[11px] text-white/50 font-mono mt-0.5 block">pnpm v12</span>
          </div>

          <div class="p-3.5 rounded-lg bg-[#07070b] border border-white/10">
            <span class="text-xs text-slate-400 block font-medium">Spring Boot API</span>
            <span class="font-semibold text-white text-sm mt-1 block">Optional Gateway</span>
            <span class="text-[11px] text-slate-400 font-mono mt-0.5 block">Port 8080</span>
          </div>
        </div>
      </AdminSectionCard>

      <AdminSectionCard
        title="Admin User Session"
        description="Active authenticated principal"
      >
        <div class="flex items-center justify-between text-xs">
          <div>
            <span class="font-medium text-white block">Logged in as admin@kavorax.com</span>
            <span class="text-slate-400 block text-[11px] mt-0.5">Role: Super Admin • Scope: Full Global Access</span>
          </div>
          <button
            type="button"
            class="px-3.5 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-slate-300 hover:text-white transition-colors"
            @click="handleLogout"
          >
            Sign Out
          </button>
        </div>
      </AdminSectionCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  Save,
  Globe,
  MapPin,
  ShieldCheck,
  Cpu
} from 'lucide-vue-next'
import AdminPageHeader from '~/components/admin/layout/AdminPageHeader.vue'
import AdminSectionCard from '~/components/admin/shared/AdminSectionCard.vue'
import AdminBadge from '~/components/admin/shared/AdminBadge.vue'
import { useAuth } from '~/composables/useAuth'
import { useAdminToast } from '~/composables/useAdminToast'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Settings — KavoraX Global Admin'
})

const { logout } = useAuth()
const toast = useAdminToast()

const activeTab = ref('brand')

const settingTabs = [
  { id: 'brand', label: 'Organization & URLs', icon: Globe },
  { id: 'localization', label: 'Localization & Regions', icon: MapPin },
  { id: 'security', label: 'Security & Governance', icon: ShieldCheck },
  { id: 'diagnostics', label: 'Diagnostics & System', icon: Cpu }
]

const handleSaveSettings = () => {
  toast.success('Settings updated successfully.')
}

const handleLogout = async () => {
  await logout()
  await navigateTo('/login')
}
</script>
