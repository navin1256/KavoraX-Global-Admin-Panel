<template>
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-white/[0.08] font-sans">
    <div>
      <div class="flex items-center gap-3">
        <h1 class="text-2xl sm:text-[28px] font-semibold text-white/90 tracking-tight leading-tight">
          {{ title }}
        </h1>
        <slot name="badge" />
      </div>
      <p v-if="description" class="text-xs sm:text-sm font-normal text-white/60 mt-1 max-w-3xl leading-relaxed">
        {{ description }}
      </p>
    </div>
    <div v-if="$slots.actions" class="flex items-center gap-2 flex-shrink-0">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>
