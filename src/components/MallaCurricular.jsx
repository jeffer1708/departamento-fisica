import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { COURSES, SEMESTERS } from '../data/plan.js'
import { useT } from '../context/LanguageContext.jsx'
import { panelForCourse } from '../data/panels.js'
import { SLOT_OF_COURSE } from '../data/electivas.js'

const TEXT = {
  es: {
    region: 'Malla curricular',
    pre: 'Prerrequisito',
    co: 'Correquisito',
    semester: 'Semestre',
    credits: 'Créditos',
    sum: 'Suma',
    requires: 'Antecedentes',
    unlocks: 'Habilita',
    clear: 'Limpiar selección',
    topics: 'Ver contenido de las asignaturas',
    creditsWord: 'créditos',
    clickMode: 'Al hacer clic',
    modeChain: 'Ver ruta completa en el pregrado',
    modeSemester: 'Ver ruta por semestres',
    opensIn: 'Abre en el semestre',
    opensNothing: 'Esta asignatura no abre otras asignaturas.',
    prevSem: 'Semestre anterior',
    nextSem: 'Semestre siguiente',
  },
  en: {
    region: 'Curriculum map',
    pre: 'Prerequisite',
    co: 'Corequisite',
    semester: 'Semester',
    credits: 'Credits',
    sum: 'Total',
    requires: 'Requires',
    unlocks: 'Unlocks',
    clear: 'Clear selection',
    topics: 'View course contents',
    creditsWord: 'credits',
    clickMode: 'On click',
    modeChain: 'View full degree path',
    modeSemester: 'View semester-by-semester path',
    opensIn: 'Opens in semester',
    opensNothing: 'This course does not open any other courses.',
    prevSem: 'Previous semester',
    nextSem: 'Next semester',
  },
}

const BY_ID = new Map(COURSES.map((c) => [c.id, c]))

const EDGES = COURSES.flatMap((c) => [
  ...c.pre.map((from) => ({ from, to: c.id, type: 'pre' })),
  ...c.co.map((from) => ({ from, to: c.id, type: 'co' })),
])

const REQUIRES = new Map()
const UNLOCKS = new Map()
const link = (map, key, value) => map.set(key, [...(map.get(key) ?? []), value])
for (const { from, to } of EDGES) {
  link(REQUIRES, to, from)
  link(UNLOCKS, from, to)
}

function walk(start, next) {
  const seen = new Set()
  const queue = [start]
  while (queue.length) {
    for (const id of next.get(queue.shift()) ?? []) {
      if (!seen.has(id)) {
        seen.add(id)
        queue.push(id)
      }
    }
  }
  return seen
}

function pathBetween(a, b) {
  if (Math.abs(a.l - b.l) < 4) {
    const bulge = 10
    return `M ${a.l} ${a.cy} C ${a.l - bulge} ${a.cy}, ${b.l - bulge} ${b.cy}, ${b.l} ${b.cy}`
  }
  const dx = Math.max(30, (b.l - a.r) / 2)
  return `M ${a.r} ${a.cy} C ${a.r + dx} ${a.cy}, ${b.l - dx} ${b.cy}, ${b.l} ${b.cy}`
}

