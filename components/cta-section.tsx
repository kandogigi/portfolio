import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="bg-gradient-brand rounded-3xl p-px">
          <div className="flex flex-col items-start gap-6 rounded-3xl bg-background/95 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="flex flex-col gap-3">
              <h2 id="cta-title" className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
                გაქვს იდეა ან <span className="text-gradient">პროექტი?</span>
              </h2>
              <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
                სიამოვნებით მოვისმენ შენს იდეას, ვითანამშრომლებ ან ვისწავლი რამე ახალს.
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-gradient-brand shadow-glow group inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              მომწერე
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
