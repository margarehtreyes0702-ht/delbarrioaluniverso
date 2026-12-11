/* Próximos eventos · Del Barrio al Universo
   Los eventos se leen solos de la hoja "Caravanas" de Google Sheets (vía DBU_ENDPOINT).
   Mientras no esté conectada o no haya fechas próximas, se muestra el aviso “Próximamente”. */
{
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const aFecha = (f, h) => { const [y, m, d] = String(f).split('-').map(Number); const [hh, mm] = String(h || '10:00').split(':').map(Number); return new Date(y, m - 1, d, hh || 0, mm || 0); };
  const hoy = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const pad = n => String(n).padStart(2, '0');
  const gcal = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

  const PROGRAMAS = [['dcae', 'De Células a las Estrellas', '#FDA504'], ['dbf', 'Del Barrio al Futuro', '#00A1AF'], ['deu', 'De Ellas al Universo', '#773FC0']];

  const tarjeta = (e, n) => {
    const ini = aFecha(e.fecha, e.hora), fin = new Date(ini.getTime() + 3 * 3600e3);
    const lugar = [e.lugar, e.alcaldia].filter(Boolean).join(', ');
    const cal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.actividad + ' · Del Barrio al Universo') +
      '&dates=' + gcal(ini) + '/' + gcal(fin) + '&ctz=America/Mexico_City&location=' + encodeURIComponent(lugar) +
      '&details=' + encodeURIComponent('Actividad de Del Barrio al Universo. www.delbarrioaluniverso.org');
    const sedeObj = (window.DBU_SEDES_DBU || []).find(x => x.id === normSede(e.sede));
    const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(lugar + ', ' + (sedeObj && sedeObj.id === 'merida' ? 'Yucatán' : 'Ciudad de México'));
    const ins = String(e.inscripcion || '').trim();
    const insClase = /abiert/i.test(ins) ? 'abierta' : /cerrad|lleno/i.test(ins) ? 'cerrada' : 'libre';
    const enlace = /^https:\/\//.test(e.enlace || '') ? e.enlace : '';
    const wa = 'https://wa.me/?text=' + encodeURIComponent(`🚀 ${e.actividad}\n📅 ${DIA[ini.getDay()]} ${ini.getDate()} de ${MES[ini.getMonth()]} · ${e.hora || ''}\n📍 ${lugar}\nCon Del Barrio al Universo · www.delbarrioaluniverso.org/eventos`);
    const porConfirmar = /confirmar|virtual|en l[ií]nea/i.test(e.lugar || '');
    const progs = PROGRAMAS.filter(([id]) => deProgramas(e).includes(id));
    return `<article class="evento rv${n ? ' t' + Math.min(n, 3) : ''}">
      <div class="ev-fecha"><span class="ev-dia">${ini.getDate()}</span><span class="ev-mes">${MES[ini.getMonth()]}</span><span class="ev-sem">${DIA[ini.getDay()]}</span></div>
      <div class="ev-info">
        ${sedeObj || ins || progs.length ? `<div class="ev-etiquetas">${progs.map(([, nombre, color]) => `<span class="ev-prog" style="--c:${color}">${esc(nombre)}</span>`).join('')}${sedeObj ? `<span class="ev-sede">${esc(sedeObj.nombre)}</span>` : ''}${ins ? `<span class="ev-ins ev-ins-${insClase}">Inscripción: ${esc(ins)}</span>` : ''}</div>` : ''}
        <h3>${esc(e.actividad)}</h3>
        ${e.descripcion ? `<p class="ev-desc">${esc(e.descripcion)}</p>` : ''}
        <ul class="ev-datos">
          ${e.hora ? `<li><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${esc(e.hora)} h</li>` : ''}
          <li><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>${esc(lugar)}</li>
          ${e.paraQuien ? `<li><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 7 0"/></svg>${esc(e.paraQuien)}</li>` : ''}
        </ul>
        <div class="ev-acciones">
          ${enlace ? `<a class="ev-registro" href="${esc(enlace)}" target="_blank" rel="noopener">${insClase === 'abierta' ? 'Regístrate' : 'Más información'}</a>` : ''}
          <a href="${cal}" target="_blank" rel="noopener">Agregar a mi calendario</a>
          ${porConfirmar ? '' : `<a href="${mapa}" target="_blank" rel="noopener">Cómo llegar</a>`}
          <a href="${wa}" target="_blank" rel="noopener">Compartir por WhatsApp</a>
        </div>
      </div>
    </article>`;
  };

  const normSede = v => { const t = String(v || '').toLowerCase(); return /m[eé]rida|yucat/.test(t) ? 'merida' : /cdmx|ciudad de m/.test(t) ? 'cdmx' : t.trim(); };
  const deProgramas = e => String(e.programa || '').toLowerCase().split(/[,;]/).map(x => x.trim()).filter(Boolean);

  /* Aviso para páginas de programa: invita a seguir las redes oficiales */
  const vacioRedes = () => `<div class="ev-vacio">
      <div class="ev-tina">${window.DBU_MASCOTA ? DBU_MASCOTA() : ''}</div>
      <div><h3>Pronto anunciaremos nuevas actividades</h3><p>Síguenos en nuestras redes sociales oficiales para enterarte de las próximas fechas.</p>
      <p class="ev-redes">${(window.DBU_CANALES || []).filter(c => c.red && !/^mailto:/.test(c.url)).map(c => `<a href="${c.url}" target="_blank" rel="noopener">${c.nombre}</a>`).join('')}</p></div>
    </div>`;

  const vacio = () => `<div class="ev-vacio">
      <div class="ev-tina">${window.DBU_MASCOTA ? DBU_MASCOTA() : ''}</div>
      <div><h3>Próximamente anunciaremos nuevas fechas</h3><p>Estamos preparando nuevas caravanas, talleres y actividades de nuestros programas. Suscríbete en <a href="#avisos"><b>Entérate de nuestras próximas actividades</b></a> y te avisaremos en cuanto las publiquemos.</p></div>
    </div>`;

  const pinta = (caja, lista) => {
    caja._lista = lista;
    const lim = +caja.dataset.limite || 99;
    const prog = caja.dataset.programa, sede = caja.dataset.sede || '';
    const prox = lista.filter(e => aFecha(e.fecha, '23:59') >= hoy())
      .filter(e => !prog || deProgramas(e).includes(prog))
      .filter(e => !sede || normSede(e.sede) === sede).sort((a, b) => aFecha(a.fecha, a.hora) - aFecha(b.fecha, b.hora)).slice(0, lim);
    caja.innerHTML = prox.length ? prox.map((e, n) => tarjeta(e, n)).join('') : (caja.dataset.vacio === 'oculto' ? '' : caja.dataset.vacio === 'redes' ? vacioRedes() : vacio());
    caja.toggleAttribute('data-sin-eventos', !prox.length);
    caja.querySelectorAll('.rv').forEach(el => requestAnimationFrame(() => el.classList.add('in')));
  };

  /* Selector de sede: <div data-eventos-sede="idDeLaCaja"></div> */
  const selectorSede = () => document.querySelectorAll('[data-eventos-sede]').forEach(sel => {
    const caja = document.getElementById(sel.dataset.eventosSede); if (!caja) return;
    const marca = () => sel.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === (caja.dataset.sede || '')));
    sel.setAttribute('role', 'group'); sel.setAttribute('aria-label', 'Filtrar actividades por sede');
    sel.innerHTML = `<button type="button" data-s="">Todas las sedes</button>` + (window.DBU_SEDES_DBU || []).map(x => `<button type="button" data-s="${x.id}">${esc(x.nombre)}</button>`).join('');
    sel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; caja.dataset.sede = b.dataset.s; marca(); if (caja._lista) pinta(caja, caja._lista); });
    marca();
  });

  /* Selector de programa: <div data-eventos-programa="idDeLaCaja"></div>.
     En eventos.html, ?programa=deu llega ya filtrado. */
  const selectorPrograma = () => document.querySelectorAll('[data-eventos-programa]').forEach(sel => {
    const caja = document.getElementById(sel.dataset.eventosPrograma); if (!caja) return;
    const q = (new URLSearchParams(location.search).get('programa') || '').toLowerCase();
    if (PROGRAMAS.some(([id]) => id === q)) caja.dataset.programa = q;
    const marca = () => sel.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === (caja.dataset.programa || '')));
    const aplica = () => { caja.dataset.vacio = caja.dataset.programa ? 'redes' : ''; marca(); if (caja._lista) pinta(caja, caja._lista); };
    sel.setAttribute('role', 'group'); sel.setAttribute('aria-label', 'Filtrar actividades por programa');
    sel.innerHTML = `<button type="button" data-p="">Todos los programas</button>` + PROGRAMAS.map(([id, nombre, color]) => `<button type="button" data-p="${id}" style="--c:${color}"><i aria-hidden="true"></i>${esc(nombre)}</button>`).join('');
    sel.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      caja.dataset.programa = b.dataset.p;
      const u = new URL(location.href); b.dataset.p ? u.searchParams.set('programa', b.dataset.p) : u.searchParams.delete('programa');
      try { history.replaceState(null, '', u); } catch (_) {}
      aplica();
    });
    aplica();
  });

  window.DBU_EVENTOS = () => document.querySelectorAll('.eventos').forEach(async caja => {
    if (!window.DBU_ENDPOINT) return pinta(caja, []);
    caja.innerHTML = '<p class="ev-cargando">Cargando eventos…</p>';
    try {
      const r = await fetch(window.DBU_ENDPOINT + '?eventos=1');
      const datos = await r.json();
      pinta(caja, Array.isArray(datos) ? datos : []);
    } catch (_) { pinta(caja, []); }
  });
  document.addEventListener('DOMContentLoaded', () => { selectorPrograma(); selectorSede(); window.DBU_EVENTOS(); });
}
