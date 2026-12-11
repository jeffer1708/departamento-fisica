// Fisicoquímica — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 56, lab: 0, workshops: 8, consultation: 32, independent: 48, defense: 0 }, // Total: 144 horas
  es: {
    modality: 'Teórica',
    area: 'Química / Física',
    description: [
      'La fisicoquímica representa una rama concurrente de diversas ciencias, como la termodinámica, la electroquímica, la mecánica estadística y la mecánica cuántica, donde funciones matemáticas pueden representar interpretaciones a nivel molecular y atómico estructural. La fisicoquímica utiliza enfoques microscópicos y macroscópicos, estableciendo leyes, modelos y postulados que permiten explicar y predecir los fenómenos estudiados.',
      'Cambios en la temperatura, presión, volumen, calor y trabajo en los sistemas sólido, líquido y/o gaseoso se encuentran también relacionados con estas interpretaciones de interacciones moleculares. Además, la fisicoquímica forma parte fundamental en el estudio de la ciencia de materiales.'
    ],
    objectives: [
      'Introducir los conceptos de la fisicoquímica realizando una descripción termodinámica de un sistema y analizando los cambios de energía asociados al mismo.',
      'Aplicar estos conocimientos al estudio de las reacciones y los sistemas químicos mediante métodos físicos, tanto microscópicos como macroscópicos.'
    ],
    specificObjectives: [
      'Enunciar, interpretar y aplicar los principios básicos de la fisicoquímica, para su aplicación en la práctica profesional.',
      'Desarrollar e interpretar las modernas técnicas empleadas para determinar la estructura y propiedades de la materia.',
      'Emplear bibliografía diversa, para el conocimiento de la literatura básica y especializada tanto impresa como accesible por Internet.'
    ],
    units: [
      {
        title: '1. Introducción',
        topics: [
          'Conceptos generales del sistema termodinámico, estado de un sistema, ecuación de estado, equilibrio termodinámico, procesos reversibles e irreversibles.',
          'Gas ideal. Gases reales.',
          'Calor y trabajo.',
          'Enunciado del primer principio de la termodinámica.',
          'Energía interna.',
          'Entalpía de formación.'
        ]
      },
      {
        title: 'Capítulo I: Segundo y Tercer Principio de la Termodinámica',
        topics: [
          'Procesos espontáneos.',
          'Enunciado del segundo principio: entropía.',
          'Cambios de entropía en procesos reversibles e irreversibles.',
          'Cambios de entropía en el gas ideal.',
          'Cambios de entropía en una reacción química.',
          'Entropía en el cero absoluto: tercer principio de la termodinámica.',
          'Evaluación de entropías absolutas.',
          'Entropía y probabilidad termodinámica.'
        ]
      },
      {
        title: 'Capítulo II: Condiciones de Equilibrio y Espontaneidad',
        topics: [
          'Energías de Gibbs y de Helmholtz. Significado físico.',
          'Variaciones de la energía de Gibbs en procesos físicos y químicos.',
          'Potencial químico.',
          'Condiciones de equilibrio y espontaneidad en función de los potenciales químicos.'
        ]
      },
      {
        title: 'Capítulo III: Equilibrio Químico',
        topics: [
          'Energía de Gibbs de una reacción química.',
          'Equilibrio químico en sistemas homogéneos y heterogéneos.',
          'Dependencia de la constante de equilibrio con la presión y la temperatura.',
          'Desplazamiento del equilibrio químico: principio de Le Chatelier.'
        ]
      },
      {
        title: 'Capítulo IV: Introducción a la Mecánica Estadística',
        topics: [
          'Conjunto canónico.',
          'Función partición.',
          'Estadísticas cuánticas: Maxwell-Boltzmann, Bose-Einstein, Fermi-Dirac.'
        ]
      }
    ],
    methodology: [
      'Las clases serán dirigidas por la profesora. El tema a tratar en cada clase se dejará con anterioridad para que cada estudiante pueda leerlo antes de que sea tratado, esto facilitará el análisis de cada concepto y posibilitará el tratamiento a un mayor número de preguntas.',
      'Se planearán sesiones de resolución de problemas por parte de los estudiantes.'
    ],
    evaluation: 'De acuerdo con lo que se establezca entre el profesor y los estudiantes, se harán evaluaciones con porcentajes que sumen el 100 %. Se recomienda que cada capítulo sea evaluado separadamente, ya que el contenido puede ser muy denso y por tanto, entorpecer el proceso de asimilación de la información si se acumulan temas. Lo anterior lleva a que se hagan 5 evaluaciones para el 100%.',
    bibliography: [
      'Laidler, Keith J. Physical Chemistry. Boston: Houghton Mifflin, 1995.',
      'Levine, Ira N. Physical Chemistry. New York: McGraw-Hill, 1995.',
      'Labowitz, Arents. Fisicoquímica: problemas y soluciones. Editorial AC, Thomson.',
      'Notas de clase de la docente.'
    ],
  },
}