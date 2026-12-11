import { useEffect, useRef, useState } from 'react'
import { useLanguage, useT } from '../../context/LanguageContext.jsx'
import { img } from '../../utils/images.js'

const TEXT = {
  es: { anterior: 'anterior', siguiente: 'siguiente', imagen: 'Imagen', mas: 'Más información' },
  en: { anterior: 'previous', siguiente: 'next', imagen: 'Image', mas: 'More information' },
}

// Tiempo entre avances automáticos (milisegundos).
const INTERVALO = 3000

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

// Fila de imágenes cuadradas grandes con una flecha circular a cada lado.
export default function Carrusel({ id, title, intro, items }) {
  const t = useT(TEXT)
  const { lang } = useLanguage()
  const pista = useRef(null)
  const pausa = useRef(false)
  const [puedeAtras, setPuedeAtras] = useState(false)
  const [puedeAdelante, setPuedeAdelante] = useState(true)

  const actualizar = () => {
    const el = pista.current
    if (!el) return
    setPuedeAtras(el.scrollLeft > 4)
    setPuedeAdelante(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    actualizar()
    window.addEventListener('resize', actualizar)
    return () => window.removeEventListener('resize', actualizar)
  }, [items])

  // Avanza o retrocede una tarjeta por clic.
  const mover = (direccion) => {
    const el = pista.current
    const tarjeta = el?.querySelector('li')
    if (!el || !tarjeta) return
    const separacion = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direccion * (tarjeta.offsetWidth + separacion), behavior: 'smooth' })
  }

  // Avance automático cada 3 s. Se pausa al pasar el mouse o tocar, y al llegar al final vuelve al inicio.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      const el = pista.current
      if (!el || pausa.current || document.hidden) return
      if (el.scrollWidth <= el.clientWidth + 4) return // todo cabe: nada que mover
      const alFinal = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      if (alFinal) el.scrollTo({ left: 0, behavior: 'smooth' })
      else mover(1)
    }, INTERVALO)
    return () => clearInterval(id)
  }, [items])

  return (
    <section className="home-carrusel" aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`}>{title}</h2>
      {intro && <p className="home-carrusel__intro">{intro}</p>}

      <div
        className="home-carrusel__cuerpo"
        onMouseEnter={() => (pausa.current = true)}
        onMouseLeave={() => (pausa.current = false)}
        onTouchStart={() => (pausa.current = true)}
        onTouchEnd={() => setTimeout(() => (pausa.current = false), 8000)}
      >
        <button
          type="button"
          className="home-flecha"
          onClick={() => mover(-1)}
          disabled={!puedeAtras}
          aria-label={`${title}: ${t.anterior}`}
        >
          <Flecha atras />
        </button>

        <ul className="home-pista" ref={pista} onScroll={actualizar}>
          {items.map((item) => {
            const titulo = item.titulo[lang]
            const Marco = item.enlace ? 'a' : 'div'
            return (
              <li key={item.id} className="home-tarjeta">
                <Marco
                  className="home-tarjeta__marco"
                  href={item.enlace || undefined}
                  target={item.enlace ? '_blank' : undefined}
                  rel={item.enlace ? 'noopener noreferrer' : undefined}
                  tabIndex={item.enlace ? undefined : 0}
                >
                  <div className="home-tarjeta__giro">
                    <div className="home-tarjeta__frente">
                      {item.imagen ? (
                        <img src={img(`home/${item.imagen}`)} alt="" loading="lazy" />
                      ) : (
                        <span className="home-tarjeta__vacia">{t.imagen}</span>
                      )}
                      <div className="home-tarjeta__texto">
                        <time>{item.fecha[lang]}</time>
                        <h3>{titulo}</h3>
                      </div>
                    </div>
                    <div className="home-tarjeta__dorso">
                      <p>{item.descripcion ? item.descripcion[lang] : titulo}</p>
                      {item.enlace && <span className="home-tarjeta__mas">{t.mas}</span>}
                    </div>
                  </div>
                </Marco>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          className="home-flecha"
          onClick={() => mover(1)}
          disabled={!puedeAdelante}
          aria-label={`${title}: ${t.siguiente}`}
        >
          <Flecha />
        </button>
      </div>
    </section>
  )
}
