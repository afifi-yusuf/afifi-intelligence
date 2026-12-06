'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

/**
 * A small figure who lives on the header rule and follows you around the site.
 * He sits under the tab you're on and does something that fits the page:
 * fishing on /about, typing on /projects, coffee on /experience, holding his
 * diploma on /education, reading on /reading, holding up his CV on /cv, and
 * thinking on /ask (faster while the AI answers). Change pages and he walks over. Move a mouse over the header
 * and he chases it, then wanders back. Sneak up behind him and he jumps, runs
 * off, and stops to look back. He wears a cap in the site's accent
 * color (a mortarboard on /education) and tips it when you hover over him.
 * Click him and he tosses it up and catches it on his head; he does that on
 * his own now and then too. Click three times quickly for a backflip that
 * sends it flying, and he walks over to pick it up.
 * With reduced motion he just sits in place.
 */

type Activity = 'fish' | 'type' | 'coffee' | 'graduate' | 'read' | 'present' | 'think' | 'lost'
type HatKind = 'cap' | 'board'
/** What's on his head: which hat, and a counter that replays the toss when it changes. */
type HatState = { kind: HatKind; toss: number; tossing: boolean } | null
type Pose = 'sit' | 'stand' | 'walk' | 'run'
type Pt = [number, number]

const ACTIVITY: Record<string, Activity> = {
  '/': 'fish',
  '/projects': 'type',
  '/experience': 'coffee',
  '/education': 'graduate',
  '/reading': 'read',
  '/cv': 'present',
  '/ask': 'think',
}

const VIEW_W = 32
const VIEW_H = 48
const LINE_Y = 34 // where the header rule falls in the drawing
const FIG_W = VIEW_W
const SPEED = 42 // px per second: an amble, not a sprint
const CHASE_MS = 2400 // how long he keeps chasing after the mouse goes still
const RUN_SPEED = 150 // px per second when something sneaks up behind him
const RUN_DIST = 120 // how far he bolts before stopping to look back
const SNEAK = 56 // how close behind him the cursor has to get

// Upright frames: front foot, back foot, front hand, back hand, body bob
type Frame = [Pt, Pt, Pt, Pt, number]
const FOOT = 33.3
const WALK: Frame[] = [
  [[19.4, FOOT], [12.4, FOOT], [12.8, 20.2], [19.4, 20.2], 0],
  [[17.8, 31.6], [14.4, FOOT], [14.2, 21], [17.8, 21], 0.6],
  [[12.6, FOOT], [19.6, FOOT], [19.2, 20.2], [12.8, 20.2], 0],
  [[14.4, FOOT], [17.8, 31.6], [17.8, 21], [14.2, 21], 0.6],
]
const STAND: Frame = [[18.4, FOOT], [13.6, FOOT], [13, 20.8], [19, 20.8], 0]
// Running: longer stride, a foot off the ground, arms pumping; drawn leaning forward.
const RUN: Frame[] = [
  [[22.4, 32.4], [10.2, 31.6], [11.4, 18.2], [21.4, 16.8], -0.6],
  [[17.2, FOOT], [10.8, 27.4], [12.6, 19.6], [20.2, 17.4], 0.4],
  [[10.2, 31.6], [22.4, 32.4], [21.4, 16.8], [11.4, 18.2], -0.6],
  [[10.8, 27.4], [17.2, FOOT], [20.2, 17.4], [12.6, 19.6], 0.4],
]
const RUN_LEAN = 2.2

