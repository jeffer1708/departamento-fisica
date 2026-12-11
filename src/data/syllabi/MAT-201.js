// Cálculo II (MAT-201) — Microcurrículo, Universidad del Cauca. Última edición: 07/12/2015.
export default {
  hoursPerWeek: 4,
  lastEdit: '2015-12-07',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 }, // Total: 192 horas
  es: {
    modality: 'Teórica',
    area: 'Matemáticas',
    description: [
      'El curso de cálculo integral, pertenece al área básica del análisis. Las ideas centrales giran en torno a dos conceptos fundamentales: Antiderivada y sucesiones.',
      'La antiderivada es la operación inversa de la derivada, significa esto que se debe hallar una función conocida su derivada. Como no siempre es fácil determinar dicha función, se hace necesario el estudio de técnicas de integración, que permiten el logro de este objetivo. ¿Dónde radica el estudio de este concepto? El concepto de integral es importante, no sólo en el desarrollo mismo de las Matemáticas, sino también por su aplicabilidad en el cálculo de áreas, trabajo, etc.',
      'El concepto de sucesión es fundamental para el desarrollo y comprensión de muchos aspectos de las matemáticas, los cuales son de gran importancia en el estudio de otras disciplinas.',
      'El curso inicia con el estudio de la antiderivada de una función real de variable real, para luego introducir el concepto de integral definida y sus propiedades. Posteriormente se estudian las diferentes técnicas de integración y sus aplicaciones tanto en coordenadas cartesianas como en coordenadas polares.',
      'La integración se extiende a funciones que no son continuas en algún punto de un intervalo cuyos límites de integración son infinitos; estos aspectos son estudiados en las integrales impropias. El curso termina con sucesiones y series, enfatizando en el estudio de diferentes métodos para determinar la convergencia o no de ellas.'
    ],
    objectives: [
      'Ampliar y mejorar la capacidad para plantear, manejar e interpretar argumentos matemáticos, contribuyendo así al desarrollo de la disciplina mental y de trabajo de los estudiantes.',
      'Presentar el cálculo como una de las ramas de la matemática más aplicadas en las ciencias naturales y las tecnologías contemporáneas.'
    ],
    specificObjectives: [
      'Capacitar al estudiante para manejar con destrezas las técnicas propias del cálculo y su aplicación a la solución de problemas.',
      'Contribuir en la formación de habilidades que permitan hacer adecuadamente la interpretación de situaciones físicas en términos de modelos matemáticos.'
    ],
    units: [
      {
        title: 'Capítulo I: La Integral',
        topics: [
          '1.1 Antiderivada de una función',
          '1.2 Introducción a las ecuaciones diferenciales',
          '1.3 Sumas y notación sigma',
          '1.4 Sumas de Riemann',
          '1.5 Integral definida',
          '1.6 Propiedades de la integral definida',
          '1.7 Teorema Fundamental del Cálculo'
        ]
      },
      {
        title: 'Capítulo II: Técnicas de Integración e Integrales Impropias',
        topics: [
          '2.1 Integración por sustitución',
          '2.2 Integración por sustitución trigonométrica',
          '2.3 Algunas integrales trigonométricas',
          '2.4 Sustitución por racionalización',
          '2.5 Integración por partes',
          '2.6 Integración de funciones racionales',
          '2.7 Sustitución universal y sustituciones diversas',
          '2.8 Problemas de aplicación',
          '2.9 Integrales Impropias',
          '2.10 Integración Numérica'
        ]
      },
      {
        title: 'Capítulo III: Aplicaciones de la Integral',
        topics: [
          '3.1 Área de una región plana',
          '3.2 Volúmenes de sólidos, rebanadas, discos, arandelas',
          '3.3 Volúmenes de sólidos de revolución: cáscaras cilíndricas',
          '3.4 Volúmenes de sólidos de secciones transversales conocidas',
          '3.5 Longitud de una curva',
          '3.6 Superficies de Sólidos de revolución',
          '3.7 Trabajo',
          '3.8 Momentos',
          '3.9 Centro de inercia'
        ]
      },
      {
        title: 'Capítulo IV: Sucesiones y Series Infinitas',
        topics: [
          '4.1 Sucesiones infinitas',
          '4.2 Series infinitas',
          '4.3 Series positivas',
          '4.4 Criterios de convergencia',
          '4.5 Series Alternantes: Convergencia absoluta',
          '4.6 Series de Potencias',
          '4.7 Operaciones con Series de potencias',
          '4.8 Polinomios y series de Taylor y de Maclaurin'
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
      'LEITHOLD, Louis. El Cálculo con Geometría Analítica. (Biblioteca central: 515. 15 L533).',
      'PISKUNOV, N. Cálculo Diferencial e Integral. (Biblioteca central: 515.3 P677).',
      'PINZON, Alvaro. Cálculo Integral. (Biblioteca central: 515.4076).',
      'APÓSTOL, Tom M. Calculus. Volumen I y II. Ed. Reverté. (Biblioteca central: 515.1 A645).',
      'SALAS, HILLE. Calculus. Volumen I y II, 2ª Edición. (Biblioteca central: 515 S161).',
      'SWOKOWSKJ, Earl W. Cálculo con Geometría Analítica, 2ª Edición. (Biblioteca central: 515. 150 76S979).',
      'LARSON, Roland E. Cálculo y Geometría Analítica, Volumen I, 6ª Edición. (Biblioteca central: 515. 15 L334).'
    ],
  },
}