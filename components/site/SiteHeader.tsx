'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LineFriend from './LineFriend'

const NAV = [
  { href: '/', label: 'about' },
  { href: '/projects', label: 'projects' },
  { href: '/experience', label: 'experience' },
  { href: '/education', label: 'education' },
  { href: '/reading', label: 'reading' },
  { href: '/cv', label: 'cv' },
  { href: '/ask', label: 'ask' },
]

export default function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="relative flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between pb-9 border-b border-rule">
      <Link href="/" className="text-[1.1rem] font-bold tracking-[-0.02em] text-ink hover:text-link transition-colors">
        Yusuf Afifi
      </Link>
      <nav aria-label="Primary">
        <ul className="grid grid-cols-[repeat(3,auto)] justify-start gap-x-5 gap-y-1.5 sm:flex sm:flex-wrap sm:gap-x-4 sm:gap-y-1 font-mono text-[13px]">
          {NAV.map(item => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'text-ink underline decoration-accent decoration-2 underline-offset-[6px]'
                      : 'text-muted hover:text-ink transition-colors'
                  }
                >
                  /{item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
      <LineFriend />
    </header>
  )
}
