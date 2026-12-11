import { Link, NavLink } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { NAV } from '../data/navigation.js'

const LABELS = {
  es: {
    faculty: 'Facultad de Ciencias Exactas, Naturales y de la Educación',
    department: 'Departamento de Física',
    program: 'Ingeniería Física',
    navLabel: 'Navegación principal',
    langLabel: 'Idioma',
  },
  en: {
    faculty: 'Faculty of Exact and Natural Sciences and Education',
    department: 'Department of Physics',
    program: 'Engineering Physics',
    navLabel: 'Main navigation',
    langLabel: 'Language',
  },
}

const LANGUAGES = [
  { code: 'es', name: 'Español', Flag: FlagColombia },
  { code: 'en', name: 'English', Flag: FlagUSA },
]

function FlagColombia() {
  return (
    <svg className="flag" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="8" y="0" fill="#FCD116" />
      <rect width="24" height="4" y="8" fill="#003893" />
      <rect width="24" height="4" y="12" fill="#CE1126" />
    </svg>
  )
}

function FlagUSA() {
  const stripe = 16 / 13
  return (
    <svg className="flag" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} width="24" height={stripe} y={i * 2 * stripe} fill="#B22234" />
      ))}
      <rect width="10" height={7 * stripe} fill="#3C3B6E" />
    </svg>
  )
}

export default function Header() {
  const { lang, setLang } = useLanguage()
  const t = LABELS[lang]

  return (
    <header className="header">
      <div className="header__lang" role="group" aria-label={t.langLabel}>
        {LANGUAGES.map(({ code, name, Flag }) => (
          <button
            key={code}
            type="button"
            className="lang-btn"
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
          >
            <Flag />
            {name}
          </button>
        ))}
      </div>

      <div className="header__inner">
        <Link className="header__logo" to="/" aria-label={t.department}>
          <img
            src={`${import.meta.env.BASE_URL}escudo.svg`}
            alt=""
            width="72"
            height="86"
          />
        </Link>

        <div className="header__titles">
          <p className="header__faculty">{t.faculty}</p>
          <p className="header__department">{t.department}</p>
          <p className="header__program">{t.program}</p>
        </div>

        <nav className="nav" aria-label={t.navLabel}>
          <ul className="nav__list">
            {NAV.map(({ path, ...names }) => (
              <li key={path}>
                <NavLink to={path}>{names[lang]}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
