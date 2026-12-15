import Image from 'next/image'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import type { Project } from '@/lib/data/projects'
import { projectCategories } from '@/lib/data/projects'
import { GithubIcon } from '@/components/brand-icons'
import { cn } from '@/lib/utils'

export function ProjectCard({ project }: { project: Project }) {
  const primaryUrl = project.demo || project.github
  const categoryLabel = projectCategories.find((c) => c.value === project.category)?.label

  return (
    <article className="shadow-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
      <div className="relative aspect-[16/10] overflow-hidden bg-background">
        <Image
          src={project.image}
          alt={`${project.title} — პროექტის გამოსახულება`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
          {categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        {project.badge && (
          <p className="-mb-2 font-mono text-xs uppercase tracking-wider text-primary">{project.badge}</p>
        )}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">
            {primaryUrl ? (
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          {primaryUrl && (
            <ArrowUpRight
              aria-hidden
              className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            />
          )}
        </div>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        <ul className="flex flex-wrap gap-2" aria-label="ტექნოლოგიები">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-md bg-primary/10 px-2 py-1 font-mono text-xs text-primary">
              {tech}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto grid grid-cols-2 gap-2 pt-2">
          <ProjectLink href={project.github} label="GitHub" icon={<GithubIcon className="size-4" />} />
          <ProjectLink href={project.demo} label="Live Demo" icon={<ExternalLink className="size-4" />} primary />
        </div>
      </div>
    </article>
  )
}

function ProjectLink({
  href,
  label,
  icon,
  primary,
}: {
  href: string
  label: string
  icon: React.ReactNode
  primary?: boolean
}) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-all'

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="ბმული მალე დაემატება"
        className={cn(base, 'cursor-not-allowed border border-dashed border-border text-muted-foreground/60')}
      >
        {icon}
        {label}
        <span className="sr-only">— ბმული მალე დაემატება</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        base,
        primary
          ? 'bg-gradient-brand text-primary-foreground hover:opacity-90'
          : 'border border-input hover:border-primary hover:text-primary',
      )}
    >
      {icon}
      {label}
    </a>
  )
}
