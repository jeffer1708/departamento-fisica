// Transductores — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Instrumentación / Física Aplicada',
    description: [
      'El curso de Transductores se orienta principalmente a desarrollar en el estudiante la capacidad de identificar y analizar el comportamiento de las diferentes etapas que conforman un sistema de medición de una variable física.',
      'A lo largo del curso, el estudiante analizará el comportamiento estático y dinámico de los instrumentos de medida, aprenderá a seleccionar transductores de acuerdo a una necesidad requerida, analizará el funcionamiento de instrumentos de medida a partir de modelos matemáticos sencillos y realizará la valoración estadística de errores de medida.'
    ],
    objectives: [
      'Desarrollar en el estudiante la capacidad de identificar y analizar el comportamiento de las diferentes etapas que conforman un sistema de medición de una variable física.'
    ],
    specificObjectives: [
      'Analizar el comportamiento estático y dinámico de un instrumento de medida.',
      'Seleccionar un transductor de acuerdo a una necesidad requerida.',
      'Analizar el funcionamiento de un instrumento de medida a partir de modelos matemáticos sencillos.',
      'Realizar la valoración estadística de errores de medida.'
    ],
    units: [
      {
        title: 'Capítulo 1: Nociones Introductorias',
        topics: [
          '2.1.1. Definiciones',
          '2.1.2. Elementos relacionados con la medición',
          '2.1.3. El instrumento de medida como sistema',
          '2.1.4. Tipos de medición'
        ]
      },
      {
        title: 'Capítulo 2: Configuraciones Generalizadas y Descripciones Funcionales de los Instrumentos',
        topics: [
          '2.2.1. Elementos activos de un instrumento de medida',
          '2.2.2. Transductores activos y pasivos',
          '2.2.3. Funcionamiento analógico y digital',
          '2.2.4. Métodos de puesta a cero y de deformación',
          '2.2.5. Concepto de sistema',
          '2.2.6. Sistemas lineales y sistemas no lineales',
          '2.2.7. Nociones sobre diagramas de bloques',
          '2.2.8. Configuración entrada-salida de los instrumentos de medida',
          '2.2.8.1. Entradas deseadas, de interferencia y modificadoras',
          '2.2.9. Métodos de corrección de las entradas de interferencia y modificadoras',
          '2.2.9.1. Método de la insensibilidad inherente',
          '2.2.9.2. Método de los errores de salida calculados',
          '2.2.9.3. Método de retroalimentación con alta ganancia',
          '2.2.9.4. Método de filtrado de señal',
          '2.2.9.5. Método de las entradas opuestas'
        ]
      },
      {
        title: 'Capítulo 3: Características Estáticas de Funcionamiento de los Instrumentos de Medida',
        topics: [
          '2.3.1. La calibración estática',
          '2.3.2. Procedimiento para la calibración estática',
          '2.3.3. Análisis estadístico de datos experimentales',
          '2.3.4. Sensibilidad estática, exactitud, valor verdadero, error sistemático y aleatorio',
          '2.3.5. Determinación del error sistemático y aleatorio',
          '2.3.6. Determinación de la precisión total de un sistema de medida',
          '2.3.7. Formas comerciales de presentar la precisión',
          '2.3.8. Deriva del cero y deriva de la sensibilidad, linealidad, histéresis, umbral, resolución, legibilidad de la escala y rango'
        ]
      },
      {
        title: 'Capítulo 4: Características Dinámicas de los Instrumentos de Medida',
        topics: [
          '2.4.1. Introducción',
          '2.4.2. Instrumento de orden cero',
          '2.4.3. Respuesta de los instrumentos de orden cero',
          '2.4.4. Instrumentos de primer orden',
          '2.4.4.1. Constante de tiempo, error de estado estacionario y tiempo de asentamiento',
          '2.4.5. Respuesta de los instrumentos de primer orden',
          '2.4.6. Instrumentos de segundo orden',
          '2.4.7. Respuesta de los instrumentos de segundo orden, especificaciones de respuesta transitoria'
        ]
      },
      {
        title: 'Capítulo 5: Medición de la Presión',
        topics: [
          '2.5.1. Unidades de presión',
          '2.5.2. Medidores mecánicos',
          '2.5.3. Medidores neumáticos',
          '2.5.4. Medidores electromecánicos',
          '2.5.4.1. Transductores electrónicos de equilibrio de fuerzas',
          '2.5.4.2. Transductores resistivos',
          '2.5.4.3. Transductores magnéticos',
          '2.5.4.4. Galgas extensométricas',
          '2.5.4.5. Transductores Piezoeléctricos',
          '2.5.5. Elementos electrónicos de vacío',
          '2.5.5.1. Transductores mecánicos de fuelle y diafragma',
          '2.5.5.2. Medidor McLeod',
          '2.5.5.3. Transductores Térmicos',
          '2.5.5.4. Transductores de ionización'
        ]
      },
      {
        title: 'Capítulo 6: Medición de Desplazamiento',
        topics: [
          '2.6.1. Desalojamiento relativo, de traslación y rotación',
          '2.6.1.1. Potenciómetros',
          '2.6.1.2. Deformómetros de resistencia',
          '2.6.1.3. Transformadores de diferencias (LVDT)',
          '2.6.1.4. Transductores de capacitancia',
          '2.6.1.5. Transductores piezoeléctricos',
          '2.6.1.6. Medidores electroópticos',
          '2.6.1.7. Transductores digitales de desalojamiento, velocidad relativa, de traslación y de rotación',
          '2.6.1.8. Sensor mecánico de bolas de velocidad angular',
          '2.6.1.9. Contadores de revoluciones y distribuidores mecánicos',
          '2.6.1.10. Métodos magnéticos y fotoeléctricos para contar pulsos',
          '2.6.1.11. Transductores de velocidad, generadores de c-c y c-a utilizados como tacómetros para medir velocidad angular',
          '2.6.2. Transductores de desalojamiento sísmicos (absolutos)',
          '2.6.3. Transductores para velocidad sísmica (absoluta)',
          '2.6.4. Transductores de aceleración sísmica (absoluta)',
          '2.6.5. Sensores giroscópicos de desalojamiento angular y velocidad'
        ]
      },
      {
        title: 'Capítulo 7: Medición de Fuerza, Momento de Torsión y Potencia en Ejes',
        topics: [
          '2.7.1. Patrones y calibración',
          '2.7.2. Métodos básicos de medición de fuerza',
          '2.7.3. Transductores de fuerza elásticos',
          '2.7.4. Descomposición de fuerzas vectoriales y momentos en componentes rectangulares',
          '2.7.5. Medición del par de torsión en flechas rotatorias',
          '2.7.6. Medición de potencia en flechas',
          '2.7.7. Medición de fuerza y par de torsión giroscópica',
          '2.7.8. Transductores de fuerza de alambre vibratorio'
        ]
      },
      {
        title: 'Capítulo 8: Medición de la Temperatura',
        topics: [
          '2.8.1. Escalas de temperatura',
          '2.8.2. Métodos en los que se emplea la dilatación térmica',
          '2.8.2.1. Termómetros bimetálicos',
          '2.8.2.2. Termómetros de líquido en vidrio',
          '2.8.2.3. Termómetros de presión',
          '2.8.3. Sensores termoeléctricos o pares termoeléctricos',
          '2.8.4. Sensores de resistencia eléctrica',
          '2.8.4.1. Termistores',
          '2.8.4.2. Métodos de radiación, termómetros de radiación y pirómetros ópticos'
        ]
      },
      {
        title: 'Capítulo 9: Medición de Caudal, Flujo de Masa y Nivel',
        topics: [
          '2.9.1. Medidores volumétricos',
          '2.9.1.1. Instrumentos de presión diferencial',
          '2.9.1.1.1. Tubo Pitot',
          '2.9.1.1.2. Tubo Annubar',
          '2.9.1.1.3. Transmisores de fuelle y diafragma',
          '2.9.1.1.4. Integradores',
          '2.9.1.2. Área variable (rotámetros)',
          '2.9.1.3. Velocidad',
          '2.9.1.3.1. Vertedero y Venturi',
          '2.9.1.3.2. Turbinas',
          '2.9.1.3.3. Transductores ultrasónicos',
          '2.9.1.4. Tensión inducida (medidor magnético)',
          '2.9.1.4.1. Medidor magnético de caudal',
          '2.9.1.5. Desplazamiento positivo',
          '2.9.1.5.1. Medidor de disco oscilante',
          '2.9.1.5.2. Medidor de pistón oscilante',
          '2.9.1.5.3. Medidor de pistón alternativo',
          '2.9.1.5.4. Medidor rotativo',
          '2.9.1.5.5. Medidor de paredes deformables',
          '2.9.1.6. Torbellino y Vortex',
          '2.9.1.7. Oscilante',
          '2.9.2. Medidores de caudal de masa',
          '2.9.3. Medidores de nivel de líquidos',
          '2.9.4. Instrumentos de medida directa',
          '2.9.5. Instrumentos basados en la presión hidrostática. Medidor manométrico. Membrana. Burbujeo. Presión diferencial',
          '2.9.6. Instrumento basado en el desplazamiento',
          '2.9.7. Instrumentos basados en características eléctricas del líquido',
          '2.9.8. Medidores de nivel de sólidos',
          '2.9.9. Detectores de nivel de punto fijo',
          '2.9.10. Detectores de nivel continuos'
        ]
      },
      {
        title: 'Capítulo 10: Acondicionamiento y Presentación Visual de Datos',
        topics: [
          '2.10.1. Acondicionamiento de señal en instrumentación',
          '2.10.2. Función de un acondicionador de señal en un sistema de control',
          '2.10.3. Circuitos de Puente',
          '2.10.4. Amplificadores',
          '2.10.5. Filtros',
          '2.10.6. Conversión de tensión a frecuencia',
          '2.10.7. Conversión de frecuencia a tensión',
          '2.10.8. Conversión analógica a digital',
          '2.10.9. Conversión digital a analógica',
          '2.10.10. Adición y sustracción',
          '2.10.11. Multiplicación y división',
          '2.10.12. Multiplexores',
          '2.10.13. Generación de señal',
          '2.10.14. Sistemas de adquisición de datos',
          '2.10.15. Sistemas de presentación de la señal',
          '2.10.15.1. Indicador analógico e indicador digital',
          '2.10.15.2. Indicadores de alarma',
          '2.10.15.3. Graficadores x-y',
          '2.10.15.4. Osciloscopio de rayos catódicos, monitores, impresoras digitales'
        ]
      },
      {
        title: 'Capítulo 11: Modelado Matemático',
        topics: [
          '2.11.1. Modelos matemáticos',
          '2.11.2. Procedimiento para elaborar un modelo matemático',
          '2.11.3. Analogías físicas',
          '2.11.4. Modelado mediante Matlab (Simulink)',
          '2.11.5. Modelo matemático de sistemas de medición'
        ]
      }
    ],
    methodology: [
      'El contenido del curso se desarrollará utilizando una técnica expositiva por parte del profesor, estudio independiente y trabajo en grupo por parte del estudiante.'
    ],
    evaluation: 'La evaluación se realizará a través de exámenes escritos, trabajos escritos y proyectos debidamente sustentados. La nota definitiva se obtendrá a partir de dos notas parciales y una final.',
    bibliography: [
      'Doebelin, Ernest. Diseño y Aplicación de Sistemas de Medición. Editorial Diana, S.A, México. 1980.',
      'Ogata, Katsuhiko. Dinámica de sistemas. México. Prentice-Hall Hispanoamericana, S.A. México. 1987.',
      'HOLMAN, J. P. Métodos experimentales para ingenieros. Editorial McGraw-Hill Inc. New York. U.S.A. 1982.',
      'WOLF, Stanley. SMITH, Richard. Guía para mediciones electrónicas y prácticas de laboratorio. Prentice-Hall Hispanoamericana, S.A. México. 1992.'
    ],
  },
}