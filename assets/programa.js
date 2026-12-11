/* Páginas de programa · componentes reutilizables
   Leen el contenido de un objeto global (data-fuente en <body>, p. ej. DBU_PROGRAMA_DBF) y
   dibujan los bloques marcados con data-bloque. Solo se muestra lo que tiene publicacion:'publicado';
   una sección con data-requiere="bloque" se oculta sola si su bloque no tiene nada publicado. */
{
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pub = x => x && x.publicacion === 'publicado';
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;

  /* Iconografía propia (trazo) */
  const ICONOS = {
    datos: '<path d="M4 20V11M9.5 20V5M15 20v-6M20.5 20V8"/><circle cx="4" cy="8" r="1.6"/><circle cx="9.5" cy="2.8" r="1.2"/><path d="M2 20h20"/>',
    ia: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 14.5l2-5 2 5M10.7 13h2.6"/>',
    ciber: '<path d="M12 2l8 3.5V11c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5.5z"/><rect x="9" y="10.5" width="6" height="5" rx="1"/><path d="M10 10.5V9a2 2 0 0 1 4 0v1.5"/>',
    nube: '<path d="M7 17a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.4 9 4 4 0 0 1 18 17z"/><path d="M9 21v-4M15 21v-4M12 21v-4"/>',
    personal: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21c.5-4 3.3-6.5 7-6.5s6.5 2.5 7 6.5"/><path d="M17.5 3.5l1 1M20 7h-1.2M6.5 3.5l-1 1M4 7h1.2"/>',
    bienestar: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/><path d="M12 7v5M9.5 11c1 .8 1.8 1 2.5 1s1.5-.2 2.5-1"/>',
    sociolaboral: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M3 12.5h18"/><path d="M10.5 12.5v2h3v-2"/>',
    economica: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-1-1.6-1.6-2.8-1.6-1.6 0-2.8.9-2.8 2.1 0 2.8 5.8 1.4 5.8 4.4 0 1.2-1.3 2.1-3 2.1-1.3 0-2.5-.6-3-1.6M12 5.8v1.8M12 16.4v1.8"/>',
    especializada: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M13.5 4l-3 16"/>',
    practico: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    mentorias: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0M14 15.6a4.3 4.3 0 0 1 7.5 3"/><path d="M11 9.5l3 .5"/>',
    masterclasses: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21l4-5 4 5"/><path d="M7 9l3 2-3 2M12 13h5"/>',
    comunidad: '<circle cx="12" cy="5" r="2.4"/><circle cx="4.5" cy="17" r="2.4"/><circle cx="19.5" cy="17" r="2.4"/><path d="M10.7 7.2 5.8 14.8M13.3 7.2l4.9 7.6M7 17h10"/>',
    portafolio: '<path d="M3 7h7l2 2h9v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M8 15l2.5-2.5 2 2L16 11"/>',
    visibilizar: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v1.5M4.5 4.5l1 1M19.5 4.5l-1 1"/>',
    vocaciones: '<path d="M12 2.5l1.6 4.4 4.4 1.6-4.4 1.6L12 14.5l-1.6-4.4L6 8.5l4.4-1.6z"/><path d="M5 21c1.5-3.5 4-5.5 7-5.5s5.5 2 7 5.5"/>',
    capacidades: '<path d="M4 20h16"/><path d="M6 20v-5M10 20v-8M14 20v-11M18 20V5"/><path d="M15.5 5.5 18 3l2.5 2.5"/>',
    liderazgo: '<circle cx="12" cy="6" r="3"/><path d="M6.5 21v-3.5A5.5 5.5 0 0 1 12 12a5.5 5.5 0 0 1 5.5 5.5V21"/><path d="M3 10.5 6 9M21 10.5 18 9M12 15v3"/>',
    creditos: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 8h18M7 4v4M12 4v4M17 4v4"/><path d="M7 20.5h10M9.5 12l2 1.5-2 1.5z"/>',
    bitacora: '<path d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3z"/><path d="M5 18a3 3 0 0 1 3-3h11"/><path d="M9 7h6M9 10.5h4"/><circle cx="16.5" cy="9" r="0.6"/>',
    astronomia: '<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-18 12 12)"/><path d="M19 3.5l.6 1.4 1.4.6-1.4.6L19 7.5l-.6-1.4-1.4-.6 1.4-.6z"/>',
    biologia: '<path d="M7 3c0 4.5 10 6 10 10.5S7 17.5 7 21M17 3c0 4.5-10 6-10 10.5S17 17.5 17 21"/><path d="M8.5 6h7M8.5 18h7M10 12h4"/>',
    neuro: '<circle cx="12" cy="12" r="3"/><path d="M12 9V3M9.4 13.5 4 17M14.6 13.5 20 17M12 3l-2-1.5M12 3l2-1.5M4 17l-.5 2.5M4 17l-2.3-.6M20 17l.5 2.5M20 17l2.3-.6"/>',
    quimica: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/><circle cx="11" cy="17.5" r=".8"/><circle cx="14" cy="18" r=".6"/>',
    fisica: '<path d="M4 20 20 4"/><path d="M4 4h6M7 1v6M14 17h6"/><path d="M4 12c2.5-4 5.5-4 8 0s5.5 4 8 0"/>',
    salud: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/><path d="M5.5 12.5h3.5l1.5-2.5 2 4 1.5-2h4.5"/>',
    ambiente: '<path d="M5 19c0-8 5.5-13.5 15-14-.5 9.5-6 15-14 15z"/><path d="M5 19c3-3.5 6-6.5 10-9"/>',
    programacion: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 20.5h8M9.5 8.5 7 10.5l2.5 2M14.5 8.5l2.5 2-2.5 2"/>',
    ingenieria: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    aprender: '<path d="M2 6.5 12 3l10 3.5L12 10z"/><path d="M6 8.5v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 6.5V12"/>',
    compartir: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3.5V15H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3"/>',
    impulsar: '<path d="M12 2.5c3.5 2.5 5 6.5 4.5 11l-2.5 2.5h-4L7.5 13.5C7 9 8.5 5 12 2.5z"/><circle cx="12" cy="9" r="1.8"/><path d="M9.5 18.5 8 22M14.5 18.5 16 22M12 18v4"/>',
    reconocimiento: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.8 7 22l5-2.6 5 2.6-1.5-8.2"/><path d="M9.6 9l1.6 1.6 3.2-3.2"/>'
  };
  const icono = k => svg(ICONOS[k] || ICONOS.especializada);

  const bloques = {
    /* Tarjetas que se amplían para explorar sus áreas */
    rutas: (el, lista) => lista.map((r, n) => `
      <article class="ruta rv${n ? ' t' + Math.min(n, 3) : ''}" style="--c:${esc(r.color)}">
        <div class="ruta-patron" aria-hidden="true"></div>
        <span class="ruta-ico">${icono(r.icono)}</span>
        <h3>${esc(r.nombre)}</h3>
        <p>${esc(r.texto)}</p>
        ${(r.areas || []).length ? `
        <button type="button" class="ruta-btn" aria-expanded="false" aria-controls="areas-${esc(r.id)}">
          <span class="ver">Explorar áreas</span><span class="ocultar">Ocultar áreas</span><span class="mas" aria-hidden="true"></span></button>
        <div class="ruta-areas" id="areas-${esc(r.id)}" hidden>
          <h4>Áreas de conocimiento</h4>
          <ul>${r.areas.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
        </div>` : ''}
      </article>`).join(''),

    ejes: (el, lista) => lista.map((e, n) => `
      <article class="eje rv${n ? ' t' + Math.min(n, 3) : ''}" style="--c:${esc(e.color)}">
        <span class="eje-ico">${icono(e.icono)}</span>
        <div><h3>${esc(e.nombre)}</h3><p>${esc(e.texto)}</p></div>
      </article>`).join(''),

    /* Trayectoria de aprendizaje */
    metodologia: (el, lista) => `<ol class="tray-lista">${lista.map((m, n) => `
      <li class="tray-paso rv" style="--i:${n}">
        <span class="tray-nodo">${icono(m.icono)}</span>
        <div class="tray-txt"><h3>${esc(m.nombre)}</h3><p>${esc(m.texto)}</p></div>
      </li>`).join('')}</ol>`,

    faq: (el, lista) => lista.map(f => `
      <details class="faq rv">
        <summary><span>${esc(f.pregunta)}</span><span class="faq-mas" aria-hidden="true"></span></summary>
        <div class="faq-resp"><p>${esc(f.respuesta)}</p></div>
      </details>`).join(''),

    /* Fotografías autorizadas; si no hay, se queda la ilustración ([data-sin-fotos]) */
    fotos: (el, lista) => lista.filter(f => f.autorizada).slice(0, +el.dataset.max || 3)
      .map(f => `<figure><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></figure>`).join(''),

    credito: (el, c) => `<p>${esc(c.texto)}</p>`,

    /* Objetivos conectados en una misma órbita */
    objetivos: (el, lista) => `<ol class="obj-lista" style="--n:${lista.length}">${lista.map((o, n) => `
      <li class="obj rv${n ? ' t' + Math.min(n, 3) : ''}" style="--i:${n}">
        <span class="obj-nodo">${icono(o.icono)}</span>
        <div class="obj-txt"><h3>${esc(o.nombre)}</h3><p>${esc(o.texto)}</p></div>
      </li>`).join('')}</ol>`,

    /* Líneas de acción (“órbitas”): sus ediciones se leen del módulo central de eventos.
       Sin fechas publicadas no aparece ningún botón de inscripción. */
    orbitas: (el, lista) => lista.map((o, n) => `
      <article class="orbita rv${n ? ' t1' : ''}" id="orbita-${esc(o.id)}" style="--c:${esc(o.color || '#773FC0')}">
        <div class="orbita-cab">
          <span class="orbita-ico">${icono(o.icono)}</span>
          <div>
            ${o.modalidad ? `<span class="orbita-modo">${esc(o.modalidad)}</span>` : ''}
            <h3>${esc(o.nombre)}</h3>
            ${o.frecuencia ? `<p class="orbita-frec">${esc(o.frecuencia)}</p>` : ''}
          </div>
        </div>
        ${(o.texto || []).map(t => `<p>${esc(t)}</p>`).join('')}
        ${o.programaEventos ? `<div class="orbita-prox"><h4>Próximas ediciones</h4>
          <div class="eventos orbita-ev" data-programa="${esc(o.programaEventos)}" data-vacio="oculto" data-limite="2"></div></div>` : ''}
      </article>`).join(''),

    /* Mapa de disciplinas: constelación navegable con teclado */
    areas: (el, lista) => `<ul class="dis-lista">${lista.map((a, n) => `
      <li class="dis" style="--i:${n}"><button type="button" class="dis-btn" data-dis="${n}" aria-describedby="dis-nota">
        <span class="dis-ico">${icono(a.icono)}</span><span class="dis-nom">${esc(a.nombre)}</span></button></li>`).join('')}</ul>`,

    /* Generaciones: anillos que se cruzan alrededor de un centro común */
    generaciones: (el, lista) => lista.map((g, n) => `
      <article class="gen rv${n ? ' t' + Math.min(n, 3) : ''}" style="--c:${esc(g.color)};--i:${n}">
        <span class="gen-anillo" aria-hidden="true"></span>
        ${g.persona && window.DBU_PERSONA ? `<svg class="gen-retrato" viewBox="0 0 100 100" aria-hidden="true"><clipPath id="gr-${esc(g.id)}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#gr-${esc(g.id)})"><circle cx="50" cy="50" r="50" fill="#fff"/><g transform="translate(50 62) scale(1.18) translate(-50 -58)">${DBU_PERSONA(g.persona)}</g></g></svg>` : ''}
        <h3>${esc(g.nombre)}</h3><p>${esc(g.texto)}</p>
      </article>`).join(''),

    comunidad: (el, lista) => lista.map((c, n) => `
      <li class="com rv${n ? ' t' + Math.min(n, 3) : ''}" style="--i:${n}">
        <span class="com-nodo">${icono(c.icono)}</span><span class="com-nom">${esc(c.nombre)}</span></li>`).join('')
  };

  /* Estado de convocatoria */
  const convocatoria = (el, c) => {
    if (!c) return;
    if (c.estado === 'abierta' && /^https:\/\//.test(c.enlace || '')) {
      el.innerHTML = `<span class="conv-estado abierta">Convocatoria abierta</span>
        ${c.titulo ? `<h3>${esc(c.titulo)}</h3>` : ''}${c.texto ? `<p>${esc(c.texto)}</p>` : ''}
        <a class="f-btn f-btn-naranja" href="${esc(c.enlace)}" target="_blank" rel="noopener">Consulta la convocatoria <span class="arrow" aria-hidden="true">→</span></a>`;
    } else if (c.estado === 'proxima') {
      el.innerHTML = `<span class="conv-estado proxima">Próxima convocatoria</span>
        <h3>${esc(c.titulo || 'Muy pronto abriremos una nueva convocatoria')}</h3>
        <p>${esc(c.texto || 'Regístrate para recibir nuestros avisos y entérate en cuanto se publique.')}</p>
        <a class="conv-link" href="#avisos">Quiero recibir avisos <span aria-hidden="true">→</span></a>`;
    } else {
      el.innerHTML = `<span class="conv-estado sin">Sin inscripciones abiertas</span>
        <h3>Por ahora no hay convocatorias abiertas</h3>
        <p>Regístrate para recibir nuestros avisos y síguenos en redes sociales: te contaremos en cuanto abramos una nueva convocatoria.</p>
        <a class="conv-link" href="#avisos">Quiero recibir avisos <span aria-hidden="true">→</span></a>`;
    }
  };

  const inicia = () => {
    const datos = window[document.body.dataset.fuente || ''];
    if (!datos) return;
    document.querySelectorAll('[data-bloque]').forEach(el => {
      const k = el.dataset.bloque, v = datos[k];
      const lista = Array.isArray(v) ? v.filter(pub) : (pub(v) ? v : null);
      const html = lista && (!Array.isArray(lista) || lista.length) && bloques[k] ? bloques[k](el, lista) : '';
      el.innerHTML = html;
      el.toggleAttribute('data-vacio', !html);
      document.querySelectorAll(`[data-sin-${k}]`).forEach(f => { f.hidden = !!html; });
      if (!html && el.hasAttribute('data-ocultar-vacio')) el.hidden = true;
    });
    document.querySelectorAll('section[data-requiere]').forEach(s => {
      const b = s.querySelector(`[data-bloque="${s.dataset.requiere}"]`);
      if (b && b.hasAttribute('data-vacio')) s.hidden = true;
    });
    /* Enlaces a formularios y actividades desde los datos */
    if (pub(datos.enlaces)) document.querySelectorAll('[data-enlace]').forEach(a => {
      const u = datos.enlaces[a.dataset.enlace]; if (u) a.setAttribute('href', u);
    });
    /* Las órbitas traen sus propias cajas de eventos: se llenan con el módulo central */
    if (document.querySelector('[data-bloque] .eventos') && window.DBU_EVENTOS) window.DBU_EVENTOS();

    /* Constelación de disciplinas: resalta el nodo y sus conexiones */
    document.querySelectorAll('.dis-mapa').forEach(mapa => {
      const nota = (mapa.closest('section') || document).querySelector('[data-dis-nota]');
      const marca = b => {
        mapa.querySelectorAll('.dis-btn').forEach(x => x.classList.toggle('activa', x === b));
        mapa.classList.toggle('con-activa', !!b);
        if (nota) nota.textContent = b ? b.querySelector('.dis-nom').textContent : nota.dataset.base;
        if (window.DBU_DIS_LINEAS) DBU_DIS_LINEAS(mapa, b ? +b.dataset.dis : -1);
      };
      mapa.addEventListener('mouseover', e => { const b = e.target.closest('.dis-btn'); if (b) marca(b); });
      mapa.addEventListener('focusin', e => { const b = e.target.closest('.dis-btn'); if (b) marca(b); });
      mapa.addEventListener('click', e => { const b = e.target.closest('.dis-btn'); if (b) marca(b); });
      mapa.addEventListener('mouseleave', () => { if (!mapa.contains(document.activeElement)) marca(null); });
      mapa.addEventListener('focusout', e => { if (!mapa.contains(e.relatedTarget)) marca(null); });
      if (nota) nota.dataset.base = nota.textContent;
      marca(null);
    });

    document.querySelectorAll('[data-convocatoria]').forEach(el => convocatoria(el, pub(datos.convocatoria) ? datos.convocatoria : { estado: 'sin' }));

    /* Ampliar o cerrar tarjetas */
    document.addEventListener('click', e => {
      const b = e.target.closest('.ruta-btn'); if (!b) return;
      const abierto = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!abierto));
      document.getElementById(b.getAttribute('aria-controls')).hidden = abierto;
      b.closest('.ruta').classList.toggle('abierta', !abierto);
    });

    /* Lo que se dibujó aquí aparece al desplazarse, como el resto del sitio */
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('[data-bloque] .rv:not(.in)').forEach(x => io.observe(x));

    /* La trayectoria se dibuja mientras bajas */
    const tray = document.querySelector('.trayectoria');
    if (tray) {
      const dibuja = () => { const r = tray.getBoundingClientRect(); const p = Math.min(Math.max((innerHeight * .75 - r.top) / r.height, 0), 1); tray.style.setProperty('--p', p.toFixed(3)); };
      addEventListener('scroll', dibuja, { passive: true }); addEventListener('resize', dibuja); dibuja();
    }
  };
  window.DBU_PROGRAMA_ICONO = icono;
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', inicia) : inicia();
}
