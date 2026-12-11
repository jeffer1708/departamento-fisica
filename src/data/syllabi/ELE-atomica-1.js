// Fundamentos de Física Atómica y Molecular I (Código: 4538) — Microcurrículo, Universidad del Cauca. Fecha: 30/08/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-08-30',
  hours: { directTeaching: 56, lab: 0, workshops: 8, consultation: 32, independent: 96, defense: 0 },
  es: {
    modality: 'Teoría',
    area: 'Física',
    description: [
      'Hablar de la Física atómica y molecular es hablar de la física de la materia condensada, que es en sí, la misma cuestión; no hay una línea que las separe, más bien la profundidad en los conceptos fundamentales de la física como en sus métodos de estudio, hacen un condensado poderoso para el estudio de fenómenos físicos y propiedades de la materia, que en los últimos años ha jugado un rol importante por dos motivos.',
      'Por un lado, están las aportaciones conceptuales que se han extendido a otras ramas de la física, como el concepto de ruptura espontánea de simetría, el de emergencia, la invariancia de escala en sistemas críticos o el teorema de fluctuación-disipación. Un ejemplo que ilustra esta riqueza conceptual son los pozos cuánticos en semiconductores, por ejemplo, GaAs o materiales bidimensionales como el grafeno exhiben a bajas temperaturas y altos campos magnéticos un comportamiento fascinante, conocido como Efecto Hall Cuántico (QHE por sus siglas en inglés), que da lugar a una resistencia eléctrica determinada únicamente por dos constantes universales, la carga del electrón y la constante de Planck.',
      'Por otro lado, es imposible denotar la relevancia que ha tenido la Física de la Materia Condensada en el desarrollo de la principal revolución tecnológica de las últimas décadas. La electrónica, el estudio de las propiedades de los semiconductores a mediados del siglo XX hizo posible el descubrimiento del transistor en 1948. Hoy en día, cualquier dispositivo electrónico cuenta con miles de millones de transistores de tamaños inferiores a 50 nanómetros. El alcance tecnológico que ha llevado consigo el desarrollo de la electrónica basada en materiales semiconductores ha repercutido de una manera dramática en nuestra vida cotidiana, en la forma como trabajamos, nos comunicamos, en nuestra rutina cotidiana o en los avances de la biomedicina, entre otros muchos aspectos.'
    ],
    objectives: [
      'Proporcionar al estudiante los conceptos necesarios para describir fenómenos cuánticos y la solución de problemas prácticos, que requieran de los fundamentos para esta materia. Para ello, se estudia el formalismo de la mecánica cuántica que permite una descripción de eventos físicos en la naturaleza, los cuales no son posibles de explicar a través de la mecánica clásica.',
      'Mediante estas herramientas, se contribuye al fortalecimiento y el aprendizaje de otras áreas de la física como la materia condensada, óptica, magnetismo, etc. Que son importantes en la física fundamental y en las nuevas tecnologías.'
    ],
    specificObjectives: [
      'Desarrollar las herramientas necesarias para el estudio y descripción de diferentes propiedades físicas en distintos tipos de materiales.',
      'Estudiar los fundamentos de varias propiedades físicas que poseen las partículas atómicas como el espín y el momentum angular orbital en presencia o ausencia de campos externos.',
      'Mostrar en forma práctica la importancia de los conceptos y métodos que estudia y usa la mecánica cuántica en la descripción de átomos y moléculas y su aplicación en otras ramas de la física.'
    ],
    units: [
      {
        title: 'PARTE I',
        topics: [] // Este encabezado no tiene temas propios, sirve para agrupar
      },
      {
        title: '1. Conceptos Fundamentales',
        topics: [
          '1.1 Introducción',
          '1.2 Esquema general notación Dirac.',
          '1.3 Representación general de los operadores r y p.',
          '1.4 Esquema general de otros operadores',
          '1.5 Esquema general de momentum angular y conmutadores',
          '1.6 Ejemplos'
        ]
      },
      {
        title: '2. Potenciales Centrales',
        topics: [
          '2.1 Ecuación de Schrödinger en tres dimensiones',
          '2.2 Partícula en un potencial de confinamiento:',
          '2.2.1 Una dimensión',
          '2.2.2 Dos dimensiones',
          '2.2.3 Tres dimensiones',
          '2.3 Potencial de Coulomb',
          '2.4 Átomo de hidrógeno.',
          '2.5 El problema de dos cuerpos'
        ]
      },
      {
        title: '3. Movimiento en un Campo Electromagnético',
        topics: [
          '3.1 Formulación del Hamiltoniano.',
          '3.2 Campo magnético constante',
          '3.3 Efecto Zeeman Perpendicular',
          '3.4 Momentum cinético canónico: noción de transformación gauge.',
          '3.5 Cambio de función de onda bajo una transformación gauge.',
          '3.6 Efecto Aharonov-Bohm.',
          '3.7 Cuantización del flujo en superconductores',
          '3.8 Electrones libres en un campo magnético'
        ]
      },
      {
        title: '4. Espín del Electrón',
        topics: [
          '4.1 Introducción',
          '4.2 Espín ½: Estados y operadores.',
          '4.3 Sistemas de espín ½ y rotaciones finitas. Descripción no relativista del espín ½.',
          '4.4 Matrices de Pauli: propiedades.',
          '4.5 Operador S y operador σ.',
          '4.6 Introducción a fermiones',
          '4.7 Introducción a bosones.',
          '4.8 Aplicaciones:',
          '4.8.1 Espín: caracterización materiales magnéticos.',
          '4.8.2 Interacción del espín en sólidos.',
          '4.8.3 Efecto Hall de espín.',
          '4.8.4 Polarización de rayos de espín ½ por reflexión en un material ferromagnético.'
        ]
      },
      {
        title: '5. Teoría del Momentum Angular',
        topics: [
          '5.1 Momentum angular orbital: conmutadores',
          '5.2 Definición del momentum angular general',
          '5.3 Operadores escalera',
          '5.4 Rotación del momentum angular y reglas de conmutación.',
          '5.5 Autovalores y autoestados del momentum angular.',
          '5.6 Autovalor J2, jz: autovalores comunes.',
          '5.7 Elementos de la matriz J2 y jz.',
          '5.8 Suma del momentum angular',
          '5.9 Acoplamiento espín órbita: descripción no relativista.',
          '5.10 Teorema de Wigner-Eckart',
          '5.11 Coeficientes de Clebsch-Gordan.',
          '5.12 Adición de dos espines ½ y dos momentos angulares orbitales.',
          '5.13 Aplicaciones',
          '5.13.1 Hamiltoniano de Heisenberg (descripción magnética de los materiales)',
          '5.13.2 Acoplamiento espín-órbita.',
          '5.13.3 Reglas de Hund y estados base para metales de transición y tierras raras'
        ]
      }
    ],
    methodology: [
      'Este curso será desarrollado en forma presencial con clases magistrales como corresponde a un curso regular. En él se expone las diferentes temáticas y se realizan ejemplos y ejercicios apropiados para que el estudiante pueda observar y diferenciar la parte teoría y la parte práctica de los contenidos.',
      'En este curso, el estudiante puede consultar en principio, el material bibliográfico suministrado y con base en él desarrollar experiencias y habilidades que le permitan adentrarse en las temáticas de la asignatura con el propósito de avanzar en cada tópico.',
      'En este curso se realizan asesorías de manera oportuna al alumno, con el fin de guiarlo en el aprendizaje y manipulación de este nuevo formalismo, contando desde luego, con su iniciativa y participación continúa.',
      'En las diferentes temáticas, el alumno deberá fortalecer y complementar el estudio de cada tópico realizando ejercicios, prácticas y/o simulaciones, utilizando la literatura recomendada en la bibliografía.'
    ],
    evaluation: 'Se realizarán dos exámenes parciales y un examen final como está previsto en el reglamento estudiantil. Si es convenido entre profesor y los estudiantes de la asignatura, se realizará la presentación de talleres y exposición de los temas contenidos en el programa. Estos talleres y trabajos tendrán un valor porcentual de cada parcial y en el examen final, de acuerdo como se haya convenido entre las partes.',
    bibliography: [
      'Quantum Mechanics, Vol. I, Vol II C. Cohen-Tannoudji.',
      'Quantum Mechanics an Introduction, W. Greiner.',
      'Quantum Mechanics, Franz Schwabl.',
      'Quantum Mechanics, Eugen Merzbacher, 1970.',
      'Quantum Mechanics de E. Sakurai.',
      'Quantum Mechanics: A Modern Development. Leslie E Ballentine.',
      'Principles of Quantum Mechanics. Ramamurti Shankar.',
      'Fundamentos de Física Atómica y Molecular, Diógenes Campos, Editorial Universidad Nacional, 1997.',
      'Quantum physics, Stepen Gasiorowicz, 2da edicion 1996.',
      'Quantum mechanics, Landau.',
      'Molecular Quantum Mechanics, P.W.Atkins y R.S.Friedman por Oxford University Press Inc, 1997.',
      'Molecular Mechanics, U. Burkert, N. Allinger, ACS Monograph, 1987.',
      'Molecular Orbital theory for organic chemists, A.Streitwieser, Jhon Wiley & Sons, Inc. New York, 1961.',
      'Atoms & Molecules: An introduction for students of physical Chemistry, M. Karplus, R.Porter, the Benjamin/Cummings Publishing Company, 1970.',
      'Greiner W. Quantum Mechanics. Special Chapters. Springer, 1998.',
      'Walter Greiner and D.A. Bromley. Relativistic Quantum Mechanics. Wave Equations. Springer, 2000.'
    ],
  },
}