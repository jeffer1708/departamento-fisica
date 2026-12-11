import { useT } from '../context/LanguageContext.jsx'
import { LINES, resolveRequirements } from '../data/electivas.js'
import { panelForElective } from '../data/panels.js'
import { scrollToId } from '../utils/scroll.js'

const ROMAN = ['I', 'II', 'III', 'IV']

const TEXT = {
  es: {
    title: 'Electivas: ',
    slot: 'Electiva',
    req: 'Requisitos',
    none: 'Ninguno',
    tbd: 'Por definir',
    highlight: 'Opciones para',
    showAll: 'Mostrar todas',
    backToMap: '↑ Volver a la malla',
  },
  en: {
    title: 'Electives by specialization track',
    slot: 'Elective',
    req: 'Requirements',
    none: 'None',
    tbd: 'To be defined',
    highlight: 'Options for',
    showAll: 'Show all',
    backToMap: '↑ Back to the curriculum map',
  },
}

export default function ElectivasPerfiles({ onOpenPanel, activeSlot, onSlotChange }) {
  const t = useT(TEXT)

  const requirements = (line, elective) => {
    const reqs = resolveRequirements(line, elective)
    if (reqs === null) return t.tbd
    if (!reqs.length) return t.none
    return reqs.map((r) => (r.slot ? `${t.slot} ${ROMAN[r.slot - 1]}` : r.name)).join(' · ')
  }

  const handleSelectElective = (event, line, lineIndex, elective) => {
    const btnEl = event.currentTarget
    const btnRect = btnEl.getBoundingClientRect()
    const container = btnEl.closest('.profiles')

    let side
    if (container) {
      const cRect = container.getBoundingClientRect()
      const btnCenter = btnRect.left + btnRect.width / 2
      const containerCenter = cRect.left + cRect.width / 2
      side = btnCenter < containerCenter ? 'right' : 'left'
    } else {
      side = lineIndex < LINES.length / 2 ? 'right' : 'left'
    }

    onOpenPanel({
      ...panelForElective(line, elective),
      side,
      context: 'elective',
      anchorTop: btnRect.top,
      anchorHeight: btnRect.height,
    })
  }

  return (
    <section className="electivas" id="electivas-perfiles" aria-labelledby="electivas-title">
      <h2 id="electivas-title">{t.title}</h2>
      <p className="electivas__intro">{t.intro}</p>

      {activeSlot && (
        <p className="electivas__filter" role="status">
          <span>{t.highlight} {t.slot} {ROMAN[activeSlot - 1]}</span>
          <button type="button" onClick={() => onSlotChange(null)}>{t.showAll}</button>
          <button type="button" onClick={() => scrollToId('malla-curricular')}>{t.backToMap}</button>
        </p>
      )}

      <div className="profiles">
        {LINES.map((line, lineIndex) => (
          <article
            className={`profile${activeSlot && !line.electives.some((e) => e.slot === activeSlot) ? ' is-dim' : ''}`}
            key={line.key}
          >
            <h3>
              <span className="profile__n">{line.n}</span>
              {line.name}
            </h3>
            <ul>
              {line.electives.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    className={`elective${e.slot === activeSlot ? ' is-slot' : ''}`}
                    onClick={(ev) => handleSelectElective(ev, line, lineIndex, e)}
                  >
                    <span className="elective__slot">{t.slot} {ROMAN[e.slot - 1]}</span>
                    <span className="elective__name">{e.name}</span>
                    <span className="elective__req">{t.req}: {requirements(line, e)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}