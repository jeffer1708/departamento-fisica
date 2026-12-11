// Contenido de la página principal. Cada texto lleva versión en español (es) e inglés (en).
// Para poner una imagen: copia el archivo en src/assets/images/home/ y escribe su nombre en "imagen",
// por ejemplo imagen: 'noticia-1.jpg'. Para que la tarjeta sea un enlace, llena "enlace".

export const PROGRAMA = {
  titulo: { es: 'Ingeniería Física', en: 'Engineering Physics' },
  duracion: { es: '10 semestres', en: '10 semesters' },
  modalidad: { es: 'Presencial', en: 'On-site' },
  sede: { es: 'Facultad de Educación, Popayán', en: 'Faculty of Education, Popayán' },
}

const porDefinir = { es: 'Por definir', en: 'To be defined' }

const noticia = (id) => ({
  id,
  imagen: null,
  enlace: null,
  fecha: porDefinir,
  titulo: { es: 'Noticia por completar', en: 'News item to be completed' },
})

const evento = (id) => ({
  id,
  imagen: null,
  enlace: null,
  fecha: porDefinir,
  titulo: { es: 'Evento por completar', en: 'Event to be completed' },
})
export const NOTICIAS = [
  {

    id: 1,
    imagen: 'noticia1.jpg',
    enlace: 'https://ciencia.nasa.gov/universo/primeras-imagenes-telescopio-roman-nasa/',
    fecha: { es: '7 de diciembre de 2026', en: 'December 7, 2026' },
    titulo: {
      es: 'La NASA publica las primeras imágenes del telescopio espacial Nancy Grace Roman',
      en: 'NASA releases the first images from the Nancy Grace Roman Space Telescope',
    },
    descripcion: {
      es: 'La NASA presentó las primeras siete imágenes del telescopio Roman, que muestran su capacidad para hacer sondeos rápidos y de alta resolución. La mayor supera los 10.000 millones de píxeles.',
      en: 'NASA unveiled the first seven images from the Roman telescope, showing its ability to carry out fast, high-resolution surveys. The largest exceeds 10 billion pixels.',

    },
  },
  {
    id: 2,
    imagen: 'noticia2.png',
    enlace: 'https://qollab.xyz/explore/hackathon-2026/latam-cordoba',

    fecha: { es: '27 de octubre de 2026', en: 'October 27, 2026' },
    titulo: {
      es: 'Ganadores del nodo Córdoba (LATAM Quantum Node): Qollab x IonQ Hackathon 2026',
      en: 'Córdoba (LATAM Quantum Node) winners: Qollab x IonQ Hackathon 2026',
    },
    descripcion: {
      es: 'De 17 equipos inscritos, 10 presentaron 13 proyectos de código abierto sobre computación cuántica. Los primeros puestos fueron Optogenetic Quantum Brain, Steane Patterns y Quantum Nhodo.',
      en: 'Of 17 registered teams, 10 submitted 13 open-source quantum computing projects. The top places went to Optogenetic Quantum Brain, Steane Patterns and Quantum Nhodo.',
    },
  },
  {
    id: 3,
    imagen: 'noticia3.jpg',            // nombre del archivo que copiaste
    enlace: 'https://www.nobelprize.org/prizes/physics/2026/halzen/facts/',
    fecha: { es: '12 de octubre de 2026', en: 'October 12, 2026' },
    titulo: { es: 'Premio Nobel de Física 2026', en: 'News title' },
    descripcion: {
      es: 'Francis Halze Nobel Prize in Physics 2026 Nacido: 23 de marzo de 1944 en Tienen, Bélgica. Motivación del premio: “por sus contribuciones decisivas al Observatorio de Neutrinos IceCube y al descubrimiento de neutrinos de alta energía de origen astrofísico”',
      en: 'Niklas Elmehed Nobel Prize Outreach Francis Halzen Nobel Prize in Physics 2026 Born: 23 March 1944, Tienen, Belgium. Prize motivation: “for decisive contributions to the IceCube Neutrino Observatory and the discovery of high-energy neutrinos of astrophysical origin”'
    },

  },
  {
    id: 4,
    imagen: 'noticia4.jpg',
    enlace: 'https://scitechdaily.com/scientists-discover-3-strange-quantum-materials-that-could-finally-reveal-dark-matter/',
    fecha: { es: '14 de septiembre de 2026', en: 'September 14, 2026' },
    titulo: {
      es: 'Tres materiales cuánticos podrían impulsar la búsqueda de materia oscura',
      en: 'Three quantum materials could boost the search for dark matter',
    },
    descripcion: {
      es: 'Investigadores identificaron tres materiales cuánticos (diseleniuro de titanio, rutenato de estroncio y diamante dopado) que podrían mejorar varios órdenes de magnitud la detección de materia oscura muy ligera. Estudio publicado en Physical Review Letters.',
      en: 'Researchers identified three quantum materials (titanium diselenide, strontium ruthenate and doped diamond) that could improve the detection of very light dark matter by several orders of magnitude. Published in Physical Review Letters.',
    },
  },
  {
    id: 5,
    imagen: 'noticia5.jpeg',
    enlace: 'https://www.instagram.com/nexussemillero/',
    fecha: { es: '1 septiembre del 2026', en: 'september 1, 2026' },
    titulo: {
      es: 'Nexus: nuevo semillero de física',
      en: 'Nexus: a new physics research group',
    },
    descripcion: {
      es: 'Nexus es un nuevo semillero de física. Escanea el código QR o síguelos en Instagram en @nexussemillero.',
      en: 'Nexus is a new physics research seedbed. Scan the QR code or follow them on Instagram at @nexussemillero.',
    },


  },
  {
    id: 6,
    imagen: 'noticia6.jpg',
    enlace: 'https://www.unicauca.edu.co/noticias-actualidad/ingeniera-de-unicauca-energia-atomica-unicauca-popayan-paz-nuclear-oiea/',
    fecha: { es: '17 de abril de 2026', en: 'April 17, 2026' },
    titulo: {
      es: 'De Popayán para el mundo: la ingeniera de Unicauca que custodia la paz nuclear desde el OIEA',
      en: 'From Popayán to the world: the Unicauca engineer safeguarding nuclear peace at the IAEA',
    },
    descripcion: {
      es: 'Alejandra Valladares, egresada de Ingeniería Física, trabaja desde 2024 en el Organismo Internacional de Energía Atómica en Viena como ingeniera de monitoreo en salvaguardias.',
      en: 'Alejandra Valladares, a Physics Engineering graduate, has worked since 2024 at the International Atomic Energy Agency in Vienna as a safeguards monitoring engineer.',
    },
  }



]

