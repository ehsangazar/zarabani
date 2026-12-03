import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import source from './altrata-content.json'
import AltrataExistingScreen from './AltrataExistingScreen'
import AltrataQualitativeFindings, { AnnotatedScreen } from './AltrataQualitativeFindings'
import { emphasizeAltrata } from './altrataEmphasis'
import './altrata-editorial.css'

function Copy({ from, to = from }: { from: number; to?: number }) {
  return <>{source.slice(from, to + 1).map((text, i) => <p key={from + i}>{emphasizeAltrata(text)}</p>)}</>
}

function Label({ children }: { children: ReactNode }) {
  return <span className="ae-label">{children}</span>
}

function Cards({ items, emphasizeText = true }: { items: [ReactNode, string, string][]; emphasizeText?: boolean }) {
  return <div className="ae-cards">{items.map(([symbol, title, text]) => <section key={title}><span className="ae-symbol" aria-hidden="true">{symbol}</span><h3>{title}</h3><p>{emphasizeText ? emphasizeAltrata(text) : text}</p></section>)}</div>
}

function SegmentIcon({ segment }: { segment: string }) {
  const shapes: Record<string, ReactNode> = {
    'Nonprofit & education': <><path d="m2 9 10-5 10 5-10 5Z" /><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7" /></>,
    'Wealth & financial services': <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18M7 6V4h10v2M16 15h2" /></>,
    'Investment banking': <><path d="m3 8 9-5 9 5ZM5 11v7m7-7v7m7-7v7M3 21h18" /></>,
    'Executive search': <><circle cx="9" cy="7" r="3" /><path d="M3 20v-2a6 6 0 0 1 9-5" /><circle cx="17" cy="16" r="4" /><path d="m20 19 2 3" /></>,
    'Healthcare': <><path d="M12 21S3 15 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 13-9 13Z" /><path d="M9 11h6m-3-3v6" /></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[segment]}</svg>
}

function Table({ headings, rows, segments = false }: { headings: string[]; rows: string[][]; segments?: boolean }) {
  return <div className={`ae-table${segments ? ' ae-segment-table' : ''}`} tabIndex={0} role="region" aria-label={headings.join(', ')}><table><thead><tr>{headings.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{segments ? <span className="ae-segment-label"><SegmentIcon segment={cell} /><span>{cell}</span></span> : cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>
}

function BoundaryTable() {
  const rows = [
    { icon: '✓', status: 'Supported', tone: 'supported', boundary: 'Search engine', finding: 'AND, OR and NOT already supported', implication: 'Represent existing power in an approachable interface' },
    { icon: '↔', status: 'Possible', tone: 'possible', boundary: 'Cross-module logic', finding: 'Not technically limited to Location', implication: 'Keep relationships across Role, Location and Experience open' },
    { icon: '!', status: 'Out of scope', tone: 'limited', boundary: 'Nesting', finding: 'Unlimited nesting required backend changes outside the delivery window', implication: 'Keep the logic shallow and understandable' },
    { icon: '◇', status: 'Protect', tone: 'protect', boundary: 'Everyday searches', finding: 'Existing behaviour had to remain intact', implication: 'Reveal expressive controls when they are needed' },
    { icon: '◷', status: 'Deferred', tone: 'deferred', boundary: 'Saved searches', finding: 'The schema stored a flat set of filters', implication: 'Capture persistence as a later dependency; prioritise creation, editing and execution' },
  ]
  return <div className="ae-table ae-boundary-table" tabIndex={0} role="region" aria-label="Technical boundaries and design implications"><table>
    <thead><tr><th scope="col">Boundary</th><th scope="col">What we established</th><th scope="col">Design implication</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.boundary} className={`ae-boundary-${row.tone}`}>
      <th scope="row"><span className="ae-boundary-title"><span className="ae-boundary-icon" aria-hidden="true">{row.icon}</span><span>{row.boundary}<small>{row.status}</small></span></span></th>
      <td>{row.finding}</td><td>{row.implication}</td>
    </tr>)}</tbody>
  </table></div>
}

function PrototypeVideo({ concept, src, poster, playbackRate = 1 }: { concept: string; src: string; poster: string; playbackRate?: number }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = playbackRate
  }, [playbackRate])
  return <figure className="ae-prototype-video">
    <video ref={videoRef} controls playsInline preload="metadata" poster={poster} aria-label={`${concept} interactive prototype demonstration`}>
      <source src={src} type="video/mp4" />
      Your browser does not support embedded video.
    </video>
    <figcaption>{concept} · Interactive prototype</figcaption>
  </figure>
}

function Takeaway({ children }: { children: ReactNode }) {
  return <aside className="ae-takeaway"><Label>What changed</Label><p>{children}</p></aside>
}

function CustomerSegmentResearch() {
  return <details className="ae-segment-research">
    <summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></svg></span><span>Research across customer segments</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
    <div className="ae-segment-research-content">
      <Table segments headings={['Customer group', 'Search criteria', 'Exceptions to handle']} rows={[
        ['Nonprofit & education', 'Affinity, giving history and wealth', 'Prospects already assigned elsewhere'],
        ['Wealth & financial services', 'Multiple geographies and wealth bands', 'Existing clients'],
        ['Investment banking', 'Equivalent decision-maker titles, sectors and organisations', 'Firms already covered'],
        ['Executive search', 'Titles, industries and experience', 'Adjacent but irrelevant profiles'],
        ['Healthcare', 'Geography, affinity and capacity', 'Restricted or previously contacted people'],
      ]} />
      <p>Despite different search criteria, the underlying requirements were consistent: <strong>combine alternatives, intersect criteria and exclude exceptions.</strong></p>
    </div>
  </details>
}

function FragmentedWorkflow() {
  return <figure className="ae-fragmented-workflow">
    <figcaption>The fragmented prospecting workflow</figcaption>
    <ol>
      <li><span>01</span><h3>Start broad</h3><p>Explore results<br />Refine criteria</p></li>
      <li><span>02</span><h3>Hit the logic limit</h3><p>Cannot express<br />complex logic</p></li>
      <li className="ae-fragmented-workflow-exit"><svg className="ae-workflow-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.3 4.5 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0Z" /><path d="M12 9v5m0 3h.01" /></svg><span>03</span><h3>Leave the product</h3><p>Export, merge<br />and clean data</p></li>
    </ol>
  </figure>
}

