import type { Metadata } from 'next'
import { ProjectsGallery } from '@/components/projects-gallery'
import { SectionHeading } from '@/components/section-heading'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'პროექტები',
  description: 'ჩემი ვებსაიტები, აპლიკაციები, თამაშები და UI/UX დიზაინის ნამუშევრები.',
}

export default function ProjectsPage() {
  return (
    <>
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 pb-8 pt-14 md:px-8 md:pt-20">
        <SectionHeading
          as="h1"
          eyebrow="პროექტები"
          title="ნამუშევრები, რომლითაც ვამაყობ"
          description="აირჩიე კატეგორია და ნახე ჩემი პროექტები. თითოეულზე დაკლიკებით შესაბამისი ბმული ახალ ჩანართში გაიხსნება."
        />
        <ProjectsGallery />
      </div>
      <CtaSection />
    </>
  )
}
