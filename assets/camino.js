/* “Nuestro camino”: todos los hitos de la línea del tiempo en un solo lugar.
   Para agregar un hito, añade un objeto a `hitos` en orden cronológico.
   - foto: { src, alt } con una fotografía original, o null para dejar el espacio preparado.
   - instituciones: organizadores y aliados (se muestran como etiquetas).
   - programas: solo para el hito con los programas (logotipos originales). */
window.DBU_CAMINO = {
  hitos: [
    { fecha: 'AGOSTO 2025', titulo: 'Nace Del Barrio al Universo',
      foto: { src: 'img/tl-2025-08.jpg', alt: 'Evento del programa Juventudes Autogestivas' },
      instituciones: ['INJUVE CDMX', 'Juventudes Autogestivas'],
      texto: 'Recibimos nuestro primer financiamiento a través del programa Juventudes Autogestivas para la Transformación del Instituto de la Juventud de la Ciudad de México (INJUVE), dando inicio a nuestra iniciativa de divulgación científica comunitaria e intergeneracional.' },
    { fecha: 'SEPTIEMBRE 2025', titulo: 'El universo llega al barrio',
      foto: { src: 'img/tl-2025-09.jpg', alt: 'Primeras actividades en Iztapalapa' },
      instituciones: ['Foro Urbano Huei Axayácatl', 'Iztapalapa'],
      texto: 'Realizamos nuestras primeras caravanas científicas en el Foro Urbano Huei Axayácatl, en Iztapalapa, acercando la biología, la química, la física y la astronomía a personas de todas las edades mediante experiencias interactivas.' },
    { fecha: 'NOVIEMBRE 2025', titulo: 'Nuestra primera Noche de las Estrellas',
      foto: { src: 'img/tl-2025-11.jpg', alt: 'Noche de las Estrellas en Ciudad Universitaria' },
      instituciones: ['UNAM', 'Ciudad Universitaria'],
      texto: 'Participamos por primera vez en Noche de las Estrellas, organizada en su sede de Ciudad Universitaria por el Instituto de Astronomía de la Universidad Nacional Autónoma de México (UNAM), compartiendo talleres, experimentos y charlas sobre astronomía y biología espacial.' },
    { fecha: 'FEBRERO 2026', titulo: 'La ciencia nos conecta con el mundo',
      foto: { src: 'img/tl-2026-02.jpg', alt: 'Gafete de la Society for Neuroscience' },
      instituciones: ['SfN'],
      texto: 'Recibimos financiamiento de la Society for Neuroscience (SfN), fortaleciendo nuestra iniciativa de divulgación científica comunitaria y ampliando nuestras oportunidades para acercar el conocimiento científico a las comunidades con respaldo internacional.' },
    { fecha: 'MARZO 2026', titulo: 'Un nuevo horizonte',
      foto: { src: 'img/tl-2026-03.jpg', alt: 'Materiales del Fondo FLOU' },
      instituciones: ['Fondo FLOU', 'Del Barrio al Futuro'],
      texto: 'Fuimos seleccionados en la segunda edición del Fondo FLOU con Del Barrio al Futuro, una iniciativa orientada al desarrollo integral, el fortalecimiento de trayectorias STEM y el acceso al trabajo digno de las juventudes.' },
    { fecha: 'MAYO 2026', titulo: 'Regresamos al barrio',
      foto: { src: 'img/tl-2026-05.jpg', alt: 'Taller con infancias' },
      instituciones: ['INJUVE CDMX', 'Juventudes Autogestivas'],
      texto: 'Por segundo año consecutivo, fuimos seleccionados como proyecto beneficiario del programa Juventudes Autogestivas para la Transformación del INJUVE, fortaleciendo la continuidad de nuestras caravanas científicas.' },
    { fecha: 'JULIO 2026', titulo: 'La ciencia llega al Zócalo de las Ciencias',
      foto: { src: 'img/tl-2026-07.jpg', alt: 'Stand en el Zócalo de las Ciencias' },
      instituciones: ['SECTEI', 'Alameda Central'],
      texto: 'Participamos en el Zócalo de las Ciencias, iniciativa de la Secretaría de Educación, Ciencia, Tecnología e Innovación de la Ciudad de México (SECTEI), compartiendo experiencias científicas interactivas con el público de la Alameda Central.' },
    { fecha: 'AGOSTO 2026', titulo: 'Compartimos la ciencia con las juventudes',
      foto: { src: 'img/exp/2026-08-13-festival-juventudes/01-m.jpg', alt: 'Festival de las Juventudes en UTOPÍA Mixiuhca' },
      instituciones: ['INJUVE CDMX', 'UTOPÍA Mixiuhca'],
      texto: 'Participamos en el Festival de las Juventudes, organizado por el INJUVE en UTOPÍA Mixiuhca, promoviendo la curiosidad científica mediante actividades interactivas de divulgación científica y observación solar.' },
    { fecha: 'SEPTIEMBRE – OCTUBRE 2026', titulo: 'Celebramos la cultura científica',
      foto: { src: 'img/exp/2026-09-27-dicc-meyehualco/01-m.jpg', alt: 'Día Internacional de la Cultura Científica en UTOPÍA Meyehualco' },
      instituciones: ['DICC', 'UTOPÍA Meyehualco', 'Café Cultural La Maroma'],
      texto: 'Nos sumamos a las celebraciones del Día Internacional de la Cultura Científica (DICC) en UTOPÍA Meyehualco y el Café Cultural La Maroma, promoviendo el diálogo y la participación de las comunidades en la construcción de una cultura científica.' },
    { fecha: 'OCTUBRE 2026', titulo: 'Conectamos la ciencia, las humanidades y las artes',
      foto: { src: 'img/exp/2026-10-09-synapsia-1/01-m.jpg', alt: 'Synapsia en el Corredor Universitario de San Ildefonso' },
      instituciones: ['Synapsia', 'UNAM', 'DGDC'],
      texto: 'Participamos en Synapsia, Festival de Ciencias, Humanidades y Artes impulsado por la UNAM, a través de su Dirección General de Divulgación de la Ciencia (DGDC), compartiendo experiencias científicas interactivas en el Corredor Universitario de San Ildefonso.' },
    { fecha: 'NOVIEMBRE 2026', titulo: 'Regresamos a Noche de las Estrellas',
      foto: { src: 'img/exp/2026-11-14-noche-estrellas/01-m.jpg', alt: 'Noche de las Estrellas 2026 en Ciudad Universitaria' },
      instituciones: ['UNAM', 'Ciudad Universitaria'],
      texto: 'Por segundo año consecutivo, participamos en Noche de las Estrellas en Ciudad Universitaria, consolidando nuestra carpa como un espacio de encuentro intergeneracional donde compartimos experiencias científicas mediante talleres, charlas y actividades interactivas.' },
    { fecha: 'NOVIEMBRE 2026', titulo: 'El universo llega a Yucatán',
      foto: { src: 'img/exp/2026-11-20-tiempo-ciencia/01-m.jpg', alt: 'Feria de Ciencia Tiempo de Ciencia UADY en el Colegio Libanés Peninsular' },
      instituciones: ['Colegio Libanés Peninsular', 'Tiempo de Ciencia', 'UADY'],
      texto: 'Iniciamos nuestra expansión territorial hacia Yucatán participando en la Feria de Ciencia del Colegio Libanés Peninsular, en el marco del programa Tiempo de Ciencia de la Universidad Autónoma de Yucatán (UADY), acercando nuevas experiencias científicas a la comunidad estudiantil.' },
    { fecha: 'NOVIEMBRE 2026', titulo: 'Impulsamos nuevas vocaciones científicas',
      foto: { src: 'img/exp/2026-11-25-explora-futuro/02-m.jpg', alt: 'Explora tu Futuro Científico en el Telebachillerato Comunitario de Molas' },
      instituciones: ['Explora tu Futuro Científico', 'Ciencia Cakotanú', 'Molas, Yucatán'],
      texto: 'Colaboramos con Ciencia Cakotanú e instituciones aliadas en la organización de la feria Explora tu Futuro Científico, en el Telebachillerato Comunitario de Molas, acercando oportunidades de exploración científica y académica a las juventudes de la comunidad.' },
    { fecha: 'DICIEMBRE 2026', titulo: 'Un universo de nuevas posibilidades',
      foto: null,
      instituciones: ['Equidad de género en STEM', 'Divulgación científica', 'Formación STEM'],
      texto: 'Evolucionamos hacia una plataforma de divulgación científica, formación y participación comunitaria, articulando tres programas complementarios que amplían nuestras posibilidades de acercar la ciencia a las comunidades y contribuir a su transformación.',
      programas: [
        { nombre: 'De Ellas al Universo', logo: 'img/deu-logo.png',
          texto: 'Promovemos la participación, visibilización y desarrollo de niñas, jóvenes y mujeres en las disciplinas STEM.' },
        { nombre: 'Del Barrio al Futuro', logo: 'img/dbf-imagotipo.png',
          texto: 'Impulsamos el desarrollo integral, el fortalecimiento de trayectorias STEM y el acceso al trabajo digno de las juventudes.' },
        { nombre: 'De Células a las Estrellas', logo: 'img/dbae-logo.png',
          texto: 'Acercamos las disciplinas STEM a las comunidades mediante caravanas científicas intergeneracionales, explorando la ciencia en todas sus escalas, desde las células hasta las estrellas.' }
      ] }
  ],
  cierre: {
    titulo: 'Nuestra historia apenas comienza',
    texto: 'Seguimos construyendo un universo de oportunidades, conectando comunidades, territorios y generaciones a través de la ciencia.'
  }
};