function Workarounds() {
  const routes = [
    { title: 59, description: 60 },
    { title: 61, description: 62 },
    { title: 63, description: 64 },
  ]
  return <ol className="ae-workarounds" aria-label="The connected workaround">{routes.map((route, index) => <li key={route.title}>
    <span className="ae-workaround-step" aria-hidden="true">0{index + 1}</span>
    <div><h3>{source[route.title]}</h3><p>{emphasizeAltrata(source[route.description])}</p></div>
  </li>)}</ol>
}

function DecisionCriteria() {
  const criteria = [
    ['01', 'Familiarity', 'Could users build on the search behaviour they already understood?'],
    ['02', 'Logic verification', 'Could they review the query and confirm that it matched their intent?'],
    ['03', 'Complexity at scale', 'Would the interaction remain understandable as criteria and relationships grew?'],
    ['04', 'Confidence in results', 'Could users trust that the resulting list reflected the search they meant to build?'],
  ]
  return <section className="ae-decision-criteria">
    <header><Label>Decision criteria</Label><h3>Four criteria would decide the direction</h3></header>
    <ol>{criteria.map(([number, title, description]) => <li key={number}><span aria-hidden="true">{number}</span><div><h4>{title}</h4><p>{description}</p></div></li>)}</ol>
  </section>
}

function ClaudeIcon() {
  return <span className="ae-claude-icon" aria-hidden="true"><img src="/case-studies/altrata/claude-icon.webp" alt="" /></span>
}

function Method({ people, task, design }: { people: string; task: string; design: string }) {
  return <dl className="ae-method"><div><dt><span className="ae-method-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4.6V20" /></svg></span>Participants</dt><dd>{people}</dd></div><div><dt><span className="ae-method-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 9h8M8 13h5M8 17h3" /></svg></span>Task</dt><dd>{task}</dd></div><div><dt><span className="ae-method-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 7h11M12 4l3 3-3 3M20 17H9M12 14l-3 3 3 3" /></svg></span>Study design</dt><dd>{design}</dd></div></dl>
}

function Measures() {
  return <section className="ae-measures"><Label>Evaluation criteria</Label><p>Ease of task completion (SEQ), confidence that the query represented the intended criteria, and overall preference.</p></section>
}

function RoundOneSnapshot() {
  return <div className="ae-round-disclosures"><details className="ae-segment-research ae-research-design">
    <summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></svg></span><span>How we compared the concepts<small className="ae-disclosure-subtitle">9 participants · Within-subject study · Evaluation criteria</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary><div className="ae-segment-research-content">
    <Method people="9 · Engineering, Data, Product and experienced colleagues" task="Realistic search scenarios supplied to everyone" design="Both concepts per participant; counterbalanced order" /><Measures />
  </div></details><details className="ae-segment-research">
    <summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="12" width="5" height="10" rx="1.5" /><rect x="9.5" y="3" width="5" height="19" rx="1.5" /><rect x="17" y="8" width="5" height="14" rx="1.5" /></svg></span><span>Quantitative findings<small className="ae-disclosure-subtitle">Ease of completion · Concept preference</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary><div className="ae-segment-research-content"><div className="ae-score-grid ae-quantitative-bars">
      <section><h4>Ease of completion (SEQ)</h4>
        <div className="ae-quant-row"><div><span>Concept A</span><strong>5.1/7</strong></div><div className="ae-quant-track" aria-hidden="true"><span style={{ width: `${5.1 / 7 * 100}%` }} /></div></div>
        <div className="ae-quant-row ae-quant-b"><div><span>Concept B</span><strong>5.2/7</strong></div><div className="ae-quant-track" aria-hidden="true"><span style={{ width: `${5.2 / 7 * 100}%` }} /></div></div>
      </section>
      <section><h4>Overall preference</h4>
        <div className="ae-quant-row"><div><span>Concept A</span><strong>4 votes</strong></div><div className="ae-quant-track" aria-hidden="true"><span style={{ width: `${4 / 9 * 100}%` }} /></div></div>
        <div className="ae-quant-row ae-quant-b"><div><span>Concept B</span><strong>5 votes</strong></div><div className="ae-quant-track" aria-hidden="true"><span style={{ width: `${5 / 9 * 100}%` }} /></div></div>
      </section>
      <aside><p>The results were directional, with no clear preference for either concept. Observed interaction difficulties provided more actionable evidence than preference scores.</p></aside>
    </div></div></details></div>
}

function CollaborationOpportunity() {
  return <section className="ae-collaboration-opportunity">
    <header><Label>04 — Wider product opportunities</Label><h3>Looking beyond the search experience</h3><p>The sessions also revealed opportunities beyond the immediate Boolean search requirement, connecting search improvements to collaboration, commercial value and future platform capabilities.</p></header>
    <div className="ae-collaboration-card">
      <div className="ae-collaboration-intro">
        <span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></svg></span>
        <h4>Extending search into collaborative workflows</h4>
        <p>Search results were often shared with colleagues and decision-makers who needed to understand the criteria behind them.</p>
        <p>I explored ways to make <strong>the query itself a shareable artefact</strong>, rather than sharing results without context.</p>
      </div>
      <details className="ae-segment-research ae-collaboration-disclosure">
        <summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.2m-6.6 9 6.6 4.2"/></svg></span><span>Explore the collaboration concepts</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
        <div className="ae-segment-research-content ae-collaboration-content">
          <AnnotatedScreen src="/case-studies/altrata/round-two-export-summary.png" alt="Export menu offering results with the search summary or data only" callouts={[
            { x: 97, y: 42, title: 'For non-platform users', text: <>Include search criteria in exported results for gift officers, CEOs and other decision-makers.</> },
          ]} />
          <AnnotatedScreen src="/case-studies/altrata/round-two-share-query.png" alt="Share query dialog for sending an editable query to Altrata colleagues" callouts={[
            { x: 65, y: 29, title: 'For platform users', text: <>Share the query state so colleagues can inspect, modify and continue the same search.</> },
          ]} />
        </div>
      </details>
    </div>
  </section>
}

