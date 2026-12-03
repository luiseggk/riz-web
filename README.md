# RIZ - Refacciones Industriales (sitio web)

Sitio web de Refacciones Industriales de Zapopan. Angular 16, sin librerías de UI:
iconos [Phosphor](https://phosphoricons.com) y fuente Inter instalados por npm (no dependen de CDNs).

## Requisitos

- Node.js 18 o 20.

## Desarrollo

```bash
npm install
npm start          # http://localhost:4200
```

## Compilar para producción

```bash
npm run build      # genera dist/riz-web/
```

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Teléfono, correo, dirección, mapa, redes sociales | `src/app/site-config.ts` |
| Colores, tipografía, botones | `src/styles.css` (variables `--yellow`, `--ink`, …) |
| Menú y header | `src/app/app.component.*` |
| Banner principal | `src/app/components/main/` |
| Empresa, Visión, Misión | `src/app/components/information/` |
| Lista de productos y beneficios | `src/app/components/services/` |
| Bloques de ventajas | `src/app/components/data/` |
| Fotos de la galería y sus categorías | `src/app/components/gallery/gallery.component.ts` |
| Contacto, cifras y pie de página | `src/app/components/footer/` |

Las redes sociales solo aparecen si tienen URL en `site-config.ts`.

### Animaciones

- `appReveal` (`src/app/shared/reveal.directive.ts`): hace aparecer un elemento al entrar en pantalla.
  Ejemplo: `<div appReveal [revealDelay]="150">`.
- `appCountUp` (`src/app/shared/count-up.directive.ts`): anima un número, como en las cifras del pie.
- Si el usuario tiene activado "reducir movimiento" en su sistema, las animaciones se desactivan.

### Imágenes

Las imágenes de la web están optimizadas en WebP dentro de `src/assets/img/`.
Los originales en alta resolución se guardan en `design/originales/` (no se publican).
Para añadir una foto a la galería, conviértela a `.webp` (máx. 1200 px de ancho), ponla en
`src/assets/img/gallery/` y añádela a la lista `images` de `gallery.component.ts`.

## Publicar en Cloudflare Pages (gratis)

**Opción A: subir a mano**
1. `npm run build`
2. Cloudflare → Workers & Pages → Create → Pages → *Upload assets*.
3. Arrastra el contenido de `dist/riz-web/`.
4. En *Custom domains* añade `riz.com.mx` (y `www.riz.com.mx`).

**Opción B: automático desde GitHub**
1. Sube este proyecto a un repositorio de GitHub.
2. Cloudflare → Pages → *Connect to Git* → elige el repositorio.
3. Build command: `npm run build` · Output directory: `dist/riz-web`
4. Variable de entorno `NODE_VERSION` = `20`.
Cada `git push` publicará la web automáticamente.
