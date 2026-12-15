import { Atom, Braces, FileCode2, GitBranch, Palette, PenTool as Figma, SquareTerminal, Terminal } from 'lucide-react'
import type { Skill, SkillIcon } from '@/lib/data/profile'
import { cn } from '@/lib/utils'

const icons: Record<SkillIcon, typeof Braces> = {
  html: FileCode2,
  css: Palette,
  js: Braces,
  python: Terminal,
  react: Atom,
  git: GitBranch,
  figma: Figma,
  terminal: SquareTerminal,
}

const levelWidth: Record<Skill['level'], string> = {
  საწყისი: 'w-1/3',
  საშუალო: 'w-2/3',
  კარგი: 'w-[88%]',
}

export function SkillCard({ skill }: { skill: Skill }) {
  const Icon = icons[skill.icon]
  return (
    <article className="shadow-card group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
      <div className="flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-gradient-brand group-hover:text-primary-foreground">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="font-mono text-xs text-muted-foreground">{skill.level}</span>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">{skill.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
      </div>
      <div
        className="mt-auto h-1 overflow-hidden rounded-full bg-background"
        role="img"
        aria-label={`დონე: ${skill.level}`}
      >
        <div className={cn('bg-gradient-brand h-full rounded-full', levelWidth[skill.level])} />
      </div>
    </article>
  )
}