window.DBU_renderCamino = (tl, cierreEl) => {
  const D = window.DBU_CAMINO;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const camara = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const html = D.hitos.map(h => {
    let media;
    if (h.programas) {
      media = `<div class="hito-programas"><img class="madre" src="img/logo-color.png" alt="Del Barrio al Universo">
        <div class="logos">${h.programas.map(p => `<img src="${p.logo}" alt="${esc(p.nombre)}" loading="lazy">`).join('')}</div></div>`;
    } else if (h.foto) {
      media = `<div class="foto"><img src="${h.foto.src}" alt="${esc(h.foto.alt)}" loading="lazy"></div>`;
    } else {
      media = `<div class="foto pendiente" role="img" aria-label="Espacio para fotografía de ${esc(h.titulo)}">${camara}<span>Fotografía próximamente</span></div>`;
    }
    const inst = h.instituciones ? `<ul class="hito-inst">${h.instituciones.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : '';
    const prog = h.programas ? `<ul class="hito-prog">${h.programas.map(p => `<li><b>${esc(p.nombre)}</b><span>${esc(p.texto)}</span></li>`).join('')}</ul>` : '';
    return `<div class="hito rv"><span class="nodo"></span>${media}<span class="fecha">${esc(h.fecha)}</span><h3>${esc(h.titulo)}</h3>${inst}<p>${esc(h.texto)}</p>${prog}</div>`;
  }).join('');
  tl.insertAdjacentHTML('beforeend', html);
  if (cierreEl) {
    cierreEl.innerHTML = `<span class="nodo-fin" aria-hidden="true"></span>
      <div class="tina-cierre">${window.DBU_MASCOTA ? DBU_MASCOTA() : ''}</div>
      <h2>${esc(D.cierre.titulo)}</h2><p>${esc(D.cierre.texto)}</p>`;
  }
};
