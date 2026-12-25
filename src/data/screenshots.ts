import type { ImageMetadata } from 'astro';
import perfiles from '../assets/randomizer-perfiles.png';
import entrenadores from '../assets/randomizer-entrenadores.png';
import encuentros from '../assets/randomizer-encuentros-ds.png';
import ajustes from '../assets/randomizer-ajustes-ds.png';
import batch from '../assets/randomizer-batch.png';
import mapas from '../assets/map-editor-events-platinum-cpue1.png';
import espada from '../assets/randomizer-espada-encuentros.png';
import espadaEntrenadores from '../assets/randomizer-espada-entrenadores.png';
import equipo from '../assets/tracker-equipo.png';
import cajas from '../assets/tracker-cajas.png';
import rutas from '../assets/tracker-rutas.png';
import progreso from '../assets/tracker-progreso.png';
import analisis from '../assets/tracker-analisis.png';
import asistente from '../assets/tracker-asistente.png';
import obs from '../assets/tracker-obs.png';
import combate from '../assets/tracker-combate.png';
import avisos from '../assets/tracker-avisos.png';
import obsCombate from '../assets/tracker-obs-combate.png';
import mEquipo from '../assets/tracker-marco-equipo.png';
import mCombate from '../assets/tracker-marco-combate.png';
import mRutas from '../assets/tracker-marco-rutas.png';
import mAnalisis from '../assets/tracker-marco-analisis.png';
import mObs from '../assets/tracker-marco-obs.png';
import dCombate from '../assets/detail/combate.png';
import dAvisos from '../assets/detail/avisos.png';
import dObsCombate from '../assets/detail/obs-combate.png';
import soulLink from '../assets/tracker-soul-link.png';
import resumen from '../assets/tracker-resumen.png';
import conexion from '../assets/tracker-conexion.png';
import dCintia from '../assets/detail/cintia.png';
import dPerfiles from '../assets/detail/perfiles.png';
import dMapa from '../assets/detail/mapa.png';
import dAjustes from '../assets/detail/ajustes.png';
import dBatch from '../assets/detail/batch.png';
import dEspada from '../assets/detail/espada.png';
import dEquipo from '../assets/detail/equipo.png';
import dFicha from '../assets/detail/ficha.png';
import dCajas from '../assets/detail/cajas.png';
import dRutas from '../assets/detail/rutas.png';
import dAnalisis from '../assets/detail/analisis.png';
import dAsistente from '../assets/detail/asistente.png';
import dProgreso from '../assets/detail/progreso.png';
import dObs from '../assets/detail/obs.png';
import dSoulLink from '../assets/detail/soul-link.png';
import dResumen from '../assets/detail/resumen.png';
import dConexion from '../assets/detail/conexion.png';
import wPerfiles from '../assets/detail/ancho-perfiles.png';
import wEntrenadores from '../assets/detail/ancho-entrenadores.png';
import wMapa from '../assets/detail/ancho-mapa.png';
import wAjustes from '../assets/detail/ancho-ajustes.png';
import wEspada from '../assets/detail/ancho-espada.png';
import wBatch from '../assets/detail/ancho-batch.png';
import dtInicio from '../assets/detail/tutorial-inicio.png';
import dtRandomizar from '../assets/detail/tutorial-randomizar.png';
import dtEditor from '../assets/detail/tutorial-editor.png';
import dtMecanicas from '../assets/detail/tutorial-mecanicas.png';
import dtRebuild from '../assets/detail/tutorial-rebuild.png';
import dtConexion from '../assets/detail/tutorial-conexion.png';
import dtEnlaces from '../assets/detail/tutorial-enlaces.png';
import tInicio from '../assets/tutorial/randomizer-inicio.png';
import tEditor from '../assets/tutorial/randomizer-editor.png';
import tRandomizar from '../assets/tutorial/randomizer-randomizar.png';
import tRebuild from '../assets/tutorial/randomizer-rebuild.png';
import tMecanicas from '../assets/tutorial/randomizer-mecanicas.png';
import tGuiado from '../assets/tutorial/randomizer-guiado.png';
import tResumen from '../assets/tutorial/randomizer-guiado-resumen.png';
import tConexion from '../assets/tutorial/tracker-conexion.png';
import tEnlaces from '../assets/tutorial/tracker-enlaces.png';

/** `detail` es un encuadre de la misma captura; al ampliarlo se abre completa. */
export interface Shot { tab: string; image: ImageMetadata; detail?: ImageMetadata; wide?: ImageMetadata; alt: string; caption: string; text: string }
const demo = 'v1.9.0 · Datos de demostración';

