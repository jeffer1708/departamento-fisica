// PLANTILLA: copia este archivo con el id del curso (p. ej. FIS-111.js) y llena los campos.
// Los campos opcionales pueden borrarse; las secciones vacías no se muestran.
export default {
  hoursPerWeek: 4,              // Intensidad (H/S)
  lastEdit: '2015-12-07',       // AAAA-MM-DD
  hours: {                      // Asignación de créditos (horas de trabajo del estudiante)
    directTeaching: 0,          // Docencia directa
    lab: 0,                     // Prácticas de laboratorio
    workshops: 0,               // Talleres dirigidos
    consultation: 0,            // Consulta al profesor
    independent: 0,             // Trabajo independiente
    defense: 0,                 // Sesiones de sustentación
  },
  es: {
    modality: 'Teoría',         // Teoría, Laboratorio, Teórico-práctica…
    area: 'Física',
    description: ['Primer párrafo.', 'Segundo párrafo.'],
    objectives: ['Objetivo general 1'],
    specificObjectives: ['Objetivo específico 1'],
    units: [
      { title: 'Unidad 1. Título', topics: ['1.1 Tema', '1.2 Tema'] },
    ],
    methodology: ['Párrafo de metodología.'],
    evaluation: 'Texto de evaluación.',
    bibliography: ['Autor. Título. Editorial.'],
  },
  // en: { ...misma estructura traducida... },   // opcional: si falta, se muestra la versión en español
}
