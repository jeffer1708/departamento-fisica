import { useEffect } from 'react'

// Contenedor común de las páginas internas: título, introducción y contenido.
export default function PageShell({ title, intro, ancha = false, children }) {
  useEffect(() => {
    document.title = `${title} · Departamento de Física`
  }, [title])

  return (
    <section className={`page${ancha ? ' page--ancha' : ''}`}>
      <h1>{title}</h1>
      {intro && <p className="page__intro">{intro}</p>}
      {children}
    </section>
  )
}
