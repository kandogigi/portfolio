import type { Metadata } from 'next'
import Image from 'next/image'
import { Award, BookOpen, CalendarCheck, GraduationCap } from 'lucide-react'
import { certificates, courses, education, experience } from '@/lib/data/education'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { TimelineItem } from '@/components/timeline-item'

export const metadata: Metadata = {
  title: 'განათლება და გამოცდილება',
  description: 'ჩემი სკოლა, პროგრამირების გამოცდილება, გავლილი კურსები და სერტიფიკატები.',
}

function BlockTitle({ icon: Icon, children, id }: { icon: typeof Award; children: string; id: string }) {
  return (
    <Reveal className="flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-5" aria-hidden />
      </span>
      <h2 id={id} className="text-2xl font-bold tracking-tight md:text-3xl">
        {children}
      </h2>
    </Reveal>
  )
}

export default function EducationPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <SectionHeading
        as="h1"
        eyebrow="განათლება და გამოცდილება"
        title="ჩემი გზა პროგრამირებაში"
        description="სკოლა, პროექტები, კურსები და სერტიფიკატები — ყველაფერი, რაც მეხმარება ვიზრდებოდე როგორც დეველოპერი."
      />

      <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
        <section aria-labelledby="education-title" className="flex flex-col gap-8">
          <BlockTitle icon={GraduationCap} id="education-title">
            განათლება
          </BlockTitle>
          <ol>
            {education.map((item, i) => (
              <TimelineItem key={item.school} period={item.period} title={item.school} badge={item.grade} delay={i * 80}>
                {item.description}
              </TimelineItem>
            ))}
          </ol>
        </section>

        <section aria-labelledby="experience-title" className="flex flex-col gap-8">
          <BlockTitle icon={CalendarCheck} id="experience-title">
            გამოცდილება
          </BlockTitle>
          <ol>
            {experience.map((item, i) => (
              <TimelineItem key={item.title} period={item.period} title={item.title} badge={item.type} delay={i * 80}>
                {item.description}
              </TimelineItem>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="courses-title" className="flex flex-col gap-8">
        <BlockTitle icon={BookOpen} id="courses-title">
          კურსები
        </BlockTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <Reveal as="li" key={course.name} delay={i * 80}>
              <article className="shadow-card flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40">
                <p className="w-fit rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent">{course.platform}</p>
                <h3 className="text-lg font-semibold tracking-tight">{course.name}</h3>
                <p className="mt-auto flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarCheck className="size-4" aria-hidden />
                  <span>
                    <span className="sr-only">დასრულების თარიღი: </span>
                    {course.completed}
                  </span>
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="certificates-title" className="flex flex-col gap-8">
        <BlockTitle icon={Award} id="certificates-title">
          სერტიფიკატები
        </BlockTitle>
        <ul className="grid gap-6 sm:grid-cols-2">
          {certificates.map((cert, i) => (
            <Reveal as="li" key={cert.name} delay={i * 80}>
              <article className="shadow-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40">
                <div className="relative aspect-[4/3] overflow-hidden bg-background">
                  <Image
                    src={cert.image}
                    alt={`სერტიფიკატი: ${cert.name}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 p-5">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-semibold tracking-tight">{cert.name}</h3>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-primary">{cert.date}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  )
}
