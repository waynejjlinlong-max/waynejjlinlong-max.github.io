export type ProjectCategory = 'all' | 'design' | 'dev' | 'other'

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  category: Exclude<ProjectCategory, 'all'>
  featured?: boolean
  icon: string
  thumbnailClass: string
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'design', label: 'Design' },
  { id: 'dev', label: 'Dev' },
  { id: 'other', label: 'Other' },
]

export const PROJECTS: Project[] = [
  {
    id: 'nebula',
    title: 'Nebula Dashboard',
    description:
      'A full-scale enterprise management system featuring real-time data visualization and high-contrast Neo-Brutalist design tokens. Engineered for peak performance and visual impact.',
    tags: ['DESIGN', 'DEV'],
    category: 'dev',
    featured: true,
    icon: 'rocket_launch',
    thumbnailClass: 'bg-primary-fixed',
  },
  {
    id: 'project-2',
    title: 'Project Title',
    description:
      'Short description goes here explaining the core concept of this creative exploration.',
    tags: ['BRANDING'],
    category: 'design',
    icon: 'auto_awesome',
    thumbnailClass: 'bg-tertiary-fixed',
  },
  {
    id: 'project-3',
    title: 'Project Title',
    description:
      'Short description goes here explaining the core concept of this creative exploration.',
    tags: ['MOBILE'],
    category: 'design',
    icon: 'potted_plant',
    thumbnailClass: 'bg-secondary-fixed',
  },
  {
    id: 'project-4',
    title: 'Project Title',
    description:
      'Short description goes here explaining the core concept of this creative exploration.',
    tags: ['DEV'],
    category: 'dev',
    icon: 'terminal',
    thumbnailClass: 'bg-primary-fixed',
  },
  {
    id: 'project-5',
    title: 'Project Title',
    description:
      'Short description goes here explaining the core concept of this creative exploration.',
    tags: ['ILLUSTRATION'],
    category: 'other',
    icon: 'gesture',
    thumbnailClass: 'bg-surface-variant',
  },
  {
    id: 'project-6',
    title: 'Project Title',
    description:
      'Short description goes here explaining the core concept of this creative exploration.',
    tags: ['COMMERCE'],
    category: 'other',
    icon: 'shopping_bag',
    thumbnailClass: 'bg-tertiary-container',
  },
]
