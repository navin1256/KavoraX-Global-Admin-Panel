<template>
  <aside
    class="w-[260px] flex-shrink-0 flex flex-col h-full bg-[#0b0f14] border-r border-white/10 select-none font-sans"
  >
    <!-- Brand Header Block -->
    <div class="h-16 shrink-0 flex items-center justify-between px-5 border-b border-white/10 bg-[#07070b]">
      <NuxtLink
        to="/admin"
        class="flex items-center gap-2.5 group"
        @click="handleNavClick"
      >
        <!-- Official KavoraX Logo Emblem -->
        <img
          src="/images/kavorax-icon.png?v=2"
          alt="KavoraX Logo"
          class="w-8 h-8 object-contain shrink-0 filter drop-shadow-[0_0_10px_rgba(16,185,129,0.35)] group-hover:drop-shadow-[0_0_14px_rgba(34,217,122,0.5)] transition-all"
        />
        <div class="flex items-center gap-2">
          <span class="text-base font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
            KavoraX
          </span>
          <span class="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10 uppercase tracking-wider">
            Admin
          </span>
        </div>
      </NuxtLink>

      <!-- Mobile close button -->
      <button
        v-if="isMobile"
        type="button"
        class="lg:hidden p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
        aria-label="Close navigation sidebar"
        @click="closeMobileNav"
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- Grouped Navigation List -->
    <nav class="flex-1 min-h-0 px-3 py-4 space-y-5 overflow-y-auto" aria-label="Admin Navigation">
      <div
        v-for="group in navGroups"
        :key="group.title"
        class="space-y-1"
      >
        <!-- Group Title (text-xs font-medium text-white/45) -->
        <div class="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-white/45 font-sans">
          {{ group.title }}
        </div>

        <!-- Group Nav Items -->
        <NuxtLink
          v-for="item in group.items"
          :key="item.to"
          :to="item.to"
          :class="[
            'flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors group',
            isRouteActive(item.to)
              ? 'bg-[#10b981] text-[#07070b] font-semibold shadow-[0_2px_12px_rgba(16,185,129,0.25)]'
              : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
          ]"
          @click="handleNavClick"
        >
          <div class="flex items-center gap-3 min-w-0">
            <component
              :is="resolveIcon(item.icon)"
              :class="[
                'w-4 h-4 flex-shrink-0',
                isRouteActive(item.to)
                  ? 'text-[#07070b]'
                  : 'text-slate-400 group-hover:text-emerald-400'
              ]"
            />
            <span class="truncate">{{ item.name }}</span>
          </div>

          <!-- Badge Counters (Emerald / Amber Pill) -->
          <span
            v-if="item.badge"
            :class="[
              'text-[11px] font-mono font-medium px-2 py-0.5 rounded-full flex-shrink-0',
              isRouteActive(item.to)
                ? 'bg-[#07070b]/20 text-[#07070b] font-semibold'
                : item.badgeVariant === 'amber'
                ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
            ]"
          >
            {{ item.badge }}
          </span>
        </NuxtLink>
      </div>
    </nav>

    <!-- Bottom Actions: Sign Out & System Context -->
    <div class="p-3.5 border-t border-white/10 bg-[#07070b]/50 shrink-0 mt-auto space-y-2.5">
      <!-- Clean Sign Out Action Button -->
      <button
        type="button"
        class="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-rose-400 hover:bg-rose-950/25 border border-transparent hover:border-rose-900/40 transition-colors"
        @click="handleLogout"
      >
        <span class="flex items-center gap-2">
          <LogOut class="w-4 h-4 text-rose-400" />
          <span>Sign Out</span>
        </span>
        <span class="text-[10px] text-slate-500 font-mono">End Session</span>
      </button>

      <!-- System Context Badge -->
      <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-[#0c141e] border border-white/10">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span class="text-xs font-medium text-slate-300">System Online</span>
        </div>
        <span class="text-[11px] text-emerald-400 font-mono font-semibold">v1.0</span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import {
  LayoutDashboard,
  Package,
  Workflow,
  Building2,
  CreditCard,
  Users,
  Mail,
  FileText,
  Image,
  Settings,
  HelpCircle,
  LogOut,
  X
} from 'lucide-vue-next'
import { useAdminNav } from '~/composables/useAdminNav'
import { useAuth } from '~/composables/useAuth'

defineProps<{
  isMobile?: boolean
}>()

const route = useRoute()
const { isMobileNavOpen, closeMobileNav, navGroups } = useAdminNav()
const { logout } = useAuth()

const isRouteActive = (targetPath: string) => {
  if (targetPath === '/admin') {
    return route.path === '/admin'
  }
  return route.path.startsWith(targetPath)
}

const handleNavClick = () => {
  if (isMobileNavOpen.value) {
    closeMobileNav()
  }
}

const handleLogout = async () => {
  await logout('/login')
}

const resolveIcon = (iconName: string) => {
  const iconMap: Record<string, any> = {
    LayoutDashboard,
    Package,
    Workflow,
    Building2,
    CreditCard,
    Users,
    Mail,
    FileText,
    Image,
    Settings,
    HelpCircle
  }
  return iconMap[iconName] || LayoutDashboard
}
</script>
