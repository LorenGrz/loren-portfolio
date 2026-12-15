"use client"

import { useEffect, type ReactNode } from "react"
import { useAnimate, useInView, useReducedMotion } from "motion/react"

const EASE_ENTER = [0.22, 1, 0.36, 1] as const

/**
 * Section-level reveal: the block rises 16px and fades in once, the first time
 * it scrolls into view. The server HTML is always visible (no inline
 * opacity:0), so without JS nothing stays hidden; the block is only hidden
 * after hydration, and only when it is still below the fold.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const inView = useInView(scope, { once: true, margin: "0px 0px -12% 0px" })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = scope.current
    if (reduce || !el || el.getBoundingClientRect().top < window.innerHeight) return
    animate(el, { opacity: 0, y: 16 }, { duration: 0 })
  }, [animate, reduce, scope])

  useEffect(() => {
    if (inView && scope.current) {
      animate(scope.current, { opacity: 1, y: 0 }, { duration: 0.7, ease: EASE_ENTER })
    }
  }, [animate, inView, scope])

  return (
    <div className={className} ref={scope}>
      {children}
    </div>
  )
}
