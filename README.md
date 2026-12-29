# Liga Club Santiago 2027

Sitio informativo de la Liga Club Santiago 2027, desarrollado con Astro estático, TypeScript y CSS. Incluye inicio, calendario, resultados, posiciones y bases. La información de la competición pendiente de confirmación se indica en cada página.

## Desarrollo local

Se requiere Node.js 22.23.4 o posterior y npm.

```sh
npm ci
npm run dev
```

## Comprobaciones y compilación

```sh
npm run check
npm run build
npm run preview
```

La compilación genera los archivos estáticos en `dist/`.

Las pruebas de navegación se ejecutan con `npm test` después de compilar. Requieren Chrome o Chromium disponible para Playwright. La variable `PW_CHROMIUM_EXECUTABLE` permite indicar su ejecutable. `npm run verify` agrupa la comprobación de tipos, la compilación y las pruebas.

## Publicación futura en GitHub Pages

Antes de publicar se debe confirmar la URL de destino y configurar `site` y, si se usa una ruta de repositorio, `base` y las rutas de recursos y navegación correspondientes. La configuración de publicación queda pendiente.

`PUBLIC_SITE_URL` permite definir la URL pública para los metadatos al compilar. El archivo `.env.example` contiene únicamente esta variable pública vacía.

El sitio conserva `noindex`. Su cambio requiere una decisión expresa.

## Recursos y licencias

El escudo y los recursos gráficos de la liga se incluyen para este sitio. Anton se distribuye con su licencia SIL Open Font License 1.1 en `public/OFL.txt`. Las licencias de las dependencias corresponden a sus respectivos autores.

## Dependencias

El archivo de bloqueo conserva las versiones actuales. Hay vulnerabilidades conocidas en dependencias transitivas de Astro pendientes de revisión antes de la publicación.
