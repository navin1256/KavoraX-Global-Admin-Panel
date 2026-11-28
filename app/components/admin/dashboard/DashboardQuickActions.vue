<template>
  <div class="rounded-xl border border-white/[0.08] bg-[#0c141e] p-5 font-sans">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h2 class="text-base sm:text-lg font-semibold text-white tracking-tight">
          Quick Actions
        </h2>
        <p class="text-xs text-white/50 mt-0.5">
          Shortcuts to key administrative areas
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <NuxtLink
        v-for="action in quickActions"
        :key="action.to"
        :to="action.to"
        class="flex flex-col p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-emerald-500/30 transition-colors group"
      >
        <div class="flex items-center justify-between mb-2">
          <div class="w-7 h-7 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-colors">
            <component :is="action.icon" class="w-3.5 h-3.5" />
          </div>
          <ArrowUpRight class="w-3.5 h-3.5 text-white/30 group-hover:text-emerald-400 transition-colors" />
        </div>
        <span class="text-xs font-medium text-white group-hover:text-emerald-300 transition-colors">
          {{ action.title }}
        </span>
        <span class="text-[11px] text-white/45 mt-0.5 leading-snug">
          {{ action.description }}
        </span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Package,
  Workflow,
  Users,
  Mail,
  ArrowUpRight
} from 'lucide-vue-next'

const quickActions = [
  {
    title: 'Demo Leads',
    description: 'Walkthrough and session requests',
    to: '/admin/leads',
    icon: Users
  },
  {
    title: 'Contact Inquiries',
    description: 'Inbound messages and inquiries',
    to: '/admin/enquiries',
    icon: Mail
  },
  {
    title: 'Products',
    description: 'Product catalog and specifications',
    to: '/admin/products',
    icon: Package
  },
  {
    title: 'Solutions',
    description: 'Solution blueprints and deployments',
    to: '/admin/solutions',
    icon: Workflow
  }
]
</script>
