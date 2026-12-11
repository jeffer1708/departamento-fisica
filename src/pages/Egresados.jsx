
import PageShell from '../components/PageShell.jsx'
import { useT, useLanguage } from '../context/LanguageContext.jsx'
import { img } from '../utils/images.js'
import './Egresados.css'

import 'leaflet/dist/leaflet.css'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup
} from 'react-leaflet'

// ==========================================
// TEXTOS EN ESPAÑOL E INGLÉS
// ==========================================

const TEXT = {
  es: {
    title: 'Egresados',
    intro: 'Conoce las trayectorias, experiencias y logros de quienes se formaron en el programa de Ingeniería Física de la Universidad del Cauca.',
    sectionTitle: 'Egresados destacados',
    sectionIntro: 'Profesionales que, desde diferentes campos, han llevado sus conocimientos a escenarios académicos, científicos y tecnológicos.',
    graduated: 'Graduación',
    institution: 'Institución o vinculación',
    readMore: 'Consultar historia institucional',
    noYear: 'No disponible',
    noticeTitle: 'Una comunidad que sigue creciendo',
    notice: 'No se encontró una cifra pública consolidada del número total de egresados desde 1995. Para obtener estadísticas oficiales, se recomienda consultar directamente al programa de Ingeniería Física.',
    mapTitle: 'Ubicación de nuestros egresados',
    mapIntro: 'Conoce algunos de los lugares donde nuestros egresados han desarrollado actividades académicas, profesionales y científicas.',
    currentLegend: 'Vinculación o institución reportada',
    historicalLegend: 'Actividad científica o académica histórica',
    mapNote: 'Las ubicaciones representan vinculaciones y actividades documentadas en las fuentes institucionales. No necesariamente indican el lugar de residencia actual de los egresados.',
    mapInstitution: 'Institución o actividad',
    currentLabel: 'Vinculación institucional o académica reportada',
    historicalLabel: 'Actividad histórica'
  },

  en: {
    title: 'Alumni',
    intro: 'Discover the careers, experiences and achievements of graduates from the Physical Engineering program at the University of Cauca.',
    sectionTitle: 'Outstanding alumni',
    sectionIntro: 'Professionals who have taken their knowledge into academic, scientific and technological fields.',
    graduated: 'Graduation',
    institution: 'Institution or affiliation',
    readMore: 'Read institutional story',
    noYear: 'Not available',
    noticeTitle: 'A growing community',
    notice: 'No consolidated public figure for the total number of graduates since 1995 was found. For official statistics, please contact the Physical Engineering program.',
    mapTitle: 'Where our alumni are located',
    mapIntro: 'Explore some of the places where our alumni have pursued academic, professional and scientific activities.',
    currentLegend: 'Reported institutional or academic affiliation',
    historicalLegend: 'Historical scientific or academic activity',
    mapNote: 'Locations represent affiliations and activities documented in institutional sources. They do not necessarily indicate the alumni’s current place of residence.',
    mapInstitution: 'Institution or activity',
    currentLabel: 'Reported institutional or academic affiliation',
    historicalLabel: 'Historical activity'
  }
}

// ==========================================
// PERFILES DE EGRESADOS
// ==========================================

