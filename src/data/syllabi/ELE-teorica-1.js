// Mecánica Clásica — Microcurrículo SIMCA, Universidad del Cauca. Propuesta 2019.
export default {
  hoursPerWeek: 4,
  lastEdit: '2019-01-01', // Ajusta si tienes la fecha exacta
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Teoría',
    area: 'Física',
    description: [
      'La mecánica analítica es una formulación abstracta y general de la mecánica, que permite el uso en igualdad de condiciones de sistemas inerciales o no inerciales sin que, a diferencia de las leyes de Newton, la forma básica de las ecuaciones de movimiento cambie. Algunos autores identifican la mecánica analítica con la teórica. Otros consideran que el rasgo determinante es considerar la exposición y planteamiento de la misma en términos de coordenadas generalizadas.',
      'Lo característico de la formulación de la mecánica analítica es que, a diferencia de la mecánica newtoniana, se toman como fundamento primeros principios generales diferenciales e integrales, y que a partir de estos principios se obtengan analíticamente las ecuaciones de movimiento. La exposición de los principios generales, la deducción a partir de ellos de las ecuaciones diferenciales de movimiento y los métodos de integración de éstas, constituye el contenido principal de la mecánica analítica.',
      'La mecánica analítica tiene, básicamente dos formulaciones: la formulación Lagrangiana y la formulación Hamiltoniana. Las dos describen el mismo fenómeno natural, independientemente de aspectos formales y metodológicos, y llegan a las mismas conclusiones. La formulación Lagrangiana está más orientada a una utilidad práctica y la Hamiltoniana es idónea para una formulación teórica.'
    ],
    objectives: [
      'Suministrar a los estudiantes los conocimientos básicos para cursar programas posteriores.',
      'Capacitar al estudiante para analizar y razonar parte de los diversos fenómenos que se presentan en la naturaleza.',
      'Resaltar el hecho de que las leyes físicas no son verdades absolutas sino que son susceptibles de modificaciones siempre y cuando dichas variaciones permitan una mejor aproximación al fenómeno real.',
      'Dotar al estudiante de elementos adecuados que le permitan el estudio y solución de problemas científicos y técnicos.',
      'Fomentar en los estudiantes el interés por la lectura y consulta de temas de física relacionados con los temas tratados en los cursos y no necesariamente planteados en los programas.',
      'Fomentar entre los estudiantes el espíritu de investigación.',
      'Valorar la importancia de la física en el desarrollo de las otras ciencias y tecnologías.',
      'Observar que el manejo adecuado de las diferentes teorías físicas en una forma lógica, ha permitido el desarrollo metódico de las ciencias.'
    ],
    specificObjectives: [
      'Presentar al estudiante las hipótesis, métodos y resultados que conforman el mundo físico que surgió a comienzos del siglo XX, especialmente la teoría de la relatividad y la física cuántica.',
      'Analizar las implicaciones de la mecánica cuántica en la elaboración de nuevas teorías y marcos conceptuales para el estudio de las ciencias naturales.',
      'Analizar la ampliación de las fronteras de la física al pasar de la interpretación clásica a la cuántica.',
      'Presentar la metodología de la física cuántica enfatizando la interacción naturaleza-experimentador.',
      'Mostrar que los resultados cuánticos-matemáticos, validos a nivel microscópico, pueden generalizarse por métodos estadísticos para predecir el comportamiento de los sistemas macroscópicos ordinarios.',
      'Aplicar la teoría cuántica y estadística para predecir la estructura del átomo y de los sólidos cristalinos.'
    ],
    units: [
      {
        title: 'Capítulo 1: Principios elementales en mecánica newtoniana',
        topics: [
          '1.1 Mecánica de una partícula',
          '1.2 Mecánica de un sistema de partículas',
          '1.3 Ligaduras o restricciones',
          '1.3.1 Coordenadas generalizadas',
          '1.3.2 Ligaduras',
          '1.3.3 Ligaduras holonómicas',
          '1.3.4 Ligaduras no holonómicas',
          '1.3.5 Ligaduras reonómicas',
          '1.3.6 Ligaduras escleronómicas',
          '1.3.7 Ligaduras como fuerzas',
          '1.4 Principio de D’alambert y ecuaciones de Lagrange',
          '1.5 Aplicaciones sencillas de la formulación Lagrangiana'
        ]
      },
      {
        title: 'Capítulo 2: Principios variacionales y ecuaciones de Lagrange',
        topics: [
          '2.1 Principio de Hamilton',
          '2.2 Algunas técnicas del cálculo de variaciones',
          '2.3 Deducción de las ecuaciones de Lagrange y el principio de Hamilton',
          '2.4 Principio de Hamilton y sistemas no holónomos',
          '2.5 Ventajas de la formulación variacional',
          '2.6 Teoremas de conservación',
          '2.7 Simetría'
        ]
      },
      {
        title: 'Capítulo 3: Fuerzas centrales',
        topics: [
          '3.1 Masa reducida y ecuaciones de Lagrange',
          '3.2 Ecuación de las orbitas y leyes de Kepler',
          '3.2.1 Ejemplo 1: la tercera ley de Kepler',
          '3.2.2 Ejemplo 2: fuerza proporcional a r5',
          '3.2.3 Ejemplo 3: soluciones analíticas para fuerzas centrales',
          '3.2.4 Otros ejemplos',
          '3.3 Dispersión de Rutherford y sección eficaz de scattering',
          '3.3.1 Ejemplo 5: ángulo de scattering en fuerzas repulsivas',
          '3.3.2 Ejemplo 6: sección eficaz en fuerzas repulsivas',
          '3.3.3 Otros ejemplos',
          '3.4 Teorema del virial',
          '3.4.1 Ejemplo 1: fuerzas disipativas',
          '3.4.2 Otros ejemplos'
        ]
      },
      {
        title: 'Capítulo 4: Mecánica del cuerpo rígido',
        topics: [
          '4.1 Generalidades',
          '4.2 Ángulos de Euler',
          '4.3 Velocidad angular y ángulos de Euler',
          '4.4 Velocidad y aceleración en un sistema de rotación',
          '4.5 Ecuaciones de Euler',
          '4.6 Giroscopios, trompos y peonzas'
        ]
      },
      {
        title: 'Capítulo 5: Relatividad especial',
        topics: [
          '5.1 Introducción',
          '5.3 Transformaciones de Lorentz',
          '5.4 Formulaciones covariantes',
          '5.5 Formulación lagrangiana de la mecánica relativista',
          '5.6 Ejemplos'
        ]
      },
      {
        title: 'Capítulo 6: Oscilaciones (o pequeñas oscilaciones)',
        topics: [
          '6.1 Oscilador Lineal y Diagrama fásico en una y dos dimensiones: Membranas vibrantes, Membrana circular',
          '6.2 Oscilaciones Amortiguadas y Forzadas: oscilaciones eléctricas: Circuito RLC',
          '6.3 Principio de superposición. Series de Fourier.',
          '6.4 Método de Green y transformada de Laplace.',
          '6.5 Oscilaciones no lineales',
          '6.6 Diagramas fásicos de sistemas no lineales',
          '6.7 Péndulo plano',
          '6.8 Oscilaciones no lineales en un potencial asimétrico: Método de las perturbaciones'
        ]
      },
      {
        title: 'Capítulo 7: Elementos de mecánica Hamiltoniana',
        topics: [
          '7.1 Introducción',
          '7.2 Ecuaciones de Hamilton',
          '7.3 Ejemplos de sistemas hamiltonianos',
          '7.4 Observables',
          '7.5 Formalismo de Hamilton y el método variacional',
          '6.1 Formalismo de Hamilton y transformaciones canónicas'
        ]
      },
      {
        title: 'Capítulo 8: Transformaciones canónicas',
        topics: [
          '8.1 Introducción',
          '8.2 Transformaciones de Legendre',
          '8.2.1 Ejemplo 1: ecuaciones de Hamilton',
          '8.2.2 Ejemplo 2: Entalpia y energía libre de Gibbs',
          '8.3 Transformaciones canónicas',
          '8.3.1 Ejemplo 3: oscilador armónico amortiguado',
          '8.3.2 Ejemplo 4: Partícula en un potencial cilíndricamente simétrico',
          '8.4 Corchetes de Poisson',
          '8.5 Teorema de Liouville'
        ]
      },
      {
        title: 'Capítulo 9: Sistemas dinámicos',
        topics: [
          '9.1 Introducción',
          '9.2 Que es un sistema dinámico?',
          '9.3 Modelos de sistemas dinámicos básicos',
          '9.4 Sistemas clásicos',
          '9.5 sistemas cuánticos',
          '9.6 Sistemas lineales y no lineales',
          '9.7 Sistemas autónomos y no autónomos',
          '9.8 Transformación de sistemas no autónomos en autónomos',
          '9.9 Nociones de sistemas dinámicos disipativos'
        ]
      }
    ],
    methodology: [
      'El desarrollo de esta materia se llevará a cabo a través de actividades de docencia directa y talleres dirigidos que serán realizados dentro de las horas de clase.',
      'Se entregarán periódicamente preguntas y problemas de cada unidad para ser resueltos por los estudiantes.',
      'Se orientará sobre las dificultades presentadas en el desarrollo de los temas, una vez los estudiantes hayan demostrado un estudio previo de estos tópicos y se estimulará la consulta estudiantil para asesorar sobre las dudas, intereses o dificultades acerca de los tópicos del curso.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil de la Universidad del Cauca, concertando con los estudiantes el primer día de clase.',
    bibliography: [
      'Classical Mechanics Vols. I, II, Edward A. Desloge, editorial John Wiley & Sons, 1982.',
      'Classical Mechanics: Point Particles and Relativity. Walter Greiner, Springer 2003.',
      'Classical Mechanics: Systems of Particles and Hamiltonian Dynamics. Walter Greiner, Springer 2003.',
      'Mecánica Clásica. H. Goldstein, Editorial Reverte 2000.',
      'Mecánica Clásica Avanzada. Jorge Mahecha Gómez, Editorial Universidad de Antioquia 2000.',
      'Classical Dynamics of Particles and Systems. Jerry b. Marion and Stephen T. Thornton.',
      'Prolegómenos a los Sistemas Dinámicos, Diógenes Campos R y José Fernando Isaza D. Editorial universidad nacional Sede Bogotá, 2002.',
      'Elementos de Relatividad, Lorenzo la Torre. Editado en la Universidad de Antioquia.'
    ],
  },
}