function BooleanScopeFinding() {
  return <section className="ae-boolean-scope-finding">
    <p>Although cross-module Boolean logic was technically feasible, participants struggled to identify convincing client scenarios that justified its complexity.</p>
    <p className="ae-boolean-intro">The research revealed an important distinction between combining alternatives within a criterion and connecting entirely different search modules.</p>
    <div className="ae-boolean-overview">
      <section className="ae-boolean-value-card ae-boolean-value-card--positive">
        <Label>Demonstrated value</Label>
        <h4>Boolean logic within a criterion</h4>
        <ul><li>CEO <strong>OR</strong> CTO</li><li>New York <strong>OR</strong> Washington</li></ul>
        <p>Clear intent, familiar mental model and identifiable client use cases.</p>
      </section>
      <section className="ae-boolean-value-card ae-boolean-value-card--limited">
        <Label>Limited demonstrated value</Label>
        <h4>Boolean logic across modules</h4>
        <ul><li>Location <strong>OR</strong> Role</li><li>Wealth <strong>OR</strong> Experience</li></ul>
        <p>Unclear operator scope and limited evidence of meaningful client scenarios.</p>
      </section>
      <p className="ae-boolean-conclusion">Rather than exposing capability simply because the platform supported it, I reduced interaction complexity while retaining the opportunity for further validation.</p>
      <section className="ae-boolean-decisions"><div><article><span>Concept B</span><h4>Simplify the filter panel</h4><p>Removed module-level AND/OR controls from the panel, moving the relationships into the search summary where they could be interpreted in context.</p></article><article><span>Concept A</span><h4>Retain for client validation</h4><p>Kept cross-module logic in the dedicated builder, where relationships were more explicit, to validate its relevance directly with clients.</p></article></div></section>
    </div>
    <ValueConnectorComparison />
  </section>
}

function ValueConnectorComparison() {
  const figure = useRef<HTMLElement>(null)
  const [line, setLine] = useState({ width: 1, height: 1, path: '', startX: 0, startY: 0, endX: 0, endY: 0 })

  useEffect(() => {
    const root = figure.current
    if (!root) return
    const imagePair = root.querySelector<HTMLElement>('.ae-value-connector-images')
    if (!imagePair) return
    const images = [...imagePair.querySelectorAll('img')]
    const update = () => {
      const bounds = imagePair.getBoundingClientRect()
      const before = images[0].getBoundingClientRect()
      const after = images[1].getBoundingClientRect()
      const startX = before.left - bounds.left + before.width * .60
      const startY = before.top - bounds.top + before.height * .405
      const endX = after.left - bounds.left + after.width * .09
      const endY = after.top - bounds.top + after.height * .61
      const elbow = (before.right + after.left) / 2 - bounds.left
      setLine({ width: bounds.width, height: bounds.height, startX, startY, endX, endY, path: `M ${startX} ${startY} H ${elbow} V ${endY} H ${endX}` })
    }
    const observer = new ResizeObserver(update)
    observer.observe(root)
    observer.observe(imagePair)
    images.forEach(image => { observer.observe(image); image.addEventListener('load', update) })
    update()
    return () => { observer.disconnect(); images.forEach(image => image.removeEventListener('load', update)) }
  }, [])

  return <figure ref={figure} className="ae-value-connector-comparison">
    <header className="ae-finding-story ae-finding-story--section"><Label>03 — Discoverability &amp; cognitive load</Label><h3>Reducing the effort required to express search intent</h3><p>Beyond the structural decisions, research revealed several interaction issues affecting how users discovered, combined and excluded criteria.</p><p>I refined both concepts around three principles: <strong>make capabilities discoverable, clarify the scope of controls and reduce reliance on recall.</strong></p></header>
    <details className="ae-segment-research ae-value-connector-disclosure">
      <summary><span className="ae-disclosure-icon" aria-hidden="true">01</span><span>Clarifying Boolean relationships<small className="ae-disclosure-subtitle">Value-level connector placement</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
      <div className="ae-value-connector-content">
        <figcaption><p><strong>Research insight</strong><br />Participants were uncertain which values the AND/OR operator controlled.</p><p><strong>Design decision</strong><br />I moved the operator directly above the selected values, making its scope explicit through proximity.</p></figcaption>
        <div className="ae-value-connector-images">
          <div><span>Before · detached from the values</span><img src="/case-studies/altrata/round-two-value-connector-before.png" alt="Before refinement: the AND OR control sits above the role-category input" /></div>
          <div><span>After · placed with the values</span><img src="/case-studies/altrata/round-two-value-connector-after.png" alt="After refinement: the AND OR control sits directly above the selected role values" /></div>
          <svg className="ae-value-move-line" viewBox={`0 0 ${line.width} ${line.height}`} preserveAspectRatio="none" aria-hidden="true">
            <defs><marker id="ae-value-arrow" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L12,6 L0,12 Z" /></marker></defs>
            <path d={line.path} markerEnd="url(#ae-value-arrow)" />
          </svg>
        </div>
      </div>
    </details>
    <details className="ae-segment-research ae-value-connector-disclosure">
      <summary><span className="ae-disclosure-icon" aria-hidden="true">02</span><span>Supporting search through familiar language<small className="ae-disclosure-subtitle">Search by filter name or value</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
      <div className="ae-value-connector-content"><figcaption><p><strong>Research insight</strong><br />Participants instinctively searched for familiar terms such as CEO or United States rather than navigating the filter taxonomy.</p><p><strong>Design decision</strong><br />With full natural-language search outside scope, I extended filter discovery to support both filter names and values, reducing reliance on knowledge of the information architecture. This reduced the amount of <strong>recall</strong> required in both concepts.</p></figcaption><figure className="ae-filter-discovery-figure"><a href="/case-studies/altrata/round-two-filter-value-search.png" target="_blank" rel="noopener noreferrer" aria-label="Open the full Advanced Search filter picker screenshot"><img src="/case-studies/altrata/round-two-filter-value-search-crop.png" alt="Top portion of the Advanced Search filter picker showing search and filter results" loading="lazy" /></a><figcaption><strong>Search by filter or value</strong><p>Users can begin with familiar language such as “CEO” or “United States,” then discover the relevant filter without first knowing the information architecture.</p></figcaption></figure></div>
    </details>
    <ExclusionFinding />
    <ValueSpecificExclusion />
  </figure>
}

