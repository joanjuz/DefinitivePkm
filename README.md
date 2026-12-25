# PokeJuz

Web en español para Definitive Randomizer, Pokémon Tracker Progressive y Pokechu. Diseño Dark Graphite con un buscador por juego, visores de capturas reales, funciones filtrables, novedades y descargas oficiales gratuitas.

## Desarrollo local

Requiere Node.js 22.22 o posterior; se recomienda Node.js 24.

```powershell
npm install
npm run sync:releases
npm run dev
```

Abrir `http://127.0.0.1:4321/DefinitivePkm/`.

```powershell
npm run check
npm test
npm run build
npm run preview
```

## Páginas

- `/`: buscador por juego (`?juego=platino`), resumen de los tres proyectos y estadísticas de descargas.
- `/definitive-randomizer/`: versiones, perfiles oficiales, tabla de tipos inversa, funciones filtrables (`?juego=…&canal=…`), compatibilidad e instalación.
- `/pokemon-tracker-progressive/`: pantallas, simulación de avisos, juegos y emuladores, instalación y límites.
- `/novedades/`: versiones por producto y canal, y trabajo en desarrollo.
- `/privacidad/`: tratamiento de analítica y servicios externos.

Todas las rutas se sirven bajo `/DefinitivePkm/` por defecto.

## Actualizar la información

- Productos, requisitos y pasos: `src/data/products.ts`. La preview anunciada es `previewVersion`.
- Juegos y compatibilidad: `src/data/games.ts`. Alimenta el buscador y las dos tablas.
- Funciones: `src/data/features.ts`. Cada una declara canal, evidencia y documento de origen.
- Perfiles oficiales: `src/data/official-profiles.json` resume `profiles/official/official-profiles.json` del Randomizer; los textos están en `src/data/profiles.ts`.
- Novedades y trabajo en desarrollo: `src/data/changelog.ts`. Lo que está en desarrollo no lleva fecha ni enlace de descarga.
- Capturas, textos alternativos y pies: `src/data/screenshots.ts`.
- Tutoriales: `src/data/tutorials.ts`. Cada programa tiene su página (`/definitive-randomizer/tutorial/` y `/pokemon-tracker-progressive/tutorial/`) con índice, búsqueda y filtro por consola; `?consola=ds` y las anclas de cada capítulo se pueden compartir. Los pasos salen de la documentación pública y de los rótulos de cada programa: al cambiar de versión, hay que contrastarlos. Lo que solo existe en la preview lo indica el capítulo.
- Cabecera: es fija en todas las páginas. `--header` y `--sticky` (`base.css`) reservan su altura para las anclas y los índices fijos. Hasta 640 px solo queda fija la fila de navegación.
- La descarga principal selecciona estables WPF v1.x por versión numérica, con ZIP oficial publicado. WinForms v4.x y previews antiguas solo participan en el contador histórico. La etiqueta v1.0.0 debe resolver al commit aprobado. La preview enlaza a la página general de Ko-fi, sin suponer una descarga publicada.
- Metadatos y contadores de GitHub: `npm run sync:releases`.
- Encuadres ampliados: `node scripts/crop-details.mjs` los regenera en `src/assets/detail/`. Si cambia una captura, revisar sus coordenadas.
- Color: el fondo es siempre grafito. El azul, el rojo y el verde enmarcan capturas (`mat` en `ScreenshotImage`) y señalan acciones; no se usan como fondo de sección.
- Escala: el contenido mide 84rem como máximo y los títulos tienen tope (52 px el principal, unos 42 los de producto y 32 los de sección) para que no crezcan en pantallas de 1920 px. Revisar siempre a 1920, 1280, 768 y 390 px.
- Colores y tipografía: `src/styles/base.css`. Controles compartidos: `components.css`. Composición de cada bloque: `sections.css`.

Buscador, perfiles y desplegables funcionan con HTML y CSS. JavaScript añade pestañas, filtros, la URL compartible y las entradas al desplazarse; sin él, todo el contenido queda visible. `npm test` comprueba los datos y, si existe `dist/`, las anclas publicadas.

Las estadísticas cuentan ZIP oficiales, incluidas previews. Cada cifra conserva la fecha real de consulta. No son usuarios únicos. El script mantiene el resumen anterior si GitHub no responde.

## GitHub Pages

Configurado para `https://joanjuz.github.io/DefinitivePkm/`. El workflow de `.github/workflows/pages.yml` **solo se ejecuta manualmente**. No se publica al instalar, compilar o hacer push.

Cuando se autorice la publicación: seleccionar GitHub Actions en Settings → Pages y ejecutar el workflow. Para un dominio propio o cambio de nombre, ajustar `SITE_URL` y `BASE_PATH` en la configuración de compilación. No se ha configurado un dominio personalizado.

El workflow ejecuta `npm test`, `npm run check` y `npm run build:pages`. Esta última orden exige una consulta nueva de GitHub y una estable WPF publicada; bloquea el despliegue si falla la consulta o falta la estable. `npm run build` permite revisar el estado pendiente y conserva contadores verificados ante errores. El workflow de PR comprueba pruebas, tipos y compilación sin publicar.

Evidencias del lanzamiento: [docs/validation/v1.0.0/README.md](docs/validation/v1.0.0/README.md).

## Analítica privada opcional

No se recopilan visitas mientras `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` esté vacío. Para habilitar Cloudflare Web Analytics, usar el identificador público del beacon de una propiedad creada en la cuenta del administrador. En local se configura en `.env`; en Actions, como variable de repositorio con el mismo nombre. **Nunca introducir un token API de cuenta.** Las visitas solo aparecen en el panel privado del proveedor.

## Referencias

- [Definitive Randomizer](https://github.com/joanjuz/Definitive-Randomizer)
- [Pokémon Tracker Progressive](https://github.com/joanjuz/NuzlockeTracker)
- [GitHub de joanjuz](https://github.com/joanjuz)
- [Ko-fi](https://ko-fi.com/joanjuz)

## Procedencia y atribuciones

- Las capturas son de los programas reales, sin recreaciones. Las del Tracker usan su modo de demostración; las del Randomizer se han recortado para quitar el marco de la ventana y las rutas locales. No se copiaron sprites independientes ni archivos de juego.
- Las descargas y su recuento proceden de GitHub Releases públicas ([Definitive Randomizer](https://github.com/joanjuz/Definitive-Randomizer/releases), [Tracker](https://github.com/joanjuz/NuzlockeTracker/releases)); el recuento es de descargas de archivos, no de usuarios o instalaciones únicas.
- Los nombres y recursos de Pokémon pertenecen a sus titulares. Las aplicaciones son proyectos comunitarios independientes, gratuitos, con donaciones voluntarias, y no distribuyen ROMs ni archivos extraídos de juegos.
