<script setup lang="ts">
import type { Project } from '~~/types/project'

defineProps<{
  project: Project
}>()
</script>

<template>
  <BaseCard>
    <img
      :src="project.image"
      :alt="project.title"
      class="mb-4 h-44 w-full rounded-xl object-cover"
      loading="lazy"
    >
    <div class="flex items-center justify-between gap-2">
      <h3 class="text-lg font-semibold text-slate-900 dark:text-white">{{ project.title }}</h3>
      <BaseBadge>{{ project.year }}</BaseBadge>
    </div>
    <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">{{ project.summary }}</p>
    <div class="mt-4 flex flex-wrap gap-2">
      <span
        v-for="tag in project.tags"
        :key="tag"
        class="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
      >
        {{ tag }}
      </span>
    </div>
    <div class="mt-5">
      <NuxtLink
        :to="`/projects/${project.slug}`"
        class="inline-flex text-sm font-semibold text-brand-600 transition group-hover:text-brand-700"
      >
        View project details →
      </NuxtLink>
    </div>
  </BaseCard>
</template>
