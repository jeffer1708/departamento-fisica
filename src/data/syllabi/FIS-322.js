// Ciencia de Materiales — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Ciencia de Materiales / Física Aplicada',
    description: [
      'El curso de Ciencia de Materiales proporciona al estudiante los fundamentos necesarios para comprender la relación entre la estructura, el procesamiento y las propiedades de los materiales. Se abordan desde los conceptos básicos de estructura atómica, enlace químico y cristalografía, hasta el estudio de las imperfecciones en sólidos y su influencia en el comportamiento de los materiales.',
      'A lo largo del curso, el estudiante analizará la importancia de los materiales en la sociedad, su clasificación (metales, cerámicas, polímeros, semiconductores, superconductores, biomateriales y nanomateriales), y los principios que rigen su diseño y selección para aplicaciones de ingeniería.'
    ],
    objectives: [
      'Comprender la relación estructura-procesamiento-propiedades de los materiales.',
      'Clasificar los diferentes tipos de materiales y sus aplicaciones.',
      'Analizar la estructura atómica y la tabla periódica como base para entender el enlace químico.',
      'Estudiar los fundamentos de cristalografía y las estructuras cristalinas de metales y cerámicos.',
      'Identificar las imperfecciones en sólidos y su influencia en las propiedades de los materiales.'
    ],
    specificObjectives: [
      'Comprender la importancia de los materiales y su influencia en la sociedad.',
      'Analizar la estructura atómica y los modelos atómicos históricos.',
      'Aplicar los conceptos de periodicidad química y tabla periódica.',
      'Comprender los diferentes tipos de enlace químico y su relación con las propiedades de los materiales.',
      'Estudiar la estructura cristalina y las redes de Bravais.',
      'Analizar las imperfecciones en sólidos (puntuales, lineales, planares y volumétricas).'
    ],
    units: [
      {
        title: '1. Motivación (3 horas)',
        topics: [
          '1.1 Importancia de los materiales y su influencia en la sociedad',
          '1.2 Perspectiva histórica',
          '1.3 Clasificación de los materiales: metales, cerámicas y vidrios, polímeros, materiales avanzados (semiconductores, superconductores, biomateriales)',
          '1.4 Búsqueda de nuevos materiales',
          '1.5 Nanomateriales y su potencialidad en sociedades sostenibles',
          '1.6 Necesidad de materiales modernos amigables con el medio ambiente',
          '1.7 Ciencia e Ingeniería de materiales',
          '1.8 Relación estructura-procesamiento-propiedades',
          '1.9 Diseño y selección de materiales',
          '1.10 Tema de interés: energía ambiental (energy harvesting)',
          '1.11 Problemas'
        ]
      },
      {
        title: '2. Estructura Atómica (3 horas)',
        topics: [
          '2.1 Perspectiva histórica',
          '2.2 Naturaleza ondulatoria de la luz',
          '2.3 Espectros de emisión y absorción',
          '2.4 Experimento de Kirchoff-Bunsen',
          '2.5 La fórmula de Balmer',
          '2.6 La propuesta de Rydberg',
          '2.7 Espectro del hidrógeno',
          '2.8 Descubrimiento del electrón',
          '2.9 Experimento de Millikan',
          '2.10 El efecto Zeeman',
          '2.11 Radiación de cuerpo negro',
          '2.12 La fórmula de Wien',
          '2.13 Planck y la cuantización de la energía',
          '2.14 El modelo Kelvin Thomson',
          '2.15 El concepto de fotón',
          '2.16 El experimento de Geiger y Marsden: Modelo atómico de Rutherford',
          '2.17 El modelo de Bohr',
          '2.18 Las órbitas elípticas de Sommerfeld y las reglas de cuantización',
          '2.19 El modelo inicial de Bohr para átomos con más de un electrón',
          '2.20 La Ley de Moseley y el modelo de Bohr',
          '2.21 El espectro de los metales alcalinos',
          '2.22 De nuevo el efecto Zeeman',
          '2.23 Proposición de Landé y cuantización',
          '2.24 Descubrimiento del protón',
          '2.25 El principio de construcción de Bohr y la corrección de Stoner',
          '2.26 La hipótesis de De Broglie',
          '2.27 Principio de exclusión de Pauli',
          '2.28 Goudsmith y Uhlenbeck: el espín electrónico y los números cuánticos',
          '2.29 Evidencias experimentales del comportamiento ondulatorio del electrón',
          '2.30 Schrödinger y Heisenberg: La función de onda electrónica',
          '2.31 Descubrimiento del neutrón',
          '2.32 La ecuación de Schrödinger y los números cuánticos',
          '2.33 Significado físico de los números cuánticos',
          '2.34 Configuración electrónica',
          '2.35 Reglas de Hund',
          '2.36 Problemas'
        ]
      },
      {
        title: '3. La Tabla Periódica (6 horas)',
        topics: [
          '3.1 Perspectiva histórica',
          '3.2 La tabla periódica',
          '3.3 Periodicidad de algunos parámetros atómicos',
          '3.4 Polarizabilidad',
          '3.5 Tendencias generales de conjuntos de elementos de la tabla periódica',
          '3.6 Propiedades características de los grupos de la tabla periódica',
          '3.7 Problemas'
        ]
      },
      {
        title: '4. El Enlace Químico y Enlaces en Sólidos',
        topics: [
          '4.1 Introducción',
          '4.2 Enlaces interatómicos (covalente, metálico)',
          '4.3 Enlace iónico',
          '4.4 Enlaces intermoleculares',
          '4.5 Energía de enlace y espaciamiento interatómico',
          '4.6 Problemas'
        ]
      },
      {
        title: '5. Orden de Corto y Largo Alcance: Fundamentos de Cristalografía',
        topics: [
          '5.1 Estados de agregación de la materia (fases)',
          '5.2 Atracciones débiles',
          '5.3 Atracciones fuertes',
          '5.4 La organización atómica',
          '5.5 Sólidos amorfos y semicristalinos',
          '5.6 Sólidos cristalinos',
          '5.7 Redes y celdas unitarias',
          '5.8 La estructura cristalina',
          '5.9 Los siete sistemas cristalinos y las catorce redes de Bravais',
          '5.10 Posiciones, direcciones y planos cristalográficos',
          '5.11 El tensor métrico',
          '5.12 Problemas'
        ]
      },
      {
        title: '6. Estructura Cristalina en Materiales',
        topics: [
          '6.1 Introducción',
          '6.2 Estructura cristalina de los materiales metálicos',
          '6.3 Cálculo de la densidad',
          '6.4 Densidades atómicas lineal y planar',
          '6.5 Estructura cristalina de los materiales cerámicos',
          '6.6 Carbono (diamante, grafito, fullerenos)',
          '6.7 Cerámicos de ingeniería',
          '6.8 Problemas'
        ]
      },
      {
        title: '7. Imperfecciones en Sólidos',
        topics: [
          '7.1 Introducción',
          '7.2 Defectos puntuales y su concentración',
          '7.3 Impurezas en sólidos',
          '7.4 Producción térmica de defectos puntuales',
          '7.5 Defectos puntuales y difusión de estado sólido',
          '7.6 Imperfecciones unidimensionales (dislocaciones)',
          '7.7 Defectos planares – imperfección bidimensional',
          '7.8 Defectos de volumen',
          '7.9 Sólidos no cristalinos – imperfección tridimensional',
          '7.10 Problemas'
        ]
      }
    ],
    methodology: [
      'Clases teóricas para la exposición de los conceptos fundamentales de la ciencia de materiales.',
      'Resolución de problemas y análisis de casos aplicados.',
      'Uso de bibliografía especializada y recursos en línea.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, exámenes y problemas aplicados.',
    bibliography: [
      'Acero, M. C.; Esteve, J. Energía ambiental (energy harvesting).',
      'Acosta, V.; Cowan, C. L.; Graham, B. J. Curso de Física Moderna. Oxford University Press, México, 2000.',
      'Askeland, D. R.; Fulay, P. P.; Wright, W. J. The Science and Engineering of Materials, 6ª edición. Cengage Learning, U.S.A., 2011.',
      'Atkins, P. W. Química Inorgánica. McGraw-Hill Editores/Interamericana de México, 2008.',
      'Azaroff, L. V. Elements of X-ray Crystallography. McGraw-Hill, 1968.',
      'Barrett, J. Atomic Structure and Periodicity. The Royal Society of Chemistry, Cambridge, UK, 2002.',
      'Briceño, C. O. Química. Santafé de Bogotá, Educativa, 1993.',
      'Callister, W. D.; Rethwisch, D. G. Fundamentals of Materials Science and Engineering: An Integrated Approach, 4ª edición. John Wiley & Sons, Inc., 2012.',
      'Cruz-Garritz, D.; Chamizo, J. A.; Garritz, A. Estructura Atómica: Un Enfoque Químico. Fondo Educativo Interamericano, S.A., México, 1986.',
      'Gray, H. Electrones y Enlaces Químicos. Editorial Reverté, S.A., 1978.',
      'Hosford, W. F. Materials Science: An Intermediate Text. Cambridge University Press, 1st edition, 2006.',
      'Manning, P. Chemical Bonds. Chelsea House Publishers, U.S., 2009.',
      'Rivera Peña, Y. Ciencia de los Materiales. Universidad Veracruzana, 2017.',
      'Schakelford, J. F. Introduction to Materials Science for Engineers, 7a edición. Pearson, Prentice Hall, 2009.',
      'Shida, T. Chemical Physics - A Fundamental Quantum-Mechanical Picture. Springer-Verlag Berlin Heidelberg, 2004.',
      'Smart, L.; Moore, E. Química del Estado Sólido – Una Introducción. Addison-Wesley Iberoamericana España, S.A., 1996.',
      'Smith, W. F.; Hashemi, J. Fundamentos de la Ciencia e Ingeniería de Materiales, 4ª edición. McGraw-Hill, España, 2000.',
      'Yet-Ming, C.; Birnie, V.; Kingery, W. D. Physical Ceramics: Principles for Ceramic Science and Engineering. Wiley, 1996.'
    ],
  },
}