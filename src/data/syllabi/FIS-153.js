// Programación Estructurada — Microcurrículo, Universidad del Cauca. Fecha: 25/05/2023.
export default {
  hoursPerWeek: 6,
  lastEdit: '2023-05-25',
  hours: { directTeaching: 96, lab: 0, workshops: 0, consultation: 32, independent: 64, defense: 0 }, // Estimado para 4 créditos (192 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Programación / Ingeniería de Software',
    description: [
      'El curso de programación estructurada tiene por objeto brindar a los estudiantes del programa de ingeniería física los conceptos básicos relacionados al diseño, desarrollo e implementación de software utilizando los lenguajes de programación C/C++, y también herramientas computacionales como Matlab y Simulink con aplicaciones en sistemas embebidos.'
    ],
    objectives: [
      'Brindar a los estudiantes los conceptos básicos relacionados al diseño, desarrollo e implementación de software utilizando los lenguajes de programación C/C++.',
      'Introducir el uso de herramientas computacionales como Matlab y Simulink con aplicaciones en sistemas embebidos.'
    ],
    specificObjectives: [
      'Comprender la introducción a los sistemas computacionales y los lenguajes de programación.',
      'Aprender el lenguaje C/C++ en programación: algoritmos, entornos, variables, librerías, funciones, estructuras de control, arrays, punteros, cadenas, listas, pilas y colas.',
      'Introducir a Matlab y Simulink.',
      'Desarrollar aplicaciones con sistemas embebidos, específicamente con el microcontrolador Texas Instruments TMS570LC4357.',
      'Utilizar herramientas como CCS Code Composer Studio y HALCogen.'
    ],
    units: [
      {
        title: 'Contenido Académico',
        topics: [
          '1. Introducción a los sistemas computacionales',
          '2. Los Lenguajes de programación',
          '3. El Lenguaje C/C++ en programación',
          '4. ¿Qué son los algoritmos?',
          '5. Introducción a los sistemas embebidos y la programación en C/C++',
          '6. Entornos de programación en C/C++',
          '7. Partes de un algoritmo en C/C++',
          '8. Variables, Constantes',
          '9. Definición de Librerías',
          '10. Variables Globales, Variables Locales',
          '11. Análisis para el desarrollo de un algoritmo',
          '12. Diseño del algoritmo',
          '13. Diagramas de flujo',
          '14. Compilación y ejecución',
          '15. Verificación y depuración',
          '16. Documentación',
          '17. Recursos abstractos',
          '18. Diseño descendente',
          '19. Estructuras de control',
          '20. Función Main()',
          '21. Funciones definidas por el usuario',
          '22. Tipos de datos (enteros, flotantes, carácter, lógico, etc.)',
          '23. Operadores y expresiones',
          '24. El operador de asignación',
          '25. Estructuras de control (If-Then, Switch-Case)',
          '26. El operador (?)',
          '27. Estructuras de control tipo Bucle (For, While, Do-While)',
          '28. Funciones: prototipos, parámetros',
          '29. Arrays',
          '30. Estructuras y Uniones',
          '31. Punteros',
          '32. Cadenas',
          '33. Listas, Pilas y Colas',
          '34. Introducción a Matlab y Simulink',
          '35. Desarrollo de aplicaciones con sistemas embebidos'
        ]
      },
      {
        title: 'Sistemas Embebidos',
        topics: [
          'Introducción a los Sistemas Embebidos',
          'Aplicaciones con el Microcontrolador Texas Instruments TMS570LC4357',
          'Introducción al CCS Code Composer Studio',
          'Introducción a la Herramienta de programación HALCogen',
          'Desarrollo de prácticas'
        ]
      }
    ],
    methodology: [
      'Clases teóricas y prácticas para la exposición de los conceptos y la resolución de problemas.',
      'Desarrollo de algoritmos y programas en C/C++.',
      'Uso de recursos computacionales como DevC++, Matlab/Simulink, CCS Code Composer Studio y HALCogen.',
      'Desarrollo de prácticas con el microcontrolador Texas Instruments TMS570LC4357.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, prácticas de programación y el desarrollo de aplicaciones en sistemas embebidos.',
    bibliography: [
      // El PDF no incluye bibliografía, pero se pueden sugerir textos clásicos:
      'Kernighan, B. W., & Ritchie, D. M. The C Programming Language. Prentice Hall.',
      'Deitel, P. J., & Deitel, H. M. C++ How to Program. Pearson.',
      'Stroustrup, B. The C++ Programming Language. Addison-Wesley.'
    ],
  },
}