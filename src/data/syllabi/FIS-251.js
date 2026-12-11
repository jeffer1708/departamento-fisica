// Dispositivos Pasivos (FIS-251) — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Física Aplicada / Circuitos',
    description: [
      'En este curso se presentan los componentes básicos de la teoría y análisis de circuitos eléctricos compuestos por dispositivos pasivos (resistencias, capacitancias, inductancias) conectados a una fuente de alimentación de corriente continua o de corriente alterna.',
      'El curso comienza con las leyes y reglas básicas para el análisis de circuitos y continúa con el análisis de circuitos de primer orden (RC, RL) y de segundo orden (RLC) alimentados por fuentes de voltaje o corrientes constantes.',
      'La parte final del curso corresponde al análisis de circuitos alimentados por fuentes de voltaje alternas y la respuesta en frecuencia de los dispositivos pasivos.'
    ],
    objectives: [
      'Adquirir las habilidades necesarias para manejar correctamente los conceptos y principios relacionados con dispositivos pasivos y sus diversas aplicaciones al manejar cargas eléctricas.',
      'Desarrollar habilidades de diseño mediante la comprensión de los componentes en una red circuital, la interpretación de las variables eléctricas y las distintas técnicas asociadas al análisis de circuitos.',
      'Diseñar e implementar redes circuitales considerando conceptos como el de máxima transferencia de potencia con el fin de tener herramientas eficientes en términos de potencia.'
    ],
    specificObjectives: [
      'Inducir a los estudiantes en el conocimiento y utilización de dispositivos pasivos y sus aplicaciones en teoría de circuitos y desarrollo de herramientas de ingeniería.',
      'Operar correctamente los métodos y técnicas en la solución de circuitos con dispositivos pasivos, mediante la excitación de los mismos con fuentes de distinta naturaleza.',
      'Orientar al estudiante en los problemas orientados al diseño de circuitos basados en contextos reales.',
      'Orientar al estudiante en el uso de software para solucionar y estudiar propiedades y comportamiento de circuitos en estudio para aplicaciones especiales.'
    ],
    units: [
      {
        title: 'Unidad 1: Introducción',
        topics: [
          'a. Carga eléctrica, Voltaje y Corriente',
          'b. Circuito eléctrico',
          'c. Fuentes de alimentación independientes',
          'd. Fuentes de alimentación dependientes',
          'e. Energía y Potencia en un circuito eléctrico',
          'f. Principios de conservación y Leyes de Kirchhoff'
        ]
      },
      {
        title: 'Unidad 2: Circuitos Resistivos',
        topics: [
          'a. Definición de resistencia y Ley de Ohm',
          'b. Consumo de potencia en una resistencia',
          'c. Conexiones de resistencias en serie y paralelo',
          'd. Transformaciones delta y estrella',
          'e. Cálculos de resistencia equivalente'
        ]
      },
      {
        title: 'Unidad 3: Análisis de Circuitos Resistivos',
        topics: [
          'a. Circuitos divisores de voltaje y de corriente',
          'b. Análisis de circuitos por inspección simple',
          'c. Análisis nodal de circuitos resistivos',
          'd. Análisis por mallas de circuitos resistivos'
        ]
      },
      {
        title: 'Unidad 4: Teoremas de los Circuitos Resistivos',
        topics: [
          'a. Linealidad y superposición',
          'b. Transformación de fuentes',
          'c. Circuitos equivalentes y Teoremas de Thevenin y Norton',
          'd. Transferencia Máxima de Potencia'
        ]
      },
      {
        title: 'Unidad 5: Circuitos Capacitivos e Inductivos',
        topics: [
          'a. Capacitancia e Inductancia',
          'b. Conexiones en serie y paralelo de capacitancias e inductancias',
          'c. Circuitos capacitivos',
          'd. Circuitos inductivos'
        ]
      },
      {
        title: 'Unidad 6: Circuitos de Primer Orden',
        topics: [
          'a. Circuitos RC y RL',
          'b. Respuesta natural y respuesta transitoria',
          'c. Condiciones de continuidad',
          'd. Técnicas de análisis de circuitos de primer orden'
        ]
      },
      {
        title: 'Unidad 7: Circuitos de Segundo Orden',
        topics: [
          'a. Circuitos RLC en serie y paralelo',
          'b. Respuesta amortiguada',
          'c. Respuesta sobreamortiguada',
          'd. Respuesta críticamente amortiguada',
          'e. Análisis de respuesta natural y transitoria de circuitos RLC'
        ]
      },
      {
        title: 'Unidad 8: Circuitos de Corriente Alterna',
        topics: [
          'a. Señal alterna: amplitud, frecuencia y fase',
          'b. Notaciones de Euler y notación fasorial',
          'c. Respuesta AC de la resistencia, de la capacitancia y la inductancia',
          'd. Respuesta AC en circuitos de primer y segundo orden',
          'e. Impedancia'
        ]
      },
      {
        title: 'Unidad 9: Análisis de Circuitos de Corriente Alterna',
        topics: [
          'a. Divisores de voltaje y de corriente',
          'b. Análisis AC por nodos y mallas',
          'c. Análisis de potencia en circuitos AC',
          'd. Potencia real y potencia reactiva',
          'e. Potencia compleja'
        ]
      }
    ],
    methodology: [
      'Clases magistrales para la exposición de los conceptos teóricos.',
      'Resolución de problemas y análisis de circuitos en clase.',
      'Uso de software para la simulación y estudio de circuitos.',
      'Salida de campo: visita técnica a un laboratorio de variables eléctricas para complementar la formación teórica.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, exámenes y el diseño de circuitos.',
    bibliography: [
      'FRANCO, S. Electric Circuits Fundamentals. Editorial Saunders College Publishing. 1995.',
      'IRWIN, J.D. Análisis Básico de Circuitos en Ingeniería. 5ta edición. Editorial Prentice Hall. 1997.'
    ],
  },
}