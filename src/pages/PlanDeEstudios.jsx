import { useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import MallaCurricular from '../components/MallaCurricular.jsx'
import ElectivasPerfiles from '../components/ElectivasPerfiles.jsx'
import SyllabusPanel from '../components/SyllabusPanel.jsx'
import { useT } from '../context/LanguageContext.jsx'
import { scrollToId } from '../utils/scroll.js'

const TEXT = {
  es: {
    title: 'Plan de estudios',
    intro: 'Seleccione un curso de la ruta de formación del programa para visualizar su contenido y su ruta de aprendizaje.',
  },
  en: {
    title: 'Curriculum',
    intro: 'Browse the courses, credits and study path of the Engineering Physics program.',
  },
}

export default function PlanDeEstudios() {
  const t = useT(TEXT)
  const [panel, setPanel] = useState(null)
  const closePanel = () => setPanel(null)

  const [activeSlot, setActiveSlot] = useState(null)
  const goToElectives = (slot) => {
    setActiveSlot(slot)
    if (slot) requestAnimationFrame(() => scrollToId('electivas-perfiles'))
  }

  return (
    <PageShell title={t.title} intro={t.intro}>
      <MallaCurricular onOpenPanel={setPanel} onClosePanel={closePanel} onElectiveSlot={goToElectives} />
      <ElectivasPerfiles onOpenPanel={setPanel} activeSlot={activeSlot} onSlotChange={setActiveSlot} />
      {panel && <SyllabusPanel {...panel} onClose={closePanel} />}
    </PageShell>
  )
}