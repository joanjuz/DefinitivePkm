import catalog from './official-profiles.json' with { type: 'json' };
import type { Family } from './games.ts';

interface Support { missing: string[]; addons: string[] }
export interface OfficialProfile { key: string; name: string; summary: string; detail: string; families: Partial<Record<Family, Support>> }

// Resúmenes: notas de 1.1.0-preview.5, .6, .8 y .10. El estado por juego sale del catálogo oficial.
const copy: Record<string, [string, string]> = {
  'OF-01': ['La aventura original con mejoras de calidad de vida.', 'Conserva las especies del juego. Quita la evolución por intercambio y mejora los movimientos de los líderes.'],
  'OF-02': ['Especies aleatorias de fuerza parecida.', 'Cambia salvajes, estáticos, regalos y entrenadores por especies con un BST similar al original.'],
  'OF-03': ['La dificultad crece con la historia. Es el punto de partida recomendado.', 'El BST de los salvajes, los niveles de los entrenadores y la potencia de los movimientos suben a medida que avanzas.'],
  'OF-04': ['Definitive Progressive con una curva suave para Nuzlocke.', 'Añade reglas pensadas para Nuzlocke y, donde existe la mecánica, límites de nivel iguales a los de los jefes.'],
  'OF-05': ['Definitive Progressive con una curva exigente.', 'Los rivales van al máximo y los límites de nivel dejan menos margen, donde el juego los admite.'],
  'OF-06': ['Entrenadores con sus especies y equipos competitivos.', 'Los rivales conservan sus Pokémon originales, con mejores movimientos y objetos. Los salvajes siguen una progresión.'],
  'OF-07': ['Todo aleatorio.', 'Sortea las especies sin atender a su fuerza y conserva las protecciones de la historia.'],
  'OF-08': ['Todos los movimientos son Metrónomo.', 'Cada turno depende del azar, tanto para ti como para los rivales.'],
  'OF-09': ['Vanilla Plus con la tabla de tipos invertida.', 'Conserva la aventura original, pero las resistencias y las inmunidades pasan a ser debilidades.'],
  'OF-10': ['Chaos Randomizer con la tabla de tipos invertida.', 'Combina especies aleatorias con combates inversos.'],
};

export const profiles: OfficialProfile[] = catalog.profiles.map(profile => {
  const text = copy[profile.key];
  if (!text) throw new Error(`Falta el texto de ${profile.key}`);
  return { key: profile.key, name: profile.name, summary: text[0], detail: text[1], families: profile.families as OfficialProfile['families'] };
});
export const profileCatalogVersion = catalog.appVersion;
export const familyNames: Record<Family, string> = {
  XY: 'X / Y', ORAS: 'Rubí Omega / Zafiro Alfa', SM: 'Sol / Luna', USUM: 'Ultra Sol / Ultra Luna',
  D: 'Diamante', PT: 'Platino', HG: 'HeartGold', B: 'Negro', W: 'Blanco', W2: 'Blanco 2', SWSH: 'Espada / Escudo',
};
export const familyOrder = Object.keys(familyNames) as Family[];
