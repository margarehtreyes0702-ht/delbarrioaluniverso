/* Del Barrio al Universo · menú, pie de página y animaciones compartidas */
{
  const pagina = document.body.dataset.pagina || '';
  const CANALES = window.DBU_CANALES;
  const CONECT = pagina === 'solicitud' ? 'index.html#conectemos' : '#conectemos';
  const ALIADOS = ['solicitud', 'futuro', 'ellas'].includes(pagina) ? 'index.html#aliados' : '#aliados';
  const ic = (color, path) => `<span class="ic" style="background:${color}1f;color:${color}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
  const I = {
    caravana: '<path d="M3 16V7h11v9M14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    taller: '<path d="M9 3h6M10 3v6L5 19a1 1 0 0 0 1 2h12a1 1 0 0 0 1-2l-5-10V3"/>',
    astro: '<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-14 12 12)"/>',
    recurso: '<path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 8h6M8 12h6"/>',
    futuro: '<path d="M12 3c3 2 5 6 5 10l-2 3H9l-2-3c0-4 2-8 5-10z"/><circle cx="12" cy="10" r="2"/><path d="M9 16l-2 5 3-2M15 16l2 5-3-2"/>',
    ellas: '<path d="M12 2l2.4 5.6L20 8.3l-4.3 3.9 1.2 5.8L12 15l-4.9 3 1.2-5.8L4 8.3l5.6-.7z"/><path d="M12 19v3"/>',
    exp: '<path d="M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z"/>',
    zocalo: '<circle cx="12" cy="9" r="5"/><path d="M9 14l-1 7 4-2 4 2-1-7"/>'
  };
  const sub = [
    ['programas/de-celulas-a-las-estrellas/index.html', 'De Células a las Estrellas', 'Ciencia comunitaria e intergeneracional.', '#FDA504', I.astro],
    ['programas/del-barrio-al-futuro/index.html', 'Del Barrio al Futuro', 'Formación tecnológica y desarrollo integral de las juventudes.', '#00A1AF', I.futuro],
    ['programas/de-ellas-al-universo/index.html', 'De Ellas al Universo', 'Participación, visibilidad y desarrollo de niñas y mujeres en STEM.', '#773FC0', I.ellas]
  ];
  const exps = [
    ['experiencias.html', 'Nuestras experiencias', 'Caravanas, talleres y encuentros realizados', '#00A1AF', I.exp]
  ];
  const item = ([h, t, d, c, i]) => `<a href="${h}">${ic(c, i)}<span><b>${t}</b><small>${d}</small></span></a>`;
  const act = p => pagina === p ? ' class="activo"' : '';
  const hacemosAct = ['hacemos', 'experiencias', 'zocalo', 'futuro', 'celulas', 'experiencia', 'ellas'].includes(pagina) ? ' class="activo"' : '';

  document.getElementById('menu').outerHTML = `
  <nav id="nav"><div class="wrap">
    <a class="brand" href="index.html" aria-label="Del Barrio al Universo · inicio">
      <img class="b" src="img/logo-color-oscuro.svg" alt="Del Barrio al Universo">
      <img class="c" src="img/logo-color.svg" alt="" aria-hidden="true">
    </a>
    <ul>
      <li><a href="index.html"${act('inicio')}>Inicio</a></li>
      <li><a href="nuestro-camino.html"${act('camino')}>Nuestro camino</a></li>
      <li><a href="eventos.html"${act('eventos')}>Próximos eventos</a></li>
      <li class="tiene-sub"><a href="que-hacemos.html"${hacemosAct}>Programas <span class="flecha">▼</span></a>
        <div class="mega">
          <div class="col"><h4>Nuestros programas</h4>${sub.map(item).join('')}</div>
          <div class="col"><h4>La ciencia en acción</h4>${exps.map(item).join('')}</div>
        </div>
      </li>
      <li><a href="nuestro-equipo.html"${act('equipo')}>Nuestro equipo</a></li>
      <li><a class="btn-nav" href="${CONECT}">Conectemos</a></li>
    </ul>
    <button class="hamb" id="hamb" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button>
  </div></nav>
  <div class="panel" id="panel">
    <a href="index.html">Inicio</a>
    <a href="nuestro-camino.html">Nuestro camino</a>
    <a href="eventos.html">Próximos eventos</a>
    <a href="que-hacemos.html">Nuestros programas</a>
    <div class="sub">${sub.map(s => `<a href="${s[0]}">${s[1]}</a>`).join('')}</div>
    <span class="ante">La ciencia en acción</span>
    <div class="sub">${exps.map(s => `<a href="${s[0]}">${s[1]}</a>`).join('')}</div>
    <a href="nuestro-equipo.html">Nuestro equipo</a>
    <a href="${ALIADOS}">Aliados y patrocinadores</a>
    <a class="btn btn-ambar" href="solicitud.html">Lleva la ciencia más lejos <span class="arrow">→</span></a>
  </div>`;

  /* Páginas en subcarpetas usan <base>: los enlaces #ancla se resuelven dentro de la misma página */
  if (document.querySelector('base')) document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey) return;
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const destino = id ? document.getElementById(id) : document.body;
    if (!destino) return;
    e.preventDefault();
    destino.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(history.state, '', location.pathname + location.search + (id ? '#' + id : ''));
    if (!destino.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(destino.tagName)) destino.setAttribute('tabindex', '-1');
    destino.focus({ preventScroll: true });
  });

  document.addEventListener('DOMContentLoaded', () => {
    /* Llamada a la acción + pie de página */
    const pie = document.getElementById('pie');
    /* En la página de un programa, las solicitudes llevan ese programa de interés */
    const progCta = { celulas: 'dcae', futuro: 'dbf', ellas: 'deu' }[pagina];
    const sol = interes => `solicitud.html?interes=${interes}${progCta ? '&programa=' + progCta : ''}`;
    if (pie) pie.outerHTML = (['solicitud', 'enlaces', 'experiencias', 'equipo'].includes(pagina) ? '' : `
    <section class="cta nube" id="conectemos">
      <svg class="anillo-bg" viewBox="0 0 900 300" aria-hidden="true"><ellipse cx="450" cy="150" rx="430" ry="110" fill="none" stroke="#FD6011" stroke-width="18"/></svg>
      <div class="wrap" style="position:relative">
        <div class="cta-tina rv">
          <div class="tina-cta">${window.DBU_MASCOTA ? DBU_MASCOTA() : ''}</div>
          <div class="globo">¡Hola! Soy <b>${window.DBU_MASCOTA_NOMBRE || 'Tina'}</b>, ${window.DBU_MASCOTA_LEMA || 'tu guía cósmica'}. ¿Quieres llevar la ciencia a tu comunidad, sumarte al equipo o impulsar nuestros programas?
            <span class="atajos"><a href="${sol('caravana')}">Solicitar una actividad</a><a href="${sol('equipo')}">Unirme al equipo</a><a href="${sol('donar')}">Impulsar el proyecto</a></span></div>
        </div>
        <span class="ante rv">Conectemos</span>
        <h2 class="rv t1">Nuestro universo crece contigo</h2>
        <p class="rv t2">Hoy acercamos la ciencia a través de tres programas. Lleva una actividad a tu comunidad o escuela, súmate al equipo con talleres, charlas o voluntariado, o impulsa nuevas oportunidades con una alianza o donativo.</p>
        <div class="cta-progs rv t2">${sub.map(([href, nombre, , color]) => `<a href="${href}" style="--c:${color}"><i aria-hidden="true"></i>${nombre}</a>`).join('')}</div>
        <a class="btn btn-cosmos rv t3" href="${progCta ? 'solicitud.html?programa=' + progCta : 'solicitud.html'}">Lleva la ciencia más lejos <span class="arrow">→</span></a>
        <p class="rv t3 nota-cta">Te respondemos por correo o WhatsApp.</p>
        <div class="canales rv t3">${CANALES.filter(c => !['Instagram', 'Facebook'].includes(c.nombre)).map(c => `<a class="canal" href="${c.url}" target="_blank" rel="noopener" style="--c:${c.color}">${c.icono}<span><b>${c.nombre}</b><small>${c.detalle}</small></span></a>`).join('')}</div>

        <form class="avisos rv" id="avisos" novalidate>
          <div class="avisos-txt">
            <h3>Entérate de nuestras próximas actividades</h3>
            <p>Elige cómo quieres recibir los avisos de caravanas, talleres y actividades de nuestros programas.</p>
          </div>
          <div class="avisos-campos">
            <input type="email" name="correo" placeholder="tucorreo@ejemplo.com" autocomplete="email" aria-label="Tu correo" required>
            <input type="text" name="ubicacion" placeholder="Ciudad y estado" aria-label="Tu ciudad o municipio y estado" required>
            <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="trampa">
            <button class="btn btn-ambar" type="submit">Avísame por correo</button>
            ${window.DBU_CANAL_WHATSAPP ? `<span class="avisos-o">o</span>
            <a class="btn btn-wa" href="${window.DBU_CANAL_WHATSAPP}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>Seguir el canal de WhatsApp</a>` : ''}
          </div>
          <p class="avisos-priv">Usamos tu correo y ciudad solo para avisarte de actividades. Consulta el <a href="aviso-de-privacidad.html">aviso de privacidad</a>; puedes darte de baja cuando quieras.</p>
          <p class="avisos-msg" role="status"></p>
        </form>
      </div>
    </section>`) + (['enlaces', 'futuro', 'ellas'].includes(pagina) ? '' : `
    <section class="aliados" id="aliados">
      <div class="wrap">
        <span class="ante rv">Aliados y patrocinadores</span>
        <h2 class="rv t1">Gracias a quienes hacen que la ciencia llegue a más barrios</h2>
        ${(window.DBU_ALIADOS || []).length ? (() => {
          const tarjeta = (a, oculto) => {
            const img = `<img src="${a.logo}" alt="${oculto ? '' : a.nombre}" decoding="async">`;
            return a.url ? `<a class="logo-aliado" href="${a.url}" target="_blank" rel="noopener"${oculto ? ' tabindex="-1" aria-hidden="true"' : ` title="${a.nombre}"`}>${img}</a>` : `<span class="logo-aliado"${oculto ? ' aria-hidden="true"' : ` title="${a.nombre}"`}>${img}</span>`;
          };
          const fila = oculto => `<div class="carrusel-fila"${oculto ? ' aria-hidden="true"' : ''}>${DBU_ALIADOS.map(a => tarjeta(a, oculto)).join('')}</div>`;
          return `<div class="carrusel-aliados rv t2" role="region" aria-label="Logotipos de aliados y patrocinadores"><div class="carrusel-pista" style="--n:${DBU_ALIADOS.length}">${fila(false)}${fila(true)}</div></div>`;
        })() : ''}
        <div class="sumate rv t2">
          <p><b>¿Tu organización, empresa o institución quiere sumarse?</b> Podemos colaborar con materiales, espacios, difusión, talleres o patrocinio de caravanas.</p>
          <a class="btn btn-cosmos" href="solicitud.html?interes=donar">Quiero ser aliado o patrocinador <span class="arrow">→</span></a>
        </div>
      </div>
    </section>`) + `
    <footer>
      <div class="wrap">
        <img src="img/logo-color-oscuro.svg" alt="Del Barrio al Universo">
        <div>© 2026 Del Barrio al Universo · Ciencia que nace en comunidad<br><a class="mail" href="mailto:contacto@delbarrioaluniverso.org">contacto@delbarrioaluniverso.org</a> · <a class="mail" href="aviso-de-privacidad.html">Aviso de privacidad</a></div>
        <div class="redes">${CANALES.filter(c => c.red).map(c => `<a href="${c.url}" target="_blank" rel="noopener" aria-label="${c.nombre}">${c.icono}</a>`).join('')}</div>
      </div>
    </footer>`;

    /* Suscripción a avisos de caravanas */
    const av = document.getElementById('avisos');
    if (av) av.addEventListener('submit', async e => {
      e.preventDefault();
      const msg = av.querySelector('.avisos-msg'), correo = av.correo.value.trim();
      msg.className = 'avisos-msg';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) { msg.textContent = 'Revisa tu correo, parece incompleto.'; msg.classList.add('mal'); return; }
      if (!av.ubicacion.value.trim()) { msg.textContent = 'Dinos tu ciudad y estado para avisarte de caravanas cerca.'; msg.classList.add('mal'); av.ubicacion.focus(); return; }
      if (!window.DBU_ENDPOINT) { msg.textContent = 'Vista previa: así funcionará al publicar. Este correo no se guardó.'; msg.classList.add('previa'); return; }
      const btn = av.querySelector('button'); btn.disabled = true;
      try {
        await fetch(window.DBU_ENDPOINT, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ tipo: 'aviso', correo, ubicacion: av.ubicacion.value.trim(), website: av.website.value }) });
        av.reset(); msg.textContent = '¡Listo! Te avisaremos de la próxima caravana.'; msg.classList.add('bien');
      } catch (_) { msg.textContent = 'No pudimos registrarte. Inténtalo de nuevo en un momento.'; msg.classList.add('mal'); }
      btn.disabled = false;
    });

    /* Menú: logo blanco sobre azul, a color sobre blanco */
    const nav = document.getElementById('nav');
    const fijo = () => nav.classList.toggle('solid', scrollY > 60);
    addEventListener('scroll', fijo, { passive: true }); fijo();

    /* Menú en celular */
    const hamb = document.getElementById('hamb');
    const cerrar = () => { document.body.classList.remove('menu-abierto'); hamb.setAttribute('aria-expanded', 'false'); };
    hamb.addEventListener('click', () => {
      const abierto = document.body.classList.toggle('menu-abierto');
      hamb.setAttribute('aria-expanded', abierto);
    });
    document.querySelectorAll('#panel a').forEach(a => a.addEventListener('click', cerrar));

    /* Patrón constelación */
    document.querySelectorAll('canvas.constelacion').forEach(c => {
      const x = c.getContext('2d'); let P = [], w, h, dpr;
      const cols = ['#01BEC7', '#773FC0', '#FDA504', '#ffffff'];
      const init = () => {
        dpr = Math.min(devicePixelRatio || 1, 2); w = c.width = c.offsetWidth * dpr; h = c.height = c.offsetHeight * dpr;
        const n = Math.round((c.offsetWidth * c.offsetHeight) / 14000);
        P = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25 * dpr, vy: (Math.random() - .5) * .25 * dpr, r: (Math.random() * 2 + 1) * dpr, c: cols[Math.random() * 4 | 0] }));
      };
      init(); addEventListener('resize', init);
      const L = 140;
      const f = () => {
        x.clearRect(0, 0, w, h);
        for (const p of P) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
        x.lineWidth = dpr;
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
          const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < L * dpr) { x.strokeStyle = 'rgba(1,190,199,' + (1 - d / (L * dpr)) * .6 + ')'; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
        }
        for (const p of P) { x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); }
        requestAnimationFrame(f);
      };
      f();
    });

    /* Fotos que cambian dentro del planeta */
    const fotos = document.querySelectorAll('.foto-planeta img');
    if (fotos.length > 1) { let i = 0; setInterval(() => { i = (i + 1) % fotos.length; fotos.forEach((im, k) => im.style.opacity = k === i ? 1 : 0); }, 3500); }

    /* Aparición al desplazarse + contadores */
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const n = e.target.querySelector('[data-n]');
      if (n) { const end = +n.dataset.n, t0 = performance.now(); const t = now => { const p = Math.min((now - t0) / 1800, 1); n.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(t); }; requestAnimationFrame(t); }
      io.unobserve(e.target);
    }), { threshold: .15 });
    document.querySelectorAll('.rv').forEach(el => io.observe(el));

    /* Tina viaja contigo mientras recorres la página */
    if (window.DBU_MASCOTA && pagina && !['solicitud', 'enlaces'].includes(pagina)) {
      const FRASES_VIAJE = {
        inicio: ['Así nació todo ✨', '¡Estos son nuestros programas! 🔭', '¡Mira hasta dónde hemos llegado! 🚀', 'Conoce más de nosotras 🪐'],
        camino: ['¡Vamos a recorrer nuestro camino! 🛰️'],
        hacemos: ['Estos son nuestros programas 🔬', 'Mira dónde hemos estado 📸'],
        experiencias: ['Cada caravana deja huella 💫', '¡Mira dónde hemos llegado! 📍'],
        zocalo: ['¡Encendimos cerebros en el Zócalo! 🧠', 'Este fue el equipo 🙌'],
        eventos: ['¿A cuál vienes? 🗓️'],
        equipo: ['¡Este es el equipo! 🙌', '¿Te unes? 🚀'],
        celulas: ['¡La ciencia está en todas partes! 🔬', 'Esto nos mueve ✨', 'Muchas formas de descubrir 🧪', 'De lo microscópico a lo infinito 🔭', 'La curiosidad no tiene edad 💛', 'Dos sedes, un universo 📍', 'Mira lo que hemos hecho 📸'],
        ellas: ['Esto es De Ellas al Universo ✨', 'Un universo de posibilidades 🌌', 'El talento no tiene género 💜', 'Descubrir, crecer, conectar y transformar 🔭', 'Conoce nuestras órbitas 🪐', 'Hay muchas formas de ser mujer en STEM 🧬', 'Nunca es tarde ni temprano 🌱', 'Cuando una abre camino… 🤝', 'Hay un lugar para ti 🙌', '¿Tienes dudas? 💬'],
        futuro: ['Esto es Del Barrio al Futuro 💡', 'Cerremos las brechas 🔌', 'Talento que se vuelve oportunidad ⭐', 'Tecnología + desarrollo integral 🤝', 'Elige tu camino 🚀', 'También desde lo personal 🌱', 'Aprender, aplicar, compartir y crecer 📈', 'El futuro también es para ti 🧡', '¿Te sumas? 🙌', '¿Tienes dudas? 💬']
      };
      const frases = FRASES_VIAJE[pagina] || [];
      const v = document.createElement('div');
      v.className = 'tina-viaja';
      v.innerHTML = `<span class="globo-viaja" role="status"></span>
        <div class="menu-viaja"><a href="solicitud.html?interes=caravana">Llevar una caravana</a><a href="solicitud.html?interes=equipo">Unirme al equipo</a><a href="solicitud.html?interes=donar">Donar</a></div>
        <button type="button" class="cuerpo-viaja" aria-label="Tina, tu guía cósmica: ver atajos" aria-expanded="false">${DBU_MASCOTA()}</button>`;
      document.body.appendChild(v);
      const globo = v.querySelector('.globo-viaja'), btn = v.querySelector('.cuerpo-viaja');
      let tGlobo;
      const di = t => { clearTimeout(tGlobo); globo.textContent = t; v.classList.add('habla'); tGlobo = setTimeout(() => v.classList.remove('habla'), 3200); };
      btn.addEventListener('click', () => { const a = v.classList.toggle('abierta'); btn.setAttribute('aria-expanded', a); if (a) v.classList.remove('habla'); });
      document.addEventListener('click', e => { if (!v.contains(e.target)) { v.classList.remove('abierta'); btn.setAttribute('aria-expanded', 'false'); } });

      /* Frases según la sección que se ve */
      const secciones = [...document.querySelectorAll('section:not(#conectemos):not(#aliados)')].filter(s => !s.closest('form'));
      const ioF = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting || !v.classList.contains('visible')) return;
        const k = secciones.indexOf(e.target); if (frases[k]) { di(frases[k]); ioF.unobserve(e.target); }
      }), { threshold: .35 });
      secciones.forEach(s => ioF.observe(s));

      /* Se esconde arriba (portada) y en Conectemos, donde ya está la Tina grande */
      const cabeza = document.querySelector('.hero, .pagina, .dbf-hero, .dcae-hero');
      let enConectemos = false;
      const con = document.getElementById('conectemos');
      if (con) new IntersectionObserver(([e]) => { enConectemos = e.isIntersecting; }, { threshold: .15 }).observe(con);

      /* Recorrido: baja con el scroll haciendo una curva, se inclina según la velocidad */
      const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let y = 0, x = 0, rot = 0, ultimo = scrollY, vel = 0;
      const paso = () => {
        const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
        const p = Math.min(scrollY / max, 1);
        const chico = innerWidth < 700;
        const ty = innerHeight * (chico ? .30 + p * .42 : .16 + p * .5);
        const tx = Math.sin(p * Math.PI * 5) * (chico ? 14 : 46) - (chico ? 0 : 20);
        vel += ((scrollY - ultimo) - vel) * .2; ultimo = scrollY;
        const tr = Math.max(-18, Math.min(18, vel * .6));
        const k = quieto ? 1 : .08;
        y += (ty - y) * k; x += (tx - x) * k; rot += (tr - rot) * (quieto ? 1 : .12);
        v.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        btn.style.transform = `rotate(${quieto ? 0 : rot.toFixed(1)}deg)`;
        v.classList.toggle('vuela', Math.abs(vel) > 2);
        const fuera = cabeza ? cabeza.getBoundingClientRect().bottom > innerHeight * .45 : scrollY < 200;
        const mostrar = !fuera && !enConectemos;
        if (mostrar !== v.classList.contains('visible')) {
          v.classList.toggle('visible', mostrar);
          if (mostrar && !v.dataset.saludo) { v.dataset.saludo = 1; di('¡Te acompaño! Si necesitas algo, aquí estoy 👋'); }
          if (!mostrar) v.classList.remove('abierta', 'habla');
        }
        requestAnimationFrame(paso);
      };
      y = innerHeight * .5; paso();
    }

    /* La línea del tiempo se dibuja mientras bajas */
    const tl = document.getElementById('timeline'), fill = document.getElementById('ejeFill');
    if (tl && fill) {
      const dibuja = () => { const r = tl.getBoundingClientRect(); const p = Math.min(Math.max((innerHeight * .6 - r.top) / r.height, 0), 1); fill.style.height = (p * 100) + '%'; };
      addEventListener('scroll', dibuja, { passive: true }); dibuja();
    }
  });
}
