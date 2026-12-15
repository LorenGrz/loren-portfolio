"use client"

import { useRef, useState } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react"

export type ExperienceItem = {
  readonly role: string
  readonly company: string
  readonly period: string
  readonly current: boolean
  readonly description: string
}

/**
 * Experience as a timeline that draws itself: an orange line grows down the
 * list with the scroll, and each entry lights up once the line reaches it.
 * The server renders every entry lit (no JS: nothing dims); reduced motion
 * shows the line drawn and every entry lit.
 */
export function ExperienceTimeline({ items }: { items: readonly ExperienceItem[] }) {
  const listRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 55%"] })
  const line = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  // -1 on the server and before the first scroll event: every entry stays lit.
  const [reached, setReached] = useState(-1)

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setReached(Math.floor(p * items.length + 0.35))
  })

  return (
    <ol className="timeline mt-12 flex max-w-2xl flex-col gap-10" ref={listRef}>
      <motion.span aria-hidden className="timeline-line" style={{ scaleY: reduce ? 1 : line }} />
      {items.map((item, i) => (
        <li
          className="timeline-item relative pl-8"
          data-lit={reduce || reached < 0 || i < reached}
          key={`${item.company}-${item.role}`}
        >
          <span aria-hidden className="timeline-dot" data-current={item.current} />
          <p className="font-mono text-sm text-primary">{item.period}</p>
          <h3 className="mt-2 text-xl font-semibold">{item.company}</h3>
          <p className="mt-1 font-medium text-on-surface-variant">{item.role}</p>
          <p className="mt-3 max-w-lg text-sm leading-6 text-on-surface-variant">{item.description}</p>
        </li>
      ))}
    </ol>
  )
}
