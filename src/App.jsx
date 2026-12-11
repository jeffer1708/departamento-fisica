import { Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SobreNosotros from './pages/SobreNosotros.jsx'
import PlanDeEstudios from './pages/PlanDeEstudios.jsx'
import Profesores from './pages/Profesores.jsx'
import Investigacion from './pages/Investigacion.jsx'
import Semilleros from './pages/Semilleros.jsx'
import Egresados from './pages/Egresados.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre-nosotros" element={<SobreNosotros />} />
          <Route path="plan-de-estudios" element={<PlanDeEstudios />} />
          <Route path="profesores" element={<Profesores />} />
          <Route path="investigacion" element={<Investigacion />} />
          <Route path="semilleros" element={<Semilleros />} />
          <Route path="egresados" element={<Egresados />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LanguageProvider>
  )
}
