import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, description, className, as: Heading = 'h2' }: SectionHeadingProps) {
  return (
    <Reveal className={cn('flex max-w-2xl flex-col gap-4', className)}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span aria-hidden>{'// '}</span>
        {eyebrow}
      </p>
      <Heading
        className={cn(
          'text-balance font-bold tracking-tight',
          Heading === 'h1' ? 'text-4xl md:text-6xl' : 'text-3xl md:text-5xl',
        )}
      >
        {title}
      </Heading>
      {description && <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
    </Reveal>
  )
}
