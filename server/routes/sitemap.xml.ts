import { projects } from '~~/data/projects'

export default defineEventHandler((event) => {
  const { public: publicConfig } = useRuntimeConfig(event)
  const siteUrl = String(publicConfig.siteUrl || 'http://localhost:3000').replace(/\/$/, '')

  const routes = ['/', '/projects', '/contact', ...projects.map(project => `/projects/${project.slug}`)]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(route => `  <url><loc>${siteUrl}${route}</loc><changefreq>weekly</changefreq><priority>${route === '/' ? '1.0' : '0.8'}</priority></url>`)
  .join('\n')}
</urlset>`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
