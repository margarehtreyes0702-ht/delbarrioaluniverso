/* ─────────────────────────────────────────────────────────────────────────────
   Del Barrio al Universo · Perfiles del equipo
   Panel administrativo de la página «Nuestro equipo»: edita aquí y la página se actualiza sola.

   Cada persona tiene UN solo registro, aunque tenga varias responsabilidades
   (usa varias categorías, sedes, programas o áreas en el mismo perfil).

   Columnas de cada perfil
     id                 identificador único (sin espacios ni acentos)
     nombre             nombre público
     cargo              cargo o función aprobada
     categorias         una o varias: 'direccion' | 'territorial' | 'programa' | 'permanente' | 'colaborador'
                          direccion    → Fundación y dirección general (perfil destacado)
                          territorial  → Coordinación territorial (aparece en la tarjeta de su sede)
                          programa     → Responsable de programa
                          permanente   → Equipo permanente
                          colaborador  → Colabora ocasionalmente en eventos
                        Son opciones de administración: no hay que crear esos cargos.
     sedes              ids de DBU_SEDES_DBU ('cdmx', 'merida')
     programas          ids de DBU_PROGRAMAS ('dcae', 'dbf', 'deu')
     areas              ids de DBU_AREAS_EQUIPO (abajo)
     semblanza          lista de párrafos públicos, solo información validada
     semblanzaAmpliada  lista de párrafos que se muestran con «Leer semblanza completa»
     funciones          lista breve de funciones aprobadas (opcional)
     foto               { src, alt }  → solo se publica si fotoAutorizada = true
     fotoAutorizada     true cuando la persona autorizó publicar su fotografía
     enlaces            [{ etiqueta, url }] redes profesionales o página personal (https://)
     enlacesAutorizados true cuando la persona autorizó publicar sus enlaces
     orden              número: menor aparece primero
     visible            true | false  (visibilidad pública)
     publicacion        'publicado' | 'revision' | 'borrador'  → solo 'publicado' aparece
     menor              true si es menor de edad → nunca se publica

   Nunca agregues teléfonos personales, correos privados, documentos de identidad ni expedientes:
   la página no los muestra, pero tampoco deben vivir en este archivo público.
   ───────────────────────────────────────────────────────────────────────────── */

/* Áreas funcionales de participación (las mismas del formulario «Unirme al equipo»).
   No son departamentos formales ni tienen responsables asignados. */
window.DBU_AREAS_EQUIPO = [
  { id: 'voluntariado', nombre: 'Voluntariado y staff', texto: 'Apoyo operativo, logística, preparación de materiales y atención a participantes.', icono: 'manos', color: '#00A1AF' },
  { id: 'facilitacion', nombre: 'Facilitación científica', texto: 'Talleres, demostraciones, experimentos, juegos científicos y observación astronómica.', icono: 'matraz', color: '#FD6011' },
  { id: 'charlas', nombre: 'Charlas y divulgación oral', texto: 'Pláticas, conferencias, conversatorios y experiencias de comunicación científica.', icono: 'micro', color: '#773FC0' },
  { id: 'comunicacion', nombre: 'Comunicación, diseño y creatividad', texto: 'Materiales visuales, contenidos digitales, fotografía, video y difusión.', icono: 'camara', color: '#FDA504' },
  { id: 'desarrollo', nombre: 'Desarrollo científico, educativo y evaluación', texto: 'Diseño de experiencias educativas, revisión de contenidos científicos y evaluación de impacto.', icono: 'libro', color: '#01BEC7' },
  { id: 'planeacion', nombre: 'Planeación, gestión y vinculación', texto: 'Desarrollo de proyectos, coordinación, gestión de recursos y construcción de alianzas.', icono: 'red', color: '#061A4F' }
];

/* Estructura territorial: cómo se coordina cada sede.
   coordinacion: id del perfil que coordina la sede (o '' si aún no se aprueba).
   dependeDe:    texto público opcional, p. ej. 'Dirección general', si así se aprueba.
   Para una sede nueva, agrégala en DBU_SEDES_DBU (experiencias-datos.js) y aquí. */
