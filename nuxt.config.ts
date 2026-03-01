// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  typescript: {
    strict: true
  },
  app: {
    head: {
      titleTemplate: '%s · Amdadul Haq Milon Portfolio',
      meta: [
        { name: 'description', content: 'Professional portfolio of Amdadul Haq Milon, Full-Stack Developer building modern web applications.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Amdadul Haq Milon Portfolio' },
        { property: 'og:image', content: '/og-image.svg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: '/og-image.svg' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },
  runtimeConfig: {
    contactToEmail: '',
    resendApiKey: '',
    public: {
      siteUrl: 'http://localhost:3000'
    }
  }
})