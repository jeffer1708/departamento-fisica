// Neumática — Microcurrículo.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 32, workshops: 0, consultation: 16, independent: 96, defense: 0 }, // Estimado, el PDF solo indica 4 h/semana
  es: {
    modality: 'Teórico-Práctica',
    area: 'Automatización / Mecánica',
    description: [
      'Este curso se orienta principalmente a desarrollar en el estudiante la capacidad de diseñar e implementar un sistema neumático y/o electro-neumático que permita dar solución a cierto requerimiento de automatización en un proceso industrial.',
      'A lo largo del curso, el estudiante comprenderá el flujo de señal y potencia a través de circuitos neumáticos y electro-neumáticos, identificando los dispositivos que los componen y aplicando los principios físicos de los gases y fluidos.'
    ],
    objectives: [
      'Desarrollar en el estudiante la capacidad de diseñar e implementar un sistema neumático y/o electro-neumático que permita dar solución a cierto requerimiento de automatización en un proceso industrial.'
    ],
    specificObjectives: [
      'Identificar y describir el funcionamiento de los dispositivos que forman parte de un sistema neumático y electro-neumático.',
      'Comprender el flujo de señal y potencia a través de un circuito neumático o electro-neumático.'
    ],
    units: [
      {
        title: 'Capítulo 1: Conceptos básicos',
        topics: [
          'Propiedades del aire.',
          'Ley del gas ideal.',
          'Proceso politrópico.',
          'Leyes básicas del flujo de fluidos.',
          'Flujo de aire a través de un orificio.'
        ]
      },
      {
        title: 'Capítulo 2: Elementos de sistemas neumáticos',
        topics: [
          'Estructura de sistemas neumáticos y flujo de las señales.',
          'Simbología.',
          'Producción, distribución y preparación de aire comprimido.',
          'Elementos de trabajo y mando: cilindros, tipos de cilindros, características técnicas de los cilindros, motores neumáticos, válvulas, tipos de válvulas.'
        ]
      },
      {
        title: 'Capítulo 3: Desarrollo de sistemas neumáticos',
        topics: [
          'Esquema de distribución, denominación de los componentes.',
          'Diagramas espacio-tiempo, diagramas espacio-fase.',
          'Accionamientos directo e indirecto de un cilindro de simple y de doble efecto.',
          'Funciones lógicas Y/O.',
          'Regulación velocidad en un cilindro, válvula de escape rápido.',
          'Mando en función de la presión.',
          'Mando en función del tiempo.',
          'Contadores de eventos.',
          'Módulos paso a paso.'
        ]
      },
      {
        title: 'Capítulo 4: Elementos eléctricos y electro-neumáticos',
        topics: [
          'Elementos de entrada de señales eléctricas: interruptores manuales con o sin retención.',
          'Interruptores mecánicos de final de carrera.',
          'Detectores de proximidad: inductivos, capacitivos, ópticos y de efecto Reed.',
          'Elementos de procesamiento de señales: relés, contactores, relés temporizados.',
          'Convertidor de señal neumático-eléctrico (presóstato).',
          'Electroválvulas.'
        ]
      },
      {
        title: 'Capítulo 5: Desarrollo de sistemas electro-neumáticos',
        topics: [
          'Mando de un cilindro de simple efecto y de doble efecto.',
          'Circuitos en paralelos y en serie.',
          'Mando del retroceso automático de un cilindro.',
          'Movimientos oscilantes de un cilindro de doble efecto.',
          'Circuito de autorretención.',
          'Mando de un cilindro de simple o de doble efecto con autorretención.',
          'Mandos con temporización.'
        ]
      },
      {
        title: 'Capítulo 6: Aplicaciones de la neumática y de la electro-neumática',
        topics: [
          'Manipulación de piezas: posicionamiento, alimentación, avance intermitente, dosificación.',
          'Accionamiento de puertas.',
          'Producción de piezas.'
        ]
      }
    ],
    methodology: [
      'El contenido de curso se desarrollará utilizando una técnica expositiva por parte del profesor, estudio independiente y trabajo en grupo por parte del estudiante.',
      'Además se complementará el contenido teórico con prácticas de laboratorio y simulación.'
    ],
    evaluation: 'La evaluación se realizará a través de exámenes escritos, trabajos escritos y proyectos debidamente sustentados.',
    bibliography: [
      'S. Broadbent and D. Bonner. Neumática Nivel Básico. Festo Didactic, 1991.',
      'H. Meixner and E. Saber. Introducción a la Electroneumática. Festo Didactic, 1990.',
      'W. Deppert and K. Stoll. Aplicaciones de la Neumática. Alfaomega-Marcombo, 2001.',
      'W. Deppert and K. Stoll. Dispositivos Neumáticos. Alfaomega-Marcombo, 2001.'
    ],
  },
}