// Óptica General — Microcurrículo, Universidad del Cauca. Fecha: 08/03/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-03-08',
  hours: { directTeaching: 56, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 8 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Óptica / Física',
    description: [
      'El curso de Óptica general es un curso teórico de la formación básica en ingeniería Física, donde a través de las diferentes temáticas, se busca introducir al estudiante en el entendimiento de los diferentes fenómenos asociados al espectro de la luz visible, sin dejar de lado, que muchos de ellos se aplican de igual forma a las Ondas electromagnéticas.',
      'Por otro lado, su enfoque está enmarcado para emplear los conceptos de cursos previos como son física mecánica, electromagnetismo y vibraciones y ondas, y de esta manera, vislumbrar el entendimiento y la aplicabilidad de la Óptica en las ciencias e Ingeniería.',
      'Los contextos de este curso abarcan los fundamentos teóricos de la Óptica Electromagnética, Óptica Geométrica y Óptica Física, dentro de los cuales se manifiesta la luz como onda y como partícula.',
      'La óptica general es la primera asignatura de la rama de la Física en donde se aborda más a detalle los fenómenos de la luz y los alcances que con ella se puede tener, la cual es fundamental para que los estudiantes del programa académico comprendan que es una rama de la Física de amplia aplicabilidad y que es la puerta para abordar asignaturas posteriores como las electivas en la línea de Óptica que posee el programa, como Tópicos en Óptica, Láser, Procesamiento Digital de Imágenes, entre otras.'
    ],
    objectives: [
      'Introducir al estudiante en el entendimiento de los diferentes fenómenos asociados al espectro de la luz visible y a las ondas electromagnéticas.',
      'Emplear los conceptos de cursos previos (física mecánica, electromagnetismo y vibraciones y ondas) para vislumbrar el entendimiento y la aplicabilidad de la Óptica en las ciencias e Ingeniería.',
      'Abarcar los fundamentos teóricos de la Óptica Electromagnética, Óptica Geométrica y Óptica Física, manifestando la luz como onda y como partícula.'
    ],
    specificObjectives: [
      'Comprender los fundamentos de la óptica electromagnética y las ecuaciones de Maxwell.',
      'Analizar los fenómenos de propagación de la luz: reflexión, refracción, principio de Fermat y reflexión total interna.',
      'Estudiar la interacción de la luz con la materia: fuentes de luz, emisión, absorción, láser y dispersión.',
      'Aplicar los principios de la óptica geométrica en lentes, espejos, prismas, fibras ópticas y sistemas ópticos.',
      'Comprender los fenómenos de interferencia, difracción y polarización de la luz.'
    ],
    units: [
      {
        title: '1. Introducción (2 hr)',
        topics: [
          'Breve historia de la Óptica.'
        ]
      },
      {
        title: '2. Fundamentos de la Óptica Electromagnética (10 hr)',
        topics: [
          'Conceptos necesarios de Movimiento Ondulatorio.',
          'Electromagnetismo básico.',
          'Ecuaciones de Maxwell.'
        ]
      },
      {
        title: '3. Propagación de la Luz (8 hr)',
        topics: [
          'Medios ópticos homogéneos e isótropos.',
          'Reflexión y Refracción.',
          'El principio de Fermat.',
          'El tratamiento electromagnético.',
          'Reflexión total interna.',
          'Medios ópticos con gradientes de índice de refracción.',
          'Tratamiento de Stokes de la Reflexión y la Refracción.'
        ]
      },
      {
        title: '4. Interacción de la Luz con la Materia (8 hr)',
        topics: [
          'Fuentes de luz.',
          'Emisión y absorción de luz.',
          'Átomos y moléculas excitados.',
          'El máser y el láser.',
          'Radiación resonante.',
          'Dispersión anómala.',
          'Presión de radiación.',
          'Momento angular asociado a la luz polarizada.',
          'Dispersión Rayleigh.'
        ]
      },
      {
        title: '5. Óptica Geométrica (12 hr)',
        topics: [
          'Lentes.',
          'Diafragmas.',
          'Espejos.',
          'Prismas.',
          'Fibras ópticas.',
          'Sistemas ópticos.',
          'Aberraciones.'
        ]
      },
      {
        title: '6. Óptica Física (8 hr)',
        topics: [
          '6.1 Interferencia: Consideraciones generales.',
          'Condiciones para la interferencia (Nociones de Coherencia).',
          'Interferencia por división del frente de onda.',
          'Interferómetro de Young.',
          'Interferencia por división de amplitud.',
          'Interferómetro de Michelson.',
          'Interferencia de haces múltiples.'
        ]
      },
      {
        title: '7. Difracción (4 hr)',
        topics: [
          'Difracción de Fraunhofer.',
          'Difracción de Fresnel.',
          'Redes de difracción.'
        ]
      },
      {
        title: '8. Polarización (4 hr)',
        topics: [
          'La naturaleza de la luz polarizada.',
          'Polarizadores.',
          'Dicroísmo.',
          'Birrefringencia.',
          'Esparcimiento y polarización.',
          'Polarización por reflexión.',
          'Actividad óptica.'
        ]
      }
    ],
    methodology: [
      'Clases teóricas para la exposición de los conceptos fundamentales de la óptica.',
      'Resolución de problemas y análisis de fenómenos ópticos.',
      'Uso de bibliografía especializada y revistas científicas.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, exámenes y problemas aplicados.',
    bibliography: [
      'Born M. y Wolf E., Principles of Optics. Pergamon, 1979.',
      'Cabrera J. M.; López J. F. y Agulló F., Óptica Electromagnética, Fundamentos, Addison Wesley, 1993.',
      'Ditchburn R. W., Óptica. Reverté, Barcelona, 1982.',
      'Goodman J. M., Introduction to Fourier Optics, McGraw Hill, 1968.',
      'Hecht E. y Zajac A., Óptica, Addison Wesley, 2002.',
      'Jackson J. D., Electrodinámica Clásica, Alhambra, 1966.',
      'Matveev A. N., Optics, Mir Publishers Moscow, 1985.',
      'Sears Francis W., Óptica, Aguilar, 1971.',
      'Serway R., Física para ciencias e Ingeniería, tomo II, McGraw Hill, 2002.',
      'Revistas: Applied Optics, Edmund Optics, Optical Engineering, Photonics Spectra.'
    ],
  },
}