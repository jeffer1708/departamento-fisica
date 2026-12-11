import { COURSES } from './plan.js'
import { SYLLABI } from './syllabi/index.js'
import { ELECTIVE_SLOTS, SLOT_OF_COURSE, electivesForSlot, resolveRequirements } from './electivas.js'

const BY_ID = new Map(COURSES.map((c) => [c.id, c]))

/** Datos para <SyllabusPanel> de un curso del plan. */
export function panelForCourse(course) {
  const slot = SLOT_OF_COURSE[course.id]
  return {
    course,
    syllabus: SYLLABI[course.id],
    pre: course.pre.map((id) => BY_ID.get(id)),
    co: course.co.map((id) => BY_ID.get(id)),
    options: slot ? electivesForSlot(slot) : null,
  }
}

/** Datos para <SyllabusPanel> de una electiva. Créditos y semestre salen del cupo del plan. */
export function panelForElective(line, elective) {
  const slotCourse = BY_ID.get(ELECTIVE_SLOTS[elective.slot])
  return {
    course: { ...slotCourse, id: elective.id, code: '', name: elective.name },
    syllabus: SYLLABI[elective.id],
    pre: resolveRequirements(line, elective),
    co: [],
    options: null,
  }
}
