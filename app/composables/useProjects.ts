import { projects } from '~~/data/projects'

export const useProjects = () => {
  const allProjects = computed(() => projects)
  const featuredProjects = computed(() => projects.filter(project => project.featured))

  const getProjectBySlug = (slug: string) => projects.find(project => project.slug === slug)

  return {
    allProjects,
    featuredProjects,
    getProjectBySlug
  }
}