export default function MallaCurricular({ onOpenPanel, onClosePanel, onElectiveSlot }) {
  const t = useT(TEXT)
  const [selected, setSelected] = useState(null)
  const [showTopics, setShowTopics] = useState(false)
  const [clickMode, setClickMode] = useState('chain')
  const [activeSem, setActiveSem] = useState(null)
  const [lines, setLines] = useState([])
  const innerRef = useRef(null)
  const cardRefs = useRef(new Map())

  const chain = useMemo(() => {
    if (!selected) return null
    const before = walk(selected, REQUIRES)
    const after = walk(selected, UNLOCKS)
    return { before, after, all: new Set([selected, ...before, ...after]) }
  }, [selected])

  const bySemester = useMemo(() => {
    if (!chain) return []
    const groups = new Map()
    for (const id of chain.after) {
      const course = BY_ID.get(id)
      groups.set(course.semester, [...(groups.get(course.semester) ?? []), course])
    }
    return [...groups.entries()].sort((a, b) => a[0] - b[0])
  }, [chain])
  const semesters = bySemester.map(([sem]) => sem)
  const stepSem = semesters.includes(activeSem) ? activeSem : (semesters[0] ?? null)
  const stepIdx = semesters.indexOf(stepSem)
  const stepNames = bySemester.find(([sem]) => sem === stepSem)?.[1].map((c) => c.name).join(' · ') ?? ''

  const shown = useMemo(() => {
    if (!chain) return null
    if (clickMode === 'chain') return chain.all
    return new Set([selected, ...[...chain.after].filter((id) => BY_ID.get(id).semester <= (stepSem ?? 0))])
  }, [chain, clickMode, selected, stepSem])

  const edges = useMemo(
    () => (shown ? EDGES.filter((e) => shown.has(e.from) && shown.has(e.to)) : []),
    [shown],
  )

  const measure = useCallback(() => {
    const inner = innerRef.current
    if (!inner) return
    const base = inner.getBoundingClientRect()
    const rel = (id) => {
      const el = cardRefs.current.get(id)
      if (!el) return null
      const r = el.getBoundingClientRect()
      return {
        l: r.left - base.left,
        r: r.right - base.left,
        cy: r.top - base.top + r.height / 2,
      }
    }
    setLines(
      edges
        .map((e) => {
          const a = rel(e.from)
          const b = rel(e.to)
          return a && b ? { ...e, d: pathBetween(a, b) } : null
        })
        .filter(Boolean),
    )
  }, [edges])

  useLayoutEffect(() => {
    measure()
  }, [measure])

  useEffect(() => {
    const ro = new ResizeObserver(measure)
    if (innerRef.current) ro.observe(innerRef.current)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null)
        onClosePanel()
        onElectiveSlot(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClosePanel, onElectiveSlot])

  const cardClass = (id) => {
    if (!chain) return 'course'
    if (id === selected) return 'course is-selected'
    if (clickMode === 'semester') {
      if (!chain.after.has(id)) return 'course is-dim'
      const sem = BY_ID.get(id).semester
      if (sem === stepSem) return 'course is-after'
      return sem < stepSem ? 'course is-opened' : 'course is-dim'
    }
    if (chain.before.has(id)) return 'course is-before'
    if (chain.after.has(id)) return 'course is-after'
    return 'course is-dim'
  }

  const current = selected ? BY_ID.get(selected) : null

  const pick = (id) => {
    const same = selected === id
    const slot = SLOT_OF_COURSE[id]
    setSelected(same ? null : id)
    setActiveSem(null)
    if (slot) {
      onClosePanel()
      onElectiveSlot(same ? null : slot)
      return
    }
    onElectiveSlot(null)
    if (same || !showTopics) onClosePanel()
    else onOpenPanel(panelForCourse(BY_ID.get(id)))
  }

  return (
    <div className="malla" id="malla-curricular" role="region" aria-label={t.region}>
      <div className="malla__bar">
        <div className="malla__modes" role="group" aria-label={t.clickMode}>
          <button type="button" aria-pressed={clickMode === 'chain'} onClick={() => setClickMode('chain')}>
            {t.modeChain}
          </button>
          <button
            type="button"
            aria-pressed={clickMode === 'semester'}
            onClick={() => {
              setClickMode('semester')
              setActiveSem(null)
            }}
          >
            {t.modeSemester}
          </button>
        </div>
        <button
          type="button"
          className="malla__topics"
          aria-pressed={showTopics}
          onClick={() => {
            setShowTopics(!showTopics)
            if (showTopics) onClosePanel()
            else if (current && !SLOT_OF_COURSE[current.id]) onOpenPanel(panelForCourse(current))
          }}
        >
          {t.topics}
        </button>
        <ul className="malla__legend">
          <li><span className="swatch swatch--pre" />{t.pre}</li>
          <li><span className="swatch swatch--co" />{t.co}</li>
        </ul>
      </div>

      {current && (
        <p className="malla__info" role="status">
          <strong>{current.code || '—'} · {current.name}</strong>
          <span>{current.credits} {t.creditsWord}</span>
          {clickMode === 'chain' && <span>{t.requires}: {chain.before.size}</span>}
          <span>{t.unlocks}: {chain.after.size}</span>
          <button type="button" onClick={() => { setSelected(null); onClosePanel() }} aria-label={t.clear}>×</button>
        </p>
      )}

      {current && clickMode === 'semester' && (
        <div className="malla__steps">
          {semesters.length === 0 ? (
            <p>{t.opensNothing}</p>
          ) : (
            <>
              <div className="malla__stepbar" role="group" aria-label={t.modeSemester}>
                <button
                  type="button"
                  aria-label={t.prevSem}
                  disabled={stepIdx <= 0}
                  onClick={() => setActiveSem(semesters[stepIdx - 1])}
                >
                  ‹
                </button>
                {bySemester.map(([sem, list]) => (
                  <button key={sem} type="button" aria-pressed={sem === stepSem} onClick={() => setActiveSem(sem)}>
                    {t.semester} {sem} <small>({list.length})</small>
                  </button>
                ))}
                <button
                  type="button"
                  aria-label={t.nextSem}
                  disabled={stepIdx >= semesters.length - 1}
                  onClick={() => setActiveSem(semesters[stepIdx + 1])}
                >
                  ›
                </button>
              </div>
              <p className="malla__opens">
                <strong>{t.opensIn} {stepSem}:</strong> {stepNames}
              </p>
            </>
          )}
        </div>
      )}

      <div className="malla__scroll">
        <div className="malla__inner" ref={innerRef}>
          <svg className="malla__lines" aria-hidden="true">
            <defs>
              <marker id="arrow-pre" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0 L8 4 L0 8 z" fill="#c4baff" />
              </marker>
              <marker id="arrow-co" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0 L8 4 L0 8 z" fill="#ffd34d" />
              </marker>
            </defs>
            {lines.map((l) => (
              <path
                key={`${l.from}>${l.to}>${l.type}`}
                d={l.d}
                className={`line line--${l.type}${chain ? ' line--focus' : ''}`}
                markerEnd={`url(#arrow-${l.type})`}
              />
            ))}
          </svg>

          {SEMESTERS.map((s) => (
            <section className="sem" key={s.number}>
              <h3>{t.semester} {s.number}</h3>
              <ul>
                {s.courses.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      ref={(el) => (el ? cardRefs.current.set(c.id, el) : cardRefs.current.delete(c.id))}
                      className={cardClass(c.id)}
                      aria-pressed={selected === c.id}
                      onClick={() => pick(c.id)}
                    >
                      <span className="course__meta">
                        <span>{c.code || '—'}</span>
                        <span className="course__cr" title={t.credits}>{c.credits}</span>
                      </span>
                      <span className="course__name">{c.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="sem__total">
                <span>{t.credits} <b>{s.credits}</b></span>
                <span>{t.sum} <b>{s.cumulative}</b></span>
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}