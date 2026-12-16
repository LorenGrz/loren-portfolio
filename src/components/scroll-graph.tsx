"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"

// The sections the rail follows, each drawn as a feature branch merged back with --no-ff.
// The hero has no name and a second, parallel branch, like the graph it replaces from 1280px.
const SECTIONS = [
  { id: "inicio", branch: "", twin: true },
  { id: "about", branch: "feat/sobre-mi" },
  { id: "skills", branch: "feat/habilidades" },
  { id: "projects", branch: "feat/proyectos" },
  { id: "experience", branch: "feat/experiencia" },
  { id: "contact", branch: "feat/contacto" },
] as const satisfies readonly { id: string; branch: string; twin?: boolean }[]

const WIDTH = 96
const TRUNK = 48
const OFFSET = 28 // how far a branch runs from the trunk
const CURVE = 48 // height of a fork or merge curve
const INSET = 96 // fork below a section's top, merge above its bottom
const COMMITS = 3 // commits drawn on each branch
const END_GAP = 28 // the last merge sits this far above the bottom of the page
const END_RAMP = 0.7 // over the last this-many viewports of scroll, HEAD speeds up to reach the end
// HEAD sits at this fraction of the viewport height; the experience timeline grows to the same line.
export const HEAD_LINE = 0.55

// route: HEAD travels this branch (the twin is drawn beside it, off the route).
type Branch = { fork: number; merge: number; x: number; branch: string; commits: number[]; route: boolean }
type Geometry = { top: number; height: number; branches: Branch[] }
type Sample = { x: number; y: number; l: number }

function measure(rail: HTMLElement): Geometry | null {
  const host = rail.offsetParent
  const first = document.getElementById(SECTIONS[0].id)
  const last = document.getElementById(SECTIONS[SECTIONS.length - 1].id)
  if (!(host instanceof HTMLElement) || !first || !last) return null
  const docTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY
  const top = docTop(first) - docTop(host)
  // The graph runs to the bottom of the page, where the last branch merges.
  const height = document.documentElement.scrollHeight - docTop(first) - END_GAP
  const branches: Branch[] = []
  SECTIONS.forEach((entry, i) => {
    const { id, branch } = entry
    const section = document.getElementById(id)
    if (!section) return
    const start = docTop(section) - docTop(first)
    const inset = Math.min(INSET, section.offsetHeight * 0.15)
    const fork = start + inset
    const merge = i === SECTIONS.length - 1 ? height : start + section.offsetHeight - inset
    if (merge - fork < CURVE * 2 + 24) return
    const x = i % 2 === 0 ? TRUNK - OFFSET : TRUNK + OFFSET
    const span = merge - fork - CURVE * 2
    const commits = Array.from({ length: COMMITS }, (_, c) => fork + CURVE + (span * (c + 1)) / (COMMITS + 1))
    branches.push({ fork, merge, x, branch, commits, route: true })
    if ("twin" in entry && entry.twin) {
      const twinFork = fork + span * 0.3
      const twinMerge = merge - CURVE
      if (twinMerge - twinFork >= CURVE * 2 + 24) {
        const twinSpan = twinMerge - twinFork - CURVE * 2
        const twinCommits = [1, 2].map((c) => twinFork + CURVE + (twinSpan * c) / 3)
        branches.push({ fork: twinFork, merge: twinMerge, x: TRUNK * 2 - x, branch: "", commits: twinCommits, route: false })
      }
    }
  })
  return { top, height, branches }
}

const forkCurve = (b: Branch) => `C${TRUNK} ${b.fork + CURVE * 0.6} ${b.x} ${b.fork + CURVE * 0.4} ${b.x} ${b.fork + CURVE}`
const mergeCurve = (b: Branch) => `C${b.x} ${b.merge - CURVE * 0.4} ${TRUNK} ${b.merge - CURVE * 0.6} ${TRUNK} ${b.merge}`

