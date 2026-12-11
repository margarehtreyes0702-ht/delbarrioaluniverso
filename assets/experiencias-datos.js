/* Base central de experiencias · Del Barrio al Universo
   ─────────────────────────────────────────────────────────────────────────────
   Un solo registro por experiencia. Los programas, las sedes y los indicadores la leen de aquí:
   nunca se copia una experiencia dentro de un programa.
   Las columnas están pensadas para pasar 1:1 a una hoja “Experiencias” de Google Sheets
   (panel administrativo) cuando se conecte; mientras tanto se editan en este archivo.

   Campos de cada registro
     id               identificador de la ficha y de su dirección (no cambiarlo nunca)
     registro         ID del registro histórico de actividades (EV-001…, PROV-…); uno por experiencia
     nombre           nombre de la experiencia, tal como se registró
     fecha            AAAA-MM-DD
     sede             sede responsable: id de DBU_SEDES_DBU ('cdmx', 'merida')
     lugar            ubicación efectiva de la actividad
     programas        uno o varios programas asociados (ids de DBU_PROGRAMAS)
     clasificacion    'propuesta' = vínculo temático propuesto, aún no confirmado
     proyecto         denominación histórica del proyecto con que se realizó
     tipos            tipos de actividad (ids de DBU_TIPOS)
     modalidad        'Presencial' | 'Virtual'  (los contadores de experiencias presenciales usan esta columna)
     actividades      lista de actividades realizadas, solo si están documentadas
     descripcion      reseña breve; solo lo documentado. Vacía = no se muestra
     resultados       solo lo documentado. Vacío = no se muestra
     participaciones  número registrado; null = sin dato aprobado
     conteo           'exacto' | 'aproximado' | 'incompleto' | null
     fotos            [{ src, mini, alt }] solo fotografías originales con autorización de uso;
                      mini (opcional) = versión ligera para tarjetas; src = tamaño completo (ficha y galería)
     videos           [{ url, titulo }]
     organizan / aliados / financian / anfitrion   atribuciones según el registro de cada actividad
     verificacion     'verificado' | 'en revision'
     publicacion      'publicado' | 'borrador' | 'revision'  (solo 'publicado' sale en la página)
     destacada        1, 2 o 3 = orden en “Experiencias destacadas”; false = no destacada
     enlace           (obsoleto) cada experiencia vive en su propia ficha

   Información interna (listas de asistencia, constancias, carpetas, datos personales) NO va aquí. */

window.DBU_SEDES_DBU = [
  { id: 'cdmx', nombre: 'Ciudad de México', corto: 'CDMX',
    texto: 'Desde los barrios y espacios comunitarios de la capital, acercamos la ciencia a diferentes públicos mediante caravanas, talleres, festivales y experiencias intergeneracionales.',
    foto: { src: 'img/tl-2025-09.jpg', alt: 'Caravana científica en el Foro Urbano Huei Axayácatl, Iztapalapa' } },
  { id: 'merida', nombre: 'Yucatán', corto: 'Yucatán',
    texto: 'Extendemos nuestra presencia al sureste de México, construyendo nuevas oportunidades de participación y acercamiento a la ciencia mediante la colaboración con comunidades e instituciones locales.',
    foto: { src: 'img/exp/2026-11-20-tiempo-ciencia/01-m.jpg', alt: 'Estudiantes en la Feria de Ciencia Tiempo de Ciencia UADY, Colegio Libanés Peninsular' } }
];

window.DBU_PROGRAMAS = {
  dcae: { nombre: 'De Células a las Estrellas', pagina: 'programas/de-celulas-a-las-estrellas/index.html' },
  dbf:  { nombre: 'Del Barrio al Futuro', pagina: 'programas/del-barrio-al-futuro/index.html', inicio: '2026-01' },
  deu:  { nombre: 'De Ellas al Universo', pagina: 'programas/de-ellas-al-universo/index.html', inicio: '2026-12' },
  /* Actividades sin atribución histórica confirmada a un programa actual (programas: []) */
  antecedentes: { nombre: 'Antecedentes de Del Barrio al Universo', pagina: '', virtual: true }
};

