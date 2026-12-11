import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage, useT } from '../context/LanguageContext.jsx'
import { NAV } from '../data/navigation.js'
import { NOTICIAS, EVENTOS } from '../data/home.js'
import DatosPrograma from '../components/home/DatosPrograma.jsx'
import Carrusel from '../components/home/Carrusel.jsx'
import './Home.css'

// Video de fondo: copia tu archivo como src/assets/video/home.mp4 (o home.webm).
// Si todavía no existe, se ve un degradado morado.
const videos = import.meta.glob('../assets/video/home.{mp4,webm}', { eager: true, import: 'default' })
const videoSrc = Object.values(videos)[0]

const TEXT = {
  es: {
    title: 'Ingeniería Física',
    intro:
      'Formación en física e ingeniería para resolver problemas reales desde la medición, el modelado y el diseño.',
    news: 'Noticias',
    events: 'Eventos',
  },
  en: {
    title: 'Engineering Physics',
    intro:
      'Training in physics and engineering to solve real problems through measurement, modeling and design.',
    news: 'News',
    events: 'Events',
  },
}

export default function Home() {
  const t = useT(TEXT)
  const { lang } = useLanguage()
  const [videoListo, setVideoListo] = useState(false)

  useEffect(() => {
    document.title = `${t.title} · Unicauca`
  }, [t.title])

  return (
    <>
      <div className="home-hero">
        {videoSrc && (
          <video
            className={`home-hero__video ${videoListo ? 'home-hero__video--listo' : ''}`}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedData={() => setVideoListo(true)}
          />
        )}
        {videoListo && <div className="home-hero__velo" />}
        <div className="home-hero__texto">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </div>

      <DatosPrograma />

      <Carrusel id="noticias" title={t.news} items={NOTICIAS} />
      <Carrusel id="eventos" title={t.events} items={EVENTOS} />


    </>
  )
}
