// Interfaces (FIS-355) — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2026-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Instrumentación / Electrónica',
    description: [
      'El curso de Interfaces (FIS-355) se enfoca en el estudio de los transductores, sensores y los sistemas de adquisición de datos, así como en las interfaces de comunicación electrónica necesarias para conectar estos dispositivos con sistemas de procesamiento.',
      'A lo largo del curso, el estudiante aprenderá los métodos de medición con sensores y transductores, la teoría sobre sistemas de adquisición de datos, las principales interfaces de comunicación electrónica (I2C, SPI, UART, CAN, GPIO, USB, PWM), la conversión de señales y desarrollará un proyecto final integrador.'
    ],
    objectives: [
      'Comprender los conceptos de transductor y sensor, así como los métodos de medición asociados.',
      'Estudiar la teoría sobre sistemas de adquisición de datos.',
      'Conocer las principales interfaces de comunicación electrónica utilizadas en instrumentación.',
      'Aplicar la conversión de señales en sistemas de medición.',
      'Desarrollar un proyecto final que integre los conceptos aprendidos.'
    ],
    specificObjectives: [
      'Definir transductor y sensor, y diferenciar sus aplicaciones.',
      'Analizar los métodos de medición con sensores y transductores.',
      'Comprender la teoría de los sistemas de adquisición de datos.',
      'Implementar interfaces de comunicación electrónica: I2C, SPI, UART, CAN, GPIO, USB y PWM.',
      'Realizar conversión de señales analógicas y digitales.',
      'Diseñar e implementar un proyecto final que integre sensores, adquisición de datos e interfaces de comunicación.'
    ],
    units: [
      {
        title: 'Contenido General',
        topics: [
          '1. Definición de transductor y sensor.',
          '2. Métodos de Medición con sensores/transductores.',
          '3. Teoría sobre Sistemas de adquisición de datos.',
          '4. Interfaces de Comunicación Electrónica:',
          'a. Interface I2C',
          'b. Interface SPI',
          'c. Interface UART',
          'd. Interface CAN',
          'e. Interface Paralelo GPIO I/O',
          'f. Interface USB',
          'g. Interface PWM',
          '5. Conversión de señales.',
          '6. Proyecto Final.'
        ]
      }
    ],
    methodology: [
      'Clases teóricas y prácticas para la exposición de los conceptos y la resolución de problemas.',
      'Desarrollo de prácticas de laboratorio con sensores, transductores e interfaces de comunicación.',
      'Implementación de un proyecto final integrador.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, prácticas de laboratorio y el proyecto final.',
    bibliography: [
      'A. Sensor Handbook, Sabrie Soloman, 2nd edition, McGraw-Hill.',
      'B. Sensors and Transducers Characteristics, Applications, Instrumentation, Interfacing, M.J. Usher and D.A. Keating, 2nd edition, MACMILLAN PRESS LTD.',
      'C. Sensors and Signal Conditioning, 2nd edition, R. PALLÁS, J. G. WEBSTER, JOHN WILEY & SONS, INC.',
      'D. Transducer Interfacing Handbook, Daniel H. Sheingold, Analog Devices Inc.',
      'E. Beginning Robotics with Raspberry Pi and Arduino: Using Python and OpenCV, Jeff Cicolani, Apress.',
      'F. Beginning Sensor Networks with Arduino and Raspberry Pi, Charles Bell, Apress.',
      'G. Programming and Interfacing with Arduino, Yogesh Misra, CRC Press.',
      'H. Physics Experiments with Arduino and Smartphones, Giovanni Organtini, Springer.',
      'I. Arduino Workshop, John Boxall, 2nd edition, No Starch Press.',
      'J. Understanding Arduino, John C. Richards, 2021 edition.'
    ],
  },
}