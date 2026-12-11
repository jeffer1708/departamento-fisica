import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLanguage, useT } from '../context/LanguageContext.jsx'

const TEXT = {
  es: {
    close: 'Cerrar temario',
    code: 'Código',
    credits: 'Créditos',
    semester: 'Semestre',
    weekly: 'Intensidad (H/S)',
    modality: 'Modalidad',
    area: 'Clasificación o área',
    pre: 'Prerrequisitos',
    co: 'Correquisitos',
    none: 'Ninguno',
    lastEdit: 'Última edición',
    description: 'Descripción',
    objectives: 'Objetivos',
    specific: 'Objetivos específicos',
    content: 'Contenido',
    methodology: 'Metodología',
    hoursTitle: 'Asignación de créditos',
    total: 'Total',
    hoursWord: 'horas',
    evaluation: 'Evaluación',
    bibliography: 'Bibliografía',
    pending: 'El temario de esta asignatura aún no está disponible.',
    tbd: 'Por definir',
    options: 'Opciones por perfil de profundización',
    hourLabels: {
      directTeaching: 'Docencia directa',
      lab: 'Prácticas de laboratorio',
      workshops: 'Talleres dirigidos',
      consultation: 'Consulta al profesor',
      independent: 'Trabajo independiente',
      defense: 'Sesiones de sustentación',
    },
  },
  en: {
    close: 'Close syllabus',
    code: 'Code',
    credits: 'Credits',
    semester: 'Semester',
    weekly: 'Hours per week',
    modality: 'Modality',
    area: 'Area',
    pre: 'Prerequisites',
    co: 'Corequisites',
    none: 'None',
    lastEdit: 'Last edited',
    description: 'Description',
    objectives: 'Objectives',
    specific: 'Specific objectives',
    content: 'Content',
    methodology: 'Methodology',
    hoursTitle: 'Credit allocation',
    total: 'Total',
    hoursWord: 'hours',
    evaluation: 'Assessment',
    bibliography: 'Bibliography',
    pending: 'The syllabus for this course is not available yet.',
    tbd: 'To be defined',
    options: 'Options by specialization track',
    hourLabels: {
      directTeaching: 'Direct teaching',
      lab: 'Laboratory practice',
      workshops: 'Guided workshops',
      consultation: 'Instructor consultation',
      independent: 'Independent work',
      defense: 'Defense sessions',
    },
  },
}

const formatDate = (iso, lang) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(lang)
}

const Section = ({ title, children }) => (
  <>
    <h4>{title}</h4>
    {children}
  </>
)

const resolveSide = (course, side) => {
  if (side === 'left' || side === 'right') return side
  const sem = Number(course?.semester)
  return Number.isFinite(sem) && sem >= 6 ? 'left' : 'right'
}

