/* De Ellas al Universo · ilustraciones de la página
   Personas dibujadas con formas simples (sin rasgos caricaturizados), de distintas edades,
   tonos de piel, cuerpos y estilos. Se usan mientras no haya fotografías autorizadas. */
{
  /* Las personas se dibujan con assets/personas.js */
  const persona = p => window.DBU_PERSONA(p);

  const ICO = k => (window.DBU_PROGRAMA_ICONO ? DBU_PROGRAMA_ICONO(k) : '').replace(/^<svg[^>]*>|<\/svg>$/g, '');

  /* Retrato redondo con insignia de disciplina */
  const retrato = (x, y, r, fondo, p, ico, color, id) => `
    <g class="e-retrato" transform="translate(${x} ${y})">
      <circle r="${r + 7}" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="3 7" class="e-ret-orbita"/>
      <clipPath id="${id}"><circle r="${r}"/></clipPath>
      <circle r="${r}" fill="${fondo}"/>
      <g clip-path="url(#${id})"><g transform="translate(${-r} ${-r}) scale(${(2 * r) / 100}) translate(50 62) scale(1.18) translate(-50 -58)">${persona(p)}</g></g>
      <g transform="translate(${r * .68} ${r * .68})"><circle r="17" fill="#fff" stroke="${color}" stroke-width="2.5"/>
        <g transform="translate(-10 -10) scale(.84)" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICO(ico)}</g></g>
    </g>`;

  const destello = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -20C2 -6 6 -2 20 0C6 2 2 6 0 20C-2 6 -6 2 -20 0C-6 -2 -2 -6 0 -20Z" fill="${c}"/>`;

  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Portada: constelación de mujeres en distintas disciplinas */
  const portada = () => {
    const P = [
      [300, 86, 62, '#E9F8FD', { estilo: 'corto', pelo: 'canas', piel: 1, lentes: true, edad: 'mayor', ropa: '#061A4F', cuello: '#0CB7E8' }, 'astronomia', '#0CB7E8'],
      [495, 200, 56, '#F2EBFA', { estilo: 'afro', pelo: 'negro', piel: 5, ropa: '#0CB7E8' }, 'programacion', '#773FC0'],
      [470, 410, 58, '#FFF3E3', { estilo: 'hiyab', piel: 1, velo: '#4A0D6E', ropa: '#4A0D6E' }, 'neuro', '#FC8E03'],
      [270, 440, 50, '#E9F8FD', { estilo: 'trenzas', pelo: 'castano', piel: 3, edad: 'nina', ropa: '#FC8E03', acento: '#0CB7E8' }, 'biologia', '#01BEC7'],
      [95, 330, 56, '#F2EBFA', { estilo: 'rizos', pelo: 'rojizo', piel: 0, ropa: '#781A81' }, 'ingenieria', '#781A81'],
      [120, 135, 54, '#FFF3E3', { estilo: 'largo', pelo: 'negro', piel: 2, ropa: '#773FC0', aretes: true, acento: '#0CB7E8' }, 'ia', '#773FC0']
    ];
    const L = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 2], [5, 3]];
    const lineas = L.map(([a, b], n) => `<line class="e-lazo" style="--d:${n * .15}s" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join('');
    const puntos = [[200, 60], [560, 90], [585, 320], [380, 300], [180, 240], [40, 220], [360, 520], [560, 500], [30, 450]]
      .map(([x, y], n) => `<circle class="e-estrella" style="--d:${n * .4}s" cx="${x}" cy="${y}" r="${n % 3 ? 2.2 : 3.2}"/>`).join('');
    return `<svg class="e-constelacion" viewBox="0 0 600 540" role="img" aria-labelledby="e-hero-ilus">
      <title id="e-hero-ilus">Ilustración: mujeres de distintas edades, orígenes y estilos conectadas como una constelación; cada una lleva el símbolo de su disciplina: astronomía, programación, neurociencias, biología, ingeniería e inteligencia artificial.</title>
      <ellipse class="e-anillo-g" cx="300" cy="275" rx="285" ry="110" transform="rotate(-18 300 275)"/>
      ${quieto ? '' : `<circle class="e-anillo-nodo" r="7"><animateMotion dur="16s" repeatCount="indefinite" rotate="0" path="M15 275a285 110 0 1 0 570 0a285 110 0 1 0 -570 0" /></circle>`}
      ${puntos}${lineas}
      ${P.map((p, n) => retrato(...p, 'er' + n)).join('')}
      ${destello(575, 40, 1, '#D345EE')}${destello(40, 520, .6, '#0CB7E8')}
    </svg>`;
  };

  /* Sobre el programa: un taller comunitario frente a una pantalla de datos (incluye una persona en silla de ruedas) */
  const taller = () => `<svg class="e-taller" viewBox="0 0 520 480" role="img" aria-labelledby="e-taller-t">
    <title id="e-taller-t">Ilustración: mujeres de distintas edades analizan juntas una gráfica y una constelación en una pantalla; una de ellas usa silla de ruedas y una niña observa con un telescopio.</title>
    <ellipse cx="265" cy="466" rx="250" ry="12" fill="#4A0D6E" opacity=".08"/>
    <rect x="150" y="8" width="330" height="190" rx="22" fill="#061A4F"/>
    <g stroke="rgba(255,255,255,.12)"><path d="M175 54h280M175 98h280M175 142h280M175 180h280"/></g>
    <polyline class="e-grafica" points="175,172 220,148 265,156 310,116 355,126 405,80 455,66" fill="none" stroke="#0CB7E8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="#FC8E03"><circle cx="310" cy="116" r="6"/><circle cx="405" cy="80" r="6"/></g>
    <g stroke="#D345EE" stroke-width="1.6" fill="none" opacity=".85"><path d="M200 46 232 33 255 60 292 42"/></g>
    <g fill="#fff"><circle cx="200" cy="46" r="3.5"/><circle cx="232" cy="33" r="3"/><circle cx="255" cy="60" r="3.5"/><circle cx="292" cy="42" r="3"/></g>
    <g transform="translate(0 150) scale(1.3)">${window.DBU_PERSONA_SILLA({ estilo: 'coleta', pelo: 'castano', piel: 3, ropa: '#773FC0', acento: '#FC8E03' })}</g>
    <g transform="translate(392 148) scale(1.3)">${window.DBU_PERSONA_PIE({ estilo: 'corto', pelo: 'gris', piel: 4, lentes: true, edad: 'mayor', ropa: '#01A2AD', cuello: '#fff', tableta: true })}</g>
    <g transform="translate(296 330)">
      <path d="M36 0 L-6 120 M36 0 L36 122 M36 0 L72 120" stroke="#061A4F" stroke-width="3.5" stroke-linecap="round"/>
      <g transform="rotate(-32 36 0)"><rect x="-6" y="-9" width="86" height="18" rx="6" fill="#FC8E03"/><rect x="74" y="-12" width="12" height="24" rx="3" fill="#E07A00"/><rect x="-12" y="-5" width="10" height="10" rx="2" fill="#061A4F"/></g>
    </g>
    <g transform="translate(214 262) scale(.84)">${window.DBU_PERSONA_PIE({ estilo: 'trenzas', pelo: 'negro', piel: 2, edad: 'nina', ropa: '#FC8E03', acento: '#D345EE', pantalon: '#4A0D6E' })}</g>
    ${destello(505, 230, .8, '#D345EE')}
  </svg>`;

  /* Comunidad: red de personas conectadas */
  const red = () => {
    const N = [
      [260, 210, 62, { estilo: 'largo', pelo: 'negro', piel: 2, ropa: '#773FC0' }],
      [110, 110, 44, { estilo: 'afro', pelo: 'negro', piel: 5, ropa: '#FC8E03' }],
      [410, 100, 46, { estilo: 'corto', pelo: 'canas', piel: 0, lentes: true, edad: 'mayor', ropa: '#01A2AD' }],
      [90, 320, 42, { estilo: 'trenzas', pelo: 'castano', piel: 3, edad: 'nina', ropa: '#0CB7E8', acento: '#FC8E03' }],
      [430, 320, 46, { estilo: 'hiyab', piel: 1, velo: '#781A81', ropa: '#781A81' }],
      [255, 400, 40, { estilo: 'chongo', pelo: 'cafe', piel: 4, ropa: '#061A4F' }],
      [255, 45, 34, { estilo: 'coleta', pelo: 'negro', piel: 1, ropa: '#D345EE' }]
    ];
    const L = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 6], [6, 2], [1, 3], [2, 4], [3, 5], [4, 5]];
    return `<svg class="e-red" viewBox="0 0 520 460" role="img" aria-labelledby="e-red-t">
      <title id="e-red-t">Ilustración: una red de mujeres de distintas generaciones y orígenes conectadas entre sí.</title>
      ${L.map(([a, b], n) => `<line class="e-lazo" style="--d:${n * .1}s" x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}"/>`).join('')}
      ${N.map(([x, y, r, p], n) => `<g transform="translate(${x} ${y})"><clipPath id="ec${n}"><circle r="${r}"/></clipPath><circle r="${r + 5}" fill="#fff" opacity=".9"/>
        <circle r="${r}" fill="${['#F2EBFA', '#FFF3E3', '#E9F8FD'][n % 3]}"/><g clip-path="url(#ec${n})"><g transform="translate(${-r} ${-r}) scale(${(2 * r) / 100}) translate(50 62) scale(1.18) translate(-50 -58)">${persona(p)}</g></g></g>`).join('')}
    </svg>`;
  };

  /* Constelación de disciplinas: posiciones (en % del mapa) y conexiones */
  const POS = [[50, 9], [19, 24], [37, 38], [7, 56], [64, 31], [27, 74], [49, 90], [84, 15], [90, 50], [74, 80], [57, 61]];
  const ARISTAS = [[0, 1], [0, 4], [1, 2], [1, 3], [2, 10], [2, 5], [3, 5], [5, 6], [6, 9], [6, 10], [4, 10], [4, 7], [7, 8], [8, 9], [8, 10], [2, 4]];
  window.DBU_DIS_LINEAS = (mapa, activa) => {
    let svg = mapa.querySelector('.dis-lineas');
    if (!svg) {
      mapa.querySelectorAll('.dis').forEach((li, n) => { const p = POS[n]; if (p) { li.style.setProperty('--x', p[0] + '%'); li.style.setProperty('--y', p[1] + '%'); } });
      mapa.insertAdjacentHTML('afterbegin', `<svg class="dis-lineas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ARISTAS.map(([a, b]) => POS[a] && POS[b] ? `<line data-a="${a}" data-b="${b}" x1="${POS[a][0]}" y1="${POS[a][1]}" x2="${POS[b][0]}" y2="${POS[b][1]}" vector-effect="non-scaling-stroke"/>` : '').join('')}</svg>`);
      svg = mapa.querySelector('.dis-lineas');
    }
    svg.querySelectorAll('line').forEach(l => l.classList.toggle('activa', activa >= 0 && (+l.dataset.a === activa || +l.dataset.b === activa)));
    mapa.querySelectorAll('.dis-btn').forEach(b => {
      const n = +b.dataset.dis;
      b.classList.toggle('vecina', activa >= 0 && ARISTAS.some(([a, c]) => (a === activa && c === n) || (c === activa && a === n)));
    });
  };

  const pinta = () => {
    document.querySelectorAll('[data-ilus]').forEach(el => {
      const f = { portada, taller, red }[el.dataset.ilus];
      if (f) el.innerHTML = f();
    });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', pinta) : pinta();
}
