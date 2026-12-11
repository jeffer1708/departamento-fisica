// Introducción al Aprendizaje Automático con Herramientas No Code (Código: FIS XXX) — Microcurrículo.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 0, independent: 72, defense: 0 }, // Extraído de la tabla de créditos
  es: {
    modality: 'Teórico-Práctica',
    area: 'Formación Profesional',
    description: [
      'El curso le permitirá al estudiante explorar y analizar datos y bases de datos de interés, con el objetivo de descubrir patrones, relaciones y/o propiedades ocultas en los datos, a partir del uso de técnicas de aprendizaje automático. En este curso se introducen los conceptos básicos de la ciencia de datos y se tratan los algoritmos más conocidos en el aprendizaje automático, así como su aplicación a problemas de la Ingeniería y las Ciencias.'
    ],
    objectives: [
      'Aplicar los métodos del aprendizaje automático en la solución de problemas simples en diferentes campos.'
    ],
    specificObjectives: [
      'Explorar datos y bases de datos.',
      'Construir modelos de aprendizaje automático simples capaces de predecir propiedades de interés.',
      'Aplicar técnicas de clasificación y agrupamiento de datos.',
      'Evaluar el desempeño de los modelos de aprendizaje automático.'
    ],
    units: [
      {
        title: 'Módulo 1 - Fundamentación',
        topics: [
          'Introducción a la inteligencia artificial.',
          'Tipos de aprendizaje automático (Supervisado, No supervisado, Refuerzo).',
          'Metodología para proyectos de minería de datos (CRISM-DM).',
          'Aplicaciones de la Inteligencia Artificial en diferentes áreas.'
        ]
      },
      {
        title: 'Módulo 2 - Ingeniería de los Datos',
        topics: [
          'Tipos de datos.',
          'Fuentes de datos y métodos de medición.',
          'Bases de datos.',
          'Exploración y visualización de datos, limpieza de datos, transformaciones.',
          'Herramientas para la exploración de datos: AutoML - GCP, Knime, Orangedatamining, Weka.'
        ]
      },
      {
        title: 'Módulo 3 - Fundamentación en modelos de aprendizaje automático',
        topics: [
          'Fundamentos matemáticos y estadísticos del aprendizaje automático.',
          'Aprendizaje Supervisado: Tareas de clasificación y regresión.',
          'Aprendizaje No supervisado: Clustering.',
          'Métricas de desempeño.',
          'Optimización de hiperparámetros.'
        ]
      },
      {
        title: 'Módulo 4 - Modelos avanzados del aprendizaje automático',
        topics: [
          'Máquinas de soporte vectorial (SVM).',
          'K-vecinos más próximos (KNN).',
          'Modelos basados en árboles.'
        ]
      }
    ],
    methodology: [
      'El curso consta de clases teóricas y prácticas, y usa el Aprendizaje Basado en Problemas (ABP) y el análisis de estudios de caso.',
      'A lo largo de la asignatura, los estudiantes analizan diferentes conjuntos de datos y plantean modelos de aprendizaje automático de interés.',
      'Al finalizar, cada estudiante desarrolla un proyecto en el que aplica los conocimientos adquiridos para resolver un problema concreto.'
    ],
    evaluation: 'La evaluación del curso será de la siguiente manera: 70% Proyectos, 30% Tareas.',
    bibliography: [
      'Géron, A. (2022). Hands-on machine learning with Scikit-Learn, Keras, and TensorFlow: Concepts, tools, and techniques to build intelligent systems (3rd ed.). O\'Reilly Media. ISBN: 978-1098125974.',
      'Theobald, O. (2017). Machine learning for absolute beginners: A plain English introduction (2nd ed.). Oliver Theobald.',
      'Hastie, T., Tibshirani, R., & Friedman, J. (2009). The elements of statistical learning: Data mining, inference, and prediction (2nd ed.). Springer. https://web.stanford.edu/~hastie/ElemStatLearn/',
      'Goodfellow, I., Bengio, Y., & Courville, A. (2016). Deep learning. MIT Press. https://www.deeplearningbook.org/',
      'García, S., Luengo, J., & Herrera, F. (2016). Data preprocessing in data mining. Springer.',
      'Moreno, A. (2020). Introducción a la ciencia de datos: Programación en Python y análisis de datos. Editorial UOC.',
      'Valera Valera, Á. R. (2012). Tecnologías de inteligencia artificial: Aplicación a la clasificación automática de unidades de paisaje mediante redes neuronales y agrupamiento borroso. Editorial Académica Española. ISBN: 978-3848476121.'
    ],
  },
}