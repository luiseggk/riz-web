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

## Publicar en Cloudflare (Workers, gratis)

El proyecto está conectado a Cloudflare Workers desde GitHub: cada `git push` a `main`
compila y publica la web automáticamente.

- Configuración: `wrangler.jsonc` (sirve `dist/riz-web` y redirige rutas desconocidas a `index.html`).
- En Cloudflare → Workers & Pages → riz-web → Settings → Build:
  - Build command: `npm run build`
  - Deploy command: `npx wrangler deploy`
- Enlace de prueba: https://riz-web.luiseggk.workers.dev
- Dominio propio: Settings → Domains & Routes → Add → Custom domain → `riz.com.mx`
  (requiere que los DNS del dominio estén en Cloudflare).

Para probar la publicación localmente sin subir nada: `npm run build && npx wrangler deploy --dry-run`.
