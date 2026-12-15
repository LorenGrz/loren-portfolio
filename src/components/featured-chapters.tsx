"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import type { Project } from "@/lib/projects/project"
import { placeholderStyle, ProjectLinks, StackChips, StatusPill } from "@/components/project-parts"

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
 * screen with JS and motion allowed, the picture frame stays put (position:
 * sticky) while the chapters scroll past it natively, and the frame swaps to
 * the chapter at the middle of the screen. Phones get the chapters stacked;
 * wide screens without JS or with reduced motion get split cards (globals.css).
 */
export function FeaturedChapters({ projects }: { projects: readonly Project[] }) {
  const stepsRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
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
                  <StatusPill className="px-2.5" status={project.status} />
                </div>
                <h3 className="text-3xl font-semibold tracking-tight lg:text-4xl" style={{ fontVariationSettings: "'wdth' 112" }}>
                  {project.title}
                </h3>
                <p className="text-sm leading-6 text-on-surface-variant lg:text-base lg:leading-7">{project.summary}</p>
                <div className="flex flex-wrap gap-2">
                  <StackChips chipClassName="bg-surface-variant px-2.5" stack={project.stack} />
                </div>
                <div className="flex gap-5 pt-2">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>

      <div aria-hidden className="chapter-frame-wrap">
        <div className="chapter-frame">
          {/* The swap is CSS (data-active), so the static HTML carries no inline opacity. */}
          {projects.map((project, i) => (
            <div className="chapter-frame-item" data-active={active === i} key={project.id}>
              <ProjectVisual project={project} sizes="(min-width: 1024px) 600px, 1px" />
            </div>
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
