import { skills } from '@/lib/data/profile'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { SkillCard } from '@/components/skill-card'

export function SkillsSection() {
  return (
    <section id="skills" aria-label="უნარები" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        eyebrow="უნარები"
        title="ტექნოლოგიები, რომლებსაც ვიყენებ"
        description="ინსტრუმენტები, რომლებითაც ვქმნი ჩემს პროექტებს — ზოგს უკვე კარგად ვფლობ, ზოგს კი ახლა ვსწავლობ."
      />
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {skills.map((skill, i) => (
          <Reveal as="li" key={skill.name} delay={i * 70}>
            <SkillCard skill={skill} />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
