/* De Células a las Estrellas · “La curiosidad no tiene edad”
   Dibuja con personas.js a las personas de cada grupo de edad. Cada <li data-publico="…"> recibe su ilustración. */
{
  const U = .72; /* píxeles por unidad de dibujo: la misma escala para todos los grupos */
  const GRUPOS = {
    infancia:  [{ estilo: 'rapado', pelo: 'cafe', piel: 2, edad: 'nina', cuerpo: .42, escala: .74, ropa: '#12A5A8', pantalon: '#0A6E70', labios: 'natural' }],
    ninez:     [{ estilo: 'trenzas', pelo: 'negro', piel: 4, edad: 'nina', cuerpo: .58, escala: .84, ropa: '#1E5BD6', acento: '#FDA504' },
                { estilo: 'rapado', pelo: 'negro', piel: 1, edad: 'nina', cuerpo: .6, escala: .84, ropa: '#FDA504', pantalon: '#1E5BD6', labios: 'natural' }],
    adolescencia: [{ estilo: 'coleta', pelo: 'castano', piel: 2, cuerpo: .82, escala: .93, ropa: '#8A3FD1', acento: '#12A5A8' }],
    juventud:  [{ estilo: 'rapado', pelo: 'negro', piel: 3, cuerpo: .96, ropa: '#D63A8A', labios: 'natural' }],
    adultez:   [{ estilo: 'afro', pelo: 'negro', piel: 5, ropa: '#F06A1A', aretes: true, acento: '#FDA504' }],
    mayores:   [{ estilo: 'corto', pelo: 'canas', piel: 1, edad: 'mayor', lentes: true, cuerpo: .94, ropa: '#EE9A33', baston: true }],
    familia:   [{ estilo: 'largo', pelo: 'castano', piel: 2, ropa: '#0A1A4A' },
                { estilo: 'rizos', pelo: 'rojizo', piel: 0, edad: 'nina', cuerpo: .55, escala: .82, ropa: '#12A5A8' },
                { estilo: 'rapado', pelo: 'gris', piel: 3, ropa: '#8A3FD1', labios: 'natural', lentes: true }]
  };
  const dibuja = lista => {
    const med = lista.map(p => { const s = p.escala || 1; return { p, s, w: 100 * s, h: DBU_PERSONA_ALTO(p) * s }; });
    const H = Math.max(...med.map(m => m.h)) + 6, paso = lista.length > 2 ? .66 : lista.length > 1 ? .78 : 1;
    let x = 0;
    const partes = med.map((m, i) => {
      const g = `<ellipse cx="${x + m.w / 2}" cy="${H - 5}" rx="${m.w * .36}" ry="4" fill="#0A1A4A" opacity=".08"/>
        <g transform="translate(${x} ${H - 6 - m.h}) scale(${m.s})">${DBU_PERSONA_PIE(m.p)}</g>`;
      x += i < med.length - 1 ? m.w * paso : m.w;
      return g;
    });
    return { svg: `<svg viewBox="0 0 ${x} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${partes.join('')}</svg>`, alto: Math.round(H * U) };
  };
  const ini = () => {
    if (!window.DBU_PERSONA_PIE) return;
    document.querySelectorAll('[data-publico]').forEach(li => {
      const g = GRUPOS[li.dataset.publico], fig = li.querySelector('.fig');
      if (!g || !fig) return;
      const { svg, alto } = dibuja(g);
      fig.innerHTML = svg; fig.classList.add('ilus'); li.style.setProperty('--h', alto + 'px');
    });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ini) : ini();
}
