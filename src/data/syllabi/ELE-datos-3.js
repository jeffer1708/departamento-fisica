// Diseño de Agentes Inteligentes (Reinforcement Learning) — Microcurrículo, Universidad del Cauca. Fecha: 20/01/2026.
export default {
  hoursPerWeek: 4,
  lastEdit: '2026-01-20',
  hours: { directTeaching: 26, lab: 32, workshops: 0, consultation: 8, independent: 72, defense: 6 }, // Total: 144 horas
  es: {
    modality: 'Teórico-Práctica',
    area: 'Inteligencia Artificial / Formación Profesional',
    description: [
      'El Aprendizaje por Refuerzo (RL) constituye uno de los pilares más dinámicos y prometedores de la Inteligencia Artificial moderna. A diferencia del aprendizaje supervisado, donde un agente aprende de un "maestro" que proporciona respuestas correctas, el RL se inspira en el proceso de aprendizaje a través de la interacción: un agente toma decisiones en un entorno para maximizar una señal de recompensa a largo plazo. Este paradigma es el responsable de desarrollos tecnológicos que van desde agentes capaces de superar a campeones mundiales en juegos de estrategia, hasta el control de sistemas robóticos complejos y la creación de grandes modelos de lenguaje (LLMs).',
      'Esta asignatura ofrece un recorrido desde los fundamentos de los Procesos de Decisión de Markov hasta las fronteras del Deep Reinforcement Learning. El curso está estructurado en tres grandes bloques: (1) fundamentos y Métodos Tabulares, donde se sientan las bases teóricas mediante la programación dinámica y métodos basados en muestras (Monte Carlo y Diferencia Temporal), utilizando entornos estandarizados como Gymnasium para la experimentación práctica. Se introduce la arquitectura Dyna para entender cómo los agentes pueden planificar utilizando modelos del mundo; (2) Generalización y Escalamiento, donde se aborda el desafío de los espacios de estados masivos o continuos mediante la Aproximación de Funciones. Los estudiantes aprenderán a construir características mediante métodos lineales y redes neuronales, culminando en algoritmos potentes como DQN y métodos de Gradiente de Política; (3) Fronteras y Comportamiento Humano, donde se explora el Aprendizaje por Refuerzo Inverso (IRL), donde el desafío es inferir la función de recompensa a partir de la observación de expertos.',
      'Al finalizar el curso, el estudiante no solo dominará los algoritmos clásicos y modernos, sino que desarrollará la capacidad crítica para identificar problemas del mundo real que pueden ser modelados como tareas de refuerzo, implementando soluciones eficientes que equilibren la explotación del conocimiento actual con la exploración de nuevas estrategias.'
    ],
    objectives: [
      'Capacitar al estudiante en la comprensión, diseño e implementación de agentes inteligentes capaces de aprender de forma autónoma a través de la interacción con entornos complejos, integrando fundamentos matemáticos de optimización y modelos de decisión con técnicas avanzadas de aproximación de funciones y aprendizaje profundo para resolver problemas de toma de decisiones secuenciales.'
    ],
    specificObjectives: [
      'Modelar problemas de toma de decisiones bajo incertidumbre utilizando el formalismo de los Procesos de Decisión de Markov (MDP), identificando correctamente los componentes de estado, acción, transición y recompensa en entornos estandarizados como Gymnasium.',
      'Implementar y comparar algoritmos de aprendizaje basados en muestras, tales como Monte Carlo, SARSA y Q-Learning, evaluando el compromiso entre exploración y explotación, así como la eficiencia de la planificación mediante arquitecturas de aprendizaje híbrido como Dyna-Q.',
      'Desarrollar soluciones escalables mediante la aproximación de funciones, aplicando métodos lineales y redes neuronales artificiales para superar las limitaciones de los métodos tabulares en espacios de estados de alta dimensionalidad.',
      'Analizar y aplicar arquitecturas de Deep Reinforcement Learning e Inverse RL, comprendiendo los mecanismos de estabilidad en algoritmos como DQN y valorando la importancia de la retroalimentación humana (RLHF) para la alineación ética y técnica de los sistemas de inteligencia artificial.'
    ],
    units: [
      {
        title: 'Capítulo 1: Fundamentos del Aprendizaje por Refuerzo',
        topics: [
          'Introducción al aprendizaje por refuerzo y comparación con otros paradigmas.',
          'Multi-armed bandits: exploración vs explotación, ε-greedy, UCB.',
          'Procesos de decisión de Markov (MDP): estados, acciones, transiciones, recompensas.',
          'Entornos Gymnasium.',
          'Funciones de valor y ecuaciones de Bellman.',
          'Programación dinámica: predicción y control.'
        ]
      },
      {
        title: 'Capítulo 2: Métodos de Aprendizaje Basados en Muestras',
        topics: [
          'Método de Monte Carlo para predicción y control.',
          'Métodos de aprendizaje por Diferencia Temporal: SARSA, E-SARSA, Q-Learning.',
          'Aprendizaje basado en modelos: Q-Planning, Dyna-Q, Dyna-Q+.'
        ]
      },
      {
        title: 'Capítulo 3: Predicción y Control con Aproximación de Funciones',
        topics: [
          'Predicción On-Policy con aproximación.',
          'Construcción de características para predicción: métodos lineales y redes neuronales.',
          'Control con aproximación.',
          'Gradiente de política.'
        ]
      },
      {
        title: 'Capítulo 4: Deep Reinforcement Learning',
        topics: [
          'Algoritmos basados en valores (DQN).',
          'Algoritmos de gradiente de política (REINFORCE).'
        ]
      },
      {
        title: 'Capítulo 7: Introducción al Aprendizaje por Refuerzo Inverso (IRL)',
        topics: [
          'Fundamentos del IRL.',
          'Algoritmos clásicos de IRL: Apprenticeship Learning, Maximum Entropy IRL.',
          'RL con Retroalimentación Humana (RLHF).'
        ]
      }
    ],
    methodology: [
      'El curso se realizará en la modalidad presencial donde se dictarán clases magistrales.',
      'Acompañadas por sesiones de talleres junto con la orientación del profesor.',
      'Se brindarán asesorías extras personalizadas, si el caso lo requiere.'
    ],
    evaluation: 'La asignatura se evaluará mediante la entrega de 3 pequeños proyectos que corresponderán al 50% de la nota, y la presentación y sustentación de un proyecto final para el 50% restante.',
    bibliography: [
      'Sutton, R. S., & Barto, A. G. (2018). Reinforcement Learning: An Introduction (2nd ed.). MIT Press. (Texto clásico y fundamental, cubre desde fundamentos teóricos hasta aproximación de funciones y policy gradients).',
      'Lapan, M. (2020). Deep Reinforcement Learning Hands-On (2nd ed.). Packt Publishing. (Enfoque práctico con Python, PyTorch y Stable Baselines, desde DQN hasta PPO/SAC).'
    ],
  },
}