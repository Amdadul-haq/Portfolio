<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    type: 'button'
  }
)
</script>

<template>
  <button
    :type="type"
    class="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition"
    :class="{
      'bg-brand-600 text-white hover:bg-brand-700': variant === 'primary',
      'border border-slate-300 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200': variant === 'secondary',
      'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800': variant === 'ghost'
    }"
  >
    <slot />
  </button>
</template>
