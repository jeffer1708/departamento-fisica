// Diseño de Experimentos en Ingeniería (FIS-432) — Microcurrículo, Universidad del Cauca. Fecha: 23/05/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-05-23',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 }, // Estimado para 4 créditos (192 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Ingeniería / Modelado de Sistemas',
    description: [
      'Es un curso magistral que presenta y explica las diversas etapas del modelado de sistemas dinámicos con datos experimentales, complementado con ejercicios en clase, trabajo en el computador y validación de la teoría por medio de la simulación y prácticas en el computador.',
      'El curso capacita al estudiante en el diseño de experimentos para el modelado de sistemas dinámicos a partir de datos experimentales.'
    ],
    objectives: [
      'Capacitar al estudiante en el diseño de experimentos para el modelado de sistemas dinámicos a partir de datos experimentales.'
    ],
    specificObjectives: [
      'Emplear la terminología utilizada en la identificación de sistemas lineales de tiempo discreto.',
      'Estimar los parámetros de un modelo lineal y no lineal mediante el diseño de experimentos.',
      'Determinar y validar el modelo matemático que represente la dinámica de un sistema con propósitos de control.'
    ],
    units: [
      {
        title: '1. Introducción a la Identificación de Sistemas',
        topics: [
          'Introducción.',
          'Construcción de modelos: Modelos de caja negra. Modelos de caja gris.',
          'El problema de la identificación de sistemas.',
          'Ejemplo de Aplicación.'
        ]
      },
      {
        title: '2. Señales y Sistemas Lineales Estocásticos de Tiempo Discreto',
        topics: [
          'Introducción a los procesos estocásticos.',
          'Respuesta de sistemas lineales ante entradas aleatorias.',
          'Ejemplos de Aplicación.',
          'Ejercicios.'
        ]
      },
      {
        title: '3. Modelos Paramétricos',
        topics: [
          'Aspectos Teóricos.',
          'Predicción de la señal de salida.',
          'Modelos en términos de polinomios.',
          'Ejemplos de Aplicación.',
          'Ejercicios.'
        ]
      },
      {
        title: '4. Estimación Lineal de Parámetros',
        topics: [
          'Métodos de predicción de error.',
          'Estimación pseudo-lineal.',
          'Ejemplos de Aplicación.',
          'Ejercicios.'
        ]
      },
      {
        title: '5. Estimación Recursiva de Parámetros',
        topics: [
          'Mínimos cuadrados ponderados.',
          'Mínimos cuadrados recursivos.',
          'Mínimos cuadrados recursivos pseudo-lineales.',
          'Ejemplos de Aplicación.',
          'Ejercicios.'
        ]
      },
      {
        title: '6. Validación de Modelos',
        topics: [
          'Introducción.',
          'Convergencia y consistencia.',
          'Ejemplos de Aplicación.',
          'Ejercicios.'
        ]
      }
    ],
    methodology: [
      'Curso magistral que presenta y explica las diversas etapas del modelado de sistemas dinámicos con datos experimentales.',
      'Complementado con ejercicios en clase, trabajo en el computador y validación de la teoría por medio de la simulación y prácticas en el computador.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, ejercicios, prácticas en el computador y proyectos de modelado.',
    bibliography: [
      'K. J. Åström, B. Wittenmark. Computer Controlled Systems. Theory and Design. Prentice Hall. 1997.',
      'Diego A. Bravo M. Identificación de Sistemas Multivariables. Teoría y Práctica. EAE. 2012.',
      'Ioan Dore Landau. Digital Control Systems. Springer. 2006.',
      'Lennart Ljung, Torkel Glad. Modeling of Dynamic Systems. PTR Prentice Hall. 1994.',
      'Lennart Ljung. System Identification. Theory for the User. PTR Prentice Hall. 1999.',
      'Yucai Zhu. Multivariable System Identification for Process Control. Springer. 2001.'
    ],
  },
}