function ExclusionFinding() {
  return <section className="ae-exclusion-finding">
    <details className="ae-segment-research ae-value-connector-disclosure ae-exclusion-disclosure">
      <summary><span className="ae-disclosure-icon" aria-hidden="true">03</span><span>Making exclusion discoverable<small className="ae-disclosure-subtitle">Concept B · Before and after selection</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
      <div className="ae-value-connector-content">
        <figcaption><p><strong>Research insight</strong><br />Users understood the is/not control after selecting a value but could not discover the exclusion capability beforehand.</p><p><strong>Design decision</strong><br />I introduced Include/Exclude within the dropdown while retaining the compact is/not treatment on selected values.</p></figcaption>
        <div className="ae-exclusion-annotations">
          <AnnotatedScreen portrait src="/case-studies/altrata/round-two-exclusion-before-selection.png" alt="Organization type dropdown with Include and Exclude controls visible before selecting a value" callouts={[{ x: 62, y: 54.5, marker: 'none', title: 'Before selection', text: <>Include / Exclude makes the choice visible <strong>before</strong> a value is selected.</> }]} />
          <AnnotatedScreen portrait src="/case-studies/altrata/round-two-exclusion-after-selection.png" alt="Selected organization types with individual is and not controls" callouts={[{ x: 59, y: 74, marker: 'none', title: 'After selection', text: <>The compact is / not treatment remains attached to each selected value.</> }]} />
        </div>
      </div>
    </details>
  </section>
}

function ValueSpecificExclusion() {
  return <section className="ae-value-specific-exclusion">
    <details className="ae-segment-research ae-value-connector-disclosure">
      <summary><span className="ae-disclosure-icon" aria-hidden="true">04</span><span>Making exclusion value-specific<small className="ae-disclosure-subtitle">Concept A · Precision of search criteria</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
      <div className="ae-value-connector-content"><figcaption><p><strong>Research insight</strong><br />The builder's initial exclusion model could negate an entire condition rather than an individual value.</p><p><strong>Design decision</strong><br />I introduced value-specific exclusion, allowing users to include and exclude individual values within the same condition.</p></figcaption><ValueSpecificExclusionAnnotation /></div>
    </details>
  </section>
}

function ValueSpecificExclusionAnnotation() {
  const figure = useRef<HTMLElement>(null)
  const [line, setLine] = useState({ width: 1, height: 1, path: '' })

  useEffect(() => {
    const root = figure.current
    if (!root) return
    const images = [...root.querySelectorAll('img')]
    const note = root.querySelector<HTMLElement>('.ae-value-specific-note')!
    const update = () => {
      const bounds = root.getBoundingClientRect()
      const first = images[0].getBoundingClientRect()
      const second = images[1].getBoundingClientRect()
      const noteBox = note.getBoundingClientRect()
      const firstX = first.left - bounds.left + first.width * .385
      const firstY = first.top - bounds.top + first.height * .72
      const secondX = second.left - bounds.left + second.width * .305
      const secondY = second.top - bounds.top + second.height * .79
      const noteX = noteBox.right - bounds.left + 8
      const noteY = noteBox.top - bounds.top + 14
      const trunkX = (noteBox.right + first.left) / 2 - bounds.left
      setLine({ width: bounds.width, height: bounds.height, path: `M ${firstX} ${firstY} H ${trunkX} M ${secondX} ${secondY} H ${trunkX} M ${trunkX} ${noteY} V ${secondY} M ${trunkX} ${noteY} H ${noteX}` })
    }
    const observer = new ResizeObserver(update)
    observer.observe(root)
    observer.observe(note)
    images.forEach(image => { observer.observe(image); image.addEventListener('load', update) })
    update()
    return () => { observer.disconnect(); images.forEach(image => image.removeEventListener('load', update)) }
  }, [])

  return <figure ref={figure} className="ae-value-specific-exclusion-annotations">
    <figcaption className="ae-value-specific-note"><strong>Value-specific exclusion</strong><p>Use <strong>not</strong> on a selected value—or <strong>+ exclude</strong> to add one—without negating the entire condition.</p></figcaption>
    <div className="ae-value-specific-images">
      <a href="/case-studies/altrata/round-two-concept-a-value-exclusion.png" target="_blank" rel="noopener noreferrer"><img src="/case-studies/altrata/round-two-concept-a-value-exclusion.png" alt="Concept A organization-type condition with Public included and Charity excluded independently" /></a>
      <a href="/case-studies/altrata/round-two-concept-a-add-exclusion.png" target="_blank" rel="noopener noreferrer"><img src="/case-studies/altrata/round-two-concept-a-add-exclusion.png" alt="Concept A Wealth Tier condition with an option to add an excluded value" /></a>
    </div>
    <svg className="ae-value-specific-lines" viewBox={`0 0 ${line.width} ${line.height}`} preserveAspectRatio="none" aria-hidden="true"><path d={line.path} /></svg>
  </figure>
}

function RoundTwoPrototypes() {
  return <section className="ae-round-two-prototypes">
    <details open className="ae-segment-research ae-round-two-prototype-disclosure">
      <summary><span className="ae-prototype-play-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5a1 1 0 0 1 1.5-.86l10 6a1 1 0 0 1 0 1.72l-10 6A1 1 0 0 1 8 17.5z"/></svg></span><span>View both concepts after Round 2<small className="ae-disclosure-subtitle">Revised interactive prototypes prepared for client validation</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
      <div className="ae-segment-research-content">
        <div className="ae-round-two-prototype-grid">
          <PrototypeVideo concept="Concept A · Revised builder" src="/case-studies/altrata/round-two-concept-a-final.mp4" poster="/case-studies/altrata/round-two-concept-a-final-poster.jpg" />
          <PrototypeVideo concept="Concept B · Revised inline model" src="/case-studies/altrata/round-two-concept-b-final.mp4" poster="/case-studies/altrata/round-two-concept-b-final-poster.jpg" />
        </div>
      </div>
    </details>
  </section>
}