window.DBU_EQUIPO_SEDES = {
  cdmx: { coordinacion: '', dependeDe: '' },
  merida: { coordinacion: 'angel-pool', dependeDe: '' }
};

window.DBU_EQUIPO = [
  {
    id: 'margareht-reyes', nombre: 'Margareht Reyes Aldana',
    cargo: 'Fundadora y directora general de Del Barrio al Universo',
    categorias: ['direccion'], sedes: ['cdmx', 'merida'], programas: [], areas: [],
    semblanza: [
      'Investigadora, maestra en Ciencias Bioquímicas y divulgadora de la ciencia, comprometida con la democratización del conocimiento científico y tecnológico.',
      'Su trabajo conecta la investigación científica, la educación, la innovación y el desarrollo comunitario, impulsando iniciativas que buscan reducir las barreras de acceso a la ciencia y ampliar las oportunidades de participación de personas de distintas generaciones.',
      'Como fundadora y directora general de Del Barrio al Universo, lidera su visión estratégica, el desarrollo de sus programas, la construcción de alianzas y su expansión hacia nuevos territorios.'
    ],
    semblanzaAmpliada: [], funciones: [],
    foto: { src: 'img/equipo/margareht-reyes.jpg', alt: 'Fotografía de Margareht Reyes Aldana' }, fotoAutorizada: true, enlaces: [], enlacesAutorizados: false,
    orden: 1, visible: true, publicacion: 'publicado'
  },
  {
    id: 'angel-pool', nombre: 'Ángel Rafael Pool Cen',
    cargo: 'Coordinador y representante de la sede Yucatán',
    categorias: ['territorial'], sedes: ['merida'], programas: [], areas: [],
    semblanza: [
      'Impulsa el desarrollo de actividades científicas, la vinculación local y el fortalecimiento de la comunidad de Del Barrio al Universo en Yucatán.'
    ],
    semblanzaAmpliada: [],
    funciones: ['Coordinación de actividades locales', 'Articulación de colaboradores', 'Vinculación con comunidades e instituciones', 'Comunicación con la dirección general'],
    foto: { src: 'img/equipo/angel-pool.jpg', alt: 'Fotografía de Ángel Rafael Pool Cen' }, fotoAutorizada: true, enlaces: [], enlacesAutorizados: false,
    orden: 1, visible: true, publicacion: 'publicado'
  },
  /* Perfiles registrados, pendientes de aprobación para publicarse */
  { id: 'alfredo-fernandez', nombre: 'Alfredo Fernández', cargo: 'Coordinación de medios y comunicación',
    categorias: ['permanente'], sedes: ['cdmx'], programas: [], areas: ['comunicacion'],
    semblanza: [], semblanzaAmpliada: [], funciones: [], foto: null, fotoAutorizada: false, enlaces: [], enlacesAutorizados: false,
    orden: 10, visible: true, publicacion: 'revision' },
  { id: 'dulce-granados', nombre: 'Dulce Granados', cargo: 'Coordinación de experiencias científicas',
    categorias: ['permanente'], sedes: ['cdmx'], programas: [], areas: ['facilitacion'],
    semblanza: [], semblanzaAmpliada: [], funciones: [], foto: null, fotoAutorizada: false, enlaces: [], enlacesAutorizados: false,
    orden: 11, visible: true, publicacion: 'revision' },
  { id: 'alberto-garcia', nombre: 'Alberto García', cargo: 'Coordinación de registro de participantes',
    categorias: ['permanente'], sedes: ['cdmx'], programas: [], areas: ['planeacion'],
    semblanza: [], semblanzaAmpliada: [], funciones: [], foto: null, fotoAutorizada: false, enlaces: [], enlacesAutorizados: false,
    orden: 12, visible: true, publicacion: 'revision' }
];
