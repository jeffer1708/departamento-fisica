import { useLanguage, useT } from '../../context/LanguageContext.jsx'
import { PROGRAMA } from '../../data/home.js'

const TEXT = {
  es: { label: 'Datos del programa', titulo: 'Título', duracion: 'Duración', modalidad: 'Modalidad', sede: 'Sede' },
  en: { label: 'Program details', titulo: 'Degree', duracion: 'Duration', modalidad: 'Mode', sede: 'Campus' },
}

const svg = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const ICONOS = {
  titulo: (
    <svg {...svg}><rect x="9" y="5" width="30" height="38" rx="2" /><path d="M15 13h18M15 19h18M15 25h10" /><circle cx="31" cy="34" r="4" /></svg>
  ),
  duracion: (
    <svg {...svg}><rect x="6" y="9" width="36" height="32" rx="2" /><path d="M6 17h36M15 5v8M33 5v8M14 25h6M14 32h6M26 25h8" /></svg>
  ),
  modalidad: (
    <svg {...svg}><path d="M6 42h36M10 42V18l14-10 14 10v24M18 42V30h12v12M24 8V3" /><path d="M16 22h4M28 22h4" /></svg>
  ),
  sede: (
    <svg {...svg}><path d="M24 43S9 30 9 19a15 15 0 0 1 30 0c0 11-15 24-15 24z" /><circle cx="24" cy="19" r="5" /></svg>
  ),
}

export default function DatosPrograma() {
  const t = useT(TEXT)
  const { lang } = useLanguage()

  return (
    <dl className="home-datos" aria-label={t.label}>
      {['titulo', 'duracion', 'modalidad', 'sede'].map((clave) => (
        <div key={clave} className="home-dato">
          {ICONOS[clave]}
          <div>
            <dt>{t[clave]}:</dt>
            <dd>{PROGRAMA[clave][lang]}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
