// Introducción a la Física de Partículas — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4, // Ajusta si tienes el dato exacto
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Teoría', // Asumo teórica por el contenido
    area: 'Física',
    description: [
      'El propósito de esta disciplina electiva es proporcionar a los estudiantes de física o áreas afines un material introductorio a la física de partículas elementales. Aquí, se ofrece un panorama general sobre la física de partículas y el material del curso servirá como base para la iniciación en temas más avanzados en física de altas energías tal como el modelo estándar y sus extensiones, en el estudio de la física de astropartículas y cosmología, así como en la física e ingeniería de aceleradores.'
    ],
    objectives: [
      'Introducir y profundizar en el uso de los diagramas de Feynman en la descripción de diferentes tipos de interacciones de la naturaleza.',
      'Aprender y reconocer la importancia de las simetrías de las teorías gauge, en la descripción de las diferentes interacciones físicas.'
    ],
    specificObjectives: [
      'Comprender el significado e importancia de las simetrías en física de altas energías.',
      'Clasificar los diferentes campos cuánticos y las partículas elementales.',
      'Introducción a través de los grupos de simetría a la estructura básica del Modelo Estándar de partículas elementales.',
      'Aprender a realizar cálculos a primer orden o nivel árbol.',
      'Aprender a integrar el espacio de fase en procesos básicos de dispersión y decaimientos.'
    ],
    units: [
      {
        title: '1. Introducción a la Física de Partículas Elementales',
        topics: [
          '1.1 Constituyentes elementales. ¿Qué es un campo? ¿Qué son las partículas?',
          '1.2 Las cuatro fuerzas fundamentales de la naturaleza.',
          '1.3 Rayos cósmicos.',
          '1.4 Unidades naturales.'
        ]
      },
      {
        title: '2. Cinemática Relativista',
        topics: [
          '2.1 Transformaciones de Lorentz.',
          '2.2 Variables cinemáticas invariantes.',
          '2.3 Sistemas de referencia.',
          '2.4 Cinemática de la colisión 2 a 2.',
          '2.5 Desintegraciones.'
        ]
      },
      {
        title: '3. Simetrías y leyes de conservación',
        topics: [
          '3.1 Conservación de la carga.',
          '3.2 Número leptónico.',
          '3.3 Número bariónico.',
          '3.4 Isospín.',
          '3.5 Conjugación de la carga.',
          '3.6 Simetría CP.',
          '3.7 Inversión temporal.',
          '3.8 Teorema CPT.'
        ]
      },
      {
        title: '4. Repaso de la teoría de grupos en física de partículas',
        topics: [
          '4.1 Definición de un Grupo.',
          '4.2 Grupos de acción.',
          '4.3 Representaciones.',
          '4.4 Grupos de Lie.'
        ]
      },
      {
        title: '5. Hadrones y el modelo de quarks',
        topics: [
          '5.1 Partículas extrañas.',
          '5.2 El camino óctuple.',
          '5.3 El modelo de quarks.',
          '5.4 Masas y momentos magnéticos de los hadrones.'
        ]
      },
      {
        title: '6. Ecuaciones dinámicas de las partículas elementales',
        topics: [
          '6.1 Ecuación de Klein-Gordon, Lagrangiano de campo escalar.',
          '6.2 Ecuación de Dirac, Lagrangiano de campo espinorial.',
          '6.3 Lagrangiano de campo vectorial.',
          '6.3.1 Ingredientes necesarios de la electrodinámica cuántica QED. Invarianza de gauge U(1).',
          '6.3.2 Derivada covariante.',
          '6.4 Campos clásicos y campos cuánticos.'
        ]
      },
      {
        title: '7. Descripción de colisiones (Scattering)',
        topics: [
          '7.1 Tiempo de vida.',
          '7.2 Resonancias.',
          '7.3 Espacio de fase.',
          '7.4 Sección eficaz.',
          '7.5 Decaimiento y dispersión para dos cuerpos.'
        ]
      },
      {
        title: '8. Reglas de Feynman a través de diferentes teorías',
        topics: [
          '8.1 La interacción como un intercambio de partículas.',
          '8.2 Reglas de Feynman.',
          '8.3 Decaimiento y dispersión en una teoría de juguete.',
          '8.4 Reglas de Feynman de la electrodinámica cuántica.',
          '8.4.1 Dispersión de MØller.',
          '8.4.2 Dispersión Bhabha.',
          '8.5 Hacia el modelo estándar y más allá.'
        ]
      }
    ],
    methodology: [
      'Se realizan clases expositivas y participativas.',
      'Se dejan listas de ejercicios y ayudantías extra clases cada cierto tiempo.'
    ],
    evaluation: 'El criterio de evaluación será a través de las listas de ejercicios, participación en las clases así como en las ayudantías. De manera opcional se contempla un examen al final del curso sobre los conceptos desarrollados.',
    bibliography: [
      'Griffiths, David J. Introduction to Elementary Particles, 2nd version, 2008. (Texto principal)',
      'Thomson, Mark. Modern Particle Physics. University of Cambridge.',
      'Pal, Palash B. An introductory course on particle physics, CRC Press, 2015.',
      'Halzen, F. y Martin, A.D. Quarks and leptons, John Wiley and Sons, 1984.',
      'Perkins, D. H. Introduction to High Energy Physics, Addison-Wesley, 4th Ed, 2000.',
      'Lahiri, Amitabha y Pal, Palash B. A First Book of Quantum Field Theory Second Edition. Alpha Science International Ltd. Harrow, U.K.',
      'Datos y documentos brindados en: pdg.lbl.gov/index.html'
    ],
  },
}