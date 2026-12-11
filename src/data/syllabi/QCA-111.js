// Química General (QCA-111) — Microcurrículo, Universidad del Cauca. Última edición: 07/12/2015.
export default {
  hoursPerWeek: 4,
  lastEdit: '2015-12-07',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 }, // Total: 192 horas
  es: {
    modality: 'Teórica',
    area: 'Química',
    description: [
      'En el conocimiento universal, fundamento y razón de ser de la Universidad, las ciencias básicas constituyen el pilar sobre el cual se sustenta la vida del hombre contemporáneo. Los principios generales de toda ciencia aportan el conocimiento básico para adentrarse en estudios de mayor profundidad.',
      'La química general proporciona al estudiante estos principios básicos con los cuales puede adentrarse en el conocimiento de áreas de mayor complejidad y especificidad.'
    ],
    objectives: [
      'Transmitir al estudiante los conocimientos básicos referentes a la estructura, composición y comportamiento de la materia, requeridos para la comprensión y entendimiento de conceptos de mayor nivel de complejidad en la misma disciplina o en disciplinas relacionadas.'
    ],
    specificObjectives: [
      // El PDF no incluye objetivos específicos, se deja vacío o se pueden inferir de las unidades
    ],
    units: [
      {
        title: 'Unidad 1. Conceptos generales (10 h)',
        topics: [
          'Definición, historia de la ciencia y sus métodos.',
          'Sistema internacional de unidades, otros sistemas de uso común.',
          'Materia y energía, clases de la materia.',
          'Microestructura de la materia.',
          'Energía, calor y temperatura, unidades y escalas.'
        ]
      },
      {
        title: 'Unidad 2. El átomo (10 h)',
        topics: [
          'Evolución de los modelos atómicos.',
          'Partículas atómicas, masa y número atómico.',
          'Elementos e isótopos.',
          'Modelo atómico contemporáneo, números cuánticos.',
          'Principio de aufbau, principio de Pauli, Reglas de Hund.',
          'Distribución electrónica.',
          'Periodicidad, tendencias periódicas en química.',
          'Radio atómico, potencial de ionización, afinidad electrónica, electronegatividad, estados de oxidación.'
        ]
      },
      {
        title: 'Unidad 3. Enlace Químico (10 h)',
        topics: [
          'Enlace iónico, enlace covalente, enlace metálico.',
          'Polaridad de los enlaces.',
          'Fórmulas químicas, fórmula condensada y estructural.',
          'Estructuras de Lewis.',
          'Fórmula mínima y molecular.',
          'Nomenclatura de compuestos binarios, ácidos, bases y óxidos.'
        ]
      },
      {
        title: 'Unidad 4. Estequiometría y estados de la materia (20 h)',
        topics: [
          'Concepto de mol.',
          'Reacciones y ecuaciones químicas, tipos de reacciones.',
          'Balance de ecuaciones químicas.',
          'Porcentaje de rendimiento, reactivo límite, porcentaje de pureza.',
          'Capacidad calorífica y calor específico.',
          'Cambios de estado: el estado sólido, propiedades y estructura, tipos de sólidos.',
          'El estado líquido, propiedades, tensión superficial, presión de vapor, viscosidad.',
          'El estado gaseoso, generalidades, leyes de los gases, comportamiento ideal, teoría cinético molecular.',
          'Estequiometría de reacciones con gases.'
        ]
      },
      {
        title: 'Unidad 5. Soluciones (8 h)',
        topics: [
          'Mezclas, solubilidad, tipos de soluciones.',
          'Propiedades coligativas de las soluciones.',
          'Concentración y solubilidad.',
          'pH de las soluciones.',
          'Diagramas de fase de soluciones.'
        ]
      },
      {
        title: 'Unidad 6. Equilibrio Químico (6 h)',
        topics: [
          'Ley del equilibrio químico, constante de equilibrio.',
          'Principio de Le Chatelier.',
          'Equilibrio iónico.',
          'Equilibrio de ácidos y bases débiles.'
        ]
      }
    ],
    methodology: [
      'El desarrollo de esta materia se llevará a cabo a través de actividades de docencia directa.',
      'Adicionalmente, los estudiantes contarán con horas de consulta al profesor y realizarán un trabajo independiente orientado por su docente.',
      'Se entregarán periódicamente preguntas y problemas de cada unidad para que el estudiante los analice y los resuelva.',
      'Se orientará sobre las dificultades presentadas en el desarrollo de los temas y se estimulará la consulta estudiantil para asesorar sobre dudas, intereses o dificultades.'
    ],
    evaluation: 'La evaluación se realizará de la siguiente manera: Primer parcial 35%, Segundo parcial 35%, Examen final 30%.',
    bibliography: [
      'Chang Raymond. Química 6 ed. México. McGraw-Hill 1992.',
      'Ebbing DD. Química General 5 ed. México. McGraw-Hill 1997.',
      'Ander P. Y Sonnesa A. Principios de química, introducción a los conceptos básicos. México. Limusa, Wiley. 1994.',
      'Burns R. Fundamentos de Química 2 ed. México. Prentice Hall. 1995.'
    ],
  },
}