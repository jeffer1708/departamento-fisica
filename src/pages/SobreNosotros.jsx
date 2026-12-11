
import { useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import { useT } from '../context/LanguageContext.jsx'
import { img } from '../utils/images.js'

/* =========================================================
   TEXTOS GENERALES
========================================================= */

const TEXT = {
  es: {
    title: 'Sobre nosotros',
    intro: 'Conoce la historia, la filosofía y el perfil del Programa de Ingeniería Física.',
    breadcrumb: 'Estás en:',
    home: 'Inicio',
    about: 'Sobre nosotros',
   
    engineering: 'Ingeniería Física',
    physics: '',
    slogan: 'Ciencia, tecnología e innovación para transformar la realidad.',
    formation: 'Formación integral',
    thinking: 'Pensamiento crítico',
    solutions: 'Soluciones tecnológicas',
    explore: 'Explora nuestro programa',
    programMenu: '',
    generalTitle: 'Información general',
    backToGeneral: '← Volver a información general',
    generalInfo: [
      'El Programa de Ingeniería Física pertenece a la Facultad de Ciencias Naturales, Exactas y de la Educación de la Universidad del Cauca y fue creado mediante el Acuerdo Nº 024 del 20 de junio de 1995, expedido por el Consejo Superior.',
      'Mediante la Resolución 6518 del 9 de agosto de 2011, expedida por el Ministerio de Educación Nacional, fue renovado el Registro Calificado a este programa académico por un periodo de 7 años más.',
      'Como toda ingeniería, constituye una profesión en la que los conocimientos de las ciencias naturales, y en especial, de la Física, de las matemáticas y de los desarrollos tecnológicos se aplican con el propósito de aprovechar en forma racional, económica y sostenible los materiales, los recursos y la energía presente en la naturaleza, para el crecimiento y prosperidad de la humanidad.',
      'El programa de Ingeniería Física existe con ese nombre desde hace algunas décadas en varias de las más renombradas universidades de los países del hemisferio norte, como Estados Unidos, Canadá, Rusia, Alemania, Australia. En América Latina la encontramos en México, Perú, Chile y Brasil.',
      'El programa fue el primero de Colombia, pero hoy se encuentra también en la Universidad Nacional (Medellín y Manizales) y en la Universidad Tecnológica de Pereira, EAFIT de Medellín.'
    ]
  },

  en: {
    title: 'About us',
    intro: 'Learn about the history, philosophy and professional profile of the Physical Engineering Program.',
    breadcrumb: 'You are here:',
    home: 'Home',
    about: 'About us',
    program: 'PROGRAM IN',
    engineering: 'PHYSICAL',
    physics: 'ENGINEERING',
    slogan: 'Science, technology and innovation to transform reality.',
    formation: 'Comprehensive education',
    thinking: 'Critical thinking',
    solutions: 'Technological solutions',
    explore: 'Explore our program',
    programMenu: '',
    generalTitle: 'General information',
    backToGeneral: '← Back to general information',
    generalInfo: [
      'The Physical Engineering Program belongs to the Faculty of Natural, Exact and Educational Sciences of Universidad del Cauca and was created through Agreement No. 024 of June 20, 1995, issued by the Superior Council.',
      'Through Resolution 6518 of August 9, 2011, issued by the Ministry of National Education, the Qualified Registration of this academic program was renewed for an additional period of seven years.',
      'Like other engineering programs, it is a profession in which knowledge of natural sciences, particularly physics, mathematics and technological developments, is applied to make rational, economical and sustainable use of materials, resources and energy found in nature for the growth and prosperity of humanity.',
      'The Physical Engineering program has existed under this name for several decades at renowned universities in countries of the northern hemisphere, including the United States, Canada, Russia, Germany and Australia. In Latin America, it can be found in Mexico, Peru, Chile and Brazil.',
      'The program was the first of its kind in Colombia. Today it can also be found at Universidad Nacional (Medellín and Manizales), Universidad Tecnológica de Pereira and EAFIT in Medellín.'
    ]
  }
}

/* =========================================================
   IMAGEN POR DEFECTO
========================================================= */

const DEFAULT_IMAGE = 'sobre-nosotros/sobre-nosotros.jpg'

/* =========================================================
   MENÚ Y CONTENIDOS
========================================================= */

const MENU = [
  {
    id: 'filosofia',
    icon: 'layers',
    image: 'sobre-nosotros/filosofia.jpg',
    es: {
      title: 'Filosofía',
      slogan: 'Comprender la naturaleza para transformarla con ciencia e ingeniería.',
      content: [
        {
          type: 'p',
          text: 'El programa de Ingeniería Física, acorde con los lineamientos propuestos en la Ley 30 de 1992 y su Decreto Reglamentario 1403 de 1993, tiene como propósito formar profesionales idóneos y con integridad ética, que desarrollen y apliquen los conocimientos científicos en el campo de la Ingeniería Física.'
        },
        {
          type: 'p',
          text: 'Mediante una formación crítica, responsable y creativa se aspira que el profesional formule y realice proyectos de investigación, desarrollo e innovación que permitan un mejor bienestar del individuo, su entorno y de la sociedad en general, fortaleciendo la industria, el área de servicios y las ciencias afines a su campo de acción.'
        },
        {
          type: 'p',
          text: 'El Ingeniero Físico se constituye en un profesional con formación en procesos de investigación y desarrollo, orientados a la generación y aplicación de conocimientos de la ciencia física y de la ingeniería para la solución de problemas en los campos de la industria, la investigación y la academia.'
        },
        { type: 'p', text: 'Será un profesional capaz de:' },
        {
          type: 'list',
          items: [
            'Diseñar, proyectar, dirigir, ejecutar y administrar las acciones que conduzcan al aprovechamiento óptimo de los recursos, seleccionando los métodos y técnicas físicas pertinentes para lograrlo.',
            'Participar en el desarrollo de proyectos tecnológicos e investigativos de carácter empresarial y en los que se requiera proponer soluciones a problemas técnicos y científicos que surgen en procesos de producción, prestación de servicios, etc.',
            'Asesorar a empresas o entidades en la adquisición y apropiación de nuevas tecnologías.'
          ]
        }
      ]
    },
    en: {
      title: 'Philosophy',
      slogan: 'Understanding nature to transform it through science and engineering.',
      content: [
        {
          type: 'p',
          text: 'The Physical Engineering program, in accordance with the guidelines set out in Law 30 of 1992 and its Regulatory Decree 1403 of 1993, aims to educate competent professionals with ethical integrity who develop and apply scientific knowledge in the field of Physical Engineering.'
        },
        {
          type: 'p',
          text: 'Through a critical, responsible and creative education, the program aspires for professionals to formulate and carry out research, development and innovation projects that contribute to the well-being of individuals, their environment and society in general, strengthening industry, the services sector and the sciences related to their field of action.'
        },
        {
          type: 'p',
          text: 'The Physical Engineer is a professional trained in research and development processes, oriented toward the generation and application of knowledge from physical science and engineering to solve problems in industry, research and academia.'
        },
        { type: 'p', text: 'They will be a professional capable of:' },
        {
          type: 'list',
          items: [
            'Designing, planning, directing, carrying out and managing actions that lead to the optimal use of resources, selecting the appropriate physical methods and techniques to achieve it.',
            'Taking part in technological and research projects of a business nature, and in those that require proposing solutions to technical and scientific problems arising in production processes, service delivery, etc.',
            'Advising companies or organizations on the acquisition and adoption of new technologies.'
          ]
        }
      ]
    }
  },

  /* MISIÓN + VISIÓN + PROPÓSITO EN UNA SOLA OPCIÓN */
  {
    id: 'mision-vision',
    icon: 'users',
    image: 'sobre-nosotros/mision.jpg',
    es: {
      title: 'Misión, visión y propósito',
      slogan: 'Formación científica, innovación y compromiso con la sociedad.',
      content: [
        {
          type: 'h',
          text: 'Misión'
        },
        {
          type: 'p',
          text: 'Formar profesionales íntegros, idóneos y con ética, capaces de desarrollar y aplicar conocimientos científicos, matemáticos y tecnológicos de la física para resolver problemas en la industria, la investigación, la academia y los servicios.'
        },
        {
          type: 'p',
          text: 'El programa busca que sus egresados formulen y desarrollen proyectos de investigación, desarrollo e innovación que beneficien a las personas, al entorno y a la sociedad, fortaleciendo la industria y las ciencias afines.'
        },
        {
          type: 'h',
          text: 'Visión'
        },
        {
          type: 'p',
          text: 'Ser un programa que genere y socialice ciencia, técnica y tecnología en Ingeniería Física, con profesionales críticos, responsables y creativos que contribuyan al bienestar social y al aprovechamiento racional, económico y sostenible de los recursos naturales.'
        },
        {
          type: 'image',

          
        },
        {
          type: 'h',
          text: 'Propósito del programa'
        },
        {
          type: 'list',
          items: [
            'Aplicar física, matemáticas y desarrollos tecnológicos al uso sostenible de materiales, recursos y energía.',
            'Formar ingenieros físicos para investigar, innovar y solucionar problemas técnicos y científicos.',
            'Contribuir al desarrollo de la industria, los servicios y las áreas científicas relacionadas.',
            'Promover una formación ética, crítica, responsable y comprometida con la sociedad.'
          ]
        }
      ]
    },
    en: {
      title: 'Mission, vision and purpose',
      slogan: 'Scientific education, innovation and commitment to society.',
      content: [
        {
          type: 'h',
          text: 'Mission'
        },
        {
          type: 'p',
          text: 'To educate ethical, competent and well-rounded professionals capable of developing and applying scientific, mathematical and technological knowledge of physics to solve problems in industry, research, academia and services.'
        },
        {
          type: 'p',
          text: 'The program seeks to prepare graduates to formulate and develop research, development and innovation projects that benefit people, the environment and society, strengthening industry and related sciences.'
        },
        {
          type: 'h',
          text: 'Vision'
        },
        {
          type: 'p',
          text: 'To be a program that generates and shares science, engineering and technology in Physical Engineering, with critical, responsible and creative professionals who contribute to social well-being and the rational, economical and sustainable use of natural resources.'
        },
        {
          type: 'image',
          src: 'sobre-nosotros/vision.jpg',
          alt: 'Physical Engineering Program'
        },
        {
          type: 'h',
          text: 'Program purpose'
        },
        {
          type: 'list',
          items: [
            'Apply physics, mathematics and technological developments to the sustainable use of materials, resources and energy.',
            'Educate physical engineers to conduct research, innovate and solve technical and scientific problems.',
            'Contribute to the development of industry, services and related scientific fields.',
            'Promote ethical, critical and responsible education committed to society.'
          ]
        }
      ]
    }
  },

  {
    id: 'perfil',
    icon: 'user',
    image: 'sobre-nosotros/perfil.jpg',
    es: {
      title: 'Perfil ocupacional',
      slogan: 'Un ingeniero con múltiples caminos en investigación, industria y tecnología.',
      content: [
        { type: 'h', text: 'Perfil profesional' },
        {
          type: 'p',
          text: 'Las actividades que puede desarrollar un Ingeniero Físico se enmarcan en cuatro grandes grupos, que necesitan de la Física teórica, de la Física experimental, de la Metrología y de la Normalización para desarrollar tecnologías y procesos industriales. El Ingeniero Físico puede desempeñarse en:'
        },
        {
          type: 'list',
          style: 'lower-alpha',
          items: [
            'La industria: electrónica, metalmecánica, cerámica y del vidrio, de polímeros, tecnología de procesos.',
            'La producción: control de procesos, control de calidad, técnicas de mediciones, nuevas tecnologías, aumento de la productividad.',
            'Los institutos de investigación: nuevos materiales, innovaciones tecnológicas, nuevas fuentes de energía, ensayos y normas.',
            'La consultoría: asesorías técnicas, análisis de sistemas y tratamiento de la información.',
            'Servicios: hospitalarios, bancarios, suministros de equipos de alta tecnología, telecomunicaciones, diseño, implementación y control de sistemas, patronamiento en los laboratorios de metrología.',
            'Docencia: a nivel de educación básica, secundaria y en instituciones de educación superior.'
          ]
        },
        { type: 'h', text: 'Perfil ocupacional' },
        {
          type: 'p',
          text: 'Las personas egresadas del programa de Ingeniería Física pueden desempeñarse laboralmente en:'
        },
        {
          type: 'list',
          items: [
            'La industria: electrónica, software, materiales, tecnología de procesos.',
            'La producción: control y optimización de procesos, control de calidad, técnicas de mediciones, nuevas tecnologías.',
            'Los institutos de investigación: nuevos materiales y nanotecnología, innovaciones tecnológicas, nuevas fuentes de energía, ensayos y normas.',
            'La consultoría: asesorías técnicas, análisis de sistemas y tratamiento de la información.',
            'Servicios: hospitalarios, bancarios, suministros de equipos de alta tecnología, telecomunicaciones, diseño, implementación y control de sistemas, patronamiento en laboratorios de metrología.',
            'Docencia: instituciones de educación básica y media, instituciones de educación superior.'
          ]
        }
      ]
    },
    en: {
      title: 'Professional profile',
      slogan: 'An engineer with many paths in research, industry and technology.',
      content: [
        { type: 'h', text: 'Professional profile' },
        {
          type: 'p',
          text: 'The activities that a Physical Engineer can carry out fall into four broad groups, which require theoretical physics, experimental physics, metrology and standardization in order to develop technologies and industrial processes. The Physical Engineer can work in:'
        },
        {
          type: 'list',
          style: 'lower-alpha',
          items: [
            'Industry: electronics, metalworking, ceramics and glass, polymers, process technology.',
            'Production: process control, quality control, measurement techniques, new technologies, productivity improvement.',
            'Research institutes: new materials, technological innovations, new energy sources, testing and standards.',
            'Consulting: technical advisory services, systems analysis and information processing.',
            'Services: hospital, banking, supply of high-technology equipment, telecommunications, design, implementation and control of systems, calibration against reference standards in metrology laboratories.',
            'Teaching: at the primary and secondary education levels and in higher education institutions.'
          ]
        },
        { type: 'h', text: 'Occupational profile' },
        {
          type: 'p',
          text: 'Graduates of the Physical Engineering program can work in:'
        },
        {
          type: 'list',
          items: [
            'Industry: electronics, software, materials, process technology.',
            'Production: process control and optimization, quality control, measurement techniques, new technologies.',
            'Research institutes: new materials and nanotechnology, technological innovations, new energy sources, testing and standards.',
            'Consulting: technical advisory services, systems analysis and information processing.',
            'Services: hospital, banking, supply of high-technology equipment, telecommunications, design, implementation and control of systems, calibration against reference standards in metrology laboratories.',
            'Teaching: primary and secondary education institutions, higher education institutions.'
          ]
        }
      ]
    }
  },

  {
    id: 'historia',
    icon: 'history',
    image: 'sobre-nosotros/historia.jpg',
    es: {
      title: 'Historia',
      slogan: 'Más de tres décadas formando ingenieros físicos en Colombia.',
      content: [
        { type: 'h', text: 'Los orígenes globales de la disciplina' },
        {
          type: 'p',
          text: 'La Ingeniería Física como profesión existe con ese nombre desde hace varias décadas a nivel internacional. Históricamente, la disciplina surgió como respuesta a la necesidad de conectar los principios fundamentales de las ciencias naturales, la física y las matemáticas con los desarrollos tecnológicos emergentes. Su propósito fundacional fue capacitar profesionales para aprovechar de forma racional, económica y sostenible la energía, los materiales y los recursos de la naturaleza en pro del crecimiento de la humanidad.'
        },
        { type: 'h', text: 'La consolidación en la Universidad del Cauca' },
        {
          type: 'p',
          text: 'A nivel institucional, los esfuerzos por establecer esta carrera culminaron a mediados de la década de 1990. El programa de Ingeniería Física fue oficializado mediante el Acuerdo Nº 024 del 20 de junio de 1995, expedido por el Consejo Superior de la Universidad del Cauca. Desde ese momento fundacional, el programa quedó adscrito a la Facultad de Ciencias Naturales, Exactas y de la Educación.'
        }
      ]
    },
    en: {
      title: 'History',
      slogan: 'More than three decades educating physical engineers in Colombia.',
      content: [
        { type: 'h', text: 'Global origins of the discipline' },
        {
          type: 'p',
          text: 'Physical Engineering has existed as a profession under this name for several decades internationally. Historically, the discipline emerged in response to the need to connect the fundamental principles of the natural sciences, physics and mathematics with emerging technological developments. Its founding purpose was to train professionals to make rational, economical and sustainable use of energy, materials and natural resources for the growth of humanity.'
        },
        { type: 'h', text: 'Consolidation at Universidad del Cauca' },
        {
          type: 'p',
          text: 'At the institutional level, efforts to establish this program culminated in the mid-1990s. The Physical Engineering program was made official through Agreement No. 024 of June 20, 1995, issued by the Superior Council of Universidad del Cauca. From that founding moment, the program has been attached to the Faculty of Natural, Exact and Educational Sciences.'
        }
      ]
    }
  },

  {
    id: 'cifras',
    icon: 'chart',
    image: 'sobre-nosotros/cifras.jpg',
    es: {
      title: 'Unicauca en cifras',
      slogan: 'Conoce la dimensión institucional de la Universidad del Cauca.',
      content: [
        {
          type: 'p',
          text: 'Conocer la Universidad del Cauca también significa reconocer su crecimiento, su comunidad académica y su contribución a la educación, la ciencia y el desarrollo regional.'
        },
        {
          type: 'p',
          text: 'A través de la plataforma Unicauca en Cifras, es posible consultar información estadística sobre estudiantes, docentes, investigación, calidad académica, egresados, infraestructura y otros aspectos de la vida universitaria.'
        },
        {
          type: 'p',
          text: 'Estos indicadores permiten comprender la dimensión institucional de la Universidad y destacar su compromiso con la formación, la generación de conocimiento y la transformación de la sociedad.'
        },
        { type: 'h', text: 'Consulta la información institucional' },
        {
          type: 'links',
          items: [
            {
              label: 'Consultar Unicauca en Cifras',
              url: 'https://www.unicauca.edu.co/unicauca-en-cifras/'
            },
            {
              label: 'Consultar estadísticas de estudiantes',
              url: 'https://app.powerbi.com/view?r=eyJrIjoiZWUzZTdjOTEtNzZkZi00ZjM1LTkwYjYtMmU0ZjY3ZWQ2NTdiIiwidCI6ImU4MjE0OTM3LTIzM2ItNGIzNi04NmJmLTBiNWYzMzM3YmVlMSIsImMiOjF9'
            }
          ]
        },
        {
          type: 'p',
          text: 'Fuente: Oficina de Planeación y Desarrollo Institucional de la Universidad del Cauca.'
        }
      ]
    },
    en: {
      title: 'Unicauca in numbers',
      slogan: 'Discover the institutional scope of Universidad del Cauca.',
      content: [
        {
          type: 'p',
          text: 'Getting to know Universidad del Cauca also means recognizing its growth, academic community and contribution to education, science and regional development.'
        },
        {
          type: 'p',
          text: 'Through the Unicauca in Numbers platform, visitors can consult statistics about students, faculty, research, academic quality, graduates, infrastructure and other aspects of university life.'
        },
        {
          type: 'p',
          text: 'These indicators help explain the institutional scope of the University and highlight its commitment to education, knowledge generation and social transformation.'
        },
        { type: 'h', text: 'Explore institutional information' },
        {
          type: 'links',
          items: [
            {
              label: 'View Unicauca in Numbers',
              url: 'https://www.unicauca.edu.co/unicauca-en-cifras/'
            },
            {
              label: 'View student statistics',
              url: 'https://app.powerbi.com/view?r=eyJrIjoiZWUzZTdjOTEtNzZkZi00ZjM1LTkwYjYtMmU0ZjY3ZWQ2NTdiIiwidCI6ImU4MjE0OTM3LTIzM2ItNGIzNi04NmJmLTBiNWYzMzM3YmVlMSIsImMiOjF9'
            }
          ]
        },
        {
          type: 'p',
          text: 'Source: Planning and Institutional Development Office of Universidad del Cauca.'
        }
      ]
    }
  }
]

/* =========================================================
   ICONOS SVG
========================================================= */

const ICONS = {
  layers: (
    <>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
    </>
  ),
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10" />
      <path d="M10 20V4" />
      <path d="M16 20v-8" />
      <path d="M22 20H2" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="7" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z" />
    </>
  ),
  book: (
    <>
      <path d="M12 7v14" />
      <path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13h-5a4 4 0 0 0-4 3 4 4 0 0 0-4-3H3z" />
    </>
  ),
  cpu: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" />
    </>
  )
}

