<template>
  <header
    class="h-16 border-b border-white/10 bg-[#0b0f14] shrink-0 z-10 flex items-center justify-between px-4 sm:px-6 font-sans select-none"
  >
    <!-- Left: Brand Identity & Mobile Drawer Hamburger -->
    <div class="flex items-center gap-3.5 min-w-0">
      <!-- Mobile Drawer Hamburger Toggle Button -->
      <button
        type="button"
        class="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none shrink-0"
        aria-label="Open navigation sidebar"
        @click="openMobileNav"
      >
        <Menu class="w-5 h-5" />
      </button>

      <!-- Brand Identity (Official KavoraX Logo + subtle Admin pill) -->
      <NuxtLink to="/admin" class="flex items-center gap-2.5 group">
        <img
          src="/images/kavorax-icon.png?v=2"
          alt="KavoraX Logo"
          class="w-8 h-8 object-contain shrink-0 filter drop-shadow-[0_0_10px_rgba(16,185,129,0.35)] group-hover:drop-shadow-[0_0_14px_rgba(34,217,122,0.5)] transition-all"
        />
        <div class="flex items-center gap-2">
          <span class="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
            KavoraX
          </span>
          <span class="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10 uppercase tracking-wider">
            Admin
          </span>
        </div>
      </NuxtLink>
    </div>

    <!-- Center / Right: Quick Search + Action Buttons + Profile Pill -->
    <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
      <!-- Pill-shaped quick search input with ⌘K / Ctrl+K hint -->
      <div class="relative hidden md:flex items-center">
        <Search class="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Quick search console..."
          class="bg-[#0c141e] border border-white/10 rounded-full pl-9 pr-12 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 w-60 lg:w-72 shadow-inner"
          @keydown.enter="handleQuickSearch"
        />
        <kbd class="absolute right-3 text-[10px] font-mono px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-slate-400 pointer-events-none">
          ⌘K
        </kbd>
      </div>

      <!-- Action: Notification icon button -->
      <button
        type="button"
        class="w-9 h-9 rounded-full border border-white/10 bg-[#0c141e] flex items-center justify-center text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors relative"
        title="System Notifications"
      >
        <Bell class="w-4 h-4" />
        <span class="w-2 h-2 rounded-full bg-emerald-400 absolute top-2 right-2 ring-2 ring-[#0c141e]" />
      </button>

      <!-- Action: View Public Site pill button -->
      <a
        href="http://localhost:3001"
        target="_blank"
        rel="noopener noreferrer"
        class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/10 bg-[#0c141e] text-xs font-medium text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
        title="Open Live Public Website"
      >
        <ExternalLink class="w-3.5 h-3.5 text-slate-400" />
        <span>Public Site</span>
      </a>

      <div class="h-5 w-px bg-white/10 hidden sm:block" />

      <!-- Admin Profile Pill: admin@kavorax.com / Admin + quick controls -->
      <div class="flex items-center gap-2.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#0c141e] border border-white/10 shadow-sm">
        <div class="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xs font-semibold text-emerald-300 font-mono flex-shrink-0">
          {{ userInitials }}
        </div>
        <div class="hidden xl:flex flex-col text-left">
          <span class="text-xs font-medium text-white leading-tight truncate max-w-[130px]">
            {{ user?.email || 'admin@kavorax.com' }}
          </span>
          <span class="text-[10px] text-emerald-400 font-mono font-medium leading-none">
            {{ user?.role || 'Admin' }}
          </span>
        </div>

        <!-- Quick Sign Out button inside profile pill -->
        <button
          type="button"
          class="p-1 rounded-full text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 transition-colors ml-0.5"
          title="Sign Out of Admin Console"
          @click="handleLogout"
        >
          <LogOut class="w-3.5 h-3.5 text-rose-400" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Menu, Search, Bell, ExternalLink, LogOut } from 'lucide-vue-next'
import { useAdminNav } from '~/composables/useAdminNav'
import { useAuth } from '~/composables/useAuth'

const { openMobileNav } = useAdminNav()
const { user, logout } = useAuth()

const searchQuery = ref('')

const userInitials = computed(() => {
  if (!user.value || !user.value.email) return 'AD'
  const emailPrefix = user.value.email.split('@')[0] || 'AD'
  return emailPrefix.substring(0, 2).toUpperCase()
})

const handleQuickSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/admin/leads?q=${encodeURIComponent(searchQuery.value.trim())}`)
  }
}

const handleLogout = async () => {
  await logout('/login')
}
</script>
