import { useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import { useLanguage, useT } from '../context/LanguageContext.jsx'
import './Semilleros.css'


import logoNexus from '../assets/images/semilleros/NEXUS.jpg'
import logoSIA from '../assets/images/semilleros/SIA.jpg'
import logoGOL from '../assets/images/semilleros/GOL.jpeg'
import logoPeliculasdelgadas from '../assets/images/semilleros/Peliculasdelgadas.jpg'
import logoMaterialesCeramicos from '../assets/images/semilleros/MaterialesCeramicos.jpg'
import logoOrigenes from '../assets/images/semilleros/Origenes.jpg'




const TEXT = {
  es: {
    title: 'Semilleros',
    intro: 'Espacios de iniciación en investigación para estudiantes.',
    researchGroup: 'Grupo de investigación',
    researchLines: 'Líneas o temas de trabajo',
    tutor: 'Docente tutor o coordinador',
    projects: 'Proyectos o logros',
    howToJoin: 'Cómo vincularse',
    contact: 'Contacto',
    status: 'Estado',
  },

  en: {
    title: 'Research Seedbeds',
    intro: 'Spaces where students take their first steps in research.',
    researchGroup: 'Research group',
    researchLines: 'Research lines or topics',
    tutor: 'Faculty advisor or coordinator',
    projects: 'Projects or achievements',
    howToJoin: 'How to join',
    contact: 'Contact',
    status: 'Status',
  },
}

const SEMILLEROS = [
  {
    id: 'materiales-ceramicos',

    es: {
      nombre:
        'Semillero de Investigación en Síntesis, Procesamiento y Funcionalidad de los Materiales Cerámicos',

      grupo:
        'Ciencia y Tecnología de Materiales Cerámicos (CYTEMAC)',

      lineas:
[
  'Síntesis de materiales',
  'Procesamiento de materiales',
  'Caracterización de materiales',
  'Materiales multiferroicos',
  'Biomateriales',
  'Remediación ambiental',
  'Materiales ferroeléctricos',
  'Machine learning para materiales',
],
      tutor: 'Diego Mauricio Sandoval Cerón',

      proyectos:
        'Participación en congresos, trabajos de grado, ponencias y desarrollo de proyectos de investigación.',

      vinculacion:
        'Los estudiantes interesados deben comunicarse con el docente tutor y cumplir con los requisitos de inscripción.',

      contacto: 'sando@unicauca.edu.co',

      estado: 'Activo',
    },

    en: {
      nombre:
        'Research Seedbed in Synthesis, Processing, and Functionality of Ceramic Materials',

      grupo:
        'Science and Technology of Ceramic Materials (CYTEMAC)',

      lineas:
[
  'Materials synthesis',
  'Materials processing',
  'Materials characterization',
  'Multiferroic materials',
  'Biomaterials',
  'Environmental remediation',
  'Ferroelectric materials',
  'Machine learning for materials',
],
      tutor: 'Diego Mauricio Sandoval Cerón',

      proyectos:
        'Participation in conferences, undergraduate thesis projects, presentations and research project development.',

      vinculacion:
        'Interested students should contact the faculty advisor and meet the enrollment requirements.',

      contacto: 'sando@unicauca.edu.co',

      estado: 'Active',
    },

    logo: logoMaterialesCeramicos,
  },

  {
    id: 'peliculas-delgadas',

    es: {
      nombre: 'Semillero de Películas Delgadas',

      grupo: 'Física de Bajas Temperaturas (FISBATEM)',

      lineas:
[
  'Fabricación de películas delgadas mediante la técnica Sputtering DC y RF',
  'Fabricación de películas delgadas mediante la técnica de evaporación',
  'Fabricación de películas delgadas de In, Cu, Sn y Ag mediante técnica de evaporación',
  'Manejo de instrumentación científica para caracterizar materiales a altas y bajas temperaturas',
  'Mediciones de propiedades eléctricas y magnéticas en microcanales fabricados mediante fotolitografía en películas delgadas',
],
      tutor: 'Gilberto Bolaños Pantoja',

      proyectos:
        'Desarrollo de proyectos tecnológicos, trabajos de grado y participación en eventos académicos.',

      vinculacion:
        'Estar matriculado como estudiante y comunicarse con el docente tutor.',

      contacto: 'gbolanos@unicauca.edu.co',

      estado: 'Activo',
    },

    en: {
      nombre: 'Thin Films Research Seedbed',

      grupo: 'Low Temperature Physics (FISBATEM)',

      lineas:
[
  'Fabrication of thin films using DC and RF sputtering techniques',
  'Fabrication of thin films using evaporation techniques',
  'Fabrication of In, Cu, Sn, and Ag thin films using evaporation techniques',
  'Operation of scientific instrumentation for the characterization of materials at high and low temperatures',
  'Measurements of electrical and magnetic properties in microchannels fabricated through photolithography on thin films',
],
      tutor: 'Gilberto Bolaños Pantoja',

      proyectos:
        'Development of technology projects, undergraduate thesis projects and participation in academic events.',

      vinculacion:
        'Students must be enrolled at the university and contact the faculty advisor.',

      contacto: 'gbolanos@unicauca.edu.co',

      estado: 'Active',
    },

    logo: logoPeliculasdelgadas,
  },

 {
    id: 'óptica-aplicada',

    es: {
      nombre:
        'Semillero en óptica aplicada e imágenes (SIOPAI)',

      grupo:
        'Grupo de óptica y láser (GOL)',

      lineas:
[
  'Metrología óptica',
  'Procesamiento de imágenes',
  'Sensado remoto',
  'Óptica médica',
  'Ciencia de datos e IA',
],

      tutor: 'Mario Milver Patiño Velasco',

      proyectos:
        'Participación en congresos, trabajos de grado, ponencias y desarrollo de proyectos de investigación.',

      vinculacion:
        'Los estudiantes interesados deben comunicarse con el docente tutor y cumplir con los requisitos de inscripción.',

      contacto: 'mpatino@unicauca.edu.co',

      estado: 'Activo',
    },

    en: {
      nombre:
  'Research Seedbed in Applied Optics and Imaging (SIOPAI)',

grupo:
  'Optics and Laser Group (GOL)',

lineas:
[
  'Optical metrology',
  'Image processing',
  'Remote sensing',
  'Medical optics',
  'Data science and artificial intelligence (AI)',
],

tutor: 'Mario Milver Patiño Velasco',

proyectos:
  'Participation in conferences, undergraduate thesis projects, presentations, and research project development.',

vinculacion:
  'Interested students should contact the faculty advisor and meet the enrollment requirements.',

contacto: 'mpatino@unicauca.edu.co',

estado: 'Active',
    },

    logo: logoGOL,
  },

{
    id: 'física',

    es: {
      nombre:
        'Semillero de física (NEXUS)',

      grupo:
        'Física de Bajas Temperaturas (FISBATEM)',

      lineas:
[
  'Física de la materia condensada',
  'Computación cuántica',
  'Física matemática',
],

      tutor: 'Ober Lizardo Hernández',

      proyectos:
        'Participación en congresos, trabajos de grado, ponencias y desarrollo de proyectos de investigación.',

      vinculacion:
        'Los estudiantes interesados deben comunicarse con el docente tutor y cumplir con los requisitos de inscripción.',

      contacto: 'olhernandez@unicauca.edu.co',

      estado: 'Activo',
    },

    
    en: {
      nombre:
  'Physics Research Seedbed (NEXUS)',

grupo:
  'Low Temperature Physics (FISBATEM)',

lineas:
[
  'Condensed matter physics',
  'Quantum computing',
  'Mathematical physics',
],

tutor: 'Ober Lizardo Hernández',

proyectos:
  'Participation in conferences, undergraduate thesis projects, presentations, and research project development.',

vinculacion:
  'Interested students should contact the faculty advisor and meet the enrollment requirements.',

contacto: 'olhernandez@unicauca.edu.co',

estado: 'Active',
    },

    logo: logoNexus,
  },


{
    id: 'Ingeniería-Aeroespacial',

    es: {
      nombre:
        'Semillero de ingeniería aeroespacial (SIA)',

      grupo:
        'Grupo de investigación en sistemas dinámicos, instrumentación y control (SIDICO)',

      lineas:
[
  'Diseño y simulación de sistemas aeroespaciales',
  'Inteligencia artificial y sistemas dinámicos',
  'Automatización y control',
  'Instrumentación y sensores aeroespaciales',
],
      tutor: 'German Arturo Bacca Bastidas',

      proyectos:
        'Participación en congresos, trabajos de grado, ponencias y desarrollo de proyectos de investigación.',

      vinculacion:
        'Los estudiantes interesados deben comunicarse con el docente tutor y cumplir con los requisitos de inscripción.',

      contacto: 'gbacca@unicauca.edu.co',

      estado: 'Activo',
    },

    
    en: {
  nombre:
    'Aerospace Engineering Research Seedbed (SIA)',

  grupo:
    'Research Group on Dynamic Systems, Instrumentation and Control (SIDICO)',

  lineas:
[
  'Design and simulation of aerospace systems',
  'Artificial intelligence and dynamic systems',
  'Automation and control',
  'Instrumentation and aerospace sensors',
],
  tutor: 'German Arturo Bacca Bastidas',

  proyectos:
    'Participation in conferences, undergraduate thesis projects, presentations, and the development of research projects.',

  vinculacion:
    'Interested students should contact the faculty advisor and meet the enrollment requirements.',

  contacto: 'gbacca@unicauca.edu.co',

  estado: 'Active',
},

 logo: logoSIA,
  },


{
    id: 'Orígenes',

    es: {
      nombre:
        'Semillero Orígenes',

      grupo:
        'Grupo de investigación en semiconductores y nuevos materiales (SENUMA)',

      lineas:
[
  'Cosmología y astrofísica teórica',
  'Física básica',
  'Física teórica y de partículas',
  'Física de la materia condensada',
],

      tutor: 'Jhon Alejandro Andrade Hoyos',

      proyectos:
        'Participación en congresos, trabajos de grado, ponencias y desarrollo de proyectos de investigación.',

      vinculacion:
        'Los estudiantes interesados deben comunicarse con el docente tutor y cumplir con los requisitos de inscripción.',

      contacto: 'jaandrade@unicauca.edu.co',

      estado: 'Inactivo',
    },

    
   en: {
  nombre:
    'Orígenes Research Seedbed',

  grupo:
    'Research Group on Semiconductors and New Materials (SENUMA)',

  lineas:
[
  'Cosmology and theoretical astrophysics',
  'Fundamental physics',
  'Theoretical and particle physics',
  'Condensed matter physics',
],

  tutor: 'Jhon Alejandro Andrade Hoyos',

  proyectos:
    'Participation in conferences, undergraduate thesis projects, presentations, and the development of research projects.',

  vinculacion:
    'Interested students should contact the faculty advisor and meet the enrollment requirements.',

  contacto: 'jaandrade@unicauca.edu.co',

  estado: 'Inactive',
},

 logo: logoOrigenes,
  },


]


export default function Semilleros() {
  const t = useT(TEXT)
  const { lang } = useLanguage()

  const [busqueda, setBusqueda] = useState('')
  const [grupoSeleccionado, setGrupoSeleccionado] = useState('')

  // Obtener los grupos de investigación disponibles
  const grupos = [
    ...new Set(
      SEMILLEROS
        .map((s) => s[lang].grupo)
        .filter(Boolean)
    ),
  ]

  // Filtrar los semilleros
  const semillerosFiltrados = SEMILLEROS.filter((semillero) => {
    const data = semillero[lang]

    const texto = (
      data.nombre + ' ' +
      data.grupo + ' ' +
      data.lineas + ' ' +
      data.tutor
    ).toLowerCase()

    const coincideBusqueda = texto.includes(
      busqueda.toLowerCase()
    )

    const coincideGrupo =
      !grupoSeleccionado ||
      data.grupo === grupoSeleccionado

    return coincideBusqueda && coincideGrupo
  })

  return (
    <PageShell title={t.title} intro={t.intro}>

      {/* Buscador y filtro */}
      <div className="semilleros-controles">

        <input
          type="text"
          className="semilleros-buscador"
          placeholder={
            lang === 'es'
              ? 'Escriba el nombre o una palabra clave'
              : 'Enter a name or keyword'
          }
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          className="semilleros-filtro"
          value={grupoSeleccionado}
          onChange={(e) => setGrupoSeleccionado(e.target.value)}
        >
          <option value="">
            {lang === 'es'
              ? 'Todos los grupos'
              : 'All research groups'}
          </option>

          {grupos.map((grupo) => (
            <option key={grupo} value={grupo}>
              {grupo}
            </option>
          ))}
        </select>

      </div>

      {/* Tarjetas */}
      <div className="semilleros-grid">

        {semillerosFiltrados.map((semillero) => {
          const data = semillero[lang] || semillero.es

          return (
            <article
              className="semillero-card"
              key={semillero.id}
            >

              {/* Imagen */}
              {semillero.logo && (
  <div
    className="semillero-imagen"
    style={{ '--fondo': `url(${semillero.logo})` }}
  >
    <img
      src={semillero.logo}
      alt={`Imagen ${data.nombre}`}
      className="semillero-logo"
    />
  </div>
)}

              {/* Información principal */}
              <div className="semillero-contenido">

                <span className="semillero-grupo">
                  {data.grupo}
                </span>

                <h2>{data.nombre}</h2>

                <p>
                  <strong>{t.tutor}:</strong>
                  <br />
                  {data.tutor}
                </p>

                <p>
                  <strong>{t.status}:</strong>{' '}
                  <span
                    className={
                      data.estado === 'Activo' ||
                      data.estado === 'Active'
                        ? 'estado-activo'
                        : 'estado-inactivo'
                    }
                  >
                    {data.estado}
                  </span>
                </p>

                {/* Información desplegable */}
                <details className="semillero-detalles">

                  <summary>
                    {lang === 'es'
                      ? 'Ver información'
                      : 'View information'}
                  </summary>

                  <div className="semillero-informacion">

                    <div>
  <strong>{t.researchLines}:</strong>

  {Array.isArray(data.lineas) ? (
    <ul className="semillero-lista">
      {data.lineas.map((linea) => (
        <li key={linea}>{linea}</li>
      ))}
    </ul>
  ) : (
    <p>{data.lineas}</p>
  )}
</div>

                    <p>
                      <strong>{t.projects}:</strong>
                      <br />
                      {data.proyectos}
                    </p>

                    <p>
                      <strong>{t.howToJoin}:</strong>
                      <br />
                      {data.vinculacion}
                    </p>

                    <p>
                      <strong>{t.contact}:</strong>
                      <br />
                      <a href={`mailto:${data.contacto}`}>
                        {data.contacto}
                      </a>
                    </p>

                  </div>
                </details>

              </div>
            </article>
          )
        })}

        {semillerosFiltrados.length === 0 && (
          <p className="sin-resultados">
            {lang === 'es'
              ? 'No se encontraron semilleros.'
              : 'No research seedbeds found.'}
          </p>
        )}

      </div>

    </PageShell>
  )
}
