import Link from 'next/link'
import { navLinks } from '@/lib/navigation'
import { profile } from '@/lib/data/profile'
import { SocialLinks } from '@/components/social-links'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold tracking-tight">{profile.fullName}</p>
          <p className="text-sm text-muted-foreground">{profile.role}</p>
        </div>
        <nav aria-label="ფუტერის ნავიგაცია">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 font-mono text-xs text-muted-foreground md:px-8">
          © {new Date().getFullYear()} {profile.fullName}. ყველა უფლება დაცულია.
        </p>
      </div>
    </footer>
  )
}
