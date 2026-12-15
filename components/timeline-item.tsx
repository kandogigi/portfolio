import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'

interface TimelineItemProps {
  period: string
  title: string
  subtitle?: string
  badge?: string
  children?: ReactNode
  delay?: number
}

export function TimelineItem({ period, title, subtitle, badge, children, delay = 0 }: TimelineItemProps) {
  return (
    <Reveal as="li" delay={delay} className="relative pb-10 pl-10 last:pb-0">
      <span aria-hidden className="absolute bottom-0 left-[11px] top-7 w-px bg-border group-last:hidden" />
      <span
        aria-hidden
        className="bg-gradient-brand absolute left-0 top-1 flex size-6 items-center justify-center rounded-full"
      >
        <span className="size-2.5 rounded-full bg-background" />
      </span>
      <article className="shadow-card flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 md:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-primary">{period}</span>
          {badge && (
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">{badge}</span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          {subtitle && <p className="text-sm font-medium text-foreground/80">{subtitle}</p>}
        </div>
        {children && <div className="text-pretty text-sm leading-relaxed text-muted-foreground">{children}</div>}
      </article>
    </Reveal>
  )
}
