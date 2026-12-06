import type { Metadata } from 'next'
import { Dir, Row, Section } from '@/components/site/primitives'
import { EDUCATION, TEACHING, TEACHING_NOTE } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Education',
  description: 'Education and teaching: MEng EECS at UC Berkeley, BSc Computer Science (First Class) at UCL, and teaching assistant work at UCL.',
  alternates: { canonical: '/education' },
}

export default function EducationPage() {
  return (
    <>
      <Section>
        <Dir name="education" as="h1" />
        <ul className="space-y-7">
          {EDUCATION.map(s => (
            <Row key={s.name} dates={s.dates}>
              <h2 className="font-semibold leading-snug">{s.name}</h2>
              <p className="text-ink/90">{s.degree}</p>
              {s.detail && <p className="mt-1 text-muted">{s.detail}</p>}
            </Row>
          ))}
        </ul>
      </Section>

      <Section>
        <Dir name="teaching" />
        <p>
          Teaching assistant at UCL for{' '}
          {TEACHING.map((t, i) => (
            <span key={t.code}>
              {i > 0 && (i === TEACHING.length - 1 ? ', and ' : ', ')}
              <span className="font-mono text-[14px]">{t.code}</span> ({t.name})
            </span>
          ))}
          . {TEACHING_NOTE}
        </p>
      </Section>
    </>
  )
}
