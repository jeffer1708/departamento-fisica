// Electromagnetismo — Microcurrículo, Universidad del Cauca.
export default {
  hoursPerWeek: 4,
  lastEdit: '2024-01-01', // Ajusta con la fecha real del documento
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórica',
    area: 'Física',
    description: [
      'El curso de Electromagnetismo tiene como propósito asimilar la estructura conceptual básica del electromagnetismo, las leyes dinámicas que lo rigen y lo fundamental de su formalismo matemático.',
      'A lo largo del curso, el estudiante reconocerá los fenómenos que dieron origen a esta rama de la física, se apropiará de los conceptos de carga, fuerza, campo, flujo y potencial (tanto eléctrico como magnético), y adquirirá destreza en el cálculo de fuerzas, campos y potenciales. Finalmente, identificará las leyes de Maxwell como síntesis fundamental de la teoría electromagnética.'
    ],
    objectives: [
      'Asimilar la estructura conceptual básica del electromagnetismo, las leyes dinámicas que lo rigen y lo fundamental de su formalismo matemático.'
    ],
    specificObjectives: [
      'Reconocer los fenómenos que han dado origen a la rama del saber físico conocido como electromagnetismo.',
      'Apropiarse de la estructura conceptual básica, a saber: carga, fuerza, campo, flujo y potencial; tanto en el dominio eléctrico como en el magnético.',
      'Adquirir destreza en cálculo de fuerzas, campos y potenciales eléctricos y magnéticos.',
      'Dotarse de los recursos cognitivos apropiados para asimilar con propiedad y claridad propiedades como: resistencia, capacidad e inductancia.',
      'Identificar las leyes de Maxwell.'
    ],
    units: [
      {
        title: '1. Introducción',
        topics: [
          'Electromagnetismo: su historia e importancia.',
          'Cargas Eléctricas.',
          'Cuantización de la carga eléctrica. Experimento de Millikan.',
          'Estructura Eléctrica de la materia.'
        ]
      },
      {
        title: '2. Campos Electrostáticos',
        topics: [
          'Ley de Coulomb.',
          'Distribuciones discretas y continuas de carga.',
          'Densidades: lineal, superficial y volumétrica de carga.',
          'Cálculo de fuerzas eléctricas entre partículas cargadas.',
          'Campo eléctrico y principio de superposición.',
          'Potencial eléctrico escalar.',
          'Líneas de fuerza y superficies equipotenciales.',
          'Cálculo de campos eléctricos.',
          'Dipolo eléctrico.',
          'Campo eléctrico como gradiente del potencial.',
          'Ley de Gauss en forma integral.',
          'Conductores en el campo electrostático.',
          'Energía del campo eléctrico.',
          'Fuerzas sobre conductores.'
        ]
      },
      {
        title: '3. Campo Eléctrico en Dieléctricos',
        topics: [
          'Introducción.',
          'Homogeneidad, Linealidad e Isotropía.',
          'Dieléctricos y permitividad.',
          'Polarización.',
          'Capacitores y Capacitancias.',
          'Cálculo de la Capacidad.',
          'Energía y densidad de energía.',
          'Ley de Gauss en dieléctricos.'
        ]
      },
      {
        title: '4. Corriente Eléctrica y Resistencia',
        topics: [
          'Modelo de Drude de la conductividad.',
          'Resistencia, Resistividad y Conductividad.',
          'Conductividad en función de la temperatura.',
          'Ley de Ohm.',
          'Ley de Joule.',
          'Resistencias en serie y en paralelo.'
        ]
      },
      {
        title: '5. Campos Magnetostáticos',
        topics: [
          'Introducción.',
          'Campo magnético de un elemento de corriente.',
          'Ley de Biot-Savart.',
          'Fuerzas entre corrientes.',
          'Torque sobre una espira.',
          'Momento magnético.',
          'Ley de Ampere.',
          'Ley de Gauss de la magnetostática.',
          'Partículas cargadas en campos eléctricos y magnéticos.'
        ]
      },
      {
        title: '6. Campos Magnéticos en Materiales Magnéticos',
        topics: [
          'Introducción.',
          'Homogeneidad, Linealidad e Isotropía.',
          'Magnetización y permeabilidad magnética.',
          'Susceptibilidad Magnética.',
          'Clasificación magnética de los materiales magnéticos.'
        ]
      },
      {
        title: '7. Campos Magnéticos Variables en el Tiempo',
        topics: [
          'Introducción.',
          'Ley de Faraday. Ley de Lenz.',
          'Inducción electromagnética.',
          'Corriente de desplazamiento.',
          'Ley de Ampere-Maxwell.',
          'Inductancia e Impedancia mutua.',
          'Energía magnética.',
          'Circuitos magnéticos.',
          'Las leyes de Maxwell en forma integral.'
        ]
      }
    ],
    methodology: [
      'Los contenidos propuestos serán desarrollados por el profesor a través de clases magistrales.',
      'Los estudiantes participarán mediante preguntas directas, ponencias cortas acerca de temas de interés relacionados con la temática y sustentación de problemas.'
    ],
    evaluation: 'Se realizarán dos pruebas parciales y una prueba final.',
    bibliography: [
      'Serway A. Raymond: FÍSICA. (Tomo II), McGraw-Hill.',
      'Sears, Zemansky y Young. FÍSICA. Fondo Educativo Interamericano.',
      'D. Halliday y R. Resnick, Física, Parte 2 (John Wiley).',
      'M. Alonso y E.J. Finn, Fundamental University Physics, Vol. II. Addison-Wesley, 1967.',
      'Jhon O. Mckelvey. FÍSICA. Vol. II.',
      'Goldemberg J. FÍSICA GENERAL Y EXPERIMENTAL. Ed. Interamericana.',
      'Berkeley. CURSO DE FÍSICA. ELECTROMAGNETISMO. Ed. Reverté.',
      'Feynman. LECTURAS DE FÍSICA (TOMO II). Fondo Educativo Interamericano.',
      'French. ELECTROMAGNETISMO. Ed. Reverté.',
      'Paul A. Tipler. FÍSICA. TOMO II. Ed. Reverté.',
      'Beer y Johnston. MECÁNICA VECTORIAL PARA INGENIEROS. (Tomos I y II). McGraw-Hill.',
      'Eisberg y Lerner. FÍSICA FUNDAMENTOS Y APLICACIONES. Tomo II. McGraw-Hill.'
    ],
  },
}