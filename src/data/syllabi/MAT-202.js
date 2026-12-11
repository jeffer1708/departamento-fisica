// Cálculo III (MAT-202) — Microcurrículo, Universidad del Cauca. Última edición: 07/12/2015.
export default {
  hoursPerWeek: 4,
  lastEdit: '2015-12-07',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 }, // Total: 192 horas
  es: {
    modality: 'Teórica',
    area: 'Matemáticas',
    description: [
      'El cálculo III (cálculo en varias variables) se puede considerar como un curso de cálculo medianamente avanzado, de suma importancia en los programas de Física, Matemática, Ingeniería y economía. Para cada uno de estos campos se pueden encontrar aplicaciones relacionadas directa o indirectamente con los temas aquí tratados; sin embargo, sólo a lo largo del desarrollo de cada una de estas carreras, el estudiante podrá incorporar en la práctica los conocimientos aquí adquiridos.',
      'Para obtener un buen resultado de este curso, es indispensable que el estudiante posea un buen manejo de las herramientas proporcionadas en los cursos de cálculo I, cálculo II y álgebra lineal, así como la capacidad de abstraer objetos que no se pueden representar en dos o tres dimensiones o inclusive representar mentalmente aquellos objetos posibles de hacerlo.',
      'En general, el cálculo es el estudio de los límites de las funciones, y de todo lo relacionado con ellos: derivadas, integrales, sucesiones y series. En este curso en particular, estudiaremos los límites de funciones llamadas campos vectoriales f: (u ⊆ R^n) → R^m. Primero cuando m>1 y n=1, con las funciones vectoriales de variable real (r: I ⊆ R^n) → R^m; luego cuando m=1 y n>1, es decir, las funciones escalares de variable vectorial o simplemente funciones de varias variables (f: U ⊆ R^n) → R; y finalmente en el cálculo vectorial integraremos las dos funciones con teoremas como el teorema de Green, el teorema de la divergencia y el teorema de Stokes, entre otros.'
    ],
    objectives: [
      'Ayudar a formar al estudiante como un individuo útil a la sociedad.',
      'Fomentar en el alumno la investigación y la disciplina del autoaprendizaje.',
      'Mostrar al estudiante la utilidad del cálculo de los campos vectoriales en su propia carrera y en carreras afines.'
    ],
    specificObjectives: [
      'Recordar los conceptos de cálculo en una variable.',
      'Aprender a manejar las herramientas necesarias para calcular límites, derivadas e integrales de campos vectoriales.',
      'Conocer los gráficos, ya sean hechos a mano o por computadora, de algunos campos vectoriales, y aprender a realizarlos.',
      'Modelar matemáticamente, usando los conceptos vistos a través del curso, algunos problemas propios de la carrera y resolverlos, de ser posible.'
    ],
    units: [
      {
        title: 'Capítulo I: Funciones Vectoriales',
        topics: [
          '1.1 Vectores: coordenadas cartesianas en el plano y en el espacio. Vectores. Operaciones entre vectores. Rectas y planos.',
          '1.2 Funciones vectoriales: límites y continuidad. Derivadas y sus propiedades. Integrales y sus propiedades.',
          '1.3 Curvas y movimiento en el espacio: Rectas tangentes. Velocidad y aceleración. Curvatura en el plano y en el espacio. Plano osculador.'
        ]
      },
      {
        title: 'Capítulo II: La Derivada en el Espacio N-Dimensional',
        topics: [
          '2.1 Superficies cuadráticas y sólidos de revolución.',
          '2.2 Funciones de dos o más variables: Límites y continuidad. Derivadas parciales.',
          '2.3 Diferenciabilidad.',
          '2.4 Derivadas direccionales y gradiente.',
          '2.5 Regla de la cadena.',
          '2.6 Planos tangentes y aproximaciones.',
          '2.7 Máximos y mínimos.',
          '2.8 Multiplicadores de Lagrange.'
        ]
      },
      {
        title: 'Capítulo III: La Integral en el Espacio N-Dimensional',
        topics: [
          '3.1 Integrales dobles sobre rectángulos.',
          '3.2 Integrales dobles sobre regiones más generales.',
          '3.3 Integrales iteradas.',
          '3.4 Integrales dobles en coordenadas polares.',
          '3.5 Aplicaciones de las integrales dobles. Área de superficies.',
          '3.6 Integrales triples en coordenadas cartesianas, cilíndricas y esféricas.'
        ]
      },
      {
        title: 'Capítulo IV: Cálculo Vectorial',
        topics: [
          '4.1 Campos vectoriales.',
          '4.2 Integrales de línea.',
          '4.3 Independencia de la trayectoria.',
          '4.4 Teorema de Green en el plano.',
          '4.5 Integrales de superficie.',
          '4.6 Teorema de divergencia de Gauss.',
          '4.7 Teorema de Stokes.',
          '4.8 Problemas de aplicación.'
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
      'Purcell E., Varberg Dale. Cálculo con Geometría Analítica. Ed. Prentice Hall Hispanoamericana S.A., sexta edición 1992. (Biblioteca central: 515.15 P985).',
      'PISKUNOV, N. Cálculo Diferencial e Integral. (Biblioteca central: 515.3 P677).',
      'PINZON, Alvaro. Cálculo Integral. (Biblioteca central: 515.4076).',
      'APÓSTOL, Tom M. Calculus. Volumen I y II. Ed. Reverté. (Biblioteca central: 515.1 A645).',
      'SALAS, HILLE. Calculus. Volumen I y II, 2ª Edición. (Biblioteca central: 515 S161).',
      'SWOKOWSKJ, Earl W. Cálculo con Geometría Analítica, 2ª Edición. (Biblioteca central: 515. 150 76S979).',
      'LARSON, Roland E. Cálculo y Geometría Analítica, Volumen I, 6ª Edición. (Biblioteca central: 515. 15 L334).'
    ],
  },
}