// Álgebra Lineal (MAT-221) — Microcurrículo, Universidad del Cauca. Última edición: 07/12/2015.
export default {
  hoursPerWeek: 4,
  lastEdit: '2015-12-07',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 }, // Total: 192 horas
  es: {
    modality: 'Teórica',
    area: 'Matemáticas',
    description: [
      'El álgebra lineal es un área fundamental de la matemática, tanto a nivel teórico como práctico. Son innumerables sus aplicaciones en Matemática Aplicada, Estadística, Ingeniería, Administración, Negocios, Economía y en las diferentes áreas de las ciencias naturales, del comportamiento humano, de la computación y de la salud.',
      'Los temas centrales de este curso son los espacios Vectoriales y las transformaciones lineales, sin embargo, el curso se inicia con el estudio de las matrices y los sistemas de ecuaciones. La solución de sistemas de ecuaciones es la herramienta fundamental para resolver problemas que se presentan en el resto de los capítulos; por último se trata el tema de diagonalización y valores propios.'
    ],
    objectives: [
      'Presentar los conceptos básicos de Álgebra Lineal que permitan entender algunas de las aplicaciones en el mundo real.'
    ],
    specificObjectives: [
      'Conocer la fundamentación teórica básica sobre los espacios vectoriales y las transformaciones lineales.',
      'Estudiar en detalle las nuevas metodologías para análisis y solución de sistemas de ecuaciones lineales.'
    ],
    units: [
      {
        title: 'Capítulo I: Vectores y Matrices',
        topics: [
          '1.1 Números complejos: definición y operaciones',
          '1.2 Vectores en Rn y Cn. Suma y producto por escalar. Propiedades.',
          '1.3 Producto escalar en Rn y Cn. La función norma euclideana',
          '1.4 Rectas e hiperplanos en Rn',
          '1.5 El conjunto de las matrices mxn con componentes reales o complejas',
          '1.6 Igualdad de dos matrices. Suma de matrices y producto por escalar. Propiedades',
          '1.7 Producto de matrices',
          '1.8 Tipos especiales de matrices. Inversa de una matriz.'
        ]
      },
      {
        title: 'Capítulo II: Sistemas de Ecuaciones Lineales',
        topics: [
          '2.1 Definición. El Conjunto solución de un sistema de ecuaciones lineales',
          '2.2 Sistemas equivalentes. Operaciones elementales entre filas',
          '2.3 Solución de sistemas triangulares',
          '2.4 El método de eliminación gaussiana',
          '2.5 Factorización LU.',
          '2.6 La función determinante: Definición y propiedades. Ejemplos.'
        ]
      },
      {
        title: 'Capítulo III: Espacios Vectoriales',
        topics: [
          '3.1 Definición de espacio vectorial. Subespacios.',
          '3.2 Combinación lineal. Espacio generado.',
          '3.3 Dependencia e Independencia lineal.',
          '3.4 Base y dimensión de un espacio vectorial. Vector de coordenadas.',
          '3.5 Resultados teóricos sobre bases y dimensión de espacios vectoriales.',
          '3.6 Los espacios fundamentales de una matriz. Relación con los sistemas de ecuaciones lineales.',
          '3.7 Espacios vectoriales con producto interno.',
          '3.8 Suma y suma directa de subespacios. Proyección ortogonal. El complemento ortogonal de un subespacio',
          '3.9 Proceso de ortogonalización de Gram-Schmidt.'
        ]
      },
      {
        title: 'Capítulo IV: Transformaciones Lineales',
        topics: [
          '4.1 Definición, Propiedades.',
          '4.2 Núcleo e imagen de una transformación lineal. Nulidad y rango.',
          '4.3 Teorema sobre dimensión.',
          '4.4 Transformaciones lineales y matrices. La matriz cambio de base. Aplicaciones',
          '4.5 Isomorfismos y semejanza.'
        ]
      },
      {
        title: 'Capítulo V: Valores y Vectores Propios',
        topics: [
          '5.1 Valores y vectores propios de una transformación lineal.',
          '5.2 Valores y vectores propios de una matriz.',
          '5.3 Polinomio característico de una matriz.',
          '5.4 Multiplicidades algebraica y geométrica',
          '5.5 Diagonalización.'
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
      'APOSTOL, Tom. Calculus. Vol 1 y II. Segunda Edición. Editorial Reverté.',
      'FLOREY, Francis G. Fundamentos de Álgebra Lineal y Aplicaciones. Prentice-Hall, Inc. Engelwood, New Jersey.',
      'GROSSMAN, Stanley. Álgebra lineal. Grupo Editorial Iberoamericana. México. 1984.',
      'LANG, Serge. Álgebra Lineal. Segunda Edición. Fondo Educativo Interamericano, New York 1975.',
      'LIPSCHUTZ, Seymour. Álgebra Lineal. McGraw-Hill, México 1985.',
      'NERING, Edward. Linear Algebra and Matrix Theory.',
      'NOBLE, Ben. Álgebra Lineal Aplicada. Tercera edición. Prentice-Hall, Inc. Englewood Cliffs, New Jersey, 1989.'
    ],
  },
}