const seg = (a: Pt, b: Pt) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`

/**
 * His hat, in the accent color: a baseball cap, or a mortarboard on /education.
 * `tilt` dips the brim when he looks down. Each new `toss` value sends it up
 * spinning and back down onto his head.
 */
function Hat({ cx, cy, tilt = 0, hat }: { cx: number; cy: number; tilt?: number; hat: HatState }) {
  if (!hat) return null
  const shape =
    hat.kind === 'board' ? (
      <>
        <path
          className="lf-crown"
          d={`M${cx - 3.3} ${cy - 1}L${cx - 3.1} ${cy - 3.6}L${cx + 3.1} ${cy - 3.6}L${cx + 3.3} ${cy - 1}Z`}
        />
        <path
          className="lf-crown"
          d={`M${cx - 6.2} ${cy - 4.4}L${cx} ${cy - 6.6}L${cx + 6.2} ${cy - 4.4}L${cx} ${cy - 2.4}Z`}
        />
        <path
          className="lf-tassel"
          d={`M${cx} ${cy - 4.5}L${cx + 4.8} ${cy - 3.4}L${cx + 5.2} ${cy + 1}`}
          strokeWidth="0.8"
        />
      </>
    ) : (
      <>
        <path className="lf-crown" d={`M${cx - 3.9} ${cy - 0.5}A3.9 3.9 0 0 1 ${cx + 3.9} ${cy - 0.5}Z`} />
        <path d={`M${cx + 2.6} ${cy - 0.7}L${cx + 7} ${cy - 0.2 + tilt}`} strokeWidth="1.5" />
      </>
    )
  return (
    <g key={hat.toss} className={hat.tossing ? 'lf-toss' : undefined}>
      <g className="lf-cap">{shape}</g>
    </g>
  )
}

function Upright({
  frame,
  lost = false,
  lean = 0,
  hat,
}: {
  frame: Frame
  lost?: boolean
  lean?: number
  hat: HatState
}) {
  const [front, back, handA, handB, bob] = frame
  const hip: Pt = [16, 22.6 + bob]
  const shoulder: Pt = [16 + lean * 0.55, 14 + bob]
  return (
    <>
      <circle cx={16 + lean} cy={6.8 + bob} r="3.6" />
      <Hat cx={16 + lean} cy={6.8 + bob} hat={hat} />
      <path d={seg([16 + lean * 0.8, 10.4 + bob], hip)} />
      <path className="lf-far" d={seg(hip, back)} />
      <path d={seg(hip, front)} />
      <path className="lf-far" d={seg(shoulder, handB)} />
      {lost ? (
        <>
          {/* scratching his head, a little lost */}
          <path d="M16 14L20.2 11.4L19.4 7.6" />
        </>
      ) : (
        <path d={seg(shoulder, handA)} />
      )}
    </>
  )
}

/** Sitting on the rule, legs over the edge, facing right. */
function Seated({ activity, hat }: { activity: Activity; hat: HatState }) {
  const headDown = activity === 'read' || activity === 'type'
  return (
    <>
      <circle cx={headDown ? 13.8 : 13} cy={headDown ? 16.6 : 15.8} r="3.6" />
      <Hat cx={headDown ? 13.8 : 13} cy={headDown ? 16.6 : 15.8} tilt={headDown ? 1.2 : 0} hat={hat} />
      <path d="M12.6 19.6L11.6 32.6" />
      {/* thighs along the line, shins over the edge */}
      <path className="lf-far" d="M11.6 32.8L16 33L15.6 41.4L16.8 41.6" />
      <path d="M11.6 32.8L17.6 33L18.2 42L19.6 42.1" />
      {activity === 'read' && (
        <>
          <path className="lf-far" d="M12.4 22.4L16.4 26.4" />
          <path className="lf-fill" d="M15.2 23.4L19.8 21.4L20.8 25.8L16.2 27.8Z" />
          <path className="lf-page" d="M17.5 22.4L18.5 26.8" strokeWidth="0.8" />
          <path d="M12.4 22L17 25.2" />
        </>
      )}
      {activity === 'fish' && (
        <>
          <path className="lf-far" d="M12.4 22.4L16.4 26" />
          <path d="M15.4 27.4L29 9" />
          <g className="lf-bob">
            <path d="M29 9L29 47" strokeWidth="0.7" />
            <circle className="lf-fill" cx="29" cy="48" r="1.5" strokeWidth="1" />
          </g>
          <path d="M12.4 22L17 24.6" />
        </>
      )}
      {activity === 'type' && (
        <>
          <path className="lf-far lf-key-b" d="M12.4 22.4L19.8 30.6" />
          <path className="lf-fill" d="M21.8 32.2L23.6 24.8L25.4 25.2L23.6 32.2Z" />
          <path d="M14 32.2L23.6 32.2" />
          <path className="lf-key-a" d="M12.4 22L18.4 30.4" />
        </>
      )}
      {activity === 'coffee' && (
        <>
          <path className="lf-far" d="M12.4 22.6L15.8 30.2" />
          <rect className="lf-fill" x="16.4" y="21.6" width="3.6" height="4" rx="0.6" strokeWidth="1.1" />
          <path d="M20 22.6Q21.6 23.6 20 24.8" strokeWidth="1" />
          <path className="lf-steam" d="M17.4 19.6q-1-1.4 0-2.8" strokeWidth="0.8" />
          <path className="lf-steam lf-steam-2" d="M19 19.4q1-1.4 0-2.8" strokeWidth="0.8" />
          <path d="M12.4 22L16.8 24.2" />
        </>
      )}
      {activity === 'present' && (
        <>
          <path className="lf-far" d="M12.4 22.2L17.4 17" />
          <rect className="lf-fill" x="16.6" y="11.6" width="7.4" height="9.6" rx="0.4" strokeWidth="1.1" />
          <path d="M18.2 14.2h4.2M18.2 16.2h4.2M18.2 18.2h2.8" strokeWidth="0.7" />
          <path d="M12.4 22L17.6 21" />
        </>
      )}
      {activity === 'graduate' && (
        <>
          <path className="lf-far" d="M12.4 22.4L16.6 25.2" />
          <rect className="lf-fill" x="15.4" y="22.6" width="8.4" height="2.8" rx="1.4" strokeWidth="1.1" />
          <path className="lf-ribbon" d="M19.6 22.3v3.4" strokeWidth="1.3" />
          <path d="M12.4 22L17.2 23.8" />
        </>
      )}
      {activity === 'think' && (
        <>
          <path className="lf-far" d="M12.4 22.4L15 29.8" />
          <path d="M12.4 22L16.4 21L15.8 19" />
          <circle cx="18.6" cy="11.4" r="0.8" strokeWidth="0.8" />
          <circle cx="20.8" cy="8.6" r="1.2" strokeWidth="0.8" />
          <ellipse className="lf-fill" cx="26" cy="4.4" rx="5" ry="3.5" strokeWidth="0.9" />
          <circle className="lf-dot" cx="24" cy="4.4" r="0.7" />
          <circle className="lf-dot lf-dot-2" cx="26" cy="4.4" r="0.7" />
          <circle className="lf-dot lf-dot-3" cx="28" cy="4.4" r="0.7" />
        </>
      )}
    </>
  )
}

/** His cap after a backflip: flies off along an arc and lands on the line. */
function LooseCap({ x, from, kind }: { x: number; from: number; kind: HatKind }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el?.animate) return
    const frames: Keyframe[] = []
    for (let i = 0; i <= 12; i++) {
      const t = i / 12
      const dx = from * (1 - t)
      const dy = -30 * (1 - t) - 4 * 34 * t * (1 - t)
      frames.push({
        transform: `translate(${dx}px, ${dy}px) rotate(${-720 * t}deg)`,
      })
    }
    el.animate(frames, {
      duration: 950,
      easing: 'cubic-bezier(0.3, 0.1, 0.5, 1)',
    })
  }, [from])
  return (
    <span ref={ref} className="lf-loose" aria-hidden="true" style={{ left: x - 8 }}>
      <svg viewBox="0 0 16 10" width="16" height="10">
        {kind === 'board' ? (
          <>
            <path className="lf-crown" d="M1.4 8.2L8 6.4L14.6 8.2L8 9.8Z" />
            <path className="lf-tassel" d="M8 8.1L12.6 9.6" strokeWidth="0.8" />
          </>
        ) : (
          <>
            <path className="lf-crown" d="M2 9.5A4.4 4.4 0 0 1 10.8 9.5Z" />
            <path d="M10.4 9.3L15 9.5" strokeWidth="1.5" />
          </>
        )}
      </svg>
    </span>
  )
}

export default function LineFriend() {
  const pathname = usePathname()
  const ref = useRef<HTMLButtonElement>(null)
  const spotRef = useRef<number | null>(null)
  const [x, setX] = useState<number | null>(null)
  const [pose, setPose] = useState<Pose>('sit')
  const [frame, setFrame] = useState(0)
  const [facing, setFacing] = useState<1 | -1>(1)
  const [trick, setTrick] = useState<{ n: number; kind: 'hop' | 'flip' }>({
    n: 0,
    kind: 'hop',
  })
  const [busy, setBusy] = useState(false)
  const [alarm, setAlarm] = useState(false)
  const [still, setStill] = useState(false)
  const clicks = useRef<number[]>([])
  const posRef = useRef(0)
  const facingRef = useRef<1 | -1>(1)
  const capRef = useRef({ off: false, x: 0, readyAt: 0, pauseUntil: 0 })
  const [looseCap, setLooseCap] = useState<{ x: number; from: number; kind: HatKind } | null>(null)
  const [toss, setToss] = useState(0)
  const [tossing, setTossing] = useState(false)
  const tossTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const activity: Activity = ACTIVITY[pathname] ?? 'lost'

  // His seat is under the tab for the current page.
  useEffect(() => {
    const header = ref.current?.parentElement
    if (!header) return
    const measure = () => {
      const w = header.clientWidth
      const tab = header.querySelector<HTMLElement>('nav [aria-current="page"]')
      const h = header.getBoundingClientRect()
      const spot = tab
        ? tab.getBoundingClientRect().left - h.left + tab.offsetWidth / 2 - FIG_W / 2
        : w / 2 - FIG_W / 2
      spotRef.current = Math.min(Math.max(spot, 0), w - FIG_W)
    }
    measure()
    document.fonts?.ready.then(measure)
    // First visit: appear in his seat instead of walking in.
    setX(prev => (prev === null ? spotRef.current : prev))
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [pathname])

  useEffect(() => {
    const onBusy = (e: Event) => setBusy(Boolean((e as CustomEvent<boolean>).detail))
    window.addEventListener('ask:busy', onBusy)
    return () => window.removeEventListener('ask:busy', onBusy)
  }, [])

  useEffect(() => {
    const header = ref.current?.parentElement
    if (!header) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setStill(reduce)

    let pos = spotRef.current ?? 0
    let chase: number | null = null
    let cursor: number | null = null // raw cursor x, relative to the header
    let lastSeen = 0
    // Startled: a beat of surprise, a run, then a look back over his shoulder.
    let startleUntil = 0
    let fleeTo: number | null = null
    let lookBackUntil = 0
    let calmAt = 0
    let wasBehind = false
    let raf = 0
    let prev = performance.now()
    let currentPose: Pose = 'sit'

    const setPoseOnce = (p: Pose) => {
      if (p !== currentPose) {
        currentPose = p
        setPose(p)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = header.getBoundingClientRect()
      if (e.clientY < r.top - 16 || e.clientY > r.bottom + 72) return
      cursor = e.clientX - r.left
      chase = Math.min(Math.max(cursor - FIG_W / 2, 0), header.clientWidth - FIG_W)
      lastSeen = performance.now()
    }

    const tick = (now: number) => {
      const dt = Math.min(now - prev, 64) / 1000
      prev = now
      const spot = spotRef.current ?? pos
      posRef.current = pos
      if (reduce) {
        pos = spot
        setX(pos)
        setPoseOnce('sit')
        raf = requestAnimationFrame(tick)
        return
      }
      if (chase !== null && now - lastSeen > CHASE_MS) chase = null
      const cap = capRef.current
      // Watching his cap fly, or putting it back on: stand still for a beat.
      if ((cap.off && now < cap.readyAt) || now < cap.pauseUntil) {
        if (cap.off) {
          const dir = cap.x - (pos + FIG_W / 2) >= 0 ? 1 : -1
          facingRef.current = dir
          setFacing(dir)
        }
        setPoseOnce('stand')
        raf = requestAnimationFrame(tick)
        return
      }
      const face = (d: 1 | -1) => {
        facingRef.current = d
        setFacing(d)
      }

      // Sneak up behind him and he jumps, then runs for it.
      if (!cap.off && fleeTo === null && now >= startleUntil && now >= lookBackUntil) {
        const dx = cursor === null ? 0 : cursor - (pos + FIG_W / 2)
        const facingDir = currentPose === 'sit' ? 1 : facingRef.current
        const behind =
          cursor !== null &&
          now - lastSeen < 300 &&
          Math.abs(dx) >= 12 &&
          Math.abs(dx) <= SNEAK &&
          Math.sign(dx) === -facingDir
        if (behind && !wasBehind && now >= calmAt) {
          const to = Math.min(Math.max(pos + facingDir * RUN_DIST, 0), header.clientWidth - FIG_W)
          startleUntil = now + 320
          // Backed into a corner, he just jumps and spins round to face it.
          fleeTo = Math.abs(to - pos) >= 40 ? to : null
          if (fleeTo === null) {
            face(facingDir === 1 ? -1 : 1)
            lookBackUntil = startleUntil + 900
            calmAt = lookBackUntil + 1800
          }
          setAlarm(true)
          setTrick(t => ({ n: t.n + 1, kind: 'hop' }))
        }
        wasBehind = behind
      }
      if (now < startleUntil) {
        setPoseOnce('stand')
        raf = requestAnimationFrame(tick)
        return
      }
      if (fleeTo !== null) {
        const gap = fleeTo - pos
        if (Math.abs(gap) > 1) {
          const dir = gap > 0 ? 1 : -1
          pos += dir * Math.min(Math.abs(gap), RUN_SPEED * dt)
          posRef.current = pos
          face(dir)
          setX(pos)
          setPoseOnce('run')
          setFrame(Math.floor(now / 85) % RUN.length)
        } else {
          // Safe. Turn round and see what that was.
          fleeTo = null
          lookBackUntil = now + 1100
          calmAt = lookBackUntil + 1800
          face(facingRef.current === 1 ? -1 : 1)
          setAlarm(false)
        }
        raf = requestAnimationFrame(tick)
        return
      }
      if (now < lookBackUntil) {
        setPoseOnce('stand')
        raf = requestAnimationFrame(tick)
        return
      }
      setAlarm(false)

      // Cap on the ground beats everything: he goes and gets it.
      const target = cap.off ? cap.x - FIG_W / 2 : (chase ?? spot)
      const gap = target - pos
      if (cap.off && Math.abs(gap) <= 2) {
        cap.off = false
        cap.pauseUntil = now + 450
        setLooseCap(null)
      }
      if (Math.abs(gap) > 2) {
        const dir = gap > 0 ? 1 : -1
        pos += dir * Math.min(Math.abs(gap), SPEED * dt)
        posRef.current = pos
        facingRef.current = dir
        setFacing(dir)
        setX(pos)
        setPoseOnce('walk')
        setFrame(Math.floor(now / 190) % WALK.length)
      } else if (chase !== null) {
        setPoseOnce('stand')
      } else {
        setPoseOnce('sit')
        facingRef.current = 1
        setFacing(1)
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Off the map (404): he stands and looks one way, then the other.
  const [lookLeft, setLookLeft] = useState(false)
  useEffect(() => {
    if (activity !== 'lost' || still) return
    const id = setInterval(() => setLookLeft(l => !l), 1600)
    return () => clearInterval(id)
  }, [activity, still])

  const hatKind: HatKind = activity === 'graduate' ? 'board' : 'cap'

  // Up it goes, spinning, and back down onto his head.
  const tossHat = () => {
    setToss(n => n + 1)
    setTossing(true)
    if (tossTimer.current) clearTimeout(tossTimer.current)
    tossTimer.current = setTimeout(() => setTossing(false), 1050)
  }

  // Now and then, sitting quietly, he does it on his own.
  useEffect(() => {
    if (still || pose !== 'sit' || looseCap) return
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') tossHat()
    }, 19000)
    return () => clearInterval(id)
  }, [still, pose, looseCap])

  const poke = () => {
    if (still) return
    const now = performance.now()
    clicks.current = [...clicks.current.filter(t => now - t < 900), now]
    const flip = clicks.current.length >= 3
    if (flip) clicks.current = []
    if (!flip && !capRef.current.off) {
      // A single click: toss the hat up and catch it on his head.
      tossHat()
      return
    }
    setTrick(t => ({ n: t.n + 1, kind: flip ? 'flip' : 'hop' }))
    const header = ref.current?.parentElement
    if (flip && header && !capRef.current.off) {
      // The backflip sends his cap flying; it lands a little way down the line.
      const w = header.clientWidth
      const head = posRef.current + FIG_W / 2
      let dir = facingRef.current
      if (head + dir * 96 < 12 || head + dir * 96 > w - 12) dir = dir === 1 ? -1 : 1
      const land = Math.min(Math.max(head + dir * 96, 12), w - 12)
      capRef.current = {
        off: true,
        x: land,
        readyAt: performance.now() + 1000,
        pauseUntil: 0,
      }
      setLooseCap({ x: land, from: head - land, kind: hatKind })
    }
  }

  const seated = pose === 'sit' && activity !== 'lost'
  const hat: HatState = looseCap ? null : { kind: hatKind, toss, tossing }
  const face = pose === 'sit' && activity === 'lost' ? (lookLeft ? -1 : 1) : facing

  return (
    <>
      <button
        ref={ref}
        type="button"
        onClick={poke}
        aria-label="A small figure in a cap, sitting on the line. Press to make him toss his cap; press three times quickly for a backflip."
        className="line-friend"
        style={{
          visibility: x === null ? 'hidden' : 'visible',
          transform: `translateX(${x ?? 0}px)`,
          width: FIG_W,
          height: VIEW_H,
          bottom: -(VIEW_H - LINE_Y) - 0.5,
        }}
      >
        <svg
          key={trick.n}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          width={FIG_W}
          height={VIEW_H}
          className={[trick.n > 0 ? `lf-${trick.kind}` : '', busy ? 'is-busy' : ''].join(' ')}
          aria-hidden="true"
        >
          <g style={{ transform: `scaleX(${face})`, transformOrigin: '16px 0' }}>
            {seated ? (
              <g className="lf-seated">
                <Seated activity={activity} hat={hat} />
              </g>
            ) : (
              <Upright
                frame={pose === 'walk' ? WALK[frame] : pose === 'run' ? RUN[frame] : STAND}
                lean={pose === 'run' ? RUN_LEAN : 0}
                lost={pose === 'sit' && activity === 'lost'}
                hat={hat}
              />
            )}
          </g>
          {alarm && (
            // Startled: a "!" on the side the cursor came from.
            <g transform={`translate(${face === 1 ? 0 : 18} 0)`}>
              <path d="M6.4 0.8v4.6" strokeWidth="1.4" />
              <circle className="lf-bang" cx="6.4" cy="7.4" r="0.7" />
            </g>
          )}
          {pose === 'sit' && activity === 'lost' && (
            // Outside the flipped group so the question mark always reads the right way round.
            <g transform={`translate(${face === 1 ? 0 : -14.8} 0)`}>
              <path d="M21.6 1.8q1.6-1.6 3.2-0.2q0.8 1.6-1.4 2.6v1.2" strokeWidth="1.1" />
              <circle className="lf-dot" cx="23.4" cy="7.4" r="0.6" />
            </g>
          )}
        </svg>
      </button>
      {looseCap && <LooseCap x={looseCap.x} from={looseCap.from} kind={looseCap.kind} />}
    </>
  )
}
