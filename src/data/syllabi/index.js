import { COURSES } from '../plan.js'
import { LINES } from '../electivas.js'

// Carga automática: cada archivo "<id-del-curso>.js" o "ELE-<perfil>-<cupo>.js" de esta carpeta
// es el temario de esa asignatura. Se ignoran index.js y archivos que empiezan por "_".
const files = import.meta.glob(['./*.js', '!./index.js', '!./_*.js'], {
  eager: true,
  import: 'default',
})

export const SYLLABI = Object.fromEntries(
  Object.entries(files).map(([path, syllabus]) => [path.replace('./', '').replace('.js', ''), syllabus]),
)

if (import.meta.env.DEV) {
  const validIds = new Set([
    ...COURSES.map((c) => c.id),
    ...LINES.flatMap((line) => line.electives.map((e) => e.id)),
  ])
  for (const key of Object.keys(SYLLABI))
    if (!validIds.has(key)) console.warn(`[temarios] "${key}.js" no coincide con ningún curso ni electiva`)
}