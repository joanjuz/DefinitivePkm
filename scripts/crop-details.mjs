// Genera los encuadres ampliados de src/assets/detail/ a partir de las capturas completas.
// Solo recorta: no retoca ni recompone el contenido. Uso: node scripts/crop-details.mjs
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
const crops = {
  // nombre: [captura, x, y, ancho, alto]
  cintia: ['randomizer-entrenadores', 492, 324, 584, 378],
  perfiles: ['randomizer-perfiles', 244, 88, 1236, 692],
  mapa: ['map-editor-events-platinum-cpue1', 206, 189, 1178, 465],
  ajustes: ['randomizer-ajustes-ds', 244, 90, 700, 604],
  batch: ['randomizer-batch', 244, 290, 1216, 490],
  espada: ['randomizer-espada-encuentros', 236, 132, 800, 520],
  equipo: ['tracker-equipo', 40, 470, 1960, 716],
  ficha: ['tracker-equipo', 708, 486, 625, 683],
  cajas: ['tracker-cajas', 40, 480, 1960, 390],
  rutas: ['tracker-rutas', 40, 770, 1960, 340],
  analisis: ['tracker-analisis', 40, 268, 1960, 512],
  asistente: ['tracker-asistente', 40, 740, 1960, 412],
  progreso: ['tracker-progreso', 40, 530, 1960, 710],
  combate: ['tracker-combate', 40, 530, 1960, 650],
  avisos: ['tracker-avisos', 15, 145, 1240, 800],
  'obs-combate': ['tracker-obs-combate', 15, 145, 1240, 800],
  obs: ['tracker-obs', 83, 690, 1875, 420],
  'soul-link': ['tracker-soul-link', 10, 290, 1046, 374],
  resumen: ['tracker-resumen', 376, 85, 1289, 1106],
  conexion: ['tracker-conexion', 40, 784, 1960, 420],
  // Tutoriales.
  'tutorial-inicio': ['tutorial/randomizer-inicio', 262, 126, 948, 510],
  'tutorial-randomizar': ['tutorial/randomizer-randomizar', 234, 160, 1250, 690],
  'tutorial-editor': ['tutorial/randomizer-editor', 236, 104, 1248, 790],
  'tutorial-mecanicas': ['tutorial/randomizer-mecanicas', 232, 110, 1252, 670],
  'tutorial-rebuild': ['tutorial/randomizer-rebuild', 258, 28, 1226, 372],
  'tutorial-conexion': ['tutorial/tracker-conexion', 40, 780, 1960, 770],
  'tutorial-enlaces': ['tutorial/tracker-enlaces', 24, 608, 1992, 667],
  // Ventanas anchas para la tira de pantallas de la portada.
  'ancho-perfiles': ['randomizer-perfiles', 232, 72, 1252, 700],
  'ancho-entrenadores': ['randomizer-entrenadores', 232, 72, 1252, 700],
  'ancho-mapa': ['map-editor-events-platinum-cpue1', 200, 86, 1190, 640],
  'ancho-ajustes': ['randomizer-ajustes-ds', 232, 72, 1252, 700],
  'ancho-espada': ['randomizer-espada-encuentros', 232, 73, 1048, 590],
  'ancho-batch': ['randomizer-batch', 232, 72, 1236, 700],
  comparar: ['pokechu-minijuegos', 504, 396, 582, 320],
  silueta: ['pokechu-minijuegos', 1112, 398, 582, 320],
};
await mkdir('src/assets/detail', { recursive: true });
await Promise.all(Object.entries(crops).map(([name, [source, left, top, width, height]]) =>
  sharp(`src/assets/${source}.png`).extract({ left, top, width, height }).png({ compressionLevel: 9 }).toFile(`src/assets/detail/${name}.png`)));
console.log(`${Object.keys(crops).length} encuadres`);
