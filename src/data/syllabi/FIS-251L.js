// Laboratorio de Dispositivos Pasivos (FIS-251L) — Microcurrículo, Universidad del Cauca. Última edición: 09/12/2015.
export default {
  hoursPerWeek: 2,
  lastEdit: '2015-12-09',
  hours: { directTeaching: 0, lab: 24, workshops: 0, consultation: 0, independent: 12, defense: 12 }, // Total: 48 horas
  es: {
    modality: 'Teórico-Práctica',
    area: 'Métodos / Circuitos',
    description: [
      'El Laboratorio de Dispositivos Pasivos es un espacio práctico diseñado para que el estudiante adquiera las habilidades requeridas para implementar sistemas donde utilice los conceptos impartidos sobre componentes, la operación de instrumentos básicos de medición y las técnicas de caracterización requeridas.',
      'A través de la experimentación, el estudiante podrá comprender con mayor claridad los conceptos estudiados en la materia teórica, desarrollará talleres sobre el manejo de dispositivos pasivos y sus circuitos de aplicación, y llevará a cabo aplicaciones prácticas en proyectos.'
    ],
    objectives: [
      'Que el alumno obtenga las habilidades requeridas para implementar sistemas donde utilice los conceptos impartidos sobre componentes, sobre la operación de instrumentos básicos de medición, y sobre las técnicas de caracterización requeridas.',
      'Que el estudiante pueda comprender con mayor claridad los conceptos estudiados en la materia teórica.',
      'Que el alumno desarrolle talleres sobre el manejo de dispositivos pasivos y sus circuitos de aplicación.',
      'Que el alumno desarrolle aplicaciones prácticas en proyectos.'
    ],
    specificObjectives: [
      // El PDF no lista objetivos específicos de forma explícita, se pueden inferir del contenido
      'Manejar el software de simulación PSpice para el análisis de circuitos.',
      'Caracterizar una pila y medir su resistencia interna.',
      'Utilizar correctamente el voltímetro y el amperímetro en la instrumentación básica.',
      'Analizar circuitos potenciométricos y puentes de Wheatstone.',
      'Estudiar el comportamiento de dispositivos no óhmicos (galgas, termoresistencias, fotorresistencias).',
      'Diseñar y montar circuitos acondicionadores de señales (Thevenin, Norton, máxima transferencia de potencia).',
      'Manejar equipo especial como osciloscopios y generadores de señales.',
      'Analizar circuitos de primer y segundo orden, y circuitos filtros.'
    ],
    units: [
      {
        title: 'Prácticas de Laboratorio',
        topics: [
          '1. Introducción al manejo del PSpice (Parte A).',
          '2. Introducción al manejo del PSpice (Parte B).',
          '3. Caracterización de una pila: medición de la resistencia interna, asociación de pilas. Proyecto 1: Construcción de una fuente DC regulada.',
          '4. Instrumentación básica: uso de voltímetro y amperímetro. Medición de la resistencia interna del galvanómetro.',
          '5. Circuitos potenciométricos: divisores de tensión y de corriente. Circuito puente de Wheatstone: medidas por compensación y por deflexión.',
          '6. Circuitos resistivos con dispositivos no óhmicos: medición de deformación con galga extensiométrica, comportamiento de termoresistencias y fotorresistencias. Proyecto 2: Diseñar y montar un medidor de resistencias.',
          '7. Circuitos acondicionadores de señales: Teorema de Thevenin, Teorema de Norton, Máxima transferencia de potencia.',
          '8. Manejo de equipo especial: manejo del osciloscopio y del generador de señales. Proyecto 3: Diseño de un generador de onda cuadrada.',
          '9. Circuitos puentes: circuitos puente resistivos, capacitivos e inductivos.',
          '10. Circuitos de primer orden: características de un circuito RL, RC, circuitos en serie y en paralelo RC y RL.',
          '11. Circuitos de segundo orden: características de un circuito RLC, circuitos resonantes, circuitos RLC en serie y en paralelo.',
          '12. Circuitos filtros: circuito filtro pasa bajas, pasa bandas, pasa altas.'
        ]
      }
    ],
    methodology: [
      'Se facilitará un proceso de construcción conceptual en el que los estudiantes aporten con iniciativa y creatividad en el desarrollo de la temática propuesta a través del trabajo en el laboratorio y el trabajo independiente.',
      'Se realizarán una serie de prácticas (mínimo 12) y se asignará un tema de trabajo que se considera como proyecto de fin de materia, para el cual los estudiantes consultarán la teoría, seleccionarán el equipo, realizarán la práctica y sustentarán sus resultados.'
    ],
    evaluation: 'La evaluación se realizará de la siguiente manera: Primera previa (35%): Examen parcial escrito (10%), Trabajos de laboratorio (15%), Proyectos (10%). Segunda previa (35%): Examen parcial escrito (10%), Trabajos de laboratorio (15%), Proyectos (10%). Nota final (30%): Examen escrito (20%), Trabajos entregados antes del examen como proyecto final (10%).',
    bibliography: [
      'Irwin, J. D. Análisis Básico de Circuitos en Ingeniería. Prentice Hall.',
      'Nilson, J. W. Circuitos Eléctricos. Addison Wesley.',
      'Wolf, S. Guía: Mediciones Eléctricas y Prácticas de Laboratorio.',
      'Helfrick, A. D., Cooper, W. Instrumentación Electrónica Moderna y Técnicas de Medición. Prentice Hall.',
      'Doebelin, E. O. Measurement Systems Application Design. McGraw Hill.',
      'C.S.C. Manual de Instrumentación y Control. Barsa 1985.',
      'Kalsi. Electronic Instrumentation. McGraw Hill.',
      'Wolf, S. et al. Guía para mediciones electrónicas y prácticas de laboratorio. Prentice Hall.'
    ],
  },
}