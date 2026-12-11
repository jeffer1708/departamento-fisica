// Introducción a la Teoría de la Relatividad — Microcurrículo.
export default {
  hoursPerWeek: 4, 
  lastEdit: '2024-01-01', 
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Teoría', 
    area: 'Física',
    description: [
      'El curso de Introducción a la Teoría de la Relatividad ofrece un recorrido fundamental por los pilares de la física moderna, comenzando con la Relatividad Especial de Einstein y culminando con las bases de la Relatividad General.',
      'En la primera parte, se analiza el colapso del espacio y tiempo absolutos de la física clásica, la búsqueda del éter, y cómo los postulados de Einstein y las transformaciones de Lorentz redefinen conceptos como la simultaneidad, la longitud y el tiempo. Se estudia la estructura geométrica del espacio-tiempo de Minkowski y la formulación covariante del electromagnetismo.',
      'La segunda parte introduce las herramientas matemáticas necesarias (tensores, geometría diferencial) para abordar los principios de la Relatividad General, la transformación del campo electromagnético en presencia de gravedad, y las implicaciones de la equivalencia masa-energía. Finalmente, se exploran los retos y desafíos actuales de la física fundamental como la cosmología, la astrofísica y los agujeros negros.'
    ],
    objectives: [
      'Comprender los postulados fundamentales de la Relatividad Especial y su ruptura con la mecánica newtoniana.',
      'Manejar el formalismo matemático de los tensores y la geometría del espacio-tiempo.',
      'Aplicar las transformaciones de Lorentz y la formulación covariante a problemas de electromagnetismo y mecánica relativista.',
      'Introducir los conceptos básicos de la Relatividad General y sus implicaciones en la cosmología y astrofísica moderna.'
    ],
    specificObjectives: [
      'Analizar los experimentos que llevaron a la caída del éter (Michelson-Morley, Fizeau).',
      'Interpretar los diagramas de espacio-tiempo y la causalidad en la relatividad especial.',
      'Calcular efectos como la dilatación del tiempo, contracción de longitudes y efecto Doppler relativista.',
      'Comprender la estructura geométrica del espacio-tiempo (intervalo, cono de luz).',
      'Dominar el álgebra tensorial y las transformaciones de coordenadas generales.',
      'Aplicar las leyes de conservación y el tensor de energía-momento.'
    ],
    units: [
      {
        title: 'PARTE I: RELATIVIDAD ESPECIAL DE EINSTEIN - Capítulo 1: Espacio y Tiempo antes de Einstein',
        topics: [
          '1.1 Espacio y tiempo absoluto',
          '1.2 Propiedades geométricas del espacio',
          '1.3 Galileo y las leyes del movimiento',
          '1.4 Marcos inerciales',
          '1.5 Cambio de coordenadas entre marcos en movimiento',
          '1.6 Principio de inercia',
          '1.7 Principio de relatividad',
          '1.8 Fenómenos físicos y sistemas de referencia privilegiados',
          '1.9 Electromagnetismo de Maxwell'
        ]
      },
      {
        title: 'Capítulo 2: En búsqueda del éter',
        topics: [
          '2.1 Introducción',
          '2.2 Los dos modelos de la luz',
          '2.3 Primera determinación de la luz velocidad de la luz',
          '2.4 Aberración de la luz',
          '2.5 Primer método terrestre para medir c',
          '2.6 Éter luminífero',
          '2.7 En busca del movimiento absoluto de la tierra: el arrastre del éter',
          '2.8 Experimento de Fizeau',
          '2.9 Experimento de Hoek',
          '2.10 Experimento de Airy',
          '2.11 Experimento de Michelson y Morley',
          '2.12 Contracción de la longitud FitzGerald-Lorentz',
          '2.13 El ocaso del éter'
        ]
      },
      {
        title: 'Capítulo 3: Espacio y Tiempo en Relatividad Especial',
        topics: [
          '3.1 Introducción',
          '3.2 Postulados de la relatividad especial',
          '3.3 Contracciones de longitud y dilataciones del tiempo',
          '3.4 Composición de movimientos',
          '3.5 Interpretación del experimento de Fizeau',
          '3.6 Componentes transversales de la velocidad',
          '3.7 La noción de simultaneidad',
          '3.8 Eventos y líneas del universo',
          '3.9 Coordenadas de S en el espacio-tiempo, diagrama de S',
          '3.10 Transformaciones de Lorentz',
          '3.11 Comparación de relojes en marcos diferentes',
          '3.12 Transformaciones de velocidad y aceleración',
          '3.13 Paradojas. Vestigios del pensamiento clásico',
          '3.14 Efecto Doppler',
          '3.15 Transformación de rayos de luz',
          '3.16 Transformación de una onda plana',
          '3.17 Propagación de la luz en medios materiales'
        ]
      },
      {
        title: 'Capítulo 4: Estructura Geométrica del Espacio-Tiempo',
        topics: [
          '4.1 Intervalo',
          '4.2 Calibración de la hipérbola',
          '4.3 Cono de Luz',
          '4.4 Eventos separados temporalmente',
          '4.5 Paradoja de Twin',
          '4.6 Eventos separados espacialmente',
          '4.7 Parámetro de velocidad: rapidez',
          '4.8 Rotación de Wigner'
        ]
      },
      {
        title: 'PARTE II: BASES DE RELATIVIDAD GENERAL - Interludio Matemático: Tensores',
        topics: [
          'IM1. Pseudo tensores, tensores duales',
          'IM2. Tensores en coordenadas generales',
          'IM3. Jacobianos',
          'IM4. Formas diferenciales',
          'IM5. Formas integrales',
          'IM6. Lecturas adicionales'
        ]
      },
      {
        title: 'Capítulo 5: Herramientas Matemáticas',
        topics: [
          '5.1 Introducción',
          '5.2 Teoría de los Espacios lineales',
          '5.3 Nociones de tensores y operaciones',
          '5.4 Geometría euclidiana',
          '5.5 Geometría de Lorentz',
          '5.6 Transformaciones',
          '5.7 Marcos de referencia tetra dimensionales'
        ]
      },
      {
        title: 'Capítulo 6: Transformación del Campo Electromagnético',
        topics: [
          '6.1 Ondas electromagnéticas planas',
          '6.2 Transformación de E y B',
          '6.3 Transformaciones de carga y corriente',
          '6.4 Campos de cargas que se mueven uniformemente',
          '6.5 Transformación de potenciales',
          '6.6 Campos en medios materiales',
          '6.7 Campos de movimiento de dipolos',
          '6.8 Transformación de Lorentz de la fuerza',
          '6.9 Campos electromagnéticos invariantes'
        ]
      },
      {
        title: 'Capítulo 7: Energía y Momentum',
        topics: [
          '7.1 Leyes de conservación',
          '7.2 Energía y momento de una partícula',
          '7.3 Invariante energía-momento. Fuerza',
          '7.4 Movimiento de cargas en campos uniformes',
          '7.5 Momento y marcos inerciales',
          '7.6 Fenómenos generados desde la equivalencia masa-energía',
          '7.7 Centros de inercia',
          '7.8 Colisiones elásticas',
          '7.9 Interacción entre la radiación electromagnética y la materia'
        ]
      },
      {
        title: 'Capítulo 8: Retos y Desafíos a partir de la Relatividad',
        topics: [
          '8.1 Introducción a la Cosmología',
          '8.2 Gravitación',
          '8.3 Astrofísica',
          '8.4 El universo homogéneo e isotrópico',
          '8.5 La expansión de universo',
          '8.6 Aceleradores de partículas'
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará mediante clases magistrales para la exposición de los fundamentos teóricos, complementadas con sesiones de resolución de problemas y análisis de casos.',
      'Se fomentará la discusión en clase sobre las paradojas y experimentos mentales clásicos de la relatividad.',
      'Los estudiantes realizarán trabajos de consulta sobre aplicaciones modernas de la relatividad (GPS, agujeros negros, ondas gravitacionales).'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente, concertando con los estudiantes el primer día de clase las ponderaciones y fechas de las evaluaciones.',
    bibliography: [
      'Resnick, R. (1992). Introducción a la Teoría Especial de la Relatividad. Limusa.',
      'Taylor, E. F., & Wheeler, J. A. (1992). Spacetime Physics. W. H. Freeman.',
      'Schutz, B. F. (2009). A First Course in General Relativity. Cambridge University Press.',
      "Hartle, J. B. (2003). Gravity: An Introduction to Einstein's General Relativity. Addison-Wesley.",
      'Landau, L. D., & Lifshitz, E. M. (1975). The Classical Theory of Fields. Pergamon Press.'
    ],
  },
}