/** The route HEAD travels: down master, out along each branch, back at its merge. */
function routePath(g: Geometry) {
  let d = `M${TRUNK} 0`
  for (const b of g.branches.filter((b) => b.route)) d += ` V${b.fork} ${forkCurve(b)} V${b.merge - CURVE} ${mergeCurve(b)}`
  return `${d} V${g.height}`
}

/**
 * A git graph down the page's right margin, continuing the hero's: one branch per section,
 * merged back into master. HEAD (the orange dot) follows the scroll along the branch of the
 * section on screen, the route behind it turns orange, and only the active branch shows its
 * name. Decorative (aria-hidden); it needs the page's real section heights, so it renders
 * after mount, and only where the margin has room (globals.css, .scroll-graph).
 */
export function ScrollGraph() {
  const rail = useRef<HTMLDivElement>(null)
  const route = useRef<SVGPathElement>(null)
  const samples = useRef<Sample[]>([])
  // wait: before the page has loaded and scrolled to where the visitor is; glide: HEAD runs
  // there from the top; live: HEAD follows the scroll through the spring.
  const phase = useRef<"wait" | "glide" | "live">("wait")
  const glideTo = useRef(0)
  const glider = useRef<ReturnType<typeof animate> | null>(null)
  const [geometry, setGeometry] = useState<Geometry | null>(null)
  const [active, setActive] = useState(-1)
  const [headY, setHeadY] = useState(0)
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const target = useMotionValue(0)
  const smooth = useSpring(target, { stiffness: 140, damping: 30, restDelta: 0.5 })
  const length = reduce ? target : smooth

  const pointAt = (l: number): Sample => {
    const list = samples.current
    if (list.length === 0) return { x: TRUNK, y: 0, l: 0 }
    let lo = 0
    let hi = list.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (list[mid].l < l) lo = mid + 1
      else hi = mid
    }
    return list[lo]
  }

  const headX = useTransform(length, (l) => pointAt(l).x)
  const headYMotion = useTransform(length, (l) => pointAt(l).y)
  // The route has pathLength=1000, so its dash runs in those units whatever its real length.
  const dashOffset = useTransform(length, (l) => {
    const total = samples.current.at(-1)?.l ?? 0
    return total > 0 ? 1000 * Math.max(0, 1 - l / total) : 1000
  })

  // Scroll position → the route length whose point sits on the HEAD line.
  const place = (): number | null => {
    const el = rail.current
    const list = samples.current
    if (!el || list.length === 0) return null
    const vh = window.innerHeight
    const railTop = el.getBoundingClientRect().top + window.scrollY
    const line = window.scrollY + vh * HEAD_LINE - railTop
    // The bottom of the page never reaches the HEAD line, so over the last stretch of scroll HEAD
    // pulls ahead of it, reaching the last merge exactly when the page can scroll no further.
    const maxScroll = document.documentElement.scrollHeight - vh
    const lineAtMax = maxScroll + vh * HEAD_LINE - railTop
    const ramp = Math.min(1, Math.max(0, 1 - (maxScroll - window.scrollY) / (vh * END_RAMP)))
    const y = line + ramp * Math.max(0, list[list.length - 1].y - lineAtMax)
    let lo = 0
    let hi = list.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (list[mid].y < y) lo = mid + 1
      else hi = mid
    }
    return y <= 0 ? 0 : list[lo].l
  }

  // One tween from where HEAD is to `to`; a scroll mid-glide retargets it with an ease-out,
  // so HEAD keeps moving instead of stopping and starting again.
  const glide = (to: number, first: boolean) => {
    glideTo.current = to
    glider.current?.stop()
    const distance = Math.abs(to - smooth.get())
    const duration = first ? Math.min(2.4, Math.max(1.2, 0.9 + distance / 4000)) : Math.min(1, 0.4 + distance / 6000)
    glider.current = animate(smooth, to, {
      duration,
      ease: first ? [0.45, 0, 0.2, 1] : [0.22, 1, 0.36, 1],
      onComplete: () => {
        phase.current = "live"
        target.jump(to)
      },
    })
  }

  const sync = () => {
    const l = place()
    if (l === null || phase.current === "wait") return
    if (phase.current === "glide") {
      if (Math.abs(l - glideTo.current) > 2) glide(l, false)
      return
    }
    target.set(l)
  }

  useMotionValueEvent(scrollY, "change", sync)

  useMotionValueEvent(length, "change", (l) => {
    const { y } = pointAt(l)
    setHeadY(Math.round(y / 4) * 4)
    setActive(geometry ? geometry.branches.findIndex(
        (b, i, all) => b.route && y >= b.fork && (y <= b.merge || i === all.length - 1),
      ) : -1)
  })

  // Measure the sections now and whenever the page changes height.
  useEffect(() => {
    const el = rail.current
    if (!el) return
    const observer = new ResizeObserver(() => setGeometry(measure(el)))
    observer.observe(document.body)
    return () => observer.disconnect()
  }, [])

  // Sample the route once it is drawn, then place HEAD for the current scroll.
  useEffect(() => {
    const path = route.current
    if (!path || !geometry) return
    const end = path.getTotalLength()
    const list: Sample[] = []
    for (let l = 0; l <= end; l += 3) {
      const p = path.getPointAtLength(l)
      list.push({ x: p.x, y: p.y, l })
    }
    const last = path.getPointAtLength(end)
    list.push({ x: last.x, y: last.y, l: end })
    samples.current = list
    if (phase.current !== "wait" || reduce) {
      // After a resize, or with reduced motion, HEAD just takes its place.
      phase.current = phase.current === "glide" ? "glide" : "live"
      const l = place() ?? 0
      if (phase.current === "glide") glide(l, false)
      else {
        target.jump(l)
        smooth.jump(l)
      }
      return
    }
    // First load: once the page has loaded and the browser has restored the scroll (or followed
    // the link's #section), HEAD runs down from the top of the graph to where the visitor is.
    let cancelled = false
    const start = () =>
      requestAnimationFrame(() => {
        if (cancelled || phase.current !== "wait") return
        phase.current = "glide"
        glide(place() ?? 0, true)
      })
    if (document.readyState === "complete") start()
    else window.addEventListener("load", start, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener("load", start)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync and the motion values are stable for this purpose
  }, [geometry])

  return (
    <div
      aria-hidden
      className="scroll-graph"
      ref={rail}
      style={geometry ? { top: geometry.top, height: geometry.height } : undefined}
    >
      {geometry ? (
        <svg fill="none" height={geometry.height} viewBox={`0 0 ${WIDTH} ${geometry.height}`} width={WIDTH}>
          <path className="scroll-graph-line" d={`M${TRUNK} 0 V${geometry.height}`} pathLength={1} />
          {geometry.branches.map((b, i) => (
            <path
              className="scroll-graph-line"
              d={`M${TRUNK} ${b.fork} ${forkCurve(b)} V${b.merge - CURVE} ${mergeCurve(b)}`}
              key={`${b.fork}-${b.x}`}
              pathLength={1}
              style={{ "--i": i + 1 } as CSSProperties}
            />
          ))}
          <motion.path
            className="scroll-graph-route"
            d={routePath(geometry)}
            pathLength={1000}
            ref={route}
            strokeDasharray={1000}
            style={{ strokeDashoffset: dashOffset }}
          />
          {geometry.branches.map((b, i) => (
            <g data-active={active === i} key={`${b.fork}-${b.x}`}>
              {b.commits.map((y) => (
                <circle className="scroll-graph-commit" cx={b.x} cy={y} data-done={y <= headY} key={y} r="4" />
              ))}
              <circle className="scroll-graph-commit" cx={TRUNK} cy={b.merge} data-done={b.merge <= headY} r="5.5" />
              {b.branch ? (
                <text
                  className="scroll-graph-label"
                  transform={`translate(${(TRUNK + b.x) / 2 + 3.5} ${b.fork + CURVE + 8}) rotate(90)`}
                >
                  {b.branch}
                </text>
              ) : null}
            </g>
          ))}
          <motion.circle className="scroll-graph-head" cx={headX} cy={headYMotion} r="6.5" />
        </svg>
      ) : null}
    </div>
  )
}
