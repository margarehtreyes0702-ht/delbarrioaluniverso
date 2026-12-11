/* Del Barrio al Universo · indicadores de impacto
   Única fuente de datos de la sección “Nuestro impacto”.
   Para actualizar: cambia los valores aquí. Para Impacto 360: reemplaza
   window.DBU_IMPACTO (p. ej. con un JSON) y vuelve a llamar a DBU_renderImpacto(). */
window.DBU_IMPACTO = {
  periodo: { desde: '2025-09', corte: '2026-12' },
  nota: 'Impacto acumulado desde septiembre de 2025. Datos actualizados a diciembre de 2026.',
  indicadores: [
    { id: 'jornadas', valor: 23, prefijo: '', etiqueta: 'Jornadas científicas', descripcion: 'Caravanas, talleres, ferias y mentorías.', color: '#00A1AF' },
    { id: 'participaciones', valor: 1800, prefijo: '', etiqueta: 'Participaciones acumuladas', descripcion: 'Acercando la ciencia a distintas generaciones.', color: '#773FC0' },
    { id: 'sedes', valor: 12, prefijo: '', etiqueta: 'Sedes físicas visitadas', descripcion: 'En Ciudad de México y Yucatán.', color: '#FD6011' },
    { id: 'horas', valor: 120, prefijo: '+', etiqueta: 'Horas de actividades', descripcion: 'Divulgación, formación y aprendizaje.', color: '#ED3560' },
    { id: 'colaboraciones', valor: 200, prefijo: '+', etiqueta: 'Colaboraciones', descripcion: 'Voluntariado, talleristas, ponentes y equipos de coordinación.', color: '#061A4F' }
  ]
};

window.DBU_renderImpacto = (grid, nota, datos = window.DBU_IMPACTO) => {
  if (!grid || !datos) return;
  const fmt = (n, pre) => pre + Math.round(n).toLocaleString('es-MX');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  grid.innerHTML = datos.indicadores.map((d, i) => `
    <article class="imp-card rv t${i % 3}" id="imp-${esc(d.id)}" style="--c:${esc(d.color)}">
      <b class="imp-num" data-cuenta="${+d.valor}" data-pre="${esc(d.prefijo || '')}" aria-hidden="true">${esc(fmt(d.valor, d.prefijo || ''))}</b><span class="imp-sr">${esc(fmt(d.valor, d.prefijo || ''))}</span>
      <h3 class="imp-lab">${esc(d.etiqueta)}</h3>
      <p class="imp-desc">${esc(d.descripcion)}</p>
      <svg class="imp-anillo" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="60 30"/></svg>
      <svg class="imp-destello" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0q1.6 10.4 12 12q-10.4 1.6-12 12q-1.6-10.4-12-12q10.4-1.6 12-12z" fill="#fff"/></svg>
    </article>`).join('');
  if (nota) nota.innerHTML = [datos.nota, datos.aclaracion].filter(Boolean).map(esc).join('<br>');

  /* Conteo ascendente al entrar en pantalla */
  const nums = [...grid.querySelectorAll('[data-cuenta]')];
  const quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (quieto || !('IntersectionObserver' in window)) return;
  nums.forEach(n => { n.textContent = fmt(0, n.dataset.pre); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const n = e.target, fin = +n.dataset.cuenta, pre = n.dataset.pre, t0 = performance.now();
    const paso = now => {
      const p = Math.min((now - t0) / 1800, 1);
      n.textContent = fmt(fin * (1 - Math.pow(1 - p, 3)), pre);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }), { threshold: .4 });
  nums.forEach(n => io.observe(n));
};
