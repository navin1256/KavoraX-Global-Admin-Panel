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
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Menu, Search, Bell } from 'lucide-vue-next'
import { useAdminNav } from '~/composables/useAdminNav'

const { openMobileNav } = useAdminNav()

const searchQuery = ref('')

const handleQuickSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/admin/leads?q=${encodeURIComponent(searchQuery.value.trim())}`)
  }
}
</script>
