// Programación Orientada a Objetos — Microcurrículo, Universidad del Cauca. Fecha: 25/05/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-05-25',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Programación / Ingeniería de Software',
    description: [
      'En este curso se pretende desarrollar los conceptos relacionados al paradigma de la programación orientada a objetos, desarrollando modelos algorítmicos a partir de abstracciones de los elementos del problema y utilizando técnicas como encapsulamiento, modularidad, polimorfismo y herencia.',
      'El dominio de estos temas permitiría que los estudiantes del curso puedan dar soluciones computacionales a problemas de diseño sencillos del mundo real.'
    ],
    objectives: [
      'Desarrollar los conceptos relacionados al paradigma de la programación orientada a objetos.',
      'Desarrollar modelos algorítmicos a partir de abstracciones de los elementos del problema utilizando técnicas como encapsulamiento, modularidad, polimorfismo y herencia.',
      'Capacitar al estudiante para dar soluciones computacionales a problemas de diseño sencillos del mundo real.'
    ],
    specificObjectives: [
      'Repasar los conceptos de C/C++ en el modelo estructurado de programación.',
      'Comprender los conceptos fundamentales de la POO y su relación con la librería estándar C++.',
      'Clasificar algoritmos y estrategias de solución, explicando los patrones y su relación.',
      'Comprender las fases de desarrollo de software y su relación con la ingeniería de requerimientos.',
      'Aplicar los conceptos de clases, objetos, abstracción, encapsulado, herencia y polimorfismo.',
      'Aplicar la POO en sistemas embebidos, específicamente en el procesador digital de señal DSP TMS320F28379D.',
      'Introducir la herramienta Matlab Embedded Coder for C/C++.',
      'Desarrollar un proyecto final en un sistema embebido con POO.'
    ],
    units: [
      {
        title: 'Contenido del Curso',
        topics: [
          '1. Repaso sobre C/C++ en el modelo estructurado de programación',
          '2. Introducción a la Programación Orientada a Objetos (POO)',
          '3. Definición de conceptos fundamentales y su relación con la POO y la librería estándar C++',
          '4. Clasificación de los algoritmos y estrategias de solución de algoritmos, explicación de los patrones y la relación y diferencia entre ambos',
          '5. Fases de desarrollo de software y su relación con la ingeniería de requerimientos',
          '6. Definición de Clases y objetos',
          '7. Abstracción',
          '8. Encapsulado',
          '9. Herencia',
          '10. Polimorfismo',
          '11. Aplicaciones de POO en sistemas embebidos',
          '12. El procesador digital de señal DSP: TMS320F28379D de Texas Instruments',
          '13. Introducción a la herramienta Matlab Embedded Coder for C/C++',
          '14. Desarrollo de un proyecto final en un sistema embebido con POO'
        ]
      }
    ],
    methodology: [
      'Clases teóricas y prácticas para la exposición de los conceptos y la resolución de problemas.',
      'Desarrollo de modelos algorítmicos y proyectos aplicados.',
      'Uso de recursos computacionales como DevC++, Matlab/Simulink, CCS Code Composer Studio y C2000Ware.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, proyectos y el proyecto final en un sistema embebido.',
    bibliography: [
      // El PDF no incluye bibliografía, pero se pueden sugerir textos clásicos de POO:
      'Deitel, P. J., & Deitel, H. M. C++ How to Program. Pearson.',
      'Stroustrup, B. The C++ Programming Language. Addison-Wesley.',
      'Gamma, E., Helm, R., Johnson, R., & Vlissides, J. Design Patterns: Elements of Reusable Object-Oriented Software. Addison-Wesley.'
    ],
  },
}