export const randomizerShots: Shot[] = [
  { tab: 'Mapas y eventos', image: mapas, detail: dMapa, wide: wMapa, text: 'Mueve personajes, objetos y accesos sobre el mapa del juego.', alt: 'Editor de eventos de Platino con los gráficos del mapa y los personajes señalados.', caption: 'Eventos · Platino · Línea 1.1 Preview' },
  { tab: 'Entrenadores', image: entrenadores, detail: dCintia, wide: wEntrenadores, text: 'Edita especies, niveles, objetos y movimientos de cada rival.', alt: 'Editor de entrenadores con el equipo de Cintia: Spiritomb, Roserade, Togekiss, Lucario, Milotic y Garchomp.', caption: 'Entrenadores · Platino · 1.1.0-preview.10' },
  { tab: 'Perfiles oficiales', image: perfiles, detail: dPerfiles, wide: wPerfiles, text: 'Elige un perfil, revisa sus operaciones y aplícalo a tu copia.', alt: 'Gestor de perfiles con Definitive Progressive abierto en Platino: piezas que faltan, complementos y lista de operaciones.', caption: 'Perfiles · Platino · 1.1.0-preview.10' },
  { tab: 'Ajustes de DS', image: ajustes, detail: dAjustes, wide: wAjustes, text: 'Activa texto instantáneo, eclosión rápida, MT reutilizables y otras tablas de tipos.', alt: 'Lista de ajustes del juego para Platino, con casillas para texto instantáneo, captura garantizada y MT reutilizables.', caption: 'Ajustes del juego · Platino · 1.1.0-preview.10' },
  { tab: 'Espada y Escudo', image: espada, detail: dEspada, wide: wEspada, text: 'Edita encuentros por zona y clima, y exporta el resultado como mod.', alt: 'Editor de encuentros de Espada con Skwovet, Rookidee, Wooloo y Nickit en una zona.', caption: 'Encuentros · Espada 1.3.2 · 1.1.0-preview.6' },
  { tab: 'Batch', image: batch, detail: dBatch, wide: wBatch, text: 'Genera varias ROM desde un perfil, cada una con su semilla.', alt: 'Batch ROM Builder con el perfil Progressive Nuzlocke seleccionado para Platino.', caption: 'Batch · Platino · 1.1.0-preview.10' },
];
export const extraRandomizerShots: Shot[] = [
  { tab: 'Encuentros de DS', image: encuentros, text: '', alt: 'Editor de encuentros de Platino con los Pokémon que aparecen al surfear en una zona.', caption: 'Encuentros · Platino · 1.1.0-preview.10' },
  { tab: 'Entrenadores de Espada', image: espadaEntrenadores, text: '', alt: 'Opciones de randomización de entrenadores en Espada.', caption: 'Entrenadores · Espada 1.3.2 · 1.1.0-preview.6' },
];
export const trackerShots: Record<string, { image: ImageMetadata; detail?: ImageMetadata; alt: string; caption: string }> = {
  equipo: { image: equipo, detail: dEquipo, alt: 'Equipo actual con PS, estadísticas, habilidad, objeto y movimientos de Volcarona, Milotic y Gardevoir.', caption: `Equipo · ${demo}` },
  combate: { image: combate, detail: dCombate, alt: 'Pestaña Combate con Gardevoir frente a Gyarados: PS, cambios de estadísticas y movimientos usados por cada uno.', caption: `Combate · ${demo}` },
  avisos: { image: avisos, detail: dAvisos, alt: 'Editor de avisos de OBS con la vista previa de una captura y los ajustes de formato, imagen y textos.', caption: `Avisos de OBS · ${demo}` },
  'obs-combate': { image: obsCombate, detail: dObsCombate, alt: 'Fuente Combate de OBS con Gyarados, sus tipos, su barra de PS y dos movimientos ya usados.', caption: `Fuente «Combate» · ${demo}` },
  cajas: { image: cajas, detail: dCajas, alt: 'Cajas del Tracker con buscador, selector de caja y opción Living Dex.', caption: `Cajas · ${demo}` },
  rutas: { image: rutas, detail: dRutas, alt: 'Rutas de Alola con las capturas registradas en la Ruta 1.', caption: `Rutas · ${demo}` },
  progreso: { image: progreso, detail: dProgreso, alt: 'Etapa actual con límite de nivel 70 y el equipo comparado con ese límite.', caption: `Progreso · ${demo}` },
  analisis: { image: analisis, detail: dAnalisis, alt: 'Gráfico de debilidades, resistencias e inmunidades del equipo para los 18 tipos.', caption: `Análisis · ${demo}` },
  asistente: { image: asistente, detail: dAsistente, alt: 'Asistente de equipos con seis Pokémon elegidos para un equipo virtual.', caption: `Asistente de equipos · ${demo}` },
  obs: { image: obs, detail: dObs, alt: 'Editor de OBS con la vista previa de sprites, motes y barras de PS.', caption: `OBS · ${demo}` },
  'soul-link': { image: soulLink, detail: dSoulLink, alt: 'Sala de Soul Link completa con cuatro participantes y la partida propia en privado.', caption: 'Soul Link · Apariencia clara · Participantes de prueba' },
  resumen: { image: resumen, detail: dResumen, alt: 'Resumen de la aventura con seis capturas, el equipo y la etapa actual.', caption: `Resumen · ${demo}` },
  conexion: { image: conexion, detail: dConexion, alt: 'Conexión del Tracker con selector de juego y emulador.', caption: `Conexión · ${demo}` },
};
/** Mismas pantallas con la ventana más estrecha, para el recorrido de la portada. */
export const trackerFrames: Record<string, ImageMetadata> = { equipo: mEquipo, combate: mCombate, rutas: mRutas, analisis: mAnalisis, obs: mObs };
/** Pestaña Combate en grande, para la cabecera y las novedades. */
export const trackerBattle = { ...trackerShots.combate, detail: mCombate };
/** Ficha de Milotic para la portada. */
export const trackerCard = { image: equipo, detail: dFicha, alt: 'Ficha de Milotic en el Tracker, con PS, estadísticas, habilidad, objeto y movimientos.', caption: `Equipo · ${demo}` };

