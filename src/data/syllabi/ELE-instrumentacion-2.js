// Energía Solar Térmica — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Total: 144 horas
  es: {
    modality: 'Teórica',
    area: 'Energías Renovables / Física Aplicada',
    description: [
      'Este curso está enfocado en el estudio introductorio de los sistemas de conversión de energía solar térmica. Con este curso se pretende dar una formación básica en el campo del diseño e implementación de estos sistemas.',
      'Teniendo en cuenta que en la actualidad cada vez es mayor la necesidad de utilizar métodos más limpios de producción de energía, la energía solar térmica se constituye en un tópico de gran importancia en la formación de profesionales en diferentes ingenierías, incluyendo en estas a la ingeniería Física.'
    ],
    objectives: [
      'Conocer el desarrollo de la energía solar como parte del panorama energético actual, sus principales características y las posibilidades de gestión en nuestro entorno.'
    ],
    specificObjectives: [
      'Analizar los aspectos más relevantes del panorama energético actual.',
      'Definir, describir y analizar los aspectos más importantes que caracterizan la energía solar térmica.',
      'Diseñar sistemas de conversión energética a partir de energía solar térmica, que permitan llevar a la práctica proyectos de desarrollo en esta área.'
    ],
    units: [
      {
        title: 'Capítulo 1: Introducción a la Energía Solar Térmica',
        topics: [
          'Energías renovables.',
          'Soluciones de energías renovables.',
          'El Sol como recurso energético.',
          'Mecanismos de transferencia de calor: conducción, convección y radiación.'
        ]
      },
      {
        title: 'Capítulo 2: Aspectos sobre Radiación Solar',
        topics: [
          'Relación geométrica Tierra-Sol.',
          'Distancia Tierra-Sol.',
          'Trayectoria aparente del Sol.',
          'Sistema de coordenadas de posicionamiento.',
          'Posición del Sol con respecto a una superficie horizontal.',
          'Posición del Sol con respecto a una superficie inclinada.',
          'Ecuación del Tiempo.',
          'Estructura del Sol.',
          'Radiación Electromagnética.',
          'Distribución espectral solar.',
          'Constante solar.',
          'Radiación solar extraterrestre.',
          'Radiación solar terrestre.',
          'Medición de la radiación solar terrestre.',
          'Irradiación terrestre sobre colectores inclinados: irradiación instantánea y por hora; irradiación diaria promedio mensual.'
        ]
      },
      {
        title: 'Capítulo 3: Sistemas de Energía Solar Térmica',
        topics: [
          'Sistemas de Aprovechamiento Térmico de la Energía Solar:',
          'Aprovechamiento pasivo: sistema de iluminación; sistemas de captación; sistemas de refrigeración.',
          'Aprovechamiento activo: sistemas de baja, media y alta temperatura.',
          'Colectores Solares:',
          'Colectores solares planos.',
          'Eficiencia de colectores solares.',
          'Colectores de tubo de vacío.',
          'Colectores cilíndrico-parabólicos.',
          'Heliostatos.',
          'Montaje y conexión de colectores.',
          'Fluido de trabajo o fluido caloportador.'
        ]
      },
      {
        title: 'Capítulo 4: Aplicaciones de la Energía Solar Térmica',
        topics: [
          'Instalaciones de Agua Caliente Sanitaria (ACS):',
          'Componentes de las instalaciones.',
          'Configuraciones básicas.',
          'Cálculos de instalación.',
          'Mantenimiento.',
          'Costos y presupuesto.',
          'ACS para viviendas unifamiliares y para comunidades.',
          'Otras aplicaciones:',
          'Sistemas de calefacción.',
          'Sistemas de refrigeración por absorción.',
          'Climatización de piscinas.',
          'Procesos industriales.'
        ]
      }
    ],
    methodology: [
      'El curso se desarrollará mediante la utilización de una técnica expositiva por parte del profesor, estudio independiente y trabajo en grupo por parte de los estudiantes.'
    ],
    evaluation: 'La evaluación se realizará a través de exámenes escritos, trabajos escritos y proyectos debidamente sustentados.',
    bibliography: [
      'Miguel Ángel Sánchez Maza. Energía Solar Térmica. Limusa, 2008.',
      'John A. Duffie and William A. Beckman. Solar Engineering of Thermal Processes. John Wiley & Sons, Inc. 2013.',
      'Robert Foster, Majid Ghassemi, and Alma Cota. SOLAR ENERGY Renewable Energy and the Environment. CRC Press, 2010.'
    ],
  },
}