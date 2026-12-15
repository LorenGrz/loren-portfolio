import type { CSSProperties } from "react"
import Image from "next/image"
import type { Project } from "@/lib/projects/project"

// Pieces shared by the featured chapters and the "Otros proyectos" grid.

const statusLabel: Record<string, string> = {
  in_progress: "en progreso",
  completed: "completado",
  private: "privado",
}

const placeholderStyle: CSSProperties = {
  backgroundColor: "var(--surface-variant)",
  backgroundImage:
    "radial-gradient(70% 70% at 30% 0%, rgba(249, 115, 22, 0.12), transparent 70%), radial-gradient(circle, var(--outline-variant) 1px, transparent 1.4px)",
  backgroundSize: "100% 100%, 22px 22px",
}

export function ProjectVisual({ project, sizes, imgClassName = "" }: { project: Project; sizes: string; imgClassName?: string }) {
  return project.primaryImage ? (
    <Image alt={project.primaryImage.alt} className={`object-cover ${imgClassName}`} fill sizes={sizes} src={project.primaryImage.url} />
  ) : (
    <div className="flex h-full items-center justify-center" style={placeholderStyle}>
      <span className="font-mono text-lg font-semibold text-on-surface">{project.title}</span>
    </div>
  )
}

export function StatusPill({ status, className = "" }: { status: Project["status"]; className?: string }) {
  return (
    <span className={`rounded-full bg-primary-soft py-1 text-xs font-medium text-primary ${className}`}>
      {statusLabel[status] ?? status.replace("_", " ")}
    </span>
  )
}

export function StackChips({ stack, chipClassName }: { stack: Project["stack"]; chipClassName: string }) {
  return stack.slice(0, 6).map((item) => (
    <span className={`rounded-full py-1 font-mono text-xs text-on-surface-variant ${chipClassName}`} key={item}>
      {item}
    </span>
  ))
}

export function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return <span className="text-sm text-on-surface-variant">Repositorio privado</span>
  return project.links.map((link) => (
    <a className="link-arrow" href={link.url} key={link.label} rel="noreferrer" target="_blank">
      <span className="material-symbols-outlined text-base leading-none">{link.label === "GitHub" ? "code" : "open_in_new"}</span>
      <span className="link-draw">{link.label}</span>
    </a>
  ))
}