const PROFILES = [
  {
    name: 'Alejandra Valladares',
    year: '2014',
    area: {
      es: 'Ingeniería nuclear y medicina',
      en: 'Nuclear engineering and medicine'
    },
    institution: {
      es: 'Organismo Internacional de Energía Atómica (OIEA)',
      en: 'International Atomic Energy Agency (IAEA)'
    },
    description: {
      es: 'Se especializó en medicina nuclear en el Instituto Balseiro de Argentina y obtuvo su doctorado en la Universidad Médica de Viena. Desde 2024 trabaja como ingeniera de monitoreo en el OIEA, supervisando materiales radiactivos y contribuyendo al uso pacífico de la energía nuclear.',
      en: 'She specialized in nuclear medicine at the Balseiro Institute in Argentina and earned her doctorate at the Medical University of Vienna. Since 2024, she has worked as a monitoring engineer at the IAEA, supervising radioactive materials and contributing to the peaceful use of nuclear energy.'
    }
  },
  {
    name: 'Adriana Isabel Figueroa',
    year: null,
    area: {
      es: 'Investigación y nanotecnología',
      en: 'Research and nanotechnology'
    },
    institution: {
      es: 'Universidad de Barcelona - IN2UB',
      en: 'University of Barcelona - IN2UB'
    },
    description: {
      es: 'Doctora en Física por la Universidad de Zaragoza. Fue reconocida por el programa L’Oréal-UNESCO Por las Mujeres en la Ciencia en España, en 2024, por su investigación sobre los efectos magnéticos en heteroestructuras con materiales bidimensionales.',
      en: 'She holds a PhD in Physics from the University of Zaragoza. In 2024, she received recognition from the L’Oréal-UNESCO For Women in Science program in Spain for her research on magnetic effects in heterostructures with two-dimensional materials.'
    }
  },
  {
    name: 'Andrés Ordóñez',
    year: '2006',
    area: {
      es: 'Investigación científica e instrumentación',
      en: 'Scientific research and instrumentation'
    },
    institution: {
      es: 'INVEMAR',
      en: 'INVEMAR'
    },
    description: {
      es: 'Participó en la XXVII Campaña Científica del Perú a la Antártida (ANTAR XXVII), aportando sus conocimientos en física, instrumentación e informática junto a investigadores internacionales.',
      en: 'He participated in the 27th Peruvian Scientific Expedition to Antarctica (ANTAR XXVII), contributing his knowledge of physics, instrumentation and computing alongside international researchers.'
    }
  },
  {
    name: 'Luis Fernando Salas Tapia',
    year: '2016',
    area: {
      es: 'Ingeniería nuclear y medicina',
      en: 'Nuclear engineering and medicine'
    },
    institution: {
      es: 'Universidad de Tokio, Japón',
      en: 'University of Tokyo, Japan'
    },
    description: {
      es: 'Realiza estudios de doctorado en Ingeniería Nuclear. Su investigación se centra en el comportamiento de neutrones en reactores nucleares y la producción de radioisótopos para aplicaciones médicas. En 2025 presentó sus resultados en una conferencia internacional en China.',
      en: 'He is pursuing doctoral studies in Nuclear Engineering. His research focuses on neutron behavior in nuclear reactors and the production of radioisotopes for medical applications. In 2025, he presented his findings at an international conference in China.'
    }
  },
  {
    name: 'César Alberto Sarria Villa',
    year: null,
    area: {
      es: 'Desarrollo tecnológico y emprendimiento',
      en: 'Technology development and entrepreneurship'
    },
    institution: {
      es: 'HUTEK',
      en: 'HUTEK'
    },
    description: {
      es: 'Fundador y gerente de HUTEK, cuenta con trayectoria en el desarrollo de tecnología y varias patentes. Junto con Juan Fernando Prado desarrolló Fiberline, una iniciativa de sensores de fibra óptica reconocida entre las propuestas innovadoras destacadas por MinCiencias en 2020.',
      en: 'Founder and manager of HUTEK, he has a track record in technology development and several patents. Together with Juan Fernando Prado, he developed Fiberline, a fiber-optic sensor initiative recognized among the innovative projects highlighted by MinCiencias in 2020.'
    }
  }
]

// ==========================================
// ENLACES A LAS NOTICIAS INSTITUCIONALES
// ==========================================

const SOURCES = [
  'https://www.unicauca.edu.co/noticias-actualidad/ingeniera-de-unicauca-energia-atomica-unicauca-popayan-paz-nuclear-oiea/',
  'https://www.unicauca.edu.co/areadeegresados/node/735',
  'https://portal.unicauca.edu.co/versionP/noticias/egresados/ingeniero-f%C3%ADsico-de-unicauca-integra-comisi%C3%B3n-de-cient%C3%ADficos-en-la-ant%C3%A1rtida',
  'https://www.unicauca.edu.co/noticias-actualidad/ingeniero-fisico-de-unicauca-presenta-en-china-su-trabajo-de-investigacion-sobre-ingenieria-nuclear-y-medicina/',
  'https://unicauca.edu.co/areadeegresados/node/366'
]

// ==========================================
// FOTOGRAFÍAS
// ==========================================

const PHOTOS = [
  'egresados/alejandra-valladares.png',
  'egresados/adriana-figueroa.jpg',
  'egresados/andres-ordonez.jpg',
  'egresados/luis-fernando-salas.png',
  'egresados/cesar-sarria.png'
]

// ==========================================
// UBICACIONES PARA EL MAPA
// ==========================================

