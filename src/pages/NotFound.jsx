import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { useT } from '../context/LanguageContext.jsx'

const TEXT = {
  es: { title: 'Página no encontrada', intro: 'La dirección no existe.', back: 'Volver al inicio' },
  en: { title: 'Page not found', intro: 'This address does not exist.', back: 'Back to home' },
}

export default function NotFound() {
  const t = useT(TEXT)

  return (
    <PageShell title={t.title} intro={t.intro}>
      <Link className="card card--inline" to="/">
        {t.back}
      </Link>
    </PageShell>
  )
}
