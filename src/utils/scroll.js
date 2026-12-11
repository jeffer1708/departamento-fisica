// Desplazamiento suave a un elemento por su id (respeta "reducir movimiento").
// Se usa scrollIntoView y no enlaces #ancla porque HashRouter ya usa el hash para las rutas.
export function scrollToId(id) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