export default function SyllabusPanel({
  course,
  syllabus,
  pre,
  co,
  options,
  side,
  context,
  anchorTop,
  anchorHeight = 0,
  onClose,
}) {
  const t = useT(TEXT)
  const { lang } = useLanguage()
  const panelRef = useRef(null)
  const [topPx, setTopPx] = useState(null)

  const d = syllabus ? (syllabus[lang] ?? syllabus.es) : null
  const list = (courses) =>
    courses === null
      ? t.tbd
      : courses.length
        ? courses.map((c) => (c.code ? `${c.code} ${c.name}` : c.name)).join('; ')
        : t.none
  const hours = syllabus?.hours
  const totalHours = hours ? Object.values(hours).reduce((a, b) => a + b, 0) : 0
  const code = course.code || '—'
  const title = course.code ? `${course.name} (${course.code})` : course.name
  const panelSide = resolveSide(course, side)
  const isElective = context === 'elective'

  useLayoutEffect(() => {
    const updatePosition = () => {
      const panelEl = panelRef.current
      const pageEl = panelEl?.offsetParent
      if (!panelEl || !pageEl) return

      const pageRect = pageEl.getBoundingClientRect()
      const panelHeight = panelEl.offsetHeight || 360

      if (isElective && typeof anchorTop === 'number') {
        // Alinea el inicio del panel al nivel de la tarjeta clickeada, cuidando no desbordar abajo de .page
        const desiredViewportTop = anchorTop
        const maxViewportBottom = pageRect.bottom - 16
        const clampedViewportTop = Math.min(
          desiredViewportTop,
          Math.max(pageRect.top + 12, maxViewportBottom - panelHeight),
        )
        const relativeTop = Math.max(12, Math.round(clampedViewportTop - pageRect.top))
        setTopPx(relativeTop)
        return
      }

      const targetSelector = isElective ? '#electivas-perfiles .profiles' : '#malla-curricular .malla__scroll'
      const targetEl =
        pageEl.querySelector(targetSelector) ||
        pageEl.querySelector(isElective ? '#electivas-perfiles' : '#malla-curricular')
      if (!targetEl) return

      const targetRect = targetEl.getBoundingClientRect()
      const relativeTop = Math.max(12, Math.round(targetRect.top - pageRect.top))
      setTopPx(relativeTop)
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    return () => window.removeEventListener('resize', updatePosition)
  }, [isElective, anchorTop, anchorHeight, course.id])

  useEffect(() => {
    if (!isElective || typeof anchorTop !== 'number') return
    const targetScrollY = Math.max(0, window.scrollY + anchorTop - 96)
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' })
  }, [isElective, anchorTop, course.id])

  return (
    <aside
      ref={panelRef}
      className={`syllabus syllabus--${panelSide}${isElective ? ' syllabus--elective' : ''}`}
      style={topPx !== null ? { top: `${topPx}px` } : undefined}
      data-side={panelSide}
      role="dialog"
      aria-label={title}
    >
      <header className="syllabus__head">
        <h3>{title}</h3>
        <button type="button" onClick={onClose} aria-label={t.close}>
          ×
        </button>
      </header>

      <div className="syllabus__body" key={course.id}>
        <dl className="syllabus__meta">
          <dt>{t.code}</dt><dd>{code}</dd>
          <dt>{t.credits}</dt><dd>{course.credits}</dd>
          <dt>{t.semester}</dt><dd>{course.semester}</dd>
          {syllabus?.hoursPerWeek != null && (<><dt>{t.weekly}</dt><dd>{syllabus.hoursPerWeek}</dd></>)}
          {d?.modality && (<><dt>{t.modality}</dt><dd>{d.modality}</dd></>)}
          {d?.area && (<><dt>{t.area}</dt><dd>{d.area}</dd></>)}
          <dt>{t.pre}</dt><dd>{list(pre)}</dd>
          <dt>{t.co}</dt><dd>{list(co)}</dd>
          {syllabus?.lastEdit && (<><dt>{t.lastEdit}</dt><dd>{formatDate(syllabus.lastEdit, lang)}</dd></>)}
        </dl>

        {options?.length > 0 && (
          <Section title={t.options}>
            <ul>
              {options.map(({ line, elective }) => (
                <li key={elective.id}>
                  <strong>{line.name}:</strong> {elective.name}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {!d && <p className="syllabus__pending">{t.pending}</p>}

        {d?.description?.length > 0 && (
          <Section title={t.description}>
            {d.description.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          </Section>
        )}

        {d?.objectives?.length > 0 && (
          <Section title={t.objectives}>
            <ol>{d.objectives.map((o) => <li key={o}>{o}</li>)}</ol>
          </Section>
        )}

        {d?.specificObjectives?.length > 0 && (
          <Section title={t.specific}>
            <ol>{d.specificObjectives.map((o) => <li key={o}>{o}</li>)}</ol>
          </Section>
        )}

        {d?.units?.length > 0 && (
          <Section title={t.content}>
            {d.units.map((u) => (
              <div className="syllabus__unit" key={u.title}>
                <h5>{u.title}</h5>
                <ul>{u.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
              </div>
            ))}
          </Section>
        )}

        {d?.methodology?.length > 0 && (
          <Section title={t.methodology}>
            {d.methodology.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          </Section>
        )}

        {hours && (
          <Section title={t.hoursTitle}>
            <table className="syllabus__hours">
              <tbody>
                {Object.entries(t.hourLabels).map(([key, label]) => (
                  <tr key={key}>
                    <td>{label}</td>
                    <td>{hours[key] ?? 0} {t.hoursWord}</td>
                  </tr>
                ))}
                <tr>
                  <th>{t.total}</th>
                  <th>{totalHours} {t.hoursWord} ({course.credits} {t.credits.toLowerCase()})</th>
                </tr>
              </tbody>
            </table>
          </Section>
        )}

        {d?.evaluation && (
          <Section title={t.evaluation}>
            <p>{d.evaluation}</p>
          </Section>
        )}

        {d?.bibliography?.length > 0 && (
          <Section title={t.bibliography}>
            <ol>{d.bibliography.map((b) => <li key={b}>{b}</li>)}</ol>
          </Section>
        )}
      </div>
    </aside>
  )
}