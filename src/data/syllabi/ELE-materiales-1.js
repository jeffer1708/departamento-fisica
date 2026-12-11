// Toxicología Experimental In Vitro 2026-I — Microcurrículo / Cronograma.
export default {
  hoursPerWeek: 4, // Estimado, ajusta si tienes el dato exacto
  lastEdit: '2026-02-02', // Fecha de inicio según el cronograma
  hours: { directTeaching: 32, lab: 32, workshops: 0, consultation: 16, independent: 96, defense: 0 }, // Estimado entre teoría y práctica
  es: {
    modality: 'Teórico-Práctica',
    area: 'Ciencias Biomédicas / Toxicología',
    description: [
      'El curso de Toxicología Experimental In Vitro 2026-I proporciona una formación integral sobre los fundamentos biológicos celulares y moleculares, así como los principios básicos de la toxicología moderna. Se enfoca en el estudio de la respuesta celular frente a agentes tóxicos, los mecanismos de toxicidad, genotoxicidad y muerte celular.',
      'A lo largo del curso, los estudiantes aprenderán sobre los diferentes métodos de evaluación toxicológica in vitro, incluyendo técnicas de citometría de flujo, métodos de evaluación citotóxica y genotóxica, y el uso de biomarcadores. El curso combina clases teóricas con prácticas de laboratorio donde se realizan cultivos celulares, evaluaciones de viabilidad celular y medición de especies reactivas de oxígeno (ROS).'
    ],
    objectives: [
      'Comprender los fundamentos de la biología celular y molecular aplicados a la toxicología.',
      'Analizar los mecanismos de respuesta celular ante diferentes tipos de agentes tóxicos (físicos, químicos y biológicos).',
      'Conocer los principios fundamentales de la toxicología, incluyendo cinética, dosis-respuesta y tipos de toxicidad.',
      'Aplicar métodos de evaluación toxicológica in vitro para determinar la citotoxicidad y genotoxicidad de sustancias.',
      'Desarrollar habilidades prácticas en el manejo de cultivos celulares, técnicas de citometría de flujo y ensayos de viabilidad.'
    ],
    specificObjectives: [
      'Identificar la estructura y función de los organelos celulares y su papel en la toxicidad.',
      'Diferenciar los mecanismos de transporte celular activo y pasivo.',
      'Explicar los procesos de mutagénesis, teratogénesis y carcinogénesis.',
      'Comprender los mecanismos de reparación del ADN y su relación con la genotoxicidad.',
      'Aplicar la relación dosis-respuesta en la evaluación de riesgos toxicológicos.',
      'Utilizar técnicas como el recuento celular en cámara de Neubauer y el ensayo de resazurina.',
      'Evaluar la producción de ROS mediante citometría de flujo.'
    ],
    units: [
      {
        title: 'Módulo 1: Fundamentos en biología celular y molecular (Prof. Victoria Eugenia Niño Castaño)',
        topics: [
          'Introducción',
          'Estructura celular básica y funciones',
          'Permeabilidad de la membrana celular',
          'Mecanismos de transporte celular activo y pasivo',
          'Citoesqueleto',
          'Aparato de Golgi y Retículo endoplásmico',
          'Mitocondria',
          'Función del Núcleo y el ADN / Evaluación Módulo 1'
        ]
      },
      {
        title: 'Módulo 2: Respuesta celular ante agentes tóxicos (Prof. Rosa Amalia Dueñas Cuellar)',
        topics: [
          'Tipos de agentes tóxicos (Físicos, químicos y biológicos)',
          'Mecanismos de toxicidad celular',
          'Mutagénicos, teratógenos y carcinógenos',
          'Genotoxicidad: Daño al ADN',
          'Respuesta celular ante agentes tóxicos: Mecanismos de reparación celular',
          'Mecanismos de muerte celular',
          'Evaluación módulo 2'
        ]
      },
      {
        title: 'Módulo 3: Fundamentos de toxicología (Prof. Rosa Amalia Dueñas Cuellar)',
        topics: [
          '¿Qué es la toxicología? Historia de la toxicología',
          'Exposición: rutas, concentración, duración y frecuencia',
          'Toxicidad aguda y crónica y subcrónica',
          'Relación dosis-respuesta',
          'Metabolismo y toxicocinética de xenobióticos',
          'Evaluación módulo 3'
        ]
      },
      {
        title: 'Módulo 4: Métodos de evaluación toxicológica in vitro (Prof. Victoria Eugenia Niño Castaño)',
        topics: [
          'Justificación e importancia de los ensayos in vitro',
          'Biomarcadores (indicadores de toxicidad)',
          'Regulación de los ensayos de toxicidad',
          'Métodos de evaluación citotóxica',
          'Técnicas de citometría de flujo para la evaluación de viabilidad celular',
          'Métodos de evaluación genotóxica'
        ]
      },
      {
        title: 'Módulo 5: Prácticas (Profs. Victoria Eugenia Niño Castaño y Rosa Amalia Dueñas Cuellar)',
        topics: [
          'Práctica 1: Inducción al laboratorio. Manejo de equipos e instrumentos de laboratorio.',
          'Práctica 2: Aislamiento y cultivo de linfocitos humanos. Recuento celular en cámara de Neubauer (viabilidad celular por azul de tripán).',
          'Práctica 3: Evaluación de viabilidad celular por método de resazurina.',
          'Práctica 4: Evaluación de ROS por citometría de flujo.',
          'Presentación de seminario de artículos.'
        ]
      }
    ],
    methodology: [
      'El curso se desarrolla mediante clases teóricas magistrales para la exposición de los fundamentos biológicos y toxicológicos.',
      'Se realizan sesiones prácticas de laboratorio en grupos (A y B) para el aprendizaje experiencial de técnicas de cultivo celular y evaluación de toxicidad.',
      'Se fomenta la participación activa mediante la presentación de seminarios de artículos científicos.',
      'Los estudiantes realizarán evaluaciones por módulo para consolidar los conocimientos adquiridos.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con las evaluaciones por módulo (1, 2 y 3), el desempeño en las prácticas de laboratorio y la presentación del seminario de artículos. Se sugiere consultar el reglamento estudiantil para las ponderaciones exactas.',
    bibliography: [
      // El PDF no incluye bibliografía, pero se pueden sugerir textos clásicos de toxicología:
      'Casarett & Doull\'s Toxicology: The Basic Science of Poisons. McGraw-Hill.',
      'Klaassen, C. D. Casarett and Doull\'s Toxicology.',
      'Artículos científicos relacionados con toxicología in vitro, citometría de flujo y biomarcadores (asignados durante el curso).'
    ],
  },
}