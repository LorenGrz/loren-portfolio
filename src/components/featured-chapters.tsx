"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import type { Project } from "@/lib/projects/project"

export const statusLabel: Record<string, string> = {
  in_progress: "en progreso",
  completed: "completado",
  private: "privado",
}

export const placeholderStyle: React.CSSProperties = {
  backgroundColor: "var(--surface-variant)",
  backgroundImage:
    "radial-gradient(70% 70% at 30% 0%, rgba(249, 115, 22, 0.12), transparent 70%), radial-gradient(circle, var(--outline-variant) 1px, transparent 1.4px)",
  backgroundSize: "100% 100%, 22px 22px",
}

function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  return project.primaryImage ? (
    <Image alt={project.primaryImage.alt} className="object-cover" fill sizes={sizes} src={project.primaryImage.url} />
  ) : (
    <div className="flex h-full items-center justify-center" style={placeholderStyle}>
      <span className="font-mono text-lg font-semibold text-on-surface">{project.title}</span>
    </div>
  )
}

/**
 * Featured projects (the CV's, in its order) as pinned chapters: on a wide
 * screen with JS the picture frame stays put (position: sticky) while the
 * chapters scroll past it natively, and the frame swaps to the chapter at the
 * middle of the screen. Phones and no-JS get the same chapters stacked, each
 * with its own picture (the `html.js` + `lg:` rules in globals.css).
 */
export function FeaturedChapters({ projects }: { projects: readonly Project[] }) {
  const stepsRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start center", "end center"] })

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(projects.length - 1, Math.max(0, Math.floor(p * projects.length))))
  })

  const total = String(projects.length).padStart(2, "0")

  return (
    <div className="chapters">
      <ol className="chapters-steps" ref={stepsRef}>
        {projects.map((project, i) => (
          <li className="chapter" data-active={active === i} key={project.id}>
            <article className="chapter-card card-outline overflow-hidden rounded-2xl">
              <div className="chapter-inline-visual relative overflow-hidden border-b border-outline-variant bg-surface-variant">
                <ProjectVisual project={project} sizes="(min-width: 1024px) 480px, 92vw" />
              </div>
              <div className="chapter-body">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-on-surface-variant">
                    {String(i + 1).padStart(2, "0")}/{total}
                  </span>
                  <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
                    {statusLabel[project.status] ?? project.status.replace("_", " ")}
                  </span>
                </div>
                <h3 className="text-3xl font-semibold tracking-tight lg:text-4xl" style={{ fontVariationSettings: "'wdth' 112" }}>
                  {project.title}
                </h3>
                <p className="text-sm leading-6 text-on-surface-variant lg:text-base lg:leading-7">{project.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 6).map((item) => (
                    <span className="rounded-full bg-surface-variant px-2.5 py-1 font-mono text-xs text-on-surface-variant" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex gap-5 pt-2">
                  {project.links.length > 0 ? (
                    project.links.map((link) => (
                      <a className="link-arrow" href={link.url} key={link.label} rel="noreferrer" target="_blank">
                        <span className="material-symbols-outlined text-base leading-none">
                          {link.label === "GitHub" ? "code" : "open_in_new"}
                        </span>
                        <span className="link-draw">{link.label}</span>
                      </a>
                    ))
                  ) : (
                    <span className="text-sm text-on-surface-variant">Repositorio privado</span>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>

      <div aria-hidden className="chapter-frame-wrap">
        <div className="chapter-frame">
          {projects.map((project, i) => (
            <motion.div
              animate={active === i ? { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" } : { opacity: 0, scale: 1.04, clipPath: "inset(0% 0% 12% 0%)" }}
              className="absolute inset-0"
              initial={false}
              key={project.id}
              transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectVisual project={project} sizes="(min-width: 1024px) 600px, 1px" />
            </motion.div>
          ))}
          <div className="chapter-frame-meta">
            <span className="font-mono text-xs text-on-surface">
              {String(active + 1).padStart(2, "0")}/{total}
            </span>
            <span className="chapter-progress">
              <motion.span className="chapter-progress-bar" style={{ scaleX: scrollYProgress }} />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
