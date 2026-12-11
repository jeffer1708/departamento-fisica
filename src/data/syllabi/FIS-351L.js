// Laboratorio de Transductores (FIS-351L) — Microcurrículo, Universidad del Cauca. Última edición: 09/12/2015.
export default {
  hoursPerWeek: 2,
  lastEdit: '2015-12-09',
  hours: { directTeaching: 0, lab: 32, workshops: 0, consultation: 0, independent: 8, defense: 8 }, // Total: 48 horas
  es: {
    modality: 'Teórico-Práctica',
    area: 'Instrumentación / Física Aplicada',
    description: [
      'Este curso se orienta principalmente a desarrollar en el estudiante la capacidad de identificar las diferentes etapas que conllevan un proceso de medida de diferentes variables físicas, partiendo de la etapa sensora, pasando por la etapa de acondicionamiento de señal, para finalmente poder observar los datos y procesarlos para futuras acciones.',
      'A través de prácticas de laboratorio, el estudiante analizará el comportamiento estático y dinámico de instrumentos de medida, seleccionará transductores de acuerdo a una necesidad requerida, analizará el funcionamiento de instrumentos a partir de modelos matemáticos sencillos y realizará la valoración estadística de errores de medida.'
    ],
    objectives: [
      'Desarrollar en el estudiante la capacidad de identificar las diferentes etapas que conllevan un proceso de medida de diferentes variables físicas.',
      'Comprender el funcionamiento de la etapa sensora, la etapa de acondicionamiento de señal y la presentación visual de datos.'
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
          'Definiciones.',
          'Elementos relacionados con la medición.',
          'El instrumento de medida como sistema.',
          'Tipos de medición.'
        ]
      },
      {
        title: 'Capítulo 2: Configuraciones Generalizadas y Descripciones Funcionales de los Instrumentos',
        topics: [
          'Elementos activos de un instrumento de medida.',
          'Transductores activos y pasivos.',
          'Funcionamiento analógico y digital.',
          'Métodos de puesta a cero y de deformación.',
          'Relación entrada-salida de los instrumentos de medida.',
          'Entradas deseadas, de interferencia y modificadoras.',
          'Métodos de corrección de las entradas de interferencia y modificación: método de la insensibilidad inherente, método de los errores de salida calculados, método de retroalimentación con alta ganancia, método de filtrado de señal.',
          'Práctica de laboratorio No. 1: Elementos activos de un instrumento de medida.'
        ]
      },
      {
        title: 'Capítulo 3: Características Estáticas de Funcionamiento de los Instrumentos',
        topics: [
          'La calibración estática.',
          'Procedimiento para la calibración estática.',
          'Análisis estadístico de datos experimentales.',
          'Sensibilidad estática, exactitud, valor verdadero, error sistemático y aleatorio.',
          'Determinación del error sistemático.',
          'Determinación de la precisión total de un sistema de medida.',
          'Formas comerciales de presentar la precisión.',
          'Deriva del cero y deriva de la sensibilidad, linealidad, histéresis, umbral, resolución, legibilidad de la escala, rango.',
          'Práctica de laboratorio No. 2: Calibración estática de un manómetro.'
        ]
      },
      {
        title: 'Capítulo 4: Características Dinámicas de los Instrumentos de Medida',
        topics: [
          'Instrumento de orden cero, respuesta de los instrumentos de orden cero.',
          'Instrumentos de primer orden, constante de tiempo, sensibilidad estática.',
          'Respuesta de los instrumentos de primer orden: Error dinámico, tiempo de asentamiento.',
          'Instrumentos de segundo orden: respuesta de los instrumentos de segundo orden, especificaciones de respuesta transitoria.',
          'Práctica de laboratorio No. 3: Determinación de las características dinámicas de un instrumento de primer orden.',
          'Práctica de laboratorio No. 4: Determinación de las características dinámicas de un instrumento de segundo orden.'
        ]
      },
      {
        title: 'Capítulo 5: Medición de la Presión',
        topics: [
          'Unidades de presión.',
          'Medidores y manómetros lastrados.',
          'Transductores elásticos.',
          'Transductores de presión eléctricos.',
          'Medida de altas presiones.',
          'Medida de bajas presiones (enrarecimientos).',
          'El manómetro de McLeod, el manómetro de Knudsen.',
          'Manómetros de transferencia de cantidad de movimiento (por viscosidad).',
          'Manómetros de conductividad térmica.',
          'Manómetros de ionización.'
        ]
      },
      {
        title: 'Capítulo 6: Medición de Desplazamiento',
        topics: [
          'Desalojamiento relativo de traslación y rotación.',
          'Potenciómetros.',
          'Deformómetros de resistencia.',
          'Transformadores de diferencias (LVDT).',
          'Transductores de capacitancia.',
          'Transductores piezoeléctricos.',
          'Medidores electroópticos.',
          'Transductores digitales de desalojamiento, velocidad relativa, de traslación y de rotación.',
          'Sensor mecánico de bolas de velocidad angular.',
          'Contadores de revoluciones y distribuidores mecánicos.',
          'Métodos magnéticos y fotoeléctricos para contar pulsos.',
          'Transductores de velocidad, generadores de c-c y c-a utilizados como tacómetros para medir velocidad angular.',
          'Transductores de desalojamiento sísmicos (absolutos).',
          'Transductores para velocidad sísmica (absoluta).',
          'Transductores de aceleración sísmica (absoluta).',
          'Sensores giroscópicos de desalojamiento angular y velocidad (absolutos).'
        ]
      },
      {
        title: 'Capítulo 7: Medición de la Temperatura',
        topics: [
          'Escalas de temperatura.',
          'Métodos en los que se emplea la dilatación térmica.',
          'Termómetros bimetálicos.',
          'Termómetros de líquido de vidrio.',
          'Termómetros de presión.',
          'Sensores termoeléctricos, pares termoeléctricos.',
          'Sensores de resistencia eléctrica, termistores.',
          'Métodos de radiación, termómetros de radiación y pirómetros ópticos.'
        ]
      },
      {
        title: 'Capítulo 8: Medición de Caudal y Nivel',
        topics: [
          'Medida de presión estática y de estancamiento: tubo Pitot, sondas.',
          'Medida del gasto global de volumen.',
          'Medidores de área constante y caída de presión variable (medidores de obstrucción).',
          'Medidores de caída de presión constante y área variable (rotámetros).',
          'Medidores de turbina.',
          'Medidores de desalojamiento positivo.',
          'Bombas medidoras.',
          'Medidores de gasto electromagnéticos.',
          'Medidores de gasto de fuerza de arrastre.',
          'Medidores ultrasónicos.',
          'Medidores de gasto global de masa.',
          'Medida del gasto y de la densidad en volumen.',
          'Medidores de gasto que miden directamente la masa.',
          'Medidores de nivel de líquido.'
        ]
      },
      {
        title: 'Capítulo 9: Acondicionamiento y Presentación Visual de Datos',
        topics: [
          'Acondicionamiento de señal en instrumentación analógica.',
          'Función de un acondicionador de señal en un sistema de control.',
          'Sistema tobera obturador, relé o amplificador neumático.',
          'Puente de Wheatstone.',
          'Amplificador operacional.',
          'Conversión de tensión a frecuencia, conversión de frecuencia a tensión.',
          'Conversión analógica a digital, conversión digital a analógica.',
          'Multiplexores.',
          'Sistemas de adquisición de datos.',
          'Indicador analógico, indicador digital.',
          'Indicadores de alarma.',
          'Graficadores x-y.',
          'Osciloscopio de rayos catódicos, monitores, impresoras digitales.'
        ]
      }
    ],
    methodology: [
      'Se facilitará un proceso de construcción conceptual en el que los estudiantes aporten con iniciativa y creatividad en el desarrollo de la temática propuesta a través del trabajo en el laboratorio y el trabajo independiente.',
      'Se realizarán una serie de prácticas (mínimo 10) y se asignará un tema de trabajo que se considera como proyecto de fin de materia, para el cual los estudiantes consultarán la teoría, seleccionarán el equipo, realizarán la práctica y sustentarán sus resultados.'
    ],
    evaluation: 'La evaluación se realizará de la siguiente manera: Primera previa (35%): Examen parcial escrito (10%), Trabajos de laboratorio (15%), Proyectos (10%). Segunda previa (35%): Examen parcial escrito (10%), Trabajos de laboratorio (15%), Proyectos (10%). Nota final (30%): Examen escrito (20%), Trabajos entregados antes del examen como proyecto final (10%).',
    bibliography: [
      'Doebelin, Ernest. Diseño y Aplicación de Sistemas de Medición. USA, Editorial Diana. 1987.',
      'Ogata, Katsuhiko. Dinámica de sistemas. México. Prentice Hall. 1993.',
      'HOLMAN, J. P. Métodos experimentales para ingenieros. New York, Editorial McGraw-Hill. 1982.',
      'WOLF, Stanley. SMITH, Richard. Guía para mediciones electrónicas y prácticas de laboratorio. Prentice-Hall Hispanoamericana, S.A. México. 1992.'
    ],
  },
}