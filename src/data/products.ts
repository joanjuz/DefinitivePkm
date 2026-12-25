import snapshot from './releases.json';

export interface Release {
  version: string;
  url: string;
  publishedAt: string;
  prerelease?: boolean;
  assets: { name: string; url: string }[];
  sourceCommit?: string;
}
export interface ReleaseSummary {
  repositoryUrl: string;
  releasesUrl: string;
  checkedAt: string;
  stable: Release | null;
  preview: Release | null;
  schemaVersion?: number;
  family?: string;
  totalDownloads: number;
  countedAssets: number;
}
const releases = snapshot as Record<string, ReleaseSummary>;

export const kofi = 'https://ko-fi.com/joanjuz';
export const previewVersion = '1.1.0-preview.10';

export const products = {
  randomizer: {
    id: 'randomizer',
    slug: 'definitive-randomizer',
    name: 'Definitive Randomizer',
    description: 'Edita y randomiza juegos de Pokémon de Nintendo 3DS, DS y Switch. Controla la dificultad, guarda tu configuración y genera varias ROM distintas.',
    requirements: [
      'Windows de 64 bits. El ZIP incluye .NET y las dependencias.',
      'Tu propia copia de un juego admitido. La aplicación no incluye ni descarga juegos.',
      '3DS: una extracción ya descifrada. DS: el archivo .nds. Espada y Escudo: una extracción de la versión 1.3.2.',
    ],
    steps: [
      'Descarga el ZIP y compara su SHA-256 con el de SHA256SUMS.txt.',
      'Extrae todo el contenido en una carpeta nueva. No lo copies sobre una versión anterior.',
      'Abre DefinitiveRandomizer.exe y pulsa «Abrir proyecto…». Elige tu .nds o la carpeta extraída.',
      'Trabaja con una copia. Guarda los cambios y después reconstruye la ROM, expórtala o genera el mod.',
    ],
    release: releases.randomizer,
  },
  tracker: {
    id: 'tracker',
    slug: 'pokemon-tracker-progressive',
    name: 'Pokémon Tracker Progressive',
    description: 'Lee tu equipo y tus cajas desde el emulador, registra el Nuzlocke, enlaza capturas en Soul Link y crea fuentes para OBS.',
    requirements: [
      'Windows 10 u 11 de 64 bits.',
      'Microsoft Edge WebView2 Runtime.',
      'Lime3DS para 3DS, DeSmuME para DS o Ryujinx para Switch.',
      'No necesitas instalar Python ni Node.js.',
    ],
    steps: [
      'Descarga PokemonTracker-Windows-x64.zip y extráelo en una carpeta nueva.',
      'Abre PokemonTracker.exe.',
      'Inicia el juego en su emulador.',
      'En «Conexión», elige el juego y pulsa «Conectar». El Tracker busca el emulador.',
    ],
    release: releases.tracker,
  },
} as const;

export type Product = (typeof products)[keyof typeof products];
export function primaryRelease(product: Product): Release | null {
  const { stable, schemaVersion, family } = product.release;
  if (!stable || stable.prerelease || schemaVersion !== 2) return null;
  if (product.id === 'randomizer' && (family !== 'wpf-v1' || !/^v1\.\d+\.\d+$/.test(stable.version))) return null;
  return stable;
}
export function sitePath(path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
export function formatDate(value: string): string {
  return new Intl.DateTimeFormat('es-GT', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Guatemala' }).format(new Date(value));
}
export function formatDay(value: string): string {
  return new Intl.DateTimeFormat('es', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
}
