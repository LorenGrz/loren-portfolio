"use client"

import { seedProjects } from "@/lib/projects/seed-projects"
import { FeaturedChapters } from "@/components/featured-chapters"
import { ProjectIndex } from "@/components/project-index"
import { Reveal } from "@/components/motion/reveal"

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
          <ProjectIndex projects={otherProjects} />
        </Reveal>
      )}
    </section>
  )
}
