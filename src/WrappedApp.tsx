import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import './WrappedApp.css'
import { monthlyActivity, nextTrack, pods, receipts, report, twins, workStreams } from './data/wrapped2026'

const scenes = [
  { slug: 'intro', label: 'Intro Track' },
  { slug: 'status', label: 'Identity Status' },
  { slug: 'shape', label: 'Shape of 2026' },
  { slug: 'twins', label: 'Work Twin' },
  { slug: 'pods', label: 'Pod Cards' },
  { slug: 'receipts', label: 'Work Receipts' },
  { slug: 'time-machine', label: 'Time Machine' },
  { slug: 'book', label: 'Year as a Book' },
  { slug: 'next', label: 'Next Track' },
  { slug: 'gratitude', label: 'Gratitude' },
] as const

const chapters = [
  { number: 'I', title: 'The Spine', text: 'Four pods kept converging on one identity foundation—linking profiles, signals, events, and activation.' },
  { number: 'II', title: 'The Signal', text: 'Exposure Log went live. First-party tracking moved toward production. Better evidence entered the system.' },
  { number: 'III', title: 'The Scale', text: 'Trillions of requests, peak-season readiness, and less operational noise made scale feel uneventful.' },
  { number: 'IV', title: 'The Hand-off', text: 'Graph, addressability, events, and first-party infrastructure became a shared sequence instead of four separate stories.' },
]

const pad = (value: number) => String(value).padStart(2, '0')
const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value)

function ActivityChart() {
  const max = Math.max(...monthlyActivity.map(({ value }) => value))
  const coordinates = monthlyActivity.map(({ value }, index) => ({
    x: 20 + (index / (monthlyActivity.length - 1)) * 760,
    y: 206 - (value / max) * 156,
  }))
  const points = coordinates.map(({ x, y }) => `${x},${y}`).join(' ')

  return (
    <figure className="activity-chart">
      <svg viewBox="0 0 800 240" role="img" aria-labelledby="activity-title activity-desc">
        <title id="activity-title">Issues active by month</title>
        <desc id="activity-desc">Activity ranged from 916 in April to 1,811 in November. December is partial through the eighteenth.</desc>
        <defs>
          <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#c9ff5b" stopOpacity=".44" />
            <stop offset="1" stopColor="#c9ff5b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="chart-grid" d="M20 50H780M20 102H780M20 154H780M20 206H780" />
        <polygon points={`20,206 ${points} 780,206`} fill="url(#area)" />
        <polyline className="chart-line" points={points} />
        {coordinates.map(({ x, y }, index) => <circle key={monthlyActivity[index].month} className="chart-dot" cx={x} cy={y} r={index === 10 ? 7 : 4} />)}
      </svg>
      <div className="chart-labels" aria-hidden="true">{monthlyActivity.map(({ month }) => <span key={month}>{month}</span>)}</div>
    </figure>
  )
}

