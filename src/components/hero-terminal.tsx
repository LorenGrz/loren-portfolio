"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "motion/react"

const prompt = "sumá OpenRuleta a la sección de proyectos"
const agents = [
  { name: "scout", color: "text-agent-scout", task: "lee seed-projects.ts y sus convenciones" },
  { name: "reasoner", color: "text-agent-reasoner", task: "decide orden, imagen y links" },
  { name: "worker", color: "text-agent-worker", task: "implementa la entrada nueva" },
] as const
const checks = ["pnpm lint", "typecheck", "build"] as const

// Beats after the prompt: 3 agents, 3 checks, the deploy line, the idle caret.
const BEATS = agents.length + checks.length + 2
const TYPE_MS = 32
const BEAT_MS = 420
const HOLD_MS = 4500
const START_MS = 900

type Frame = { chars: number; beat: number }
const FULL: Frame = { chars: prompt.length, beat: BEATS }

/**
 * The hero terminal replays an agent run: the prompt types itself, then each
 * agent and check appears, holds, and starts again. The server renders the
 * finished run (no JS: all of it shows); hidden beats keep their space
 * (visibility, not removal), so the box never changes height. Screen readers
 * get the full text once, not the animation. A pause button stops the loop.
 */
export function HeroTerminal() {
  const reduce = useReducedMotion()
  const [frame, setFrame] = useState<Frame>(FULL)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    let timer: ReturnType<typeof setTimeout>
    const step = (f: Frame) => {
      setFrame(f)
      if (f.chars < prompt.length) timer = setTimeout(() => step({ chars: f.chars + 1, beat: 0 }), TYPE_MS)
      else if (f.beat < BEATS) timer = setTimeout(() => step({ ...f, beat: f.beat + 1 }), BEAT_MS)
      else timer = setTimeout(() => step({ chars: 0, beat: 0 }), HOLD_MS)
    }
    timer = setTimeout(() => step({ chars: 0, beat: 0 }), START_MS)
    return () => clearTimeout(timer)
  }, [reduce, paused])

  const { chars, beat } = paused || reduce ? FULL : frame
  const shown = (b: number) => (beat > b ? "" : "invisible")
  const typing = chars < prompt.length

  return (
    <div className="overflow-hidden rounded-2xl border border-outline bg-surface/90 font-mono text-[13px] leading-[1.9] shadow-2xl backdrop-blur-sm">
      <div className="flex items-center gap-2 border-b border-outline-variant px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-outline" />
        <span className="h-2.5 w-2.5 rounded-full bg-outline" />
        <span className="h-2.5 w-2.5 rounded-full bg-outline" />
        <span className="ml-2.5 text-xs text-on-surface-variant">~/projects/portfolio</span>
        {/* Always rendered (server and client agree); CSS hides it without JS or under reduced motion. */}
        <button
          aria-label={paused ? "Reanudar animación de la terminal" : "Pausar animación de la terminal"}
          aria-pressed={paused}
          className="terminal-toggle ml-auto"
          onClick={() => setPaused((p) => !p)}
          type="button"
        >
          <span className="material-symbols-outlined text-base leading-none">{paused ? "play_arrow" : "pause"}</span>
        </button>
      </div>

      <p className="sr-only">
        {`› ${prompt}. ${agents.map((a) => `${a.name}: ${a.task}`).join(". ")}. ${checks.join(", ")} y deploy en GitHub Pages: correctos.`}
      </p>

      <div aria-hidden className="px-5 py-5 text-on-surface-variant">
        <p>
          <span className="text-primary">›</span>{" "}
          <span className="text-on-surface">{prompt.slice(0, chars)}</span>
          {typing && <span className="caret-blink inline-block h-[1.15em] w-[0.6em] translate-y-[0.2em] bg-on-surface" />}
          <span className="invisible">{prompt.slice(chars)}</span>
        </p>
        <div className="mt-2.5 grid grid-cols-[6.5rem_1fr] gap-x-2">
          {agents.map((agent, i) => (
            <div className={`terminal-beat col-span-2 grid grid-cols-subgrid ${shown(i)}`} key={agent.name}>
              <span className={agent.color}>{agent.name}</span>
              <span>{agent.task}</span>
            </div>
          ))}
        </div>
        <p className="mt-2.5 flex gap-x-4">
          {checks.map((check, i) => (
            <span className={`terminal-beat ${shown(agents.length + i)}`} key={check}>
              <span className="text-secondary">✓</span> {check}
            </span>
          ))}
        </p>
        <p className={`terminal-beat ${shown(agents.length + checks.length)}`}>
          <span className="text-secondary">✓</span> deploy en GitHub Pages
        </p>
        <p className={`terminal-beat mt-1.5 flex items-center gap-2 ${shown(BEATS - 1)}`}>
          <span className="text-primary">›</span>
          <span className="caret-blink h-[1.15em] w-[0.6em] bg-on-surface" />
        </p>
      </div>
    </div>
  )
}