window.DBU_TIPOS = {
  caravana:   'Caravana científica',
  taller:     'Taller y experimentación',
  astronomia: 'Observación astronómica',
  juego:      'Ciencia a través del juego',
  encuentro:  'Encuentro con la ciencia',
  materiales: 'Materiales de divulgación',
  feria:      'Feria científica',
  festival:   'Festival',
  charla:     'Charla de divulgación',
  formativa:  'Experiencia formativa'
};

{
  const DBU = 'Del Barrio al Universo';
  const CARAVANA = 'Caravana científica con experiencias interactivas de biología, química, física y astronomía para personas de todas las edades.';
  const x = (id, registro, fecha, nombre, sede, lugar, tipos, extra = {}) => Object.assign({
    id, registro, nombre, fecha, sede, lugar, tipos, modalidad: 'Presencial', actividades: [],
    programas: ['dcae'], clasificacion: 'propuesta', proyecto: DBU,
    descripcion: '', resultados: '', participaciones: null, conteo: null,
    fotos: [], videos: [], organizan: [], aliados: [], financian: [], anfitrion: '',
    verificacion: 'verificado', publicacion: 'publicado', destacada: false, enlace: ''
  }, extra);

  window.DBU_EXPERIENCIAS = [
    x('2025-09-27-caravana-huei', 'EV-001', '2025-09-27', 'Caravana científica intergeneracional', 'cdmx', 'Foro Urbano Huei Axayácatl, Iztapalapa', ['caravana'],
      { descripcion: CARAVANA, fotos: [{ src: 'img/tl-2025-09.jpg', alt: 'Niñas, niños y personas adultas en una actividad de la caravana en el Foro Urbano Huei Axayácatl' }] }),
    x('2025-10-11-caravana-huei', 'EV-002', '2025-10-11', 'Caravana científica intergeneracional', 'cdmx', 'Foro Urbano Huei Axayácatl, Iztapalapa', ['caravana'], { descripcion: CARAVANA }),
    x('2025-11-08-caravana-huei', 'EV-003', '2025-11-08', 'Caravana científica intergeneracional', 'cdmx', 'Foro Urbano Huei Axayácatl, Iztapalapa', ['caravana'], { descripcion: CARAVANA }),
    x('2025-11-22-caravana-huei', 'EV-004', '2025-11-22', 'Caravana científica intergeneracional', 'cdmx', 'Foro Urbano Huei Axayácatl, Iztapalapa', ['caravana'], { descripcion: CARAVANA }),
    x('2025-11-29-noche-estrellas', 'EV-005', '2025-11-29', 'Noche de las Estrellas', 'cdmx', 'Las Islas, Ciudad Universitaria, UNAM', ['astronomia', 'encuentro'],
      { descripcion: 'Nuestra primera participación en Noche de las Estrellas, con talleres, experimentos y charlas sobre astronomía y biología espacial.',
        organizan: ['Instituto de Astronomía, UNAM'], fotos: [{ src: 'img/tl-2025-11.jpg', alt: 'Actividad de Del Barrio al Universo en Noche de las Estrellas, Ciudad Universitaria' }] }),
    x('2026-04-24-wild-planet', 'EV-016', '2026-04-24', 'Wild Planet 2026', 'cdmx', 'Más Preparación, Plantel Lindavista', ['taller']),
    x('2026-06-26-zocalo-solar', 'EV-008', '2026-06-26', 'Zócalo de las Ciencias: Observación solar', 'cdmx', 'Alameda Central', ['astronomia', 'encuentro'], { organizan: ['SECTEI'] }),
    x('2026-07-20-rally', 'EV-009', '2026-07-20', 'Rally científico: Exploradores de la ciencia', 'cdmx', 'Centro Comunitario El Triunfo de Becerra', ['juego'], { descripcion: 'Rally integrado por estaciones con experimentos, retos y dinámicas lúdicas para acercar conceptos científicos de manera práctica a niñas, niños y jóvenes.' }),
    x('2026-07-20-pasaporte-lunar', 'EV-010', '2026-07-20', 'Pasaporte lunar: bitácora de exploración', 'cdmx', 'Jardín Flotante Tlallipan', ['astronomia', 'juego'], { descripcion: 'Circuito interactivo con actividades sobre las fases de la Luna, sus características, la exploración espacial y el peso de las personas en la superficie lunar.' }),
    x('2026-07-21-microscopio', 'EV-011', '2026-07-21', 'Observaciones al microscopio', 'cdmx', 'Centro Comunitario El Triunfo de Becerra', ['taller'], { descripcion: 'Actividad práctica en la que las personas participantes conocieron el funcionamiento básico del microscopio y observaron distintas muestras para identificar estructuras y detalles no visibles a simple vista.' }),
    x('2026-07-23-laboratorio', 'EV-012', '2026-07-23', 'Laboratorio de científico loco', 'cdmx', 'Centro Comunitario El Triunfo de Becerra', ['taller'], { descripcion: 'Taller de experimentación con demostraciones sencillas y seguras para explicar fenómenos científicos y su relación con situaciones de la vida cotidiana.' }),
    x('2026-07-31-zocalo-neuro', 'EV-013', '2026-07-31', 'Zócalo de las Ciencias: Neurociencia en acción', 'cdmx', 'Alameda Central', ['taller', 'encuentro'],
      { descripcion: 'Neurociencia en acción: enciende tu cerebro. Participamos por primera vez en el Zócalo de las Ciencias, organizado por la SECTEI de la Ciudad de México en la Alameda Central, y compartimos el encuentro con más de 35 instituciones públicas y privadas dedicadas a acercar la ciencia a la sociedad.',
        organizan: ['SECTEI'], destacada: 2,
        fotos: [{ src: 'img/tl-2026-07.jpg', alt: 'Stand de Del Barrio al Universo en el Zócalo de las Ciencias' }] }),
    x('2026-08-03-neuro-mixiuhca', 'EV-014', '2026-08-03', 'Neurociencia en acción: enciende tu cerebro', 'cdmx', 'UTOPÍA Mixiuhca', ['taller'], { descripcion: 'Jornada con juegos, retos y dinámicas para conocer de manera accesible el funcionamiento del cerebro, la percepción, la memoria, los sentidos y la coordinación.' }),
    /* Lugar según el registro de actividades (hoja “Gestión de eventos y actividades”, EV-015). */
    x('2026-08-13-festival-juventudes', 'EV-015', '2026-08-13', 'Festival de las Juventudes: Código de colores y observación solar', 'cdmx', 'UTOPÍA Mixiuhca', ['festival', 'astronomia'],
      { organizan: ['INJUVE'], aliados: ['SICE'] }),
    x('2026-09-27-dicc-meyehualco', 'EV-017', '2026-09-27', 'Celebración del Día Internacional de la Cultura Científica', 'cdmx', 'UTOPÍA Meyehualco', ['encuentro'],
      { descripcion: 'Celebración del Día Internacional de la Cultura Científica (DICC), promoviendo el diálogo y la participación de las comunidades en la construcción de una cultura científica.' }),
    x('2026-10-01-dicc-maroma', 'EV-018', '2026-10-01', 'Festival por el Día Internacional de la Cultura Científica', 'cdmx', 'Café Cultural La Maroma', ['festival'],
      { descripcion: 'Festival por el Día Internacional de la Cultura Científica (DICC), promoviendo el diálogo y la participación de las comunidades en la construcción de una cultura científica.' }),
    x('2026-10-09-synapsia-1', 'EV-019', '2026-10-09', 'Synapsia 2026: primera jornada', 'cdmx', 'Corredor Universitario de San Ildefonso', ['festival'],
      { descripcion: 'Synapsia, Festival de Ciencias, Humanidades y Artes impulsado por la UNAM a través de su Dirección General de Divulgación de la Ciencia (DGDC).',
        organizan: ['UNAM · DGDC'] }),
    x('2026-10-10-synapsia-2', 'EV-020', '2026-10-10', 'Synapsia 2026: segunda jornada', 'cdmx', 'Corredor Universitario de San Ildefonso', ['festival'],
      { descripcion: 'Synapsia, Festival de Ciencias, Humanidades y Artes impulsado por la UNAM a través de su Dirección General de Divulgación de la Ciencia (DGDC).',
        organizan: ['UNAM · DGDC'] }),
    x('2026-11-14-noche-estrellas', 'PROV-2026-11-14', '2026-11-14', 'Noche de las Estrellas 2026', 'cdmx', 'Las Islas, Ciudad Universitaria, UNAM', ['astronomia', 'encuentro'],
      { descripcion: 'Por segundo año consecutivo, nuestra carpa fue un espacio de encuentro intergeneracional con talleres, charlas y actividades interactivas.',
        organizan: ['UNAM'], destacada: 1 }),
    x('2026-11-20-tiempo-ciencia', 'PROV-2026-11-20', '2026-11-20', 'Feria de Ciencia: Tiempo de Ciencia UADY', 'merida', 'Colegio Libanés Peninsular', ['feria'],
      { descripcion: 'Feria de Ciencia del Colegio Libanés Peninsular, en el marco del programa Tiempo de Ciencia de la Universidad Autónoma de Yucatán (UADY).',
        organizan: ['Colegio Libanés Peninsular'], aliados: ['Tiempo de Ciencia · UADY'] }),
    x('2026-11-25-explora-futuro', 'PROV-2026-11-25', '2026-11-25', 'Explora tu Futuro Científico – Feria de Ciencias 2026', 'merida', 'Telebachillerato Comunitario, plantel Molas', ['feria'],
      { descripcion: 'Feria organizada en colaboración con Ciencia Cakotanú e instituciones aliadas, acercando oportunidades de exploración científica y académica a las juventudes de Molas.',
        aliados: ['Ciencia Cakotanú'], anfitrion: 'Telebachillerato Comunitario de Molas', destacada: 3 })
  ];

  /* Galerías: fotografías originales de las carpetas de cada experiencia, optimizadas en
     img/exp/<id>/NN.jpg (1400 px) y NN-m.jpg (720 px, miniatura). Se añaden después de las ya
     publicadas. Para sumar fotos: guardar los archivos con la numeración siguiente y subir el número. */
  const GALERIAS = {
    '2025-09-27-caravana-huei': 3,
    '2025-10-11-caravana-huei': 3,
    '2025-11-08-caravana-huei': 3,
    '2025-11-22-caravana-huei': 3,
    '2025-11-29-noche-estrellas': 3,
    '2026-04-24-wild-planet': 2,
    '2026-06-26-zocalo-solar': 3,
    '2026-07-20-pasaporte-lunar': 2,
    '2026-07-20-rally': 3,
    '2026-07-21-microscopio': 2,
    '2026-07-23-laboratorio': 2,
    '2026-07-31-zocalo-neuro': 3,
    '2026-08-03-neuro-mixiuhca': 2,
    '2026-08-13-festival-juventudes': 2,
    '2026-09-27-dicc-meyehualco': 2,
    '2026-10-01-dicc-maroma': 2,
    '2026-10-09-synapsia-1': 2,
    '2026-10-10-synapsia-2': 2,
    '2026-11-14-noche-estrellas': 2,
    '2026-11-20-tiempo-ciencia': 2,
    '2026-11-25-explora-futuro': 2
  };
  window.DBU_EXPERIENCIAS.forEach(e => {
    for (let n = 1; n <= (GALERIAS[e.id] || 0); n++) {
      const b = 'img/exp/' + e.id + '/' + String(n).padStart(2, '0');
      e.fotos.push({ src: b + '.jpg', mini: b + '-m.jpg', alt: e.nombre + ' en ' + e.lugar + ': fotografía ' + (e.fotos.length + 1) });
    }
  });
}