export default function WrappedApp() {
  const initialScene = Math.max(0, scenes.findIndex(({ slug }) => slug === window.location.hash.slice(1)))
  const [active, setActive] = useState(initialScene)
  const [statusRevealed, setStatusRevealed] = useState(false)
  const [selectedTwin, setSelectedTwin] = useState(twins[0].id)
  const [twinRevealed, setTwinRevealed] = useState(false)
  const [selectedPod, setSelectedPod] = useState(0)
  const [openReceipt, setOpenReceipt] = useState(0)
  const [timePosition, setTimePosition] = useState(100)
  const [chapter, setChapter] = useState(0)
  const [shareStatus, setShareStatus] = useState('')
  const touchStart = useRef<number | null>(null)

  const goTo = useCallback((next: number) => {
    const bounded = Math.max(0, Math.min(scenes.length - 1, next))
    setActive(bounded)
    window.history.replaceState(null, '', `#${scenes[bounded].slug}`)
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      const index = scenes.findIndex(({ slug }) => slug === window.location.hash.slice(1))
      if (index >= 0) setActive(index)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault()
        goTo(active + 1)
      }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        goTo(active - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active, goTo])

  const person = useMemo(() => twins.find(({ id }) => id === selectedTwin) ?? twins[0], [selectedTwin])
  const twin = useMemo(() => twins.find(({ id }) => id === person.twinId) ?? twins[1], [person])
  const currentPod = pods[selectedPod]

  const share = async () => {
    const text = `Identity Wrapped 2026: ${formatNumber(report.activeIssues)} active issues, ${report.pods} pods, one deeply integrated identity story.`
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Identity Wrapped 2026', text, url: window.location.href })
        setShareStatus('Shared.')
      } else {
        await navigator.clipboard.writeText(`${text} ${window.location.href}`)
        setShareStatus('Summary link copied.')
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setShareStatus('Sharing is unavailable. Copy the page URL instead.')
    }
  }

  const sceneContent = [
    <section key="intro" className="scene intro-scene" aria-labelledby="intro-title">
      <div className="orbital-mark" aria-hidden="true"><span /><span /><span /><span /></div>
      <p className="kicker">Your 2026 Identity Wrapped</p>
      <h1 id="intro-title">One graph.<br /><em>Four pods.</em></h1>
      <p className="lede">The year Identity stopped feeling like separate systems and started moving like a shared track.</p>
      <button className="primary-button" onClick={() => goTo(1)}>Play the story <span>→</span></button>
      <p className="data-note">Through {report.through}</p>
    </section>,

    <section key="status" className="scene status-scene" aria-labelledby="status-title">
      <p className="kicker">Your Identity Status</p>
      <h1 id="status-title">It’s complicated.<br />In a good way.</h1>
      <button className={`status-record ${statusRevealed ? 'is-revealed' : ''}`} onClick={() => setStatusRevealed(true)} aria-expanded={statusRevealed}>
        <span className="status-groove" aria-hidden="true" />
        <span className="status-copy">{statusRevealed ? report.status : 'Tap to reveal'}</span>
      </button>
      {statusRevealed && <div className="reveal-copy"><p>{report.statusRule}</p><div className="mini-stats"><span><strong>4</strong> pods</span><span><strong>7</strong> shared streams</span></div></div>}
    </section>,

    <section key="shape" className="scene shape-scene" aria-labelledby="shape-title">
      <div className="title-row">
        <div><p className="kicker">The shape of 2026</p><h1 id="shape-title">A year with a pulse.</h1></div>
        <div className="hero-number"><strong>{formatNumber(report.activeIssues)}</strong><span>unique issues active</span></div>
      </div>
      <ActivityChart />
      <div className="peak-note"><span>Peak month</span><strong>November · 1,811</strong><p>Monthly activity is non-additive: the same issue can move in more than one month.</p></div>
    </section>,

    <section key="twins" className="scene twins-scene" aria-labelledby="twins-title">
      <p className="kicker">Work Twin · 2026 edition</p>
      <h1 id="twins-title">Same work shape.<br /><em>Different orbit.</em></h1>
      <div className="twin-controls">
        <label htmlFor="person">Find your name</label>
        <select id="person" value={selectedTwin} onChange={(event) => { setSelectedTwin(event.target.value); setTwinRevealed(false) }}>
          {twins.map((entry) => <option key={entry.id} value={entry.id}>{entry.name} · {pods.find(({ id }) => id === entry.pod)?.shortName}</option>)}
        </select>
        <button className="primary-button" onClick={() => setTwinRevealed(true)}>Reveal my Work Twin</button>
      </div>
      {twinRevealed && <div className="twin-result">
        <div className="twin-names"><span>{person.name}<small>{pods.find(({ id }) => id === person.pod)?.name}</small></span><b aria-label="is paired with">×</b><span>{twin.name}<small>{pods.find(({ id }) => id === twin.pod)?.name}</small></span></div>
        <p><strong>Core signal</strong>{person.sharedSignal}</p>
        <p><strong>The surprise</strong>{person.surpriseSignal}</p>
        <p className="gift"><strong>Your cross-pod gift</strong>{person.gift}</p>
      </div>}
    </section>,

    <section key="pods" className="scene pods-scene" aria-labelledby="pods-title">
      <p className="kicker">Pod trading cards</p>
      <h1 id="pods-title">Pick your starting four.</h1>
      <div className="pod-tabs" role="tablist" aria-label="Identity pods">
        {pods.map((pod, index) => <button key={pod.id} role="tab" aria-selected={selectedPod === index} onClick={() => setSelectedPod(index)} style={{ '--pod': pod.color } as CSSProperties}>{pod.shortName}</button>)}
      </div>
      <article className="pod-card" style={{ '--pod': currentPod.color } as CSSProperties}>
        <div className="card-top"><span>{pad(selectedPod + 1)} / 04</span><span>{currentPod.status}</span></div>
        <div><h2>{currentPod.name}</h2><p className="pod-headline">{currentPod.headline}</p></div>
        <div className="pod-metrics">{currentPod.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
        <ul>{currentPod.milestones.map((milestone) => <li key={milestone}>{milestone}</li>)}</ul>
      </article>
    </section>,

    <section key="receipts" className="scene receipts-scene" aria-labelledby="receipts-title">
      <p className="kicker">Work receipts</p>
      <h1 id="receipts-title">Big claims.<br /><em>Small print included.</em></h1>
      <div className="receipt-list">
        {receipts.map((receipt, index) => <article className="receipt" key={receipt.stat}>
          <button onClick={() => setOpenReceipt(openReceipt === index ? -1 : index)} aria-expanded={openReceipt === index}><span><strong>{receipt.stat}</strong>{receipt.label}</span><b>{openReceipt === index ? '−' : '+'}</b></button>
          {openReceipt === index && <div><p>{receipt.definition}</p><dl><dt>Source</dt><dd>{receipt.source}</dd><dt>Caveat</dt><dd>{receipt.caveat}</dd></dl></div>}
        </article>)}
      </div>
    </section>,

    <section key="time" className="scene time-scene" aria-labelledby="time-title">
      <p className="kicker">Identity Time Machine</p>
      <h1 id="time-title">From joining up<br />to <em>moving together.</em></h1>
      <div className="time-machine">
        <div className="time-year"><span>2025</span><span>2026</span></div>
        <input aria-label="Move between the 2025 and 2026 story" type="range" min="0" max="100" value={timePosition} onChange={(event) => setTimePosition(Number(event.target.value))} />
        <div className="time-card">
          {timePosition < 50
            ? <><span className="stamp">The merger year</span><h2>18 initiatives.<br />52 contributors.<br />4 pods finding one another.</h2><p>The story was breadth: who joined, what moved, and how much the combined team carried.</p></>
            : <><span className="stamp">The operating year</span><h2>Exposure Log live.<br />First-party tracking advancing.<br />One spine taking shape.</h2><p>The story became connection: evidence flowing from signal to graph to activation.</p></>}
        </div>
      </div>
      <p className="data-note">2025’s published ticket total is excluded from comparison because its annual and monthly values do not reconcile.</p>
    </section>,

    <section key="book" className="scene book-scene" aria-labelledby="book-title">
      <p className="kicker">If 2026 were a book</p>
      <h1 id="book-title">The Year the Spine<br /><em>Started Moving</em></h1>
      <div className="book-layout">
        <nav aria-label="Book chapters">{chapters.map((item, index) => <button key={item.number} className={chapter === index ? 'active' : ''} onClick={() => setChapter(index)}><span>{item.number}</span>{item.title}</button>)}</nav>
        <article className="chapter-card"><span>Chapter {chapters[chapter].number}</span><h2>{chapters[chapter].title}</h2><p>{chapters[chapter].text}</p></article>
      </div>
      <div className="stream-ticker" aria-label={`Work streams: ${workStreams.join(', ')}`}><div aria-hidden="true">{[...workStreams, ...workStreams].map((stream, index) => <span key={`${stream}-${index}`}>{stream}</span>)}</div></div>
    </section>,

    <section key="next" className="scene next-scene" aria-labelledby="next-title">
      <p className="kicker">Next track · 2027</p>
      <h1 id="next-title">Keep the spine.<br /><em>Extend the reach.</em></h1>
      <div className="next-grid">{nextTrack.map((track, index) => <article key={track.title}><span>{pad(index + 1)}</span><h2>{track.title}</h2><p>{track.text}</p></article>)}</div>
      <p className="data-note">Themes from the 2026/27 roadmap and year-end planning; direction, not a delivery promise.</p>
    </section>,

    <section key="gratitude" className="scene gratitude-scene" aria-labelledby="gratitude-title">
      <div className="final-mark" aria-hidden="true"><span>4</span><i>pods</i></div>
      <p className="kicker">End of track · start of the next</p>
      <h1 id="gratitude-title">Thanks for making<br /><em>the invisible work.</em></h1>
      <p className="lede">To every person who linked a profile, steadied a service, chased an edge case, clarified a roadmap, or made the hand-off better: this was your year.</p>
      <div className="share-card" aria-label="Shareable 2026 summary"><span>Identity Wrapped · 2026</span><strong>{formatNumber(report.activeIssues)}</strong><p>active issues · 4 pods · one shared identity spine</p></div>
      <button className="primary-button" onClick={share}>Share the summary</button>
      <p className="share-status" role="status">{shareStatus}</p>
    </section>,
  ]

  return (
    <main
      className={`experience scene-${active + 1}`}
      onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance = event.changedTouches[0].clientX - touchStart.current
        if (Math.abs(distance) > 60) goTo(active + (distance < 0 ? 1 : -1))
        touchStart.current = null
      }}
    >
      <a className="skip-link" href="#story">Skip to story</a>
      <header className="topbar">
        <a className="wordmark" href="#intro" onClick={() => goTo(0)} aria-label="Identity Wrapped 2026 home"><b>Z</b><span>Identity<br />Wrapped</span></a>
        <div className="scene-name">{pad(active + 1)} / {pad(scenes.length)} <span>{scenes[active].label}</span></div>
      </header>
      <div id="story" className="story" tabIndex={-1}>
        <div className="ambient-lines" aria-hidden="true" />
        <div className="scene-key" key={active}>{sceneContent[active]}</div>
      </div>
      <footer className="story-controls">
        <button className="arrow-button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous story">←</button>
        <nav className="progress" aria-label="Story progress">{scenes.map((scene, index) => <button key={scene.slug} aria-label={`Go to ${scene.label}`} aria-current={active === index ? 'step' : undefined} onClick={() => goTo(index)}><span /></button>)}</nav>
        <button className="arrow-button" onClick={() => goTo(active + 1)} disabled={active === scenes.length - 1} aria-label="Next story">→</button>
      </footer>
      <div className="sr-only" aria-live="polite">{`Story ${active + 1} of ${scenes.length}: ${scenes[active].label}`}</div>
    </main>
  )
}
