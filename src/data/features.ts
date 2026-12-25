import type { Channel, Evidence } from './types.ts';

export interface Feature {
  id: string;
  title: string;
  summary: string;
  details: string[];
  /** ID de games.ts. */
  games: string[];
  channel: Channel;
  /** Juegos en los que la función pertenece a otro canal. */
  channelByGame?: Record<string, Channel>;
  evidence: Evidence;
  proof: string;
  doc: string;
}

const docs = 'https://github.com/joanjuz/Definitive-Randomizer/blob/main/docs/3ds-progressive/';
const usum = ['ultra-sol-ultra-luna'];
const gen6 = ['x-y', 'rubi-omega-zafiro-alfa'];
const n3ds = [...gen6, 'sol-luna', ...usum];
const ds = ['diamante', 'platino', 'heartgold', 'negro', 'blanco', 'blanco-2'];
const hacks = ['renegade-platinum', 'sacred-gold', 'volt-white-2'];
const swsh = ['espada', 'escudo'];
const all = [...n3ds, ...ds, ...swsh];

/** Funciones de Definitive Randomizer. Fuentes: notas de 1.0.0 y de 1.1.0-preview.1 a .10. */
export const randomizerFeatures: Feature[] = [
  { id: 'editores', title: 'Editores y randomizadores', summary: 'Cambia Pokémon, movimientos, evoluciones, entrenadores, encuentros, objetos y tiendas, uno a uno o todos a la vez.',
    details: ['Cada editor muestra los datos del juego y sus opciones de randomización en la misma pantalla.', 'En 3DS trabajas sobre una extracción y reconstruyes la ROM. En DS exportas una ROM nueva sin tocar la original. En Espada y Escudo generas un mod.'],
    games: [...all, ...hacks], channel: 'estable', evidence: 'juego', proof: 'Los seis juegos de DS, Espada y Escudo tienen fases aprobadas en el juego. En 3DS, la matriz de la 1.0.0 documenta sobre todo pruebas con archivos reales.', doc: `${docs}COMPATIBILIDAD_PUBLICA.md` },
  { id: 'progressive-bst', title: 'Progressive BST', summary: 'Ajusta la fuerza de los Pokémon que aparecen según el punto de la aventura en el que estás.',
    details: ['BST es la suma de las estadísticas base. Defines un rango por tramo y los encuentros respetan ese rango.', 'Se combina con el escalado de niveles de los entrenadores. Las opciones cambian según el juego; Ultra Sol y Ultra Luna son los que más tienen.'],
    games: all, channel: 'estable', evidence: 'juego', proof: 'Hay casos aprobados por plataforma. No equivale a una aventura completa probada con cada configuración.', doc: `${docs}ESCALADO_CRONOLOGIA_HISTORIA.md` },
  { id: 'plantillas-historial', title: 'Global Template, Batch e historial', summary: 'Guarda toda tu configuración, repítela en otra copia del juego y genera varias ROM distintas de una vez.',
    details: ['El historial registra cada operación. En 3DS puedes deshacer los ocho últimos cambios guardados; no afecta a partidas ni a ROM ya generadas.', 'Las plantillas de 3DS, DS y Switch son independientes y no se mezclan.'],
    games: all, channel: 'estable', evidence: 'juego', proof: 'Batch y Global Template tienen ROM aceptadas en el juego. La preview amplía lo que cada receta puede reproducir.', doc: `${docs}HITO_16_GLOBAL_TEMPLATE_BATCH.md` },
  { id: 'mentas', title: 'Mentas de naturaleza', summary: 'Añade 21 mentas que cambian la naturaleza real del Pokémon.',
    details: ['Se consumen una a una. En X e Y puedes añadirlas también a las tiendas y al suelo.', 'La versión de X/Y pertenece a la preview; la de Ultra Sol y Ultra Luna está en la estable.'],
    games: ['x-y', ...usum], channel: 'estable', channelByGame: { 'x-y': 'preview' }, evidence: 'juego', proof: 'Aprobadas en el juego en Ultra Sol y en X.', doc: `${docs}MENTAS_GEN7_USUM_COMPATIBILIDAD.md` },
  { id: 'limites-jugador', title: 'Límites de nivel del jugador', summary: 'Impide que tu equipo supere el nivel fijado para cada tramo de la historia.',
    details: ['En X e Y hay diez límites, por medallas, Alto Mando y Dianta. Actúan sobre la experiencia, Repartir Experiencia y el Caramelo Raro.', 'X/Y es parte de la preview. En Espada y Escudo usa un módulo de ejecución para Ryujinx.'],
    games: ['x-y', ...usum, ...swsh], channel: 'estable', channelByGame: { 'x-y': 'preview' }, evidence: 'juego', proof: 'X/Y: experiencia, Caramelo Raro y cambio por medallas aprobados en el juego. En los demás, consulta la documentación.', doc: `${docs}COMPATIBILIDAD_PUBLICA.md` },

  { id: 'perfiles', title: 'Perfiles oficiales y gestor', summary: 'Elige uno de diez perfiles, mira qué va a cambiar y aplícalo.',
    details: ['El gestor avisa de las piezas que faltan en tu juego antes de aplicar nada. Puedes añadir complementos o duplicar el perfil para editarlo.', 'También guarda tus propios perfiles y permite compartirlos. No incluyen ROM.'],
    games: all, channel: 'preview', evidence: 'juego', proof: 'El catálogo de 3DS se probó en el juego en la preview.5. Los ajustes posteriores y los perfiles de DS, Espada y Escudo todavía no se han jugado.', doc: `${docs}GESTOR_PERFILES.md` },
  { id: 'batch-perfil', title: 'Batch desde un perfil', summary: 'Crea hasta 20 ROM desde un mismo perfil, cada una con su semilla y su guía de niveles.',
    details: ['El informe del lote guarda lo necesario para repetirlo.', 'La guía indica el nivel de los jefes. En DS sirve de tope, porque esos juegos no tienen límites para el jugador.'],
    games: all, channel: 'preview', evidence: 'juego', proof: 'Validado en 3DS con ROM reales. En DS, Espada y Escudo se han revisado los archivos generados.', doc: `${docs}BATCH_PERFILES.md` },
  { id: 'perfil-desde-rom', title: 'Perfil desde una ROM ya hecha', summary: 'Compara una ROM randomizada con el juego limpio y crea un perfil para repetirla.',
    details: ['Sirve con ROM hechas con cualquier herramienta. «Copia fiel» repite los valores; «Misma estructura» conserva los niveles y vuelve a sortear lo que elijas.', 'Un informe enumera lo que no se puede repetir, como textos, mapas o código. La semilla original no se recupera.'],
    games: all, channel: 'preview', evidence: 'archivos', proof: 'Comprobado con juegos reales y revisión de los archivos generados.', doc: `${docs}ANALISIS_ROM.md` },
  { id: 'combates-inversos', title: 'Combates inversos', summary: 'Invierte la tabla de tipos: lo que resistía pasa a ser débil.',
    details: ['Disponible como dos perfiles propios y como complemento de los demás.', 'Los movimientos y objetos de los rivales se eligen con la tabla normal, así que no aprovechan la inversa.'],
    games: [...n3ds, ...ds], channel: 'preview', evidence: 'archivos', proof: 'Tabla y módulos revisados archivo por archivo.', doc: `${docs}RELEASE_1.1.0_PREVIEW_6.md` },
  { id: 'escalado-potencia', title: 'Potencia de movimientos según el nivel', summary: 'Evita ataques demasiado fuertes al principio y los hace crecer con el nivel.',
    details: ['Una tabla editable fija la potencia mínima y máxima por nivel para los entrenadores. Otra opción ordena los movimientos que se aprenden de menos a más potentes.', 'Puedes exigir que cada rival tenga al menos un ataque.'],
    games: all, channel: 'preview', evidence: 'juego', proof: 'Aprobado en el juego en Y y Ultra Luna. En DS, Espada y Escudo se ha comprobado con archivos.', doc: `${docs}LEVEL_UP_ESCALADO_POTENCIA.md` },
  { id: 'curva-kalos', title: 'Curva de entrenadores de Kalos', summary: 'Recoloca los niveles de X e Y según el orden real de la historia.',
    details: ['Calcula el equipo completo dentro del margen disponible. Puedes ajustar la curvatura y la distancia con los entrenadores anteriores.', 'Las recetas antiguas siguen usando la versión anterior del cálculo.'],
    games: ['x-y'], channel: 'preview', evidence: 'juego', proof: 'Aprobado en el juego en Y con diez límites configurados.', doc: `${docs}ESCALADO_ENTRENADORES_XY_V2.md` },
  { id: 'mapas-eventos', title: 'Editor de mapas y eventos', summary: 'Mueve personajes sobre el mapa, añade enfermeras y crea zonas de captura.',
    details: ['La estable incluye el editor de Platino. La preview lo amplía con gráficos reales y lo lleva a 3DS, Diamante, HeartGold, Negro, Blanco y Blanco 2.', 'Las operaciones cambian según el juego. Sol y Luna no tienen editor de mapas, y la hierba visible solo existe en Ultra Sol y Ultra Luna.'],
    games: [...gen6, ...usum, ...ds], channel: 'preview', channelByGame: { platino: 'estable' }, evidence: 'juego', proof: 'Hay casos concretos aprobados en Platino, Diamante, HeartGold, Negro, X, Rubí Omega, Zafiro Alfa, Ultra Sol y Ultra Luna. Y, Blanco y Blanco 2 no se han jugado.', doc: `${docs}MAPAS_3DS_GEN7.md` },
  { id: 'mega-ability-sync', title: 'Mega Ability Sync', summary: 'Sincroniza las habilidades de las megaevoluciones en combates por enlace entre juegos randomizados.',
    details: ['Los dos jugadores necesitan el parche. Si solo lo tiene uno, los dos juegos se comportan como el original y no hay aviso.', 'No garantiza la conexión en línea ni resuelve otros problemas de los combates por enlace.'],
    games: usum, channel: 'preview', evidence: 'juego', proof: 'Confirmado en un combate real entre dos Ultra Luna. Ultra Sol contra Ultra Luna, dobles y Rayquaza siguen sin confirmar.', doc: `${docs}MEGA_ABILITY_SYNC_USUM.md` },
  { id: 'habilidades-especiales', title: 'Multitipo, Disfraz y Sistema Alfa', summary: 'Permite que estas habilidades funcionen en otras especies.',
    details: ['Son tres opciones experimentales, desactivadas por defecto. No asignan la habilidad: el Pokémon ya debe tenerla.', 'Las especies conservan su aspecto. Multitipo y Sistema Alfa se pueden instalar juntas.'],
    games: usum, channel: 'preview', evidence: 'juego', proof: 'Las tres están confirmadas en el juego. Quedan combinaciones de combate sin probar.', doc: `${docs}MULTITIPO_OTRAS_ESPECIES_USUM.md` },
  { id: 'caramelos-raros', title: 'Varios Caramelos Raros a la vez', summary: 'Elige en la Bolsa cuántos usar y el juego los aplica uno a uno.',
    details: ['Consume los que ya tienes; no crea objetos ni los hace infinitos.', 'En Ultra Sol y Ultra Luna se detiene cuando el Pokémon evoluciona. Zafiro Alfa no está admitido.'],
    games: ['rubi-omega-zafiro-alfa', ...usum], channel: 'preview', evidence: 'juego', proof: 'Confirmado en el juego en Rubí Omega, Ultra Sol y Ultra Luna.', doc: `${docs}CARAMELOS_RAROS_PERSONALIZADOS_USUM.md` },
  { id: 'objetos-persistentes', title: 'Objetos persistentes', summary: 'Recupera los objetos consumibles equipados al terminar cada combate.',
    details: ['Funciona contra salvajes y entrenadores. No cubre combates en línea ni instalaciones de combate.'],
    games: ['x-y'], channel: 'preview', evidence: 'juego', proof: 'Aprobado en el juego en X y en Y.', doc: `${docs}RELEASE_1.1.0_PREVIEW_3.md` },
  { id: 'ajustes-ds', title: 'Ajustes de Universal Pokémon Randomizer en DS', summary: 'Activa eclosión rápida, MT reutilizables, captura garantizada, otras tablas de tipos y más.',
    details: ['También añade reglas para iniciales, evoluciones, equipos de entrenadores, salvajes y objetos. Todo empieza desactivado.', 'Negro, Blanco y Blanco 2 no ofrecen los ajustes que modificarían el código protegido del juego, como el texto instantáneo.'],
    games: ds, channel: 'preview', evidence: 'archivos', proof: 'Las opciones de la preview.10 se han comprobado con juegos reales, salvo Blanco, que usa datos de prueba.', doc: `${docs}NDS_FASE11_UPR_AJUSTES.md` },
  { id: 'espada-escudo', title: 'Dinamax, incursiones e intercambios', summary: 'Randomiza recompensas de incursiones y Aventuras Dinamax, y quita el Dinamax a los rivales.',
    details: ['Incluye intercambios que aceptan cualquier Pokémon y una opción para quitar el afecto en combate. Las dos usan un parche del ejecutable 1.3.2.', 'No se han validado consola real, Atmosphère ni DLC.'],
    games: swsh, channel: 'preview', evidence: 'archivos', proof: 'Mods revisados archivo por archivo desde extracciones reales de los dos juegos.', doc: `${docs}RELEASE_1.1.0_PREVIEW_7.md` },
  { id: 'diagnosticos', title: 'Informes de parches y megaevoluciones', summary: 'Comprueba si un parche es compatible con tu proyecto antes de instalarlo.',
    details: ['El comparador de megaevoluciones muestra las diferencias entre dos proyectos. Los informes solo leen los archivos.'],
    games: usum, channel: 'preview', evidence: 'auto', proof: 'Cubiertos por pruebas automáticas.', doc: `${docs}CAPACIDADES_DE_PARCHES.md` },
  { id: 'datos-tracker', title: 'Datos para el Tracker', summary: 'Exporta especies, estadísticas, tipos y movimientos de tu proyecto a Pokémon Tracker Progressive.',
    details: ['El Tracker muestra así los datos de tu ROM modificada en lugar de los originales.'],
    games: usum, channel: 'estable', evidence: 'auto', proof: 'La compatibilidad entre los dos programas se comprueba con pruebas automáticas.', doc: `${docs}COMPATIBILIDAD_PUBLICA.md` },
];