function WorkflowImpactComparison() {
  const searches = ['CEO', 'CTO', 'CDO']
  return <section className="ae-workflow-comparison" aria-label="Workflow before and after Boolean search">
    <article className="ae-workflow-before">
      <header className="ae-workflow-header"><span className="ae-workflow-eyebrow">Before — Fragmented workflow</span><strong className="ae-workflow-count">9 steps</strong><h3>Multiple searches and manual consolidation</h3></header>
      <p className="ae-workflow-explainer">Each alternative required its own search and export</p>
      <div className="ae-repeated-searches">{searches.map((title, index) => <div key={title}><span><b>{index * 2 + 1}</b>Search {title}</span><i aria-hidden="true">→</i><span className="ae-export-step"><b>{index * 2 + 2}</b>Export results</span></div>)}</div>
      <ol className="ae-workflow-final-steps" start={7}><li><span>07</span>Merge three exports</li><li><span>08</span>Exclude exceptions manually</li><li className="ae-workflow-result"><span>09</span>Final prospect list</li></ol>
    </article>
    <article className="ae-workflow-after">
      <header className="ae-workflow-header"><span className="ae-workflow-eyebrow">After — Unified workflow</span><strong className="ae-workflow-count">3 steps</strong><h3>One search with more expressive criteria</h3></header>
      <ol className="ae-workflow-after-steps"><li><span>01</span><div><strong>Build one Boolean query</strong><p>(CEO OR CTO OR CDO)</p><p>AND (US OR Canada NOT CA/TX)</p><p>AND (Technology OR Financial Services NOT Consulting)</p></div></li><li><span>02</span><div><strong>Review the query summary</strong><p>Verify every relationship in context.</p></div></li><li className="ae-workflow-result"><span>03</span><div><strong>One verified prospect list</strong><p>No export-and-merge workaround.</p></div></li></ol>
    </article>
  </section>
}

function Schematic({ kind }: { kind: 'logic' | 'summary' | 'exclude' | 'discovery' }) {
  if (kind === 'summary') {
    return <figure className="ae-summary-screenshot"><img src="/case-studies/altrata/round-two-search-summary.png" alt="Search results summary showing the selected criteria and Boolean relationships in a readable sentence" /></figure>
  }
  return <figure className="ae-schematic"><figcaption>Interaction principle · illustrative diagram</figcaption>
    {kind === 'logic' && <><div className="ae-query-row"><span>Role title</span><b>CEO</b><em>OR</em><b>CTO</b></div><div className="ae-connector">AND</div><div className="ae-query-row"><span>Location</span><b>New York</b><em>OR</em><b>Washington</b></div><p>Alternatives stay inside a clear criterion. The complete relationship is reviewed in the summary.</p></>}
    {kind === 'exclude' && <><div className="ae-query-row"><span>At selection</span><b>Include</b><b className="ae-exclude">Exclude</b></div><div className="ae-connector">↓</div><div className="ae-query-row"><span>After selection</span><b className="ae-exclude">NOT · Canada</b></div><p>Exclusion is discoverable before selection and editable afterwards.</p></>}
    {kind === 'discovery' && <><div className="ae-search"><span aria-hidden="true">⌕</span> CEO</div><div className="ae-connector">↓</div><div className="ae-query-row"><span>Role title</span><b>Chief Executive Officer</b></div><p>Start with a value the user knows, then reveal where it belongs.</p></>}
  </figure>
}

