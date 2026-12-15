import type { CSSProperties } from "react"

// Background for the hero: this repo's own branch flow (feat/fix/refactor
// branches merged back into master with --no-ff), drawn as a git graph that
// traces itself once on load (CSS in globals.css, gated on html.js).
const branches = [
  "M300 70 C300 110 370 100 370 140 V250 C370 290 300 280 300 320",
  "M300 360 C300 400 230 390 230 430 V490 C230 530 300 520 300 560",
  "M300 590 C300 630 370 620 370 660 V700 C370 740 300 730 300 760",
  "M300 610 C300 660 440 640 440 690 V800",
]
const commits: [number, number][] = [
  [370, 160], [370, 200], [370, 240], [230, 450], [230, 480], [370, 670], [370, 700], [440, 710], [440, 760],
]
const merges: [number, number][] = [[300, 320], [300, 560], [300, 760]]

const delay = (i: number) => ({ "--i": i }) as CSSProperties

export function HeroGraph() {
  return (
    <svg aria-hidden className="hero-graph" fill="none" preserveAspectRatio="xMaxYMid meet" viewBox="0 0 600 800">
      <path className="hero-graph-trunk" d="M300 0 V800" pathLength={1} />
      {branches.map((d, i) => (
        <path className="hero-graph-branch" d={d} key={d} pathLength={1} style={delay(i)} />
      ))}
      {commits.map(([cx, cy], i) => (
        <circle className="hero-graph-commit" cx={cx} cy={cy} key={`${cx}-${cy}`} r="5" style={delay(i)} />
      ))}
      {merges.map(([cx, cy], i) => (
        <circle
          className={`hero-graph-commit hero-graph-merge${i === merges.length - 1 ? " hero-graph-head" : ""}`}
          cx={cx}
          cy={cy}
          key={`${cx}-${cy}`}
          r="7"
          style={{ ...delay(commits.length + i), "--m": i } as CSSProperties}
        />
      ))}
    </svg>
  )
}
