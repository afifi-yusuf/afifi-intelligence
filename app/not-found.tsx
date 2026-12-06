import Link from 'next/link'
import { Dir, Section } from '@/components/site/primitives'

export const metadata = {
  title: 'Not found',
}

export default function NotFound() {
  return (
    <Section>
      <Dir name="404" as="h1" />
      <p>There&apos;s nothing at this path. It may have moved; these are the pages that exist:</p>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px]">
        {[
          ['/', 'about'],
          ['/projects', 'projects'],
          ['/experience', 'experience'],
          ['/education', 'education'],
          ['/reading', 'reading'],
          ['/cv', 'cv'],
          ['/ask', 'ask'],
        ].map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="prose-link">
              /{label}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
