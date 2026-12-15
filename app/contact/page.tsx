import type { Metadata } from 'next'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '@/lib/data/profile'
import { ContactForm } from '@/components/contact-form'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getSocialItems } from '@/components/social-links'

export const metadata: Metadata = {
  title: 'კონტაქტი',
  description: 'დამიკავშირდი — მომწერე შეტყობინება ან მიპოვე GitHub-ზე, LinkedIn-ზე და ელფოსტით.',
}

export default function ContactPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <SectionHeading
        as="h1"
        eyebrow="კონტაქტი"
        title="მოდი, ვისაუბროთ"
        description="გაქვს კითხვა, იდეა ან თანამშრომლობის შეთავაზება? შეავსე ფორმა ან გამოიყენე ქვემოთ მოცემული ბმულები."
      />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
        <Reveal delay={80}>
          <section
            aria-label="საკონტაქტო ფორმა"
            className="shadow-card rounded-3xl border border-border bg-card p-6 md:p-10"
          >
            <ContactForm />
          </section>
        </Reveal>

        <Reveal delay={160} as="aside" className="flex flex-col gap-4" aria-label="სოციალური ბმულები">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">მიპოვე აქ</h2>
          <ul className="flex flex-col gap-3">
            {getSocialItems().map(({ key, label, href, icon: Icon, external }) => {
              const inner = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-semibold">{label}</span>
                    <span className="truncate text-sm text-muted-foreground">
                      {href ? href.replace(/^mailto:|^https?:\/\//, '') : 'ბმული მალე დაემატება'}
                    </span>
                  </span>
                  {href && (
                    <ArrowUpRight className="ml-auto size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  )}
                </>
              )
              return (
                <li key={key}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="shadow-card group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div
                      aria-disabled="true"
                      className="flex items-center gap-4 rounded-2xl border border-dashed border-border bg-card/40 p-4 opacity-70"
                    >
                      {inner}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          <p className="flex items-center gap-2 px-1 pt-2 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden />
            {profile.location}
          </p>
        </Reveal>
      </div>
    </div>
  )
}
