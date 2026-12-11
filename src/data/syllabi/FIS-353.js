// Sistemas Analógicos (FIS-353) — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Electrónica / Física Aplicada',
    description: [
      'Sistemas analógicos es una materia que introduce al estudiante en el mundo de la manipulación de las señales eléctricas. Dichas señales normalmente representan una variable física (temperatura, presión, fuerza, nivel, distancia, etc.) que se pretende medir y probablemente controlar.',
      'De acuerdo a esto, uno de los objetivos principales del curso está asociado con modificar y adecuar dichas señales, de tal forma que se pueda acoplar el sistema a un dispositivo externo (sistema embebido), con el fin de alcanzar los niveles requeridos por el procesador y así conseguir la máxima resolución.',
      'Adicionalmente, el estudiante desarrollará habilidades (dentro del acondicionamiento de señales) de diseñar adecuadamente circuitos para filtrar, y posteriormente implementar acciones de control, de tipo ON-OFF, PID, PI, PD, dependiendo de los requerimientos del problema, y usando como base fundamental el funcionamiento de los amplificadores operacionales, entendiendo las restricciones en frecuencia que los mismos presentan.',
      'Por lo anterior, durante el desarrollo del curso se profundiza en el entendimiento del "amplificador operacional" ideal y real, sus diferentes aplicaciones, y se introduce al estudiante, mediante prácticas experimentales, al uso de los diferentes amplificadores existentes en el mercado, de modo que puedan leer correctamente la hoja de datos del fabricante, y así implementar sus respectivos diseños.'
    ],
    objectives: [
      'Transmitir conocimientos generales acerca de los principios de dispositivos activos lineales y no lineales en circuitos integrados.',
      'Guiar al estudiante en el levantamiento de requerimientos de ingeniería en problemas orientados al diseño de circuitos basados en contextos reales.',
      'Emplear métodos diferentes para el tratamiento de pequeña señal, mediante el empleo de dispositivos circuitales integrados.'
    ],
    specificObjectives: [
      'Inducir a los estudiantes en el conocimiento y utilización de los amplificadores operacionales (A.O.) como herramienta fundamental en el tratamiento de señales analógicas.',
      'Desarrollar habilidades para diseñar redes circuitales que permitan escalar voltajes en niveles que permitan obtener la máxima resolución de la señal de interés en un sistema embebido, considerando su conversor de señal analógica a digital.',
      'Desarrollar habilidades para filtrar señales usando los A.O. implementando configuraciones de filtros de diferentes órdenes.',
      'Orientar a los estudiantes en el diseño de controladores PID, PI, PD, y control On-Off, con el fin de resolver problemas de contextos reales usando A.O.',
      'Orientar al estudiante en el uso de distintos softwares para solucionar y estudiar propiedades y comportamiento de circuitos en estudio para aplicaciones especiales.'
    ],
    units: [
      {
        title: '1. Fundamentos Teóricos',
        topics: [
          '1.1 Introducción',
          '1.2 Estudio básico de un amplificador diferencial',
          '1.3 Amplificador diferencial con fuente de corriente constante',
          '1.4 Parámetros relacionados con los errores Offset',
          '1.5 Características reales e ideales de un amplificador operacional',
          '1.6 Comparación entre un transistor y un amplificador operacional'
        ]
      },
      {
        title: '2. Amplificadores Básicos Realimentados Negativamente',
        topics: [
          '2.1 Introducción',
          '2.2 Fundamentos de la teoría de la realimentación',
          '2.3 Esquema fundamental de un amplificador realimentado',
          '2.4 Amplificador inversor con realimentación negativa',
          '2.5 Amplificador no inversor con realimentación negativa',
          '2.6 Consideraciones ideales para diseño'
        ]
      },
      {
        title: '3. Sistemas Analógicos Lineales',
        topics: [
          '3.1 Características de transferencia típica de un amplificador',
          '3.2 Aplicaciones básicas del amplificador inversor',
          '3.3 Circuito sumador inversor. Otras configuraciones',
          '3.4 Amplificadores diferenciales',
          '3.5 Conversores: V/I y I/V',
          '3.6 Amplificador diferenciador',
          '3.7 Amplificador integrador'
        ]
      },
      {
        title: '4. Sistemas Analógicos No Lineales',
        topics: [
          '4.1 Introducción',
          '4.2 Detector de cruce por cero no inversor',
          '4.3 Detector de cruce por cero inversor',
          '4.4 Detector de cruce por cero no inversor con histéresis',
          '4.5 Detector de cruce por cero inversor con histéresis',
          '4.6 Detector de nivel inversor',
          '4.7 Detector de nivel inversor con histéresis',
          '4.8 Detector de nivel no inversor',
          '4.9 Detector de nivel no inversor con histéresis'
        ]
      },
      {
        title: '5. Respuesta en Frecuencia para Pequeña Señal (Diseño de Filtros)',
        topics: [
          '5.1 Características de malla abierta',
          '5.2 Características de malla cerrada',
          '5.3 Fundamentos del uso de la realimentación en circuitos con amplificadores operacionales',
          '5.4 Filtros de primer orden',
          '5.5 Filtros de segundo orden: Pasa baja, pasa alta, pasabanda, rechazabanda',
          '5.6 Criterios de diseño Butterworth, Bessel, Chebyshev'
        ]
      },
      {
        title: '6. Osciladores con Transistores y Operacionales',
        topics: [
          '6.1 Generador de pulsos',
          '6.2 Colpitts',
          '6.3 Hartley',
          '6.4 Clapp',
          '6.5 Cristales',
          '6.6 Generador de onda cuadrada',
          '6.7 Multivibrador monoestable',
          '6.8 Generador de onda triangular',
          '6.9 Generador Diente de sierra',
          '6.10 Generador de función escalón',
          '6.11 Generador de onda senoidal'
        ]
      },
      {
        title: '7. Control Analógico',
        topics: [
          '7.1 Control On-Off',
          '7.2 Control PID, PI, PD'
        ]
      }
    ],
    methodology: [
      'Clases teóricas para la exposición de los conceptos fundamentales de los sistemas analógicos.',
      'Prácticas experimentales para el uso de amplificadores operacionales y diseño de circuitos.',
      'Resolución de problemas y análisis de circuitos en clase.',
      'Uso de software para la simulación y estudio de circuitos.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, exámenes y proyectos de diseño de circuitos analógicos.',
    bibliography: [
      'MALVINO, Albert Paul. Principios de Electrónica.',
      'SAVANT, RODEN, CARPENTIER. Diseño electrónico. Addison Wesley, 1992.',
      'HORENSTEIN, Mark. Microelectrónica: Circuitos y dispositivos. Prentice-Hall.',
      'Cubillos, Mariano. Conferencias de circuitos analógicos.'
    ],
  },
}