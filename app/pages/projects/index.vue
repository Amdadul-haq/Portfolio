<script setup lang="ts">
import { useProjects } from '~/composables/useProjects'

const { allProjects } = useProjects()

useSeoMeta({
  title: 'Projects',
  description: 'Browse complete project case studies including architecture, technical stack, and business outcomes.',
  ogTitle: 'Projects · Amdadul Haq Milon Portfolio',
  ogDescription: 'A collection of production-grade web projects built with Nuxt, Vue, and TypeScript.',
  ogImage: '/og-image.svg'
})
</script>

<template>
  <div class="container-page py-14 sm:py-16">
    <h1 class="section-title">All Projects</h1>
    <p class="section-subtitle">Explore detailed project pages with outcomes, architecture decisions, and technologies used.</p>

    <div class="mt-8 grid gap-5 md:grid-cols-2">
      <ProjectCard v-for="project in allProjects" :key="project.slug" :project="project" />
    </div>
  </div>
</template>