export default function AltrataEditorial({ id, children, ImageSpace }: { id: string; children: ReactNode; ImageSpace: ComponentType<{ after: number }> }) {
  let content: ReactNode
  switch (id) {
    case 'problem':
      content = <><Copy from={27} to={28} /><CustomerSegmentResearch /><aside className="ae-problem-finding" aria-label="Key finding"><Label>Key finding</Label><p>{source[29]}</p></aside><div className="ae-split"><section><Label>The existing model</Label><h3>One flat query</h3><p>Location, Role, Experience and Education were implicitly combined with <strong>AND</strong>. That relationship was neither visible nor editable.</p><div className="ae-query-sentence">CEO <strong>AND</strong> London <strong>AND</strong> Financial Services</div></section><section><Label>Could not be expressed</Label><h3>Alternatives + exclusions</h3><p>Clients needed to express equivalent titles, several geographies and exceptions within the same search.</p><div className="ae-query-sentence">CEO <strong>OR</strong> CTO · Washington <strong>OR</strong> New York · New York-based company · <strong>NOT</strong> existing clients</div></section></div><AltrataExistingScreen /><p>Clients rarely arrived with a fully formed query. They started broad, inspected the results, and <strong>progressively refined the list</strong> until it was specific enough to act on.</p><p>The flat search model supported part of that process, but not all of it. When the logic became more complex, teams were compensating manually.</p><FragmentedWorkflow /><aside className="ae-problem-finding ae-key-insight" aria-label="Key insight"><Label>Key insight</Label><p>The problem wasn't a missing search operator. It was that users were forced to leave the product to complete their work.</p></aside></>
      break
    case 'discovery':
      content = <><Copy from={42} to={43} /><p>Different users were applying different filters, but they were repeatedly trying to do the same three things:</p><Cards items={[
        ['OR', 'Combine alternatives', 'Include more than one acceptable title, geography or other value.'],
        ['AND', 'Intersect criteria', 'Find people who meet several parts of the same requirement.'],
        ['NOT', 'Exclude exceptions', 'Remove the people or characteristics that should not be in the list.'],
      ]} /><Takeaway>{source[52]}</Takeaway></>
      break
    case 'workflow':
      content = <><Workarounds /><Takeaway>{source[66]}</Takeaway><Copy from={67} /></>
      break
    case 'scope':
      content = <><p>The original Location-only request was the fastest route to migration parity. However, research indicated that the same limitation would recur across other search modules.</p><p>I reframed the decision around the longer-term cost of:</p><Cards items={[
        ['↻', 'Repeated design and engineering work', 'A one-off Location interaction would need design, validation and engineering work again when another module needed the same capability.'],
        ['≠', 'Inconsistent interactions', 'One filter would behave differently from the rest of Advanced Search, making the experience harder to understand and scale.'],
        ['↗', 'Additional learning effort for users', 'Expanding later could mean changing the Boolean interaction clients had only just learned.'],
      ]} /><Copy from={76} /><div className="ae-table ae-strategy-comparison" role="region" aria-label="Original decision and chosen direction" tabIndex={0}>
        <table><thead><tr><th scope="col">Decision</th><th scope="col">Immediate effect</th><th scope="col">Longer-term implication</th></tr></thead>
        <tbody>
          <tr><th scope="row"><span className="ae-decision-status">Original decision</span>Location-only parity fix</th><td>The fastest route to closing the migration gap</td><td>Repeat the solution as requests emerge in other filters</td></tr>
          <tr className="ae-chosen-direction"><th scope="row"><span className="ae-decision-status">Chosen direction</span>Reusable search model</th><td>More upfront definition and alignment</td><td>Consistent rules that accommodate the next request</td></tr>
        </tbody></table>
      </div><aside className="ae-problem-finding" aria-label="Strategic decision"><Label>Strategic decision</Label><p>Extend the platform's search capability without making everyday searches harder.</p></aside></>
      break
    case 'constraints':
      content = <>
        <p>Before exploring solutions, I partnered with Engineering and Data to distinguish <strong>interface limitations from platform constraints</strong> and establish what we could deliver without unnecessary backend changes.</p>
        <p>The search engine already supported Boolean logic across modules, but unlimited nesting required backend changes beyond our delivery window. We also needed to protect existing search behaviour for everyday users.</p>
        <details className="ae-segment-research">
          <summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z" /><path d="m19.4 15 .1.1 1.2.9-1.2 2.1-1.4-.6a8 8 0 0 1-1.5.9l-.2 1.5h-2.4l-.3-1.5a8 8 0 0 1-1.6-.1l-1 1.2-2.1-1.2.6-1.4a8 8 0 0 1-.9-1.5l-1.5-.2v-2.4l1.5-.3a8 8 0 0 1 .1-1.6l-1.2-1 1.2-2.1 1.4.6a8 8 0 0 1 1.5-.9l.2-1.5h2.4l.3 1.5a8 8 0 0 1 1.6.1l1-1.2 2.1 1.2-.6 1.4a8 8 0 0 1 .9 1.5l1.5.2v2.4l-1.5.3a8 8 0 0 1-.2 1.6Z" /></svg></span><span>Technical constraints and design implications<small className="ae-disclosure-subtitle">Explored 5 boundaries that shaped the solution</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
          <div className="ae-segment-research-content"><BoundaryTable /></div>
        </details>
        <p>These constraints also aligned with a usability consideration: deeply nested queries are harder to interpret, verify and correct. Rather than maximising technical capability, I prioritised <strong>expressiveness without unnecessary cognitive complexity.</strong></p>
        <aside className="ae-problem-finding" aria-label="Design direction"><Label>Design direction</Label><p>With technical feasibility established, the challenge was no longer whether we could support complex Boolean searches, but <strong>how to introduce that capability without disrupting the familiar search experience.</strong> This led me to explore two interaction models.</p></aside>
      </>
      break
    case 'concepts':
      content = <><p>Rather than committing to a single interaction early, I developed two competing approaches to test different assumptions about how enterprise users construct complex queries.</p><div className="ae-concept-comparison"><article><PrototypeVideo concept="Concept A" src="/case-studies/altrata/concept-a-prototype.mp4" poster="/case-studies/altrata/concept-a-poster.jpg" /><section className="ae-concept-copy"><Label>Concept A</Label><h3>A dedicated logic builder</h3><p>Users moved from the filter panel into a structured builder, with explicit conditions, connectors and exclusions.</p><p>The strategic advantage was <strong>explicit control and visibility</strong>, allowing power users to inspect relationships between conditions and directly manipulate the query they were creating.</p><p className="ae-concept-tradeoff">The trade-off: <strong>Introducing a second search model</strong></p></section></article><article><PrototypeVideo concept="Concept B" src="/case-studies/altrata/concept-b-prototype.mp4" poster="/case-studies/altrata/concept-b-poster.jpg" /><section className="ae-concept-copy"><Label>Concept B · Inline Boolean controls</Label><h3>Extend the model users already know.</h3><p>Inside the existing Advanced Search structure, AND / OR sat beside modules, filters and multiple values; NOT appeared at value level after selection. <strong>Proximity</strong> and <strong>chunking</strong> kept logic close to its subject.</p><p>The strategic advantage was <strong>continuity</strong>. Boolean logic became an extension of Advanced Search and stayed connected to the objects users were already familiar with.</p><p className="ae-concept-tradeoff">The trade-off: <strong>query visibility at scale</strong></p></section></article></div><DecisionCriteria /><section className="ae-claude-note"><header><ClaudeIcon /><div><Label>Prototype tooling</Label><h3>Validating interactions through vibe coding</h3></div></header><p>Using <strong>Claude Code</strong>, I built high-fidelity, functional prototypes that closely replicated Altrata's design system and existing search behaviour.</p><p>The sessions could focus on <strong>creating, understanding, modifying and recovering from a mistake</strong>, rather than prototype limitations.</p><p>Claude Design also enabled <strong>rapid iteration between research rounds</strong>, allowing concepts to evolve based on feedback without waiting for engineering implementation.</p></section></>
      break
    case 'round-1':
      content = <><p>began with internal validation to identify <strong>structural, technical and usability risks before committing to a design direction.</strong> Both concepts showed potential, but the research revealed two critical challenges: query visibility and ambiguity around Boolean relationships.</p><RoundOneSnapshot /><AltrataQualitativeFindings /><div className="ae-problem-finding"><Label>Refining the research focus</Label><p>The first round highlighted an important distinction between perceived capability and actual usability. Subsequent validation focused on <strong>ease of query construction and confidence that the resulting query reflected the user's intended logic</strong>, rather than concept preference alone.</p></div></>
      break
    case 'round-2':
      content = <><p>Having addressed the initial interaction risks, I partnered with customer-facing teams to evaluate both concepts against real client search scenarios.</p><p>The objective shifted from interaction feasibility to <strong>whether the additional search flexibility delivered meaningful value across different customer segments.</strong></p><div className="ae-round-disclosures"><details className="ae-segment-research ae-research-design">    <summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></svg></span><span>How we evaluated the concepts<small className="ae-disclosure-subtitle">8 participants · Real client scenarios · Within-subject study</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary><div className="ae-segment-research-content"><Method people="8 · Commercial, Account Management and Client Success" task="A complex client search each participant brought" design="Both concepts per participant; counterbalanced order" /></div></details></div><header className="ae-finding-story"><Label>01 · User confidence &amp; control</Label><h3>From query visibility to direct control</h3></header><p>Participants consistently relied on the search summary to verify their criteria and identify mistakes. Its value extended beyond visibility: users wanted to refine their searches without returning to the filter panel.</p><p>I evolved the summary into an <strong>editable interaction layer</strong>, enabling users to modify values, operators and inclusion or exclusion directly.</p><Schematic kind="summary" /><aside className="ae-problem-finding"><Label>Ensuring a fair comparison</Label><p>As only Concept B initially included the summary, I introduced the same verification layer into Concept A before direct client testing. This removed a potential confounding variable and allowed us to compare the underlying interaction models more fairly.</p></aside><ImageSpace after={241} /><header className="ae-finding-story"><Label>02 — Capability vs. user value</Label><h3>Prioritising user value over technical capability</h3></header><BooleanScopeFinding /><CollaborationOpportunity /><section className="ae-commercial-opportunity"><div className="ae-commercial-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 17 9 11l4 4 8-9"/><path d="M15 6h6v6"/></svg><h3>Connecting efficiency gains to commercial value</h3></div><p>Discussions with Client Success identified an opportunity to translate reduced manual prospecting effort into demonstrable customer value, supporting <strong>ROI and subscription renewal conversations.</strong></p><p className="ae-commercial-note">Identified commercial opportunity, not a measured revenue or retention outcome.</p></section><div className="ae-dependency"><Label>Role status · Engineering dependency</Label><h3>Identifying future domain-specific requirements</h3><p>Executive-search scenarios surfaced the need to distinguish between current and past professional roles. I worked with Engineering to identify the backend dependency and documented it for future prioritisation.</p><div className="ae-dependency-detail"><h4>Explore the requirement and technical dependency</h4><p><strong>Example client scenario</strong><br />Find someone with past CFO experience who currently sits on a board.</p><p><strong>Technical dependency</strong><br />The existing API might not support the required granularity. The proposed interaction and backend dependency were documented for scope or roadmap prioritisation.</p></div></div><p>Across customer segments, the specific search criteria varied, but the underlying needs remained consistent: <strong>combine alternatives, intersect criteria and exclude exceptions.</strong></p><p>This reinforced the decision to establish a reusable Boolean model across Advanced Search rather than deliver isolated module-level solutions. With the interaction risks reduced and both concepts refined, the next step was to validate the direction directly with clients.</p><RoundTwoPrototypes /></>
      break
    case 'round-3':
      content = <><p>Following two rounds of internal validation, I tested the refined concepts directly with six clients across different industries. Each participant evaluated only one concept to minimise the influence of prior exposure.</p><p>The objective was to determine <strong>which interaction model best supported accurate, efficient and confident query construction.</strong></p><details className="ae-segment-research ae-round-three-method"><summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></svg></span><span>Research methodology and benchmark<small className="ae-disclosure-subtitle">6 clients · Between-subject study · Behavioural evaluation</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div className="ae-segment-research-content"><Method people="6 clients · 3 per concept" task="The same benchmark search" design="Between-subject study" /><div className="ae-split"><section><Label>Benchmark · Senior technology and finance executives</Label><ul>{source.slice(305,311).map(t=><li key={t}>{t.replace(/^•\s*/, '')}</li>)}</ul></section><section><Label>Behavioural signals</Label><h4>Task success</h4><p>Did the final query represent the intended criteria?</p><h4>Time to complete</h4><p>How efficiently could clients construct the same query?</p><h4>Recovery and confidence</h4><p>Could they recognise and correct mistakes, then understand the result?</p></section></div></div></details><h3 className="ae-benchmark-heading">Concept B performed better in client testing</h3><div className="ae-benchmark"><div className="ae-benchmark-column"><Label>Concept A</Label><strong>1/3</strong><h4>Task success</h4><div className="ae-people" aria-label="One of three succeeded"><i /><i className="empty" /><i className="empty" /></div></div><div className="ae-benchmark-column ae-benchmark-concept-b"><Label>Concept B</Label><strong>3/3</strong><h4>Task success</h4><div className="ae-people" aria-label="Three of three succeeded"><i /><i /><i /></div></div><div className="ae-benchmark-column ae-benchmark-speed"><Label>Benchmark completion</Label><strong>~44%</strong><h4>Faster with Concept B</h4></div><p className="ae-benchmark-caveat">Directional results from a small client sample, consistent with behaviours observed in earlier research rounds.</p></div><section className="ae-client-model-distinction"><h3>The difference was how clients formed their search</h3><p>Both concepts supported complex search criteria. The distinction was not their technical capability, but <strong>how naturally each model supported the way clients discovered, constructed and refined their searches.</strong></p><div className="ae-client-model-table" role="region" aria-label="How clients formed searches in each concept" tabIndex={0}><table><thead><tr><th scope="col"></th><th scope="col"><span>Concept A</span><small>Dedicated builder</small></th><th scope="col"><span>Concept B</span><small>Contextual controls</small></th></tr></thead><tbody><tr><th scope="row">Discovery</th><td>Worked best with predefined queries.</td><td>Supported exploration and progressive refinement.</td></tr><tr><th scope="row">Construction</th><td>Required translating intent into a logical structure.</td><td>Mapped intent directly to familiar filters and values.</td></tr><tr><th scope="row">Error recovery</th><td>Required reasoning through the query structure.</td><td>Enabled mistakes to be identified and corrected in context.</td></tr></tbody></table></div><p className="ae-client-model-conclusion">By resolving predictable interaction issues with internal and customer-facing teams first, I used limited client access to validate the fundamental product direction rather than identify basic usability problems.</p></section></>
      break
    case 'direction':
      content = <><p>Client validation supported Concept B as the stronger interaction model. However, testing Concept A revealed the importance of explicit query visibility and control.</p><p>Rather than selecting one concept in isolation, I combined the strengths of both to deliver <strong>greater search flexibility without compromising the existing discovery experience.</strong></p><div className="ae-convergence">
        <section className="ae-convergence-foundation"><header><div><Label>From Concept B</Label><small>Foundation</small></div></header><h3>Familiarity + discovery</h3><p>Preserve the existing filter panel and support exploratory search through progressive refinement.</p></section>
        <div className="ae-convergence-join" aria-hidden="true"><span>+</span><small>Combine strengths</small></div>
        <section className="ae-convergence-strength"><header><div><Label>Learned from Concept A</Label><small>Added strength</small></div></header><h3>Visibility + control</h3><p>Make complex query relationships readable, verifiable and directly editable.</p></section>
      </div><div className="ae-final-experience-cue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" /></svg><span>Final search experience</span></div><div className="ae-direction-prototype"><PrototypeVideo concept="Concept B · Client validation" src="/case-studies/altrata/concept-b-client-validation.mp4" poster="/case-studies/altrata/concept-b-client-validation-poster.jpg" playbackRate={1.4} /></div></>
      break
    case 'impact':
      content = <><div className="ae-impact-summary-metrics"><section><strong>~65%</strong><h3>Reduction in task time</h3><p>Creating an actionable prospect list</p></section><section><strong>3×</strong><h3>Fewer search cycles</h3><p>Reduced search-and-export repetition</p></section></div><WorkflowImpactComparison /><section className="ae-impact-beyond"><h3>{source[375]}</h3><p>{emphasizeAltrata(source[376])}</p></section><div className="ae-impact-cards"><Cards emphasizeText={false} items={[
        [<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg>, 'Business value', 'A more consistent experience across customer segments, supporting customer satisfaction and retention.'],
        [<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m3 7 9-4 9 4-9 4-9-4Z" /><path d="m3 12 9 4 9-4M3 17l9 4 9-4" /></svg>, 'Platform scalability', 'A reusable search model that reduced the risk of repeated design and engineering work across modules.'],
        [<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>, 'Delivery planning', 'Early identification of technical dependencies, informing scope decisions and future roadmap priorities.'],
      ]} /></div></>
      break
    case 'measurement':
      content = <><Copy from={401} /><div className="ae-split ae-kpis"><section><span className="ae-kpi-period">First 45 days</span><strong className="ae-kpi-number">42%</strong><h3>Feature adoption</h3><p>Of users creating multi-filter Advanced Searches used Boolean logic.</p><div className="ae-kpi-question">Are users incorporating the capability into their workflows?</div></section><section><span className="ae-kpi-period">First 45 days</span><strong className="ae-kpi-number">72%</strong><h3>Search-to-action rate</h3><p>Of Boolean queries resulted in an export, save, list addition or share.</p><div className="ae-kpi-question">Is adoption translating into meaningful user actions?</div></section></div><details className="ae-segment-research ae-measurement-instrumentation"><summary><span className="ae-disclosure-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="6" width="4" height="14" rx="1"/><rect x="16" y="9" width="4" height="11" rx="1"/></svg></span><span>Measurement framework and analytics instrumentation<small className="ae-disclosure-subtitle">Event properties · Metric definitions · Segmentation</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary><div className="ae-segment-research-content"><div className="ae-decision-pair"><div><h3>Query-level instrumentation</h3><p>A query qualified as Boolean when it included an explicit OR or NOT operator. Existing default AND behaviour was excluded.</p></div><div className="ae-event"><Label>Query properties</Label><code>has_boolean = true</code><code>operators_used = OR / NOT</code><code>boolean_modules = Role / Location / Experience</code></div></div><section className="ae-metric-definitions"><h3>Metric definitions</h3><Table headings={['Metric', 'Measurement']} rows={[[ 'Adoption', 'Multi-filter search users executing Boolean queries ÷ all multi-filter search users' ],[ 'Search-to-action rate', 'Boolean queries resulting in a downstream action ÷ all Boolean queries' ],[ 'Downstream actions', 'Export, save, add to list or share' ],[ 'Segmentation', 'Customer vertical, module, operator and account type' ]]} /><p className="ae-caption">The broader monitoring framework covers Advanced Search users, while the reported 42% adoption figure specifically represents the multi-filter search cohort.</p></section></div></details><Copy from={440} /></>
      break
    case 'future-ai':
      content = <><div className="ae-ai-direction"><section><Label>Existing product direction</Label><h3>Conversational AI assistant</h3><p>Designed for targeted searches, recommendations and smaller result sets within a chat-based experience.</p></section><section><Label>Identified roadmap opportunity</Label><h3>AI-assisted Advanced Search</h3><p>Translate natural-language requests into structured filters, Boolean relationships and editable queries, supporting bulk and exploratory searches.</p></section></div><p className="ae-caption">This was outside the delivery scope, but captured as a future AI-assisted search direction.</p></>
      break
    case 'reflection':
      content = <><div className="ae-reflections">{[
        ['01', 'Establish consistent success measures earlier', 'While the qualitative evidence was strong, a shared measurement framework across all three research rounds would have improved comparability. I would define task success, completion time, confidence and error recovery before initial validation.'],
        ['02', 'Design research around different search behaviours', 'The distinction between exploratory and criteria-ready searches emerged relatively late. I would identify these behaviours during discovery and use them to shape concept hypotheses and research scenarios from the outset.'],
        ['03', 'Separate interaction models from shared design principles', 'Query visibility proved valuable regardless of the construction model. I would establish a shared verification layer earlier, allowing concept comparisons to isolate the fundamental interaction differences.'],
      ].map(([n,title,learning])=><section key={n}><span>{n}</span><div><h3>{title}</h3><p>{learning}</p></div></section>)}</div></>
      break
    default:
      return <>{children}</>
  }
  return <div className="ae-editorial">{content}</div>
}
