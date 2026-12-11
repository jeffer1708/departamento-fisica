// Laboratorio de Electromagnetismo (FIS-211L) — Microcurrículo, Universidad del Cauca. Fecha: 01/03/2023.
export default {
  hoursPerWeek: 2,
  lastEdit: '2023-03-01',
  hours: { directTeaching: 0, lab: 32, workshops: 0, consultation: 16, independent: 32, defense: 0 }, // Estimado para 2 créditos (80 h)
  es: {
    modality: 'Laboratorio',
    area: 'Física',
    description: [
      'Esta asignatura se imparte como un laboratorio práctico para que los estudiantes puedan aprender y aplicar los conceptos teóricos de la electricidad y el magnetismo. Durante el curso, los estudiantes trabajarán con equipos de medición y herramientas de laboratorio para construir, probar y analizar sistemas electromagnéticos.',
      'El laboratorio brinda la oportunidad de utilizar equipos y herramientas de medición utilizados en el campo del electromagnetismo, como multímetros, osciloscopios y generadores de señales. Los estudiantes aprenden a utilizar estos instrumentos para realizar mediciones precisas de corriente, voltaje, campo magnético, etc., y así validar los principios teóricos.',
      'El laboratorio será una parte integral del curso y proporcionará a los estudiantes la oportunidad de desarrollar habilidades prácticas en el análisis de sistemas electromagnéticos. También fomentará el desarrollo de habilidades importantes como el trabajo en equipo, la solución de problemas y la comunicación efectiva.'
    ],
    objectives: [
      'Aplicar los conceptos teóricos de la electricidad y el magnetismo a través de la experimentación práctica.',
      'Desarrollar habilidades en el uso de equipos de medición como multímetros, osciloscopios y generadores de señales.',
      'Validar los principios teóricos mediante la realización de mediciones precisas de corriente, voltaje y campo magnético.',
      'Fomentar el trabajo en equipo, la solución de problemas y la comunicación efectiva.'
    ],
    specificObjectives: [
      'Comprender los conceptos de carga y fuerza eléctrica.',
      'Analizar las líneas equipotenciales y realizar mediciones eléctricas.',
      'Verificar experimentalmente el efecto Joule y la Ley de Ohm.',
      'Estudiar el proceso de carga y descarga de un capacitor.',
      'Analizar la conductividad en líquidos y el funcionamiento de una pila electroquímica.',
      'Estudiar las propiedades de los imanes y el funcionamiento de la brújula de tangentes.',
      'Comprender el funcionamiento de los transformadores.'
    ],
    units: [
      {
        title: '1. Electricidad (20 horas)',
        topics: [
          '1.1 Carga y Fuerza Eléctrica',
          '1.2 Líneas Equipotenciales',
          '1.3 Mediciones Eléctricas',
          '1.4 Efecto Joule',
          '1.5 Ley de Ohm',
          '1.6 Carga y Descarga de un Capacitor',
          '1.7 Conductividad en Líquidos',
          '1.8 Pila Electroquímica'
        ]
      },
      {
        title: '2. Magnetismo (12 horas)',
        topics: [
          '2.1 Estudio de Imanes',
          '2.2 Brújula de tangentes',
          '2.3 Anillos danzantes',
          '2.4 Transformadores'
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará en modalidad de laboratorio, con sesiones prácticas donde los estudiantes manipularán equipos y realizarán mediciones.',
      'Se fomentará el trabajo en equipo y la solución de problemas prácticos.',
      'Los estudiantes deberán elaborar informes de laboratorio y sustentar sus resultados.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de informes de laboratorio, el desempeño práctico y la sustentación de resultados.',
    bibliography: [
      'Giancoli, D. C. (2009). Física para ciencias e ingeniería con física moderna Vol.2. México: Pearson Educación.',
      'Walker, J., Halliday, D., Resnick, R., (2014). Fundamentals of Physics. Wiley.',
      'Young, H. D., Freedman, R. A., (2009). Física universitaria volumen 1. México: Pearson Educación.',
      'Serway, R. A., Jewett, J. W., (2009). Física para ciencias e ingeniería con Física Moderna Vol 2. Cengage Learning Editores.'
    ],
  },
}