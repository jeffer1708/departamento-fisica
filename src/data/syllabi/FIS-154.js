// Tratamiento de Datos (FIS-154) — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 2,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 32, lab: 0, workshops: 0, consultation: 16, independent: 48, defense: 0 }, // Estimado para 2 créditos (96 h)
  es: {
    modality: 'Teórica',
    area: 'Física / Metodología',
    description: [
      'El curso pretende desarrollar en el estudiante la capacidad para planear, realizar y evaluar experimentos, una de las principales habilidades que debe tener el futuro Ingeniero físico.',
      'Para lo anterior, este curso aborda los principales conceptos de la estadística descriptiva, la presentación de la información obtenida a partir de un experimento, el correcto cálculo de incertidumbres y el modelamiento de los datos experimentales.',
      'Así mismo, se realiza un acercamiento a las herramientas digitales e informáticas que permiten el análisis de estos datos.'
    ],
    objectives: [
      'Proveer al estudiante de las herramientas matemáticas e informáticas suficientes para un correcto análisis y presentación de datos experimentales.',
      'Capacitar al estudiante para realizar un experimento, recolectar y analizar los datos que arroja dicho experimento y presentarlos en informes, artículos, libros y demás documentos que su formación profesional o académica así lo exija.',
      'Adquirir experiencia en el manejo de herramientas informáticas para el análisis y presentación de los datos.'
    ],
    specificObjectives: [
      // El PDF no lista objetivos específicos de forma explícita, se pueden inferir del contenido
      'Comprender los conceptos de estadística descriptiva y medidas de tendencia central y dispersión.',
      'Clasificar instrumentos de medición y calcular errores o incertidumbres.',
      'Aplicar técnicas de correlación, regresión lineal y pruebas de hipótesis (χ²) en el análisis de datos.',
      'Modelar datos experimentales mediante propagación de errores, linealización y mínimos cuadrados.',
      'Diseñar experimentos válidos aplicando el método científico y técnicas de recolección de datos.'
    ],
    units: [
      {
        title: 'Unidad 1: Estadística de la Observación',
        topics: [
          'a. Números, Magnitudes y Unidades.',
          'b. Tablas y gráficos.',
          'c. Tabla de Frecuencias y su representación gráfica.',
          'd. Medidas de tendencia central.',
          'e. Medidas de Dispersión.'
        ]
      },
      {
        title: 'Unidad 2: Instrumentos de medición y cálculos de error',
        topics: [
          'a. Clasificación de los Instrumentos de Medida.',
          'b. Cálculos de error o incertidumbre.'
        ]
      },
      {
        title: 'Unidad 3: Análisis de datos experimentales',
        topics: [
          'a. Correlación y correlación lineal.',
          'b. Regresión lineal.',
          'c. Discrepancia.',
          'd. Prueba de χ².'
        ]
      },
      {
        title: 'Unidad 4: Modelamiento de datos experimentales',
        topics: [
          'a. Propagación de errores.',
          'b. Modelo empírico. Modelo experimental y modelo teórico.',
          'c. Linealización de funciones.',
          'd. Comparación entre el modelo experimental y el modelo teórico.',
          'e. Regresión por mínimos cuadrados (uso de software).'
        ]
      },
      {
        title: 'Unidad 5: Diseño Experimental',
        topics: [
          'a. La hipótesis y la teoría en las ciencias físicas.',
          'b. El Método científico.',
          'c. Tipos de experimentos.',
          'd. Validez del experimento.',
          'e. Técnicas de recolección de datos.'
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará mediante clases teóricas y prácticas de análisis de datos.',
      'Se fomentará el uso de herramientas informáticas para el análisis y presentación de datos.',
      'Los estudiantes realizarán experimentos y analizarán los datos obtenidos.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, análisis de datos y un proyecto final.',
    bibliography: [
      'MARITINEZ BENCARDINO, Ciro. Estadística. Editorial ECOE-Ediciones.',
      'FORNASINI, Paolo. The Uncertainty in Physical Measurements. Ed. Springer.',
      'BAIRD, D. C. Experimentación, Royal Military College. Kingston, Ontario.',
      'ANGEL MIGUEL ARDILA. Física Experimental. Universidad Nacional de Colombia, Unibiblos.'
    ],
  },
}