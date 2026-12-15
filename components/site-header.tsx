'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navLinks } from '@/lib/navigation'
import { profile } from '@/lib/data/profile'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-colors duration-300',
        scrolled || open ? 'border-border bg-background/80 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${profile.fullName} — მთავარი`}>
          <span className="bg-gradient-brand flex size-9 items-center justify-center rounded-lg text-sm font-bold text-primary-foreground transition-transform group-hover:-rotate-6">
            {profile.initials}
          </span>
          <span className="hidden font-semibold tracking-tight sm:block">{profile.fullName}</span>
        </Link>

        <nav aria-label="მთავარი ნავიგაცია" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'relative rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:text-foreground',
                    isActive(link.href) ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span aria-hidden className="bg-gradient-brand absolute inset-x-4 -bottom-px h-0.5 rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-lg border border-input px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary md:inline-flex"
        >
          დამიკავშირდი
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
          className="flex size-10 items-center justify-center rounded-lg border border-input md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="animate-in fade-in slide-in-from-top-2 border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
      >
        <nav aria-label="მობილური ნავიგაცია" className="mx-auto max-w-6xl px-5 py-4">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg px-4 py-3 text-base font-medium transition-colors',
                    isActive(link.href) ? 'bg-card text-foreground' : 'text-muted-foreground hover:bg-card hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
