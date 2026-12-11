import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import ParticleBackground from './ParticleBackground.jsx'

// Rutas que usan todo el ancho de la pantalla (la malla curricular es muy ancha).
const WIDE_ROUTES = ['/plan-de-estudios']

export default function Layout() {
  const { pathname } = useLocation()

  // Al cambiar de página, vuelve al inicio del contenido.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <ParticleBackground />
      <Header />
      <main
        className={`main${WIDE_ROUTES.includes(pathname) ? ' main--wide' : ''}`}
        data-page={pathname}
      >
        <Outlet />
      </main>
    </>
  )
}
