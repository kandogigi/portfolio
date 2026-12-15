import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { interests, profile, socials } from '@/lib/data/profile'
import { GithubIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function AboutSection() {
  return (
    <section id="about" aria-label="ჩემ შესახებ" className="scroll-mt-20 border-y border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="ჩემ შესახებ" title="ვსწავლობ, ვქმნი და ვიზრდები" />
          <Reveal delay={80}>
            <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{profile.about}</p>
          </Reveal>
          <Reveal delay={140} className="flex flex-wrap gap-3">
            <Link
              href="/education"
              className="group inline-flex items-center gap-2 rounded-xl border border-input px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              განათლება და გამოცდილება
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="flex flex-col gap-6">
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">ინტერესები</h3>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {interests.map((interest, i) => (
              <Reveal as="li" key={interest.title} delay={i * 70}>
                <article className="shadow-card flex h-full flex-col gap-2 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent/50">
                  <h4 className="font-semibold">{interest.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{interest.description}</p>
                </article>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200}>
            <GithubCard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function GithubCard() {
  const content = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
        <GithubIcon className="size-6" />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="font-semibold">GitHub პროფილი</span>
        <span className="text-sm text-muted-foreground">
          {socials.github ? 'ნახე ჩემი კოდი და რეპოზიტორიები' : 'ბმული მალე დაემატება'}
        </span>
      </span>
      {socials.github && (
        <ArrowUpRight className="ml-auto size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      )}
    </>
  )

  const base = 'flex items-center gap-4 rounded-2xl border p-5 transition-colors'

  return socials.github ? (
    <a
      href={socials.github}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${base} border-border bg-background hover:border-primary/50`}
    >
      {content}
    </a>
  ) : (
    <div className={`${base} border-dashed border-border bg-background/50`} aria-disabled="true">
      {content}
    </div>
  )
}
