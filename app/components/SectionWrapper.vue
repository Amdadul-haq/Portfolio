<script setup lang="ts">
defineProps<{
  id?: string
  title: string
  subtitle?: string
}>()
</script>

<template>
  <section :id="id" class="py-14 sm:py-16">
    <div class="container-page fade-in">
      <h2 class="section-title">{{ title }}</h2>
      <p v-if="subtitle" class="section-subtitle">
        {{ subtitle }}
      </p>
      <div class="mt-8">
        <slot />
      </div>
    </div>
  </section>
</template>
