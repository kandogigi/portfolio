'use client'

import { useMemo, useState } from 'react'
import { FolderOpen } from 'lucide-react'
import { projectCategories, projects, type ProjectCategory } from '@/lib/data/projects'
import { ProjectCard } from '@/components/project-card'
import { cn } from '@/lib/utils'

type Filter = ProjectCategory | 'all'

export function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>('all')

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: projects.length }
    for (const p of projects) map[p.category] = (map[p.category] ?? 0) + 1
    return map
  }, [])

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-label="კატეგორიის ფილტრი" className="flex flex-wrap gap-2">
        {projectCategories.map((cat) => {
          const active = filter === cat.value
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => setFilter(cat.value)}
              aria-pressed={active}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all',
                active
                  ? 'bg-gradient-brand border-transparent text-primary-foreground shadow-glow'
                  : 'border-input text-muted-foreground hover:border-primary hover:text-foreground',
              )}
            >
              {cat.label}
              <span
                className={cn(
                  'rounded-full px-1.5 font-mono text-xs',
                  active ? 'bg-background/20' : 'bg-card text-muted-foreground',
                )}
              >
                {counts[cat.value] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        ნაჩვენებია {visible.length} პროექტი
      </p>

      {visible.length > 0 ? (
        <ul key={filter} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <li
              key={project.id}
              className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-500"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-card text-muted-foreground">
            <FolderOpen className="size-6" aria-hidden />
          </span>
          <div className="flex flex-col gap-1">
            <p className="font-semibold">ამ კატეგორიაში პროექტები ჯერ არ არის</p>
            <p className="text-sm text-muted-foreground">ახალი ნამუშევრები მალე დაემატება.</p>
          </div>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="rounded-lg border border-input px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
          >
            ყველა პროექტის ნახვა
          </button>
        </div>
      )}
    </div>
  )
}
