<script setup lang="ts">
import { useProjects } from '~/composables/useProjects'

const { featuredProjects } = useProjects()
</script>

<template>
  <SectionWrapper
    id="projects"
    title="Featured Projects"
    subtitle="Selected case studies showcasing architecture, UX, and measurable impact."
  >
    <div class="grid gap-5 md:grid-cols-2">
      <ProjectCard v-for="project in featuredProjects" :key="project.slug" :project="project" />
    </div>
    <div class="mt-8">
      <NuxtLink to="/projects" class="inline-flex rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200">
        View all projects
      </NuxtLink>
    </div>
  </SectionWrapper>
</template>
