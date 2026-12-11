
import { useEffect, useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import { useT } from '../context/LanguageContext.jsx'
import { img } from '../utils/images.js'

const TEXT = {
  es: {
    title: 'Grupos de investigación',
    intro: 'Los grupos de investigación reúnen docentes, estudiantes e investigadores que trabajan en la generación de conocimiento y el desarrollo de soluciones científicas y tecnológicas. Sus proyectos conectan la física con los materiales, la óptica, la instrumentación, la industria y las necesidades de la región.',
    breadcrumbHome: 'Inicio',
    breadcrumbSection: 'Investigación',
    breadcrumbCurrent: 'Grupos de investigación',
    faculty: 'Facultad',
    mentor: 'Coordinador',
    email: 'Correo electrónico',
    location: 'Ubicación',
    locationValue: 'Popayán, Cauca, Colombia',
    start: 'Inicio de actividades',
    area: 'Área de conocimiento',
    objective: 'Enfoque y objetivos',
    lines: 'Líneas de investigación',
    members: 'Integrantes',
    more: 'Consultar perfil en GrupLAC',
    searchPlaceholder: 'Escriba el nombre o una palabra clave',
    allAreas: 'Todas las áreas',
    physicalArea: 'Ciencias físicas',
    engineeringArea: 'Ingeniería y tecnología',
    viewDetails: 'Ver información',
    hideDetails: 'Volver',
    results: 'grupos encontrados',
    empty: 'No se encontraron grupos de investigación.',
    note: 'La información se presenta con fines académicos e institucionales. Algunos datos pueden cambiar.'
  },

  en: {
    title: 'Research Groups',
    intro: 'Research groups bring together professors, students and researchers who work to generate knowledge and develop scientific and technological solutions. Their projects connect physics with materials, optics, instrumentation, industry and regional needs.',
    breadcrumbHome: 'Home',
    breadcrumbSection: 'Research',
    breadcrumbCurrent: 'Research groups',
    faculty: 'Faculty',
    facultyValue: 'Faculty of Natural, Exact and Educational Sciences',
    mentor: 'Coordinator',
    email: 'Email',
    location: 'Location',
    locationValue: 'Popayán, Cauca, Colombia',
    start: 'Activities began',
    area: 'Research area',
    objective: 'Focus and objectives',
    lines: 'Research lines',
    members: 'Members',
    more: 'View GrupLAC profile',
    searchPlaceholder: 'Enter a name or keyword',
    allAreas: 'All areas',
    physicalArea: 'Physical sciences',
    engineeringArea: 'Engineering and technology',
    viewDetails: 'View information',
    hideDetails: 'Back',
    results: 'groups found',
    empty: 'No research groups were found.',
    note: 'This information is presented for academic and institutional purposes. Some details may change.'
  }
}

const GROUPS = [
  {
    image: 'investigacion/cytemac.jpg',
    acronym: 'CYTEMAC',
    name: {
      es: 'Ciencia y Tecnología de los Materiales Cerámicos',
      en: 'Science and Technology of Ceramic Materials'
    },
    start: '1992',
    mentor: 'Claudia Fernanda Villaquirán Raigoza',
    email: 'sgaona@unicauca.edu.co',
    area: {
      es: 'Ingeniería de materiales y ciencia de materiales cerámicos',
      en: 'Materials engineering and ceramic materials science'
    },
    objective: {
      es: 'Investiga la fabricación, síntesis y caracterización de materiales cerámicos. Estudia la relación entre su composición, procesamiento y propiedades físicas para desarrollar materiales con aplicaciones tecnológicas.',
      en: 'Researches the fabrication, synthesis and characterization of ceramic materials. It studies the relationship between composition, processing and physical properties to develop materials for technological applications.'
    },
    lines: {
      es: [
        'Biomateriales.',
        'Materiales electrocerámicos.',
        'Recubrimientos cerámicos e híbridos.',
        'Síntesis y procesamiento cerámico.'
      ],
      en: [
        'Biomaterials.',
        'Electroceramic materials.',
        'Ceramic and hybrid coatings.',
        'Ceramic synthesis and processing.'
      ]
    },
    members: {
      es: 'Claudia Fernanda Villaquirán, Sonia Gaona y Jorge Enrique Rodríguez Páez, entre otros investigadores.',
      en: 'Claudia Fernanda Villaquirán, Sonia Gaona and Jorge Enrique Rodríguez Páez, among other researchers.'
    },
    url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000008155'
  },

  {
    image: 'investigacion/gol.jpg',
    acronym: 'GOL',
    name: {
      es: 'Óptica y Láser',
      en: 'Optics and Laser'
    },
    start: '1987',
    mentor: 'Mario Milver Patiño Velasco',
    email: 'optica@unicauca.edu.co',
    area: {
      es: 'Ciencias físicas — Óptica',
      en: 'Physical sciences — Optics'
    },
    objective: {
      es: 'Desarrolla técnicas ópticas y aplicaciones láser para el análisis de imágenes, mediciones, sistemas de visión y diferentes aplicaciones científicas y tecnológicas.',
      en: 'Develops optical techniques and laser applications for image analysis, measurements, vision systems and different scientific and technological applications.'
    },
    lines: {
      es: [
        'Espectroscopia LIDAR.',
        'Láser y aplicaciones.',
        'Metrología óptica.',
        'Procesamiento óptico-digital de imágenes.',
        'Percepción remota.',
        'Telecomunicaciones ópticas.',
        'Óptica biomédica.'
      ],
      en: [
        'LIDAR spectroscopy.',
        'Laser technology and applications.',
        'Optical metrology.',
        'Optical and digital image processing.',
        'Remote sensing.',
        'Optical telecommunications.',
        'Biomedical optics.'
      ]
    },
    members: {
      es: 'Mario Milver Patiño, Leonairo Pencue y Luis Echeverri, entre otros investigadores.',
      en: 'Mario Milver Patiño, Leonairo Pencue and Luis Echeverri, among other researchers.'
    },
    url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000008151'
  },

  {
    image: 'investigacion/senuma.jpg',
    acronym: 'SENUMA',
    name: {
      es: 'Semiconductores y Nuevos Materiales',
      en: 'Semiconductors and New Materials'
    },
    start: '1999',
    mentor: 'Servio Tulio Pérez Merchancano',
    email: 'sperez@unicauca.edu.co',
    area: {
      es: 'Ciencias físicas — Física de la materia condensada',
      en: 'Physical sciences — Condensed matter physics'
    },
    objective: {
      es: 'Estudia las propiedades físicas de semiconductores, materiales magnéticos y nuevos materiales mediante métodos teóricos y computacionales. Su trabajo contribuye al conocimiento de materiales con potencial tecnológico.',
      en: 'Studies the physical properties of semiconductors, magnetic materials and new materials through theoretical and computational methods. Its work contributes to the understanding of materials with technological potential.'
    },
    lines: {
      es: [
        'Física atómica y molecular.',
        'Física matemática.',
        'Física computacional.',
        'Computación e información cuántica.',
        'Física teórica y aplicada del estado sólido.'
      ],
      en: [
        'Atomic and molecular physics.',
        'Mathematical physics.',
        'Computational physics.',
        'Quantum computing and information.',
        'Theoretical and applied solid-state physics.'
      ]
    },
    members: {
      es: 'Servio Tulio Pérez, Luz Elena Bolívar y Pablo Javier Salazar, entre otros investigadores.',
      en: 'Servio Tulio Pérez, Luz Elena Bolívar and Pablo Javier Salazar, among other researchers.'
    },
    url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000002119'
  },

  {
    image: 'investigacion/fisbatem.jpg',
    acronym: 'FISBATEM',
    name: {
      es: 'Física de Bajas Temperaturas',
      en: 'Low Temperature Physics'
    },
    start: '2000',
    mentor: 'Gilberto Bolaños Pantoja',
    email: 'gbolanos@unicauca.edu.co',
    area: {
      es: 'Ciencias físicas — Física de materiales',
      en: 'Physical sciences — Materials physics'
    },
    objective: {
      es: 'Investiga las propiedades eléctricas, térmicas, magnéticas y ópticas de materiales, especialmente películas delgadas, superconductores y semiconductores. También estudia su fabricación y caracterización.',
      en: 'Investigates the electrical, thermal, magnetic and optical properties of materials, especially thin films, superconductors and semiconductors. It also studies their fabrication and characterization.'
    },
    lines: {
      es: [
        'Fabricación y caracterización de películas delgadas.',
        'Recubrimientos duros.',
        'Materiales multiferroicos.',
        'Diseño y fabricación de microdispositivos.',
        'Materiales con magnetorresistencia.',
        'Biosensores.'
      ],
      en: [
        'Fabrication and characterization of thin films.',
        'Hard coatings.',
        'Multiferroic materials.',
        'Design and fabrication of microdevices.',
        'Magnetoresistive materials.',
        'Biosensors.'
      ]
    },
    members: {
      es: 'Gilberto Bolaños, Carlos Rincón y Jorge Washington, entre otros investigadores.',
      en: 'Gilberto Bolaños, Carlos Rincón and Jorge Washington, among other researchers.'
    },
    url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000002126'
  },

  {
    image: 'investigacion/sidico.jpg',
    acronym: 'SIDICO',
    name: {
      es: 'Sistemas Dinámicos, Instrumentación y Control',
      en: 'Dynamic Systems, Instrumentation and Control'
    },
    start: '2009',
    mentor: 'German Arturo Bacca Bastidas',
    email: 'gbacca@unicauca.edu.co',
    area: {
      es: 'Ingeniería y tecnología — Ingeniería eléctrica y electrónica',
      en: 'Engineering and technology — Electrical and electronic engineering'
    },
    objective: {
      es: 'Trabaja en el modelado, simulación y control de sistemas dinámicos, instrumentación electrónica y automatización de procesos. Desarrolla soluciones aplicadas a problemas de ingeniería e industria.',
      en: 'Works on modelling, simulation and control of dynamic systems, electronic instrumentation and process automation. It develops solutions for engineering and industrial problems.'
    },
    lines: {
      es: [
        'Procesamiento digital de señales e imágenes.',
        'Automatización de procesos industriales.',
        'Energías renovables.',
        'Instrumentación industrial.',
        'Modelado y simulación de sistemas dinámicos.',
        'Ingeniería biomédica.'
      ],
      en: [
        'Digital signal and image processing.',
        'Industrial process automation.',
        'Renewable energy.',
        'Industrial instrumentation.',
        'Modelling and simulation of dynamic systems.',
        'Biomedical engineering.'
      ]
    },
    members: {
      es: 'German Arturo Bacca, Diego Alberto Bravo y Rubiel Vargas Cañas, entre otros investigadores.',
      en: 'German Arturo Bacca, Diego Alberto Bravo and Rubiel Vargas Cañas, among other researchers.'
    },
    url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000010009'
  },

  {
    image: 'investigacion/gimpro.jpg',
    acronym: 'GIMPRO',
    name: {
      es: 'Ingeniería Metalúrgica, Minería y Procesos',
      en: 'Metallurgical Engineering, Mining and Processes'
    },
    start: '2014',
    mentor: 'Willfrand Pérez Urbano',
    email: 'wiperez@unicauca.edu.co',
    area: {
      es: 'Ingeniería y tecnología — Ingeniería de materiales y procesos metalúrgicos',
      en: 'Engineering and technology — Materials engineering and metallurgical processes'
    },
    objective: {
      es: 'Desarrolla investigaciones en minería, metalurgia y procesamiento de minerales. Busca mejorar los procesos de extracción y transformación, considerando la eficiencia y sostenibilidad de las actividades industriales.',
      en: 'Conducts research in mining, metallurgy and mineral processing. It seeks to improve extraction and transformation processes, considering the efficiency and sustainability of industrial activities.'
    },
    lines: {
      es: [
        'Metalurgia extractiva.',
        'Procesamiento de minerales industriales.',
        'Corrosión.',
        'Tratamientos térmicos.',
        'Mineralogía.',
        'Remediación ambiental.'
      ],
      en: [
        'Extractive metallurgy.',
        'Industrial mineral processing.',
        'Corrosion.',
        'Heat treatments.',
        'Mineralogy.',
        'Environmental remediation.'
      ]
    },
    members: {
      es: 'Willfrand Pérez Urbano y Modesto Fajardo Ruiz, entre otros investigadores.',
      en: 'Willfrand Pérez Urbano and Modesto Fajardo Ruiz, among other researchers.'
    },
    url: 'https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000015932'
  }
]

// TARJETA GIRATORIA
function GroupCard({ group, language, t }) {
  const [flipped, setFlipped] = useState(false)

  // Al mostrar los detalles, vuelve automáticamente al frente después de 5 segundos.
  // El temporizador solo se activa cuando el usuario pulsa «Ver información».
  useEffect(() => {
    if (!flipped) return

    const timer = setTimeout(() => {
      setFlipped(false)
    }, 13000)

    return () => clearTimeout(timer)
  }, [flipped])

  return (
    <article className={`research-card ${flipped ? 'is-flipped' : ''}`}>
      <div className="research-card-inner">

        {/* FRENTE */}
        <div className="research-card-face research-card-front">
          <img
            className="research-image"
            src={img(group.image)}
            alt={`Grupo ${group.acronym}`}
          />

          <div className="research-card-heading">
            <span className="research-tag">
              {group.acronym}
            </span>

            <h2>{group.name[language]}</h2>

            <p>
              <strong>{t.mentor}:</strong>
              <br />
              {group.mentor}
            </p>

            <p>
              <strong>{t.start}:</strong> {group.start}
            </p>

            <p>
              <strong>{t.area}:</strong>
              <br />
              {group.area[language]}
            </p>
          </div>

          <button
            type="button"
            className="research-flip-button"
            onClick={() => setFlipped(true)}
          >
            {t.viewDetails} ↻
          </button>
        </div>

        {/* REVERSO */}
        <div className="research-card-face research-card-back">
          <div className="research-back-header">
            <span className="research-tag">
              {group.acronym}
            </span>

            <h2>{group.name[language]}</h2>
          </div>

          <div className="research-details-content">

            <h3>{t.objective}</h3>
            <p>{group.objective[language]}</p>

            <h3>{t.lines}</h3>

            <ul>
              {group.lines[language].map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <h3>{t.members}</h3>
            <p>{group.members[language]}</p>

            <h3>{t.email}</h3>
            <p>
              <a href={`mailto:${group.email}`}>
                {group.email}
              </a>
            </p>

            <h3>{t.location}</h3>
            <p>{t.locationValue}</p>

            <h3>{t.faculty}</h3>
            <p>
              {t.facultyValue}
            </p>

            <a
              className="research-link"
              href={group.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.more} ↗
            </a>
          </div>

          <button
            type="button"
            className="research-flip-button research-back-button"
            onClick={() => setFlipped(false)}
          >
            ↶ {t.hideDetails}
          </button>
        </div>

      </div>
    </article>
  )
}

// PÁGINA PRINCIPAL
export default function Investigacion() {
  const t = useT(TEXT)
  const language = t.title === TEXT.en.title ? 'en' : 'es'

  const [search, setSearch] = useState('')
  const [area, setArea] = useState('all')

  const filteredGroups = GROUPS.filter((group) => {
    const searchText = search.toLowerCase().trim()

    const matchesSearch = [
      group.acronym,
      group.name[language],
      group.mentor,
      group.email,
      group.area[language],
      group.objective[language]
    ].some((value) =>
      value.toLowerCase().includes(searchText)
    )

    const areaText = group.area[language].toLowerCase()

    const matchesArea =
      area === 'all' ||
      (area === 'physical' &&
        areaText.includes(
          language === 'es' ? 'ciencias físicas' : 'physical sciences'
        )) ||
      (area === 'engineering' &&
        areaText.includes(
          language === 'es' ? 'ingeniería' : 'engineering'
        ))

    return matchesSearch && matchesArea
  })

  return (
    <PageShell title="" intro="">
      <main className="research-directory">

        {/* ENCABEZADO */}
        <header className="research-header">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </header>

        {/* DIRECTORIO Y FILTROS */}
        <section className="research-directory-section">

          <h2>
            {language === 'es'
              ? 'Grupos de investigación Unicauca'
              : 'Unicauca Research Groups'}
          </h2>

          <div className="research-filters">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
            />

            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              aria-label={t.allAreas}
            >
              <option value="all">{t.allAreas}</option>
              <option value="physical">{t.physicalArea}</option>
              <option value="engineering">{t.engineeringArea}</option>
            </select>
          </div>

          <p className="research-results">
            {filteredGroups.length} {t.results}
          </p>

          {/* LISTADO DE GRUPOS */}
          <div className="research-list">
            {filteredGroups.length > 0 ? (
              filteredGroups.map((group) => (
                <GroupCard
                  key={group.acronym}
                  group={group}
                  language={language}
                  t={t}
                />
              ))
            ) : (
              <p className="research-empty">
                {t.empty}
              </p>
            )}
          </div>
        </section>

        <p className="research-note">{t.note}</p>
      </main>

      {/* ESTILOS */}
      <style>{`
        /* Quita el marco del contenedor de PageShell que queda detrás del contenido */
        *:has(> .research-directory) {
          border: 0 !important;
          outline: 0 !important;
          box-shadow: none !important;
          border-radius: 0 !important;
          background-color: transparent !important;
        }

        .research-directory {
          /* Rompe el ancho máximo del contenedor de PageShell */
          position: relative;
          width: calc(100vw - 32px);
          max-width: none;
          margin-top: -75px;
          margin-bottom: 60px;
          margin-left: calc(50% - 50vw + 16px);
          margin-right: 0;
          padding-left: 28px;
          padding-right: 28px;
          color: #29243b;
          box-sizing: border-box;
        }

        /* ENCABEZADO */
        .research-header {
          padding: 6px 0 24px;
          margin-bottom: 30px;
          border-bottom: 2px solid #633ba5;
        }

        .research-header h1 {
          margin: 0 0 18px;
          font-size: clamp(28px, 4vw, 48px);
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: none;
          background: linear-gradient(
            90deg,
            #ffffff 0%,
            #ffffff 34%,
            #eadcff 55%,
            #c18aff 78%,
            #9145e8 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }

        .research-header p {
          max-width: 1100px;
          color: #e8e2f3;
          font-size: 18px;
          line-height: 1.75;
        }

        /* TÍTULO DEL DIRECTORIO */
        .research-directory-section > h2 {
          margin-bottom: 22px;
          color: #30264a;
          font-size: 24px;
        }

        /* BUSCADOR Y FILTRO */
        .research-filters {
          display: grid;
          grid-template-columns: 1fr 260px;
          gap: 14px;
          margin-bottom: 15px;
        }

        .research-filters input,
        .research-filters select {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
          padding: 13px 15px;
          border: 1px solid #d8d3e2;
          border-radius: 5px;
          background: #fff;
          color: #333;
          font-size: 15px;
        }

        .research-filters input:focus,
        .research-filters select:focus {
          outline: 2px solid #8060bb;
          outline-offset: 1px;
        }

        .research-results {
          margin: 12px 0 20px;
          color: #777;
          font-size: 13px;
        }

        /* DISTRIBUCIÓN DE TARJETAS */
        .research-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }

        /* TARJETA GIRATORIA */
        .research-card {
          height: 480px;
          min-width: 0;
          perspective: 1200px;
          transition: transform 0.25s ease;
        }

        /* RESALTADO SUAVE AL PASAR EL CURSOR */
        @media (hover: hover) and (pointer: fine) {
          .research-card:hover {
            transform: translateY(-6px);
          }

          .research-card:hover .research-card-face {
            border-color: #9b70d6;
            box-shadow: 0 14px 30px rgba(58, 35, 105, .2);
          }

          .research-card:hover .research-image {
            transform: scale(1.025);
          }
        }

        .research-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.75s ease;
        }

        .research-card.is-flipped .research-card-inner {
          transform: rotateY(180deg);
        }

        /* CARAS */
        .research-card-face {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #e1dce9;
          border-radius: 8px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(35, 20, 65, .08);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        /* FRENTE */
        .research-card-front {
          align-items: center;
          padding: 17px;
          box-sizing: border-box;
        }

        .research-image {
          width: 100%;
          height: 165px;
          flex-shrink: 0;
          border-radius: 5px;
          object-fit: cover;
          object-position: center;
          transition: transform 0.35s ease;
        }

        .research-card-heading {
          width: 100%;
          min-width: 0;
          padding-top: 12px;
        }

        .research-tag {
          display: inline-block;
          padding: 5px 10px;
          border-radius: 3px;
          background: #eee8f7;
          color: #583795;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .research-card-heading h2 {
          margin: 8px 0;
          color: #30264a;
          font-size: 22px;
          line-height: 1.3;
        }

        .research-card-heading p {
          margin: 6px 0;
          color: #111111;
          font-size: 15.5px;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }

        /* REVERSO */
        .research-card-back {
          transform: rotateY(180deg);
          padding: 17px;
          box-sizing: border-box;
        }

        .research-back-header {
          flex-shrink: 0;
          padding-bottom: 10px;
          border-bottom: 1px solid #e9e5ef;
        }

        .research-back-header h2 {
          margin: 8px 0 0;
          color: #111111;
          font-size: 21px;
          line-height: 1.35;
        }

        /* CONTENIDO DESPLAZABLE */
        .research-details-content {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 10px 12px 15px 2px;
          color: #111111;
          font-size: 15.5px;
          line-height: 1.6;
          scrollbar-width: thin;
          scrollbar-color: #8060bb #eeeaf4;
        }

        .research-details-content::-webkit-scrollbar {
          width: 7px;
        }

        .research-details-content::-webkit-scrollbar-track {
          background: #eeeaf4;
          border-radius: 10px;
        }

        .research-details-content::-webkit-scrollbar-thumb {
          background: #8060bb;
          border-radius: 10px;
        }

        .research-details-content::-webkit-scrollbar-thumb:hover {
          background: #593995;
        }

        .research-details-content h3 {
          margin: 12px 0 5px;
          color: #111111;
          font-size: 17px;
        }

        .research-details-content p {
          margin: 5px 0;
        }

        .research-details-content ul {
          padding-left: 20px;
        }

        .research-details-content li {
          margin-bottom: 4px;
        }

        .research-details-content a:not(.research-link) {
          color: #111111;
          overflow-wrap: anywhere;
        }

        /* BOTONES */
        .research-flip-button {
          width: 100%;
          flex-shrink: 0;
          margin-top: auto;
          padding: 10px;
          border: none;
          border-radius: 5px;
          background: #593995;
          color: white;
          font-size: 15px;
          font-weight: 600;
          min-height: 42px;
          flex-shrink: 0;
          cursor: pointer;
          transition: background 0.2s;
        }

        .research-flip-button:hover {
          background: #40276f;
        }

        .research-back-button {
          margin-top: 8px;
        }

        .research-link {
          display: inline-block;
          margin: 10px 0;
          padding: 9px 14px;
          border-radius: 4px;
          background: #593995;
          color: white;
          font-size: 14px;
          text-decoration: none;
        }

        .research-link:hover {
          background: #40276f;
        }

        /* SIN RESULTADOS */
        .research-empty {
          grid-column: 1 / -1;
          padding: 30px;
          border: 1px solid #e1dce9;
          color: #777;
          text-align: center;
        }

        .research-note {
          margin-top: 30px;
          color: #888;
          font-size: 12px;
          line-height: 1.6;
          text-align: center;
        }

        /* TABLET */
        @media (max-width: 850px) {
          .research-list {
            grid-template-columns: 1fr;
          }
        }

        /* MÓVIL */
        @media (max-width: 550px) {
          .research-directory {
            width: calc(100vw - 16px);
            max-width: none;
            margin-left: calc(50% - 50vw + 8px);
            padding-left: 12px;
            padding-right: 12px;
          }

          .research-filters {
            grid-template-columns: 1fr;
          }

          .research-card {
            height: 480px;
          }

          .research-image {
            height: 170px;
          }
        }

        /* ACCESIBILIDAD: REDUCIR ANIMACIONES */
        @media (prefers-reduced-motion: reduce) {
          .research-card-inner {
            transition: none;
          }
        }


        /* =========================================================
           MEJORA DE LEGIBILIDAD DEL ENCABEZADO
           Solo aclara los textos sobre el fondo oscuro.
        ========================================================= */
        .research-directory {
          color: #f5f2ff;
          opacity: 1;
        }

        .research-header span {
          color: #c69aff;
        }

        .research-header h1 {
          color: #ffffff;
          opacity: 1;
        }

        .research-header p {
          color: #e2deed;
          opacity: 1;
        }

        .research-directory-section > h2 {
          color: #ffffff;
          opacity: 1;
        }

        .research-results {
          color: #d0c9df;
        }

        .research-note {
          color: #c0b8d1;
        }

        .research-empty {
          color: #e2deed;
        }

      `}</style>
    </PageShell>
  )
}
