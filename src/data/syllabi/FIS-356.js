// Procesamiento de Señales (FIS-356) — Microcurrículo, Universidad del Cauca. Fecha: 26/06/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-06-26',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Procesamiento de Señales / Ingeniería Física',
    description: [
      'El programa de la asignatura se establece con el fin de sentar las bases en el procesamiento y análisis de señales y sistemas como partes integrales de los entornos de condiciones ambientales y de laboratorio, que continuamente están generando información susceptible de entenderse para la toma informada de decisiones.',
      'El curso se orienta a los estudiantes de Ingeniería Física que ya han superado el ciclo básico y cuentan con el dominio de herramientas teóricas y experimentales para integrarlas en un dominio formal. Esto les abre las posibilidades de generar soluciones de impacto en el contexto de actuación regional y nacional debido al enfoque orientado a proyectos.',
      'La asignatura le permitirá al ingeniero físico obtener herramientas concretas para enfrentar problemas relacionados con las señales del mundo real. Específicamente se enfrentan señales variantes en el tiempo unidimensionales obtenidas de diferentes entornos y que permiten abordar problemas en diferentes áreas: científica, industrial, ambiental, médica, entre otras.',
      'Entender las metodologías abordadas en la asignatura proporciona los conocimientos, habilidades y herramientas necesarios para abordar problemas relacionados con las señales del entorno en constante cambio. Esto contribuye al perfil y desempeño del egresado al prepararlo para trabajar en diversas áreas de la ingeniería, promover la innovación y la resolución de problemas complejos, y avanzar en el desarrollo de tecnologías y sistemas de vanguardia.'
    ],
    objectives: [
      'Sentar las bases en el procesamiento y análisis de señales y sistemas como partes integrales de los entornos de condiciones ambientales y de laboratorio.',
      'Proporcionar al ingeniero físico herramientas concretas para enfrentar problemas relacionados con las señales del mundo real.',
      'Desarrollar habilidades para abordar problemas en diferentes áreas: científica, industrial, ambiental, médica, entre otras.',
      'Promover la innovación y la resolución de problemas complejos en el desarrollo de tecnologías y sistemas de vanguardia.'
    ],
    specificObjectives: [
      'Comprender la clasificación de señales y la diferencia entre señales continuas y discretas.',
      'Analizar el muestreo y reconstrucción de señales, incluyendo cuantificación y teorema de Nyquist.',
      'Estudiar el ruido, su modelado y medida.',
      'Aplicar el análisis espectral: Fourier continuo y discreto (FT/DFT/FFT).',
      'Implementar filtrado en el espacio de Fourier y diseño de filtros FIR/IIR.',
      'Comprender la Transformada Z, cepstrales y wavelets 1D.',
      'Aplicar modelos y procesos estocásticos en la representación de señales.',
      'Realizar extracción y selección de características en diferentes espacios.',
      'Implementar técnicas de reconocimiento de patrones (sistemas supervisados y no supervisados, redes neuronales, árboles de decisión).',
      'Desarrollar un proyecto final integrador.'
    ],
    units: [
      {
        title: 'Contenido del Curso',
        topics: [
          '1. Introducción y aplicaciones (2 h)',
          '2. Clasificación de señales (2 h)',
          '3. Señales y sistemas (2 h)',
          '4. Señales continuas y discretas (2 h)',
          '5. Muestreo y reconstrucción (2 h)',
          '6. Adquisición de señales: cuantificación y teorema de Nyquist (4 h)',
          '7. Ruido, modelado y su medida (2 h)',
          '8. Jerarquía de la Información (2 h)',
          '9. Análisis espectral: Espacio de Fourier continuo y discreto (FT/DFT/FFT) (6 h)',
          '10. Filtrado en el espacio de Fourier (2 h)',
          '11. Señales sintéticas y señales reales: tratamiento del ruido y atenuación (2 h)',
          '12. Transformada Z (4 h)',
          '13. Cepstrales (2 h)',
          '14. Wavelets 1D (2 h)',
          '15. Diseño de filtros (FIR/IIR) (4 h)',
          '16. Modelos y procesos estocásticos. Representación de señales (4 h)',
          '17. Ventaneo (2 h)',
          '18. Temas especiales: Acelerómetros/Magnetómetros/GPS/Móviles (2 h)',
          '19. Extracción de características en el espacio directo (2 h)',
          '20. Temas especiales: Señales biopotenciales ECG/EEG/EMG (2 h)',
          '21. Extracción de características en espacios alternativos (2 h)',
          '22. Selección de características (2 h)',
          '23. Temas especiales: Audio/Sismología/Series ambientales (2 h)',
          '24. Reconocimiento de patrones: sistemas supervisados y no supervisados (2 h)',
          '25. Reconocimiento de patrones con redes neuronales (2 h)',
          '26. Reconocimiento de patrones con árboles de decisión (2 h)',
          '27. Proyecto Final'
        ]
      }
    ],
    methodology: [
      'Clases teóricas y prácticas para la exposición de los conceptos y la resolución de problemas.',
      'Desarrollo de proyectos aplicados al procesamiento de señales reales.',
      'Uso de herramientas computacionales para el análisis y procesamiento de señales.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, proyectos y el proyecto final.',
    bibliography: [
      'Proakis, John G., and Dmitris K. Manolakis. Digital Signal Processing. 4th ed. Upper Saddle River, NJ: Prentice Hall, 2006.',
      'Oppenheim, Alan V., Ronald W. Schafer, and John R. Buck. Discrete-Time Signal Processing. 2nd ed. Upper Saddle River, NJ: Prentice Hall, 1999.',
      'Rupin, Florence, Jordi Inglada and Jean-Marie Nicolas. Digital Signal and Image Processing: Remote Sensing Imagery. USA: John Wiley & Sons, Inc., 2014.',
      'Giannakopoulos, Theodoros and Aggelos Pikrakis. Introduction to Audio Analysis. A MATLAB Approach. Academic Press. 2014.',
      'Hayes, Monson. Statistical Signal Processing and Modeling. Wiley, ISBN 978-0471594314. 1ra Edición, 1996.'
    ],
  },
}