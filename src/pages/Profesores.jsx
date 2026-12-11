import { useEffect, useMemo, useRef, useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import { useLanguage, useT } from '../context/LanguageContext.jsx'
import { PROFESORES } from '../data/profesores.js'
import { img } from '../utils/images.js'
import './Profesores.css'

const TEXT = {
  es: {
    title: 'Profesores',
    intro: 'Directorio de profesores del departamento y sus áreas de trabajo.',
    photo: 'Foto',
    photoOf: 'Foto de',
    level: 'Nivel de estudios',
    email: 'Correo',
    office: 'Oficina',
    line: 'Línea de investigación',
    cvlac: 'Ver CvLAC',
    noCvlac: 'CvLAC no disponible',
    anterior: 'anterior',
    siguiente: 'siguiente',
    buscar: 'Buscar profesor por nombre',
    sinResultados: 'No se encontraron profesores con ese nombre.',
    de: 'de',
    more: 'más',
    less: 'Ver menos',
  },
  en: {
    title: 'Faculty',
    intro: 'Directory of department faculty and their areas of work.',
    photo: 'Photo',
    photoOf: 'Photo of',
    level: 'Education level',
    email: 'Email',
    office: 'Office',
    line: 'Research line',
    cvlac: 'View CvLAC',
    noCvlac: 'CvLAC not available',
    anterior: 'previous',
    siguiente: 'next',
    buscar: 'Search faculty by name',
    sinResultados: 'No faculty members match that name.',
    de: 'of',
    more: 'more',
    less: 'Show less',
  },
}


const texto = (valor, lang) =>
  valor !== null && typeof valor === 'object' ? valor[lang] : valor

const aLista = (valor, lang) => {
  if (valor === null || valor === undefined) return []
  const items = Array.isArray(valor) ? valor : [valor]
  return items.map((i) => texto(i, lang)).filter(Boolean)
}

// Cuántas líneas de investigación se ven antes de pulsar "+N más".
const MAX_LINEAS = 1

// Tiempo entre avances automáticos (milisegundos).
const INTERVALO = 3000

// Quita tildes y mayúsculas para que "Mónica" coincida con "monica".
const normalizar = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

// Permite cortar el correo solo después de la arroba (evita que quede una letra sola).
function Correo({ correo }) {
  const [usuario, dominio] = correo.split('@')
  return (
    <a href={`mailto:${correo}`}>
      {usuario}@<wbr />
      {dominio}
    </a>
  )
}

// Líneas de investigación: una sola se muestra como texto; varias, como etiquetas con "+N más".
function Lineas({ valor, lang, t }) {
  const [abierta, setAbierta] = useState(false)
  const items = aLista(valor, lang)

  if (items.length <= 1) return <dd>{items[0] ?? '—'}</dd>

  const ocultas = items.length - MAX_LINEAS
  const visibles = abierta ? items : items.slice(0, MAX_LINEAS)

  return (
    <dd>
      <ul className="prof__lineas">
        {visibles.map((linea) => (
          <li key={linea} className="prof__linea">
            {linea}
          </li>
        ))}
        {ocultas > 0 && (
          <li>
            <button
              type="button"
              className="prof__mas"
              onClick={() => setAbierta((a) => !a)}
              aria-expanded={abierta}
            >
              {abierta ? t.less : `+${ocultas} ${t.more}`}
            </button>
          </li>
        )}
      </ul>
    </dd>
  )
}

function Flecha({ atras }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d={atras ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Profesores() {
  const t = useT(TEXT)
  const { lang } = useLanguage()
  const pista = useRef(null)
  const pausa = useRef(false)
  const [busqueda, setBusqueda] = useState('')
  const [puedeAtras, setPuedeAtras] = useState(false)
  const [puedeAdelante, setPuedeAdelante] = useState(true)
  const [rango, setRango] = useState({ desde: 1, hasta: 1 })

  const lista = useMemo(() => {
    const q = normalizar(busqueda.trim())
    if (!q) return PROFESORES
    return PROFESORES.filter((p) => normalizar(p.nombre).includes(q))
  }, [busqueda])

  const total = lista.length

  const actualizar = () => {
    const el = pista.current
    if (!el) return
    setPuedeAtras(el.scrollLeft > 4)
    setPuedeAdelante(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)

    const tarjeta = el.querySelector('li')
    if (!tarjeta) {
      setRango({ desde: 0, hasta: 0 })
      return
    }
    const separacion = parseFloat(getComputedStyle(el).columnGap) || 0
    const paso = tarjeta.offsetWidth + separacion
    const visibles = Math.max(1, Math.round((el.clientWidth + separacion) / paso))
    const desde = Math.min(total, Math.round(el.scrollLeft / paso) + 1)
    setRango({ desde, hasta: Math.min(total, desde + visibles - 1) })
  }

  // Al buscar, vuelve al inicio y recalcula el contador y las flechas.
  useEffect(() => {
    if (pista.current) pista.current.scrollLeft = 0
    actualizar()
    window.addEventListener('resize', actualizar)
    return () => window.removeEventListener('resize', actualizar)
  }, [lista])

  // Avanza o retrocede una tarjeta por clic.
  const mover = (direccion) => {
    const el = pista.current
    const tarjeta = el?.querySelector('li')
    if (!el || !tarjeta) return
    const separacion = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direccion * (tarjeta.offsetWidth + separacion), behavior: 'smooth' })
  }

  // Avance automático cada 3 s. Se pausa al pasar el mouse, al tocar o mientras se busca.
  useEffect(() => {
    if (busqueda.trim()) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      const el = pista.current
      if (!el || pausa.current || document.hidden) return
      if (el.scrollWidth <= el.clientWidth + 4) return
      const alFinal = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      if (alFinal) el.scrollTo({ left: 0, behavior: 'smooth' })
      else mover(1)
    }, INTERVALO)
    return () => clearInterval(id)
  }, [lista, busqueda])

  return (
    <PageShell title={t.title} intro={t.intro} ancha>
      <div className="prof-buscador">
        <input
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder={t.buscar}
          aria-label={t.buscar}
        />
      </div>

      {total === 0 ? (
        <p className="prof-vacio">{t.sinResultados}</p>
      ) : (
        <>
          <div
            className="prof-carrusel"
            onMouseEnter={() => (pausa.current = true)}
            onMouseLeave={() => (pausa.current = false)}
            onTouchStart={() => (pausa.current = true)}
            onTouchEnd={() => setTimeout(() => (pausa.current = false), 8000)}
          >
            <button
              type="button"
              className="prof-flecha"
              onClick={() => mover(-1)}
              disabled={!puedeAtras}
              aria-label={`${t.title}: ${t.anterior}`}
            >
              <Flecha atras />
            </button>

            <ul className="prof-pista" ref={pista} onScroll={actualizar}>
              {lista.map((p) => (
                <li key={p.id} className="prof">
                  {p.foto ? (
                    <img
                      className="prof__foto"
                      src={img(`profesores/${p.foto}`)}
                      alt={`${t.photoOf} ${p.nombre}`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="prof__foto prof__foto--vacia" role="img" aria-label={`${t.photoOf} ${p.nombre}`}>
                      {t.photo}
                    </div>
                  )}
                  <div className="prof__cuerpo">
                    <h2>{p.nombre}</h2>
                    {p.cargo && <p className="prof__cargo">{texto(p.cargo, lang)}</p>}
                    <dl>
                      {/* Nivel de estudios y correo: solo el dato, sin etiqueta */}
                      <dd className="prof__sola" title={t.level}>
                        {p.nivelEstudios[lang]}
                      </dd>

                      {p.correo && (
                        <dd className="prof__sola prof__correo" title={t.email}>
                          <Correo correo={p.correo} />
                        </dd>
                      )}

                      {/* Oficina y línea de investigación: con etiqueta, como antes */}
                      <dt>{t.office}</dt>
                      <dd>{texto(p.oficina, lang)}</dd>

                      <dt>{t.line}</dt>
                      <Lineas valor={p.lineaInvestigacion} lang={lang} t={t} />
                    </dl>
                    <div className="prof__acciones">
                      {p.cvlac ? (
                        <a className="prof__cvlac" href={p.cvlac} target="_blank" rel="noreferrer">
                          {t.cvlac}
                        </a>
                      ) : (
                        <span className="prof__cvlac prof__cvlac--inactivo" aria-disabled="true">
                          {t.noCvlac}
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="prof-flecha"
              onClick={() => mover(1)}
              disabled={!puedeAdelante}
              aria-label={`${t.title}: ${t.siguiente}`}
            >
              <Flecha />
            </button>
          </div>

          <div className="prof-progreso" aria-live="polite">
            <span className="prof-progreso__texto">
              {rango.desde}–{rango.hasta} {t.de} {total}
            </span>
            <span className="prof-progreso__barra" aria-hidden="true">
              <span
                className="prof-progreso__relleno"
                style={{
                  left: `${((rango.desde - 1) / total) * 100}%`,
                  width: `${((rango.hasta - rango.desde + 1) / total) * 100}%`,
                }}
              />
            </span>
          </div>
        </>
      )}
    </PageShell>
  )
}
