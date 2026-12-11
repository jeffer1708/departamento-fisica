// Ecuaciones Diferenciales (MAT-242) — Microcurrículo, Universidad del Cauca. Última edición: 09/12/2015.
export default {
  hoursPerWeek: 4,
  lastEdit: '2015-12-09',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 }, // Total: 192 horas
  es: {
    modality: 'Teórica',
    area: 'Matemáticas',
    description: [
      'Este es un curso elemental de Ecuaciones Diferenciales Ordinarias, fundamental en los programas de estudio en el nivel de Licenciatura en Ciencias o de Ciencias y en los programas de Ingeniería y Economía. El desarrollo de los temas le permite al estudiante comprender la relación que hay entre las matemáticas y las ciencias físicas o la ingeniería, abordar problemas dinámicos lineales, formular el problema y analizarlo desde el punto de vista de las matemáticas y, con un poco de lectura, abordar el estudio de algunos problemas elementales no lineales.',
      'El programa se desarrolla en 60 horas presenciales y comprende una amplia variedad de temas de la teoría elemental de las Ecuaciones Diferenciales: orígenes (muchos problemas de la vida real en los distintos campos de la física, la química, biología, la economía, etc. dan origen a las ecuaciones diferenciales), generalidades (relaciona los conceptos básicos que definen las ecuaciones, destacando el teorema de existencia y unicidad para problemas de ecuaciones de primer orden), métodos de solución y análisis de ecuaciones diferenciales de primer orden, teoría de las ecuaciones diferenciales lineales, Transformada de Laplace, soluciones aproximadas por series, métodos numéricos y métodos cualitativos geométricos y sus aplicaciones en problemas físicos, químicos y biológicos.'
    ],
    objectives: [
      'Interpretar situaciones de fenómenos en términos de modelos matemáticos que introducen ecuaciones diferenciales y analizar las ecuaciones que se involucran.',
      'Aplicar el estudio de las ecuaciones diferenciales a la geometría, la Ingeniería, las ciencias tales como física, biología, economía, etc.'
    ],
    specificObjectives: [
      'Resolver problemas que involucren ecuaciones diferenciales de primer orden que tienen un modelo de solución conocido.',
      'Identificar y resolver problemas que están relacionados con ecuaciones diferenciales lineales.',
      'Aplicar la transformada de Laplace para resolver Ecuaciones diferenciales.',
      'Aplicar las series de potencias en la solución de ecuaciones diferenciales ligadas a problemas de la física, resaltando fundamentalmente la Ecuación de Bessel y Legendre.'
    ],
    units: [
      {
        title: 'Capítulo I: Generalidades',
        topics: [
          'Definición y orígenes de las ecuaciones diferenciales.',
          'Clasificación de las Ecuaciones Diferenciales.',
          'Naturaleza de las soluciones de las ecuaciones diferenciales.',
          'Problemas de valor inicial, de contorno y existencia de soluciones.',
          'Campos de dirección y el método de aproximación de Euler y Euler mejorado.'
        ]
      },
      {
        title: 'Capítulo II: Ecuaciones Diferenciales para las que se puede obtener soluciones exactas',
        topics: [
          'Ecuaciones Exactas y factor integrante.',
          'Ecuaciones separables y cambios de variables.',
          'Ecuaciones Lineales, de Bernoulli y de Riccati.',
          'Factor integrante y transformaciones lineales.',
          'Ecuación de Clairaut.'
        ]
      },
      {
        title: 'Capítulo III: Aplicaciones de las Ecuaciones de Primer Orden',
        topics: [
          'Trayectorias Ortogonales y Oblicuas.',
          'Algunos problemas físicos (Mecánica, Circuitos).',
          'Problemas relacionados con coeficientes de variación instantánea (Problemas de población, Mezclas, etc.).'
        ]
      },
      {
        title: 'Capítulo IV: Ecuaciones Lineales de Orden Superior',
        topics: [
          'Teoría General de las Ecuaciones lineales de n-ésimo orden.',
          'Ecuaciones Homogéneas con coeficientes constantes.',
          'Método de los coeficientes indeterminados.',
          'Método de Variación de Parámetros.',
          'Ecuación de Cauchy-Euler.'
        ]
      },
      {
        title: 'Capítulo V: Aplicaciones de las Ecuaciones Diferenciales de Segundo Orden',
        topics: [
          'Vibraciones mecánicas (amortiguada, No amortiguada, forzada y no forzada).',
          'Circuitos eléctricos.'
        ]
      },
      {
        title: 'Capítulo VI: La Transformada de Laplace',
        topics: [
          'Definición de transformada de Laplace.',
          'Transformada inversa.',
          'Linealidad.',
          'Transformada de Laplace de derivadas e integrales.',
          'Fracciones Parciales.',
          'Solución de problemas con valor inicial aplicando transformada de Laplace.',
          'Derivación e integración de las transformadas.',
          'Función escalón y función impulso.',
          'Ecuaciones diferenciales con funciones de fuerza discontinua.',
          'Traslación sobre el eje t.',
          'Funciones periódicas.',
          'Integral de convolución.',
          'Ejercicios de aplicación.'
        ]
      },
      {
        title: 'Capítulo VII: Sistemas de Ecuaciones Diferenciales Lineales de Primer Orden',
        topics: [
          'Breve repaso de álgebra lineal si es necesario.',
          'Definición de un sistema lineal de primer orden.',
          'Teoría básica de los sistemas lineales de primer orden, Sistemas lineales homogéneos con coeficientes constantes.',
          'Matriz de soluciones fundamentales. Sistemas no homogéneos.'
        ]
      },
      {
        title: 'Capítulo VIII: Solución de Ecuaciones Diferenciales Lineales mediante Series',
        topics: [
          'Solución mediante series de potencia en un punto ordinario.',
          'Solución en el entorno de un punto singular regular (método de Frobenius).',
          'Ecuación de Bessel.'
        ]
      },
      {
        title: 'Capítulo IX: Métodos Numéricos a la Solución de Ecuaciones de Primer Orden (Opcional)',
        topics: [
          'Método de Euler o de la recta tangente.',
          'Errores en los procedimientos numéricos.',
          'Método de Euler mejorado.',
          'Método de Runge-Kutta.'
        ]
      }
    ],
    methodology: [
      'El desarrollo de esta materia se llevará a cabo a través de actividades de docencia directa y talleres dirigidos que serán realizados dentro de las horas de clase.',
      'Adicionalmente, los estudiantes contarán con horas de consulta al profesor y realizarán un trabajo independiente orientado por su docente.',
      'Se entregará periódicamente preguntas y problemas de cada unidad para ser resueltos por los estudiantes.',
      'Se orientará sobre las dificultades presentadas en el desarrollo de los temas, una vez los estudiantes hayan demostrado un estudio previo de estos tópicos y se estimulará la consulta estudiantil para asesorar sobre las dudas, intereses o dificultades acerca de los tópicos del curso.'
    ],
    evaluation: 'El tipo de evaluación y la respectiva ponderación deben ser concertadas, el primer día de clase, con los estudiantes y teniendo en cuenta el reglamento estudiantil de la Universidad del Cauca.',
    bibliography: [
      'AYRES, Frank. Teoría y problemas de ecuaciones diferenciales. McGraw-Hill. Madrid. (Biblioteca central: 515.35076 A985T).',
      'BOYCE, William E. Ecuaciones diferenciales y problemas con valores en la frontera. 4 Ed. Limusa Wiley. México. 1972. (Biblioteca central: 515.35 B789).',
      'KREYSZIG, Erwin. Matemáticas Avanzadas para Ingeniería. Cuarta Edición. Editorial Limusa Wiley. (Biblioteca central: 510 K92M).',
      'MORRIS, Max y Orley E. Brown. Ecuaciones Diferenciales. 3 Ed. Aguilar. Madrid. 1967. (Biblioteca central: 515.35 M877).',
      'ROSS, Shepley L. Differential equations. Tercera Edición. Interamericana S.A. 1982. (Biblioteca central: 515.35 R826).',
      'ZILL, Dennis. Ecuaciones Diferenciales con aplicaciones. Grupo editorial Iberoamericana. 1998. (Biblioteca central: 515.35 Z69).'
    ],
  },
}