function Icon({ name, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  )
}

/* =========================================================
   UTILIDAD DE NAVEGACIÓN
========================================================= */

function getHomeHref() {
  return window.location.hash.startsWith('#/') ? '#/' : '/'
}

/* =========================================================
   ESTILOS
========================================================= */

const HERO_HEIGHT = 680

const CSS = `
/* Elimina el marco decorativo del contenedor de PageShell que rodea esta página */
*:has(> .sn-page-wide) {
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  background-color: transparent !important;
  padding-top: 0 !important;
  margin-top: 0 !important;
}
.sn-page-wide {
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100vw - 70px);
  max-width: 1800px;
  margin: var(--sn-top, -30px) 0 0; /* altura del banner: se controla en index.css (--sn-top) */
  box-sizing: border-box;
}

.sn-page-heading {
  padding: 28px 3% 10px;
}

.sn-page-heading h1 {
  margin: 0 0 10px;
  color: #ffffff;
  font-size: clamp(34px, 3.2vw, 48px);
  line-height: 1.12;
  font-weight: 800;
}

.sn-page-heading p {
  margin: 0;
  color: #d9d3ec;
  font-size: clamp(15px, 1.2vw, 18px);
  line-height: 1.5;
}

.sn-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  column-gap: 36px;
  row-gap: 30px;
  justify-content: stretch;
  padding: 30px 3% 60px;
  align-items: start;
}

.sn-menu { margin-top: 170px; width: 100%; transform: none; }

.sn-item { transition: background .2s; }

.sn-item:hover {
  background: rgba(138, 48, 235, .35) !important;
}

.sn-item:focus-visible,
.sn-crumb:focus-visible,
.sn-back:focus-visible {
  outline: 2px solid #d59aff;
  outline-offset: 2px;
}

.sn-crumb {
  color: #24184e;
  text-decoration: none;
}

.sn-crumb:hover {
  color: #6228d7;
  text-decoration: underline;
}

.sn-bg-img {
  animation: sn-fade .5s ease;
}

@keyframes sn-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.sn-section-content {
  width: 100%;
  max-height: none;
  overflow: visible;
  padding-right: 0;
}

.sn-section-content::-webkit-scrollbar {
  width: 7px;
}

.sn-section-content::-webkit-scrollbar-track {
  background: rgba(255,255,255,.12);
  border-radius: 10px;
}

.sn-section-content::-webkit-scrollbar-thumb {
  background: #a64dff;
  border-radius: 10px;
}

.sn-content-image {
  display: block;
  width: 100%;
  max-width: 650px;
  max-height: 280px;
  object-fit: cover;
  border-radius: 9px;
  margin: 18px 0 24px;
}

.sn-content-link {
  display: inline-block;
  margin: 7px 10px 7px 0;
  padding: 11px 15px;
  border-radius: 5px;
  background: #7135c5;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background .2s ease;
}

.sn-content-link:hover {
  background: #914ee8;
}

@media (prefers-reduced-motion: reduce) {
  .sn-bg-img { animation: none; }
}

@media (max-width: 980px) {
  .sn-page-wide {
    width: calc(100vw - 32px);
    margin-top: var(--sn-top, -30px);
  }

  .sn-grid {
    grid-template-columns: 1fr;
    padding: 30px 6% 50px;
  }

  .sn-video-centered {
    left: 50% !important;
  }

  .sn-menu {
    margin-top: 0;
    max-width: 100%;
    transform: none;
  }
}

@media (max-width: 600px) {
  .sn-section-content {
    max-height: none;
    overflow: visible;
  }
}
`

