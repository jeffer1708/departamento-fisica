// Electivas por perfil de profundización — fuente: Electivas.xlsx
import { COURSES } from './plan.js'

// Cupo de electiva → curso del plan que lo representa.
export const ELECTIVE_SLOTS = { 1: 'FIS-401', 2: 'FIS-402', 3: 'FIS-403', 4: 'FIS-404' }
export const SLOT_OF_COURSE = Object.fromEntries(
  Object.entries(ELECTIVE_SLOTS).map(([slot, id]) => [id, Number(slot)]),
)

// [n.º en el Excel, clave (sin tildes ni espacios), perfil, [[cupo, electiva, requisitos], …]]
const RAW = [
  [1, 'teorica', 'Física teórica', [
    [1, 'Mecánica Clásica', ['FIS-321', 'FIS-332']],
    [2, 'Introducción a la teoría de la relatividad', ['#1']],
    [3, 'Introducción a la física de partículas', ['#2']],
  ]],
  [2, 'atomica', 'Física atómica', [
    [1, 'Fundamentos de Física atómica y subatómica I', ['FIS-323']],
    [2, 'Fundamentos de Física atómica y subatómica II', ['#1']],
  ]],
  [3, 'fisica-clasica', 'Física clásica', [
    [1, 'Física de fluídos', ['FIS-112']],
  ]],
  [4, 'bajas-temperaturas', 'Física de bajas temperaturas', [
    [1, 'Fabricación de películas delgadas superconductoras', ['FIS-423', 'FIS-351']],
  ]],
  [5, 'materiales', 'Ciencia de materiales', [
    [1, 'Toxicología experimental, métodos de evaluación in vitro', []],
    [2, 'Tópicos en materiales cerámicos', ['FIS-322']],
    [3, 'Síntesis de materiales cerámicos', ['#2']],
    [4, 'Propiedades mecánicas, eléctricas, magnéticas y ópticas de los materiales', ['#3']],
  ]],
  [6, 'optica', 'Óptica aplicada', [
    [1, 'Tópicos generales en óptica', ['FIS-312']],
    [2, 'Metrología Óptica', ['FIS-312']],
    [3, 'Procesamiento digital de imágenes', ['FIS-356']],
    [4, 'Oceanografía física', null],
  ]],
  [7, 'computacional', 'Física Computacional', [
    [1, 'Física Computacional I', ['FIS-321', 'FIS-332']]
  ]],
  [8, 'cuantica', 'Computación Cuántica', [
    [1, 'Introducción a la computación e información cuántica', ['FIS-321']],
  ]],
  [9, 'datos', 'Ciencia de datos', [
    [1, 'Introducción a la ciencia de datos', ['FIS-253']],
    [2, 'Introducción al aprendizaje profundo', ['#1']],
    [3, 'Diseño de agentes inteligentes', ['#2']],
    [4, 'Introducción al aprendizaje automático con herramientas no code', []],
  ]],
  [10, 'instrumentacion', 'Instrumentación', [
    [1, 'Neumática', ['FIS-351', 'FIS-351L']],
    [2, 'Energía solar térmica', ['FIS-351', 'FIS-215']],
  ]],
  [11, 'aeronaves', 'Aeronaves', [
    [1, 'Diseño de aeronaves I', ['FIS-215', 'MAT-202']],
    [2, 'Diseño de aeronaves II', ['#1']],
  ]],
  [12, 'optativa', 'Optativa', [
    [1, 'Física Creativa, Comunicación y Divulgación', []],
  ]],
]

// id de cada electiva = "ELE-<clave>-<cupo>"; es también el nombre de su temario en src/data/syllabi/.
export const LINES = RAW.map(([n, key, name, list]) => ({
  n,
  key,
  name,
  electives: list.map(([slot, title, requires]) => ({
    id: `ELE-${key}-${slot}`,
    slot,
    name: title,
    requires,
  })),
}))

const BY_ID = new Map(COURSES.map((c) => [c.id, c]))

/** null = pendiente · [] = ninguno · [{ code, name, slot? }] */
export function resolveRequirements(line, elective) {
  if (elective.requires === null) return null
  return elective.requires.map((ref) => {
    if (ref.startsWith('#')) {
      const slot = Number(ref.slice(1))
      return { code: '', name: line.electives.find((e) => e.slot === slot)?.name ?? '', slot }
    }
    const course = BY_ID.get(ref)
    return { code: course.code, name: course.name }
  })
}

/** Todas las electivas ofrecidas para un cupo (I–IV), con su perfil. */
export function electivesForSlot(slot) {
  return LINES.flatMap((line) =>
    line.electives.filter((e) => e.slot === slot).map((elective) => ({ line, elective })),
  )
}

if (import.meta.env.DEV) {
  for (const line of LINES)
    for (const e of line.electives)
      for (const ref of e.requires ?? [])
        if (ref.startsWith('#') ? !line.electives.some((x) => x.slot === Number(ref.slice(1))) : !BY_ID.has(ref))
          console.error(`[electivas] ${e.id} tiene un requisito inválido: ${ref}`)
}