/* ─────────────────────────────────────────────────────────────────────────────
   «Nuestro equipo» · arma la página a partir de assets/equipo.js
   - Solo publica perfiles con publicacion 'publicado', visible true y que no sean de menores.
   - Fotografía y enlaces solo si están autorizados (fotoAutorizada / enlacesAutorizados).
   - Nunca muestra teléfonos, correos ni otros datos personales: solo los campos públicos de abajo.
   - Las secciones sin contenido aprobado se ocultan solas.
   ───────────────────────────────────────────────────────────────────────────── */
(() => {
  const PERFILES = window.DBU_EQUIPO || [];
  const AREAS = window.DBU_AREAS_EQUIPO || [];
  const ESTRUCTURA = window.DBU_EQUIPO_SEDES || {};
  const SEDES = window.DBU_SEDES_DBU || [];
  const PROGRAMAS = window.DBU_PROGRAMAS || {};
  const MIN_FILTROS = 6;   // los filtros aparecen cuando hay suficientes perfiles

  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lista = v => [].concat(v || []).filter(Boolean);
  /* Iniciales: nombre + primer apellido (con dos nombres, «Ángel Rafael Pool Cen» → ÁP) */
  const ini = n => { const w = String(n).split(/\s+/).filter(Boolean); return ((w[0] || '')[0] + ((w.length >= 4 ? w[2] : w[1]) || '')[0]).toUpperCase(); };
  const sede = id => SEDES.find(s => s.id === id);
  const area = id => AREAS.find(a => a.id === id);
  const urlSegura = u => /^https:\/\//i.test(String(u || ''));

  const publicado = p => p && p.publicacion === 'publicado' && p.visible !== false && !p.menor;
  const publicos = PERFILES.filter(publicado).sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99));
  const con = cat => publicos.filter(p => lista(p.categorias).includes(cat));

  /* Iconos de línea (identidad del sitio) */
  const ICONOS = {
    manos: '<path d="M7 11V6a1.5 1.5 0 013 0v4M10 10V4.5a1.5 1.5 0 013 0V10M13 10V5.5a1.5 1.5 0 013 0V12M16 9.5a1.5 1.5 0 013 0V14a7 7 0 01-7 7h-1a6 6 0 01-5-2.7L3.3 14a1.5 1.5 0 012.4-1.8L7 14"/>',
    matraz: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 006 21h12a1.7 1.7 0 001.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M8 21h8"/>',
    camara: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    libro: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 5v16M8 7h7M8 11h5"/>',
    red: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2L6.3 15.8M13.2 7.2l4.5 8.6M7.5 18h9"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    enlace: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>'
  };
  const icono = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[n] || ''}</svg>`;

  /* ── Piezas reutilizables ── */
  const retrato = (p, cls) => p.fotoAutorizada && p.foto && p.foto.src
    ? `<img class="${cls}" src="${esc(p.foto.src)}" alt="${esc(p.foto.alt || `Fotografía de ${p.nombre}`)}" loading="lazy" decoding="async">`
    : `<span class="${cls} eq-ini" aria-hidden="true"><span>${esc(ini(p.nombre))}</span></span>`;

  const parrafos = v => lista(v).map(t => `<p>${esc(t)}</p>`).join('');

  const enlaces = p => {
    const ok = p.enlacesAutorizados ? lista(p.enlaces).filter(e => urlSegura(e.url)) : [];
    return ok.length ? `<ul class="eq-enlaces">${ok.map(e => `<li><a href="${esc(e.url)}" target="_blank" rel="noopener">${icono('enlace')}${esc(e.etiqueta || 'Perfil profesional')}<span class="sr"> (se abre en otra pestaña)</span></a></li>`).join('')}</ul>` : '';
  };

  const ampliada = p => lista(p.semblanzaAmpliada).length
    ? `<details class="eq-mas"><summary>Leer semblanza completa</summary>${parrafos(p.semblanzaAmpliada)}</details>` : '';

  const funciones = p => lista(p.funciones).length
    ? `<div class="eq-funciones"><h4>Funciones</h4><ul>${lista(p.funciones).map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : '';

  const etiquetas = p => {
    const t = [
      ...lista(p.areas).map(a => area(a) && `<span class="eq-tag">${esc(area(a).nombre)}</span>`),
      ...lista(p.programas).map(g => PROGRAMAS[g] && `<span class="eq-tag prog">${esc(PROGRAMAS[g].nombre)}</span>`),
      ...lista(p.sedes).map(s => sede(s) && `<span class="eq-tag sede">${icono('pin')}${esc(sede(s).nombre)}</span>`)
    ].filter(Boolean);
    return t.length ? `<div class="eq-tags">${t.join('')}</div>` : '';
  };

  /* Tarjeta de perfil reutilizable (equipo permanente, responsables, colaboradores) */
  const tarjeta = p => `<article class="eq-perfil" data-sedes="${esc(lista(p.sedes).join(' '))}" data-programas="${esc(lista(p.programas).join(' '))}" data-areas="${esc(lista(p.areas).join(' '))}">
      ${retrato(p, 'eq-perfil-foto')}
      <div class="eq-perfil-txt">
        <h4>${esc(p.nombre)}</h4>
        <p class="eq-cargo">${esc(p.cargo)}</p>
        ${etiquetas(p)}
        ${parrafos(lista(p.semblanza).slice(0, 1))}
        ${ampliada(p)}${enlaces(p)}
      </div>
    </article>`;

  /* ── 1. Fundación y dirección general ── */
  const direccion = () => {
    const el = document.querySelector('[data-eq-direccion]'); if (!el) return;
    const ps = con('direccion');
    if (!ps.length) { el.closest('section').hidden = true; return; }
    el.innerHTML = ps.map(p => `<article class="eq-lider">
        <div class="eq-lider-foto${p.fotoAutorizada && p.foto ? '' : ' sin-foto'}">
          <svg class="eq-lider-orbita" viewBox="0 0 400 400" aria-hidden="true"><ellipse cx="200" cy="200" rx="190" ry="70" fill="none" stroke="#FDA504" stroke-width="3" opacity=".75" transform="rotate(-24 200 200)"/><circle r="7" fill="#01BEC7"><animateMotion dur="12s" repeatCount="indefinite" path="M10 200 A190 70 0 1 1 390 200 A190 70 0 1 1 10 200" /></circle><path d="M330 70 q3 16 18 19 q-15 3 -18 19 q-3 -16 -18 -19 q15 -3 18 -19z" fill="#01BEC7"/></svg>
          ${retrato(p, 'eq-lider-img')}
        </div>
        <div class="eq-lider-txt">
          <h2>${esc(p.nombre)}</h2>
          <p class="eq-cargo">${esc(p.cargo)}</p>
          <div class="eq-semblanza">${parrafos(p.semblanza)}</div>
          ${ampliada(p)}${enlaces(p)}
        </div>
      </article>`).join('');
  };

  /* ── 2. Coordinación de sedes ── */
  const experienciasEn = id => {
    const a = window.DBU_EXP && window.DBU_EXP.auditoria ? window.DBU_EXP.auditoria() : null;
    if (a && a.porSede) return a.porSede[id] || 0;
    return (window.DBU_EXPERIENCIAS || []).filter(x => x.publicacion === 'publicado' && x.sede === id && (x.modalidad || 'Presencial') === 'Presencial').length;
  };

  const sedes = () => {
    const el = document.querySelector('[data-eq-sedes]'); if (!el) return;
    if (!SEDES.length) { el.closest('section').hidden = true; return; }
    el.innerHTML = SEDES.map(s => {
      const est = ESTRUCTURA[s.id] || {};
      const coord = publicos.find(p => p.id === est.coordinacion && lista(p.categorias).includes('territorial'));
      const n = experienciasEn(s.id);
      const foto = s.foto
        ? `<img src="${esc(s.foto.src)}" alt="${esc(s.foto.alt)}" loading="lazy" decoding="async">`
        : `<div class="institucional" role="img" aria-label="Recurso gráfico de Del Barrio al Universo: fotografía de la sede en preparación"><svg class="inst-orbita" viewBox="0 0 400 140" aria-hidden="true"><ellipse cx="200" cy="70" rx="190" ry="48" fill="none" stroke="#FDA504" stroke-width="3"/></svg><img src="img/logo-blanco.png" alt=""><span>Fotografía en preparación</span></div>`;
      return `<article class="eq-sede${coord ? ' con-coord' : ''}">
          <div class="eq-sede-foto">${foto}</div>
          <div class="eq-sede-txt">
            <span class="eq-sede-ante">${icono('pin')}Sede</span>
            <h3>${esc(s.nombre)}</h3>
            ${n ? `<p class="eq-sede-num"><b>${n}</b> ${n === 1 ? 'experiencia presencial' : 'experiencias presenciales'}</p>` : ''}
            ${coord ? `<div class="eq-coord">
                ${retrato(coord, 'eq-coord-foto')}
                <div class="eq-coord-txt">
                  <span class="eq-coord-ante">Coordinación de la sede</span>
                  <h4>${esc(coord.nombre)}</h4>
                  <p class="eq-cargo">${esc(coord.cargo)}</p>
                </div>
              </div>
              <div class="eq-semblanza">${parrafos(coord.semblanza)}</div>
              ${funciones(coord)}${ampliada(coord)}${enlaces(coord)}`
            : `${s.texto ? `<p class="eq-sede-desc">${esc(s.texto)}</p>` : ''}${est.dependeDe ? `<p class="eq-sede-dep">Coordinación: ${esc(est.dependeDe)}</p>` : ''}`}
            <a class="btn btn-linea-oscuro eq-sede-btn" href="experiencias.html?sede=${encodeURIComponent(s.id)}#portafolio">Ver experiencias en ${esc(s.nombre)} <span class="arrow">→</span></a>
          </div>
        </article>`;
    }).join('');
  };

  /* ── 4. Áreas de participación ── */
  const areas = () => {
    const el = document.querySelector('[data-eq-areas]'); if (!el) return;
    if (!AREAS.length) { el.previousElementSibling?.remove(); el.remove(); return; }
    el.innerHTML = AREAS.map(a => `<li class="eq-area" style="--c:${esc(a.color)}">
        <span class="eq-area-ico">${icono(a.icono)}</span>
        <h4>${esc(a.nombre)}</h4>
        <p>${esc(a.texto)}</p>
      </li>`).join('');
  };

  /* ── 5. Equipo permanente y colaboradores (oculto sin perfiles aprobados) ── */
  const colaboradores = () => {
    const el = document.querySelector('[data-eq-colaboradores]'); if (!el) return;
    const sec = el.closest('section');
    const yaMostrados = new Set([...con('direccion'), ...con('territorial')].map(p => p.id));
    const permanentes = publicos.filter(p => !yaMostrados.has(p.id) && lista(p.categorias).some(c => c === 'permanente' || c === 'programa'));
    const ocasionales = publicos.filter(p => !yaMostrados.has(p.id) && !permanentes.includes(p) && lista(p.categorias).includes('colaborador'));
    const todos = [...permanentes, ...ocasionales];
    if (!todos.length) { sec.hidden = true; return; }
    sec.hidden = false;

    const opciones = (ids, nombre) => [...new Set(ids)].filter(Boolean).map(id => `<option value="${esc(id)}">${esc(nombre(id))}</option>`).join('');
    const filtros = todos.length >= MIN_FILTROS ? `<div class="eq-filtros" role="group" aria-label="Filtrar perfiles">
        <label>Sede <select data-f="sedes"><option value="">Todas</option>${opciones(todos.flatMap(p => lista(p.sedes)), id => sede(id)?.nombre || id)}</select></label>
        <label>Programa <select data-f="programas"><option value="">Todos</option>${opciones(todos.flatMap(p => lista(p.programas)), id => PROGRAMAS[id]?.nombre || id)}</select></label>
        <label>Área <select data-f="areas"><option value="">Todas</option>${opciones(todos.flatMap(p => lista(p.areas)), id => area(id)?.nombre || id)}</select></label>
      </div>` : '';
    const grupo = (titulo, nota, ps) => ps.length ? `<div class="eq-grupo"><h3>${titulo}</h3>${nota ? `<p class="eq-grupo-nota">${nota}</p>` : ''}<div class="eq-rejilla">${ps.map(tarjeta).join('')}</div></div>` : '';
    el.innerHTML = filtros
      + grupo('Equipo permanente', 'Personas que forman parte del equipo de trabajo y de la coordinación de programas.', permanentes)
      + grupo('Colaboran en nuestras experiencias', 'Personas que han colaborado en eventos y actividades específicas.', ocasionales)
      + '<p class="eq-vacio" hidden>No hay perfiles con esos filtros.</p>';

    el.querySelectorAll('.eq-filtros select').forEach(s => s.addEventListener('change', () => {
      const f = {}; el.querySelectorAll('.eq-filtros select').forEach(x => { f[x.dataset.f] = x.value; });
      let visibles = 0;
      el.querySelectorAll('.eq-perfil').forEach(c => {
        const ok = Object.entries(f).every(([k, v]) => !v || c.dataset[k].split(' ').includes(v));
        c.hidden = !ok; if (ok) visibles++;
      });
      el.querySelectorAll('.eq-grupo').forEach(g => { g.hidden = !g.querySelector('.eq-perfil:not([hidden])'); });
      el.querySelector('.eq-vacio').hidden = visibles > 0;
    }));
  };

  const iniciar = () => { direccion(); sedes(); areas(); colaboradores(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.DBU_EQUIPO_PAGINA = { publicos: () => publicos.slice() };
})();
