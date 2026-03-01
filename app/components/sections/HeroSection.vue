<template>
  <section class="relative overflow-hidden border-b border-slate-200 py-20 dark:border-slate-800 sm:py-28">
    <div class="container-page fade-in">
      <BaseBadge>Available for new projects</BaseBadge>
      <h1 class="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
        Building high-impact digital products with Nuxt, Vue, and modern UX.
      </h1>
      <p class="mt-5 max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
        I help startups and enterprise teams transform ideas into fast, scalable, and elegant web applications.
      </p>
      <div class="mt-8 flex flex-wrap items-center gap-3">
        <NuxtLink to="/projects" class="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
          View My Work
        </NuxtLink>
        <NuxtLink to="/contact" class="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200">
          Contact Me
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
