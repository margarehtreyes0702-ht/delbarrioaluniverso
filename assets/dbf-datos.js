/* Del Barrio al Futuro · contenido público editable
   ─────────────────────────────────────────────────────────────────────────────
   Todo lo que cambia con el tiempo vive aquí. Cada elemento tiene un estado de
   publicación: 'borrador' | 'revision' | 'publicado'. Solo lo publicado aparece en la página,
   y una sección sin elementos publicados se oculta sola.
   Las columnas están pensadas para pasar 1:1 a una hoja “Programas” del panel administrativo.

   NO van aquí: datos personales, evaluaciones, expedientes, constancias, listas o registros internos.
   No anotar cargas horarias, número de módulos, duración, sesiones ni calendarios. */

window.DBU_PROGRAMA_DBF = {
  general: {
    nombre: 'Del Barrio al Futuro',
    lema: 'El talento está en todas partes. Las oportunidades también deberían estarlo.',
    publicacion: 'publicado'
  },

  /* Convocatoria
     estado: 'abierta' (muestra el enlace), 'proxima' (anuncia que viene) o 'sin' (no hay inscripciones abiertas).
     enlace: dirección pública (https://) del registro o de la convocatoria. */
  convocatoria: {
    estado: 'sin',
    titulo: '',
    texto: '',
    enlace: '',
    publicacion: 'publicado'
  },

  /* Rutas de especialización tecnológica: áreas orientativas, se actualizan con el diseño académico */
  rutas: [
    { id: 'datos', nombre: 'Ciencia de datos y programación', color: '#00B3B3', icono: 'datos', publicacion: 'publicado',
      texto: 'Desarrolla habilidades para resolver problemas, programar, analizar información, trabajar con datos y construir soluciones tecnológicas.',
      areas: ['Pensamiento computacional', 'Programación', 'Análisis y visualización de datos', 'Bases de datos', 'Desarrollo de soluciones tecnológicas'] },
    { id: 'ia', nombre: 'Inteligencia artificial', color: '#8E52D9', icono: 'ia', publicacion: 'publicado',
      texto: 'Explora los fundamentos, herramientas y aplicaciones de la inteligencia artificial para comprender su potencial, sus limitaciones y su uso responsable.',
      areas: ['Fundamentos de inteligencia artificial', 'Aprendizaje automático', 'Inteligencia artificial generativa', 'Automatización', 'Ética y uso responsable de la IA', 'Desarrollo de aplicaciones y soluciones'] },
    { id: 'ciber', nombre: 'Ciberseguridad', color: '#F36F21', icono: 'ciber', publicacion: 'publicado',
      texto: 'Desarrolla conocimientos para comprender los riesgos digitales, proteger información y contribuir a entornos tecnológicos más seguros.',
      areas: ['Fundamentos de ciberseguridad', 'Seguridad y privacidad digital', 'Redes y sistemas', 'Protección de información', 'Identificación de riesgos y amenazas', 'Buenas prácticas de seguridad'] },
    { id: 'nube', nombre: 'Computación en la nube', color: '#2E70D7', icono: 'nube', publicacion: 'publicado',
      texto: 'Conoce los fundamentos de las infraestructuras digitales y las herramientas que permiten desarrollar, administrar y desplegar soluciones tecnológicas en la nube.',
      areas: ['Fundamentos de computación en la nube', 'Infraestructura digital', 'Servicios en la nube', 'Almacenamiento y administración de recursos', 'Seguridad en la nube', 'Implementación de soluciones tecnológicas'] }
  ],

  /* Ejes de formación integral */
  ejes: [
    { id: 'personal', nombre: 'Desarrollo personal y socioemocional', color: '#00B3B3', icono: 'personal', publicacion: 'publicado',
      texto: 'Fortalecemos el autoconocimiento, autoestima, comunicación, liderazgo, toma de decisiones, trabajo en equipo y habilidades socioemocionales.' },
    { id: 'bienestar', nombre: 'Bienestar y salud integral', color: '#6FBF4B', icono: 'bienestar', publicacion: 'publicado',
      texto: 'Promovemos el autocuidado, la salud física y mental, los hábitos saludables, el bienestar emocional y herramientas para construir un equilibrio personal y profesional.' },
    { id: 'sociolaboral', nombre: 'Habilidades sociolaborales y derechos', color: '#8E52D9', icono: 'sociolaboral', publicacion: 'publicado',
      texto: 'Impulsamos el desarrollo de competencias profesionales, comunicación laboral, preparación para oportunidades de empleo, conocimiento de derechos laborales y comprensión del trabajo digno.' },
    { id: 'economica', nombre: 'Autonomía económica', color: '#F36F21', icono: 'economica', publicacion: 'publicado',
      texto: 'Promovemos el desarrollo de herramientas de educación financiera, administración de recursos, planificación económica y toma de decisiones que fortalezcan la autonomía de las juventudes.' }
  ],

  /* Metodología: una trayectoria, no una lista de asignaturas */
  metodologia: [
    { id: 'especializada', nombre: 'Formación especializada', icono: 'especializada', publicacion: 'publicado',
      texto: 'Experiencias formativas orientadas al desarrollo de conocimientos y competencias tecnológicas.' },
    { id: 'practico', nombre: 'Aprendizaje práctico', icono: 'practico', publicacion: 'publicado',
      texto: 'Actividades y proyectos que permiten aplicar los conocimientos adquiridos a situaciones y desafíos reales.' },
    { id: 'mentorias', nombre: 'Mentorías y acompañamiento', icono: 'mentorias', publicacion: 'publicado',
      texto: 'Espacios de orientación y acompañamiento que contribuyen al fortalecimiento de las trayectorias personales, educativas y profesionales.' },
    { id: 'masterclasses', nombre: 'Masterclasses', icono: 'masterclasses', publicacion: 'publicado',
      texto: 'Encuentros con especialistas, profesionales y referentes de diferentes disciplinas que acercan a las juventudes a experiencias y perspectivas del mundo profesional.' },
    { id: 'comunidad', nombre: 'Comunidad de aprendizaje', icono: 'comunidad', publicacion: 'publicado',
      texto: 'Espacios de colaboración, intercambio de experiencias, resolución de dudas y aprendizaje colectivo.' },
    { id: 'portafolio', nombre: 'Portafolio de evidencias', icono: 'portafolio', publicacion: 'publicado',
      texto: 'Desarrollo de proyectos, productos y materiales que permitan demostrar los conocimientos y competencias adquiridas.' },
    { id: 'reconocimiento', nombre: 'Reconocimiento de aprendizajes', icono: 'reconocimiento', publicacion: 'publicado',
      texto: 'Mecanismos de reconocimiento de la participación y los aprendizajes, conforme a los criterios establecidos por el programa.' }
  ],

  /* Preguntas frecuentes: respuestas breves, sin condiciones académicas o administrativas no confirmadas */
  faq: [
    { pregunta: '¿Qué es Del Barrio al Futuro?', publicacion: 'publicado',
      respuesta: 'Es un programa de Del Barrio al Universo que integra formación tecnológica, desarrollo integral y acompañamiento para fortalecer las trayectorias STEM y el acceso al trabajo digno de las juventudes.' },
    { pregunta: '¿A quién está dirigido?', publicacion: 'publicado',
      respuesta: 'A juventudes interesadas en explorar la ciencia y la tecnología, fortalecer sus habilidades y ampliar sus oportunidades, especialmente a quienes enfrentan barreras educativas, tecnológicas, económicas o sociales. Los requisitos de cada edición se publican en su convocatoria.' },
    { pregunta: '¿Cuáles son las rutas de especialización tecnológica?', publicacion: 'publicado',
      respuesta: 'Ciencia de datos y programación, Inteligencia artificial, Ciberseguridad y Computación en la nube. Sus áreas de conocimiento son orientativas y pueden actualizarse.' },
    { pregunta: '¿Necesito tener conocimientos previos de tecnología?', publicacion: 'publicado',
      respuesta: 'Los requisitos de participación se publican en cada convocatoria. Te recomendamos revisarla cuando esté disponible.' },
    { pregunta: '¿Cómo puedo conocer las próximas convocatorias?', publicacion: 'publicado',
      respuesta: 'Las publicaremos en esta página y en nuestras redes sociales oficiales. También puedes registrarte en “Entérate de nuestras próximas actividades” para recibir nuestros avisos.' },
    { pregunta: '¿Cómo puedo participar como mentor o formador?', publicacion: 'publicado',
      respuesta: 'Llena el formulario “Forma parte del equipo” indicando tu interés en Del Barrio al Futuro. Revisaremos tu perfil y te contactaremos cuando haya una oportunidad acorde.' },
    { pregunta: '¿Cómo puede colaborar mi organización?', publicacion: 'publicado',
      respuesta: 'Mediante alianzas, recursos, herramientas tecnológicas, servicios, espacios o financiamiento. Cuéntanos tu propuesta en el formulario “Impulsa el futuro” y te contactaremos.' }
  ],

  /* Fotografías originales de actividades del programa, solo con autorización de uso.
     Mientras no haya ninguna aprobada, la página muestra ilustraciones. */
  fotos: [
    /* { src: 'img/dbf-actividad-01.jpg', alt: 'Descripción de la escena', autorizada: true, publicacion: 'publicado' } */
  ],

  /* Línea de crédito al final de la página (no es una sección de aliados) */
  credito: {
    texto: 'Del Barrio al Futuro se desarrolla en el marco del Fondo FLOU: Libertad y Oportunidades para Jóvenes, gestionado por SERAJ, con financiamiento de Nacional Monte de Piedad y la Conrad N. Hilton Foundation.',
    publicacion: 'publicado'
  }
};