export const EVENTOS = [


  {
    id: 1,
    imagen: 'evento1.jpeg',
    enlace: 'https://www.unicauca.edu.co/evento-detalle/?idEvento=819',
    fecha: { es: '4 de noviembre de 2026', en: 'November 4, 2026' },
    titulo: {
      es: 'Colombia 5.0',
      en: 'Colombia 5.0',
    },
    descripcion: {
      es: 'Encuentro de ecosistemas digitales del Ministerio TIC y sus aliados en el Cauca, con conferencias, networking, hackathon y experiencias de innovación. Universidad del Cauca, 8:00 a. m. a 5:00 p. m. Participación gratuita para la comunidad universitaria.',
      en: 'Digital ecosystems meeting organized by the Ministry of ICT and its partners in Cauca, with talks, networking, a hackathon and innovation experiences. Universidad del Cauca, 8:00 a.m. to 5:00 p.m. Free for the university community.',
    },
  },
  {
    id: 2,
    imagen: 'evento2.png',
    enlace: 'https://forms.gle/HyG7CCkHzKWoZzjQ6',
    fecha: { es: '14 de noviembre de 2026', en: 'November 14, 2026' },
    titulo: {
      es: 'IV Congreso Internacional de Didáctica de la Física',
      en: '4th International Congress on Physics Education',
    },
    descripcion: {
      es: 'Congreso gratuito, virtual y sincrónico, con certificado de participación. Dirigido a docentes, investigadores y estudiantes interesados en la enseñanza de la física. Puedes enviar ponencias o asistir a conferencias magistrales y talleres.',
      en: 'Free, virtual and synchronous congress with a certificate of participation. Aimed at teachers, researchers and students interested in physics education. You can submit papers or attend keynote talks and workshops.',
    },
  },
  {
    id: 3,
    imagen: 'evento3.png',
    enlace: 'https://uptw2026.netlify.app/',
    fecha: { es: '19 al 21 de noviembre de 2026', en: 'November 19–21, 2026' },
    titulo: {
      es: 'UPTW 2026: Taller de Topología UNALMed–Purdue',
      en: 'UPTW 2026: UNALMed–Purdue Topology Workshop',
    },
    descripcion: {
      es: 'Encuentro presencial en la Universidad Nacional de Colombia, sede Medellín, con siete conferencias invitadas, sesión de pósters y espacios para estudiantes de pregrado y posgrado. Asistencia gratuita.',
      en: 'In-person meeting at Universidad Nacional de Colombia, Medellín campus, with seven invited talks, a poster session and spaces for undergraduate and graduate students. Free attendance.',
    },
  },
  {
    id: 4,
    imagen: 'evento4.png',
    enlace: 'https://fisindico.uniandes.edu.co/event/18/',
    fecha: { es: '30 de noviembre al 4 de diciembre de 2026', en: 'November 30 – December 4, 2026' },
    titulo: {
      es: 'SILAFAE 2026: Simposio Latinoamericano de Física de Altas Energías',
      en: 'SILAFAE 2026: Latin American Symposium on High Energy Physics',
    },
    descripcion: {
      es: 'XVI simposio que reúne a la comunidad latinoamericana de física de altas energías para discutir física de partículas. Universidad de los Andes, Bogotá. Inscripción hasta el 6 de noviembre.',
      en: 'XVI symposium bringing together the Latin American high energy physics community to discuss particle physics. Universidad de los Andes, Bogotá. Registration until November 6.',
    },
  },
  {
    id: 5,
    imagen: 'evento5.jpg',
    enlace: 'https://comunicaciones.utp.edu.co/119090/facultades/facultades-facultades-4/con-la-mirada-en-2027-la-utp-ratifica-su-compromiso-de-acoger-el-congreso-nacional-de-ensenanza-de-la-fisica-y-la-astronomia/',
    fecha: { es: 'Reprogramado para 2027', en: 'Rescheduled for 2027' },
    titulo: {
      es: '13.° Congreso Nacional de Enseñanza de la Física y la Astronomía (13CNEFA)',
      en: '13th National Congress on the Teaching of Physics and Astronomy (13CNEFA)',
    },
    descripcion: {
      es: 'Encuentro bienal de investigadores, docentes y estudiantes con ponencias, pósteres y talleres sobre inteligencia artificial, educación inclusiva y enfoques STEM+. Universidad Tecnológica de Pereira (UTP). Reprogramado oficialmente para 2027 tras el sismo de agosto de 2026.',
      en: 'Biennial meeting of researchers, teachers and students featuring talks, posters and workshops on artificial intelligence, inclusive education and STEM+ approaches. Universidad Tecnológica de Pereira (UTP). Officially rescheduled for 2027 following the August 2026 earthquake.',
    },
  },




] 