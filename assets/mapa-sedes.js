/* Del Barrio al Universo · mapa interactivo de sedes (“¿Dónde hemos estado?”)
   Datos: assets/sedes.js (DBU_SEDES) · Geometría: assets/mapa-geo.js (DBU_GEO) */
window.DBU_mapaSedes = (raiz) => {
  const D = window.DBU_SEDES, G = window.DBU_GEO;
  if (!raiz || !D || !G) return;
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ent = id => D.entidades.find(e => e.id === id);
  const deEnt = id => D.sedes.filter(s => s.entidad === id);
  const conSedes = D.entidades.filter(e => deEnt(e.id).length);
  const proy = (e, [lat, lon]) => { const p = G[e].proj; return [p.pad + (lon - p.lon0) * p.k * p.s, p.pad + (p.lat1 - lat) * p.s]; };
  const tina = window.DBU_MASCOTA ? window.DBU_MASCOTA() : '';
  const GLOBO = { mx: '¡Toca un estado para explorar! 👆', cdmx: '¡Iztapalapa, donde todo empezó! 💫', yuc: '¡La ciencia llegó al sureste! 🌎' };

  raiz.innerHTML = `
    <div class="ex-mapa">
      <div class="ex-barra">
        <button type="button" class="ex-volver" hidden>← México</button>
        <div class="ex-tabs" role="group" aria-label="Elegir mapa">
          <button type="button" data-vista="mx">México</button>
          ${conSedes.map(e => `<button type="button" data-vista="${e.id}" style="--c:${e.color}">${esc(e.corto)} <span>${deEnt(e.id).length}</span></button>`).join('')}
        </div>
      </div>
      <div class="ex-lienzo">
        <svg class="ex-svg" xmlns="${NS}" role="group" aria-label="Mapa de sedes"></svg>
        <div class="ex-tina" aria-hidden="true"><span class="ex-globo"></span><div class="ex-tina-svg">${tina}</div></div>
      </div>
      <div class="ex-leyenda">
        <span><i class="lp exacta"></i>Sede visitada</span>
        <span><i class="lo"></i>Iztapalapa · lugar de origen</span>
      </div>
    </div>
    <aside class="ex-panel">
      <div class="ex-info" aria-live="polite"></div>
      <div class="ex-listas">
        ${conSedes.map(e => `<details data-ent="${e.id}" style="--c:${e.color}">
          <summary><i></i><b>${esc(e.nombre)}</b><span>${deEnt(e.id).length} ${deEnt(e.id).length === 1 ? 'sede' : 'sedes'}</span></summary>
          <ol>${deEnt(e.id).map(s => `<li><button type="button" data-sede="${s.id}"><span class="num">${s.n}</span><span class="nom">${esc(s.nombre)}</span></button></li>`).join('')}</ol>
        </details>`).join('')}
      </div>
    </aside>`;

  const svg = raiz.querySelector('.ex-svg'), info = raiz.querySelector('.ex-info'), volver = raiz.querySelector('.ex-volver');
  const globo = raiz.querySelector('.ex-globo');
  let vista = 'mx', sel = null;

  const el = (tag, at = {}, txt) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); if (txt != null) n.textContent = txt; return n; };
  const boton = (n, label, fn) => { n.setAttribute('tabindex', '0'); n.setAttribute('role', 'button'); n.setAttribute('aria-label', label); n.addEventListener('click', fn); n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); };

  function dibujar() {
    svg.classList.remove('entra'); void svg.getBoundingClientRect(); svg.classList.add('entra');
    svg.innerHTML = '';
    if (vista === 'mx') {
      svg.setAttribute('viewBox', G.mx.vb);
      svg.setAttribute('aria-label', 'Mapa de México. Elige una entidad para ver sus sedes.');
      const capa = el('g');
      G.mx.edos.forEach(([nom, d, id]) => {
        const p = el('path', { d, class: id && ent(id) ? 'ex-edo activa' : 'ex-edo' });
        p.appendChild(el('title', {}, nom));
        if (id && ent(id) && deEnt(id).length) { p.style.setProperty('--c', ent(id).color); p.dataset.ent = id; boton(p, `${ent(id).nombre}: ${deEnt(id).length} sedes. Ver mapa`, () => ir(id)); }
        capa.appendChild(p);
      });
      svg.appendChild(capa);
      /* Insignias con el número de sedes (CDMX es diminuta a esta escala: llamada desplazada) */
      capa.querySelectorAll('[data-ent]').forEach(p => {
        const b = p.getBBox(), id = p.dataset.ent, e = ent(id);
        const cx = b.x + b.width / 2, cy = b.y + b.height / 2, chico = b.width < 40;
        const [ox, oy] = e.insignia || (chico ? [-62, -62] : [0, 0]), llamada = ox || oy;   /* desplazada para no tapar la entidad */
        const g = el('g', { class: 'ex-insignia escala', 'data-x': cx, 'data-y': cy, 'data-ox': ox, 'data-oy': oy });
        g.style.setProperty('--c', e.color);
        if (llamada) { svg.appendChild(el('path', { class: 'ex-guia', 'data-x': cx, 'data-y': cy, 'data-ox': ox, 'data-oy': oy })); const a = el('g', { class: 'escala', 'data-x': cx, 'data-y': cy }); a.appendChild(el('circle', { r: 6, class: 'ex-anillo', style: `stroke:${e.color}` })); svg.appendChild(a); }
        g.appendChild(el('circle', { r: 25 }));
        g.appendChild(el('text', { y: 3, class: 'n' }, deEnt(id).length));
        g.appendChild(el('text', { y: 15, class: 't' }, deEnt(id).length === 1 ? 'sede' : 'sedes'));
        g.appendChild(el('text', { y: -33, class: 'nom' }, e.nombre));
        boton(g, `${e.nombre}: ${deEnt(id).length} sedes. Ver mapa`, () => ir(id));
        svg.appendChild(g);
      });
    } else {
      const geo = G[vista], e = ent(vista);
      svg.setAttribute('viewBox', geo.vb);
      svg.setAttribute('aria-label', `Mapa de ${e.nombre} por ${e.zonaTipo}, con las sedes donde hemos realizado actividades`);
      svg.style.setProperty('--c', e.color); svg.style.setProperty('--claro', e.claro);
      const capa = el('g', { class: 'ex-zonas' });
      let origen = null;
      geo.zonas.forEach(([nom, d]) => {
        const esOrigen = D.origen && D.origen.entidad === vista && D.origen.zona === nom;
        const etq = esOrigen || (e.destacar || []).includes(nom), dest = etq || deEnt(vista).some(s => s.zona === nom);   /* sombreadas: alcaldías/municipios con sedes */
        const p = el('path', { d, class: 'ex-zona' + (dest ? ' dest' : '') + (etq ? ' rotula' : '') + (esOrigen ? ' origen' : '') });
        p.appendChild(el('title', {}, nom + (esOrigen ? ` · ${D.origen.texto}` : '')));
        if (esOrigen) origen = p; else capa.appendChild(p);
      });
      if (origen) capa.appendChild(origen);
      svg.appendChild(capa);
      /* Etiquetas de zonas destacadas */
      let anclaOrigen = null;
      const sedeOrigen = deEnt(vista).find(s => s.origen);
      capa.querySelectorAll('.rotula').forEach(p => {
        const b = p.getBBox(), esO = p.classList.contains('origen');
        const g = el('g', { class: 'ex-etq escala' + (esO ? ' origen' : ''), 'data-x': b.x + b.width / 2, 'data-y': b.y + b.height, 'data-dy': 18 });
        const nom = p.querySelector('title').textContent.split(' · ')[0];
        g.appendChild(el('text', { y: 0 }, nom));
        if (esO) g.appendChild(el('text', { y: 14, class: 'sub' }, '★ lugar de origen'));
        if (esO) {
          /* Punto dentro de la alcaldía de origen, unido a su etiqueta con una línea */
          let ax = b.x + b.width / 2, ay = b.y + b.height / 2, mejor = Infinity;
          const ocupados = deEnt(vista).filter(s => s.coords).map(s => proy(vista, s.coords));   /* el punto no cae bajo un marcador */
          const pt = svg.createSVGPoint(), meta = [b.x + b.width * .38, b.y + b.height * .62];
          for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) {
            pt.x = b.x + b.width * i / 20; pt.y = b.y + b.height * j / 20;
            if (p.isPointInFill && !p.isPointInFill(pt)) continue;
            if (ocupados.some(([x, y]) => Math.hypot(pt.x - x, pt.y - y) < 42)) continue;
            const d = Math.hypot(pt.x - meta[0], pt.y - meta[1]); if (d < mejor) { mejor = d; ax = pt.x; ay = pt.y; }
          }
          anclaOrigen = [ax, ay];
          svg.appendChild(el('path', { class: 'ex-etq-guia', 'data-ax': ax, 'data-ay': ay, 'data-x': g.dataset.x, 'data-y': g.dataset.y }));
          if (!sedeOrigen || sedeOrigen.coords) { const pto = el('g', { class: 'ex-etq-pto escala', 'data-x': ax, 'data-y': ay }); pto.appendChild(el('circle', { r: 4.5 })); svg.appendChild(pto); }
          g.dataset.dy = 34;
        }
        svg.appendChild(g);
        if (esO) { const bb = g.getBBox(); g.insertBefore(el('rect', { class: 'fondo', x: bb.x - 10, y: bb.y - 6, width: bb.width + 20, height: bb.height + 12, rx: 10 }), g.firstChild); }
      });
      /* Marcadores (sedes con coordenadas) */
      /* La sede de origen sin domicilio exacto se coloca dentro de su alcaldía, donde apunta la etiqueta */
      deEnt(vista).filter(s => s.coords || (s === sedeOrigen && anclaOrigen)).forEach(s => {
        const [x, y] = s.coords ? proy(vista, s.coords) : anclaOrigen;
        svg.appendChild(el('path', { class: 'ex-ancla', 'data-id': s.id, d: '' }));   /* une el marcador con su punto real si se separa */
        const g = el('g', { class: `ex-pin escala exacta ${s.tipo}`, 'data-x': x.toFixed(1), 'data-y': y.toFixed(1), 'data-id': s.id });
        g.appendChild(el('circle', { r: 22, class: 'hit' }));
        g.appendChild(el('circle', { r: 18, class: 'pulso' }));
        g.appendChild(s.tipo === 'operativa' ? el('rect', { x: -12, y: -12, width: 24, height: 24, rx: 5, class: 'cuerpo' }) : el('circle', { r: 12.5, class: 'cuerpo' }));
        g.appendChild(el('text', { y: 4.5 }, s.n));
        boton(g, `Sede ${s.n}: ${s.nombre}${s.localidad ? ', ' + s.localidad : ''}`, () => elegir(s.id));
        svg.appendChild(g);
      });
    }
    ajustar();
    marcar();
  }

  /* Marcadores y etiquetas con tamaño constante en pantalla */
  function ajustar() {
    const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal; if (!r.width || !r.height) return;
    const k = Math.max(vb.width / r.width, vb.height / r.height);
    const f = Math.min(1, Math.max(.62, r.width / 600));
    const pf = vista === 'yuc' ? Math.min(.8, Math.max(.62, r.width / 700)) : 1;   /* en Yucatán, marcadores más chicos para que se vea Mérida sombreado */   /* insignias más compactas en pantallas chicas */
    /* Separa solo en pantalla los marcadores que se enciman (los datos no cambian) */
    const pins = [...svg.querySelectorAll('.ex-pin')].map(g => ({ g, x: +g.dataset.x, y: +g.dataset.y, dx: 0, dy: 0 })), min = 29 * k * pf;
    for (let it = 0; it < 60; it++) {
      let mov = false;
      for (let i = 0; i < pins.length; i++) for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i], b = pins[j]; let vx = (b.x + b.dx) - (a.x + a.dx), vy = (b.y + b.dy) - (a.y + a.dy), d = Math.hypot(vx, vy);
        if (d >= min) continue;
        if (d < .01) { vx = 1; vy = 0; d = 1; }
        const m = (min - d) / 2 / d; a.dx -= vx * m; a.dy -= vy * m; b.dx += vx * m; b.dy += vy * m; mov = true;
      }
      if (!mov) break;
    }
    pins.forEach(p => {
      p.g.dataset.ox = (p.dx / (k * pf)).toFixed(2); p.g.dataset.oy = (p.dy / (k * pf)).toFixed(2);
      const l = svg.querySelector(`.ex-ancla[data-id="${p.g.dataset.id}"]`);
      if (l) l.setAttribute('d', Math.hypot(p.dx, p.dy) > 3 * k ? `M${p.x},${p.y} L${p.x + p.dx},${p.y + p.dy}` : '');
    });
    svg.querySelectorAll('.escala').forEach(g => {
      const kk = g.classList.contains('ex-insignia') ? k * f : g.classList.contains('ex-pin') ? k * pf : k, ox = (+g.dataset.ox || 0) * kk, oy = (+g.dataset.oy || 0) * kk;
      g.setAttribute('transform', `translate(${+g.dataset.x + ox} ${+g.dataset.y + oy + (+g.dataset.dy || 0) * k}) scale(${kk})`);
    });
    svg.querySelectorAll('.ex-etq-guia').forEach(l => { const g = svg.querySelector('.ex-etq.origen'); if (!g) return; const r = g.querySelector('.fondo'), top = +l.dataset.y + 34 * k + (r ? +r.getAttribute('y') * k : -12 * k); l.setAttribute('d', `M${l.dataset.ax},${l.dataset.ay} L${l.dataset.x},${top}`); });
    svg.querySelectorAll('.ex-guia').forEach(g => { const x = +g.dataset.x, y = +g.dataset.y; g.setAttribute('d', `M${x},${y} L${x + g.dataset.ox * k * f},${y + g.dataset.oy * k * f}`); });
  }
  if (window.ResizeObserver) new ResizeObserver(ajustar).observe(svg); else addEventListener('resize', ajustar);

  function marcar() {
    raiz.querySelectorAll('.ex-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.vista === vista));
    volver.hidden = vista === 'mx';
    raiz.dataset.vista = vista;
    globo.textContent = GLOBO[vista] || '';
    svg.querySelectorAll('.ex-pin').forEach(g => g.classList.toggle('sel', g.dataset.id === sel));
    raiz.querySelectorAll('[data-sede]').forEach(b => b.toggleAttribute('aria-current', b.dataset.sede === sel));
    const s = D.sedes.find(x => x.id === sel);
    if (s) {
      const e = ent(s.entidad);
      info.innerHTML = `<div class="ex-ficha" style="--c:${e.color}">
        <span class="num">${s.n}</span>
        <div><h3>${esc(s.nombre)}</h3>
          <p class="loc">${esc(s.direccion || (s.localidad ? s.localidad + ', ' + e.nombre : e.nombre))}</p>
          ${s.origen ? '<p class="tipo"><b>★ Lugar de origen</b></p>' : ''}
        </div></div>`;
    } else if (vista === 'mx') {
      info.innerHTML = `<div class="ex-intro"><b>Explora el mapa</b><p>Toca Ciudad de México o Yucatán, o elige una sede de la lista.</p></div>`;
    } else {
      const lista = deEnt(vista);
      info.innerHTML = `<div class="ex-intro" style="--c:${ent(vista).color}"><b>${esc(ent(vista).nombre)} · ${lista.length} ${lista.length === 1 ? 'sede' : 'sedes'}</b><p>Toca un marcador o una sede de la lista.</p></div>`;
    }
  }

  function ir(v) {
    if (v !== vista) { vista = v; if (sel && D.sedes.find(s => s.id === sel)?.entidad !== v) sel = null; dibujar(); }
    if (v !== 'mx') raiz.querySelectorAll('details').forEach(d => { d.open = d.dataset.ent === v; });
    marcar();
  }
  function elegir(id) {
    const s = D.sedes.find(x => x.id === id); if (!s) return;
    sel = id;
    if (vista !== s.entidad) { vista = s.entidad; dibujar(); }
    raiz.querySelectorAll('details').forEach(d => { d.open = d.dataset.ent === s.entidad; });
    marcar();
  }

  raiz.querySelectorAll('.ex-tabs button').forEach(b => b.addEventListener('click', () => ir(b.dataset.vista)));
  volver.addEventListener('click', () => ir('mx'));
  raiz.querySelectorAll('[data-sede]').forEach(b => b.addEventListener('click', () => elegir(b.dataset.sede)));
  raiz.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { if (d.open && vista !== d.dataset.ent) ir(d.dataset.ent); }));

  dibujar();
};