/* Indicadores: solo se muestran los que tienen información aprobada.
   'calculo' se obtiene de los registros publicados; 'valor' es un dato aprobado capturado a mano.
   Mientras un indicador tenga valor null y no sea calculable, queda oculto. */
window.DBU_INDICADORES = [
  { id: 'actividades', etiqueta: 'Actividades científicas realizadas', calculo: 'actividades' },
  { id: 'espacios', etiqueta: 'Comunidades y espacios alcanzados', calculo: 'espacios' },
  { id: 'sedes', etiqueta: 'Sedes con presencia', calculo: 'sedes' },
  { id: 'participaciones', etiqueta: 'Participaciones registradas', nota: 'Una persona puede participar en varias actividades: no son personas únicas.', valor: null },
  { id: 'unicos', etiqueta: 'Asistentes únicos', valor: null },
  { id: 'alcance', etiqueta: 'Alcance estimado', nota: 'Estimación, no registro.', valor: null },
  { id: 'horas', etiqueta: 'Horas de actividades científicas', nota: 'Horas efectivas de actividad, no horas de voluntariado.', valor: null },
  { id: 'colaboradoras', etiqueta: 'Personas colaboradoras', valor: null }
];
window.DBU_DATOS_ACTUALIZADOS = 'diciembre de 2026';
