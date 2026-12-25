export const typeNames = ['Normal', 'Fuego', 'Agua', 'Planta', 'Eléctrico', 'Hielo', 'Lucha', 'Veneno', 'Tierra', 'Volador', 'Psíquico', 'Bicho', 'Roca', 'Fantasma', 'Dragón', 'Siniestro', 'Acero', 'Hada'] as const;
export type TypeName = (typeof typeNames)[number];

/** Tabla de la sexta generación en adelante: [supereficaz, poco eficaz, sin efecto]. */
const table: Record<TypeName, [TypeName[], TypeName[], TypeName[]]> = {
  Normal: [[], ['Roca', 'Acero'], ['Fantasma']],
  Fuego: [['Planta', 'Hielo', 'Bicho', 'Acero'], ['Fuego', 'Agua', 'Roca', 'Dragón'], []],
  Agua: [['Fuego', 'Tierra', 'Roca'], ['Agua', 'Planta', 'Dragón'], []],
  Planta: [['Agua', 'Tierra', 'Roca'], ['Fuego', 'Planta', 'Veneno', 'Volador', 'Bicho', 'Dragón', 'Acero'], []],
  Eléctrico: [['Agua', 'Volador'], ['Planta', 'Eléctrico', 'Dragón'], ['Tierra']],
  Hielo: [['Planta', 'Tierra', 'Volador', 'Dragón'], ['Fuego', 'Agua', 'Hielo', 'Acero'], []],
  Lucha: [['Normal', 'Hielo', 'Roca', 'Siniestro', 'Acero'], ['Veneno', 'Volador', 'Psíquico', 'Bicho', 'Hada'], ['Fantasma']],
  Veneno: [['Planta', 'Hada'], ['Veneno', 'Tierra', 'Roca', 'Fantasma'], ['Acero']],
  Tierra: [['Fuego', 'Eléctrico', 'Veneno', 'Roca', 'Acero'], ['Planta', 'Bicho'], ['Volador']],
  Volador: [['Planta', 'Lucha', 'Bicho'], ['Eléctrico', 'Roca', 'Acero'], []],
  Psíquico: [['Lucha', 'Veneno'], ['Psíquico', 'Acero'], ['Siniestro']],
  Bicho: [['Planta', 'Psíquico', 'Siniestro'], ['Fuego', 'Lucha', 'Veneno', 'Volador', 'Fantasma', 'Acero', 'Hada'], []],
  Roca: [['Fuego', 'Hielo', 'Volador', 'Bicho'], ['Lucha', 'Tierra', 'Acero'], []],
  Fantasma: [['Psíquico', 'Fantasma'], ['Siniestro'], ['Normal']],
  Dragón: [['Dragón'], ['Acero'], ['Hada']],
  Siniestro: [['Psíquico', 'Fantasma'], ['Lucha', 'Siniestro', 'Hada'], []],
  Acero: [['Hielo', 'Roca', 'Hada'], ['Fuego', 'Agua', 'Eléctrico', 'Acero'], []],
  Hada: [['Lucha', 'Dragón', 'Siniestro'], ['Fuego', 'Veneno', 'Acero'], []],
};

export function multiplier(attack: TypeName, defense: TypeName, inverse = false): 0 | 0.5 | 1 | 2 {
  const [strong, weak, none] = table[attack];
  const value = strong.includes(defense) ? 2 : weak.includes(defense) ? 0.5 : none.includes(defense) ? 0 : 1;
  return inverse ? (value === 2 ? 0.5 : value === 1 ? 1 : 2) : value;
}
