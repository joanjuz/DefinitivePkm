import type { Channel } from './types.ts';
export interface Entry { product: 'randomizer' | 'tracker'; version: string; channel: Channel; date?: string; title: string; items: string[]; url: string; note?: string }

const dr = 'https://github.com/joanjuz/Definitive-Randomizer';
const tr = 'https://github.com/joanjuz/NuzlockeTracker';
const pre = (n: number) => `${dr}/blob/main/docs/3ds-progressive/RELEASE_1.1.0_PREVIEW_${n}.md`;
const rel = (v: string) => `${tr}/releases/tag/${v}`;

/** De más reciente a más antigua por producto. Las previews no llevan fecha: se entregan por Ko-fi. */
export const changelog: Entry[] = [
  { product: 'randomizer', version: '1.1.0-preview.10', channel: 'preview', title: 'Opciones de Universal Pokémon Randomizer en DS', items: ['Combates inversos, eclosión rápida, Caramelo Raro barato y precios equilibrados.', 'Reglas nuevas para iniciales, entrenadores, evoluciones, salvajes y objetos.', 'Perfiles OF-09 y OF-10 en DS, y potencia progresiva en Espada y Escudo.'], url: pre(10), note: 'Sin probar en el juego' },
  { product: 'randomizer', version: '1.1.0-preview.9', channel: 'preview', title: 'Perfiles desde una ROM y perfiles oficiales de DS', items: ['Crea un perfil a partir de una ROM ya randomizada.', 'Ocho perfiles oficiales y Batch para seis juegos de DS.', 'Corrige los objetos y premios aleatorios de entrenadores en X/Y y Rubí Omega/Zafiro Alfa.'], url: pre(9), note: 'Sin probar en el juego' },
  { product: 'randomizer', version: '1.1.0-preview.8', channel: 'preview', title: 'Perfiles oficiales de Espada y Escudo', items: ['Ocho perfiles con complementos para incursiones, Dinamax y afecto.', 'Corrige la página de perfiles, que fallaba al planificar.'], url: pre(8), note: 'Sin probar en el juego' },
  { product: 'randomizer', version: '1.1.0-preview.7', channel: 'preview', title: 'Espada y Escudo con las herramientas de 3DS', items: ['BST progresivo, escalado de entrenadores y perfiles.', 'Incursiones y Aventuras Dinamax aleatorias.', 'Intercambios que aceptan cualquier Pokémon.'], url: pre(7), note: 'Sin probar en el juego' },
  { product: 'randomizer', version: '1.1.0-preview.6', channel: 'preview', title: 'Combates inversos en 3DS', items: ['Perfiles Inverse Vanilla e Inverse Chaos, y un complemento para los demás.', 'Los salvajes respetan el rango de BST también en sus formas.'], url: pre(6), note: 'Sin probar en el juego' },
  { product: 'randomizer', version: '1.1.0-preview.5', channel: 'preview', title: 'Gestor de perfiles y catálogo oficial', items: ['Ocho perfiles oficiales para los juegos de 3DS.', 'Batch desde un perfil, semillas reproducibles y guía de niveles por ROM.'], url: pre(5) },
  { product: 'randomizer', version: '1.1.0-preview.4', channel: 'preview', title: 'Dificultad progresiva', items: ['Potencia de los movimientos según el nivel.', 'Nueva curva de entrenadores en X/Y.', 'Recetas y perfiles que funcionan sin los archivos originales.'], url: pre(4) },
  { product: 'randomizer', version: '1.1.0-preview.3', channel: 'preview', title: 'Mapas y mecánicas nuevas', items: ['Editor de mapas en 3DS y en más juegos de DS.', 'Varios Caramelos Raros a la vez y habilidades especiales.', 'Mentas, objetos persistentes y límites de nivel en X/Y.'], url: pre(3) },
  { product: 'randomizer', version: '1.0.0', channel: 'estable', date: '2026-11-14', title: 'Primera versión estable', items: ['3DS, DS, Espada y Escudo en una misma aplicación.', 'Progressive BST, Global Template y Batch.', 'Ya no aplica balances personalizados por su cuenta.'], url: `${dr}/releases/tag/v1.0.0` },
  { product: 'tracker', version: '1.9.0', channel: 'estable', date: '2026-12-24', title: 'Pestaña Combate, avisos a medida y etapa automática', items: ['Muestra tu Pokémon, el rival y los movimientos que usa cada uno. En pruebas en 3DS y Switch.', 'Avisos de OBS con formato, animación, textos, imagen y sonido propios, y una fuente nueva para el combate.', 'La etapa de Progreso cambia sola según el nivel del equipo.', 'En la cuarta generación, los PS bajan durante el combate y las muertes se registran al momento.'], url: rel('v1.9.0') },
  { product: 'tracker', version: '1.8.0', channel: 'estable', date: '2026-12-23', title: 'Copias, avisos en OBS y resumen de la aventura', items: ['Copias de seguridad automáticas que puedes restaurar.', 'Fuente «Avisos» para capturas, muertes y cambios de etapa.', 'Lectura de tipos, movimientos y salvajes desde tu .nds.', 'Actualización desde la propia aplicación a partir de esta versión.'], url: rel('v1.8.0') },
  { product: 'tracker', version: '1.7.1', channel: 'estable', date: '2026-12-23', title: 'Tipos correctos en la cuarta generación', items: ['Corrige los tipos y las debilidades de Diamante, Perla, Platino, HeartGold y SoulSilver.'], url: rel('v1.7.1') },
  { product: 'tracker', version: '1.7.0', channel: 'estable', date: '2026-12-22', title: 'Juegos de DS y Switch', items: ['Lee partidas en DeSmuME y Ryujinx.', 'Enlaces de OBS fijos.', 'Detección automática del emulador.'], url: rel('v1.7.0') },
  { product: 'tracker', version: '1.6.0', channel: 'estable', date: '2026-11-17', title: 'Análisis y equipos virtuales', items: ['Gráficos de debilidades y asistente de equipos.', 'Fuentes de OBS con tamaño fijo.'], url: rel('v1.6.0') },
  { product: 'tracker', version: '1.5.0', channel: 'estable', date: '2026-11-14', title: 'Soul Link de 2 a 4 jugadores', items: ['Una sola invitación para toda la sala.', 'Cada partida empieza privada.'], url: rel('v1.5.0') },
  { product: 'tracker', version: '1.4.0', channel: 'estable', date: '2026-11-12', title: 'Límites de nivel manuales', items: ['Etapas por partida, exportables y con avisos.'], url: rel('v1.4.0') },
  { product: 'tracker', version: '1.3.0', channel: 'estable', date: '2026-11-06', title: 'Datos de Definitive Randomizer', items: ['Importa los datos de tu proyecto de Ultra Sol o Ultra Luna.'], url: rel('v1.3.0') },
];

/** Trabajo en curso: sin fecha ni descarga. */
export const upcoming = [
  { product: 'randomizer', title: 'Pokémon USUM Expansion', text: 'Editores, randomizadores y perfiles oficiales para proyectos ampliados con este mod, con 1025 especies. En beta y sin probar en el juego.' },
  { product: 'randomizer', title: 'Boundless Black 2', text: 'Compatibilidad con la edición española 1.0.9, con perfiles oficiales y Batch. En beta y sin probar en el juego.' },
  { product: 'randomizer', title: 'Mega Ability Sync en X/Y', text: 'Versión experimental del parche para los juegos de Kalos, junto con perfiles de X/Y que se pueden compartir. Sin probar en el juego.' },
] as const;
