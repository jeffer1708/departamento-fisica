// Laboratorio de Óptica General (FIS-312L) — Microcurrículo, Universidad del Cauca. Última edición: 09/12/2015.
export default {
  hoursPerWeek: 2,
  lastEdit: '2015-12-09',
  hours: { directTeaching: 0, lab: 16, workshops: 0, consultation: 0, independent: 16, defense: 16 }, // Total: 48 horas
  es: {
    modality: 'Teórico-Práctica',
    area: 'Óptica / Física',
    description: [
      'El Laboratorio de Óptica General es un espacio práctico diseñado para que el estudiante compruebe y afiance los conceptos teóricos estudiados en el curso de Óptica General. A través de la experimentación, el estudiante podrá observar y analizar los fenómenos asociados a la luz, tanto en el régimen de la óptica geométrica como en el de la óptica física.',
      'Se realizarán prácticas relacionadas con la reflexión, refracción, lentes, interferencia, difracción y polarización, permitiendo al estudiante desarrollar habilidades en el montaje de equipos, la toma de datos y el análisis de resultados experimentales.'
    ],
    objectives: [
      'Comprobar experimentalmente los fenómenos ópticos estudiados en el curso teórico de Óptica General.',
      'Desarrollar habilidades en el montaje y manejo de equipos de laboratorio de óptica.',
      'Aplicar el método científico en la toma de datos, análisis e interpretación de resultados experimentales.',
      'Fomentar el trabajo en equipo, la responsabilidad y la autonomía en el desarrollo de prácticas.'
    ],
    specificObjectives: [
      'Analizar la reflexión de la luz en espejos planos y la reflexión total interna.',
      'Determinar el índice de refracción de placas de vidrio y prismas.',
      'Medir distancias focales de lentes y localizar imágenes en sistemas de lentes.',
      'Observar y analizar los patrones de interferencia y difracción de la luz.',
      'Estudiar la polarización de la luz y la ley de Brewster.',
      'Comprender el funcionamiento del interferómetro de Michelson.'
    ],
    units: [
      {
        title: '1. Óptica Geométrica',
        topics: [
          'Reflexión de la luz en un espejo plano.',
          'Reflexión total interna.',
          'Índice de refracción de una placa de vidrio.',
          'Índice de refracción de un prisma.',
          'Medida de distancia focal de lentes.',
          'Localización de imágenes en sistemas de lentes.',
          'Desviación de un rayo de luz a través de lámina de placas plano-paralelas.'
        ]
      },
      {
        title: '2. Óptica Física',
        topics: [
          'Experimento de Young de la doble rendija.',
          'Difracción de la luz por una rendija usando el espectrómetro.',
          'Difracción por rendija múltiple.',
          'Difracción por agujeros pequeños.',
          'Medida del diámetro de un alambre por difracción.',
          'Interferómetro de Michelson.',
          'Ley de Brewster.',
          'Polarización de la luz.'
        ]
      }
    ],
    methodology: [
      'Se facilitará un proceso de construcción conceptual en el que los estudiantes aporten con iniciativa y creatividad en el desarrollo de la temática propuesta a través del trabajo en el laboratorio y el trabajo independiente.',
      'Se realizarán una serie de prácticas (mínimo 10) y se asignará un tema de trabajo que se considera como proyecto de fin de materia, para el cual los estudiantes consultarán la teoría, seleccionarán el equipo, realizarán la práctica y sustentarán sus resultados.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de informes de laboratorio, el desempeño práctico y la sustentación de resultados del proyecto final.',
    bibliography: [
      // El PDF no incluye bibliografía, se sugieren textos clásicos de óptica:
      'Hecht, E. (2000). Óptica. Addison Wesley.',
      'Born, M., & Wolf, E. (1999). Principles of Optics. Cambridge University Press.',
      'Serway, R. A., & Jewett, J. W. (2009). Física para ciencias e ingeniería. Cengage Learning.'
    ],
  },
}