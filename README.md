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

## GitHub Pages

El destino configurado es https://juanirg.github.io/LigaClubSantiago2027/. La configuración de Astro define `site` y `base`. Los enlaces y recursos usan la subruta y los metadatos comparten esa URL pública.

El workflow `.github/workflows/deploy.yml` utiliza la acción oficial de Astro y despliega al recibir cambios en `main`. También admite ejecución manual. Para habilitarlo, seleccionar **GitHub Actions** como origen en **Settings → Pages** del repositorio.

Después de compilar, `npm run preview` ofrece la vista local bajo `/LigaClubSantiago2027/`. El servidor de pruebas y Playwright comprueban esa misma subruta.

El sitio conserva `noindex`. Su cambio requiere una decisión expresa.

## Recursos y licencias

El escudo y los recursos gráficos de la liga se incluyen para este sitio. Anton se distribuye con su licencia SIL Open Font License 1.1 en `public/OFL.txt`. Las licencias de las dependencias corresponden a sus respectivos autores.

## Dependencias

El archivo de bloqueo conserva las versiones actuales. Hay vulnerabilidades conocidas en dependencias transitivas de Astro pendientes de revisión antes de la publicación.
