<script setup lang="ts">
defineProps<{
  open: boolean
  title: string
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4" @click.self="emit('close')">
      <div class="w-full max-w-lg rounded-2xl bg-white p-6 dark:bg-slate-900">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-lg font-semibold">{{ title }}</h3>
          <button class="text-slate-500 hover:text-slate-800 dark:hover:text-slate-100" type="button" @click="emit('close')">✕</button>
        </div>
        <slot />
      </div>
    </div>
  </Teleport>
</template>
