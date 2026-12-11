// Introducción a la Ciencia de Datos (Código: FIS XXX) — Microcurrículo.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 44, lab: 20, workshops: 0, consultation: 0, independent: 72, defense: 0 }, // Extraído de la tabla de créditos
  es: {
    modality: 'Teórico-Práctica',
    area: 'Formación Profesional',
    description: [
      'La Ciencia de Datos es un campo que combina la experiencia de un campo en particular y el conocimiento en programación y matemática para encontrar información de utilidad en un campo en específico. En la actualidad, la industria y el mercado en general se han dado cuenta del potencial que representa para las organizaciones la toma de decisiones basada en datos; por esto es muy importante que los profesionales en ingeniería conozcan los fundamentos que encierra este campo del conocimiento.'
    ],
    objectives: [
      'Proporcionar una introducción teórico - práctica sobre el aprendizaje automático, la minería de datos y el reconocimiento automático de patrones.'
    ],
    specificObjectives: [
      'Conocer las principales metodologías de trabajo usadas en la ciencia de datos.',
      'Aprender sobre las técnicas de aprendizaje automático más efectivas en la construcción de soluciones basadas en datos.',
      'Obtener el conocimiento práctico para implementar las principales técnicas de aprendizaje automático.',
      'Identificar los métodos de evaluación de desempeño de cada una de las técnicas.',
      'Ganar competencias prácticas a través de casos de estudio de aplicaciones reales.',
      'Identificar potenciales problemas del entorno que puedan ser resueltos con tecnologías automatizadas.',
      'Proponer soluciones a problemas con metodologías de aprendizaje automático.'
    ],
    units: [
      {
        title: '1. Machine Learning',
        topics: [
          'Python para Machine Learning',
          'Aprendizaje Supervisado y Aprendizaje No Supervisado',
          'Laboratorio y Revisión'
        ]
      },
      {
        title: '2. Regresiones',
        topics: [
          'Regresión Lineal Simple',
          'Regresión Lineal Múltiple',
          'Evaluación de Modelos en Modelos de Regresión',
          'Regresión No Lineal',
          'Laboratorio y Revisión'
        ]
      },
      {
        title: '3. Clasificación',
        topics: [
          'K-Vecinos más Próximos (KNN)',
          'Árboles de Decisión',
          'Métricas de Evaluación',
          'Regresión Logística y Regresión Lineal',
          'Máquinas de Soporte Vectorial (SVM)',
          'Laboratorio y Revisión'
        ]
      },
      {
        title: '4. Clustering',
        topics: [
          'K-Means Clustering',
          'Clustering Jerárquico',
          'DBSCAN',
          'Laboratorio y Revisión'
        ]
      },
      {
        title: '5. Aplicaciones',
        topics: [
          'Sistemas Recomendadores Basados en Contenido',
          'Filtrado Colaborativo',
          'Laboratorio y Revisión',
          'Examen Final - Clasificación'
        ]
      }
    ],
    methodology: [
      'El curso se basará en numerosos casos de estudio y de aplicaciones reales donde el estudiante aprenderá cómo aplicar algoritmos de aprendizaje automático para analizar grandes conjuntos de datos, comprender textos, realizar aplicaciones de visión por computadora, informática médica, entre otras áreas.',
      'Se emplearán estrategias teóricas como discusión grupal y exposición oral, así como estrategias prácticas como talleres y prácticas de laboratorio.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de laboratorios, talleres y un examen final de clasificación.',
    bibliography: [
      'Martínez-Plumed F, Contreras-Ochando L, Ferri C, Orallo JH, Kull M, Lachiche N, Quintana MJ, Flach PA. CRISP-DM twenty years later: From data mining processes to data science trajectories. IEEE Transactions on Knowledge and Data Engineering. 2019 Dec 27.',
      'Franklin J. The elements of statistical learning: data mining, inference and prediction. The Mathematical Intelligencer. 2005 Mar 1;27(2):83-5.',
      'Abdu S, Romouzy A, El-Yazed A. The future of industrial design in view of "machine learning". International Design Journal. 2020 Jan 1;10(1):115-27.',
      'James G, Witten D, Hastie T, Tibshirani R. An introduction to statistical learning. New York: springer; 2013 Feb 11.',
      'Gareth J, Daniela W, Trevor H, Robert T. An introduction to statistical learning: with applications in R. Spinger; 2013.',
      'Wang C, Zhang X, Wang M, Lim MK, Ghadimi P. Predictive analytics of the copper spot price by utilizing complex network and artificial neural network techniques. Resources Policy. 2019 Oct 1;63:101414.',
      'Paluszek M, Thomas S. MATLAB machine learning. Apress; 2016 Dec 28.',
      'Kohonen T. MATLAB implementations and applications of the self-organizing map. Unigrafia Oy, Helsinki, Finland. 2014;2.'
    ],
  },
}