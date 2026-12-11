// Estado Sólido (FIS-423) — Microcurrículo, Universidad del Cauca. Última edición: 09/12/2015.
export default {
  hoursPerWeek: 4,
  lastEdit: '2015-12-09',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Física',
    description: [
      'El curso de Estado Sólido presenta de una manera elemental los aspectos principales de la física de sólidos, haciendo particular énfasis en las excitaciones elementales. Se busca que los estudiantes comprendan los aspectos básicos que serán manejados en cursos posteriores y que apliquen los conceptos teóricos básicos de la física a sistemas de muchas partículas.',
      'A lo largo del curso, se abordan temas como la difracción en cristales, vibraciones atómicas, calor específico, teoría del electrón libre, teoría de bandas, semiconductores, y propiedades magnéticas y ópticas de los materiales.'
    ],
    objectives: [
      'Presentar de una manera elemental los aspectos principales de la física de sólidos, haciendo particular énfasis a las excitaciones elementales.',
      'Lograr por parte de los estudiantes la comprensión de los aspectos básicos a ser manejados en los cursos posteriores.',
      'Aplicar los conceptos teóricos básicos de la física a sistemas de muchas partículas.',
      'Despertar en el estudiante un espíritu crítico para comprender los fenómenos naturales.'
    ],
    specificObjectives: [
      // El PDF no lista objetivos específicos de forma explícita, se pueden inferir del contenido
      'Comprender la difracción de ondas en cristales y la red recíproca.',
      'Analizar las vibraciones atómicas y los modos normales en sólidos.',
      'Estudiar el calor específico desde las teorías de Einstein y Debye.',
      'Aplicar la teoría del electrón libre en metales.',
      'Comprender la teoría de bandas de sólidos y su aplicación a metales, aisladores y semiconductores.',
      'Analizar las propiedades magnéticas y ópticas de los materiales.'
    ],
    units: [
      {
        title: '1. Difracción en Cristales - Red Recíproca',
        topics: [
          'Introducción.',
          'Difracción de ondas en cristales.',
          'Ley de Bragg.',
          'Análisis de Fourier.',
          'Vectores de la Red Recíproca.',
          'Condiciones de Difracción.',
          'Ecuaciones de Laue.',
          'Zonas de Brillouin.',
          'Red recíproca para una red sc, bcc y fcc.',
          'Factor de Estructura.',
          'Factor de forma atómica.',
          'Difracción de Rayos X.',
          'Métodos de difracción de Rayos X.',
          'Determinación de estructuras por Rayos X.'
        ]
      },
      {
        title: '2. Vibraciones Atómicas',
        topics: [
          'Modos normales.',
          'Cadena lineal monoatómica.',
          'Cadena lineal biatómica.',
          'Vibraciones atómicas en tres dimensiones.',
          'Vibraciones superficiales.',
          'Constantes elásticas.',
          'Cuantización de ondas elásticas – Fonones.'
        ]
      },
      {
        title: '3. Calor Específico',
        topics: [
          'Calor específico fonónico.',
          'Ley de Dulong y Petit para el calor específico fonónico.',
          'Teoría de Einstein sobre el calor específico fonónico.',
          'Teoría de Debye sobre la capacidad calorífica.',
          'Conductividad térmica en los metales.',
          'Densidad de estados electrónicos.',
          'Energía de Fermi.',
          'Calor específico asociado a los electrones.',
          'Conductividad eléctrica en los metales.',
          'Efecto Hall.',
          'Ley de Wiedemann-Franz.'
        ]
      },
      {
        title: '4. Teoría del Electrón Libre en Metales',
        topics: [
          'Modelo del electrón libre clásico.',
          'Modelo del electrón libre cuántico.',
          'Aplicaciones del modelo de gas de Fermi.',
          'Propiedades térmicas.',
          'Propiedades de transporte.',
          'Propiedades químicas.',
          'Propiedades mecánicas.'
        ]
      },
      {
        title: '5. Teoría de Bandas de Sólidos',
        topics: [
          'Introducción.',
          'Teorema de Bloch.',
          'Modelo de Kronig-Penney.',
          'Movimientos de los electrones en una dimensión de acuerdo con la teoría de bandas.',
          'Metales – aisladores – semiconductores.',
          'Movimiento de los electrones en una red tridimensional.',
          'Modelo del electrón fuertemente ligado.',
          'Densidad de estados.'
        ]
      },
      {
        title: '6. Cristales Semiconductores',
        topics: [
          'Conductividad Intrínseca.',
          'Gap de energía.',
          'Ley de acción de las masas.',
          'Concentración de portadores intrínsecos.',
          'Conductividad extrínseca.',
          'Estados de impurezas.',
          'Bandas de energía.',
          'Semiconductores tipo P.',
          'Semiconductores tipo N.',
          'Uniones PN diodos.',
          'Transistores.'
        ]
      },
      {
        title: '7. Propiedades Magnéticas de los Materiales',
        topics: [
          'Introducción.',
          'Diamagnetismo y Paramagnetismo.',
          'Magnetización espontánea y ferromagnetismo.',
          'Ferrimagnetismo y Antiferromagnetismo.',
          'Ondas de Spin.',
          'Fenómenos de resonancia magnética.'
        ]
      },
      {
        title: '8. Propiedades Ópticas de los Materiales',
        topics: [
          'Introducción.',
          'Teoría Clásica.',
          'Formulación cuántica de las propiedades ópticas.',
          'Aplicaciones a los materiales.',
          'Cristales iónicos.',
          'Semiconductores.',
          'Luminiscencia.',
          'Láseres.'
        ]
      }
    ],
    methodology: [
      'El desarrollo de esta materia se llevará a cabo a través de actividades de docencia directa y talleres dirigidos.',
      'Adicionalmente, los estudiantes contarán con horas de consulta al profesor y realizarán un trabajo independiente orientado por su docente.',
      'Se entregará periódicamente preguntas y problemas de cada unidad para ser resueltos por los estudiantes.',
      'Se orientará sobre las dificultades presentadas en el desarrollo de los temas, una vez los estudiantes hayan demostrado un estudio previo de estos tópicos y se estimulará la consulta estudiantil para asesorar sobre las dudas, intereses o dificultades acerca de los tópicos del curso.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, exámenes y problemas aplicados.',
    bibliography: [
      'Kittel, Charles. Solid State Physics, sexta edición en inglés.',
      'Ashcroft, N. W.; Mermin, N. D. Solid State Physics.',
      'Ibach, H.; Luth, H. Solid State Physics. Springer-Verlag.',
      'Christman, Richard. Fundamentals of Solid State Physics. John Wiley & Sons. 1988.',
      'Dekker, J. Solid State Physics. Prentice-Hall, Inc. 1961.',
      'Barrett, R.; Nix, W. E.; Teterman, A. S. The Principles of Engineering Materials. Prentice-Hall, Inc. 1973.',
      'West, A. R. Basic Solid State Chemistry. John Wiley & Sons.'
    ],
  },
}