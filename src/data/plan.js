// Plan de estudios de Ingeniería Física (Universidad del Cauca) — 10 semestres, 165 créditos.
// Fuente: PDF "Ingeniería Física – Programa de Pregrado".
//
// IMPORTANTE: el PDF NO trae prerrequisitos ni correquisitos. Los de este archivo son una
// propuesta de referencia. Cuando los verifiques con el plan oficial, cambia
// RELATIONS_VERIFIED a true y se oculta el aviso de la página.
//
// Correcciones de códigos respecto al PDF (errores evidentes de transcripción):
//   - "FIS-1112L" (Lab. de Mecánica)          → FIS-112L
//   - "FIS-112L"  (Lab. de Electromagnetismo) → FIS-211L
//   - "FIS-215" aparece dos veces (Termodinámica y Fisicoquímica): se conserva el código
//     impreso, pero Fisicoquímica usa el id interno "FIS-215-FQ".
//   - "Electiva en Cultura y Estética" no tiene código en el PDF.
export const RELATIONS_VERIFIED = false

// [código, nombre, créditos, prerrequisitos[], correquisitos[], id?]  (los ids de relación son los "id")
const RAW = [
  [ // 1
    ['FIS-111', 'Física Fundamental', 3],
    ['FIS-151', 'Introducción a la Ingeniería Física', 3],
    ['FIS-154', 'Tratamiento de Datos', 2],
    ['MAT-102', 'Cálculo I', 4],
    ['EDP-141', 'La lectura y la escritura', 3],
    ['QCA-111', 'Química General', 4],
    ['QCA-111L', 'Laboratorio de Química General', 1, [], ['QCA-111']],
  ],
  [ // 2
    ['FIS-112', 'Mecánica', 3, ['FIS-111']],
    ['FIS-112L', 'Laboratorio de Mecánica', 1, ['FIS-111'], ['FIS-112']],
    ['QCA-141', 'Química Orgánica General', 4, ['QCA-111'],['QCA-111']],
    ['QCA-141L', 'Laboratorio de Química Orgánica General', 1, ['QCA-111L'], ['QCA-141']],
    ['MAT-201', 'Cálculo II', 4, ['MAT-102']],
    ['MAT-221', 'Álgebra Lineal', 4, ['MAT-102']],
  ],
  [ // 3
    ['FIS-211', 'Electromagnetismo', 3, ['FIS-112', 'MAT-201']],
    ['FIS-211L', 'Laboratorio de Electromagnetismo', 1, ['FIS-112L'], ['FIS-211']],
    ['MAT-202', 'Cálculo III', 4, ['MAT-201']],
    ['FIS-215', 'Termodinámica', 3, ['FIS-112', 'MAT-201', 'QCA-111']],
    ['FIS-251', 'Dispositivos Pasivos', 3],
    ['FIS-251L', 'Laboratorio de Dispositivos Pasivos', 1, [], ['FIS-251']],
    ['FIS-153', 'Programación Estructurada', 4],
  ],
  [ // 4
    ['FIS-212', 'Vibraciones y Ondas', 3, ['FIS-211', 'MAT-201']],
    ['FIS-212L', 'Laboratorio de Vibraciones y Ondas', 1, ['MAT-201','FIS-211L'], ['FIS-212']],
    ['FIS-215.1', 'Fisicoquímica', 3, ['FIS-215', 'QCA-111']],
    ['FIS-353', 'Sistemas Analógicos', 3, ['FIS-251','FIS-251L']],
    ['FIS-252', 'Dispositivos Activos', 3, ['FIS-251']],
    ['FIS-252L', 'Laboratorio de Dispositivos Activos', 1, ['FIS-251','FIS-251L'], ['FIS-252']],
    ['MAT-242', 'Ecuaciones Diferenciales', 4, ['MAT-202']],
  ],
  [ // 5
    ['FIS-312', 'Óptica General', 3, ['FIS-212', 'FIS-212']],
    ['FIS-312L', 'Laboratorio de Óptica General', 1, ['FIS-212', 'FIS-212L'], ['FIS-312']],
    ['FIS-351', 'Transductores', 3, ['FIS-252']],
    ['FIS-351L', 'Laboratorio de Transductores', 1, [], ['FIS-351']],
    ['FIS-253', 'Programación Orientada a Objetos', 3, ['FIS-153']],
    ['FIS-332', 'Modelos Físico-Matemáticos para Ingeniería', 3, ['FIS-212', 'MAT-242']],
    ['FIS-254', 'Sistemas Digitales', 3, ['FIS-353']],
  ],
  [ // 6
    ['FIS-321', 'Física Moderna', 3, ['FIS-312', 'MAT-242']],
    ['FIS-321L', 'Laboratorio de Física Moderna', 1, ['MAT-242','FIS-312'], ['FIS-321']],
    ['FIS-355', 'Interfaces', 3, ['FIS-253', 'FIS-351L', 'FIS-351']],
    ['FIS-356', 'Procesamiento de Señales', 3, ['FIS-351', 'FIS-254']],
    ['EDP-112', 'Formación Ciudadana', 3],
    ['FIS-354', 'Sistemas de Control', 3, ['FIS-254', 'MAT-242', 'FIS-351', 'FIS-253']],
  ],
  [ // 7
    ['FIS-323', 'Introducción a la Mecánica Cuántica', 3, ['FIS-332','FIS-321']],
    ['FIS-322', 'Ciencia de los Materiales', 3, ['FIS-215.1']],
    ['FIS-357', 'Métodos de Análisis', 3, ['FIS-351', 'FIS-321']],
    ['FIS-357L', 'Laboratorio de Métodos de Análisis', 1, ['FIS-351L', 'FIS-321L'], ['FIS-357']],
    ['FIS-458', 'Taller de Ingeniería Física', 4, ['FIS-354']],
    ['FIS-432', 'Diseño de Experimentos en Ingeniería', 3, ['FIS-356', 'FIS-332']],
  ],
  [ // 8
    ['FIS-423', 'Estado Sólido', 3, ['FIS-323']],
    ['FIS-314', 'Teoría Electromagnética', 3, ['FIS-312']], // era FIS-312: duplicaba el código de Óptica General (sem. 5)
    ['FIS-401', 'Electiva I', 3, []],
    ['FIS-402', 'Electiva II', 3],
    ['FIS-343', 'Formulación de Proyectos', 3],
    ['FIS-344', 'Planes de Negocios', 3],
  ],
  [ // 9
    ['FIS-500', 'Trabajo de Grado I', 4, []],
    ['EFISHI', 'Electiva FISH I', 3, [], []],
    ['FIS-403', 'Electiva III', 3],
    ['FIS-404', 'Electiva IV', 3],
    ['FIS-341', 'Gestión Tecnológica', 3],
  ],
  [ // 10
    ['FIS-500B', 'Trabajo de Grado II', 4, ['FIS-500']],
    ['FIS-345', 'Ciencia, Tecnología y Sociedad', 3],
    ['EFISHII', 'Electiva FISH II', 3, [], []],
  ],
]

let running = 0
export const SEMESTERS = RAW.map((list, i) => {
  const courses = list.map(([code, name, credits, pre = [], co = [], id = code]) => ({
    id, code, name, credits, pre, co, semester: i + 1,
  }))
  const credits = courses.reduce((sum, c) => sum + c.credits, 0)
  running += credits
  return { number: i + 1, courses, credits, cumulative: running }
})

export const COURSES = SEMESTERS.flatMap((s) => s.courses)
export const TOTAL_CREDITS = running

if (import.meta.env.DEV) {
  const ids = new Set(COURSES.map((c) => c.id))
  if (ids.size !== COURSES.length) console.error('[plan] hay ids duplicados')
  for (const c of COURSES)
    for (const r of [...c.pre, ...c.co])
      if (!ids.has(r)) console.error(`[plan] ${c.id} referencia un curso inexistente: ${r}`)
}