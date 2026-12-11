// Para agregar uno, copia un bloque profesor({ ... }) y usa un id distinto.
// foto: nombre del archivo en src/assets/images/profesores/ (por ejemplo 'ana-perez.jpg'), o null.
// oficina y lineaInvestigacion: escribe { es: '...', en: '...' }; si no los pones, dicen "Por completar".
// correo: null si no se conoce (la ficha muestra una raya).

const consultarCvlac = { es: 'Consultar en el CvLAC', en: 'See CvLAC' }   // ← agrégala
const porCompletar = { es: 'Por completar', en: 'To be completed' }
const nivel = (es, en) => ({ es, en })
const cvlac = (codigo) =>
  `https://scienti.minciencias.gov.co/cvlac/visualizador/generarCurriculoCv.do?cod_rh=${codigo}`

const profesor = (datos) => ({
  foto: null,
  nombre: 'Nombre del profesor',
  nivelEstudios: porCompletar,
  correo: null,
  oficina: porCompletar,
  lineaInvestigacion: consultarCvlac,
  cvlac: null,
  ...datos,
})

export const PROFESORES = [

  profesor({
    id: 2,
    foto: 'eche.jpeg',
    oficina: { es: 'Jefatura de Departamento', en: 'Department Head Office' },
    nombre: 'Luis Fernando Echeverri E.',

    correo: 'lfecheverry@unicauca.edu.co',
    nivelEstudios: nivel('Magíster en Ciencias Físicas', 'MSc in Physical Sciences'),
    cvlac: cvlac('0000408018'),
    cargo: { es: 'Jefe de departamento', en: 'Department head' },
  }),

  profesor({
    id: 3,
    foto: 'rubiel.jpg',
    oficina: { es: '202', en: '202' },
    nombre: 'Rubiel Vargas Cañas',
    correo: 'rubiel@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ingeniería Biomédica', 'PhD in Biomedical Engineering'),
    cvlac: cvlac('0000411914'),
    oficina: '212',
    lineaInvestigacion: [
      { es: 'Ingeniería Biomédica', en: 'Biomedical Engineering' },
      { es: 'Instrumentación y control', en: 'Instrumentation and Control' },
      { es: 'Procesamiento digital de señales e imágenes', en: 'Digital Signal and Image Processing' },
      { es: 'Aplicaciones de aprendizaje colaborativo', en: 'Collaborative Learning Applications' },
      { es: 'Inteligencia Artificial y Minería de Datos', en: 'Artificial Intelligence and Data Mining' },
    ],
  }),
  profesor({
    id: 4,
    foto: 'gilberto.jpg',
    oficina: { es: 'FISBATEM', en: 'FISBATEM' },
    nombre: 'Gilberto Maria Bolaños Pantoja',
    correo: 'gbolanos@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Física', 'PhD in Physics'),
    cvlac: cvlac('0000002712'),
    lineaInvestigacion: [
      {
        es: 'Fabricación y Caracterización de Materiales Superconductores de Alta Temperatura Crítica',
        en: 'Fabrication and Characterization of High Critical Temperature Superconducting Materials',
      },
      {
        es: 'Fotoconductividad en Materiales Semiconductores',
        en: 'Photoconductivity in Semiconductor Materials',
      },
      {
        es: 'Fabricación y Caracterización de Películas Gruesas con Materiales Superconductores de Alta Temperatura Crítica',
        en: 'Fabrication and Characterization of Thick Films with High Critical Temperature Superconducting Materials',
      },
      {
        es: 'Fabricación de Multicapas y Recubrimientos Duros',
        en: 'Fabrication of Multilayers and Hard Coatings',
      },
      {
        es: 'Transiciones de Fase',
        en: 'Phase Transitions',
      },
    ],
  }),
  profesor({
    id: 5,
    foto: 'tulio.jpg',
    nombre: 'Servio Tulio Perez Merchancano',
    correo: 'sperez@unicauca.edu.co',
    oficina: { es: '218', en: '218' },
    nivelEstudios: nivel('Doctor en Ciencias Físicas', 'PhD in Sciences (Physics)'),
    cvlac: cvlac('0000180300'),
    lineaInvestigacion: [
      { es: 'Semiconductores Orgánicos', en: 'Organic Semiconductors' },
      { es: 'Magnetismo Cuántico e Interacciones', en: 'Quantum Magnetism and Interactions' },
      { es: 'Semiconductores de Baja Dimensionalidad', en: 'Low-Dimensional Semiconductors' },
      { es: 'Computación e Información Cuántica', en: 'Quantum Computation and Information' },
      { es: 'Teoría Clásica y Cuántica de Campos', en: 'Classical and Quantum Field Theory' },
    ],
  }),
  profesor({
    id: 6,
    foto: 'bacca.jpg',
    nombre: 'German Arturo Bacca Bastidas',
    oficina: { es: '203', en: '203' },
    correo: 'gbacca@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ingeniería con énfasis en Automática', 'PhD in Engineering, emphasis in Automatic Control'),
    cvlac: cvlac('0000411817'),
    lineaInvestigacion: [
      { es: 'Instrumentación Industrial', en: 'Industrial Instrumentation' },
      { es: 'Automatización de Procesos', en: 'Process Automation' },
      { es: 'Modelado, Simulación y Análisis de Sistemas Dinámicos', en: 'Modeling, Simulation and Analysis of Dynamic Systems' },
    ],
  }),
  profesor({
    id: 8,
    foto: 'modesto.jpg',
    oficina: { es: 'Coordinación De Ingeniería Física', en: 'Physical Engineering Coordination' },
    nombre: 'Modesto Fajardo Ruiz',
    correo: 'modestof@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencias Físicas', 'PhD in Physical Sciences'),
    cvlac: cvlac('0000031429'),
    cargo: { es: 'Coordinador del programa', en: 'Program coordinator' },
  }),
  profesor({
    id: 9,
    foto: 'bravo.jpg',
    oficina: { es: '203', en: '203' },
    nombre: 'Diego Alberto Bravo Montenegro',
    correo: 'dibravo@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencias de la Electrónica', 'PhD in Electronic Sciences'),
    cvlac: cvlac('0000411930'),
    lineaInvestigacion: [
      { es: 'Robótica Bípeda', en: 'Biped Robotics' },
      { es: 'Sistemas de Control Automático', en: 'Automatic Control Systems' },
      { es: 'Identificación de Sistemas Dinámicos', en: 'Dynamic Systems Identification' },
    ],
  }),
  profesor({
    id: 10,
    foto: 'jorge.jpg',
    nombre: 'Jorge Washington Coronel Garcia',
    correo: 'jcoronel@unicauca.edu.co',
    nivelEstudios: nivel('Magíster en Física', 'MSc in Physics'),
    cvlac: cvlac('0000002720'),
  }),
  profesor({
    id: 11,
    foto: 'sonia.jpg',
    nombre: 'Sonia Gaona Jurado',
    oficina: { es: '206', en: '206' },
    correo: 'sgaona@unicauca.edu.co',
    nivelEstudios: nivel('Doctora en Física', 'PhD in Physics'),
    cvlac: cvlac('0000177008'),
    lineaInvestigacion: [
      { es: 'Ciencia y Tecnología de Materiales Cerámicos', en: 'Ceramic Materials Science and Technology' },
      { es: 'Enseñanza de las Ciencias Naturales', en: 'Natural Sciences Education' },
    ],
  }),
  profesor({
    id: 12,
    foto: 'villaquiran.jpg',
    nombre: 'Claudia Fernanda Villaquiran Raigoza',
    oficina: { es: '206', en: '206' },
    correo: 'gure@unicauca.edu.co', // 
    nivelEstudios: nivel('Doctora en Ciencia e Ingeniería de Materiales', 'PhD in Materials Science and Engineering'),
    cvlac: cvlac('0000013480'),
    lineaInvestigacion: [
      { es: 'Síntesis de Materiales Cerámicos', en: 'Synthesis of Ceramic Materials' },
      { es: 'Propiedades Eléctricas de los Materiales Cerámicos', en: 'Electrical Properties of Ceramic Materials' },
      { es: 'Síntesis, Procesamiento y Caracterización de Materiales Ferroeléctricos', en: 'Synthesis, Processing and Characterization of Ferroelectric Materials' },
    ],
  }),
  profesor({
    id: 13,
    foto: 'luz.jpg',
    nombre: 'Luz Elena Bolivar Martinez',
    oficina: { es: '218', en: '218' },
    correo: 'lbolivar@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencias', 'PhD in Sciences'),
    cvlac: cvlac('0000180114'),
    lineaInvestigacion: [
      { es: 'Heteroestructuras', en: 'Heterostructures' },
      { es: 'Estado Sólido', en: 'Solid State' },
      { es: 'Sistemas de Baja Dimensionalidad', en: 'Low-Dimensional Systems' },
      { es: 'Información Cuántica', en: 'Quantum Information' },
      { es: 'Materiales', en: 'Materials' },
      { es: 'Nuevos Materiales', en: 'New Materials' },
    ],
  }),
  profesor({
    id: 14,
    foto: 'coral.jpg',
    oficina: { es: '210', en: '210' },

    nombre: 'Diego Fernando Coral Coral',
    correo: 'dfcoral@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Física', 'PhD in Physics'),
    cvlac: cvlac('0000707813'),
    lineaInvestigacion: [
      { es: 'Dispersión de Rayos X a Bajo Ángulo (SAXS) de Coloides Magnéticos', en: 'Small Angle X-ray Scattering (SAXS) of Magnetic Colloids' },
      { es: 'Propiedades Térmicas de Biopolímeros', en: 'Thermal Properties of Biopolymers' },
      { es: 'Caracterización Magnética de Materiales', en: 'Magnetic Characterization of Materials' },
      { es: 'Materiales Nanoestructurados', en: 'Nanostructured Materials' },
    ],
  }),
  profesor({
    id: 15,
    foto: 'mario.jpg',
    nombre: 'Mario Andres Cordoba Gonzalez',
    correo: 'mario.cordoba@unicauca.edu.co',
    nivelEstudios: nivel('Ingeniero Electrónico', 'Electronic Engineer'),
    cvlac: cvlac('0000722910'),
    lineaInvestigacion: [
      { es: 'Ingeniería Aeroespacial', en: 'Aerospace Engineering' },
      { es: 'Ingeniería Electrónica', en: 'Electronic Engineering' },
    ],
  }),
  profesor({
    id: 16,
    foto: 'patino.jpeg',
    nombre: 'Mario Milver Patiño Velasco',
    correo: 'mpatino@unicauca.edu.co',
    oficina: { es: '215', en: '215' },

    nivelEstudios: nivel('Doctorado en Ciencias Ambientales', 'PhD in Environmental Sciences'),
    cvlac: cvlac('0000381578'),
    lineaInvestigacion: [
      { es: 'Sensado Remoto', en: 'Remote Sensing' },
      { es: 'Procesamiento de Imágenes', en: 'Image Processing' },
      { es: 'Metrología Óptica (Grupo de Óptica y Láser)', en: 'Optical Metrology (Optics and Laser Group)' },
    ],
  }),
  profesor({
    id: 17,
    foto: 'leonairo.jpg',
    nombre: 'Edgar Leonairo Pencue Fierro',
    correo: 'leonairo@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencias Ambientales', 'PhD in Environmental Sciences'),
    cvlac: cvlac('0000352691'),
    lineaInvestigacion: [
      { es: 'Análisis Ambiental mediante Percepción Remota', en: 'Environmental Analysis through Remote Sensing' },
      { es: 'Metrología Óptica', en: 'Optical Metrology' },
      { es: 'Procesamiento Óptico-Digital de Imágenes', en: 'Optical-Digital Image Processing' },
      { es: 'Visión Computacional', en: 'Computer Vision' },
      { es: 'Análisis de Sistemas Complejos', en: 'Complex Systems Analysis' },
    ],
  }),
  profesor({
    id: 18,
    foto: 'willfrand.jpg',
    nombre: 'Willfrand Perez Urbano',
    oficina: { es: '216', en: '216' },
    correo: 'wiperez@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ingeniería - Ciencia y Tecnología de Materiales', 'PhD in Engineering - Materials Science and Technology'),
    cvlac: cvlac('0000378631'),
    lineaInvestigacion: [
      { es: 'Materia, Energía y Sostenibilidad Ambiental (MESA)', en: 'Matter, Energy and Environmental Sustainability (MESA)' },
      { es: 'Tratamientos Térmicos', en: 'Heat Treatments' },
    ],
  }),
  profesor({
    id: 19,
    foto: 'alejandra.jpg',
    oficina: { es: '207', en: '207' },

    nombre: 'Alejandra Isabel Guerrero D.',
    correo: 'aiguerrero@unicauca.edu.co',
    nivelEstudios: nivel('Doctora en Física', 'PhD in Physics'),
    cvlac: cvlac('0000499218'),
    lineaInvestigacion: [
      { es: 'Física Estadística y Transiciones de Fase', en: 'Statistical Physics and Phase Transitions' },
      { es: 'Física de la Materia Condensada', en: 'Condensed Matter Physics' },
    ],
  }),
  profesor({
    id: 20,
    foto: 'camilo.jpg',

    nombre: 'Camilo Sanchez Ferreira',
    correo: 'csanchez@unicauca.edu.co',
    oficina: { es: '213', en: '213' },
    nivelEstudios: nivel('Doctor en Sistemas Mecatrónicos', 'PhD in Mechatronic Systems'),
    cvlac: cvlac('0000865621'),
    lineaInvestigacion: [
      { es: 'Visión Artificial, Procesamiento de Imágenes y Reconocimiento de Patrones', en: 'Computer Vision, Image Processing and Pattern Recognition' },
      { es: 'Robótica', en: 'Robotics' },
    ],
  }),
  profesor({
    id: 21,
    foto: 'ordonez.jpg',

    nombre: 'Carlos Felipe Ordoñez Urbano',
    correo: 'cfordonez@unicauca.edu.co',
    oficina: { es: '211', en: '211' },
    nivelEstudios: nivel('Magíster en Ciencias Físicas', 'MSc in Physical Sciences'),
    cvlac: cvlac('0001176676'),
    lineaInvestigacion: [
      { es: 'Metrología', en: 'Metrology' },
      { es: 'Aprendizaje Automático', en: 'Machine Learning' },
    ],
  }),
  profesor({
    id: 22,
    oficina: { es: '211', en: '211' },
    nombre: 'Manuel Alejandro Obando Papamija',
    foto: 'manuel.jpg',
    nivelEstudios: nivel('Magíster en Física de Materiales', 'Master’s Degree in Materials Physics'),
  }),
  profesor({
    id: 23,
    foto: 'sandoval.jpg',

    nombre: 'Diego Mauricio Sandoval Cerón',
    oficina: { es: '213', en: '213' },
    correo: 'sandol@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ingeniería de Materiales', 'PhD in Materials Engineering'),
    cvlac: cvlac('0000534250'),
    lineaInvestigacion: [
      { es: 'Materiales Compuestos', en: 'Composite Materials' },
      { es: 'Materiales Cerámicos Avanzados', en: 'Advanced Ceramic Materials' },
      { es: 'Procesamiento de Materiales por Medio de Energías no Convencionales', en: 'Materials Processing Using Unconventional Energies' },
      { es: 'Síntesis de Materiales Cerámicos', en: 'Synthesis of Ceramic Materials' },
      { es: 'Machine Learning', en: 'Machine Learning' },
    ],
  }),
  profesor({
    id: 24,
    oficina: { es: '202', en: '202' },
    nombre: 'Eduardo Andres Cañola Sotelo',
    correo: 'ecanola@unicauca.edu.co',
    foto: 'eduardo.jpg',
    nivelEstudios: nivel('Magíster en Ingeniería Eléctrica', 'MSc in Electrical Engineering'),
    cvlac: cvlac('0000546585'),
  }),
  profesor({
    id: 25,
    foto: 'andrade.jpg',

    nombre: 'Jhon Alejandro Andrade Hoyos',
    correo: 'jaandrade@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencias Físicas', 'PhD in Physical Sciences'),
    cvlac: cvlac('0001955366'),
    oficina: { es: '210', en: '210' },
    lineaInvestigacion: [
      { es: 'Física de la Materia Condensada', en: 'Condensed Matter Physics' },
      { es: 'Física de Muchos Cuerpos', en: 'Many-Body Physics' },
      { es: 'Computación e Información Cuántica', en: 'Quantum Computation and Information' },
      { es: 'Física Computacional', en: 'Computational Physics' },
      { es: 'Óptica Cuántica', en: 'Quantum Optics' },
    ],

  }),
  profesor({
    id: 26,
    foto: 'juliana.jpg',
    nombre: 'Juliana Paola Enríquez F.',
    oficina: { es: '214', en: '214' },
    correo: 'jpenriquez@unicauca.edu.co',
    nivelEstudios: nivel('Magíster en Desarrollo Sustentable', 'MSc in Sustainable Development'),
    cvlac: cvlac('0001373765'),
  }),
  profesor({
    id: 27,
    foto: 'lina.jpg',
    oficina: { es: '215', en: '215' },
    nombre: 'Lina Marcela Jaller Diaz',
    correo: 'ljallerz@unicauca.edu.co',
    nivelEstudios: nivel('Magíster en Nanociencia y Nanotecnología', 'MSc in Nanoscience and Nanotechnology'),
    cvlac: cvlac('0002102334'),
  }),
  profesor({
    id: 28,
    nombre: 'Eliana Margarita Aguilar',
    foto: 'eliana.jpg',
    oficina: { es: '209', en: '209' },
    correo: 'eaguilar@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencas de la Electrónica', 'Doctor in Electronic Sciences'),
  }),
  profesor({
    id: 29,
    foto: 'monica.jpg',
    oficina: { es: '212', en: '212' },
    nombre: 'Mónica Andrea Vargas Urbano',
    correo: 'monicavargas@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencias - Física', 'PhD in Sciences - Physics'),
    cvlac: cvlac('0001365695'),
    lineaInvestigacion: [
      { es: 'Síntesis de Procesamiento Cerámico', en: 'Ceramic Processing Synthesis' },
      { es: 'Propiedades de los Materiales', en: 'Materials Properties' },
      { es: 'Ciencia de Materiales', en: 'Materials Science' },
    ],
  }),
  profesor({
    id: 30,
    foto: 'maria.jpg',

    nombre: 'Maria Magdalena Falla Solorzano',
    correo: 'mfalla@unicauca.edu.co',
    nivelEstudios: nivel('Magíster en Ciencias Físicas', 'MSc in Physical Sciences'),
    cvlac: cvlac('0001361774'),
  }),
  profesor({
    id: 31,
    foto: 'ober.jpg',
    oficina: { es: '212', en: '212' },
    nombre: 'Ober Lizardo Hernández',
    correo: 'olhernandez@unicauca.edu.co',
    nivelEstudios: nivel('Doctor en Ciencias Físicas', 'PhD in Physical Sciences'),
    cvlac: cvlac('0001465940'),
    lineaInvestigacion: { es: 'Física del Estado Sólido y de la Materia Condensada', en: 'Solid State and Condensed Matter Physics' },
  }),
  profesor({

    id: 32, foto: 'javier.jpg',
    oficina: { es: '208', en: '208' },

    nombre: 'Pablo Javier Salazar Valencia',
    correo: 'pjsalazar@unicauca.edu.co',
    nivelEstudios: nivel('Magíster en Ingeniería Física', 'MSc in Engineering Physics'),
    cvlac: cvlac('0001440685'),
    lineaInvestigacion: { es: 'Química Computacional', en: 'Computational Chemistry' },
  }),
]