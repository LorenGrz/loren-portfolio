"use client"

import { useState } from "react"
import Image from "next/image"
import { seedProjects } from "@/lib/projects/seed-projects"
import { FeaturedChapters, placeholderStyle, statusLabel } from "@/components/featured-chapters"
import { Reveal } from "@/components/motion/reveal"

const PAGE_SIZE = 3

// Featured = the projects that also appear in the CV, kept in the CV's own
// order (public/resume.json) so both documents tell the same story about
// what to look at first.
const CV_PROJECT_ORDER = ["prioria", "studyquest", "openruleta", "frauddetector", "booklibre"]
const featuredProjects = CV_PROJECT_ORDER.map((id) => seedProjects.find((p) => p.id === id)).filter(
  (p): p is (typeof seedProjects)[number] => p !== undefined
)
const otherProjects = [...seedProjects.filter((p) => !p.featured)].sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
)

export function ProjectsSection() {
  const [page, setPage] = useState(1)

  const visible = otherProjects.slice(0, page * PAGE_SIZE)
  const hasMore = visible.length < otherProjects.length

  const showMore = () => setPage((p) => p + 1)

  return (
    <section className="bg-surface-container-low py-section" id="projects">
      <div className="mx-auto max-w-container px-page">
        <Reveal>
          <h2 className="section-title">Proyectos destacados</h2>
        </Reveal>
        <div className="mt-10 lg:mt-4">
          <FeaturedChapters projects={featuredProjects} />
        </div>
      </div>

      {otherProjects.length > 0 && (
        <Reveal className="mx-auto mt-16 max-w-container px-page">
          <h3 className="mb-6 text-xl font-semibold">Otros proyectos</h3>
          <div className="grid gap-6 lg:grid-cols-3">
            {visible.map((project, i) => (
                <article
                  className={`card-outline card-lift flex flex-col overflow-hidden rounded-xl ${i >= PAGE_SIZE ? "card-enter" : ""}`}
                  key={project.id}
                >
                  {project.primaryImage ? (
                    <div className="relative h-48 overflow-hidden border-b border-outline-variant bg-surface-variant">
                      <Image
                        alt={project.primaryImage.alt}
                        className="zoom-img object-cover"
                        fill
                        sizes="(min-width: 1024px) 360px, 100vw"
                        src={project.primaryImage.url}
                      />
                    </div>
                  ) : (
                    <div
                      className="flex h-48 items-center justify-center border-b border-outline-variant"
                      style={placeholderStyle}
                    >
                      <span className="font-mono text-lg font-semibold text-on-surface">{project.title}</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="min-w-0 text-xl font-semibold">{project.title}</h4>
                      <span className="shrink-0 rounded-full bg-primary-soft px-2 py-1 text-xs font-medium text-primary">
                        {statusLabel[project.status] ?? project.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="mt-3 min-h-20 text-sm leading-6 text-on-surface-variant">{project.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, 6).map((item) => (
                        <span className="rounded-full bg-background px-2 py-1 font-mono text-xs text-on-surface-variant" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                    {project.repositoryNote ? (
                      <p className="mt-4 text-xs leading-5 text-on-surface-variant">{project.repositoryNote}</p>
                    ) : null}
                    <div className="mt-auto flex gap-4 pt-6">
                      {project.links.length > 0 ? (
                        project.links.map((link) => (
                          <a
                            className="link-arrow"
                            href={link.url}
                            key={link.label}
                            rel="noreferrer"
                            target="_blank"
                          >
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
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 flex justify-center">
              <button className="button-secondary" onClick={showMore}>
                {(() => {
                  const n = Math.min(PAGE_SIZE, otherProjects.length - visible.length)
                  return `Ver ${n} ${n === 1 ? "proyecto" : "proyectos"} más`
                })()}
              </button>
            </div>
          )}
        </Reveal>
      )}
    </section>
  )
}
