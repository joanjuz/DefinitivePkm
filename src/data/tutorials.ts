import type { Platform } from './types';

/** Un bloque del capítulo: pasos numerados (`steps`) o puntos sueltos (`points`). */
export interface Part { title?: string; steps?: string[]; points?: string[] }
export interface Chapter {
  id: string;
  title: string;
  intro: string;
  /** Sin plataformas, el capítulo sirve para todas. */
  platforms?: Platform[];
  /** El capítulo entero necesita la preview. */
  preview?: boolean;
  parts: Part[];
  note?: string;
  shots?: string[];
  doc: string;
}
export interface ChapterGroup { title: string; chapters: Chapter[] }

const r = 'https://github.com/joanjuz/Definitive-Randomizer/blob/main/docs/3ds-progressive/';
const t = 'https://github.com/joanjuz/NuzlockeTracker/blob/v1.9.0/docs/';

export const randomizerTutorial: ChapterGroup[] = [
  { title: 'Preparar el juego', chapters: [
    {
      id: 'instalar', title: 'Instalar el programa', intro: 'No tiene instalador: es un ZIP que descomprimes y abres. Incluye .NET, así que no hace falta instalar nada más.',
      parts: [{ steps: [
        'Descarga el ZIP y SHA256SUMS.txt desde GitHub Releases.',
        'Extrae el ZIP completo en una carpeta nueva y de ruta corta, por ejemplo D:\\DefinitiveRandomizer. No lo abras desde dentro del ZIP.',
        'Abre DefinitiveRandomizer.exe y deja junto a él las demás carpetas y archivos: el programa los necesita.',
      ] }, { title: 'Para actualizar', points: [
        'Extrae la versión nueva en otra carpeta y copia después tus recetas. No la copies encima de la anterior.',
        'La estable y la preview pueden convivir en carpetas distintas.',
      ] }],
      note: 'El ejecutable no está firmado y Windows puede avisar de «editor desconocido». Comprueba que lo descargaste del repositorio oficial y que su SHA-256 coincide.',
      doc: `${r}PRIMEROS_PASOS.md`,
    },
    {
      id: 'copias', title: 'Guardar una copia antes de empezar', intro: 'El programa registra los cambios, pero no guarda por ti el juego original ni tus partidas.',
      parts: [{ steps: [
        'Guarda el juego original sin tocar en una carpeta aparte.',
        'Trabaja siempre con una copia.',
        'Copia también tus partidas guardadas antes de probar una ROM nueva.',
      ] }],
      note: 'En los proyectos de 3DS, «Generar backup» guarda además una copia desde el propio programa. No es una ROM jugable.',
      doc: `${r}RESPALDO_Y_RECUPERACION.md`,
    },
    {
      id: 'abrir-3ds', title: 'Abrir un juego de 3DS', platforms: ['3ds'], intro: 'En 3DS no se edita el archivo .3ds, sino la carpeta que sale al extraerlo. Tu copia tiene que estar descifrada: el programa no descifra juegos.',
      parts: [{ title: 'Si tienes un .3ds o un .cxi', steps: [
        'Pulsa «Extraer ROM…» y después «Seleccionar ROM…».',
        'Escribe el nombre de la carpeta nueva y pulsa «Elegir destino y extraer…». El archivo original se conserva.',
        'Cuando termine, pulsa «Abrir proyecto…» y elige esa carpeta.',
      ] }, { title: 'Si ya tienes la carpeta extraída', steps: [
        'Pulsa «Abrir proyecto…» y elige la carpeta que contiene RomFS y ExeFS. También puedes arrastrarla a la ventana.',
        'Elige «Modo simplificado» para ver las secciones principales o «Modo completo» para tenerlas todas. Puedes cambiarlo desde Inicio.',
      ] }],
      note: 'Para volver a editar una ROM que ya reconstruiste, extráela con el propio programa. Otros extractores no descifran ese formato y dejan archivos de versiones distintas mezclados.',
      shots: ['inicio'], doc: `${r}REEXTRACCION_3DS_CXI.md`,
    },
    {
      id: 'abrir-ds', title: 'Abrir un juego de DS', platforms: ['ds'], intro: 'Elige directamente el archivo .nds. El programa comprueba el código y la revisión, y rechaza las que no conoce.',
      parts: [{ steps: [
        'Pulsa «Abrir proyecto…» y elige tu .nds, o arrástralo a la ventana.',
        'Se crea un archivo Juego.nds.drproj junto a la ROM. Ahí se guardan solos los cambios que apliques.',
        'Para seguir otro día, abre el mismo .nds: el proyecto continúa donde lo dejaste.',
      ] }, { title: 'Si es un ROM hack', points: [
        'Marca «Admitir romhacks» en Inicio. Está en beta y solo sirve si el hack conserva la estructura del juego original.',
        'Los ajustes que modifican código del juego se activan solo si ese código es el original.',
      ] }],
      note: 'La ROM original no se modifica: el resultado siempre es un archivo nuevo.',
      doc: `${r}PRIMEROS_PASOS.md`,
    },
    {
      id: 'abrir-switch', title: 'Abrir Espada o Escudo', platforms: ['switch'], intro: 'Necesitas una extracción de la versión 1.3.2. Otras versiones se rechazan.',
      parts: [{ steps: [
        'Comprueba que la carpeta contiene exefs/main, exefs/main.npdm y romfs.',
        'Pulsa «Abrir proyecto…» y elige esa carpeta.',
        'Edita o randomiza. Los cambios se acumulan en la sesión y tu extracción solo se lee.',
      ] }],
      doc: `${r}PRIMEROS_PASOS.md`,
    },
  ] },
  { title: 'Randomizar', chapters: [
    {
      id: 'randomizar-guiado', title: 'Randomizar paso a paso con el asistente', platforms: ['3ds'], intro: 'Es el camino más corto en 3DS. Eliges qué randomizar, configuras cada parte y el asistente genera la ROM. Avanzar o volver no cambia nada.',
      parts: [{ steps: [
        'En Inicio, pulsa «Randomizado guiado · paso a paso».',
        'Marca lo que quieras cambiar: Pokémon, entrenadores, encuentros, iniciales, evoluciones, tiendas… Pulsa «Configurar selección».',
        'Ajusta las opciones de cada parte y pulsa «Siguiente». Si activas BST progresivo, después aparece su tabla de rangos.',
        'En el resumen, elige la carpeta de salida y un nombre. «Trimmed .3DS» reduce el tamaño del archivo.',
        'Pulsa «Generar ROM». Trabaja sobre una copia y conserva también el proyecto para seguir editándolo.',
      ] }],
      note: '«Exportar configuración…» guarda tus opciones para reutilizarlas en Global Template o en Batch.',
      shots: ['guiado', 'guiado-resumen'], doc: `${r}INICIO_MODOS_ASISTENTE.md`,
    },
    {
      id: 'randomizar-seccion', title: 'Randomizar una sección', intro: 'Sirve en las tres plataformas y te deja revisar el resultado antes de aplicarlo.',
      parts: [{ steps: [
        'Entra en la sección, por ejemplo «Entrenadores» o «Encuentros».',
        'Pulsa «Randomizar…». En 3DS y DS está en el panel «Inspector», a la derecha.',
        'En «Alcance de randomización», elige si afecta a todas las entradas o solo a una parte.',
        'Configura las opciones y pulsa «Generar vista previa». Verás el valor anterior y el nuevo.',
        'Si te convence, pulsa «Aplicar cambios». Si no, cambia las opciones y genera otra vista previa.',
      ] }, { title: 'Qué cambia cada sección', points: [
        'Pokémon: estadísticas, tipos, habilidades y objetos que llevan.',
        'Entrenadores: especies, tamaño de los equipos, niveles, movimientos, objetos e IA.',
        'Encuentros: Pokémon salvajes y sus niveles. Los iniciales, regalos y legendarios están en «Encuentros estáticos» en 3DS y en secciones propias en DS.',
        'Level Up: movimientos que se aprenden al subir de nivel. Las MT y los tutores tienen su sección.',
        'Field Items: objetos del mapa. Las tiendas van aparte.',
      ] }],
      note: 'En Espada y Escudo, algunos editores llaman a estos botones «Previsualizar randomización» y «Añadir al mod».',
      shots: ['randomizar'], doc: `${r}REDISENO_NAVEGACION_JERARQUIA.md`,
    },
    {
      id: 'editar-a-mano', title: 'Editar un Pokémon o un entrenador a mano', intro: 'Úsalo para un cambio concreto: el equipo de un líder, las estadísticas de una especie o el precio de un objeto.',
      parts: [{ steps: [
        'Abre la sección y busca por nombre o número en la lista.',
        'Cambia los valores. En «Entrenadores» puedes elegir especie, nivel, objeto y movimientos de cada Pokémon.',
        'Pulsa «Guardar en el proyecto» o «Guardar cambios», según la sección.',
      ] }, { points: [
        'En 3DS, Ctrl+K busca cualquier sección o herramienta.',
        'F1 abre una guía breve de la sección actual.',
      ] }],
      shots: ['editor'], doc: `${r}PRIMEROS_PASOS.md`,
    },
    {
      id: 'dificultad', title: 'Ajustar la dificultad según avanza la historia', intro: 'Con BST progresivo, los Pokémon débiles aparecen al principio y los fuertes al final. BST es la suma de las estadísticas base de un Pokémon.',
      parts: [{ steps: [
        'Entra en «Entrenadores» o en «Encuentros» y pulsa «Randomizar…».',
        'Abre la pestaña «BST progresivo» y activa la casilla.',
        'Revisa la tabla: cada fila indica qué BST se permite en un tramo de niveles. Puedes cambiar, añadir o quitar rangos.',
        'En «Niveles de entrenadores», sube los niveles si quieres más dificultad.',
        'Genera la vista previa y aplica.',
      ] }, { title: 'Para afinar más', points: [
        '«Tabla de Level Caps» fija el nivel de entrenadores concretos.',
        '«Tabla de Trainer Move Rules» pone reglas a los movimientos de los rivales.',
        'La opción de potencia según el nivel limita los ataques fuertes al principio. Necesita la preview.',
      ] }],
      doc: `${r}ESCALADO_CRONOLOGIA_HISTORIA.md`,
    },
    {
      id: 'perfiles', title: 'Aplicar un perfil oficial', preview: true, intro: 'Un perfil reúne una randomización completa. Trae diez oficiales y puedes guardar los tuyos.',
      parts: [{ steps: [
        'Abre «Perfiles» y elige uno en «Oficiales». El programa indica lo que falta en tu juego.',
        'Marca los complementos que quieras y revisa la lista de operaciones. Puedes desmarcar las que no te interesen.',
        'En «Semilla de esta aplicación», sortea una nueva o escribe una para repetir un resultado.',
        'Pulsa «Planificar». Comprueba si se puede aplicar y no escribe nada.',
        'Pulsa «Aplicar al proyecto» y después genera la ROM o el mod.',
      ] }, { title: 'Crear tu propio perfil', points: [
        '«Crear desde el historial» convierte en perfil lo que ya has hecho en el proyecto.',
        '«Crear desde una ROM…» compara una ROM terminada con el juego limpio. «Copia fiel» repite sus valores y «Misma estructura» vuelve a sortear lo que elijas.',
        '«Exportar…» crea un archivo que puedes compartir. No contiene la ROM ni archivos del juego.',
      ] }],
      shots: ['perfiles'], doc: `${r}GESTOR_PERFILES.md`,
    },
    {
      id: 'batch', title: 'Repetir una configuración o generar varias ROM', intro: 'Global Template guarda tu configuración en un archivo. Batch la usa para crear varias ROM, cada una con su semilla.',
      parts: [{ title: 'Guardar y reutilizar una receta', steps: [
        'Cuando el proyecto esté a tu gusto, abre «Global Template» y pulsa «Crear desde historial».',
        'Desmarca lo que no quieras incluir y guarda el archivo.',
        'En otra copia del juego, carga la receta, pulsa «Previsualizar cambios» y después «Aplicar cambios».',
      ] }, { title: 'Generar varias ROM de 3DS', steps: [
        'Abre «Batch ROM Builder» y elige la receta.',
        'Elige una carpeta de salida fuera del proyecto, un nombre y cuántas quieres, de 1 a 50.',
        'Pulsa «Comprobar y previsualizar» y después «Construir ROMs».',
      ] }],
      note: 'En la preview, Global Template está dentro de «Perfiles», en la pestaña «Receta clásica», y Batch también acepta perfiles. En DS todo está en «Global Template y Batch». En Espada y Escudo, Batch genera mods. Una receta de 3DS no sirve para DS ni para Switch.',
      shots: ['batch'], doc: `${r}HITO_16_GLOBAL_TEMPLATE_BATCH.md`,
    },
  ] },
  { title: 'Herramientas', chapters: [
    {
      id: 'limites-nivel', title: 'Poner un límite de nivel al jugador', platforms: ['3ds'], intro: 'Player Level Caps fija el nivel máximo de tu equipo y lo sube según avanzas. En Ultra Sol y Ultra Luna está en la estable. En X e Y necesita la preview.',
      parts: [{ title: 'En Ultra Sol y Ultra Luna', steps: [
        'Abre «Mecánicas y CRO» y entra en «Player Level Caps».',
        'Elige un preset, escribe el cap final y pulsa «Aplicar preset». También puedes editar cada punto de la historia en la tabla.',
        'Pulsa «Generar vista previa» y después «Instalar / actualizar».',
        'Reconstruye la ROM.',
      ] }, { title: 'En X e Y', points: ['Los límites van por número de medallas y se pueden sincronizar con los niveles de los entrenadores.'] }],
      note: 'Si el juego es otra revisión o tiene el código modificado, el parche no se instala y el programa explica el motivo.',
      shots: ['mecanicas'], doc: `${r}PLAYER_LEVEL_CAPS_GEN6_XY.md`,
    },
    {
      id: 'instalar-mentas', title: 'Añadir mentas de naturaleza', platforms: ['3ds'], intro: 'Instala 21 mentas que cambian la naturaleza real del Pokémon. En Ultra Sol y Ultra Luna están en la estable. En X e Y necesitan la preview.',
      parts: [{ steps: [
        'Copia tu partida guardada.',
        'Abre «Mecánicas y CRO» y entra en Mentas Gen7 o Mentas Gen6, según tu juego.',
        'En Ultra Sol y Ultra Luna, pulsa «Comprobar estado y preparar» y, si es compatible, «Aplicar y guardar».',
        'Instala los iconos si los quieres. Se descargan aparte, de PokéAPI.',
        'Añade las mentas a las tiendas y reconstruye la ROM.',
      ] }],
      note: 'Deshacer la instalación no devuelve la naturaleza anterior ni quita las mentas de una partida que ya guardaste.',
      doc: `${r}MENTAS_GEN7_USUM_COMPATIBILIDAD.md`,
    },
    {
      id: 'plantillas', title: 'Usar tus propias tablas de balance', platforms: ['3ds'], intro: 'La sección «Templates» crea o importa tablas de movimientos, evoluciones, estadísticas, objetos del mapa y tiendas.',
      parts: [{ steps: [
        'Abre «Templates» y elige el tipo de tabla.',
        'Añade filas o importa un archivo CSV o JSON. Una celda vacía conserva el valor del juego.',
        'Previsualiza y revisa «Cambios previstos»: muestra cada valor antes y después.',
        'Pulsa «Usar template» para guardarlo en el proyecto.',
      ] }],
      note: 'No se aplica ningún balance por defecto. El de Eris-Ultranova viene como paquete opcional y solo se usa si lo importas.',
      doc: `${r}CREADOR_TEMPLATES.md`,
    },
    {
      id: 'ajustes-ds', title: 'Activar los ajustes de DS', platforms: ['ds'], intro: '«Ajustes del juego» reúne cambios de un clic. El programa solo ofrece los que admite tu juego e indica por qué los demás no están disponibles.',
      parts: [{ steps: [
        'Abre «Ajustes del juego», en «Sistemas».',
        'Marca los que quieras, por ejemplo texto instantáneo o Pokédex Nacional desde el inicio.',
        'Pulsa «Aplicar ajustes». Se incluirán al exportar la ROM.',
      ] }],
      note: 'La preview añade eclosión rápida, Caramelo Raro barato, combates inversos y otras tablas de tipos. En Negro, Blanco y Blanco 2 faltan los que modifican código protegido, como el texto rápido.',
      shots: ['ajustes'], doc: `${r}NDS_FASE11_UPR_AJUSTES.md`,
    },
    {
      id: 'mapas', title: 'Mover personajes y editar mapas', platforms: ['ds', '3ds'], intro: 'En la estable, el editor de eventos funciona con Platino. La preview lo lleva a los demás juegos de DS y añade un editor para 3DS.',
      parts: [{ title: 'En DS', steps: [
        'Abre «Eventos» y busca el mapa por nombre o ID.',
        'Arrastra un personaje para moverlo. En Platino también puedes añadir, duplicar y copiar personajes entre mapas.',
        'Para girar a un entrenador o cambiar cuánto ve, selecciónalo y usa «Orientación y visión».',
        'Acepta la propuesta y pulsa «Guardar cambios…».',
      ] }, { title: 'Añadir una enfermera en Platino', steps: [
        'Con el mapa abierto, pulsa «Añadir enfermera» o Ctrl+E.',
        'Haz clic en la casilla donde la quieres.',
        'Revisa la propuesta y guarda. Cura al equipo como las de un Centro Pokémon.',
      ] }, { title: 'Crear una zona de captura en 3DS, con la preview', steps: [
        'Abre el editor de mapas, elige el lugar y pulsa «Zona de captura».',
        'Marca las casillas con clics o con un rectángulo.',
        'Si la zona no tiene encuentros, elige de cuál copiarlos.',
        'Pulsa «Previsualizar» y después «Guardar».',
      ] }],
      note: 'En X, Y, Rubí Omega y Zafiro Alfa, la zona funciona pero no se ve la hierba. En Ultra Sol y Ultra Luna puedes añadirla con «Añadir hierba visible».',
      shots: ['mapa'], doc: `${r}MAPAS_3DS_ZONAS_CAPTURA.md`,
    },
    {
      id: 'datos-tracker', title: 'Llevar tus cambios al Tracker', platforms: ['3ds'], intro: 'En Ultra Sol y Ultra Luna puedes exportar los tipos, estadísticas, habilidades y movimientos de tu ROM para que el Tracker los use.',
      parts: [{ steps: [
        'Guarda todos los cambios del proyecto: lo que no esté guardado no se exporta.',
        'Abre «Herramientas ROM» y pulsa «Exportar datos para Progressive Tracker».',
        'En el Tracker, impórtalo desde «Conexión», en «Datos de Definitive Randomizer».',
      ] }],
      doc: `${t}DEFINITIVE_GAME_DATA.md`,
    },
  ] },
  { title: 'Jugar y corregir', chapters: [
    {
      id: 'reconstruir-3ds', title: 'Generar la ROM de 3DS', platforms: ['3ds'], intro: 'Guardar los cambios no crea una ROM. Falta reconstruirla. Si usaste el asistente, ya la tienes.',
      parts: [{ steps: [
        'Guarda los cambios pendientes: Rebuild solo incluye lo guardado.',
        'Pulsa «Rebuild», arriba a la derecha.',
        'Elige «.3DS completo» o «Trimmed .3DS», que ocupa menos. RomFS y ExeFS generan solo esa parte.',
        'Pulsa «Seleccionar salida y reconstruir…», elige un nombre nuevo y espera a que termine.',
        'Prueba la ROM en el emulador con una partida nueva o una copia de la tuya.',
      ] }],
      shots: ['rebuild'], doc: `${r}PRIMEROS_PASOS.md`,
    },
    {
      id: 'exportar-ds', title: 'Exportar la ROM de DS', platforms: ['ds'], intro: 'Crea un .nds nuevo con todos los cambios aplicados.',
      parts: [{ steps: [
        'Pulsa «Exportar ROM…», arriba a la derecha.',
        'Elige un nombre distinto al del original.',
        'Abre la ROM nueva en el emulador. Junto a ella queda un archivo .cambios.txt con cada operación y su semilla.',
      ] }],
      note: 'En Negro, Blanco y Blanco 2, la ROM exportada funciona en emuladores y en modo DS, no en modo DSi.',
      doc: `${r}PRIMEROS_PASOS.md`,
    },
    {
      id: 'exportar-switch', title: 'Instalar el mod de Espada o Escudo', platforms: ['switch'], intro: 'No se genera una ROM, sino una carpeta de mod para Ryujinx.',
      parts: [{ steps: [
        'Pulsa «Exportar mod…» y elige el formato de Ryujinx.',
        'Copia la carpeta en la carpeta de mods de tu juego en Ryujinx.',
        'Desactiva otros mods que cambien los mismos archivos.',
        'Abre el juego en la versión 1.3.2 y prueba con una copia de tu partida.',
      ] }],
      note: 'Para volver al juego original, desactiva o borra el mod. No se ha validado en consola ni con Atmosphère.',
      doc: `${r}LIMITACIONES_ESTABLE.md`,
    },
    {
      id: 'deshacer', title: 'Revisar y deshacer cambios', intro: '«Historial de cambios» enumera cada operación. Deshacer solo está disponible en 3DS.',
      parts: [{ title: 'Deshacer en 3DS', steps: [
        'Abre «Historial de cambios» y busca la operación.',
        'Pulsa «Deshacer este cambio», o «Deshacer toda la receta» si venía de una.',
        'Reconstruye la ROM: la que ya habías generado no cambia.',
      ] }, { title: 'Ten en cuenta', points: [
        'Se pueden deshacer los ocho últimos cambios guardados, y solo si nadie ha modificado después esos archivos.',
        'En DS no hay un «Deshacer» general, aunque el editor de eventos sí restaura los suyos. Si no te gusta una ROM exportada, vuelve a exportar.',
        'En Espada y Escudo, tu extracción nunca cambia: basta con exportar otro mod.',
      ] }],
      doc: `${r}RESPALDO_Y_RECUPERACION.md`,
    },
    {
      id: 'guia-niveles', title: 'Ver los niveles de los jefes sin spoilers', platforms: ['3ds'], intro: 'Para planificar un Nuzlocke, exporta los niveles de líderes, jefes y tótems sin ver sus Pokémon.',
      parts: [{ points: [
        '«Exportar guía de niveles», en «Herramientas ROM», da solo niveles y límites instalados. Necesita la preview.',
        'Al aplicar un perfil o usar Batch, la guía se guarda sola en level-caps.txt.',
        '«Exportar registro…» guarda también encuentros, regalos y equipos. Contiene spoilers.',
      ] }],
      doc: `${r}GUIA_NIVELES.md`,
    },
  ] },
  { title: 'Si algo falla', chapters: [
    {
      id: 'problemas', title: 'Problemas frecuentes', intro: 'Busca aquí el mensaje o el síntoma antes de repetir el proceso.',
      parts: [
        { title: 'El programa rechaza mi ROM', points: ['En DS solo admite revisiones concretas y rechaza una ROM ya modificada, salvo en modo romhack. En 3DS, comprueba que está descifrada. En Switch, que es la 1.3.2.'] },
        { title: 'Rebuild pide el ExHeader', points: ['Falta la cabecera en la carpeta extraída. Vuelve a extraer la ROM con «Extraer ROM…».'] },
        { title: 'Un guardado se interrumpió', points: ['Lee el mensaje, cierra los programas que usen esa carpeta y vuelve a abrir el proyecto: la recuperación se completa al abrir. No borres los archivos .tmp ni .pending, ni muevas la carpeta.'] },
        { title: 'El juego falla al probarlo', points: ['Deja de guardar en esa partida y vuelve a tu copia. Revisa el historial, deshaz el último cambio y genera otra ROM.'] },
        { title: 'Quiero avisar de un error', points: ['Abre un reporte en GitHub con la versión que muestra VERSION.txt, el juego y su revisión, qué hiciste, la semilla y el mensaje. No adjuntes ROM ni partidas.'] },
      ],
      doc: `${r}RESPALDO_Y_RECUPERACION.md`,
    },
  ] },
];

