<script setup lang="ts">
const route = useRoute()

const links = [
  { name: 'Home', to: '/' },
  { name: 'Projects', to: '/projects' },
  { name: 'Contact', to: '/contact' }
]

const homeSectionLinks = [
  { name: 'About', to: '/#about' },
  { name: 'Skills', to: '/#skills' },
  { name: 'Experience', to: '/#experience' }
]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
    <nav class="container-page flex h-16 items-center justify-between">
      <NuxtLink to="/" class="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
        Amdadul Haq Milon
      </NuxtLink>

      <div class="hidden items-center gap-6 md:flex">
        <NuxtLink
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
          :class="route.path === item.to ? 'text-brand-600 dark:text-brand-400' : ''"
        >
          {{ item.name }}
        </NuxtLink>
        <NuxtLink
          v-for="item in homeSectionLinks"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
        >
          {{ item.name }}
        </NuxtLink>
      </div>

      <div class="flex items-center gap-3">
        <ThemeToggle />
        <NuxtLink
          to="/contact"
          class="hidden rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700 md:inline-flex"
        >
          Hire Me
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