const LOCATIONS = [
  {
    name: 'Alejandra Valladares',
    city: 'Viena',
    country: 'Austria',
    position: [48.2082, 16.3738],
    institution: 'Organismo Internacional de Energía Atómica (OIEA)',
    kind: 'affiliation',
    activity: {
      es: 'Vinculación profesional reportada con el OIEA.',
      en: 'Reported professional affiliation with the IAEA.'
    }
  },
  {
    name: 'Adriana Isabel Figueroa',
    city: 'Barcelona',
    country: 'España',
    position: [41.3874, 2.1686],
    institution: 'Universidad de Barcelona - IN2UB',
    kind: 'affiliation',
    activity: {
      es: 'Vinculación académica e investigativa con la Universidad de Barcelona y el IN2UB.',
      en: 'Academic and research affiliation with the University of Barcelona and IN2UB.'
    }
  },
  {
    name: 'Andrés Ordóñez',
    city: 'Santa Marta',
    country: 'Colombia',
    position: [11.2408, -74.1990],
    institution: 'INVEMAR',
    kind: 'affiliation',
    activity: {
      es: 'Ubicación de la institución INVEMAR mencionada en la información institucional.',
      en: 'Location of INVEMAR, the institution mentioned in the institutional information.'
    }
  },
  {
    name: 'Andrés Ordóñez',
    city: 'Antártida',
    country: 'Región antártica',
    position: [-75, 0],
    institution: 'Campaña científica ANTAR XXVII',
    kind: 'historical',
    activity: {
      es: 'Participación en una expedición científica. El marcador indica una ubicación general de la Antártida, no el punto exacto de la expedición.',
      en: 'Participation in a scientific expedition. The marker indicates a general location in Antarctica, not the exact expedition site.'
    }
  },
  {
    name: 'Luis Fernando Salas Tapia',
    city: 'Tokio',
    country: 'Japón',
    position: [35.6762, 139.6503],
    institution: 'Universidad de Tokio',
    kind: 'affiliation',
    activity: {
      es: 'Estudios doctorales en Ingeniería Nuclear.',
      en: 'Doctoral studies in Nuclear Engineering.'
    }
  },
  {
    name: 'Luis Fernando Salas Tapia',
    city: 'Weihai',
    country: 'China',
    position: [37.5131, 122.1205],
    institution: 'Conferencia internacional',
    kind: 'historical',
    activity: {
      es: 'Participación en una conferencia científica en 2025.',
      en: 'Participation in a scientific conference in 2025.'
    }
  },
  {
    name: 'Luis Fernando Salas Tapia',
    city: 'Harbin',
    country: 'China',
    position: [45.8038, 126.5350],
    institution: 'Estudios de maestría',
    kind: 'historical',
    activity: {
      es: 'Lugar de estudios anteriores de maestría.',
      en: 'Location of previous master’s studies.'
    }
  }
]

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Egresados() {
  const t = useT(TEXT)
  const { lang } = useLanguage()

  return (
    <PageShell title={t.title} intro={t.intro}>

      <section className="egresados-section">

        {/* ==================================
            TARJETAS DE EGRESADOS
        ================================== */}

        <div className="egresados-heading">
          <h2>{t.sectionTitle}</h2>
          <p>{t.sectionIntro}</p>
        </div>

        <div className="egresados-grid">

          {PROFILES.map((person, index) => (
            <article className="egresado-card" key={person.name}>

              <div
                className="egresado-image"
                style={{
                  '--fondo': `url("${img(PHOTOS[index])}")`
                }}
              >
                <img
                  src={img(PHOTOS[index])}
                  alt={person.name}
                />
              </div>

              <div className="egresado-content">

                <h3>{person.name}</h3>

                <span className="egresado-year">
                  {t.graduated}: {person.year || t.noYear}
                </span>

                <div className="egresado-area">
                  {person.area[lang]}
                </div>

                <p className="egresado-institution">
                  <strong>{t.institution}:</strong>
                  {' '}{person.institution[lang]}
                </p>

                <p className="egresado-description">
                  {person.description[lang]}
                </p>

                <a
                  href={SOURCES[index]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="egresado-link"
                >
                  {t.readMore} ↗
                </a>

              </div>
            </article>
          ))}

        </div>

        {/* ==================================
            MAPA INTERACTIVO
        ================================== */}

        <section className="egresados-mapa-section">

          <div className="egresados-heading">
            <h2>{t.mapTitle}</h2>
            <p>{t.mapIntro}</p>
          </div>

          {/* Leyenda del mapa */}

          <div className="mapa-leyenda">

            <span>
              <i className="leyenda-punto actual"></i>
              {t.currentLegend}
            </span>

            <span>
              <i className="leyenda-punto historico"></i>
              {t.historicalLegend}
            </span>

          </div>

          {/* Mapa */}

          <div className="egresados-mapa">

            <MapContainer
              center={[25, 10]}
              zoom={2}
              minZoom={2}
              scrollWheelZoom={false}
              worldCopyJump={true}
              style={{
                height: '450px',
                width: '100%'
              }}
            >

              <TileLayer
  attribution='Tiles &copy; Esri'
  url={`https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}?lang=${lang === "es" ? "es" : "en"}`}
/>

              {/* Marcadores de cada ubicación */}

              {LOCATIONS.map((location, index) => (

                <CircleMarker
                  key={`${location.name}-${location.city}-${index}`}
                  center={location.position}
                  radius={8}
                  pathOptions={{
                    color: location.kind === 'affiliation'
                      ? '#2563eb'
                      : '#d97706',

                    fillColor: location.kind === 'affiliation'
                      ? '#3b82f6'
                      : '#f59e0b',

                    fillOpacity: 0.85,
                    weight: 2
                  }}
                >

                  <Popup>

                    <div className="mapa-popup">

                      <h3>{location.name}</h3>

                      <p>
                        <strong>
                          {location.city}, {location.country}
                        </strong>
                      </p>

                      <p>
                        <strong>{t.mapInstitution}:</strong>
                        <br />
                        {location.institution}
                      </p>

                      <p>
                        {location.activity[lang]}
                      </p>

                      <small>
                        {location.kind === 'affiliation'
                          ? t.currentLabel
                          : t.historicalLabel}
                      </small>

                    </div>

                  </Popup>

                </CircleMarker>

              ))}

            </MapContainer>

          </div>

         

        </section>

      </section>

    </PageShell>
  )
}


