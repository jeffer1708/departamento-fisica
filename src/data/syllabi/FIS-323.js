// Introducción a la Mecánica Cuántica — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 56, lab: 0, workshops: 8, consultation: 32, independent: 48, defense: 0 }, // Total: 144 horas
  es: {
    modality: 'Teórica',
    area: 'Física',
    description: [
      'El ámbito de la física cuántica comprende todos aquellos fenómenos que se producen debido a la existencia e interacción de ondas o partículas subatómicas y, en ocasiones, átomos, siempre y cuando no se considere que estos posean velocidades próximas a la de la luz.',
      'Los antecedentes de estos estudios se remontan a finales del siglo XIX; los descubrimientos de físicos como Planck, Einstein, Rutherford, Heisenberg o Schrödinger constituyeron el comienzo de una serie de sucesos que eran completamente discordantes con la intuición física, pero que se ajustaban a las ecuaciones matemáticas que se estaban desarrollando durante el primer cuarto del siglo XX.',
      'Estas primeras experiencias fueron la base de la primera revolución cuántica en el ámbito de la física, que llevó a importantes descubrimientos como el láser, la imagen por resonancia magnética, el transistor o los microprocesadores.'
    ],
    objectives: [
      'Al finalizar el curso, el estudiante deberá conocer con alguna profundidad la estructura y los métodos de la mecánica cuántica.'
    ],
    specificObjectives: [
      // El PDF no lista objetivos específicos de forma explícita, se pueden inferir del contenido
      'Comprender las ideas fundamentales de la Mecánica Cuántica: ondas electromagnéticas, fotones y ondas de materia.',
      'Manejar la formulación e interpretación de la Mecánica Cuántica: espacios vectoriales, operadores lineales, funciones y valores propios.',
      'Aplicar los postulados de la Mecánica Cuántica y la notación Dirac al oscilador armónico y la molécula de amoníaco.',
      'Analizar el momento angular en Mecánica Cuántica y el experimento de Stern-Gerlach.'
    ],
    units: [
      {
        title: 'Capítulo I: Ondas y Partículas',
        topics: [
          'Introducción a las ideas fundamentales de la Mecánica Cuántica.',
          'Ondas Electromagnéticas y Fotones.',
          'Partículas materiales y ondas de materia.',
          'Descripción cuántica de una partícula.',
          'Partícula en un potencial escalar independiente del tiempo.'
        ]
      },
      {
        title: 'Capítulo II: Formulación e Interpretación',
        topics: [
          'Espacios vectoriales.',
          'Operadores lineales.',
          'Funciones y valores propios.',
          'Observables.',
          'Representación de los operadores lineales.'
        ]
      },
      {
        title: 'Capítulo III: Postulados de la Mecánica Cuántica - Mecánica Cuántica Matricial',
        topics: [
          'La Notación Dirac.',
          'El oscilador armónico unidimensional.',
          'La molécula de amoníaco (El máser de amoníaco).'
        ]
      },
      {
        title: 'Capítulo IV: Cantidad de Movimiento Angular',
        topics: [
          'El momento angular en Mecánica Cuántica.',
          'Momento angular orbital y los armónicos esféricos.',
          'Partícula en un potencial central.',
          'Experimento de Stern-Gerlach.'
        ]
      }
    ],
    methodology: [
      'Las clases serán dirigidas por la profesora. El tema a tratar en cada clase se dejará con anterioridad para que cada estudiante pueda leerlo antes de que sea tratado, esto facilitará el análisis de cada concepto y posibilitará el tratamiento a un mayor número de preguntas.',
      'Se planearán sesiones de resolución de problemas por parte de los estudiantes.'
    ],
    evaluation: 'De acuerdo con lo que se establezca entre la profesora y los estudiantes, se harán evaluaciones con porcentajes que sumen el 100 %. Se recomienda que cada capítulo sea evaluado separadamente, ya que el contenido puede ser muy denso y, por tanto, entorpecer el proceso de asimilación de la información si se acumulan temas. Lo anterior lleva a que se recomienden 4 evaluaciones para el 100%.',
    bibliography: [
      'Cohen-Tannoudji, C.; Diu, B.; Laloë, F. Quantum Mechanics, I. John Wiley & Sons, 1977.',
      'Eisberg, R.; Resnick, R. Física Cuántica. Limusa, Noriega Editores, 2005.',
      'Feynman, R.; Leighton, R.; Sands, M. Física Volumen III: Mecánica Cuántica. Addison-Wesley Iberoamericana, 1971.',
      'Notas de clase de la docente.'
    ],
  },
}