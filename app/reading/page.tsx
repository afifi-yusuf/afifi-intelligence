import type { Metadata } from 'next'
import { Dir, Section } from '@/components/site/primitives'
import { READING } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Reading',
  description: 'What Yusuf Afifi is reading.',
  alternates: { canonical: '/reading' },
}

function Books({ books }: { books: { title: string; author: string }[] }) {
  return (
    <ul className="space-y-1.5">
      {books.map(b => (
        <li key={b.title}>
          <span className="italic">{b.title}</span>
          <span className="text-muted"> — {b.author}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ReadingPage() {
  return (
    <>
      <Section>
        <Dir name="reading" as="h1" />
        <h2 className="mb-3 text-muted">Currently reading</h2>
        <Books books={READING.current} />
        <h2 className="mt-10 mb-3 text-muted">Past favorites</h2>
        <Books books={READING.favorites} />
      </Section>
    </>
  )
}
