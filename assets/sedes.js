/* Del Barrio al Universo · sedes físicas donde hemos realizado actividades
   Única fuente de datos del mapa “¿Dónde hemos estado?” (preparada para Impacto 360).

   Para agregar una sede: añade un objeto a `sedes` con su entidad.
   Para agregar una entidad nueva: añádela a `entidades` (con su geometría en assets/mapa-geo.js).

   coords: [latitud, longitud] del punto en el mapa; null si aún no hay domicilio exacto
           (la sede se lista pero no se dibuja).
   direccion: domicilio de la sede.
   zona: alcaldía o municipio (se sombrea en el mapa).
   tipo: 'actividad' → espacio donde realizamos actividades (no es instalación de DBAU)
         'operativa' → sede operativa de Del Barrio al Universo */
window.DBU_SEDES = {
  actualizado: '2026-12',   /* se muestra como “Datos actualizados: diciembre de 2026” */
  /* Totales de actividades presenciales (cifras globales de DBAU; no se calculan sumando sedes). */
  totales: { sedes: 12 },
  origen: { entidad: 'cdmx', zona: 'Iztapalapa', texto: 'Donde nació Del Barrio al Universo' },
  entidades: [
    { id: 'cdmx', nombre: 'Ciudad de México', corto: 'CDMX', color: '#00A1AF', claro: '#DDF4F6', zonaTipo: 'alcaldías' },
    { id: 'yuc', nombre: 'Yucatán', corto: 'Yucatán', color: '#FD6011', claro: '#FFE9DC', zonaTipo: 'municipios', destacar: ['Mérida'], insignia: [-8, -80] }
  ],
  sedes: [
    { n: 1, id: 'huei-axayacatl', zona: 'Iztapalapa', nombre: 'Foro Urbano Huei Axayácatl', entidad: 'cdmx', localidad: 'Iztapalapa', tipo: 'actividad', origen: true,
      direccion: 'Rosario Castellanos 37, Chinam Pac de Juárez, Iztapalapa, C.P. 09208, CDMX',
      coords: [19.3759553, -99.0533401] },
    { n: 2, id: 'las-islas', zona: 'Coyoacán', nombre: 'Las Islas, Ciudad Universitaria, UNAM', entidad: 'cdmx', localidad: 'Coyoacán', tipo: 'actividad',
      direccion: 'Ciudad Universitaria, Coyoacán, C.P. 04510, CDMX',
      coords: [19.3330679, -99.1851959] },
    { n: 3, id: 'mas-preparacion-lindavista', zona: 'Gustavo A. Madero', nombre: 'Más Preparación · Plantel Lindavista', entidad: 'cdmx', localidad: 'Gustavo A. Madero', tipo: 'actividad',
      direccion: 'Av. Wilfrido Massieu 684, Nueva Industrial Vallejo, Gustavo A. Madero, C.P. 07739, CDMX',
      coords: [19.4975646, -99.1431529] },
    { n: 4, id: 'kiosco-alameda', zona: 'Cuauhtémoc', nombre: 'Kiosco de la Alameda Central', entidad: 'cdmx', localidad: 'Cuauhtémoc', tipo: 'actividad',
      direccion: 'Av. Hidalgo s/n, Centro Histórico, Cuauhtémoc, CDMX',
      coords: [19.4364201, -99.1438387] },
    { n: 5, id: 'el-triunfo-becerra', zona: 'Álvaro Obregón', nombre: 'Centro Comunitario El Triunfo de Becerra', entidad: 'cdmx', localidad: 'Álvaro Obregón', tipo: 'actividad',
      direccion: 'Segunda Cerrada de Becerra, Lomas de Becerra, Álvaro Obregón, C.P. 01279, CDMX',
      coords: [19.3851001, -99.2188336] },
    { n: 6, id: 'jardin-flotante-tlallipan', zona: 'Cuauhtémoc', nombre: 'Jardín Flotante Tlallipan', entidad: 'cdmx', localidad: 'Cuauhtémoc', tipo: 'actividad',
      direccion: 'Calzada de Tlalpan, entre Pino Suárez y Chabacano, Cuauhtémoc, CDMX. Acceso de referencia: San Antonio Abad.',
      coords: [19.4176728, -99.1343936] },
    { n: 7, id: 'utopia-mixiuhca', zona: 'Iztacalco', nombre: 'UTOPÍA Mixiuhca', entidad: 'cdmx', localidad: 'Iztacalco', tipo: 'actividad',
      direccion: 'Viaducto Río de la Piedad 6, Granjas México, Iztacalco, C.P. 08400, CDMX',
      coords: [19.4024446, -99.1051396] },
    { n: 8, id: 'utopia-meyehualco', zona: 'Iztapalapa', nombre: 'UTOPÍA Meyehualco', entidad: 'cdmx', localidad: 'Iztapalapa', tipo: 'actividad',
      direccion: 'Calle 71 s/n, esquina con Calzada Ermita Iztapalapa, Santa Cruz Meyehualco, Iztapalapa, C.P. 09290, CDMX',
      coords: [19.3425397, -99.0476114] },
    { n: 9, id: 'la-maroma', zona: 'Coyoacán', nombre: 'Café Cultural La Maroma', entidad: 'cdmx', localidad: 'Coyoacán', tipo: 'actividad',
      direccion: 'Ricardo Monges López 8-D, planta baja, colonia Educación, Coyoacán, C.P. 04400, CDMX',
      coords: [19.3377275, -99.1360024] },
    { n: 10, id: 'corredor-san-ildefonso', zona: 'Cuauhtémoc', nombre: 'Corredor Universitario de San Ildefonso', entidad: 'cdmx', localidad: 'Cuauhtémoc', tipo: 'actividad',
      direccion: 'Calle de San Ildefonso, Centro Histórico, Cuauhtémoc, CDMX',
      coords: [19.4365611, -99.1285742] },
    { n: 11, id: 'libanes-peninsular', zona: 'Mérida', nombre: 'Colegio Libanés Peninsular', entidad: 'yuc', localidad: 'Mérida', tipo: 'actividad',
      direccion: 'Calle 1-E núm. 99, colonia México Norte, Mérida, Yucatán',
      coords: [21.0133003, -89.608007] },
    { n: 12, id: 'tbc-molas', zona: 'Mérida', nombre: 'Telebachillerato Comunitario de Molas', entidad: 'yuc', localidad: 'Molas, Mérida', tipo: 'actividad',
      direccion: 'Calle 23 núm. 100, esquina con calle 22-A, Molas, municipio de Mérida, Yucatán',
      coords: [20.8153888, -89.6341498] }
  ]
};
