import type { Platform } from './types.ts';

/** Familia del catálogo de perfiles oficiales. */
export type Family = 'XY' | 'ORAS' | 'SM' | 'USUM' | 'SWSH' | 'D' | 'PT' | 'HG' | 'B' | 'W' | 'W2';

/** Estado de la pestaña Combate en cada juego, según COMBATE.md. */
export type Combat = 'probada' | 'pruebas' | 'sin-probar' | 'no';
export const combatLabel: Record<Combat, string> = { probada: 'Probada contra salvajes', pruebas: 'En pruebas', 'sin-probar': 'Sin probar', no: 'No disponible' };

export interface Game {
  id: string;
  name: string;
  short?: string;
  platform: Platform;
  hack?: boolean;
  /** Ausente: Definitive Randomizer no admite el juego. */
  randomizer?: { support: 'completo' | 'beta'; family?: Family; revision?: string; played: string };
  randomizerNote?: string;
  /** Ausente: el Tracker no lee el juego. */
  tracker?: { emulator: string; tested: boolean; battleHp: boolean; combat: Combat; version?: string; note: string };
  trackerNote?: string;
}

const lime = 'Lime3DS';
const des = 'DeSmuME';
const ryu = 'Ryujinx';
export const untested = 'Todavía no se ha probado con el juego abierto. La aplicación lo avisa al conectar.';
const lateHp = 'Los PS son los del equipo guardado: el juego puede actualizarlos al terminar el combate.';
const noProfile = 'Definitive Randomizer no tiene un perfil para este juego y lo rechaza.';