export const trackerTutorial: ChapterGroup[] = [
  { title: 'Empezar', chapters: [
    {
      id: 'instalar', title: 'Instalar el Tracker', intro: 'Es una aplicación portable para Windows 10 y 11 de 64 bits. Se descomprime y se abre.',
      parts: [{ steps: [
        'Descarga PokemonTracker-Windows-x64.zip desde GitHub Releases.',
        'Extráelo en una carpeta nueva.',
        'Abre PokemonTracker.exe. La primera vez puede tardar más.',
      ] }],
      note: 'Necesita Microsoft Edge WebView2 Runtime. Si Windows avisa al abrirlo, comprueba que el ZIP viene del repositorio oficial y que coincide con SHA256SUMS.txt.',
      doc: `${t}INSTALACION_PORTABLE_WINDOWS.txt`,
    },
    {
      id: 'conectar', title: 'Conectar con tu juego', intro: 'El Tracker lee la memoria del emulador. No escribe en ella ni cambia la ROM o la partida.',
      parts: [{ steps: [
        'Abre el emulador y carga tu partida hasta que puedas moverte.',
        'En el Tracker, elige en «Partida» la aventura que vas a jugar.',
        'Abre «Conexión» y elige tu juego.',
        'Pulsa «Conectar». El emulador se busca solo.',
        'Entra en «Equipo» y comprueba que aparecen tus Pokémon. Las cajas se actualizan solas.',
      ] }, { title: 'Qué emulador usar', points: [
        '3DS: Lime3DS, con Ultra Sol, Ultra Luna, X, Y, Rubí Omega o Zafiro Alfa en versión 1.0.',
        'DS: DeSmuME. Se ha probado con la 0.9.13 de 64 bits.',
        'Switch: Ryujinx, con Espada y Escudo 1.3.2, o Diamante Brillante y Perla Reluciente 1.3.0. Se ha probado con la 1.4.0.',
      ] }, { title: 'Si tienes el mismo juego abierto dos veces', points: ['Elige la ventana en «Emuladores abiertos». Si no aparece, pulsa «Actualizar emuladores».'] }],
      note: 'La próxima vez que lo abras intentará la misma conexión. «Juego sin validar todavía» significa que nadie lo ha probado con la partida abierta, aunque puede funcionar.',
      shots: ['conexion'], doc: `${t}COMPATIBILIDAD_DS_SWITCH.md`,
    },
    {
      id: 'partidas', title: 'Separar tus partidas', intro: 'Cada partida guarda sus rutas, muertes, etapas y ajustes por separado.',
      parts: [{ steps: [
        'Junto al selector «Partida», en la barra superior, pulsa «Nueva» y escribe un nombre.',
        'Selecciónala antes de conectar. Cambiar de juego en «Conexión» no crea otra partida.',
        'Para borrarla, selecciónala y pulsa «Eliminar…».',
      ] }],
      note: 'Puedes abrir dos ventanas del Tracker a la vez, pero no con la misma partida.',
      doc: `${t}PERFILES_PARTIDAS.md`,
    },
  ] },
  { title: 'Llevar el Nuzlocke', chapters: [
    {
      id: 'rutas', title: 'Registrar capturas y muertes', intro: 'La pestaña «Rutas» lleva la cuenta de lo que consigues o pierdes en cada zona.',
      parts: [{ steps: [
        'Captura con normalidad. El Tracker asocia cada Pokémon a la ruta donde lo encontraste.',
        'Si el encuentro se escapa o se debilita, pulsa «Marcar Miss» en esa ruta.',
        'Cuando pierdas un Pokémon, pulsa «Muerte» en su ruta. Pasará a la pestaña «Muertos».',
        'Usa «Fósil» o «Intercambiado» si no fue una captura normal. Todos estos botones se pueden deshacer.',
      ] }],
      note: 'Si te equivocas, puedes revivirlo desde «Muertos». Eso corrige el registro y no cambia los PS del juego.',
      shots: ['rutas'], doc: `${t}RUTAS_GEN6.md`,
    },
    {
      id: 'progreso', title: 'Definir límites de nivel', intro: 'En «Progreso» creas las etapas de tu aventura y el nivel máximo de cada una. El aviso es informativo: no bloquea la experiencia.',
      parts: [{ steps: [
        'Pulsa «Añadir la primera etapa» y escribe un nombre y un nivel, por ejemplo «Primer gimnasio, 14».',
        'Añade las demás, hasta 64, y pulsa «Guardar cambios».',
        'Elige la etapa vigente.',
        'Activa «Mostrar el límite en la cabecera y en las fichas» para tenerlo siempre a la vista.',
      ] }, { points: [
        'La etapa avanza sola cuando dos o más Pokémon del equipo superan el límite. Puedes deshacerlo o apagar la opción.',
        'Exporta la lista en JSON para usarla en otra partida. No se incluyen listas oficiales.',
      ] }],
      shots: ['progreso'], doc: `${t}LIMITES_NIVEL.md`,
    },
    {
      id: 'cajas', title: 'Consultar cajas y analizar el equipo', intro: 'Sirve para decidir a quién llevar antes de un combate importante.',
      parts: [{ title: 'Cajas', points: [
        '«Vista normal» enseña cada caja. «Living Dex» las ordena por Pokédex y marca lo que falta.',
        '«Vista de análisis» compara tus Pokémon en tarjetas o tabla, con filtros y orden por BST, tipo o nivel.',
      ] }, { title: 'Montar un equipo', steps: [
        'Abre «Análisis» y mira «Defensa del equipo»: debilidades y resistencias frente a cada tipo.',
        'Entra en «Asistente de equipos» y pulsa «Usar equipo actual» o empieza de cero.',
        'Usa «Elegir con sugerencias» para ver qué aporta y qué riesgo añade cada candidato.',
        'Pulsa «Guardar equipo». Es un equipo virtual y no cambia nada en el juego.',
      ] }],
      shots: ['asistente'], doc: `${t}ANALISIS_Y_EQUIPOS.md`,
    },
    {
      id: 'usar-combate', title: 'Seguir un combate', intro: 'La pestaña «Combate» muestra a tu Pokémon y al rival. Del rival solo aparecen los movimientos que ya ha usado.',
      parts: [{ steps: [
        'Conecta el juego y abre «Combate».',
        'Entra en un combate. La información aparece sola y se actualiza con cada turno.',
        'Si vuelves a encontrar la misma especie y nivel, recuerda lo que usó.',
      ] }],
      note: 'Está probada contra Pokémon salvajes en Platino, Diamante y Volt White 2. No se ha probado contra entrenadores ni en dobles, y en 3DS y Switch está en pruebas.',
      shots: ['combate'], doc: `${t}COMBATE.md`,
    },
  ] },
  { title: 'ROM randomizadas', chapters: [
    {
      id: 'datos-nds', title: 'Leer los datos de tu .nds', platforms: ['ds'], intro: 'Si juegas una ROM modificada de DS, el Tracker puede sacar de ella los tipos, estadísticas, habilidades, movimientos y salvajes.',
      parts: [{ steps: [
        'En «Conexión», elige tu juego de DS.',
        'Abre «Datos de tu ROM (.nds)» y selecciona el archivo.',
        'Pulsa «Leer datos de la ROM». El archivo no se modifica ni se copia.',
        'En «Rutas», pulsa «Salvajes» para ver los Pokémon de cada zona.',
      ] }],
      note: 'No se ha probado con Perla, SoulSilver ni Negro 2.',
      doc: `${t}COMPATIBILIDAD_DS_SWITCH.md#datos-de-tu-rom-nds`,
    },
    {
      id: 'datos-randomizer', title: 'Importar datos de Definitive Randomizer', platforms: ['3ds'], intro: 'En Ultra Sol y Ultra Luna, el Randomizer exporta un archivo con los datos de tu ROM.',
      parts: [{ steps: [
        'En el Randomizer, guarda los cambios y pulsa «Exportar datos para Progressive Tracker».',
        'En el Tracker, selecciona la partida y el juego correctos.',
        'En «Conexión», abre «Datos de Definitive Randomizer», elige el JSON y pulsa «Importar datos…».',
        'Revisa el resumen. Si avisa de una revisión sin identificar, comprueba que es tu ROM antes de seguir.',
        'Pulsa «Confirmar importación». Puedes quitarla con «Retirar importación».',
      ] }, { points: ['«Plantillas pk3DS Progressive» importa tablas CSV sueltas de movimientos, estadísticas y evoluciones.'] }],
      doc: `${t}DEFINITIVE_GAME_DATA.md`,
    },
  ] },
  { title: 'Directos y partidas en grupo', chapters: [
    {
      id: 'configurar-obs', title: 'Mostrar tu equipo en OBS', intro: 'El Tracker crea fuentes de navegador con fondo transparente. La dirección es fija, así que solo las añades una vez.',
      parts: [{ steps: [
        'Abre la pestaña «OBS» y entra en «Enlaces».',
        'Pulsa «Copiar» en la fuente que quieras. «Composición» reúne todo. Las demás van por separado.',
        'En OBS, añade una fuente «Navegador» y pega la dirección.',
        'Pon el ancho y el alto que indica el Tracker debajo del nombre.',
        'Deja el Tracker abierto mientras emites.',
      ] }, { title: 'Personalizar', points: [
        '«Equipo», «Textos», «Vida» y «Contadores» cambian el aspecto con vista previa.',
        'Para usar tus sprites, cópialos en %LOCALAPPDATA%\\PokemonTracker\\sprites_personalizados.',
        '«Slot independiente» crea una fuente con un solo Pokémon.',
      ] }],
      note: 'La captura es de la demostración, que avisa de enlaces cambiantes. En la aplicación, la dirección es fija.',
      shots: ['enlaces'], doc: `${t}OBS_OVERLAYS.md`,
    },
    {
      id: 'avisos-obs', title: 'Configurar los avisos de OBS', intro: 'La fuente «Avisos» anuncia capturas, muertes y cambios de etapa.',
      parts: [{ steps: [
        'Añade a OBS la fuente «Avisos» desde «Enlaces».',
        'En la pestaña «Avisos», elige qué anunciar y cambia formato, animación, textos e imagen.',
        'Añade un sonido MP3, OGG o WAV de hasta 4 MB.',
        'En la fuente de OBS, activa «Controlar audio mediante OBS» para oírlo en el directo.',
        'Pulsa «Probar aviso».',
      ] }],
      shots: ['avisos'], doc: `${t}OBS_OVERLAYS.md`,
    },
    {
      id: 'sala-soul-link', title: 'Crear una sala de Soul Link', intro: 'De dos a cuatro personas enlazan sus capturas. Todas deben estar en la misma red local o en una VPN, por ejemplo Radmin VPN.',
      parts: [{ title: 'Quien crea la sala', steps: [
        'Abre el menú de opciones (···) y entra en «Soul Link».',
        'Escribe tu nombre, elige el juego y pulsa «Crear sala».',
        'Pulsa «Copiar invitación» y envíasela a las demás personas.',
      ] }, { title: 'Quien se une', steps: [
        'Abre «Soul Link», pega la invitación y pulsa «Unirse».',
        'Elige qué captura enlazas en cada ruta.',
      ] }, { title: 'Durante la partida', points: [
        'Tu equipo es privado hasta que actives «Compartir mi partida».',
        '«Avisarme de muertes enlazadas» te avisa cuando cae la pareja de un Pokémon. Tú confirmas siempre la muerte.',
      ] }],
      note: 'El modo Cloudflare admite dos personas y no funciona con DS ni con Switch.',
      shots: ['soul-link'], doc: `${t}SOUL_LINK.md`,
    },
  ] },
  { title: 'Guardar y recuperar', chapters: [
    {
      id: 'copias-tracker', title: 'Restaurar una copia de seguridad', intro: 'El Tracker guarda copias de tu registro al abrirse y cada 30 minutos si hay cambios. No incluyen la partida del emulador.',
      parts: [{ steps: [
        'Abre el menú de opciones (···) y entra en «Copias de seguridad…».',
        'Pulsa «Guardar una copia ahora» antes de un cambio importante.',
        'Para volver atrás, elige una copia y pulsa «Restaurar…».',
      ] }],
      note: 'Conserva las diez últimas y una por día, hasta 30. Las que haces a mano no se borran. No incluyen las credenciales de Soul Link ni las fuentes de OBS.',
      doc: 'https://github.com/joanjuz/NuzlockeTracker/blob/v1.9.0/docs/releases/v1.8.0.md',
    },
    {
      id: 'resumen', title: 'Crear una imagen de tu aventura', intro: 'Reúne capturas, muertes, equipo y etapa en una imagen para compartir.',
      parts: [{ steps: [
        'Abre el menú de opciones (···) y entra en «Resumen de la aventura…».',
        'Si quieres, elige otra partida para compararlas.',
        'Pulsa «Guardar imagen…».',
      ] }],
      shots: ['resumen'], doc: 'https://github.com/joanjuz/NuzlockeTracker/blob/v1.9.0/docs/releases/v1.8.0.md',
    },
    {
      id: 'actualizar', title: 'Actualizar sin perder datos', intro: 'Tus datos están fuera de la carpeta del programa, en %LOCALAPPDATA%\\PokemonTracker\\runtime.',
      parts: [{ title: 'Desde la 1.8.0', points: ['Pulsa «Actualizar» en el aviso de versión nueva. Guarda una copia y reinicia.'] },
        { title: 'Desde una versión anterior', steps: [
          'Cierra todas las ventanas del Tracker y copia la carpeta runtime.',
          'Descarga el ZIP nuevo y extráelo en otra carpeta.',
          'Abre el PokemonTracker.exe nuevo. Encontrará tus partidas.',
        ] }],
      doc: `${t}INSTALACION_PORTABLE_WINDOWS.txt`,
    },
  ] },
  { title: 'Si algo falla', chapters: [
    {
      id: 'problemas', title: 'Problemas frecuentes', intro: 'Casi todos los fallos de conexión se resuelven cargando la partida antes de conectar.',
      parts: [
        { title: 'No encuentra el equipo', points: ['Carga la partida, comprueba el juego elegido en «Conexión» y vuelve a pulsar «Conectar». En X, Y, Rubí Omega y Zafiro Alfa, reinicia el juego desde el emulador si sigue sin aparecer.'] },
        { title: 'No encuentra el emulador', points: ['Pulsa «Actualizar emuladores» y elige la ventana. Comprueba que usas Lime3DS, DeSmuME o Ryujinx.'] },
        { title: 'Las cajas no se actualizan', points: ['Si no puede confirmar una caja, conserva la última lectura buena. Espera unos segundos con la partida cargada.'] },
        { title: 'OBS no muestra nada', points: ['Comprueba que el Tracker sigue abierto y que la fuente tiene el tamaño indicado. «Combate» y «Avisos» son transparentes cuando no hay nada que enseñar.'] },
        { title: 'La aplicación no se abre', points: ['Instala WebView2 Runtime. Si continúa, revisa %LOCALAPPDATA%\\PokemonTracker\\desktop-error.log.'] },
        { title: 'Quiero avisar de un error', points: ['Pulsa «Guardar diagnóstico…» en «Conexión» y abre un reporte en GitHub con tu versión, juego y emulador. No adjuntes ROM ni partidas.'] },
      ],
      doc: `${t}DESKTOP_WINDOWS.md`,
    },
  ] },
];
