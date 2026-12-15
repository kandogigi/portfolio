import { Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { socials } from '@/lib/data/profile'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'

export function getSocialItems() {
  return [
    {
      key: 'github',
      label: 'GitHub',
      href: socials.github,
      icon: GithubIcon,
      external: true,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      href: socials.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      key: 'email',
      label: 'ელფოსტა',
      href: socials.email ? `mailto:${socials.email}` : '',
      icon: Mail,
      external: false,
    },
  ]
}

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {getSocialItems().map(({ key, label, href, icon: Icon, external }) => (
        <li key={key}>
          {href ? (
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={label}
              className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <Icon className="size-4" />
            </a>
          ) : (
            <span
              aria-label={`${label} — ბმული მალე დაემატება`}
              title={`${label} — ბმული მალე დაემატება`}
              className="flex size-10 cursor-not-allowed items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground/50"
            >
              <Icon className="size-4" />
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
