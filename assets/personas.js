/* Personas ilustradas · Del Barrio al Universo
   Ilustraciones vectoriales sencillas de mujeres de distintas edades, tonos de piel, estilos y cuerpos.
   Se usan mientras no haya fotografías autorizadas. Sin caricaturas ni estereotipos.

   DBU_PERSONA(p)       → busto en una caja de 100 × 100
   DBU_PERSONA_PIE(p)   → cuerpo completo de pie, caja de 100 × 240 (p.tableta: sostiene una tableta;
                          p.baston: usa bastón; p.cuerpo: 0.4–1 acorta el cuerpo para infancias,
                          la altura de la caja queda en DBU_PERSONA_ALTO(p))
   DBU_PERSONA_SILLA(p) → sentada en silla de ruedas, caja de 170 × 240

   p: { estilo: 'largo'|'afro'|'chongo'|'corto'|'trenzas'|'hiyab'|'coleta'|'rizos'|'rapado',
        labios: 'natural' (sin color ni rubor),
        piel: 0–5, pelo: 'negro'|'castano'|'cafe'|'canas'|'gris'|'#hex', ropa, cuello, velo, acento,
        edad: 'nina'|'mayor', lentes, aretes } */
{
  const PIEL = [['#F7D9C6', '#E8B9A0'], ['#EBBC99', '#D69E7B'], ['#CC926B', '#B07650'], ['#A56C4B', '#88553A'], ['#7D4D33', '#643C28'], ['#583626', '#432819']];
  const PELO = { negro: ['#221722', '#3E2E40'], castano: ['#4A2A1B', '#6B4330'], cafe: ['#7B4A2B', '#9E6A45'], canas: ['#CFCAD6', '#ECE9F0'], gris: ['#8E8899', '#B3AEBD'], rojizo: ['#8B3A1E', '#B45A32'] };
  const OSC = '#2A1A24', LABIOS = '#A8475D';

  const sombra = (hex, k = .82) => '#' + hex.slice(1).match(/../g).map(h => Math.round(parseInt(h, 16) * k).toString(16).padStart(2, '0')).join('');

  /* Cabello: devuelve [atrás, frente, sobreRopa] */
  const cabello = (e, cy, c, luz, acento) => {
    const brillo = (d, o = .28) => `<path d="${d}" fill="none" stroke="${luz}" stroke-width="1.6" stroke-linecap="round" opacity="${o}"/>`;
    switch (e) {
      case 'afro': {
        const bolas = [[50, cy - 13, 18], [35, cy - 7, 12.5], [65, cy - 7, 12.5], [38, cy - 19, 11.5], [62, cy - 19, 11.5], [50, cy - 25, 12], [31, cy + 3, 9.5], [69, cy + 3, 9.5], [43, cy - 25, 9], [57, cy - 25, 9]];
        return [`<g fill="${c}">${bolas.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
          <g fill="none" stroke="${luz}" stroke-width="1.2" stroke-linecap="round" opacity=".35"><path d="M38 ${cy - 26}q3-3 6 0M54 ${cy - 30}q3-3 6 0M28 ${cy - 8}q2-3 5-1M66 ${cy - 16}q3-2 5 1M45 ${cy - 20}q3-2 6 0"/></g>`,
          `<path d="M35.5 ${cy - 2}C35 ${cy - 14} 42 ${cy - 18.5} 50 ${cy - 18.5}C58 ${cy - 18.5} 65 ${cy - 14} 64.5 ${cy - 2}C62.5 ${cy - 9} 57 ${cy - 12.5} 50 ${cy - 12.5}C43 ${cy - 12.5} 37.5 ${cy - 9} 35.5 ${cy - 2}Z" fill="${c}"/>`, ''];
      }
      case 'chongo':
        return [`<circle cx="50" cy="${cy - 24}" r="9" fill="${c}"/>${brillo(`M45 ${cy - 27}q5-5 10 0`)}`,
          `<path d="M35 ${cy - 1}C34 ${cy - 15} 41 ${cy - 20} 50 ${cy - 20}C59 ${cy - 20} 66 ${cy - 15} 65 ${cy - 1}C63 ${cy - 10} 57 ${cy - 14.5} 50 ${cy - 14.5}C43 ${cy - 14.5} 37 ${cy - 10} 35 ${cy - 1}Z" fill="${c}"/>${brillo(`M41 ${cy - 16}Q50 ${cy - 21} 59 ${cy - 16}`)}`, ''];
      case 'corto':
        return [`<path d="M35.2 ${cy}C34 ${cy + 8} 36 ${cy + 12} 39.5 ${cy + 13}L60.5 ${cy + 13}C64 ${cy + 12} 66 ${cy + 8} 64.8 ${cy}Z" fill="${c}"/>`,
          `<path d="M34.3 ${cy + 3}C31.5 ${cy - 12} 39 ${cy - 22} 50.5 ${cy - 22}C62 ${cy - 22} 68.5 ${cy - 12} 65.7 ${cy + 3}C65 ${cy - 4} 63 ${cy - 8} 60 ${cy - 10.5}C55 ${cy - 7.5} 47 ${cy - 8} 42.5 ${cy - 12.5}C40 ${cy - 8.5} 36.8 ${cy - 4} 34.3 ${cy + 3}Z" fill="${c}"/>
           <g fill="none" stroke="${luz}" stroke-width="1.3" stroke-linecap="round" opacity=".45"><path d="M40 ${cy - 17}q4-3 8-1M52 ${cy - 19}q4-2 8 1M37 ${cy - 9}q1-4 4-5M61 ${cy - 14}q3 2 3 6"/></g>`, ''];
      case 'trenzas': {
        const trenza = x => [0, 1, 2, 3, 4].map(i => `<ellipse cx="${x}" cy="${cy + 6 + i * 6.2}" rx="${4.2 - i * .25}" ry="3.6" fill="${c}" stroke="${sombra(c, .7)}" stroke-width=".8"/>`).join('') +
          `<path d="M${x - 2.5} ${cy + 36}l2.5 4 2.5-4z" fill="${c}"/><circle cx="${x}" cy="${cy + 34}" r="2.6" fill="${acento}"/>`;
        return ['', `<path d="M35 ${cy}C34 ${cy - 14} 41 ${cy - 19.5} 50 ${cy - 19.5}C59 ${cy - 19.5} 66 ${cy - 14} 65 ${cy}C63.5 ${cy - 9} 57 ${cy - 13} 51 ${cy - 14}L50 ${cy - 11}L49 ${cy - 14}C43 ${cy - 13} 36.5 ${cy - 9} 35 ${cy}Z" fill="${c}"/>${brillo(`M40 ${cy - 15}Q45 ${cy - 19} 48 ${cy - 18}`)}`,
          trenza(33) + trenza(67)];
      }
      case 'coleta':
        return [`<path d="M59 ${cy - 17}C74 ${cy - 20} 79 ${cy - 2} 74 ${cy + 16}C72 ${cy + 23} 68 ${cy + 28} 65.5 ${cy + 31}C68 ${cy + 17} 67.5 ${cy + 3} 60 ${cy - 8}Z" fill="${c}"/>${brillo(`M66 ${cy - 14}q6 6 4 16`)}`,
          `<path d="M35 ${cy}C34 ${cy - 15} 41 ${cy - 20} 50 ${cy - 20}C59 ${cy - 20} 66 ${cy - 15} 65 ${cy - 1}C62 ${cy - 9} 56 ${cy - 13} 47 ${cy - 13.5}C42 ${cy - 12} 37 ${cy - 7} 35 ${cy}Z" fill="${c}"/>${brillo(`M41 ${cy - 16}Q48 ${cy - 21} 57 ${cy - 18}`)}<circle cx="61" cy="${cy - 15}" r="2.4" fill="${acento}"/>`, ''];
      case 'rizos': {
        const rz = [[50, cy - 16, 16], [36, cy - 10, 11], [64, cy - 10, 11], [32, cy + 2, 9.5], [68, cy + 2, 9.5], [31, cy + 14, 9], [69, cy + 14, 9], [33, cy + 25, 8], [67, cy + 25, 8], [42, cy - 22, 9], [58, cy - 22, 9]];
        return [`<g fill="${c}">${rz.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
          <g fill="none" stroke="${luz}" stroke-width="1.2" stroke-linecap="round" opacity=".35"><path d="M28 ${cy + 8}q3-3 5 0M70 ${cy + 18}q2-3 5 0M44 ${cy - 26}q3-3 6 0M30 ${cy + 22}q3-2 5 1"/></g>`,
          `<path d="M35.5 ${cy}C35 ${cy - 13} 41 ${cy - 19} 50 ${cy - 19}C59 ${cy - 19} 65 ${cy - 13} 64.5 ${cy}C63 ${cy - 6} 60 ${cy - 9} 56 ${cy - 10}C55 ${cy - 7} 52 ${cy - 6} 50 ${cy - 8}C47 ${cy - 6} 44 ${cy - 7} 43.5 ${cy - 10}C40 ${cy - 9} 37 ${cy - 6} 35.5 ${cy}Z" fill="${c}"/>`, ''];
      }
      case 'rapado':
        return ['', `<path d="M35 ${cy - 1}C34 ${cy - 15} 41 ${cy - 20.5} 50 ${cy - 20.5}C59 ${cy - 20.5} 66 ${cy - 15} 65 ${cy - 1}C64 ${cy - 8} 62 ${cy - 11} 58 ${cy - 12}C53 ${cy - 10} 46 ${cy - 10} 42 ${cy - 12}C38 ${cy - 11} 36 ${cy - 8} 35 ${cy - 1}Z" fill="${c}"/>${brillo(`M41 ${cy - 16}Q50 ${cy - 20} 59 ${cy - 16}`, .22)}`, ''];
      case 'hiyab': return ['', '', ''];
      default: /* largo, raya de lado */
        return [`<path d="M33.5 ${cy - 4}C31 ${cy - 25} 69 ${cy - 25} 66.5 ${cy - 4}C67.5 ${cy + 12} 69.5 ${cy + 24} 72.5 ${cy + 35}C64 ${cy + 39} 36 ${cy + 39} 27.5 ${cy + 35}C30.5 ${cy + 24} 32.5 ${cy + 12} 33.5 ${cy - 4}Z" fill="${c}"/>`,
          `<path d="M34.4 ${cy}C33 ${cy - 15} 41 ${cy - 21.5} 50.5 ${cy - 21.5}C60.5 ${cy - 21.5} 67.5 ${cy - 14} 65.6 ${cy + 1}C64.2 ${cy - 7} 60 ${cy - 11.5} 54.5 ${cy - 12.5}C49 ${cy - 13} 44.5 ${cy - 11} 41.5 ${cy - 14.5}C39.5 ${cy - 9} 36.5 ${cy - 5} 34.4 ${cy}Z" fill="${c}"/>
           <path d="M34.6 ${cy - 2}C33 ${cy + 10} 33.5 ${cy + 22} 30.5 ${cy + 33}C35 ${cy + 34} 38.3 ${cy + 31} 38.6 ${cy + 24}C37.6 ${cy + 13} 37 ${cy + 4} 38.5 ${cy - 7}Z" fill="${c}"/>
           <path d="M65.4 ${cy - 2}C67 ${cy + 10} 66.5 ${cy + 22} 69.5 ${cy + 33}C65 ${cy + 34} 61.7 ${cy + 31} 61.4 ${cy + 24}C62.4 ${cy + 13} 63 ${cy + 4} 61.5 ${cy - 7}Z" fill="${c}"/>
           ${brillo(`M44 ${cy - 18}Q51 ${cy - 21} 59 ${cy - 17}`)}${brillo(`M35.5 ${cy + 6}q-1 10 -3 20`, .2)}`, ''];
    }
  };

  /* Busto (100 × 100) */
  const persona = (p = {}) => {
    const [piel, pielS] = PIEL[p.piel ?? 2];
    const [pelo, peloL] = PELO[p.pelo] || (p.pelo ? [p.pelo, '#fff'] : PELO.negro);
    const ropa = p.ropa || '#4A0D6E', acento = p.acento || '#FC8E03';
    const nina = p.edad === 'nina', mayor = p.edad === 'mayor';
    const cy = nina ? 44 : 40;
    const cejas = ['canas', 'gris'].includes(p.pelo) ? '#8F8896' : OSC;
    const [atras, frente, sobre] = cabello(p.estilo, cy, pelo, peloL, acento);
    const hiyab = p.estilo === 'hiyab', velo = p.velo || '#781A81';

    const ah = p.hombros || (nina ? .84 : 1);
    const hombros = `<g${ah !== 1 ? ` transform="translate(50 101) scale(${ah} ${nina ? .9 : 1}) translate(-50 -101)"` : ''}>
      <path d="M10 101C10 ${cy + 46} 18 ${cy + 36} 32 ${cy + 33}L42 ${cy + 30}Q50 ${cy + 38} 58 ${cy + 30}L68 ${cy + 33}C82 ${cy + 36} 90 ${cy + 46} 90 101Z" fill="${ropa}"/>
      <path d="M58 ${cy + 30}L68 ${cy + 33}C82 ${cy + 36} 90 ${cy + 46} 90 101L73 101C73 ${cy + 48} 67 ${cy + 38} 58 ${cy + 30}Z" fill="#000" opacity=".12"/>
      <path d="M26 101C26 ${cy + 50} 28 ${cy + 42} 32.5 ${cy + 36}M74 101C74 ${cy + 50} 72 ${cy + 42} 67.5 ${cy + 36}" fill="none" stroke="#000" stroke-width="1" opacity=".14"/>
      ${hiyab ? '' : `<path d="M42.3 ${cy + 30.2}Q50 ${cy + 38.5} 57.7 ${cy + 30.2}" fill="${piel}"/>`}
      ${p.cuello && !hiyab ? `<path d="M41.5 ${cy + 30}Q50 ${cy + 39.5} 58.5 ${cy + 30}" fill="none" stroke="${p.cuello}" stroke-width="2.4" stroke-linecap="round"/>` : ''}
    </g>`;
    const cuello = hiyab ? '' : `<path d="M44 ${cy + 12}L44 ${cy + 31}Q50 ${cy + 35} 56 ${cy + 31}L56 ${cy + 12}Z" fill="${piel}"/>
      <path d="M44 ${cy + 13}Q50 ${cy + 22} 56 ${cy + 13}L56 ${cy + 19}Q50 ${cy + 25} 44 ${cy + 19}Z" fill="${pielS}"/>`;
    const orejas = hiyab || ['largo'].includes(p.estilo || 'largo') ? '' : `<ellipse cx="35.4" cy="${cy + 1.5}" rx="3" ry="4.4" fill="${piel}"/><ellipse cx="64.6" cy="${cy + 1.5}" rx="3" ry="4.4" fill="${piel}"/>
      <path d="M35.6 ${cy}q-1.4 1.5 0 3M64.4 ${cy}q1.4 1.5 0 3" fill="none" stroke="${pielS}" stroke-width="1"/>
      ${p.aretes ? `<circle cx="35.2" cy="${cy + 7}" r="1.6" fill="${acento}"/><circle cx="64.8" cy="${cy + 7}" r="1.6" fill="${acento}"/>` : ''}`;
    const cara = `<path d="M50 ${cy - 17}C59 ${cy - 17} 64.5 ${cy - 10} 64.5 ${cy - 1}C64.5 ${cy + 8} 60 ${cy + 15} 54 ${cy + 17.5}C51.5 ${cy + 18.6} 48.5 ${cy + 18.6} 46 ${cy + 17.5}C40 ${cy + 15} 35.5 ${cy + 8} 35.5 ${cy - 1}C35.5 ${cy - 10} 41 ${cy - 17} 50 ${cy - 17}Z" fill="${piel}"/>`;
    const ry = nina ? 2.6 : 2.2;
    const rasgos = `
      <ellipse cx="44" cy="${cy + 1}" rx="1.9" ry="${ry}" fill="${OSC}"/><ellipse cx="56" cy="${cy + 1}" rx="1.9" ry="${ry}" fill="${OSC}"/>
      <circle cx="44.7" cy="${cy + .2}" r=".65" fill="#fff"/><circle cx="56.7" cy="${cy + .2}" r=".65" fill="#fff"/>
      <path d="M41.2 ${cy - .4}Q44 ${cy - 2.8} 46.8 ${cy - .6}M53.2 ${cy - .6}Q56 ${cy - 2.8} 58.8 ${cy - .4}" fill="none" stroke="${OSC}" stroke-width="1" stroke-linecap="round"/>
      <path d="M40.6 ${cy - 5}Q44 ${cy - 7.4} 47.4 ${cy - 5.8}M52.6 ${cy - 5.8}Q56 ${cy - 7.4} 59.4 ${cy - 5}" fill="none" stroke="${cejas}" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M50.4 ${cy + 3}Q52 ${cy + 7} 49.6 ${cy + 7.7}" fill="none" stroke="${pielS}" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M46 ${cy + 11}Q50 ${cy + 12.3} 54 ${cy + 11}Q50 ${cy + 15.6} 46 ${cy + 11}Z" fill="${p.labios === 'natural' ? sombra(pielS, .82) : LABIOS}"/>
      ${p.labios === 'natural' ? '' : `<circle cx="40.6" cy="${cy + 7}" r="3" fill="#E8708A" opacity=".22"/><circle cx="59.4" cy="${cy + 7}" r="3" fill="#E8708A" opacity=".22"/>`}
      ${mayor ? `<path d="M37.8 ${cy + .5}l-2 -.8M37.9 ${cy + 2.4}l-2.1 .3M62.2 ${cy + .5}l2 -.8M62.1 ${cy + 2.4}l2.1 .3M44.6 ${cy + 8.4}q-1.6 2.6 -.4 4.6M55.4 ${cy + 8.4}q1.6 2.6 .4 4.6" fill="none" stroke="${pielS}" stroke-width=".9" stroke-linecap="round"/>` : ''}`;
    const lentes = p.lentes ? `<g fill="none" stroke="${p.lentes === true ? '#061A4F' : p.lentes}" stroke-width="1.4"><rect x="38.8" y="${cy - 3}" width="10" height="8" rx="3.2"/><rect x="51.2" y="${cy - 3}" width="10" height="8" rx="3.2"/><path d="M48.8 ${cy}Q50 ${cy - 1.2} 51.2 ${cy}M38.8 ${cy - .5}L35.8 ${cy - 1.2}M61.2 ${cy - .5}L64.2 ${cy - 1.2}"/></g>` : '';
    const velos = hiyab ? [
      `<path d="M30 ${cy + 2}C28 ${cy - 23} 72 ${cy - 23} 70 ${cy + 2}C71 ${cy + 16} 74 ${cy + 26} 81 ${cy + 35}C66 ${cy + 46} 34 ${cy + 46} 19 ${cy + 35}C26 ${cy + 26} 29 ${cy + 16} 30 ${cy + 2}Z" fill="${velo}"/>
       <path d="M70 ${cy + 2}C71 ${cy + 16} 74 ${cy + 26} 81 ${cy + 35}C74 ${cy + 40} 66 ${cy + 43} 58 ${cy + 44}C66 ${cy + 34} 69 ${cy + 18} 70 ${cy + 2}Z" fill="#000" opacity=".14"/>`,
      `<path d="M42 ${cy + 16.5}C45 ${cy + 20.5} 55 ${cy + 20.5} 58 ${cy + 16.5}C62 ${cy + 24} 59 ${cy + 31} 50 ${cy + 33}C41 ${cy + 31} 38 ${cy + 24} 42 ${cy + 16.5}Z" fill="${velo}"/>
       <path d="M36.2 ${cy - 4}C36.8 ${cy - 14} 43 ${cy - 18.6} 50 ${cy - 18.6}C57 ${cy - 18.6} 63.2 ${cy - 14} 63.8 ${cy - 4}C64 ${cy + 6} 61.5 ${cy + 13} 57.6 ${cy + 17.4}C62.5 ${cy + 13} 67 ${cy + 6} 67 ${cy - 4}C67 ${cy - 16} 60 ${cy - 22.5} 50 ${cy - 22.5}C40 ${cy - 22.5} 33 ${cy - 16} 33 ${cy - 4}C33 ${cy + 6} 37.5 ${cy + 13} 42.4 ${cy + 17.4}C38.5 ${cy + 13} 36 ${cy + 6} 36.2 ${cy - 4}Z" fill="${sombra(velo, 1.18 > 1 ? .85 : 1)}"/>
       <path d="M44 ${cy + 26}q6 3 12 0M27 ${cy + 33}q8 6 18 7" fill="none" stroke="#000" stroke-width="1" opacity=".18"/>`] : ['', ''];
    return `<g class="persona">${atras}${cuello}${hombros}${velos[0]}${orejas}${cara}${rasgos}${frente}${velos[1]}${sobre}${lentes}</g>`;
  };

  /* De pie (100 × 240) */
  const personaPie = (p = {}) => {
    const [piel] = PIEL[p.piel ?? 2];
    const ropa = p.ropa || '#4A0D6E', pantalon = p.pantalon || '#061A4F', zapato = p.zapato || '#2A1A24';
    const brazo = d => `<path d="${d}" fill="none" stroke="${ropa}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
    const brazoD = p.tableta
      ? `${brazo('M70.5 84C78 98 79 116 73 126L60 124')}
         <g transform="rotate(-8 50 118)"><rect x="36" y="106" width="28" height="21" rx="3" fill="#061A4F"/><rect x="38.5" y="108.5" width="23" height="16" rx="1.8" fill="#E9F8FD"/>
         <path d="M41 121l4.5-4.5 3.5 2.5 6.5-6.5" fill="none" stroke="#0CB7E8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>
         <circle cx="59" cy="124" r="4.2" fill="${piel}"/>`
      : p.baston
      ? `<path d="M74 150c0-7 9-8 10-1L88 232" fill="none" stroke="${p.baston === true ? '#6B4330' : p.baston}" stroke-width="3.6" stroke-linecap="round"/>
         ${brazo('M70.5 84C77 102 77 124 75 146')}<circle cx="75.5" cy="150" r="4.2" fill="${piel}"/>`
      : `${brazo('M70.5 84C77 102 77 124 75 146')}<circle cx="75" cy="150" r="4.2" fill="${piel}"/>`;
    const k = p.cuerpo || 1;
    return `<g class="persona-pie"><g${k !== 1 ? ` transform="translate(0 90) scale(1 ${k}) translate(0 -90)"` : ''}>
      ${brazo('M29.5 84C23 102 23 124 25 146')}<circle cx="25" cy="150" r="4.2" fill="${piel}"/>
      <path d="M31 146L30 228H48.5L50 170L51.5 228H70L69 146Z" fill="${pantalon}"/>
      <path d="M50 170L51.5 228H70L69 146H58Z" fill="#000" opacity=".13"/>
      <ellipse cx="38" cy="230" rx="11" ry="4.5" fill="${zapato}"/><ellipse cx="62" cy="230" rx="11" ry="4.5" fill="${zapato}"/>
      <path d="M26.5 99C27.5 118 29.5 134 31 150H69C70.5 134 72.5 118 73.5 99Z" fill="${ropa}"/>
      <path d="M60 99C62 118 63 134 63 150H69C70.5 134 72.5 118 73.5 99Z" fill="#000" opacity=".12"/>
      <path d="M31 141H69" stroke="#000" stroke-width="1.2" opacity=".15"/>
      ${k !== 1 ? brazoD : ''}</g>
      ${persona({ ...p, hombros: .6 })}
      ${k === 1 ? brazoD : ''}
    </g>`;
  };

  /* Sentada en silla de ruedas (170 × 240) */
  const personaSilla = (p = {}) => {
    const [piel] = PIEL[p.piel ?? 2];
    const ropa = p.ropa || '#773FC0', pantalon = p.pantalon || '#061A4F', marco = p.marco || '#061A4F', zapato = p.zapato || '#2A1A24';
    const C = [50, 184], R = 42;
    const rayos = [0, 30, 60, 90, 120, 150].map(a => { const c = Math.cos(a * Math.PI / 180) * (R - 4), s = Math.sin(a * Math.PI / 180) * (R - 4); return `<path d="M${C[0] - c} ${C[1] - s}L${C[0] + c} ${C[1] + s}"/>`; }).join('');
    const brazo = d => `<path d="${d}" fill="none" stroke="${ropa}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<g class="persona-silla">
      <path d="M20 80V160M20 80L11 76" fill="none" stroke="${marco}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M26.5 99C27.5 116 29 130 30 146H70C71 130 72.5 116 73.5 99Z" fill="${ropa}"/>
      <path d="M28 140H96C104 140 109 146 109 154V158H28Z" fill="${pantalon}"/>
      <path d="M95 142C104 142 110 148 110 156L112 206H99L97 160Z" fill="${pantalon}"/>
      <path d="M100 158L112 206H99Z" fill="#000" opacity=".13"/>
      <ellipse cx="110" cy="209" rx="12" ry="4.5" fill="${zapato}"/>
      <path d="M22 160H100M94 160L104 214H126" fill="none" stroke="${marco}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${persona({ ...p, hombros: .6 })}
      ${brazo('M29.5 84C24 100 25 118 32 128L44 132')}<circle cx="45" cy="132" r="4.2" fill="${piel}"/>
      ${brazo('M70.5 84C77 100 78 116 74 128L62 134')}<circle cx="61" cy="134" r="4.2" fill="${piel}"/>
      <circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="${marco}" stroke-width="6"/>
      <circle cx="${C[0]}" cy="${C[1]}" r="${R - 7}" fill="none" stroke="${marco}" stroke-width="1.8" opacity=".5"/>
      <g stroke="${marco}" stroke-width="1.1" opacity=".5">${rayos}</g>
      <circle cx="${C[0]}" cy="${C[1]}" r="5.5" fill="${marco}"/>
      <circle cx="120" cy="226" r="8" fill="none" stroke="${marco}" stroke-width="4.5"/>
      <path d="M116 214L120 226" stroke="${marco}" stroke-width="3.5"/>
    </g>`;
  };

  /* Relleno automático desde el HTML:
     <g data-persona='{"estilo":"afro"}' data-forma="busto|pie|silla"></g>
     <g data-avatar='{"r":30,"c":"#00B3B3","estilo":"corto"}' transform="translate(x y)"></g>  → busto dentro de un círculo */
  let nClip = 0;
  const avatar = (p = {}) => {
    const r = p.r || 30, id = 'dbu-av' + (++nClip), k = (2 * r) / 100;
    return `<circle r="${r}" fill="${p.fondo || '#EEF3FB'}"/>
      <clipPath id="${id}"><circle r="${r - 1}"/></clipPath>
      <g clip-path="url(#${id})"><g transform="translate(${-r} ${-r}) scale(${k}) translate(50 62) scale(1.18) translate(-50 -58)">${persona(p)}</g></g>
      <circle r="${r}" fill="none" stroke="${p.c || '#2E70D7'}" stroke-width="${p.borde || 3}"/>`;
  };
  const lee = t => { try { return JSON.parse(t || '{}'); } catch (_) { return {}; } };
  const llena = () => {
    document.querySelectorAll('[data-persona]:not([data-lista])').forEach(el => {
      const p = lee(el.dataset.persona), f = el.dataset.forma;
      el.innerHTML = f === 'pie' ? personaPie(p) : f === 'silla' ? personaSilla(p) : persona(p); el.dataset.lista = '';
    });
    document.querySelectorAll('[data-avatar]:not([data-lista])').forEach(el => { el.innerHTML = avatar(lee(el.dataset.avatar)); el.dataset.lista = ''; });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', llena) : llena();

  window.DBU_PERSONA_AVATAR = avatar;
  window.DBU_PERSONA = persona;
  window.DBU_PERSONA_PIE = personaPie;
  window.DBU_PERSONA_ALTO = (p = {}) => Math.ceil(90 + 146 * (p.cuerpo || 1));
  window.DBU_PERSONA_SILLA = personaSilla;
}
