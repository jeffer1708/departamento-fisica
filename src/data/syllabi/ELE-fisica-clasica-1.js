// Física de Fluidos (Código: 113611 050835) — Microcurrículo.
export default {
  hoursPerWeek: 4, // Ajusta si tienes el dato exacto
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Teoría', // Asumo teórica por el contenido (podría ser Teórico-Práctica)
    area: 'Física',
    description: [
      'El curso de Física de Fluidos proporciona al estudiante los fundamentos teóricos y prácticos necesarios para comprender el comportamiento de los fluidos en reposo y en movimiento. Se abordan conceptos fundamentales de hidrostática e hidrodinámica, así como las propiedades mecánicas de los materiales y los principios básicos de la termodinámica.',
      'A través del estudio de temas como la densidad, la presión, la ley de Pascal, el principio de Arquímedes, la ecuación de continuidad y la ecuación de Bernoulli, el estudiante desarrollará la capacidad de analizar y resolver problemas relacionados con sistemas fluidos, fundamentales en diversas ramas de la ingeniería y la física aplicada.'
    ],
    objectives: [
      'Comprender los conceptos fundamentales de la mecánica de fluidos y su aplicación en sistemas físicos.',
      'Analizar el comportamiento de los fluidos en reposo (hidrostática) y en movimiento (hidrodinámica).',
      'Aplicar las leyes y principios de la termodinámica a problemas relacionados con la transferencia de calor y las propiedades de la materia.',
      'Desarrollar habilidades para la resolución de problemas prácticos relacionados con la mecánica de fluidos y la termodinámica básica.'
    ],
    specificObjectives: [
      'Identificar y calcular propiedades intensivas y extensivas de los fluidos como densidad, gravedad específica y peso específico.',
      'Aplicar la ley de Pascal y el principio de Arquímedes en la resolución de problemas de hidrostática.',
      'Analizar fenómenos de tensión superficial, capilaridad y cavitación.',
      'Utilizar las ecuaciones de continuidad y Bernoulli para describir el flujo de fluidos ideales y reales.',
      'Comprender los mecanismos de transferencia de calor y las leyes de la termodinámica.'
    ],
    units: [
      {
        title: '1. Unidad: Propiedades Mecánicas de los Materiales',
        topics: [
          'Sistemas de Unidades',
          'Tensión, esfuerzo, fatiga',
          'Deformación Unitaria',
          'Módulos de Elasticidad: Módulo de Young, Módulo de Rigidez, Módulo de Compresibilidad',
          'Dilatación térmica, deformación térmica lineal, superficial y volumétrica'
        ]
      },
      {
        title: '2. Unidad: Hidrostática',
        topics: [
          'Propiedades intensivas, extensivas, específicas',
          'Densidad, gravedad específica, peso específico, presión atmosférica',
          'Fluidos ideales',
          'Presión en fluidos: Presión Manométrica, absoluta y de vacío',
          'Barómetros, Manómetros',
          'Ley de Pascal',
          'Principio de Arquímedes',
          'Tensión superficial',
          'Ángulos de Contacto',
          'Burbujas, gotas y pompas',
          'Capilaridad'
        ]
      },
      {
        title: '3. Unidad: Hidrodinámica',
        topics: [
          'Ecuación de continuidad',
          'Ecuación de Bernoulli',
          'Fluidos reales',
          'Viscosidad',
          'Número de Reynolds',
          'Ley de Poiseuille',
          'Ley de Stokes',
          'Cavitación'
        ]
      },
      {
        title: '4. Unidad: Temperatura, Calor, Ley Cero y Primera Ley de la Termodinámica',
        topics: [
          'Temperatura',
          'Escalas de temperatura',
          'Ley cero de la termodinámica',
          'Calor',
          'Mecanismos de transferencia del calor',
          'Sustancias puras',
          'Ecuación de estado',
          'Calor específico, calor latente',
          'Primera ley de la termodinámica',
          'Entropía, entalpía'
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará mediante clases magistrales donde se expondrán los conceptos teóricos fundamentales.',
      'Se realizarán sesiones de resolución de problemas y ejercicios prácticos para afianzar los conocimientos.',
      'Se fomentará la participación activa de los estudiantes y se asignarán trabajos independientes para complementar el aprendizaje.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente, concertando con los estudiantes el primer día de clase las ponderaciones y fechas de las evaluaciones. Se contempla la realización de exámenes parciales y un examen final.',
    bibliography: [
      'Física Universitaria Sears Zemansky, Vol. 1',
      'Calor y Termodinámica Zemansky',
      'Termodinámica de Cengel',
      'Mecánica de Fluidos de White'
    ],
  },
}