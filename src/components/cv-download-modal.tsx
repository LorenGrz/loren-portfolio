"use client"

import { useId, useRef } from "react"

interface Props {
  variant?: "nav" | "hero"
}

const versions = [
  { code: "ES", label: "Español", file: "/Lorenzo-Graizzaro-CV-ES.pdf" },
  { code: "EN", label: "English", file: "/Lorenzo-Graizzaro-CV-EN.pdf" },
] as const

/**
 * CV picker on a native <dialog>: showModal() gives the top layer, the focus trap,
 * Escape and focus return to the trigger; enter/exit transitions are CSS (.cv-dialog).
 */
export function CVDownloadModal({ variant = "hero" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const close = () => dialog.current?.close()

  return (
    <>
      <button
        aria-haspopup="dialog"
        className={variant === "nav" ? "nav-cv-link cursor-pointer" : "button-secondary cursor-pointer"}
        onClick={() => dialog.current?.showModal()}
        type="button"
      >
        <span className="material-symbols-outlined text-base leading-none">description</span>
        {variant === "nav" ? "CV" : "Ver CV"}
      </button>

      <dialog
        aria-labelledby={titleId}
        className="cv-dialog"
        // A click on the backdrop lands on the <dialog> itself, never on its inner panel.
        onClick={(e) => e.target === e.currentTarget && close()}
        ref={dialog}
      >
        <div className="cv-dialog-panel">
          <div className="flex items-start gap-4">
            <span className="cv-dialog-icon" aria-hidden>
              <span className="material-symbols-outlined">description</span>
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold text-on-surface" id={titleId}>
                Curriculum
              </h2>
              <p className="mt-1 text-sm text-on-surface-variant">Elegí el idioma: lo abrís en una pestaña nueva o lo descargás.</p>
            </div>
            <button aria-label="Cerrar" className="cv-dialog-close" onClick={close} type="button">
              <span className="material-symbols-outlined text-xl leading-none">close</span>
            </button>
          </div>

          <ul className="mt-6 flex flex-col gap-2">
            {versions.map((v) => (
              <li className="cv-option" key={v.code}>
                <span className="cv-option-code">{v.code}</span>
                <span className="flex-1 font-semibold text-on-surface">{v.label}</span>
                <a
                  aria-label={`Abrir CV en ${v.label}`}
                  className="cv-action"
                  href={v.file}
                  onClick={close}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-lg leading-none">open_in_new</span>
                  <span className="hidden sm:inline">Abrir</span>
                </a>
                <a aria-label={`Descargar CV en ${v.label}`} className="cv-action cv-action-primary" download href={v.file} onClick={close}>
                  <span className="material-symbols-outlined text-lg leading-none">download</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  )
}
