import { useEffect, useRef, useState, type ReactNode } from 'react'

type Callout = { x: number; y: number; routeY?: number; marker?: 'dot' | 'ring' | 'none'; title: string; text: ReactNode }

export function AnnotatedScreen({ src, alt, callouts, portrait = false, intro, outro }: { src: string; alt: string; callouts: Callout[]; portrait?: boolean; intro?: ReactNode; outro?: ReactNode }) {
  const figure = useRef<HTMLElement>(null)
  const [lines, setLines] = useState<{ path: string; x: number; y: number; marker: 'dot' | 'ring' | 'none' }[]>([])
  const [canvas, setCanvas] = useState({ width: 1, height: 1 })
  useEffect(() => {
    const root = figure.current
    if (!root) return
    const img = root.querySelector('img')!
    const notes = [...root.querySelectorAll<HTMLElement>('.ae-margin-callout')]
    const update = () => {
      const bounds = root.getBoundingClientRect()
      const screen = img.getBoundingClientRect()
      setCanvas({ width: bounds.width, height: bounds.height })
      setLines(notes.map((note, i) => {
        const box = note.getBoundingClientRect()
        const x = screen.left - bounds.left + screen.width * callouts[i].x / 100
        const y = screen.top - bounds.top + screen.height * callouts[i].y / 100
        const notesLeft = box.right <= screen.left
        const endX = notesLeft ? box.right - bounds.left + 8 : box.left - bounds.left - 8
        const endY = box.top - bounds.top + 12
        const gap = notesLeft ? screen.left - box.right : box.left - screen.right
        const elbow = notesLeft
          ? screen.left - bounds.left - gap * (i === 0 ? .3 : .65)
          : screen.right - bounds.left + gap * (i === 0 ? .3 : .65)
        const routeY = screen.top - bounds.top + screen.height * (callouts[i].routeY ?? callouts[i].y) / 100
        const marker = callouts[i].marker ?? 'dot'
        const startX = marker === 'ring' ? x + (notesLeft ? -11 : 11) : x
        return { x, y, marker, path: `M ${startX} ${y} V ${routeY} H ${elbow} V ${endY} H ${endX}` }
      }))
    }
    const observer = new ResizeObserver(update)
    observer.observe(root)
    observer.observe(img)
    notes.forEach(note => observer.observe(note))
    img.addEventListener('load', update)
    update()
    return () => { observer.disconnect(); img.removeEventListener('load', update) }
  }, [callouts])
  return <figure ref={figure} className={`ae-margin-figure${portrait ? ' ae-margin-portrait' : ''}`}>
    <a className="ae-finding-screen" href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt} — open full image`}><img src={src} alt={alt} loading="lazy" /></a>
    <svg className="ae-leader-lines" viewBox={`0 0 ${canvas.width} ${canvas.height}`} preserveAspectRatio="none" aria-hidden="true">{lines.map((line, i) => <g key={i}><path d={line.path} />{line.marker !== 'none' && <circle className={line.marker === 'ring' ? 'ae-target-ring' : ''} cx={line.x} cy={line.y} r={line.marker === 'ring' ? 10 : 3} />}</g>)}</svg>
    <figcaption>{intro && <div className="ae-margin-intro">{intro}</div>}{callouts.map(callout => <div className="ae-margin-callout" key={callout.title}><strong>{callout.title}</strong><p>{callout.text}</p></div>)}{outro}</figcaption>
  </figure>
}

export default function AltrataQualitativeFindings() {
  return <div className="ae-qualitative-findings">
    <p>The quantitative results did not establish a clear winner. Rather than selecting a concept based on preference, I focused on <strong>the interaction friction that could inform both design direction and subsequent validation.</strong></p>

    <section className="ae-finding-story">
      <span className="ae-label">01 · Query visibility</span>
      <h3>Making complex queries transparent and editable</h3>
      <p>In Concept B, users had to mentally reconstruct Boolean relationships across multiple filters to verify their search.</p>
      <p><strong>Design decision:</strong> Introduce an editable query summary above the results, giving users a single place to understand, verify and refine their search.</p>
      <AnnotatedScreen src="/case-studies/altrata/round-one-summary.png" alt="Concept B with an editable search summary above the results" callouts={[
        { x: 94.5, y: 17, title: 'A visible query summary', text: 'Brings the selected criteria and Boolean relationships together above the results, reducing the need to reconstruct the search from the filter panel.' },
        { x: 35.4, y: 19, routeY: 22.5, marker: 'ring', title: 'An edit entry point', text: 'Lets users review and adjust the query from the summary. This addition was taken forward in Concept B for the next validation round.' },
      ]} />

    </section>

    <section className="ae-finding-story">
      <span className="ae-label">02 · Boolean relationships</span>
      <h3>Reducing ambiguity through contextual controls</h3>
      <p>Participants struggled to understand which criteria module-level Boolean operators affected, introducing uncertainty about the resulting query.</p>
      <p><strong>Design decision:</strong> Reveal Boolean operators only when relevant criteria are active, reducing visual noise and making relationships easier to interpret in Concept B.</p>
      <AnnotatedScreen portrait src="/case-studies/altrata/round-one-connectors.png" alt="Concept B filter panel with active criteria and contextual module connectors" outro={<aside className="ae-context-validation-note"><p>Although internal participants saw limited value in cross-module Boolean logic, the evidence was not sufficient to remove it entirely. I retained it in Concept A to validate its relevance against real client workflows.</p></aside>} callouts={[
        { x: 59, y: 49, title: 'Active criteria give the connector context', text: 'Wealth Tier and Place of residence are selected; the AND / OR control sits between their named modules.' },
        { x: 85, y: 74.5, title: 'Inactive modules stay quieter', text: 'Role and Experience show no connector between them in this view, supporting the decision to reveal operators only when relevant criteria are active.' },
      ]} />
    </section>
  </div>
}