export const channelFor = (feature: Feature, game: string): Channel => feature.channelByGame?.[game] ?? feature.channel;

export interface TrackerFeature { id: string; tab: string; shot: string; title: string; text: string; points: string[]; doc: string }
const t = 'https://github.com/joanjuz/NuzlockeTracker/blob/v1.9.0/docs/';
/** Secciones de Pokémon Tracker Progressive v1.9.0. */
export const trackerFeatures: TrackerFeature[] = [
  { id: 'equipo-cajas', tab: 'Equipo', shot: 'equipo', title: 'Lee el equipo desde el emulador', text: 'Muestra PS, estadísticas, habilidad, objeto y movimientos de cada Pokémon mientras juegas.',
    points: ['Busca el emulador al iniciar. Solo eliges la ventana si tienes el mismo juego abierto dos veces.', 'La ficha muestra los movimientos que aprende hasta su nivel. En DS salen de tu .nds si lo has importado.', 'Lee la memoria sin escribir en ella: no cambia la ROM ni la partida.'], doc: `${t}COMPATIBILIDAD_DS_SWITCH.md` },
  { id: 'combate', tab: 'Combate', shot: 'combate', title: 'Apunta los movimientos del rival', text: 'Muestra tu Pokémon y el del rival, con los movimientos que ha usado cada uno y su eficacia.',
    points: ['Del rival solo aparece lo que ya ha enseñado. Si vuelves a encontrar la misma especie y nivel, recuerda lo que usó.', 'Probada contra Pokémon salvajes en Platino, Diamante y Volt White 2. En 3DS y Switch está en pruebas.'], doc: `${t}COMBATE.md` },
  { id: 'cajas', tab: 'Cajas', shot: 'cajas', title: 'Busca en todas tus cajas', text: 'Encuentra un Pokémon por especie, habilidad o movimiento y consulta qué te falta con la vista Living Dex.',
    points: ['La vista de análisis ordena las cajas por BST, estadística base, tipo o nivel.', 'Si una caja no se puede confirmar, conserva la última lectura.'], doc: `${t}ANALISIS_Y_EQUIPOS.md` },
  { id: 'rutas', tab: 'Rutas', shot: 'rutas', title: 'Registra una captura por ruta', text: 'Anota capturas, encuentros fallidos, muertes, fósiles, regalos e intercambios en la zona donde ocurrieron.',
    points: ['En DS puede leer tu .nds y mostrar los salvajes de cada ruta, también en ROM hacks.', 'Desde la 1.8.0, el historial guarda la fecha de cada captura nueva.'], doc: `${t}COMPATIBILIDAD_DS_SWITCH.md#datos-de-tu-rom-nds` },
  { id: 'nuzlocke-progreso', tab: 'Progreso', shot: 'progreso', title: 'Define los límites de nivel', text: 'Crea las etapas de tu aventura y mira qué Pokémon superan el nivel de la etapa actual.',
    points: ['La etapa cambia sola cuando dos o más Pokémon del equipo superan su límite. Puedes deshacerlo o apagar la opción.', 'Los avisos son informativos: no bloquean la experiencia ni cambian el juego.', 'Puedes exportar las etapas y usarlas en otra partida. No incluye listas oficiales.'], doc: `${t}LIMITES_NIVEL.md` },
  { id: 'analisis-equipos', tab: 'Análisis', shot: 'analisis', title: 'Encuentra las debilidades del equipo', text: 'Ve cuántos de tus Pokémon son débiles, resisten o son inmunes a cada uno de los 18 tipos.',
    points: ['También analiza la cobertura de tus movimientos.', 'En una ROM modificada, importa sus datos para no depender de los valores originales.'], doc: `${t}ANALISIS_Y_EQUIPOS.md` },
  { id: 'asistente', tab: 'Asistente', shot: 'asistente', title: 'Prueba otro equipo sin cambiar el tuyo', text: 'Elige hasta seis Pokémon del equipo y las cajas y compara sus debilidades con las del equipo actual.',
    points: ['Cada sugerencia explica qué aporta y qué riesgo añade. La elección siempre es tuya.', 'Guarda varias composiciones por partida.'], doc: `${t}ANALISIS_Y_EQUIPOS.md` },
  { id: 'obs', tab: 'OBS', shot: 'obs', title: 'Lleva el equipo a tu directo', text: 'Añade sprites, motes, PS, objetos, contador de muertes, avisos y combate como fuentes de navegador.',
    points: ['Los enlaces son fijos: los pegas en OBS una sola vez.', 'Cada aviso tiene su formato, animación, textos, imagen y sonido.', 'Puedes usar tus sprites, fuentes y marcos, y guardar varios estilos.'], doc: `${t}OBS_OVERLAYS.md` },
  { id: 'soul-link', tab: 'Soul Link', shot: 'soul-link', title: 'Enlaza capturas entre 2 y 4 jugadores', text: 'Una persona crea la sala y comparte una invitación. Cada jugador decide si muestra su partida.',
    points: ['Las muertes enlazadas siempre piden confirmación.', 'La conexión directa necesita una red local o una VPN. Cloudflare admite dos personas y no funciona con DS ni Switch.'], doc: `${t}SOUL_LINK.md` },
  { id: 'resumen', tab: 'Resumen', shot: 'resumen', title: 'Comparte cómo va la aventura', text: 'Genera una imagen con el equipo, las cifras, la etapa y los últimos caídos.',
    points: ['También compara dos partidas guardadas.', 'En partidas ya empezadas, las capturas anteriores a la 1.8.0 quedan sin fecha.'], doc: 'https://github.com/joanjuz/NuzlockeTracker/blob/v1.8.0/docs/releases/v1.8.0.md' },
];