/* =========================================================
   COMPONENTE PRINCIPAL
========================================================= */

export default function SobreNosotros() {
  const t = useT(TEXT)

  const isEnglish = t.title === TEXT.en.title
  const language = isEnglish ? 'en' : 'es'

  const [activeId, setActiveId] = useState(null)
  const [failedImages, setFailedImages] = useState([])

  const activeSection = MENU.find(item => item.id === activeId) || null

  const wanted = activeSection?.image || DEFAULT_IMAGE

  const backgroundImage = failedImages.includes(wanted)
    ? DEFAULT_IMAGE
    : wanted

  const handleImageError = () => {
    setFailedImages(current =>
      current.includes(wanted) ? current : [...current, wanted]
    )
  }

  const selectSection = (id) => {
    setActiveId(current => current === id ? null : id)
  }

  const closeSection = (e) => {
    e.preventDefault()
    setActiveId(null)
  }

  return (
    <PageShell title="" intro="">
      <style>{CSS}</style>

      <div
        className="sn-page-wide"
        style={{
          background: 'linear-gradient(135deg, #08061b 0%, #12092e 45%, #090721 100%)',
          color: '#ffffff',
          minHeight: '100vh',
          fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
        }}
      >

        {/* TÍTULO PRINCIPAL ALINEADO CON EL CONTENIDO */}


        {/* HERO */}
        <section style={{ position: 'relative', overflow: 'hidden' }}>

          {/* IMAGEN DE FONDO */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: `${HERO_HEIGHT}px`,
              WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)'
            }}
          >
            <img
              key={backgroundImage}
              className="sn-bg-img"
              src={img(backgroundImage)}
              alt=""
              onError={handleImageError}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center'
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(8,5,32,.92) 0%, rgba(12,7,45,.7) 38%, rgba(20,10,55,.2) 72%, rgba(8,5,30,.1) 100%)'
              }}
            />
          </div>

          <div className="sn-grid">

            {/* COLUMNA IZQUIERDA */}
            <div style={{ width: '100%', minWidth: 0 }}>

              {!activeSection && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    color: '#e7defc',
                    letterSpacing: '6px',
                    fontSize: '13px',
                    marginBottom: '14px'
                  }}
                >
                  <span
                    style={{
                      width: '46px',
                      height: '3px',
                      background: '#a64dff',
                      borderRadius: '2px'
                    }}
                  />
                  {t.program}
                </div>
              )}

              {/* TÍTULO */}
              {activeSection ? (
                <h1
                  key={activeSection.id}
                  className="sn-bg-img"
                  style={{
                    fontSize: 'clamp(28px, 4vw, 48px)',
                    lineHeight: 1.15,
                    margin: '16px 0 0',
                    fontWeight: 800,
                    letterSpacing: '1px',
                    background: 'linear-gradient(90deg,#ffffff 20%,#c89bff 70%,#9a4dff)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent'
                  }}
                >
                  {activeSection[language].title}
                </h1>
              ) : (
                <h1
                  style={{
                    fontSize: 'clamp(28px, 4vw, 48px)',
                    lineHeight: 1.15,
                    margin: 0,
                    fontWeight: 800,
                    letterSpacing: '1px'
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      background: 'linear-gradient(180deg,#ffffff 30%,#d9c8ff 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent'
                    }}
                  >
                    {t.engineering}
                  </span>

                  <span
                    style={{
                      display: 'block',
                      background: 'linear-gradient(90deg,#f1e6ff,#b86cff 60%,#8f3dff)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent'
                    }}
                  >
                    {t.physics}
                  </span>
                </h1>
              )}

              {/* FRASE DESCRIPTIVA */}
              <h2
                style={{
                  color: '#e4defa',
                  fontSize: 'clamp(17px, 1.7vw, 21px)',
                  fontWeight: 400,
                  lineHeight: 1.3,
                  maxWidth: '560px',
                  margin: '28px 0 0'
                }}
              >
                {activeSection ? activeSection[language].slogan : t.slogan}
              </h2>

              {activeSection ? (

                /* CONTENIDO DE LA SECCIÓN */
                <div style={{ marginTop: '35px' }}>
                  <SectionContent
                    content={activeSection[language].content}
                  />

                  <a
                    href="#"
                    onClick={closeSection}
                    className="sn-back"
                    style={{
                      color: '#d59aff',
                      fontSize: '14px',
                      textDecoration: 'none'
                    }}
                  >
                    {t.backToGeneral}
                  </a>
                </div>

              ) : (

                <>
                  {/* CARACTERÍSTICAS */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '26px',
                      marginTop: '26px',
                      flexWrap: 'wrap'
                    }}
                  >
                    <Feature icon="book" text={t.formation} />
                    <Feature icon="bulb" text={t.thinking} />
                    <Feature icon="cpu" text={t.solutions} last />
                  </div>

                  {/* INFORMACIÓN GENERAL */}
                  <div style={{ marginTop: '44px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '18px',
                        marginBottom: '16px'
                      }}
                    >
                      <span
                        style={{
                          width: '52px',
                          height: '3px',
                          background: '#a64dff',
                          borderRadius: '2px',
                          flexShrink: 0
                        }}
                      />

                      <h2
                        style={{
                          margin: 0,
                          fontSize: 'clamp(20px, 1.8vw, 23px)',
                          fontWeight: 600
                        }}
                      >
                        {t.generalTitle}
                      </h2>
                    </div>

                    {t.generalInfo.map((paragraph, index) => (
                      <p
                        key={index}
                        style={{
                          maxWidth: '720px',
                          color: '#ece9f7',
                          fontSize: '17.5px',
                          lineHeight: 1.7,
                          margin: '0 0 10px'
                        }}
                      >
                        {paragraph}
                      </p>
                    ))}
                    {/* VIDEO INTEGRADO EN INFORMACIÓN GENERAL */}
                    <div
                      className="sn-video-centered"
                      style={{
                        width: 'min(850px, calc(100vw - 80px))',
                        maxWidth: 'none',
                        aspectRatio: '16 / 9',
                        position: 'relative',
                        left: 'calc(50% + 218px)',
                        transform: 'translateX(-50%)',
                        margin: '30px 0 10px',
                        display: 'flex',
                        justifyContent: 'center',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        background: '#08061b',
                        boxShadow: '0 12px 35px rgba(0,0,0,.35)'
                      }}
                    >
                      <iframe
                        src="https://www.youtube-nocookie.com/embed/vDR51ozDRIU?start=3"
                        title="Video del Programa de Ingeniería Física"
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        style={{
                          display: 'block',
                          width: '100%',
                          height: '100%',
                          border: 0
                        }}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* MENÚ LATERAL */}
            <aside
              className="sn-menu"
              style={{
                padding: '30px 27px',
                borderRadius: '16px',
                background: 'linear-gradient(160deg,rgba(30,16,78,.94),rgba(12,8,42,.94))',
                border: '1px solid rgba(160,105,255,.5)',
                boxShadow: '0 20px 60px rgba(0,0,0,.55)',
                backdropFilter: 'blur(6px)'
              }}
            >
              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  lineHeight: 1.25,
                  letterSpacing: '.5px',
                  paddingBottom: '14px'
                }}
              >
                {t.explore}
                <br />
                {t.programMenu}
              </div>

              <nav aria-label={`${t.explore} ${t.programMenu}`}>
                {MENU.map(item => {
                  const isActive = activeId === item.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectSection(item.id)}
                      className="sn-item"
                      aria-pressed={isActive}
                      style={{
                        width: '100%',
                        display: 'grid',
                        gridTemplateColumns: '40px 1fr 20px',
                        alignItems: 'center',
                        gap: '8px',
                        minHeight: '57px',
                        padding: '8px 10px',
                        color: '#ffffff',
                        fontSize: '16px',
                        fontFamily: 'inherit',
                        textAlign: 'left',
                        cursor: 'pointer',
                        border: 'none',
                        borderTop: '1px solid rgba(180,130,255,.2)',
                        background: isActive
                          ? 'linear-gradient(90deg,rgba(138,48,235,.55),rgba(82,30,165,.3))'
                          : 'transparent'
                      }}
                    >
                      <span style={{ color: '#c9a2ff', display: 'flex' }}>
                        <Icon name={item.icon} size={27} />
                      </span>

                      <span>{item[language].title}</span>

                      <span
                        aria-hidden="true"
                        style={{ fontSize: '22px', color: '#d59aff' }}
                      >
                        ›
                      </span>
                    </button>
                  )
                })}
              </nav>
            </aside>

          </div>
        </section>
      </div>
    </PageShell>
  )
}