// Fuentes: COMPATIBILIDAD_PUBLICA.md (Randomizer) y COMPATIBILIDAD_DS_SWITCH.md + COMBATE.md de v1.9.0 (Tracker).
export const games: Game[] = [
  { id: 'x-y', name: 'X / Y', platform: '3ds',
    randomizer: { support: 'completo', family: 'XY', played: 'La preview tiene casos aprobados en X y en Y: límites de nivel, mentas, objetos persistentes y curva de entrenadores.' },
    tracker: { emulator: lime, tested: true, battleHp: true, combat: 'pruebas', version: '1.0', note: 'Equipo, 31 cajas y PS en combate.' } },
  { id: 'rubi-omega-zafiro-alfa', name: 'Rubí Omega / Zafiro Alfa', platform: '3ds',
    randomizer: { support: 'completo', family: 'ORAS', played: 'Zonas de captura aprobadas en los dos juegos y Caramelos Raros en Rubí Omega.' },
    tracker: { emulator: lime, tested: true, battleHp: true, combat: 'pruebas', version: '1.0', note: 'Equipo, 31 cajas y PS en combate.' } },
  { id: 'sol-luna', name: 'Sol / Luna', platform: '3ds',
    randomizer: { support: 'completo', family: 'SM', played: 'Comprobado con archivos reales. No hay una prueba en juego documentada.' },
    trackerNote: 'El Tracker no lee Sol ni Luna.' },
  { id: 'ultra-sol-ultra-luna', name: 'Ultra Sol / Ultra Luna', platform: '3ds',
    randomizer: { support: 'completo', family: 'USUM', played: 'Es la pareja con más funciones. Hay casos aprobados de mentas, Mega Ability Sync, Caramelos Raros y habilidades especiales.' },
    tracker: { emulator: lime, tested: true, battleHp: true, combat: 'pruebas', version: '1.0', note: 'Equipo, 32 cajas y PS en combate. También importa los datos exportados por el Randomizer.' } },

  { id: 'diamante', name: 'Diamante', platform: 'ds',
    randomizer: { support: 'completo', family: 'D', revision: 'USA · ADAE, revisión 5', played: 'Editores y randomizadores de la estable aprobados en el juego.' },
    tracker: { emulator: des, tested: true, battleHp: true, combat: 'probada', note: 'Un combate contra un Pokémon salvaje. Las cajas no se han probado.' } },
  { id: 'perla', name: 'Perla', platform: 'ds', randomizerNote: noProfile,
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Usa el mismo método que Platino.` } },
  { id: 'platino', name: 'Platino', platform: 'ds',
    randomizer: { support: 'completo', family: 'PT', revision: 'USA · CPUE, revisión 1', played: 'Es el juego de DS con más pruebas: entrenadores en combate, eventos del mapa y proyecto persistente.' },
    tracker: { emulator: des, tested: true, battleHp: true, combat: 'probada', note: 'Combates contra Pokémon salvajes, con los PS en vivo. Las cajas no se han probado.' } },
  { id: 'heartgold', name: 'HeartGold', platform: 'ds',
    randomizer: { support: 'completo', family: 'HG', revision: 'USA · IPKE, revisión 0', played: 'Editores y randomizadores de la estable aprobados en el juego.' },
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Usa el mismo método que Platino.` } },
  { id: 'soulsilver', name: 'SoulSilver', platform: 'ds', randomizerNote: noProfile,
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Usa el mismo método que Platino.` } },
  { id: 'negro', name: 'Negro', platform: 'ds',
    randomizer: { support: 'completo', family: 'B', revision: 'IRBO, revisión 0', played: 'Editores y randomizadores de la estable aprobados en el juego.' },
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Usa la misma estructura que Blanco 2.` } },
  { id: 'blanco', name: 'Blanco', platform: 'ds',
    randomizer: { support: 'completo', family: 'W', revision: 'España · IRAS, revisión 0', played: 'La estable tiene casos aprobados en el juego. Las opciones nuevas de la preview solo se han comprobado con datos de prueba.' },
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Usa la misma estructura que Blanco 2.` } },
  { id: 'negro-2', name: 'Negro 2', platform: 'ds', randomizerNote: noProfile,
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Usa la misma estructura que Blanco 2.` } },
  { id: 'blanco-2', name: 'Blanco 2', platform: 'ds',
    randomizer: { support: 'completo', family: 'W2', revision: 'USA/EUR · IRDO, revisión 0', played: 'Editores y randomizadores de la estable aprobados en el juego.' },
    tracker: { emulator: des, tested: true, battleHp: true, combat: 'sin-probar', note: 'Equipo, 24 cajas y PS en combate.' } },
  { id: 'renegade-platinum', name: 'Renegade Platinum', platform: 'ds', hack: true,
    randomizer: { support: 'beta', played: 'Se probó con resultado satisfactorio en el modo romhack, que está en beta.' },
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Puede leer los datos de tu .nds para mostrar los del hack.` } },
  { id: 'sacred-gold', name: 'Sacred Gold', platform: 'ds', hack: true,
    randomizer: { support: 'beta', played: 'Se abre con el modo romhack, en beta. No hay una prueba en juego documentada.' },
    tracker: { emulator: des, tested: false, battleHp: true, combat: 'sin-probar', note: `${untested} Puede leer los datos de tu .nds para mostrar los del hack.` } },
  { id: 'volt-white-2', name: 'Volt White 2', platform: 'ds', hack: true,
    randomizer: { support: 'beta', played: 'Se probó con resultado satisfactorio en el modo romhack, que está en beta.' },
    tracker: { emulator: des, tested: true, battleHp: true, combat: 'probada', note: 'Equipo, 24 cajas y un combate completo. Puede leer los datos de tu .nds para mostrar los del hack.' } },

  { id: 'espada', name: 'Espada', platform: 'switch',
    randomizer: { support: 'completo', family: 'SWSH', revision: 'Solo versión 1.3.2', played: 'La estable tiene casos probados en Ryujinx. Exporta un mod, no una ROM.' },
    tracker: { emulator: ryu, tested: true, battleHp: true, combat: 'pruebas', version: '1.3.2', note: 'Equipo, 32 cajas y un combate completo.' } },
  { id: 'escudo', name: 'Escudo', platform: 'switch',
    randomizer: { support: 'completo', family: 'SWSH', revision: 'Solo versión 1.3.2', played: 'La estable tiene casos probados en Ryujinx. Exporta un mod, no una ROM.' },
    tracker: { emulator: ryu, tested: false, battleHp: true, combat: 'pruebas', version: '1.3.2', note: untested } },
  { id: 'diamante-brillante', name: 'Diamante Brillante', platform: 'switch', randomizerNote: 'Definitive Randomizer no admite Diamante Brillante.',
    tracker: { emulator: ryu, tested: true, battleHp: true, combat: 'pruebas', version: '1.3.0', note: 'Equipo, 40 cajas y un combate completo.' } },
  { id: 'perla-reluciente', name: 'Perla Reluciente', platform: 'switch', randomizerNote: 'Definitive Randomizer no admite Perla Reluciente.',
    tracker: { emulator: ryu, tested: false, battleHp: false, combat: 'no', version: '1.3.0', note: `${untested} ${lateHp}` } },
];

export const defaultGame = 'ultra-sol-ultra-luna';
