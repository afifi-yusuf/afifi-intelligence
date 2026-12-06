import type { Metadata } from 'next'
import { A, Dir, Row, Section } from '@/components/site/primitives'
import { EXPERIENCE } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Work: Future Principle (RL post-training research), Amazon Prime Video (LLM agents), and Angel Lane Partners.',
  alternates: { canonical: '/experience' },
}

export default function ExperiencePage() {
  return (
    <>
      <Section>
        <Dir name="experience" as="h1" />
        <ul className="space-y-7">
          {EXPERIENCE.map(r => (
            <Row key={r.org} dates={r.dates}>
              <h2 className="font-semibold leading-snug">
                {r.href ? (
                  <A href={r.href} className="!text-ink hover:!text-link">
                    {r.org}
                  </A>
                ) : (
                  r.org
                )}
              </h2>
              <p className="text-muted text-[0.95rem]">
                {r.title} · {r.place}
              </p>
              <p className="mt-1.5 text-ink/90">{r.description}</p>
            </Row>
          ))}
        </ul>
      </Section>
    </>
  )
}
