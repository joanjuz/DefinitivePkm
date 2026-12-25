export type Channel = 'estable' | 'preview' | 'desarrollo';
/** juego: comprobado jugando al menos un caso. archivos: con copias reales. auto: solo pruebas automáticas. */
export type Evidence = 'juego' | 'archivos' | 'auto';
export type Platform = '3ds' | 'ds' | 'switch';

export const channelLabel: Record<Channel, string> = { estable: 'Estable', preview: 'Acceso anticipado', desarrollo: 'En desarrollo' };
export const evidenceLabel: Record<Evidence, string> = {
  juego: 'Con casos probados en el juego',
  archivos: 'Comprobado con archivos, sin jugar',
  auto: 'Solo pruebas automáticas',
};
export const platformLabel: Record<Platform, string> = { '3ds': 'Nintendo 3DS', ds: 'Nintendo DS', switch: 'Nintendo Switch' };
