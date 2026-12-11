// Modelos Fisicomatemáticos para la Ingeniería Física — Microcurrículo, Universidad del Cauca. Fecha: 15/03/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-03-15',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Física Aplicada / Matemáticas',
    description: [
      'El curso de Modelos Fisicomatemáticos para la Ingeniería Física proporciona a los estudiantes herramientas matemáticas que les permitan abordar la solución de problemas a partir de su modelamiento.',
      'Se toman en cuenta, además de las leyes dinámicas que rigen los fenómenos, ciertas cantidades que normalmente no son consideradas en primera aproximación (como masa de cuerdas, de poleas, fricciones e inercia), e implementando para su solución recursos computacionales (lenguajes de programación como C++, Fortran, Delphi, Matlab, Mathematica, Mathcad, etc.) y métodos de análisis numérico.'
    ],
    objectives: [
      'Proporcionar a los estudiantes de ingeniería (Física) herramientas matemáticas que les permitan abordar la solución de problemas a partir de su modelamiento.',
      'Implementar recursos computacionales y métodos de análisis numérico para la solución de problemas físicos.'
    ],
    specificObjectives: [
      'Reforzar el manejo de las técnicas operativas para la solución de ecuaciones diferenciales ordinarias (primero y segundo orden).',
      'Resolver problemas específicos a través de un método sistémico, partiendo de primeros principios para construir el modelo matemático.',
      'Implementar el uso de métodos de análisis numérico en la solución de problemas (Newton-Raphson, Runge-Kutta, diferencias finitas, etc.).',
      'Encontrar resultados a través del manejo de paquetes computacionales como Matlab, Mathematica y otros.'
    ],
    units: [
      {
        title: '1. Ecuaciones Diferenciales',
        topics: [
          '1.1. Objetivos específicos:',
          '1.1.1. Reforzar el manejo de las técnicas operativas para la solución de ecuaciones diferenciales ordinarias (primero y segundo orden).',
          '1.1.2. Resolver problemas específicos a través de un método sistémico, partiendo de primeros principios para construir el modelo matemático.',
          '1.1.3. Implementar el uso de métodos de análisis numérico en la solución de problemas (Newton-Raphson, Runge-Kutta, diferencias finitas, etc.).',
          '1.1.4. Encontrar resultados a través del manejo de paquetes computacionales como Matlab, Mathematica y otros.',
          '1.2. Problemas:',
          '1.2.1. Ley de Newton del movimiento.',
          '1.2.2. Ley de la gravitación universal en el dominio clásico.',
          '1.2.3. Vibraciones libres de sistemas mecánicos.',
          '1.2.4. Movimiento de objetos en presencia de fuerzas disipativas (fricción, viscosidad).',
          '1.2.5. Sistema de masa-resorte en presencia de fuerzas proporcionales a la velocidad y fuerzas de excitación.',
          '1.2.6. Circuitos eléctricos.',
          '1.2.7. Ley de enfriamiento de Newton.',
          '1.2.8. Ritmo de fusión.',
          '1.2.9. Sistemas resonantes: mecánicos, eléctricos, hidráulicos y neumáticos.'
        ]
      },
      {
        title: '2. Ecuaciones Diferenciales Parciales',
        topics: [
          '2.1. Objetivos específicos (Ídem 1.1):',
          '2.1.1. La ecuación de Laplace y el potencial eléctrico en coordenadas rectangulares, cilíndricas y esféricas, condiciones iniciales y de frontera.',
          '2.1.2. La ecuación de conducción de calor (Ídem 2.1).',
          '2.1.3. La ecuación de la cuerda vibrante.',
          'NOTA: Las funciones denominadas especiales tales como: Legendre, Bessel, Fourier y Green se desarrollan como métodos para obtener resultados concretos en los problemas cuyo planteamiento conduce a las ecuaciones básicas mencionadas antes.'
        ]
      },
      {
        title: '3. Cálculo de Variable Compleja',
        topics: [
          '4.1.1. Potencial eléctrico.',
          '4.1.2. Dispersión.',
          '4.2. Temática:',
          '4.2.1. Álgebra básica de complejos.',
          '4.2.2. Funciones de variable compleja.',
          '4.2.3. Diferenciación e integración de complejos (método del residuo).',
          '4.2.4. El mapeo conforme; rotaciones y traslaciones.',
          '4.2.5. Funciones Beta y Gamma de Fourier.',
          '4.2.6. Aplicaciones.'
        ]
      }
    ],
    methodology: [
      'Clases teóricas para la exposición de los conceptos y métodos matemáticos.',
      'Resolución de problemas físicos mediante modelamiento matemático.',
      'Uso de recursos computacionales y métodos de análisis numérico para la solución de problemas.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, problemas de modelamiento y proyectos computacionales.',
    bibliography: [
      'Morse-Feshbach. Methods of Theoretical Physics. McGraw-Hill, 1953, tomos I y II.',
      'Irvin J., Mullineux. Mathematics in Physics and Engineering. Academic Press, 1959.',
      'Arfken, George. Métodos Matemáticos para Físicos. Diana, 1981, 1ª edición en español.',
      'Mathews, Walker. Matemáticas para Físicos. Reverté, 1976.',
      'Kreyszig. Advanced Engineering Mathematics. John Wiley and Sons, third edition, 1972.',
      'Wallace, Philip R. Mathematical Analysis of Physical Problems. Dover Publications.',
      'Sokolnikoff. Mathematics of Physics and Engineering. McGraw-Hill, 1958.',
      'Tijonov, Samarsky. Ecuaciones de la Física Matemática. Mir, 3ª edición, 1983.',
      "O'Neil, V. Matemáticas Avanzadas para Ingenieros. CECSA, 3ª edición, 1994, tomos I y II.",
      'Nakamura, Shoichiro. Análisis Numérico y Visualización Gráfica con Matlab. McGraw-Hill, 1997.',
      'Pérez, César. Matlab y sus Aplicaciones en las Ciencias y en la Ingeniería. PHH, 2002.',
      'Rodríguez Gómez, Fco. Javier. Fundamentos y Aplicaciones de Matemática. Paraninfo, 1998.',
      'Burden, Richard L. Análisis Numérico. 7ª edición, Thomson Learning, 2002.'
    ],
  },
}