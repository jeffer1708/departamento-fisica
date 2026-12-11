// Dispositivos Activos (FIS-252) — Microcurrículo, Universidad del Cauca. Fecha: 01/03/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-03-01',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Electrónica / Física Aplicada',
    description: [
      'Este curso está diseñado para cubrir los conceptos clave de la electrónica analógica, centrándose en temas específicos y relevantes en la industria.',
      'En este curso, se abordará la mecánica de conducción en semiconductores, lo que permitirá comprender el comportamiento de los dispositivos electrónicos. A continuación, se presentará el diodo y algunas de sus aplicaciones más relevantes, como la rectificación de señales.',
      'A continuación, se tratarán los transistores BJT y MOSFET, y los conceptos básicos de los amplificadores con BJT y MOSFET, incluyendo las configuraciones comunes y sus aplicaciones. Además, se discutirán la respuesta en frecuencia y los amplificadores de potencia.'
    ],
    objectives: [
      'Cubrir los conceptos clave de la electrónica analógica, centrándose en temas específicos y relevantes en la industria.',
      'Comprender la mecánica de conducción en semiconductores y el comportamiento de los dispositivos electrónicos.',
      'Analizar las aplicaciones de los diodos, transistores BJT y MOSFET en circuitos electrónicos.',
      'Desarrollar habilidades prácticas en el diseño y análisis de circuitos electrónicos.'
    ],
    specificObjectives: [
      'Comprender la mecánica de la conducción en semiconductores.',
      'Analizar el diodo semiconductor y sus aplicaciones (rectificación, limitadores, sujetadores, reguladores).',
      'Estudiar el transistor de unión bipolar (BJT): polarización, punto de operación, modelo de pequeña señal y amplificadores.',
      'Analizar los efectos de la frecuencia en amplificadores con transistores.',
      'Comprender el transistor MOSFET y sus configuraciones.',
      'Estudiar los amplificadores de potencia (Clase A, B y AB).'
    ],
    units: [
      {
        title: '1. Mecánica de la conducción en semiconductores (6 horas)',
        topics: [
          'Mecánica de la conducción en semiconductores.'
        ]
      },
      {
        title: '2. Introducción a los dispositivos no lineales (8 horas)',
        topics: [
          '2.1 Uniones NP',
          '2.2 El diodo semiconductor',
          '2.3 Polarización del diodo semiconductor',
          '2.4 Curva característica',
          '2.5 Aproximaciones para el diodo semiconductor',
          '2.6 Diodo Zener'
        ]
      },
      {
        title: '3. Aplicaciones de los diodos (10 horas)',
        topics: [
          '3.1 Circuito rectificador',
          '3.2 Circuitos limitadores y recortadores',
          '3.3 Circuitos sujetadores',
          '3.4 Circuitos fijadores de nivel',
          '3.5 Regulador Zener'
        ]
      },
      {
        title: '4. Transistor de Unión Bipolar (20 horas)',
        topics: [
          '4.1 Generalidades',
          '4.2 Circuitos de polarización del BJT',
          '4.3 Punto de operación y recta de carga',
          '4.4 Modelo de pequeña señal del BJT (análisis en AC)',
          '4.5 Amplificadores con BJT',
          '4.6 El par Darlington'
        ]
      },
      {
        title: '5. Efectos de la frecuencia en amplificadores con transistores (8 horas)',
        topics: [
          '5.3 Análisis a bajas frecuencias',
          '5.4 Análisis a altas frecuencias',
          '5.6 Respuesta en frecuencia de un amplificador'
        ]
      },
      {
        title: '6. El transistor MOSFET (6 horas)',
        topics: [
          '6.1 Generalidades',
          '6.2 Polarización del MOSFET',
          '6.3 Configuraciones del MOSFET'
        ]
      },
      {
        title: '7. Amplificadores de potencia (6 horas)',
        topics: [
          '7.1 Amplificador Clase A',
          '7.2 Amplificador Clase B',
          '7.3 Amplificador Clase AB'
        ]
      }
    ],
    methodology: [
      'Clases teóricas para la exposición de los conceptos fundamentales de la electrónica analógica.',
      'Resolución de problemas y análisis de circuitos electrónicos.',
      'Desarrollo de habilidades prácticas en el diseño y análisis de circuitos.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, exámenes y proyectos de diseño de circuitos.',
    bibliography: [
      'Malvino, A. P. (2006). Electrónica: teoría de circuitos y dispositivos electrónicos. México: McGraw-Hill Interamericana.',
      'Floyd, T. L. (2009). Dispositivos electrónicos y circuitos. México: Pearson Educación.',
      'Boylestad, R. L., & Nashelsky, L. (2007). Electrónica: teoría de circuitos y dispositivos electrónicos. México: Pearson Educación.'
    ],
  },
}