/* =========================================================
   COMPONENTE FEATURE
========================================================= */

function Feature({ icon, text, last }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        paddingRight: last ? 0 : '26px',
        borderRight: last ? 'none' : '1px solid rgba(255,255,255,.25)'
      }}
    >
      <span
        style={{
          color: '#b873ff',
          display: 'flex',
          filter: 'drop-shadow(0 0 8px rgba(190,90,255,.6))'
        }}
      >
        <Icon name={icon} size={38} />
      </span>

      <span
        style={{
          lineHeight: 1.25,
          color: '#f5f0ff',
          fontSize: '14px',
          maxWidth: '110px'
        }}
      >
        {text}
      </span>
    </div>
  )
}

/* =========================================================
   COMPONENTE DE CONTENIDO
   Tipos:
   h       = subtítulo
   p       = párrafo
   list    = lista
   image   = imagen dentro del contenido
   links   = enlaces externos
========================================================= */

function SectionContent({ content }) {
  const blocks = Array.isArray(content)
    ? content
    : [{ type: 'p', text: content }]

  const textStyle = {
    color: '#ece9f7',
    fontSize: '17.5px',
    lineHeight: 1.7
  }

  return (
    <div className="sn-section-content">
      <div
        style={{
          maxWidth: '720px',
          margin: '0 0 20px',
          paddingLeft: '18px',
          borderLeft: '3px solid #a64dff'
        }}
      >
        {blocks.map((block, index) => {

          if (block.type === 'h') {
            return (
              <h3
                key={index}
                style={{
                  margin: index === 0 ? '0 0 10px' : '28px 0 10px',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#e1a6ff'
                }}
              >
                {block.text}
              </h3>
            )
          }

          if (block.type === 'list') {
            const ListTag = block.style ? 'ol' : 'ul'

            return (
              <ListTag
                key={index}
                style={{
                  ...textStyle,
                  margin: '0 0 14px',
                  paddingLeft: '26px',
                  listStyleType: block.style || 'disc'
                }}
              >
                {block.items.map((item, i) => (
                  <li key={i} style={{ marginBottom: '10px' }}>
                    {item}
                  </li>
                ))}
              </ListTag>
            )
          }

          if (block.type === 'image') {
            return (
              <img
                key={index}
                className="sn-content-image"
                src={img(block.src)}
                alt={block.alt || ''}
                loading="lazy"
              />
            )
          }

          if (block.type === 'links') {
            return (
              <div key={index} style={{ margin: '12px 0 20px' }}>
                {block.items.map((item, i) => (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sn-content-link"
                  >
                    {item.label} ↗
                  </a>
                ))}
              </div>
            )
          }

          return (
            <p
              key={index}
              style={{ ...textStyle, margin: '0 0 14px' }}
            >
              {block.text}
            </p>
          )
        })}
      </div>
    </div>
  )
}
