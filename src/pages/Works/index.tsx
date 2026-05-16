import { useState } from 'react'
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from '@/constants/projects'
import CurvedLoop from '@/components/CurvedLoop'
import { Icon } from '@/components/Icon'
import { CandyButton } from '@/components/ui/CandyButton'

export function WorksPage() {
  const [filter, setFilter] = useState<ProjectCategory>('all')

  const filtered =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter)

  const featured = filtered.find((p) => p.featured)
  const rest = filtered.filter((p) => !p.featured)

  return (
    <div className="page-container py-12 md:py-16">
      <div className="relative mb-16">
        <div className="dot-grid-dark absolute -top-10 -left-10 -z-10 h-24 w-24 opacity-20" />
        <h1 className="text-display mb-4">Works</h1>
        <p className="text-body-lg max-w-2xl text-on-surface-variant">
          A curated selection of my digital playgrounds, where code meets
          creativity. Explore the mix of high-fidelity design and stable
          architectural builds.
        </p>
      </div>

      <div className="mb-12">
        <CurvedLoop
          marqueeText="Explore ✦ Works ✦ Portfolio ✦ Projects ✦"
          speed={2}
          curveAmount={350}
          direction="left"
          interactive
          className="curved-loop-page"
        />
      </div>

      <div className="mb-10 flex flex-wrap items-center gap-2">
        <span className="font-display text-label-md mr-2 text-on-surface-variant">
          Filter by:
        </span>
        {PROJECT_FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`rounded-full border-2 border-on-background px-4 py-2 font-display text-label-md transition-colors ${
              filter === id
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container text-on-surface-variant hover:bg-primary-fixed'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured && (
          <article className="group relative md:col-span-2 lg:col-span-2">
            <ProjectCard project={featured} featured />
          </article>
        )}
        {rest.map((project) => (
          <article key={project.id} className="group">
            <ProjectCard project={project} />
          </article>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof PROJECTS)[number]
  featured?: boolean
}) {
  return (
    <div
      className={`relative rounded-xl border-2 border-on-background bg-surface-container-lowest p-4 transition-all duration-300 group-hover:-translate-y-2 ${
        featured
          ? 'shadow-[8px_8px_0_0_#fc79bd] group-hover:shadow-[12px_12px_0_0_#fc79bd]'
          : 'shadow-sticker group-hover:shadow-[8px_8px_0_0_#1e293b]'
      }`}
    >
      {featured && (
        <div className="absolute -top-4 -right-4 z-10 flex items-center gap-1 rounded-full border-2 border-on-background bg-secondary px-4 py-2 font-display text-label-md text-on-secondary shadow-sticker">
          <Icon name="star" filled className="text-lg" />
          FEATURED
        </div>
      )}
      <div
        className={`relative mb-4 flex items-center justify-center overflow-hidden rounded-lg border-2 border-on-background ${project.thumbnailClass} ${
          featured ? 'aspect-[21/9]' : 'aspect-square'
        }`}
      >
        <div className="squiggle-bg absolute inset-0 opacity-30" />
        <div className="dot-grid-dark absolute inset-0 opacity-10" />
        <Icon
          name={project.icon}
          className={`text-primary ${featured ? 'text-[64px]' : 'text-5xl'}`}
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className={featured ? 'text-headline-md' : 'text-headline-sm'}>
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-on-background bg-primary-fixed px-2 py-0.5 font-display text-[10px] text-on-primary-fixed-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <p className="text-body-md mb-4 text-on-surface-variant">
          {project.description}
        </p>
        {featured && (
          <CandyButton className="w-fit px-6 py-2 text-sm">View Case Study</CandyButton>
        )}
      </div>
    </div>
  )
}
