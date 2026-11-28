<template>
  <div
    :class="[
      'rounded-xl border border-white/[0.08] bg-[#0c141e] text-white/90 transition-colors',
      hoverable ? 'hover:border-white/20' : '',
      customClass
    ]"
  >
    <div
      v-if="title || $slots.header || $slots.actions"
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-white/[0.08]"
    >
      <slot name="header">
        <div>
          <h2 v-if="title" class="text-base font-semibold text-white/90 tracking-tight font-sans">
            {{ title }}
          </h2>
          <p v-if="description" class="text-xs font-normal text-white/60 mt-0.5 font-sans">
            {{ description }}
          </p>
        </div>
      </slot>
      <div v-if="$slots.actions" class="flex items-center gap-2 font-sans">
        <slot name="actions" />
      </div>
    </div>

    <div :class="['p-5 font-sans', bodyClass]">
      <slot />
    </div>

    <div
      v-if="$slots.footer"
      class="px-5 py-3 border-t border-white/[0.08] bg-[#07070b]/40 rounded-b-xl text-xs text-white/60 flex items-center justify-between font-sans"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    description?: string
    hoverable?: boolean
    customClass?: string
    bodyClass?: string
  }>(),
  {
    hoverable: false,
    customClass: '',
    bodyClass: ''
  }
)
</script>
