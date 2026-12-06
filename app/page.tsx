import Image from 'next/image'
import Link from 'next/link'
import { A, Dir, InlineLinks, Section } from '@/components/site/primitives'
import Publications from '@/components/site/Publications'
import { INTERESTS, NOW, PROFILE } from '@/lib/content'

export const metadata = {
  alternates: { canonical: '/' },
}

export default function AboutPage() {
  return (
    <>
      <Section>
        {/* Mobile: photo, intro, links, ask. Desktop: intro and ask on the left; photo and links on the right. */}
        <div className="hero">
          <div className="hero-intro min-w-0">
            <h1 className="text-[2.2rem] lg:text-[2.75rem] leading-[1.05] font-bold tracking-[-0.03em]">{PROFILE.name}</h1>
            <p className="mt-1.5 font-mono text-[13px] text-muted">{PROFILE.tagline}</p>

            <div className="mt-6 space-y-4">
              <p>
                I&apos;m an MEng student in EECS at <A href="https://eecs.berkeley.edu">UC Berkeley</A>. I
                do research in the{' '}
                <A href="https://sky.cs.berkeley.edu">Sky Computing Lab</A>{' '}
                on agent efficiency for production workloads, advised by{' '}
                <A href="https://people.eecs.berkeley.edu/~akcheung/">Alvin Cheung</A>. In summer 2026 I was a
                research fellow at <A href="https://futureprinciple.com">Future Principle</A>, working on RL
                post-training for forecasting.
              </p>
              <p>
                I&apos;m interested in agents that discover their own machinery: what to search for,
                what to remember, and eventually how to learn. That takes algorithm–system co-design,
                which makes the system itself learnable, and verifiable proxies, which give agents a
                hill to climb.
              </p>
              <p>
                So far that has meant{' '}
                <A href="https://arxiv.org/abs/2610.01955">teaching models to research before they forecast</A>,
                maximizing intelligence per token with{' '}
                <A href="https://github.com/agency-project/Agency">Agency</A>, measuring how well frontier
                models can hand-write LoRAs with <A href="https://loraspace.org">LoRA-Space</A>, and
                optimizing model serving with <A href="https://warply.ai">Warply</A>.
              </p>
              <p>
                Before Berkeley I studied Computer Science with a minor in Applied Mathematics at{' '}
                <A href="https://www.ucl.ac.uk">UCL</A> (First Class), and worked at Amazon Prime Video
                and Angel Lane Partners.
              </p>
            </div>
          </div>

          <Image
            src="/yusuf.jpg"
            alt="Yusuf Afifi in front of the Golden Gate Bridge"
            width={600}
            height={800}
            priority
            className="hero-photo w-36 sm:w-full h-auto rounded-[3px] border border-rule"
          />

          <ul className="hero-links self-start flex flex-wrap gap-x-4 gap-y-1 sm:flex-col sm:gap-y-1.5 font-mono text-[13px]">
            <li>
              <A href={`mailto:${PROFILE.email}`}>email</A>
            </li>
            {PROFILE.links.map(l => (
              <li key={l.href}>
                <A href={l.href}>{l.label.toLowerCase()}</A>
              </li>
            ))}
            <li>
              <Link href="/cv" className="prose-link">
                cv
              </Link>
            </li>
            <li className="hidden sm:block mt-2 text-muted">{PROFILE.location}</li>
          </ul>

          {/* Plain GET form: works without JS, /ask picks up ?q= and answers it */}
          <form
            action="/ask"
            className="hero-ask flex items-end gap-3 border-b border-rule focus-within:border-muted transition-colors"
          >
            <label htmlFor="home-ask" className="sr-only">
              Ask an AI version of me
            </label>
            <input
              id="home-ask"
              name="q"
              required
              maxLength={2000}
              autoComplete="off"
              placeholder="Ask an AI version of me something…"
              className="flex-1 min-w-0 bg-transparent py-1.5 outline-none placeholder:text-muted"
            />
            <button type="submit" className="shrink-0 pb-2 font-mono text-[13px] text-link cursor-pointer">
              ask ↵
            </button>
          </form>
        </div>
      </Section>

      <Section>
        <Dir name="now">
          <Link href="/projects" className="hover:text-ink transition-colors">
            all projects →
          </Link>
        </Dir>
        <dl className="space-y-3">
          {NOW.map(item => (
            <div key={item.title} className="grid sm:grid-cols-[10.5rem_1fr] gap-x-4">
              <dt className="font-semibold">
                {item.href ? (
                  <A href={item.href} className="!text-ink hover:!text-link">
                    {item.title}
                  </A>
                ) : (
                  item.title
                )}
              </dt>
              <dd className="text-ink/85">
                <InlineLinks text={item.text} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-muted">
          Also thinking about: <span className="text-ink/80">{INTERESTS.join('; ')}</span>.
        </p>
      </Section>

      <Section>
        <Dir name="publications" />
        <Publications />
      </Section>

    </>
  )
}
