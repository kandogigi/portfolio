import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'გვერდი ვერ მოიძებნა',
}

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-6 px-5 py-20 text-center">
        <p className="font-mono text-sm text-primary">{'Error: 404 — route not found'}</p>
        <h1 className="text-gradient text-8xl font-bold tracking-tight md:text-9xl">404</h1>
        <div className="flex flex-col gap-2">
          <h2 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">გვერდი ვერ მოიძებნა</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            როგორც ჩანს, ეს გვერდი არ არსებობს ან გადატანილია. დაბრუნდი მთავარ გვერდზე და განაგრძე დათვალიერება.
          </p>
        </div>
        <Link
          href="/"
          className="bg-gradient-brand shadow-glow group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          მთავარზე დაბრუნება
        </Link>
      </div>
    </section>
  )
}
