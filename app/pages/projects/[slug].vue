<script setup lang="ts">
import { useProjects } from '~/composables/useProjects'

const route = useRoute()
const { getProjectBySlug } = useProjects()

const project = computed(() => getProjectBySlug(String(route.params.slug)))

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found'
  })
}

useSeoMeta({
  title: () => `${project.value?.title ?? 'Project'}`,
  description: () => project.value?.summary ?? 'Project detail page',
  ogTitle: () => `${project.value?.title ?? 'Project'} · Amdadul Haq Milon Portfolio`,
  ogDescription: () => project.value?.summary ?? 'Project detail page',
  ogImage: () => project.value?.image ?? '/og-image.svg'
})
</script>

<template>
  <div class="container-page py-14 sm:py-16" v-if="project">
    <NuxtLink to="/projects" class="text-sm font-semibold text-brand-600 hover:text-brand-700">← Back to projects</NuxtLink>

    <div class="mt-4 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <article>
        <h1 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{{ project.title }}</h1>
        <p class="mt-4 text-base text-slate-600 dark:text-slate-300">{{ project.description }}</p>

        <img :src="project.image" :alt="project.title" class="mt-6 h-72 w-full rounded-2xl object-cover sm:h-96">

        <div class="mt-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 sm:text-base">
          <section>
            <h2 class="text-lg font-semibold text-slate-900 dark:text-white">Problem</h2>
            <p class="mt-2">{{ project.problem }}</p>
          </section>

          <section>
            <h2 class="text-lg font-semibold text-slate-900 dark:text-white">Solution</h2>
            <p class="mt-2">{{ project.solution }}</p>
          </section>

          <section>
            <h2 class="text-lg font-semibold text-slate-900 dark:text-white">Results</h2>
            <ul class="mt-3 list-disc space-y-1 pl-5">
              <li v-for="result in project.results" :key="result">{{ result }}</li>
            </ul>
          </section>
        </div>
      </article>

      <aside class="h-fit rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-semibold text-slate-900 dark:text-white">Project Info</h2>
        <dl class="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <div>
            <dt class="font-medium text-slate-900 dark:text-white">Role</dt>
            <dd>{{ project.role }}</dd>
          </div>
          <div>
            <dt class="font-medium text-slate-900 dark:text-white">Year</dt>
            <dd>{{ project.year }}</dd>
          </div>
          <div>
            <dt class="font-medium text-slate-900 dark:text-white">Tech Stack</dt>
            <dd class="mt-2 flex flex-wrap gap-2">
              <span v-for="tech in project.techStack" :key="tech" class="rounded-full bg-slate-100 px-2.5 py-1 text-xs dark:bg-slate-800">
                {{ tech }}
              </span>
            </dd>
          </div>
        </dl>

        <div class="mt-6 flex flex-wrap gap-2">
          <a
            v-if="project.liveUrl"
            :href="project.liveUrl"
            target="_blank"
            rel="noreferrer"
            class="inline-flex rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            Live Demo
          </a>
          <a
            v-if="project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noreferrer"
            class="inline-flex rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200"
          >
            Source Code
          </a>
        </div>
      </aside>
    </div>
  </div>
</template>
