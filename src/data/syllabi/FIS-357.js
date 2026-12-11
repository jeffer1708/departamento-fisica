// Métodos no Destructivos de Análisis (FIS-352) — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 56, lab: 0, workshops: 8, consultation: 32, independent: 48, defense: 0 }, // Total: 144 horas
  es: {
    modality: 'Teórica',
    area: 'Física Aplicada / Instrumentación',
    description: [
      'El estudio y comprensión del principio de funcionamiento de los instrumentos analíticos modernos requiere del entendimiento de los principios fundamentales en los que se basan estos sistemas de medida. Este paso es necesario para tener la capacidad de elegir de forma adecuada entre las distintas alternativas para resolver un problema analítico; solo así se podrán valorar las dificultades inherentes a las medidas físicas y establecer un criterio respecto a las limitaciones de las medidas instrumentales en cuanto a la sensibilidad, precisión y exactitud.'
    ],
    objectives: [
      'Mostrar al estudiante un tratamiento completo de los principios fundamentales en los que se basan los instrumentos de medida modernos.',
      'Proporcionar al estudiante una introducción a los principios de funcionamiento de los análisis espectroscópicos y no espectroscópicos.',
      'Ampliar el conocimiento de los tipos de instrumentos y técnicas actualmente disponibles, así como sus ventajas y limitaciones.'
    ],
    specificObjectives: [
      // El PDF no lista objetivos específicos de forma explícita
    ],
    units: [
      {
        title: '1. Introducción',
        topics: [
          '1.1. Definición y clasificación de los métodos ópticos de análisis.',
          '1.2. Métodos ópticos espectroscópicos.',
          '1.3. Métodos ópticos no espectroscópicos.'
        ]
      },
      {
        title: '2. Fenómenos Acusto-Ópticos',
        topics: []
      },
      {
        title: '3. Espectroscopia de Resonancia Magnética y de Resonancia de Spin Electrónico',
        topics: [
          '3.1. Teoría de la resonancia magnética y de la resonancia de Spin electrónica.',
          '3.2. Instrumentación.',
          '3.3. Aplicaciones.'
        ]
      },
      {
        title: '4. Absorción, Emisión y Difracción de Rayos X',
        topics: [
          '4.1. Teoría.',
          '4.2. Interacción de rayos X con la materia.',
          '4.3. Detección de rayos X.',
          '4.4. Métodos de absorción, emisión y difracción de rayos X.'
        ]
      },
      {
        title: '5. Refractometría e Interferometría',
        topics: [
          '5.1. Teoría.',
          '5.2. Instrumentación.',
          '5.3. Aplicaciones.'
        ]
      },
      {
        title: '6. Turbidimetría y Nefelometría',
        topics: [
          '6.1. Teoría.',
          '6.2. Instrumentación.',
          '6.3. Fuentes y detectores.',
          '6.4. Aplicaciones.'
        ]
      },
      {
        title: '7. Espectrofotometría Ultravioleta y Visible',
        topics: [
          '7.1. Teoría de la absorción.',
          '7.2. Instrumentos ópticos.',
          '7.3. Fuentes de radiación.',
          '7.4. Filtros y monocromadores.',
          '7.5. Detectores de radiación.',
          '7.6. Diseño básico de instrumentos ópticos.',
          '7.7. Aplicaciones.'
        ]
      },
      {
        title: '8. Espectrofotometría de Infrarrojo',
        topics: [
          '8.1. Teoría de la absorción infrarroja.',
          '8.2. Estado físico de la muestra.',
          '8.3. Instrumentos ópticos de infrarrojo.',
          '8.4. Monocromadores.',
          '8.5. Detectores.',
          '8.6. Diseño básico de instrumentos de infrarrojo.',
          '8.7. Aplicaciones.'
        ]
      },
      {
        title: '9. Espectroscopia de Emisión',
        topics: [
          '9.1. Tipos de espectros de emisión.',
          '9.2. Instrumentación.',
          '9.3. Monocromadores.',
          '9.4. Detectores.',
          '9.5. Aplicaciones.'
        ]
      },
      {
        title: '10. Espectroscopia Raman',
        topics: [
          '10.1. Teoría.',
          '10.2. Instrumentación.',
          '10.3. Monocromadores.',
          '10.4. Detectores.',
          '10.5. Aplicaciones.'
        ]
      },
      {
        title: '11. Espectroscopia de Microondas',
        topics: [
          '11.1. Teoría.',
          '11.2. Instrumentación.',
          '11.3. Fuentes de radiación.',
          '11.4. Medidores de onda.',
          '11.5. Detectores.',
          '11.6. Aplicaciones.'
        ]
      }
    ],
    methodology: [
      'El desarrollo de esta materia se llevará a cabo a través de actividades de docencia directa y talleres dirigidos.',
      'Adicionalmente, los estudiantes contarán con horas de consulta al profesor y realizarán un trabajo independiente orientado por su docente.',
      'Se entregará periódicamente preguntas y problemas de cada unidad para ser resueltos por los estudiantes.',
      'Se orientará sobre las dificultades presentadas en el desarrollo de los temas, una vez los estudiantes hayan demostrado un estudio previo de estos tópicos y se estimulará la consulta estudiantil para asesorar sobre las dudas, intereses o dificultades acerca de los tópicos del curso.'
    ],
    evaluation: 'Se evaluará con tres pruebas escritas, trabajos experimentales, desarrollo de talleres y exposiciones.',
    bibliography: [
      'Eugene D. Olsen. Métodos ópticos de Análisis. Editorial Reverté, 1986.',
      'Skoog, Holler y Nieman. Principios de Análisis Instrumental. McGraw-Hill, 2000.',
      'Angel Vales Pérez, Jesús Ma. Alonso Girón. Radiación Infrarroja y Ultravioleta. McGraw-Hill, 1998.',
      'José Manuel Cabrera Fernández. Física. Editorial López Pérez. Óptica Electromagnética. Vol. II. Addison Wesley/Universidad Autónoma de Madrid, 2000.',
      'Ditchburn R. W. Óptica. Reverté, Barcelona 1982.',
      'Hecht, E. Óptica. Addison Wesley, 2000.',
      'Lansberg G. S., Óptica. Mir 1983.'
    ],
  },
}