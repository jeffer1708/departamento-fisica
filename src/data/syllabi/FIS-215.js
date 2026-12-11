// Termodinámica — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Física / Termodinámica',
    description: [
      'El curso de Termodinámica se orienta principalmente a desarrollar en el estudiante la capacidad de identificar los diferentes dispositivos y procesos de transformación de la energía y su aplicación en la solución de problemas de ingeniería.',
      'A lo largo del curso, el estudiante analizará el comportamiento del estado de una sustancia, identificará los fenómenos de trabajo y calor que se presentan en un sistema termodinámico, analizará mediante modelos matemáticos aproximados el balance energético de un proceso termodinámico, y determinará la eficiencia térmica de un dispositivo de transformación de energía.'
    ],
    objectives: [
      'Desarrollar en el estudiante la capacidad de identificar los diferentes dispositivos y procesos de transformación de la energía y su aplicación en la solución de problemas de ingeniería.'
    ],
    specificObjectives: [
      'Analizar el comportamiento del estado de una sustancia.',
      'Identificar los fenómenos de trabajo y calor que se presentan en un sistema termodinámico.',
      'Analizar mediante modelos matemáticos aproximados, el balance energético de un proceso termodinámico.',
      'Determinar la eficiencia térmica de un dispositivo de transformación de energía.'
    ],
    units: [
      {
        title: 'Capítulo 1: Nociones Introductorias',
        topics: [
          '2.2.1. El sistema termodinámico y el volumen de control',
          '2.2.2. Puntos de vista macroscópico y microscópico',
          '2.2.3. Propiedades y estado de una sustancia',
          '2.2.4. Procesos y ciclos',
          '2.2.5. Densidad y Volumen específico',
          '2.2.6. Presión',
          '2.2.7. Igualdad de temperatura',
          '2.2.8. La ley cero de la Termodinámica',
          '2.2.9. Escalas de temperatura',
          '2.2.10. Escala internacional de temperatura'
        ]
      },
      {
        title: 'Capítulo 2: Propiedades de una Sustancia Pura',
        topics: [
          '2.3.1. La sustancia pura',
          '2.3.2. Fase de equilibrio vapor-líquido-sólido de una sustancia',
          '2.3.3. Propiedades independientes de una sustancia pura',
          '2.3.4. Ecuaciones de estado para la fase vapor de sustancia compresible simple',
          '2.3.5. Tablas de propiedades termodinámicas',
          '2.3.6. Superficies termodinámicas'
        ]
      },
      {
        title: 'Capítulo 3: Trabajo y Calor',
        topics: [
          '2.4.1. Definición de trabajo',
          '2.4.2. Unidades de trabajo',
          '2.4.3. Trabajo efectuado en el límite móvil de un sistema simple compresible de un proceso de cuasiequilibrio',
          '2.4.4. Formas de trabajo',
          '2.4.5. Algunas observaciones relativas al trabajo',
          '2.4.6. Definición de calor',
          '2.4.7. Unidades de calor',
          '2.4.8. Comparación entre calor y trabajo'
        ]
      },
      {
        title: 'Capítulo 4: Primera Ley de la Termodinámica',
        topics: [
          '2.5.1. La primera ley de la Termodinámica para un sistema que sigue un ciclo',
          '2.5.2. La primera ley de la Termodinámica para un sistema con cambio de estado',
          '2.5.3. Energía interna',
          '2.5.4. La primera ley como ecuación de rapidez de la transmisión de calor',
          '2.5.5. Conservación de masa y volumen de control',
          '2.5.6. La primera ley de la Termodinámica para un volumen de control',
          '2.5.7. Entalpía',
          '2.5.8. El proceso de estado estable y flujo estable',
          '2.5.9. Proceso de estado uniforme y flujo uniforme'
        ]
      },
      {
        title: 'Capítulo 5: Segunda Ley de la Termodinámica',
        topics: [
          '2.6.1. Máquinas térmicas y refrigeradores',
          '2.6.2. Segunda ley de la Termodinámica',
          '2.6.3. El proceso reversible',
          '2.6.4. Factores que convierten irreversible un proceso',
          '2.6.5. El ciclo Carnot',
          '2.6.6. La desigualdad de Clausius',
          '2.6.7. Entropía',
          '2.6.8. Cambio de entropía en procesos reversibles',
          '2.6.9. Cambio de entropía de un sistema durante un proceso irreversible',
          '2.6.10. Trabajo perdido',
          '2.6.11. Segunda ley de la Termodinámica para un volumen de control',
          '2.6.12. El proceso adiabático reversible de estado-estable, flujo estable',
          '2.6.13. Cambio de entropía en un gas ideal',
          '2.6.14. Eficiencia'
        ]
      }
    ],
    methodology: [
      'Exposiciones del profesor y realización de problemas tipo.',
      'Presentación del equipo y material gráfico.',
      'Asignación de lecturas y de temas para discusión y análisis.'
    ],
    evaluation: 'La evaluación se realizará a través de exámenes escritos, trabajos escritos y proyectos debidamente sustentados.',
    bibliography: [
      'Gordon J. Van Wylen & Richard E. Sonntag. Fundamentos de Termodinámica. Editorial Limusa. México 1988.',
      'Yunus A. Cengel & Michael A. Boles. Termodinámica. Editorial McGraw-Hill. Segunda edición. México 1994.'
    ],
  },
}