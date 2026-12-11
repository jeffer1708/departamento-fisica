// Laboratorio de Dispositivos Activos (FIS-252L) — Microcurrículo, Universidad del Cauca. Fecha: 01/03/2023.
export default {
  hoursPerWeek: 2,
  lastEdit: '2023-03-01',
  hours: { directTeaching: 0, lab: 32, workshops: 0, consultation: 16, independent: 32, defense: 0 }, // Estimado para 2 créditos (80 h)
  es: {
    modality: 'Laboratorio',
    area: 'Electrónica / Física Aplicada',
    description: [
      'Esta asignatura se imparte como un laboratorio práctico para que los estudiantes puedan aprender y aplicar los conceptos teóricos de la electrónica analógica. Durante el curso, los estudiantes trabajarán con equipos de medición y herramientas de laboratorio para construir, probar y analizar circuitos electrónicos.',
      'En el laboratorio, los estudiantes aprenderán el funcionamiento de los dispositivos de electrónica analógica, como el diodo y el transistor BJT, mediante la realización de experimentos. Los estudiantes también aprenderán a utilizar simuladores de circuitos para diseñar y analizar circuitos antes de construirlos en el laboratorio.',
      'El laboratorio será una parte integral del curso y proporcionará a los estudiantes la oportunidad de desarrollar habilidades prácticas en el diseño y análisis de circuitos electrónicos analógicos. También fomentará el desarrollo de habilidades importantes como el trabajo en equipo, la solución de problemas y la comunicación efectiva.'
    ],
    objectives: [
      'Aprender y aplicar los conceptos teóricos de la electrónica analógica a través de la experimentación.',
      'Trabajar con equipos de medición y herramientas de laboratorio para construir, probar y analizar circuitos electrónicos.',
      'Comprender el funcionamiento de los dispositivos de electrónica analógica, como el diodo y el transistor BJT.',
      'Utilizar simuladores de circuitos para diseñar y analizar circuitos antes de construirlos en el laboratorio.'
    ],
    specificObjectives: [
      'Caracterizar el diodo de unión y el diodo Zener.',
      'Analizar aplicaciones de los diodos: limitadores y circuitos rectificadores.',
      'Estudiar el transistor de unión bipolar (BJT): curvas características y configuraciones de amplificador.',
      'Analizar la respuesta en frecuencia de los amplificadores.'
    ],
    units: [
      {
        title: 'Contenido del Laboratorio',
        topics: [
          '1. Características del diodo de unión (4 horas)',
          '2. Aplicaciones de los diodos (4 horas)',
          '2.1 Limitador de diodo',
          '2.2 Circuitos rectificadores',
          '3. Características del diodo Zener (4 horas)',
          '3.2 Curvas características',
          '3.3 Regulador Zener',
          '5. Transistor de unión bipolar (16 horas)',
          '5.3 Curvas características del BJT',
          '5.4 Amplificador en Emisor Común',
          '5.6 Amplificador en Colector Común',
          '5.6 Amplificadores en cascada',
          '6. Respuesta en Frecuencia (4 horas)'
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará en modalidad de laboratorio, con sesiones prácticas donde los estudiantes manipularán equipos y construirán circuitos electrónicos.',
      'Se utilizarán simuladores de circuitos para el diseño y análisis previo de los circuitos.',
      'Se fomentará el trabajo en equipo, la solución de problemas y la comunicación efectiva.',
      'Los estudiantes deberán elaborar informes de laboratorio y sustentar sus resultados.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de informes de laboratorio, el desempeño práctico y la sustentación de resultados.',
    bibliography: [
      'Zbar, M. R. (2008). Prácticas de electrónica. México: Pearson Educación.',
      'Malvino, A. P. (2006). Electrónica: teoría de circuitos y dispositivos electrónicos. México: McGraw-Hill Interamericana.',
      'Floyd, T. L. (2009). Dispositivos electrónicos y circuitos. México: Pearson Educación.',
      'Boylestad, R. L., & Nashelsky, L. (2007). Electrónica: teoría de circuitos y dispositivos electrónicos. México: Pearson Educación.'
    ],
  },
}