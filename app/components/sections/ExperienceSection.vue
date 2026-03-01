<script setup lang="ts">
import { experiences } from '~~/data/profile'
</script>

<template>
  <SectionWrapper
    id="experience"
    title="Experience"
    subtitle="A track record of delivering product outcomes across startups and growth teams."
  >
    <div class="space-y-4">
      <article
        v-for="item in experiences"
        :key="`${item.company}-${item.role}`"
        class="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h3 class="text-base font-semibold text-slate-900 dark:text-white">{{ item.role }} · {{ item.company }}</h3>
          <span class="text-sm text-slate-500 dark:text-slate-400">{{ item.period }}</span>
        </div>
        <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">{{ item.details }}</p>
      </article>
    </div>
  </SectionWrapper>
</template>
