// Sistemas Digitales — Microcurrículo, Universidad del Cauca. Fecha: 25/05/2023.
export default {
  hoursPerWeek: 4,
  lastEdit: '2023-05-25',
  hours: { directTeaching: 64, lab: 0, workshops: 0, consultation: 32, independent: 48, defense: 0 }, // Estimado para 3 créditos (144 h)
  es: {
    modality: 'Teórico-Práctica',
    area: 'Electrónica / Sistemas Digitales',
    description: [
      'Este curso proporciona la fundamentación básica relacionada con el análisis de circuitos electrónicos basados en dispositivos FPGA y el lenguaje de descripción hardware VHDL, necesarios para la interpretación, análisis y desarrollo de circuitos digitales, técnicas de abstracción, procedimientos de diseño y técnicas de síntesis en el desarrollo de hardware reconfigurable.'
    ],
    objectives: [
      'Proporcionar la fundamentación básica relacionada con el análisis de circuitos electrónicos basados en dispositivos FPGA.',
      'Introducir el lenguaje de descripción hardware VHDL para la interpretación, análisis y desarrollo de circuitos digitales.',
      'Desarrollar técnicas de abstracción, procedimientos de diseño y técnicas de síntesis en el desarrollo de hardware reconfigurable.'
    ],
    specificObjectives: [
      'Comprender los fundamentos de los sistemas digitales y las compuertas lógicas.',
      'Aplicar el álgebra de Boole y los sistemas numéricos en el diseño digital.',
      'Conocer los dispositivos FPGA y el lenguaje VHDL.',
      'Diseñar circuitos lógicos combinacionales y secuenciales.',
      'Implementar memorias, registros, contadores y temporizadores.',
      'Utilizar herramientas como XILINX Vivado, Vitis, Matlab y Simulink para el diseño y simulación de sistemas digitales.',
      'Desarrollar prácticas y proyectos con FPGA Zynq-7000.'
    ],
    units: [
      {
        title: 'Contenido Académico',
        topics: [
          '1. Introducción a los Sistemas Digitales',
          '2. Las Compuertas lógicas digitales',
          '3. Álgebra de Boole',
          '4. Dispositivos digitales FPGA',
          '5. Sistemas numéricos',
          '6. El lenguaje VHDL y las FPGA',
          '7. Algoritmos VHDL básicos',
          '8. Manipulación de datos binarios',
          '9. Diseño Lógico Combinacional',
          '10. Diseño Lógico Secuencial',
          '11. Memoria',
          '12. Métodos de entrada de diseño',
          '13. Síntesis lógica',
          '14. Entidades, Arquitecturas, Paquetes y Configuraciones',
          '15. Señales versus Variables',
          '16. Genéricos',
          '17. Tipos de datos',
          '18. Declaraciones concurrentes versus secuenciales',
          '19. Aritmética sin signo versus con signo',
          '20. Banco de pruebas VHDL',
          '21. Diseño a nivel de sistema',
          '22. Registros',
          '23. Contadores',
          '24. Temporizadores',
          '25. Codificadores y decodificadores digitales',
          '26. Dispositivos y aplicaciones FPGA',
          '27. Prácticas de FPGA y VHDL',
          '28. Introducción a XILINX Vivado para FPGA',
          '29. Introducción a la familia de FPGA Zynq-7000 Xilinx',
          '30. Introducción a la herramienta Matlab HDL Coder for FPGA',
          '31. Desarrollo de Prácticas y Proyectos prácticos'
        ]
      }
    ],
    methodology: [
      'Clases teóricas para la exposición de los conceptos fundamentales de sistemas digitales.',
      'Prácticas de laboratorio con FPGA y VHDL.',
      'Uso de herramientas computacionales como XILINX Vivado, Vitis, Matlab y Simulink.',
      'Desarrollo de proyectos prácticos con las tarjetas Zybo Z7 y Cora Z7.'
    ],
    evaluation: 'La evaluación se realizará de acuerdo con el reglamento estudiantil vigente. Se contempla la evaluación de talleres, prácticas de laboratorio y proyectos finales.',
    bibliography: [
      // El PDF no incluye bibliografía, se sugieren textos clásicos:
      'Brown, S., & Vranesic, Z. Fundamentals of Digital Logic with VHDL Design. McGraw-Hill.',
      'Ashenden, P. J. The Designer\'s Guide to VHDL. Morgan Kaufmann.',
      'Chu, P. P. FPGA Prototyping by VHDL Examples. Wiley.'
    ],
  },
}