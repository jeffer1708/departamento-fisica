// Laboratorio de Física de Bajas Temperaturas Edgar Holguin (FISBATEM) — Guía 1: Evaporación térmica y método de 4 puntas.
export default {
  hoursPerWeek: 4, // Estimado, ajusta según el plan de estudios
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 0, lab: 64, workshops: 0, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Práctica', 
    area: 'Física Aplicada / Laboratorio',
    description: [
      'Esta guía de laboratorio tiene como propósito introducir al estudiante en las técnicas de deposición física de vapor (PVD), específicamente en el proceso de evaporación térmica para la fabricación de películas delgadas de indio (In). Se exploran los componentes básicos de un equipo de vacío, los parámetros de deposición y la importancia del vacío en procesos de fabricación de materiales no convencionales.',
      'Adicionalmente, se aborda la caracterización eléctrica de los recubrimientos obtenidos. Se emplea el método de dos puntas con multímetro y el método de cuatro puntas (4W) para medir la resistencia eléctrica, comprendiendo conceptos clave como resistividad, conductividad, ley de Ohm y el modelo de Drude desde una perspectiva clásica y cuántica.',
      'Finalmente, se introduce la técnica de Van Der Paw para la medición de resistividad en películas delgadas de geometría arbitraria, permitiendo al estudiante aplicar herramientas matemáticas y experimentales para evaluar la calidad de los materiales depositados.'
    ],
    objectives: [
      'Conocer los componentes básicos de un equipo de evaporación térmica.',
      'Fabricar recubrimientos de indio (In) bajo parámetros de deposición determinados, siguiendo los pasos básicos para el manejo del equipo de evaporación térmica.',
      'Medir la resistencia eléctrica de los recubrimientos con un multímetro (método de dos puntas), y mediante fuentes de voltaje y corriente (método de 4 puntas).'
    ],
    specificObjectives: [
      'Comprender la importancia del vacío en procesos PVD y su relación con el camino libre medio.',
      'Identificar los riesgos y precauciones en el manejo de cámaras de vacío, cazueletas de wolframio y sustratos.',
      'Aplicar la ley de Ohm y las ecuaciones de resistividad para el cálculo de propiedades eléctricas en películas delgadas.',
      'Analizar las ventajas del método de cuatro puntas sobre el de dos puntas para muestras de baja resistencia.',
      'Utilizar la técnica de Van Der Paw y la función trascendental para determinar la resistividad en muestras planas.'
    ],
    units: [
      {
        title: '1. Proceso de Evaporación Térmica',
        topics: [
          'Descontaminación de la cámara de vacío (bombas de paletas y turbomolecular).',
          'Deposición de indio: uso de cazueleta de wolframio y corriente de 1 a 30 A.',
          'Presurización de la cámara de vacío.',
          'Relación entre presión, punto de fusión y camino libre medio.'
        ]
      },
      {
        title: '2. Resistencia Eléctrica y Método de Cuatro Puntas (4W)',
        topics: [
          'Conceptos de resistencia, resistividad y conductividad (Ecuaciones 1, 2 y 3).',
          'Modelo clásico de Drude y perspectiva cuántica.',
          'Técnica de medición de dos puntas (Ley de Ohm, Ecuación 8).',
          'Técnica de medición de cuatro puntas (Ecuación 9 y 10).',
          'Ventajas del método de 4 puntas (evita resistencias de contacto y modulación).',
          'Medición de resistencia en láminas (Ecuación 11 y 12).'
        ]
      },
      {
        title: '3. Técnica de Van Der Paw',
        topics: [
          'Condiciones para la medición (forma plana, espesor uniforme, homogéneo e isotrópico).',
          'Configuraciones de medición (Figura 7).',
          'Cálculo del factor f(R>/R<) mediante la función trascendental (Ecuación 15).',
          'Cálculo de la resistividad promedio (Ecuaciones 13 y 14).'
        ]
      },
      {
        title: '4. Procedimiento Experimental',
        topics: [
          'Precauciones generales: manejo de cazueleta, uso de EPP (bata, guantes, tapabocas).',
          'Preparación de sustratos (baquelita sin cobre, limpieza ultrasónica con acetona, secado).',
          'Montaje en cámara: adhesión de sustratos, revisión de continuidad, pesaje de indio (150-200 mg).',
          'Ejecución: sellado, vacío (4-6 x 10⁻⁴ mbar), encendido de fuente (escala 5, 50-56 s).',
          'Presurización y almacenamiento de muestras.'
        ]
      }
    ],
    methodology: [
      'El desarrollo de esta práctica se llevará a cabo de manera presencial en el laboratorio FISBATEM.',
      'Se realizará una explicación teórica previa sobre el equipo de evaporación térmica y las técnicas de medición eléctrica.',
      'Los estudiantes trabajarán en grupos para la preparación de sustratos, deposición de indio y toma de medidas eléctricas.',
      'Se fomentará el registro riguroso de los parámetros de deposición (presión, potencia, tiempo, flujo de agua) y las observaciones de las muestras.'
    ],
    evaluation: 'La evaluación se realizará mediante la entrega de un informe de laboratorio que incluya: la tabla de parámetros de evaporación completada, las fotografías del proceso, los cálculos de resistividad por los métodos de 2 puntas, 4 puntas y Van Der Paw, y un análisis de los resultados obtenidos.',
    bibliography: [
      'Guía de laboratorio FISBATEM - Universidad del Cauca.',
      'Sears Zemansky. Física Universitaria.',
      'Kittel, C. Introduction to Solid State Physics.',
      'Material de referencia sobre técnicas de caracterización eléctrica y efecto Hall Cuántico (Seminario).'
    ],
  },
}