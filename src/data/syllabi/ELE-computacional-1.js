// Física Computacional — Temario / Microcurrículo.
export default {
  hoursPerWeek: 4, // Estimado, ajusta según el plan de estudios
  lastEdit: '2024-01-01', // Ajusta con la fecha real
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Teórico-Práctica',
    area: 'Física Computacional',
    description: [
      'El curso de Física Computacional introduce a los estudiantes en el uso de herramientas numéricas y de programación para resolver problemas físicos que no tienen solución analítica sencilla. Se abordan desde los conceptos básicos de representación de información y programación en Julia, hasta técnicas avanzadas como la solución numérica de ecuaciones diferenciales, métodos de diferencias finitas y simulación Monte Carlo.',
      'A través de este curso, el estudiante desarrollará habilidades para modelar y simular sistemas físicos, analizar la complejidad computacional de los algoritmos y aplicar métodos numéricos a problemas de mecánica clásica, termodinámica y electromagnetismo.'
    ],
    objectives: [
      'Comprender los fundamentos de la programación científica y la representación de la información.',
      'Aplicar métodos numéricos para la solución de ecuaciones algebraicas, trascendentales y sistemas lineales.',
      'Implementar técnicas de derivación, integración e interpolación numérica.',
      'Resolver numéricamente ecuaciones diferenciales ordinarias y parciales aplicadas a problemas físicos.',
      'Desarrollar simulaciones computacionales de sistemas físicos clásicos y conservativos.',
      'Introducir los métodos de Monte Carlo para la resolución de problemas en física.'
    ],
    specificObjectives: [
      'Programar algoritmos básicos en el lenguaje Julia.',
      'Analizar la complejidad computacional de los algoritmos utilizados.',
      'Calcular derivadas numéricas y resolver ecuaciones trascendentales.',
      'Aplicar la eliminación gaussiana y métodos de valores/vectores propios.',
      'Resolver la ecuación de calor y la ecuación de Poisson mediante diferencias finitas.',
      'Simular problemas de mecánica clásica y sistemas conservativos.'
    ],
    units: [
      {
        title: 'Contenido del Curso',
        topics: [
          '1. Representación de la información',
          '2. Programación básica en JULIA',
          '3. Complejidad computacional y cómputo científico',
          '4. Derivada numérica',
          '5. Sucesiones Recursivas',
          '6. Ecuaciones trascendentales',
          '7. Interpolación',
          '8. Integración',
          '9. Eliminación Gaussiana',
          '10. Valores y vectores propios',
          '11. Solución numérica de Ecuaciones diferenciales',
          '12. Simulación en mecánica clásica',
          '13. Sistemas conservativos',
          '14. Problemas de valores de frontera',
          '15. Diferencias finitas',
          '16. Ecuación de calor en 1 y 2 dimensiones',
          '17. Ecuación de Poisson',
          '18. Introducción a Monte Carlo para resolución de problemas en física'
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará mediante clases teóricas y sesiones prácticas de programación.',
      'Se fomentará el aprendizaje basado en proyectos y la resolución de problemas computacionales.',
      'Los estudiantes implementarán algoritmos numéricos en el lenguaje Julia para simular fenómenos físicos.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, prácticas de programación y un proyecto final.',
    bibliography: [
      // Bibliografía sugerida (el documento original no la incluye)
      'Kiusalaas, J. Numerical Methods in Engineering with Python. Cambridge University Press.',
      'Press, W. H., Teukolsky, S. A., Vetterling, W. T., & Flannery, B. P. Numerical Recipes: The Art of Scientific Computing. Cambridge University Press.',
      'Documentación oficial de Julia: https://docs.julialang.org/'
    ],
  },
}