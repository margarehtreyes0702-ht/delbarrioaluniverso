/* Experiencias · componentes reutilizables (portafolio, ficha, indicadores, sedes)
   Leen la base central de assets/experiencias-datos.js. Sirven para cualquier programa:
   basta con indicar data-programa="<id>" en el contenedor. */
{
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fecha = f => { const [y, m, d] = f.split('-').map(Number); return `${d} de ${MESES[m - 1]} de ${y}`; };
  const hoyISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const SEDES = () => window.DBU_SEDES_DBU || [];
  const sede = id => SEDES().find(s => s.id === id) || { nombre: id, corto: id };
  const TIPOS = () => window.DBU_TIPOS || {};
  const PROG = () => window.DBU_PROGRAMAS || {};
  const CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';

  /* Solo lo publicado sale en la página pública */
  const publicadas = programa => (window.DBU_EXPERIENCIAS || [])
    .filter(x => x.publicacion === 'publicado' && (!programa || (x.programas || []).includes(programa)))
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
  const esAntecedente = (x, programa) => { const p = PROG()[programa]; return !!(p && p.inicio && x.fecha.slice(0, 7) < p.inicio); };
  const fichaURL = x => 'experiencia.html?id=' + encodeURIComponent(x.id);
  /* Programas de una experiencia; sin atribución confirmada = antecedentes de Del Barrio al Universo */
  const progsDe = x => (x.programas || []).length ? x.programas : ['antecedentes'];
  const presencial = x => (x.modalidad || 'Presencial') !== 'Virtual';
  const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  /* En el portafolio institucional, la falta de foto se muestra con un recurso gráfico claramente institucional */
  const institucional = () => ['experiencias', 'experiencia'].includes(document.body.dataset.pagina);

  const foto = (x, clase = 'xp-foto') => x.fotos && x.fotos.length
    ? `<div class="${clase}"><img src="${esc(clase === 'fx-foto' ? x.fotos[0].src : (x.fotos[0].mini || x.fotos[0].src))}" alt="${esc(x.fotos[0].alt)}" loading="${clase === 'fx-foto' ? 'eager' : 'lazy'}" decoding="async"></div>`
    : institucional()
      ? `<div class="${clase} institucional" role="img" aria-label="Recurso gráfico de Del Barrio al Universo: fotografía de la actividad en preparación">
          <svg class="inst-orbita" viewBox="0 0 200 120" aria-hidden="true"><ellipse cx="100" cy="60" rx="92" ry="26" fill="none" stroke="#FDA504" stroke-width="3"/><circle cx="18" cy="52" r="4" fill="#01BEC7"/><path d="M170 14q2 9 10 11q-8 2-10 11q-2-9-10-11q8-2 10-11z" fill="#01BEC7"/></svg>
          <img src="img/logo-blanco.png" alt="" loading="lazy" decoding="async"><span>Fotografía en preparación</span></div>`
      : `<div class="${clase} pendiente" role="img" aria-label="Fotografía próximamente">${CAM}<span>Fotografía próximamente</span></div>`;

  const tarjeta = (x, programa, n = 0) => {
    const s = sede(x.sede), tipo = TIPOS()[(x.tipos || [])[0]] || '';
    return `<article class="xp rv${n ? ' t' + Math.min(n % 3 || 3, 3) : ''}">
      <a class="xp-enlace" href="${fichaURL(x)}" aria-label="${esc(x.nombre)}, ${fecha(x.fecha)}: ver ficha completa"></a>
      ${foto(x)}
      <div class="xp-txt">
        <div class="xp-meta"><span class="xp-sede xp-sede-${esc(x.sede)}">${esc(s.nombre)}</span>${tipo ? `<span class="xp-tipo">${esc(tipo)}</span>` : ''}</div>
        <time datetime="${x.fecha}">${fecha(x.fecha)}</time>
        <h3>${esc(x.nombre)}</h3>
        <p class="xp-lugar">${PIN}${esc(x.lugar)}</p>
        ${x.descripcion ? `<p class="xp-desc">${esc(x.descripcion)}</p>` : ''}
        <span class="xp-ir">Ver ficha <span aria-hidden="true">→</span></span>
      </div>
    </article>`;
  };

  /* ── Parámetros en la URL (los filtros se conservan al compartir o recargar) ── */
  const leeURL = () => Object.fromEntries(new URLSearchParams(location.search));
  const escribeURL = f => {
    const q = new URLSearchParams(location.search);
    ['sede', 'anio', 'tipo', 'programa', 'q', 'orden'].forEach(k => f[k] ? q.set(k, f[k]) : q.delete(k));
    const s = q.toString();
    history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash);
  };

  /* ── Portafolio filtrable ──
     data-programa      id del programa (opcional)
     data-destacadas    muestra solo las N experiencias más recientes, con o sin filtros (opcional)
     data-todas         enlace del botón “Explora todas nuestras experiencias” (opcional)
     data-con-programa  añade selector de programa (página general de experiencias) */
  const portafolios = [];
  const portafolio = el => {
    const fijo = el.dataset.programa || '';
    const maxDest = +el.dataset.destacadas || 0;
    const conProg = el.hasAttribute('data-con-programa');
    const conBusca = el.hasAttribute('data-buscador'), conOrden = el.hasAttribute('data-orden');
    const tam = +el.dataset.paginaTam || 0;
    const base = publicadas(fijo);
    const u = leeURL();
    const f = { sede: u.sede || '', anio: u.anio || '', tipo: u.tipo || '', programa: conProg ? (u.programa || '') : '',
      q: conBusca ? (u.q || '') : '', orden: conOrden && u.orden === 'asc' ? 'asc' : '' };
    let ver = tam;
    const anios = [...new Set(base.map(x => x.fecha.slice(0, 4)))].sort().reverse();
    const tipos = Object.keys(TIPOS()).filter(t => base.some(x => (x.tipos || []).includes(t)));
    const progs = Object.keys(PROG()).filter(p => base.some(x => progsDe(x).includes(p)));
    const uid = 'pf' + portafolios.length;
    const compacto = conBusca || conOrden;

    el.innerHTML = `
      <div class="pf-sedes${compacto ? ' pf-sedes-chico' : ''}" role="group" aria-label="Filtrar por sede">
        <button type="button" data-sede="">Todas las sedes</button>
        ${SEDES().map(s => `<button type="button" data-sede="${s.id}">${esc(s.nombre)}</button>`).join('')}
      </div>
      <div class="pf-filtros${compacto ? ' pf-compactos' : ''}">
        ${conBusca ? `<div class="pf-busca"><label for="${uid}-q" class="sr">Buscar por nombre o ubicación</label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input id="${uid}-q" type="search" data-f="q" placeholder="Buscar por nombre o ubicación" autocomplete="off"></div>` : ''}
        ${conProg ? `<label for="${uid}-p">Programa</label><select id="${uid}-p" data-f="programa"><option value="">Todos los programas</option>${progs.map(p => `<option value="${p}">${esc(PROG()[p].nombre)}</option>`).join('')}</select>` : ''}
        <label for="${uid}-a">Año</label><select id="${uid}-a" data-f="anio"><option value="">Todos los años</option>${anios.map(a => `<option>${a}</option>`).join('')}</select>
        <label for="${uid}-t">Tipo${compacto ? '' : ' de actividad'}</label><select id="${uid}-t" data-f="tipo"><option value="">Todos los tipos</option>${tipos.map(t => `<option value="${t}">${esc(TIPOS()[t])}</option>`).join('')}</select>
        ${conOrden ? `<label for="${uid}-o">Orden</label><select id="${uid}-o" data-f="orden"><option value="">Más recientes primero</option><option value="asc">Más antiguas primero</option></select>` : ''}
        <button type="button" class="pf-limpiar" hidden>${compacto ? 'Limpiar filtros' : 'Quitar filtros'}</button>
      </div>
      <p class="pf-estado" role="status" aria-live="polite"></p>
      <div class="pf-rejilla"></div>
      ${tam ? `<div class="pf-cargar" hidden><button type="button" class="btn btn-linea-oscuro">Cargar más experiencias</button></div>` : ''}
      ${el.dataset.todas ? `<div class="pf-mas"><a class="btn btn-cosmos" href="${esc(el.dataset.todas)}">Explora todas nuestras experiencias <span class="arrow">→</span></a></div>` : ''}`;

    const rejilla = el.querySelector('.pf-rejilla'), estado = el.querySelector('.pf-estado'), limpiar = el.querySelector('.pf-limpiar'), cargar = el.querySelector('.pf-cargar');
    const pinta = (escribir = true, desde = 0) => {
      const filtrado = !!(f.sede || f.anio || f.tipo || f.programa || f.q);
      const qn = norm(f.q).trim();
      let lista = base.filter(x => (!f.sede || x.sede === f.sede) && (!f.anio || x.fecha.startsWith(f.anio)) &&
        (!f.tipo || (x.tipos || []).includes(f.tipo)) && (!f.programa || progsDe(x).includes(f.programa)) &&
        (!qn || norm([x.nombre, x.lugar, sede(x.sede).nombre, x.registro].join(' ')).includes(qn)));
      const total = lista.length;
      lista = [...lista].sort((a, b) => f.orden === 'asc' ? a.fecha.localeCompare(b.fecha) : b.fecha.localeCompare(a.fecha));
      const recorta = maxDest && total > maxDest;
      if (recorta) lista = lista.slice(0, maxDest);
      const visibles = tam ? lista.slice(0, ver) : lista;
      const html = visibles.map((x, n) => tarjeta(x, fijo || f.programa, n)).join('');
      if (desde) rejilla.insertAdjacentHTML('beforeend', visibles.slice(desde).map((x, n) => tarjeta(x, fijo || f.programa, n)).join(''));
      else rejilla.innerHTML = visibles.length ? html
        : `<div class="pf-vacio"><p><b>No encontramos experiencias con estos filtros.</b> Prueba con otra búsqueda, sede, año o tipo de actividad.</p></div>`;
      const donde = f.sede ? ' en ' + sede(f.sede).nombre : '';
      const pal = total === 1 ? 'experiencia' : 'experiencias';
      estado.textContent = recorta ? `Las ${lista.length} más recientes de ${total} experiencias${donde}.`
        : tam && total > visibles.length ? `${total} ${pal}${donde} · mostrando ${visibles.length}`
        : `${total} ${pal}${donde}.`;
      if (cargar) cargar.hidden = visibles.length >= total;
      el.querySelectorAll('[data-sede]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sede === f.sede));
      el.querySelectorAll('[data-f]').forEach(s => { if (s.value !== f[s.dataset.f]) s.value = f[s.dataset.f]; });
      limpiar.hidden = !(filtrado || f.orden);
      const mas = el.querySelector('.pf-mas a');
      if (mas) {
        const [ruta, ancla = ''] = el.dataset.todas.split('#'), [pag, qs = ''] = ruta.split('?'), q = new URLSearchParams(qs);
        ['sede', 'anio', 'tipo'].forEach(k => f[k] ? q.set(k, f[k]) : q.delete(k));
        mas.href = pag + (q.toString() ? '?' + q : '') + (ancla ? '#' + ancla : '');
      }
      rejilla.querySelectorAll('.rv:not(.in)').forEach(c => requestAnimationFrame(() => c.classList.add('in')));
      if (escribir) escribeURL(f);
    };
    const reinicia = () => { ver = tam; pinta(); };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-sede]'); if (b) { f.sede = b.dataset.sede; reinicia(); }
      if (e.target.closest('.pf-limpiar')) { f.sede = f.anio = f.tipo = f.programa = f.q = f.orden = ''; reinicia(); }
      if (e.target.closest('.pf-cargar button')) { const antes = ver; ver += tam; pinta(false, antes); }
    });
    el.addEventListener('change', e => { const s = e.target.closest('select[data-f]'); if (s) { f[s.dataset.f] = s.value; reinicia(); } });
    let espera;
    el.addEventListener('input', e => { const i = e.target.closest('input[data-f]'); if (!i) return; clearTimeout(espera); espera = setTimeout(() => { f.q = i.value; reinicia(); }, 220); });
    const api = { el, aplica: nuevo => { Object.assign(f, { sede: '', anio: '', tipo: '', q: '', programa: f.programa }, nuevo); ver = tam; pinta(); } };
    portafolios.push(api);
    pinta(false);
  };

  /* Enlaces que aplican filtros al portafolio de la misma página: <a data-filtro="sede=cdmx" href="…">
     Sin JavaScript siguen funcionando como enlaces normales con los parámetros en la URL. */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-filtro]');
    if (!a || !portafolios.length || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const p = portafolios[0];
    p.aplica(Object.fromEntries(new URLSearchParams(a.dataset.filtro)));
    const top = p.el.getBoundingClientRect().top + scrollY - 110;
    scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* ── Indicadores: solo registros publicados y verificados, sin duplicar ── */
  const indicadores = el => {
    const prog = el.dataset.programa || '';
    const hoy = hoyISO();
    const ok = publicadas(prog).filter(x => x.verificacion === 'verificado' && x.fecha <= hoy);
    const calc = {
      actividades: ok.length,                                   // cada registro es una actividad distinta
      espacios: new Set(ok.map(x => x.lugar.trim().toLowerCase())).size,  // un espacio cuenta una sola vez
      sedes: new Set(ok.map(x => x.sede)).size
    };
    const lista = (window.DBU_INDICADORES || []).map(i => ({ ...i, v: i.calculo ? calc[i.calculo] : i.valor }))
      .filter(i => typeof i.v === 'number' && i.v > 0);
    if (!lista.length) { el.hidden = true; return; }
    el.innerHTML = `<div class="ind-rejilla">${lista.map((i, n) => `<div class="ind rv${n ? ' t' + Math.min(n, 3) : ''}"><b data-n="${i.v}">${i.v}</b><span>${esc(i.etiqueta)}</span>${i.nota ? `<small>${esc(i.nota)}</small>` : ''}</div>`).join('')}</div>`;
  };

  /* ── Resumen de la portada: se calcula de los registros publicados (presenciales, por id único) ── */
  const resumen = el => {
    const ok = publicadas('').filter(presencial);
    const n = new Set(ok.map(x => x.id)).size, sedesN = new Set(ok.map(x => x.sede)).size;
    const desde = ok.length ? Math.min(...ok.map(x => +x.fecha.slice(0, 4))) : '';
    el.innerHTML = n ? `<ul class="exp-resumen">
      <li><b>${n}</b><span>experiencias presenciales</span></li>
      <li><b>${sedesN}</b><span>${sedesN === 1 ? 'sede' : 'sedes'}</span></li>
      <li><b>${desde}</b><span>desde</span></li></ul>` : '';
  };

  /* ── Experiencias destacadas: composición editorial (1 principal + 2 secundarias) ── */
  const destacadas = el => {
    const lista = publicadas('').filter(x => typeof x.destacada === 'number' && x.destacada > 0)
      .sort((a, b) => a.destacada - b.destacada).slice(0, 3);
    if (!lista.length) { (el.closest('section') || el).hidden = true; return; }
    el.innerHTML = lista.map((x, n) => {
      const s = sede(x.sede), tipo = TIPOS()[(x.tipos || [])[0]] || '';
      return `<article class="dx${n ? '' : ' dx-principal'} rv${n ? ' t' + n : ''}">
        <a class="xp-enlace" href="${fichaURL(x)}" aria-label="${esc(x.nombre)}: ver experiencia completa"></a>
        ${foto(x, 'dx-foto')}
        <div class="dx-txt">
          <div class="xp-meta"><span class="xp-sede xp-sede-${esc(x.sede)}">${esc(s.nombre)}</span>${tipo ? `<span class="xp-tipo">${esc(tipo)}</span>` : ''}</div>
          <h3>${esc(x.nombre)}</h3>
          <p class="dx-fecha"><time datetime="${x.fecha}">${fecha(x.fecha)}</time> · ${esc(x.lugar)}</p>
          ${n === 0 && x.descripcion ? `<p class="dx-desc">${esc(x.descripcion)}</p>` : ''}
          <span class="xp-ir">Ver experiencia <span aria-hidden="true">→</span></span>
        </div>
      </article>`;
    }).join('');
  };

  /* ── Revisión del registro (consola): DBU_EXP.auditoria() ── */
  const auditoria = () => {
    const todas = window.DBU_EXPERIENCIAS || [], pub = publicadas('').filter(presencial);
    const cuenta = {}; todas.forEach(x => { if (x.registro) cuenta[x.registro] = (cuenta[x.registro] || 0) + 1; });
    const ids = {}; todas.forEach(x => { ids[x.id] = (ids[x.id] || 0) + 1; });
    return {
      publicadasPresenciales: pub.length,
      porSede: Object.fromEntries(SEDES().map(s => [s.id, pub.filter(x => x.sede === s.id).length])),
      sinPublicar: todas.filter(x => x.publicacion !== 'publicado').map(x => `${x.registro || '¿?'} ${x.id} (${x.publicacion})`),
      sinRegistro: todas.filter(x => !x.registro).map(x => x.id),
      registroDuplicado: Object.keys(cuenta).filter(k => cuenta[k] > 1),
      idDuplicado: Object.keys(ids).filter(k => ids[k] > 1)
    };
  };

  /* ── Tarjetas de sedes (una por sede; nuevas sedes aparecen solas) ── */
  const sedes = el => {
    const pagina = el.dataset.pagina || '';
    const prog = el.dataset.programa || '';
    if (el.dataset.variante === 'territorio') {
      el.innerHTML = SEDES().map((s, n) => {
        const cuantas = new Set(publicadas(prog).filter(x => x.sede === s.id && presencial(x)).map(x => x.id)).size;
        const ft = s.foto ? `<div class="tr-foto"><img src="${esc(s.foto.src)}" alt="${esc(s.foto.alt)}" loading="lazy" decoding="async"></div>` : foto({}, 'tr-foto');
        return `<a class="tr-card rv${n ? ' t' + Math.min(n, 3) : ''}" data-filtro="sede=${s.id}" href="${esc(pagina)}?sede=${s.id}#portafolio">
          ${ft}
          <div class="tr-txt">
            <span class="tr-ante">${PIN}Sede</span>
            <h3>${esc(s.nombre)}</h3>
            <p class="tr-num"><b>${cuantas}</b> ${cuantas === 1 ? 'experiencia presencial' : 'experiencias presenciales'}.</p>
            <span class="tr-ir">Ver sus experiencias <span aria-hidden="true">→</span></span>
          </div>
        </a>`;
      }).join('');
      return;
    }
    el.innerHTML = SEDES().map((s, n) => {
      const cuantas = publicadas(prog).filter(x => x.sede === s.id).length;
      return `<article class="sede-card rv${n ? ' t' + Math.min(n, 3) : ''}">
        ${s.foto ? `<div class="sede-foto"><img src="${esc(s.foto.src)}" alt="${esc(s.foto.alt)}" loading="lazy"></div>`
          : `<div class="sede-foto pendiente" role="img" aria-label="Fotografía próximamente">${CAM}<span>Fotografía próximamente</span></div>`}
        <div class="sede-txt">
          <span class="sede-ante">${PIN}Sede</span>
          <h3>${esc(s.nombre)}</h3>
          <p>${esc(s.texto)}</p>
          ${cuantas ? `<a class="sede-ir" data-filtro="sede=${s.id}" href="${esc(pagina)}?sede=${s.id}#experiencias">Ver experiencias en ${esc(s.corto)} <span aria-hidden="true">→</span></a>` : ''}
        </div>
      </article>`;
    }).join('');
  };

  /* ── Ficha completa: experiencia.html?id=… (cada experiencia tiene su propia dirección) ── */
  const ficha = el => {
    const id = new URLSearchParams(location.search).get('id');
    const x = (window.DBU_EXPERIENCIAS || []).find(e => e.id === id && e.publicacion === 'publicado');
    const volver = /experiencias\.html/.test(document.referrer) ? document.referrer.replace(/#.*$/, '') + '#portafolio' : 'experiencias.html#portafolio';
    if (!x) {
      el.innerHTML = `<div class="fx-vacio"><h1>Esta experiencia no está disponible</h1><p>Puede que el enlace haya cambiado o que la ficha aún esté en revisión.</p><a class="btn btn-cosmos" href="experiencias.html#portafolio">Ver todas las experiencias <span class="arrow">→</span></a></div>`;
      return;
    }
    document.title = `${x.nombre} · ${fecha(x.fecha)} | Del Barrio al Universo`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', x.descripcion || `${x.nombre}, ${fecha(x.fecha)}, ${x.lugar}. Experiencia de Del Barrio al Universo.`);
    const s = sede(x.sede);
    const lista = v => [].concat(v || []).filter(Boolean);
    const fila = (t, v) => lista(v).length ? `<div><dt>${t}</dt><dd>${esc(lista(v).join(' · '))}</dd></div>` : '';
    const progs = (x.programas || []).filter(p => PROG()[p] && PROG()[p].pagina).map(p =>
      `<li><a href="${esc(PROG()[p].pagina)}">${esc(PROG()[p].nombre)}</a></li>`).join('');
    const relacionadas = publicadas('').filter(e => e.id !== x.id)
      .map(e => ({ e, p: (e.sede === x.sede ? 2 : 0) + (progsDe(e).some(p => progsDe(x).includes(p)) ? 1 : 0) + ((e.tipos || []).some(t => (x.tipos || []).includes(t)) ? 2 : 0) }))
      .filter(r => r.p > 0).sort((a, b) => b.p - a.p || b.e.fecha.localeCompare(a.e.fecha)).slice(0, 3).map(r => r.e);
    const organizaciones = fila('Organiza', x.organizan) + fila('Espacio anfitrión', x.anfitrion) + fila('En colaboración con', x.aliados) + fila('Con el apoyo de', x.financian);
    el.innerHTML = `
      <nav class="migas" aria-label="Ruta de navegación"><a href="index.html">Inicio</a> / <a href="experiencias.html">Nuestras experiencias</a> / <span aria-current="page">${esc(x.nombre)}</span></nav>
      <div class="fx">
        ${foto(x, 'fx-foto')}
        <div class="fx-txt">
          <div class="xp-meta"><span class="xp-sede xp-sede-${esc(x.sede)}">${esc(s.nombre)}</span>${(x.tipos || []).map(t => `<span class="xp-tipo">${esc(TIPOS()[t] || t)}</span>`).join('')}</div>
          <h1>${esc(x.nombre)}</h1>
          <p class="fx-fecha"><time datetime="${x.fecha}">${fecha(x.fecha)}</time></p>
          <p class="xp-lugar">${PIN}${esc(x.lugar)}</p>
          ${x.descripcion ? `<p class="fx-desc">${esc(x.descripcion)}</p>` : ''}
          <div class="fx-acciones">
            <button type="button" class="fx-compartir" data-compartir><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/></svg>Compartir</button>
            <span class="fx-copiado" role="status" aria-live="polite"></span>
          </div>
        </div>
      </div>
      <div class="fx-cuerpo">
        <div class="fx-principal">
          ${lista(x.actividades).length ? `<section class="fx-bloque"><h2>Actividades realizadas</h2><ul class="fx-lista">${lista(x.actividades).map(a => `<li>${esc(a)}</li>`).join('')}</ul></section>` : ''}
          ${x.resultados ? `<section class="fx-bloque"><h2>Resultados documentados</h2><p>${esc(x.resultados)}</p></section>` : ''}
          ${(x.fotos || []).length > 1 || (x.videos || []).length ? `<section class="fx-bloque"><h2>Galería</h2>
            ${(x.fotos || []).length > 1 ? carrusel(x.fotos) : ''}
            ${(x.videos || []).length ? `<ul class="fx-videos">${x.videos.map(v => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.titulo || 'Ver video')}</a></li>`).join('')}</ul>` : ''}</section>` : ''}
        </div>
        <aside class="fx-lateral">
          <dl class="fx-datos">
            ${fila('Fecha', fecha(x.fecha))}
            ${fila('Sede', s.nombre)}
            ${fila('Ubicación', x.lugar)}
            ${fila('Modalidad', x.modalidad)}
            ${fila('Realizada como', x.proyecto)}
            ${organizaciones}
          </dl>
          ${progs ? `<div class="fx-progs"><h2>Programa asociado</h2><ul>${progs}</ul></div>` : ''}
        </aside>
      </div>
      ${relacionadas.length ? `<section class="fx-relacionadas"><h2>Experiencias relacionadas</h2><div class="pf-rejilla">${relacionadas.map((e, n) => tarjeta(e, '', n)).join('')}</div></section>` : ''}
      <p class="fx-volver"><a href="${esc(volver)}"><span aria-hidden="true">←</span> Volver al portafolio</a></p>`;
    el.querySelectorAll('.rv').forEach(c => requestAnimationFrame(() => c.classList.add('in')));
    el.querySelectorAll('[data-carrusel]').forEach(iniciarCarrusel);
    const principal = el.querySelector('.fx-principal');
    if (principal && !principal.children.length) el.querySelector('.fx-cuerpo').classList.add('sin-principal');
    const btn = el.querySelector('[data-compartir]'), aviso = el.querySelector('.fx-copiado');
    btn.addEventListener('click', async () => {
      const datos = { title: x.nombre + ' · Del Barrio al Universo', url: location.href };
      try {
        if (navigator.share) await navigator.share(datos);
        else { await navigator.clipboard.writeText(location.href); aviso.textContent = 'Enlace copiado'; }
      } catch (_) { /* cancelado */ }
    });
  };


  /* Galería de la ficha: carrusel que presenta una fotografía a la vez y avanza solo.
     Avanza sola; flechas para pasar a mano. Cada foto abre su versión grande. */
  const carrusel = fotos => `<div class="fxc" data-carrusel role="region" aria-roledescription="carrusel" aria-label="Galería de fotografías">
      <div class="fxc-marco">
        <div class="fxc-pista" aria-live="off">${fotos.map((f, i) => `<figure class="fxc-foto${i ? '' : ' activa'}" aria-roledescription="diapositiva" aria-label="${i + 1} de ${fotos.length}"${i ? ' aria-hidden="true"' : ''}>
          <a href="${esc(f.src)}" target="_blank" rel="noopener" aria-label="Abrir fotografía en tamaño completo: ${esc(f.alt)}"${i ? ' tabindex="-1"' : ''}><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async"></a></figure>`).join('')}</div>
        <button type="button" class="fxc-btn fxc-ant" data-ir="-1" aria-label="Fotografía anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button type="button" class="fxc-btn fxc-sig" data-ir="1" aria-label="Fotografía siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
    </div>`;

  const iniciarCarrusel = c => {
    const fotos = [...c.querySelectorAll('.fxc-foto')], pista = c.querySelector('.fxc-pista');
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, t = null, enfocado = false, visible = true;
    const ir = n => {
      i = (n + fotos.length) % fotos.length;
      pista.style.transform = `translateX(${-100 * i}%)`;
      fotos.forEach((f, k) => { const on = k === i; f.classList.toggle('activa', on); f.toggleAttribute('aria-hidden', !on); f.querySelector('a').tabIndex = on ? 0 : -1; });
      const sig = fotos[(i + 1) % fotos.length].querySelector('img'); if (sig) sig.loading = 'eager';
      programar();
    };
    /* Avanza sola; solo se detiene fuera de pantalla, con el teclado dentro o si se pidió reducir el movimiento */
    const programar = () => { clearTimeout(t); if (!quieto && !enfocado && visible) t = setTimeout(() => ir(i + 1), 4000); };
    c.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => ir(i + +b.dataset.ir)));
    c.addEventListener('focusin', e => { enfocado = e.target.matches(':focus-visible'); programar(); });
    c.addEventListener('focusout', () => { enfocado = false; programar(); });
    c.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') ir(i - 1); if (e.key === 'ArrowRight') ir(i + 1); });
    let x0 = null;
    pista.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    pista.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) ir(i + (d < 0 ? 1 : -1)); x0 = null; });
    new IntersectionObserver(es => { visible = es[0].isIntersecting; programar(); }, { threshold: .3 }).observe(c);
    programar();
  };

  /* Las piezas que se dibujan aquí aparecen al desplazarse, igual que el resto del sitio */
  const aparece = raiz => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const n = e.target.querySelector('[data-n]');
      if (n && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const end = +n.dataset.n, t0 = performance.now(); const t = now => { const p = Math.min((now - t0) / 1600, 1); n.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(t); }; requestAnimationFrame(t); }
      io.unobserve(e.target);
    }), { threshold: .15 });
    raiz.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
  };

  window.DBU_EXP = { publicadas, tarjeta, portafolio, indicadores, sedes, ficha, fecha, resumen, destacadas, auditoria };
  const inicia = () => {
    document.querySelectorAll('[data-exp-resumen]').forEach(resumen);
    document.querySelectorAll('[data-destacadas-editorial]').forEach(el => { destacadas(el); aparece(el); });
    document.querySelectorAll('[data-sedes]').forEach(el => { sedes(el); aparece(el); });
    document.querySelectorAll('[data-portafolio]').forEach(portafolio);
    document.querySelectorAll('[data-indicadores]').forEach(el => { indicadores(el); aparece(el); });
    document.querySelectorAll('[data-ficha]').forEach(ficha);
    /* Cualquier grupo de fotos marcado con data-galeria se convierte en carrusel */
    document.querySelectorAll('[data-galeria]').forEach(g => {
      const fotos = [...g.querySelectorAll('img')].map(i => ({ src: i.getAttribute('src'), alt: i.alt }));
      if (fotos.length < 2) return;
      g.innerHTML = carrusel(fotos);
      g.querySelectorAll('[data-carrusel]').forEach(iniciarCarrusel);
    });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', inicia) : inicia();
}
