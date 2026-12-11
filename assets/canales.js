/* Datos de contacto y redes · edita aquí y se actualiza en todo el sitio */

/* Dirección del Google Apps Script (automatizacion/Codigo.gs). Se llena al publicar el sitio.
   Mientras esté vacía, los formularios funcionan en modo vista previa y NO envían nada. */
window.DBU_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzPmWXVQIMbLLAu9GYxw_Dk_k7hkT42eZ8_OaZ58Pei2zTnBT-NRcD_7wqkWdvErOod/exec';
/* Canal de WhatsApp para anuncios (solo publican ustedes; los seguidores son anónimos) */
window.DBU_CANAL_WHATSAPP = 'https://whatsapp.com/channel/0029VbBsmMB05MUZvQ3sGJ1V';

/* Aliados y patrocinadores: agrega uno por línea; aparecen en todas las páginas.
   Ejemplo: { nombre: 'Nombre de la organización', logo: 'img/aliados/nombre.png', url: 'https://...' }
   Aparecen en el carrusel en este mismo orden. */
window.DBU_ALIADOS = [
  { nombre: 'FLOU · Libertad y Oportunidades para Jóvenes', logo: 'img/aliados/flou.webp', url: 'https://fondoflou.org/' },
  { nombre: 'Cambio Sistémico A.C.', logo: 'img/aliados/cambio-sistemico.webp', url: 'https://www.cambiosistemico.org/' },
  { nombre: 'SERAJ · Servicios a la Juventud A.C.', logo: 'img/aliados/seraj.webp', url: 'https://www.seraj.org.mx/' },
  { nombre: 'Nacional Monte de Piedad', logo: 'img/aliados/monte-de-piedad.webp', url: 'https://www.montepiedad.com.mx/' },
  { nombre: 'Conrad N. Hilton Foundation', logo: 'img/aliados/hilton.webp', url: 'https://www.hiltonfoundation.org/' },
  { nombre: 'Sociedad de Innovación, Ciencia y Emprendimiento', logo: 'img/aliados/sice.webp', url: 'https://sicemexico.com/' }
];

window.DBU_CANALES = (() => {
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const msg = encodeURIComponent('¡Hola, Del Barrio al Universo! Me gustaría saber más sobre sus experiencias científicas.');
  return [
    { nombre: 'WhatsApp', detalle: '56 1839 5439', url: `https://wa.me/525618395439?text=${msg}`, color: '#25D366', red: true,
      icono: svg('<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/>') },
    { nombre: 'Instagram', detalle: '@delbarrioaluniverso', url: 'https://instagram.com/delbarrioaluniverso', color: '#ED3560', red: true,
      icono: svg('<path fill="none" stroke="currentColor" stroke-width="2" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>') },
    { nombre: 'Facebook', detalle: 'Del Barrio al Universo', url: 'https://www.facebook.com/share/1DASt8xkYK/', color: '#005CD5', red: true,
      icono: svg('<path fill="currentColor" d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/>') },
    { nombre: 'Correo', detalle: 'contacto@delbarrioaluniverso.org', url: 'mailto:contacto@delbarrioaluniverso.org', color: '#773FC0', red: true,
      icono: svg('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 6h18v12H3z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 7l9 6 9-6"/>') }
  ];
})();
