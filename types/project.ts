export interface Project {
  slug: string
  title: string
  summary: string
  description: string
  image: string
  tags: string[]
  role: string
  year: string
  problem: string
  solution: string
  results: string[]
  techStack: string[]
  liveUrl?: string
  repoUrl?: string
  featured?: boolean
}
