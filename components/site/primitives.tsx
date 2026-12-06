import { PROFILE } from '@/lib/content'
import ThemeSwitch from './ThemeSwitch'

/** Section heading styled as a directory: "/projects". */
export function Dir({
  name,
  as: Tag = 'h2',
  children,
}: {
  name: string
  as?: 'h1' | 'h2'
  children?: React.ReactNode
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 mb-5">
      <Tag className="font-mono text-[14px] font-medium tracking-tight text-ink">
        <span className="text-accent">/</span>
        {name}
      </Tag>
      {children && <div className="font-mono text-[12px] text-muted">{children}</div>}
    </div>
  )
}

/** A dated row: dates in a narrow mono column, content beside them. */
export function Row({ dates, children }: { dates: string; children: React.ReactNode }) {
  return (
    <li className="grid sm:grid-cols-[9rem_1fr] gap-x-6 gap-y-0.5">
      <span className="font-mono text-[12.5px] text-muted sm:pt-[0.3rem]">{dates}</span>
      <div>{children}</div>
    </li>
  )
}

export function Section({ children }: { children: React.ReactNode }) {
  return <section className="mt-14 first:mt-0">{children}</section>
}

/** Links open in the same tab; visitors who want a new tab can choose one. */
export function A({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`prose-link ${className ?? ''}`}>
      {children}
    </a>
  )
}

/** Renders text with inline [label](href) links. */
export function InlineLinks({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        return m ? (
          <A key={i} href={m[2]}>
            {m[1]}
          </A>
        ) : (
          part
        )
      })}
    </>
  )
}

/** Small monospace bracketed links, publication-list style: [code] [site]. */
export function LinkRow({ links }: { links: { label: string; href: string }[] }) {
  if (links.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12.5px]">
      {links.map(l => (
        <li key={l.href}>
          <span className="text-muted">[</span>
          <A href={l.href}>{l.label}</A>
          <span className="text-muted">]</span>
        </li>
      ))}
    </ul>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-20 pt-5 border-t border-rule font-mono text-[12px] text-muted flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
      <span>{PROFILE.location}</span>
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
        <a href={`mailto:${PROFILE.email}`} className="hover:text-ink transition-colors">
          {PROFILE.email}
        </a>
        <ThemeSwitch />
      </div>
    </footer>
  )
}