type TutorialShot = { image: ImageMetadata; detail?: ImageMetadata; alt: string; caption: string };
const official = (tab: string): TutorialShot => randomizerShots.find(item => item.tab === tab)!;
/** Capturas de los tutoriales. Las que ya usa la ficha se comparten. */
export const tutorialShots: Record<'randomizer' | 'tracker', Record<string, TutorialShot>> = {
  randomizer: {
    inicio: { image: tInicio, detail: dtInicio, alt: 'Pantalla de inicio con los cuatro primeros pasos y los botones Extraer ROM y Abrir proyecto.', caption: 'Inicio · 1.1.0-preview.10' },
    guiado: { image: tGuiado, alt: 'Primer paso del Randomizado guiado con casillas para Pokémon, movimientos, entrenadores, encuentros y evoluciones.', caption: 'Randomizado guiado · Pokémon Y · 1.1.0-preview.10' },
    'guiado-resumen': { image: tResumen, alt: 'Resumen del Randomizado guiado con carpeta de salida, nombre, opción Trimmed y botón Generar ROM.', caption: 'Resumen antes de generar · Pokémon Y · 1.1.0-preview.10' },
    randomizar: { image: tRandomizar, detail: dtRandomizar, alt: 'Opciones para randomizar entrenadores de Platino, con los pasos configurar, generar vista previa y aplicar, y el Inspector a la derecha.', caption: 'Randomizar entrenadores · Platino · 1.1.0-preview.10' },
    editor: { image: tEditor, detail: dtEditor, alt: 'Editor de Pokémon con las estadísticas base y los tipos de Bulbasaur y el botón Guardar en el proyecto.', caption: 'Editor de Pokémon · Pokémon Y · 1.1.0-preview.10' },
    mecanicas: { image: tMecanicas, detail: dtMecanicas, alt: 'Mecánicas y CRO con tarjetas para mentas, Player Level Caps, intercambios y zonas de captura.', caption: 'Mecánicas y CRO · Pokémon Y · 1.1.0-preview.10' },
    rebuild: { image: tRebuild, detail: dtRebuild, alt: 'Pantalla Rebuild con el selector de formato y el botón Seleccionar salida y reconstruir.', caption: 'Rebuild · Pokémon Y · 1.1.0-preview.10' },
    perfiles: official('Perfiles oficiales'), batch: official('Batch'), ajustes: official('Ajustes de DS'), mapa: official('Mapas y eventos'),
  },
  tracker: {
    conexion: { image: tConexion, detail: dtConexion, alt: 'Pestaña Conexión con el selector de juego, el botón Conectar, los emuladores abiertos y los datos de Definitive Randomizer.', caption: `Conexión · ${demo}` },
    enlaces: { image: tEnlaces, detail: dtEnlaces, alt: 'Pestaña Enlaces de OBS con la vista previa del equipo y un botón Copiar para cada fuente.', caption: `Enlaces de OBS · ${demo}` },
    rutas: trackerShots.rutas, progreso: trackerShots.progreso, asistente: trackerShots.asistente, combate: trackerShots.combate,
    avisos: trackerShots.avisos, 'soul-link': trackerShots['soul-link'], resumen: trackerShots.resumen,
  },
};
