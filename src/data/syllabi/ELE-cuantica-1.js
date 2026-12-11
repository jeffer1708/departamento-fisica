// Introducción a la Computación Cuántica (FIS-491) — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta si tienes la fecha exacta
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Teórica-Práctica',
    area: 'Física',
    description: [
      'Introducción a la Computación Cuántica está diseñada para estudiantes de matemáticas, ingeniería física, de sistemas y electrónica, y se enfoca en los fundamentos de la computación cuántica sin requerir un dominio profundo de cálculos matemáticos avanzados. En lugar de solucionar matemáticamente conceptos complejos como Hamiltonianos, autofunciones y autovalores, el curso se centrará en definir y entender de forma intuitiva los principios básicos de esta disciplina, explorando su interpretación física.',
      'Se repasarán nociones clave de álgebra lineal para comprender el funcionamiento de las compuertas cuánticas en los qubits (elementos fundamentales de la información cuántica) y se introducirán conceptos esenciales de unitariedad en operadores cuánticos. A través de un enfoque práctico y conceptual, los estudiantes aprenderán a analizar y visualizar cómo los estados cuánticos se manipulan y transforman, sentando las bases para un entendimiento inicial de las aplicaciones y el potencial revolucionario de la computación cuántica.',
      'Este curso es ideal para quienes desean familiarizarse con los conceptos clave de esta área emergente y comprender cómo las propiedades cuánticas, como la superposición y el entrelazamiento, permiten realizar operaciones de procesamiento de información que van más allá de las capacidades de la computación clásica.'
    ],
    objectives: [
      'Introducir a los estudiantes a los fundamentos teóricos y prácticos de la computación cuántica, con el fin de que comprendan los conceptos esenciales y desarrollen habilidades básicas en algoritmos cuánticos, orientándolos hacia aplicaciones y potenciales desafíos en el campo de la computación moderna.'
    ],
    specificObjectives: [
      'Comprender los principios de la mecánica cuántica aplicada a la computación.',
      'Familiarizarse con el álgebra lineal y las herramientas matemáticas necesarias para el estudio de sistemas cuánticos.',
      'Analizar algoritmos cuánticos fundamentales.',
      'Desarrollar habilidades prácticas en el uso de simuladores y hardware real en el lenguaje de programación Qiskit de IBM quantum computer.',
      'Evaluar el estado actual de la tecnología de computación cuántica y sus aplicaciones en diversos campos, entre ellos el machine learning.'
    ],
    units: [
      {
        title: '1. Introducción a la mecánica cuántica aplicada a la computación',
        topics: [
          '1.1. Conceptos de física cuántica',
          '1.1.1. Historia de la mecánica cuántica y sus fundamentos teóricos',
          '1.1.2. Principio de superposición: estados cuánticos y probabilidades',
          '1.2. Entrelazamiento cuántico y no-localidad',
          '1.2.1. Descripción y ejemplos de entrelazamiento cuántico',
          '1.2.2. Experimento EPR y paradoja de Bell',
          '1.3. Principio de incertidumbre y el rol de la observación',
          '1.3.1. Principio de incertidumbre de Heisenberg',
          '1.3.2. Efecto de la medición en sistemas cuánticos'
        ]
      },
      {
        title: '2. Herramientas matemáticas para la computación cuántica',
        topics: [
          '2.1. Álgebra lineal para computación cuántica',
          '2.1.1. Vectores y matrices, bases ortonormales, producto interno y norma'
          // Nota: El PDF se corta aquí, deberás completar los temas restantes del Capítulo 2 si los tienes.
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará a través de un enfoque práctico y conceptual, combinando clases teóricas con sesiones de laboratorio y simulación.',
      'Se utilizarán herramientas como Qiskit para la implementación de algoritmos cuánticos en simuladores y hardware real.',
      'Se fomentará la participación activa de los estudiantes mediante la resolución de problemas y la discusión de aplicaciones actuales de la computación cuántica.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil de la Universidad del Cauca, concertando con los estudiantes el primer día de clase.',
    bibliography: [
      // El PDF no incluye bibliografía, pero puedes agregar estas referencias recomendadas:
      'Nielsen, M. A., & Chuang, I. L. (2010). Quantum Computation and Quantum Information. Cambridge University Press.',
      'Kaye, P., Laflamme, R., & Mosca, M. (2007). An Introduction to Quantum Computing. Oxford University Press.',
      'Qiskit Development Team. (2024). Qiskit Documentation. https://qiskit.org/documentation/'
    ],
  },
}