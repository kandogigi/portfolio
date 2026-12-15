import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react'
import { profile } from '@/lib/data/profile'
import { Reveal } from '@/components/reveal'
import { SocialLinks } from '@/components/social-links'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-7">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              {profile.availability}
            </p>
          </Reveal>

          <Reveal delay={80} className="flex flex-col gap-4">
            <p className="font-mono text-sm text-primary">{'> გამარჯობა, მე ვარ'}</p>
            <h1 id="hero-title" className="text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
            </h1>
            <p className="text-xl font-medium text-foreground/90 md:text-2xl">{profile.role}</p>
          </Reveal>

          <Reveal delay={160}>
            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">{profile.intro}</p>
          </Reveal>

          <Reveal delay={240} className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="bg-gradient-brand shadow-glow group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              პროექტების ნახვა
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-xl border border-input bg-card/50 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              ჩემ შესახებ
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </Reveal>

          <Reveal delay={320} className="flex flex-wrap items-center gap-5">
            <SocialLinks />
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden />
              {profile.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="shadow-glow relative aspect-[4/5] overflow-hidden rounded-3xl border border-primary/30 bg-card">
            <Image
              src="/images/hero-coding.png"
              alt="ლეპტოპი კოდით სამუშაო მაგიდაზე ღამის განათებაში"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  )
}

