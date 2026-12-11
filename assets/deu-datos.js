/* De Ellas al Universo · contenido editable de la página del programa
   ------------------------------------------------------------------
   Todo lo que cambia con el tiempo vive aquí. Cada elemento tiene un estado de
   publicación: 'borrador', 'revision' o 'publicado'. Solo se muestra lo publicado;
   si una sección se queda sin nada publicado, se oculta sola.
   Los nombres de los campos corresponden 1:1 con columnas de una futura hoja “Programas”
   del panel (Apps Script), para poder conectarla sin cambiar la página.

   Aquí NO van datos personales, registros de participantes, información de menores
   ni documentos internos: esta información es pública.

   Las actividades (ediciones de las órbitas, talleres, etc.) NO se capturan aquí:
   se registran en la hoja central “Caravanas” con Programa = deu (y, para una órbita,
   su clave: deu-creditos o deu-bitacora; por ejemplo “deu, deu-creditos”). */
window.DBU_PROGRAMA_DEU = {
  general: {
    id: 'deu',
    nombre: 'De Ellas al Universo',
    lema: 'El universo también se construye con ellas.',
    descripcion: 'Participación, visibilidad y desarrollo de niñas y mujeres en STEM.',
    publicacion: 'publicado'
  },

  /* Nuestro propósito · cinco objetivos conectados */
  objetivos: [
    { id: 'visibilizar', nombre: 'Visibilizar a las mujeres en STEM', icono: 'visibilizar', publicacion: 'publicado',
      texto: 'Reconocer y comunicar las contribuciones de mujeres de distintas generaciones, disciplinas y contextos.' },
    { id: 'vocaciones', nombre: 'Despertar vocaciones científicas', icono: 'vocaciones', publicacion: 'publicado',
      texto: 'Acercar la ciencia y la tecnología a niñas y adolescentes mediante experiencias que estimulen su curiosidad, creatividad y confianza.' },
    { id: 'capacidades', nombre: 'Fortalecer capacidades', icono: 'capacidades', publicacion: 'publicado',
      texto: 'Promover el desarrollo de conocimientos, habilidades científicas, competencias tecnológicas y herramientas para construir trayectorias con mayor autonomía.' },
    { id: 'redes', nombre: 'Construir redes y comunidad', icono: 'comunidad', publicacion: 'publicado',
      texto: 'Impulsar espacios de encuentro, intercambio de experiencias, colaboración y acompañamiento.' },
    { id: 'liderazgo', nombre: 'Promover el liderazgo femenino', icono: 'liderazgo', publicacion: 'publicado',
      texto: 'Contribuir a que más mujeres participen activamente en proyectos científicos, tecnológicos, educativos y de transformación social.' }
  ],

  /* Nuestras órbitas · líneas de acción.
     programaEventos: clave con la que se marcan sus ediciones en la hoja “Caravanas”.
     sedes: dónde se realiza; [] o 'virtual' si no depende de una sede. */
  orbitas: [
    { id: 'fuera-de-los-creditos', nombre: 'Fuera de los Créditos', frecuencia: 'Un encuentro virtual al mes',
      modalidad: 'Virtual', sedes: ['virtual'], icono: 'creditos', color: '#0CB7E8', programaEventos: 'deu-creditos',
      publicacion: 'publicado',
      texto: [
        'Cada mes nos recomendamos películas, series, documentales o libros y elegimos una obra entre todas. A partir de ella conversamos sobre los aportes de las mujeres en la ciencia, cómo se cuentan sus historias y a quiénes les faltó reconocimiento.',
        'Puedes sumarte aunque todavía no hayas terminado la obra. Quienes quieran seguir la conversación pueden crear juntas una recomendación, un carrusel o un video breve para compartir lo que descubrieron y dar a conocer a más mujeres que hacen ciencia.'
      ] },
    { id: 'bitacora-camara-accion', nombre: 'Bitácora, cámara, acción', frecuencia: 'Conversaciones virtuales con mujeres que hacen ciencia',
      modalidad: 'Virtual', sedes: ['virtual'], icono: 'bitacora', color: '#FC8E03', programaEventos: 'deu-bitacora',
      publicacion: 'publicado',
      texto: [
        'En cada edición, una invitada abre su bitácora de trabajo y cuenta la historia detrás de una nota de campo, un boceto, una gráfica o un cuaderno de código. Así conocemos sus aportes en sus propias palabras y descubrimos cómo se hace ciencia desde distintos campos y trayectorias.',
        'Después abrimos la conversación para hacer preguntas y compartir experiencias. El encuentro permite que personas de distintas generaciones e intereses se conozcan, intercambien ideas y encuentren afinidades para colaborar.'
      ] }
  ],

  /* Mujeres en todos los universos del conocimiento · áreas temáticas.
     Representan la diversidad de disciplinas; no implican una oferta formativa en cada una. */
  areas: [
    { id: 'astronomia', nombre: 'Astronomía y ciencias espaciales', icono: 'astronomia', publicacion: 'publicado' },
    { id: 'biologia', nombre: 'Biología y ciencias de la vida', icono: 'biologia', publicacion: 'publicado' },
    { id: 'neuro', nombre: 'Neurociencias', icono: 'neuro', publicacion: 'publicado' },
    { id: 'quimica', nombre: 'Química y bioquímica', icono: 'quimica', publicacion: 'publicado' },
    { id: 'fisica', nombre: 'Física y matemáticas', icono: 'fisica', publicacion: 'publicado' },
    { id: 'salud', nombre: 'Medicina y ciencias de la salud', icono: 'salud', publicacion: 'publicado' },
    { id: 'ambiente', nombre: 'Medioambiente y sostenibilidad', icono: 'ambiente', publicacion: 'publicado' },
    { id: 'programacion', nombre: 'Programación y desarrollo tecnológico', icono: 'programacion', publicacion: 'publicado' },
    { id: 'ia', nombre: 'Inteligencia artificial y ciencia de datos', icono: 'ia', publicacion: 'publicado' },
    { id: 'ciber', nombre: 'Ciberseguridad', icono: 'ciber', publicacion: 'publicado' },
    { id: 'ingenieria', nombre: 'Ingeniería, robótica e innovación', icono: 'ingenieria', publicacion: 'publicado' }
  ],

  /* Ciencia entre generaciones. persona: cómo se dibuja su ilustración (estilo, pelo, piel 0–5, ropa). */
  generaciones: [
    { id: 'ninas', nombre: 'Niñas', color: '#0CB7E8',
      persona: { estilo: 'trenzas', pelo: 'castano', piel: 3, edad: 'nina', ropa: '#0CB7E8', acento: '#FC8E03' }, publicacion: 'publicado',
      texto: 'Descubrir la ciencia mediante experiencias que despierten la curiosidad, la imaginación y la confianza en sus propias capacidades.' },
    { id: 'adolescentes', nombre: 'Adolescentes', color: '#773FC0',
      persona: { estilo: 'coleta', pelo: 'negro', piel: 4, ropa: '#773FC0' }, publicacion: 'publicado',
      texto: 'Explorar intereses, vocaciones científicas, posibilidades educativas y diferentes disciplinas STEM.' },
    { id: 'jovenes', nombre: 'Mujeres jóvenes', color: '#781A81',
      persona: { estilo: 'afro', pelo: 'negro', piel: 5, ropa: '#781A81', aretes: true, acento: '#FC8E03' }, publicacion: 'publicado',
      texto: 'Fortalecer conocimientos, habilidades, autonomía y trayectorias académicas y profesionales.' },
    { id: 'adultas', nombre: 'Mujeres adultas', color: '#FC8E03',
      persona: { estilo: 'corto', pelo: 'canas', piel: 1, lentes: true, edad: 'mayor', ropa: '#FC8E03', cuello: '#fff' }, publicacion: 'publicado',
      texto: 'Compartir experiencias, desarrollar nuevas habilidades, participar en comunidades científicas y tecnológicas, ejercer liderazgo e inspirar a otras generaciones.' }
  ],

  /* Una comunidad que transforma · cuatro dimensiones */
  comunidad: [
    { id: 'aprender', nombre: 'Aprender juntas.', icono: 'aprender', publicacion: 'publicado' },
    { id: 'compartir', nombre: 'Compartir experiencias.', icono: 'compartir', publicacion: 'publicado' },
    { id: 'redes', nombre: 'Construir redes.', icono: 'comunidad', publicacion: 'publicado' },
    { id: 'impulsar', nombre: 'Impulsar nuevas oportunidades.', icono: 'impulsar', publicacion: 'publicado' }
  ],

  /* Fotografías públicas. Solo se muestran las que tienen autorizada:true y publicacion:'publicado'.
     Mientras no haya, la página usa ilustraciones. Ejemplo:
     { src: 'img/deu-2027-01.jpg', alt: 'Descripción de la fotografía', autorizada: true, publicacion: 'publicado' } */
  fotos: [],

  faq: [
    { pregunta: '¿Qué es De Ellas al Universo?', publicacion: 'publicado',
      respuesta: 'Es un programa de Del Barrio al Universo que busca fortalecer la participación, visibilidad y desarrollo de niñas, adolescentes y mujeres en la ciencia, la tecnología, la ingeniería y las matemáticas.' },
    { pregunta: '¿A quién está dirigido?', publicacion: 'publicado',
      respuesta: 'A niñas, adolescentes y mujeres de distintas edades, contextos, intereses y trayectorias educativas o profesionales.' },
    { pregunta: '¿Necesito tener conocimientos científicos o tecnológicos?', publicacion: 'publicado',
      respuesta: 'No necesitas tener experiencia previa para acercarte a la iniciativa. Las características y requisitos de cada actividad se comunicarán en su convocatoria correspondiente.' },
    { pregunta: '¿Cómo puedo conocer las próximas actividades?', publicacion: 'publicado',
      respuesta: 'Consulta la sección de próximos eventos y las redes sociales oficiales de Del Barrio al Universo.' },
    { pregunta: '¿Cómo puedo compartir mis conocimientos o experiencia?', publicacion: 'publicado',
      respuesta: 'Completa el formulario general de colaboradores e indica tu interés en participar en De Ellas al Universo.' },
    { pregunta: '¿Puedo solicitar una actividad para mi escuela o comunidad?', publicacion: 'publicado',
      respuesta: 'Sí. Puedes registrar tu solicitud mediante el formulario de actividades comunitarias. Su realización estará sujeta a disponibilidad, recursos y viabilidad.' },
    { pregunta: '¿Cómo puede colaborar mi organización?', publicacion: 'publicado',
      respuesta: 'Mediante alianzas, aportaciones, recursos, espacios, servicios y oportunidades de colaboración. Las propuestas pueden registrarse en el formulario general de aportaciones y alianzas.' }
  ],

  /* Enlaces a actividades y formularios generales (no se crean formularios propios) */
  enlaces: {
    eventos: 'eventos.html?programa=deu',
    equipo: 'solicitud.html?interes=equipo&programa=deu',
    actividad: 'solicitud.html?interes=caravana&programa=deu',
    aportaciones: 'solicitud.html?interes=donar&programa=deu',
    publicacion: 'publicado'
  }
};
