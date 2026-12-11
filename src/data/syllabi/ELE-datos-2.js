// Introducción al Aprendizaje Profundo (Código: PM-FO-4-FOR-54) — Microcurrículo. Fecha: 16/10/2024.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-10-16',
  hours: { directTeaching: 26, lab: 32, workshops: 0, consultation: 8, independent: 72, defense: 6 },
  es: {
    modality: 'Teórico-Práctica',
    area: 'Formación Profesional / Inteligencia Artificial',
    description: [
      'El aprendizaje profundo es una rama del aprendizaje automático que utiliza redes neuronales artificiales de múltiples capas para modelar patrones complejos en grandes cantidades de datos. A diferencia de los enfoques tradicionales de aprendizaje automático, donde los ingenieros debían seleccionar manualmente las características más relevantes para el problema, el aprendizaje profundo es capaz de aprender representaciones jerárquicas de los datos por sí mismo, lo que lo convierte en una herramienta poderosa para tareas complejas como el reconocimiento de imágenes, el procesamiento del lenguaje natural, la toma de decisiones autónomas, entre otros.',
      'En los últimos años, el aprendizaje profundo ha tenido un impacto significativo en diversas industrias, como la salud, la automoción, las finanzas, y la tecnología. Esto se debe a su capacidad para aprovechar grandes cantidades de datos y obtener resultados que antes eran inalcanzables con métodos tradicionales. Tecnologías como los vehículos autónomos, los asistentes virtuales y los sistemas de diagnóstico médico automático son solo algunas de las aplicaciones que dependen del aprendizaje profundo.',
      'El curso le permitirá al estudiante obtener y analizar datos de interés, con el objetivo de descubrir patrones, relaciones y/o propiedades ocultas en los datos, a partir del uso de técnicas del aprendizaje profundo. En este curso se introducen los conceptos básicos del aprendizaje profundo y se tratan las arquitecturas más conocidas, así como su aplicación a problemas del entorno.'
    ],
    objectives: [
      'Aplicar los principios del aprendizaje profundo, desde la arquitectura de redes neuronales hasta la optimización y el entrenamiento de modelos, en la solución de problemas en diferentes campos.'
    ],
    specificObjectives: [
      'Utilizar frameworks populares como TensorFlow, PyTorch y Keras para desarrollar, entrenar y evaluar modelos de aprendizaje profundo en distintos conjuntos de datos.',
      'Describir los conceptos fundamentales del aprendizaje profundo, como redes neuronales, capas, funciones de activación y retropropagación.',
      'Diseñar redes neuronales artificiales (ANNs), convolucionales (CNNs) y recurrentes (RNNs) para tareas específicas, comprendiendo las diferencias y aplicaciones de cada arquitectura.',
      'Aplicar algoritmos de optimización como descenso por gradiente, regularización y normalización para mejorar el rendimiento y evitar sobreajuste en modelos de aprendizaje profundo.',
      'Evaluar el rendimiento de los modelos en distintos conjuntos de datos a partir del uso de diferentes métricas y técnicas de validación.',
      'Ajustar hiperparámetros de forma eficiente.',
      'Implementar proyectos aplicados en dominios como visión por computadora, procesamiento del lenguaje natural o sistemas de recomendación, conectando teoría y práctica en escenarios reales.'
    ],
    units: [
      {
        title: 'Capítulo 1: Redes Neuronales y Aprendizaje Profundo',
        topics: [
          '1.1 Introducción al aprendizaje profundo.',
          '1.2 Conceptos básicos de las redes neuronales.',
          '1.3 Redes neuronales superficiales.',
          '1.4 Redes neuronales profundas.'
        ]
      },
      {
        title: 'Capítulo 2: Mejoramiento de Redes Neuronales Profundas',
        topics: [
          '2.1 Aspectos prácticos del aprendizaje profundo.',
          '2.2 Algoritmos de optimización.',
          '2.3 Ajuste de hiperparámetros.',
          '2.4 Normalización por lotes.',
          '2.5 Frameworks de programación (Python).',
          '2.6 Manejo de alto volumen de datos.'
        ]
      },
      {
        title: 'Capítulo 3: Redes Neuronales Convolucionales',
        topics: [
          '3.1 Fundamentos de las CNN.',
          '3.2 Transfer Learning.',
          '3.3 Detección de objetos.',
          '3.4 Otras aplicaciones.'
        ]
      },
      {
        title: 'Capítulo 4: Modelos Secuenciales',
        topics: [
          '4.1 Modelos regresivos.',
          '4.2 Redes neuronales recurrentes (RNN).',
          '4.3 Redes neuronales de memoria de corto-largo plazo (LSTM).'
        ]
      }
    ],
    methodology: [
      'El curso consta de clases teóricas y prácticas, durante las cuales los estudiantes analizan diferentes conjuntos de datos y plantean modelos de aprendizaje profundo.',
      'A lo largo del curso los estudiantes desarrollan proyectos donde aplican lo aprendido.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de proyectos, talleres y prácticas de laboratorio.',
    bibliography: [
      'I. Goodfellow, Y. Bengio, and A. Courville, Deep Learning. Cambridge, MA: MIT Press, 2016.',
      'M. Nielsen, Neural Networks and Deep Learning: A Textbook. San Francisco, CA: Determination Press, 2015.',
      'C. M. Bishop, Pattern Recognition and Machine Learning. New York: Springer, 2006.',
      'F. Chollet, Deep Learning with Python. Shelter Island, NY: Manning Publications, 2017.',
      'A. Géron, Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow, 2nd ed. Sebastopol, CA: O\'Reilly Media, 2019.',
      'M. Lapan, Deep Reinforcement Learning Hands-On, 2nd ed. Birmingham, UK: Packt Publishing, 2020.'
    ],
  },
}