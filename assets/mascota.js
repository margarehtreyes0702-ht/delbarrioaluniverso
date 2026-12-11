/* Mascota de Del Barrio al Universo.
   Un tinaco del barrio que viaja por el universo: tapa-casco, antena que emite señal,
   anillo orbital, circuitos y propulsores. Se inspira en el símbolo sin sustituir al logotipo.
   Uso: DBU_MASCOTA({ oscuro: true }) devuelve el SVG animado. */
window.DBU_MASCOTA_NOMBRE = 'Tina';
window.DBU_MASCOTA_LEMA = 'tu guía cósmica';
window.DBU_MASCOTA = (opciones = {}) => {
  const id = 'm' + Math.random().toString(36).slice(2, 7);
  const saluda = opciones.saluda !== false;
  const ant = opciones.oscuro ? '#DDE2EE' : '#061A4F';
  const u = n => `url(#${id}${n})`;
  return `<svg class="mascota" viewBox="0 0 220 262" role="img" aria-label="${window.DBU_MASCOTA_NOMBRE}, la mascota de Del Barrio al Universo">
  <defs>
    <linearGradient id="${id}cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2FD3DA"/><stop offset=".45" stop-color="#00A1AF"/><stop offset="1" stop-color="#0050C0"/></linearGradient>
    <linearGradient id="${id}ch" x1="0" x2="1">
      <stop offset="0" stop-color="#061A4F" stop-opacity=".45"/><stop offset=".22" stop-color="#ffffff" stop-opacity=".22"/>
      <stop offset=".45" stop-color="#ffffff" stop-opacity="0"/><stop offset=".82" stop-color="#061A4F" stop-opacity=".22"/>
      <stop offset="1" stop-color="#061A4F" stop-opacity=".5"/></linearGradient>
    <linearGradient id="${id}dm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C6BE3"/><stop offset="1" stop-color="#5B2EA6"/></linearGradient>
    <linearGradient id="${id}an" x1="0" x2="1"><stop offset="0" stop-color="#FDA504"/><stop offset="1" stop-color="#FD6011"/></linearGradient>
    <linearGradient id="${id}fu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset=".45" stop-color="#FDA504"/><stop offset="1" stop-color="#FD6011" stop-opacity="0"/></linearGradient>
    <radialGradient id="${id}ir" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#3D55C4"/><stop offset="1" stop-color="#061A4F"/></radialGradient>
    <radialGradient id="${id}gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FDA504" stop-opacity=".9"/><stop offset="1" stop-color="#FDA504" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    .mascota .flota{animation:mFlota 4s ease-in-out infinite}
    .mascota .sombra{transform-origin:110px 252px;animation:mSombra 4s ease-in-out infinite}
    .mascota .ojos{transform-origin:110px 140px;animation:mParpadeo 5s infinite}
    .mascota .brazo{transform-origin:158px 158px;animation:mSaludo 2.6s ease-in-out infinite}
    .mascota .chispa{transform-box:fill-box;transform-origin:center;animation:mChispa 2.2s ease-in-out infinite}
    .mascota .chispa.c2{animation-delay:-1.1s}
    .mascota .senal{transform-box:fill-box;transform-origin:center bottom;animation:mSenal 2s ease-out infinite}
    .mascota .senal.s2{animation-delay:-1s}
    .mascota .fuego{transform-box:fill-box;transform-origin:center top;animation:mFuego .35s ease-in-out infinite alternate}
    .mascota .fuego.f2{animation-delay:-.17s}
    .mascota .nodo{animation:mNodo 1.8s ease-in-out infinite}
    .mascota .nodo.n2{animation-delay:-.9s}
    @keyframes mFlota{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
    @keyframes mSombra{0%,100%{transform:scaleX(1);opacity:.25}50%{transform:scaleX(.78);opacity:.14}}
    @keyframes mParpadeo{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}
    @keyframes mSaludo{0%,100%{transform:rotate(0)}25%{transform:rotate(-24deg)}50%{transform:rotate(4deg)}75%{transform:rotate(-18deg)}}
    @keyframes mChispa{0%,100%{transform:scale(.65) rotate(0);opacity:.7}50%{transform:scale(1.15) rotate(45deg);opacity:1}}
    @keyframes mSenal{0%{transform:scale(.4);opacity:0}30%{opacity:.9}100%{transform:scale(1.3);opacity:0}}
    @keyframes mFuego{from{transform:scaleY(.8)}to{transform:scaleY(1.15)}}
    @keyframes mNodo{0%,100%{opacity:.45}50%{opacity:1}}
    @media (prefers-reduced-motion:reduce){.mascota *{animation:none!important}}
  </style>

  <ellipse class="sombra" cx="110" cy="252" rx="44" ry="7" fill="#061A4F"/>
  <path class="chispa c2" d="M34 58 q2.5 10 11 12 q-8.5 2 -11 12 q-2.5 -10 -11 -12 q8.5 -2 11 -12z" fill="#01BEC7"/>

  <g class="flota">
    <!-- anillo orbital (atrás) -->
    <g transform="rotate(-14 110 172)"><path d="M12 172 A98 26 0 0 1 208 172" fill="none" stroke="${u('an')}" stroke-width="11" stroke-linecap="round" opacity=".5"/></g>

    <!-- propulsores -->
    <path class="fuego" d="M85 216 Q92 246 99 216 Z" fill="${u('fu')}"/>
    <path class="fuego f2" d="M121 216 Q128 246 135 216 Z" fill="${u('fu')}"/>
    <rect x="83" y="207" width="18" height="11" rx="4" fill="#13306F"/>
    <rect x="119" y="207" width="18" height="11" rx="4" fill="#13306F"/>

    <!-- antena con señal -->
    <g stroke="${ant}" stroke-width="4.5" stroke-linecap="round" fill="none">
      <path d="M110 74 L113 34"/><path d="M88 46 L136 36"/><path d="M93 38 L90 54"/><path d="M112 34 L110 50"/><path d="M131 30 L128 46"/>
    </g>
    <circle cx="113" cy="30" r="11" fill="${u('gl')}" class="nodo"/>
    <circle cx="113" cy="30" r="5" fill="#FDA504"/>
    <path class="senal" d="M101 22 Q113 10 125 22" fill="none" stroke="#FDA504" stroke-width="3" stroke-linecap="round"/>
    <path class="senal s2" d="M96 17 Q113 1 130 17" fill="none" stroke="#FDA504" stroke-width="3" stroke-linecap="round"/>

    <!-- brazo izquierdo -->
    <path d="M64 162 Q46 170 42 188" fill="none" stroke="#0050C0" stroke-width="11" stroke-linecap="round"/>
    <circle cx="42" cy="191" r="9" fill="#2FD3DA"/><circle cx="39" cy="188" r="3" fill="#fff" opacity=".5"/>

    <!-- cuerpo (tinaco) -->
    <path d="M60 94 V204 A50 13 0 0 0 160 204 V94 Z" fill="${u('cv')}"/>
    <path d="M60 94 V204 A50 13 0 0 0 160 204 V94 Z" fill="${u('ch')}"/>
    <path d="M60 120 A50 13 0 0 0 160 120" fill="none" stroke="#061A4F" stroke-width="3" opacity=".22"/>
    <path d="M60 124 A50 13 0 0 0 160 124" fill="none" stroke="#fff" stroke-width="2" opacity=".22"/>
    <path d="M60 182 A50 13 0 0 0 160 182" fill="none" stroke="#061A4F" stroke-width="3" opacity=".22"/>
    <path d="M60 186 A50 13 0 0 0 160 186" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/>
    <path d="M72 104 Q70 150 74 196" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".22"/>
    <ellipse cx="110" cy="94" rx="50" ry="13" fill="#5FE0E5"/>
    <ellipse cx="110" cy="95" rx="40" ry="8.5" fill="#1FB9C2"/>

    <!-- tapa-casco -->
    <path d="M80 94 C80 64 140 64 140 94 Z" fill="${u('dm')}"/>
    <ellipse cx="97" cy="78" rx="9" ry="4.5" fill="#fff" opacity=".4" transform="rotate(-25 97 78)"/>
    <ellipse cx="110" cy="94" rx="31" ry="6" fill="#4A2390"/>

    <!-- circuitos -->
    <g stroke="#fff" stroke-width="2.5" fill="none" opacity=".55" stroke-linecap="round" stroke-linejoin="round">
      <path d="M136 214 V198 L144 190 V176"/><path d="M126 215 V204 L132 198"/>
    </g>
    <circle class="nodo" cx="144" cy="173" r="4" fill="#fff"/>
    <circle class="nodo n2" cx="134" cy="196" r="3.5" fill="#FDA504"/>

    <!-- cara -->
    <path d="M84 122 Q92 117 100 121" fill="none" stroke="#061A4F" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M120 121 Q128 117 136 122" fill="none" stroke="#061A4F" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <g class="ojos">
      <ellipse cx="92" cy="140" rx="12.5" ry="14.5" fill="#fff"/><ellipse cx="128" cy="140" rx="12.5" ry="14.5" fill="#fff"/>
      <circle cx="94" cy="143" r="8.5" fill="${u('ir')}"/><circle cx="130" cy="143" r="8.5" fill="${u('ir')}"/>
      <circle cx="97" cy="139" r="3.3" fill="#fff"/><circle cx="133" cy="139" r="3.3" fill="#fff"/>
      <circle cx="91" cy="147" r="1.6" fill="#fff"/><circle cx="127" cy="147" r="1.6" fill="#fff"/>
    </g>
    <ellipse cx="77" cy="160" rx="8" ry="4.5" fill="#ED3560" opacity=".5"/><ellipse cx="143" cy="160" rx="8" ry="4.5" fill="#ED3560" opacity=".5"/>
    <path d="M99 159 Q110 174 121 159 Q110 163 99 159 Z" fill="#061A4F"/>
    <ellipse cx="110" cy="166" rx="5" ry="2.6" fill="#FF6B8B"/>

    <!-- brazo derecho (saluda) -->
    <g class="${saluda ? 'brazo' : ''}">
      <path d="M157 158 Q176 148 182 126" fill="none" stroke="#0050C0" stroke-width="11" stroke-linecap="round"/>
      <circle cx="183" cy="122" r="9" fill="#2FD3DA"/><circle cx="180" cy="119" r="3" fill="#fff" opacity=".5"/>
    </g>

    <!-- anillo orbital (frente) con nodo que viaja -->
    <g transform="rotate(-14 110 172)">
      <path id="${id}ar" d="M12 172 A98 26 0 0 0 208 172" fill="none" stroke="${u('an')}" stroke-width="12" stroke-linecap="round"/>
      <path d="M24 176 A90 21 0 0 0 196 176" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/>
      <circle r="5.5" fill="#fff"><animateMotion dur="5s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"><mpath href="#${id}ar"/></animateMotion></circle>
    </g>
  </g>
  <path class="chispa" d="M186 52 q3.5 14 15 16.5 q-11.5 2.5 -15 16.5 q-3.5 -14 -15 -16.5 q11.5 -2.5 15 -16.5z" fill="#FDA504"/>
</svg>`;
};
