// Formulación de Proyectos (FIS-343) — Microcurrículo, Universidad del Cauca. Fecha: 18/04/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-04-18',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Ingeniería / Gestión de Proyectos',
    description: [
      'Los emprendimientos son proyectos de inversión que generan impactos directos en los niveles de empleo, en el crecimiento y el desarrollo social, han sido resultado de un proceso de planeación, que promueve la competitividad y productividad, constituyéndose en motores que dinamizan la economía.',
      'La complejidad creciente de los distintos proyectos, tanto del sector privado como del público, y la necesidad de un desarrollo organizado que permita mejorar la productividad y en general el bienestar nacional a todo nivel, son factores que exigen llevar a cabo estudios de factibilidad o planes de negocios que garanticen, dentro de determinado rango de confiabilidad, la conveniencia económica y social de asignar los recursos.',
      'La finalidad del curso es instruir a los futuros profesionales en el diseño y ejecución de proyectos o planes de negocios viables desde el punto de vista financiero, que les permita satisfacer los nuevos retos surgidos en el campo de la ingeniería física, así como contribuir efectivamente a la búsqueda y formulación de alternativas viables para el logro de un desarrollo económico y social sostenible.'
    ],
    objectives: [
      'Promover el emprendimiento del(la) ingeniero(a) físico(a) como agente generador de soluciones en su entorno social, mediante la comprensión de las herramientas teóricas y prácticas de la Formulación y la Evaluación Económica de Proyectos Productivos.'
    ],
    specificObjectives: [
      // El PDF no lista objetivos específicos de forma explícita, se pueden inferir del contenido
      'Comprender los aspectos generales de los proyectos y su ciclo de desarrollo.',
      'Aplicar la metodología general ajustada (MGA) y el marco lógico en la formulación de proyectos.',
      'Realizar estudios de mercado, técnicos y organizacionales para la formulación de proyectos.',
      'Evaluar la viabilidad financiera de proyectos mediante flujos de caja, indicadores económicos y análisis de sensibilidad.'
    ],
    units: [
      {
        title: 'Unidad 1: Generalidades de los Proyectos',
        topics: [
          'Aspectos Generales de los Proyectos',
          'Ciclo de desarrollo de los proyectos',
          'La innovación y el espíritu emprendedor',
          'Fuentes de ideas de negocios',
          'Marco lógico de los proyectos, cadena de valor y la Metodología general ajustada (MGA)',
          'Priorización de ideas de negocios'
        ]
      },
      {
        title: 'Unidad 2: Formulación de Proyectos',
        topics: [
          'Estudio de mercado',
          'El modelo de negocios CANVAS',
          'Tamaño y Localización del Proyecto',
          'Organización',
          'Ingeniería del Proyecto',
          'Inversiones en el Proyecto',
          'Costos de Operación y de Financiación',
          'Financiación del Proyecto: SGR, Banca de fomento, Fondo emprender SENA, Sistema financiero',
          'Ejercicios de aplicación'
        ]
      },
      {
        title: 'Unidad 3: Evaluación Financiera de los Proyectos',
        topics: [
          'Generalidades',
          'Flujo de Caja libre del proyecto',
          'Costo promedio ponderado del capital',
          'Tasa de interés',
          'Indicadores de viabilidad económica de proyectos',
          'Análisis de Sensibilidad',
          'Ejercicios de aplicación'
        ]
      }
    ],
    methodology: [
      'El curso será dictado en modalidad presencial. Se espera que el estudiante dedique 10 horas a la semana (o 2 horas diarias) de su tiempo, distribuidas entre reuniones presenciales, trabajo asincrónico (plataforma Classroom) y trabajo independiente.',
      'Para cada tema se realizarán ejercicios de aplicación de acuerdo con la teoría o metodología abordada, así mismo se dejarán algunas consultas o talleres que deberán realizar los estudiantes de manera individual o grupal.',
      'El componente práctico del curso se llevará a cabo mediante la formulación y evaluación de un proyecto con fines productivos.',
      'La profesora prestará asesorías extra-clase para resolver cualquier tipo de duda respecto a los temas objeto de la materia, a través de chat, videollamada o correo electrónico.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, ejercicios de aplicación, la formulación y evaluación de un proyecto productivo, y su respectiva sustentación.',
    bibliography: [
      'ARBOLEDA VÉLEZ, Germán. Fundamentos de Ingeniería Financiera. AC Editores. Segunda Edición. Cali, 1999.',
      'BANGUERO, Harold. Gerencia Integral de Proyectos. Unidad de Artes Gráficas, Facultad de Humanidades. Universidad del Valle. Cali, 2001.',
      'CASTRO, Raúl & MOKATE, Karen. Evaluación económica y social de proyectos de inversión. Ediciones Uniandes Facultad de Economía, Alfaomega colombiana S.A, segunda edición, Bogotá - Colombia, 2003.',
      'FONTAINE, Ernesto. Evaluación social de proyectos. Ediciones Universidad Católica de Chile, Alfaomega, Grupo Editor S.A, 12a edición, Bogotá D.C. 2006.',
      'MIRANDA, Juan José. Gestión de Proyectos. Identificación-Formulación-Evaluación. Financiera, Económica, social y ambiental. MB Editores, Cuarta edición. 2002.',
      'PERLOFF, Jeffrey M. Microeconomía. Ediciones Pearson Addison Wesley. Tercera edición, España. 2004.',
      'PINDYCK, Robert & RUBINFIELD, Daniel. Microeconomía. Ediciones Prentice Hall, cuarta edición; traducción de María Esther Rabasco y Luis Toharía, España 1998.',
      'SAPAG NASSIR, Chain. Proyectos de inversión: Formulación y Evaluación. Editorial McGraw-Hill. Segunda edición. Chile. 2011.',
      'SAPAG NASSIR, Chain. Evaluación de proyectos de inversión en la empresa. Editorial Pearson. Primera edición. Argentina. 2004.'
    ],
  },
}