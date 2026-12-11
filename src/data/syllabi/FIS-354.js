// Sistemas de Control — Microcurrículo, Universidad del Cauca. Fecha: 26/07/2022.
export default {
  hoursPerWeek: 4,
  lastEdit: '2022-07-26',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 }, // Estimado para 4 créditos (192 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Control / Ingeniería Física',
    description: [
      'Un curso magistral que presenta y explica los diversos componentes de un lazo de control y medición industrial y la documentación técnica asociada usando normas internacionales, complementado con ejercicios en clase, trabajo en el computador y validación de la teoría por medio de la simulación.',
      'El curso capacita al estudiante para el análisis y diseño de sistemas de control lineales analógicos y digitales, con representación de entrada-salida o de estado.'
    ],
    objectives: [
      'Capacitar al estudiante para el análisis y diseño de sistemas de control lineales analógicos y digitales, con representación de entrada-salida o de estado.'
    ],
    specificObjectives: [
      'Emplear la terminología utilizada en los sistemas de control analógicos y digitales.',
      'Hallar el modelo matemático en función de transferencia y variables de estado para sistemas de control analógicos y digitales.',
      'Determinar el efecto de las diferentes acciones de control en el comportamiento de un sistema.'
    ],
    units: [
      {
        title: '1. Introducción a los Sistemas de Control',
        topics: [
          'Introducción.',
          'Definiciones.',
          'Clasificación.',
          'Representación básica: bucla típica analógica, bucla típica digital.',
          'Análisis y diseño de sistemas de control.',
          'Esquemas de control de procesos.'
        ]
      },
      {
        title: '2. Modelado de Sistemas de Tiempo Continuo',
        topics: [
          'Sistemas analógicos en representación entrada-salida: ecuaciones diferenciales, Transformada de Laplace, Función de transferencia, Diagramas de bloques, álgebra, modelado de sistemas analógicos físicos, Gráficos de flujo de señal.',
          'Modelos en Espacio de Estados de Sistemas de Tiempo Continuo: Introducción, Representación matricial, Representación en el espacio de estado a partir del sistema y de las ecuaciones diferenciales, sistemas monovariables y multivariables, matrices de transferencia.',
          'Solución Analítica de las ecuaciones dinámicas, ecuación característica, valores y vectores propios.'
        ]
      },
      {
        title: '3. Modelado de Sistemas de Tiempo Discreto',
        topics: [
          'Sistemas discretos en representación entrada-salida: Modelado del Procesador Digital, secuencias, representación del muestreo, ecuaciones en diferencia, Transformada Z, Función de transferencia discreta, modelado de los conversores: muestreo y retención, reconstrucción de señales, teorema del muestreo, modelado de sistemas de datos muestreados: función de transferencia de pulsos, elementos en cascada y realimentación.',
          'Sistemas discretos en representación de estado.',
          'Solución de las ecuaciones dinámicas discretas, discretización de las ecuaciones dinámicas.'
        ]
      },
      {
        title: '4. Características de los Sistemas Realimentados',
        topics: [
          'Efectos de la realimentación en la ganancia, respuesta transitoria y permanente, sensibilidad a los cambios paramétricos, perturbaciones, estabilidad, comparación.'
        ]
      },
      {
        title: '5. Análisis de la Respuesta en el Tiempo',
        topics: [
          'Respuesta temporal de sistemas analógicos: señales de prueba, respuesta transitoria, respuesta permanente.',
          'Respuesta temporal de sistemas discretos: representación en el plano Z de señales, correlación plano Z a plano S, respuesta transitoria, respuesta permanente.'
        ]
      },
      {
        title: '6. Acciones Básicas de Control',
        topics: [
          'Control Proporcional, Integral, Derivativo y sus combinaciones.',
          'Implementación Analógica y Digital.',
          'Controladores algebraicos.'
        ]
      }
    ],
    methodology: [
      'Curso magistral que presenta y explica los diversos componentes de un lazo de control y medición industrial.',
      'Uso de documentación técnica asociada usando normas internacionales.',
      'Complementado con ejercicios en clase, trabajo en el computador y validación de la teoría por medio de la simulación.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, exámenes y proyectos de simulación.',
    bibliography: [
      'Benjamin Kuo. Sistemas de Control Automático. Prentice Hall. 1997.',
      'Richard Dorf. Sistemas de Control Moderno. Prentice Hall. 1997.',
      'K. J. Åström, B. Wittenmark. Computer Controlled Systems. Theory and Design. Prentice Hall. 1997.',
      'Åström, K.J. and Hägglund, T. Advanced PID Control. ISA-The Instrumentation, Systems, and Automation Society. 2006.',
      'Katsuhiko Ogata. Sistemas de Control en Tiempo Discreto. Prentice Hall. 1996.',
      'Katsuhiko Ogata. Ingeniería de Control Moderno. Prentice Hall. 1998.',
      'Patrick H. Garrett. Advanced Instrumentation and Computer I/O Design: Defined Accuracy Decision, Control, and Process Applications. Wiley, IEEE Press. 2013.'
    ],
  },
}